import dbConnect from '../db/db-connect.js';
import { Chat } from '../../models/chat.js';
import { authMiddleware, partnerOrAdminMiddleware, withProtection } from '../../middleware/auth.js';
import { getPartnerEvalAggregationExpression, getAiEvalAggregationExpression, getHasCitationErrorAggregationExpression, getEvalInformedAggregationExpression } from '../util/chat-filters.js';
import { EVAL_INFORMED_WORKFLOW } from '../../src/config/workflows.js';
import { parseRequestFilters, executeWithRetry } from './metrics-common.js';

function getBasePipelineStages(dateFilter, extraFilters = [], departmentFilter = []) {
    const stages = [
        { $match: dateFilter },
        // Lookup interactions
        {
            $lookup: {
                from: 'interactions',
                localField: 'interactions',
                foreignField: '_id',
                as: 'interactions'
            }
        },
        { $unwind: '$interactions' },
        // Apply extra filters after unwind (since they likely filter on interactions.x)
        ...(extraFilters.length > 0 ? [{ $match: { $and: extraFilters } }] : []),
        // Lookup context (minimal fields needed)
        {
            $lookup: {
                from: 'contexts',
                localField: 'interactions.context',
                foreignField: '_id',
                as: 'ctx'
            }
        },
        {
            $addFields: {
                'interactions.context': { $arrayElemAt: ['$ctx', 0] }
            }
        },
        // Project early to reduce memory - only fields needed for metrics
        {
            $project: {
                chatId: 1,
                createdAt: 1,
                // The provider that actually searched for this question. A failed
                // search falls over to the other provider (SearchContextService),
                // so the chat's requested provider can differ. Context rows from
                // before failover hold the requested provider, which was then
                // always the one used; the chat's value covers a missing field.
                // Built from operators this file already uses, all supported
                // by DocumentDB.
                searchProvider: {
                    $cond: [
                        { $gt: [{ $ifNull: [{ $arrayElemAt: ['$ctx.searchProvider', 0] }, ''] }, ''] },
                        { $arrayElemAt: ['$ctx.searchProvider', 0] },
                        '$searchProvider'
                    ]
                },
                pageLanguage: 1,
                department: { $arrayElemAt: ['$ctx.department', 0] },
                // Eval-informed rate: only questions answered by the
                // eval-informed workflow count toward it (eligible), and only
                // those can be eval-informed — combined in the next $project.
                evalInformedEligible: { $eq: ['$interactions.workflow', EVAL_INFORMED_WORKFLOW] },
                hasQaMatches: getEvalInformedAggregationExpression({ $arrayElemAt: ['$ctx.qaMatches', 0] }),
                contextInputTokens: { $convert: { input: '$interactions.context.inputTokens', to: 'int', onError: 0, onNull: 0 } },
                contextOutputTokens: { $convert: { input: '$interactions.context.outputTokens', to: 'int', onError: 0, onNull: 0 } },
                // We need answer lookup for tokens and answerType
                answerId: '$interactions.answer',
                expertFeedbackId: '$interactions.expertFeedback',
                publicFeedbackId: '$interactions.publicFeedback',
                autoEvalId: '$interactions.autoEval'
            }
        }
    ];

    // Apply department filter after context is projected
    if (departmentFilter.length > 0) {
        stages.push({ $match: { $and: departmentFilter } });
    }

    return stages;
}

function buildOverallStatsPipeline(dateFilter, extraFilters = [], departmentFilter = [], answerTypeFilter = null, partnerEvalFilter = null, aiEvalFilter = null) {
    const stages = getBasePipelineStages(dateFilter, extraFilters, departmentFilter);

    // Lookup answer for tokens and answerType
    stages.push({
        $lookup: {
            from: 'answers',
            localField: 'answerId',
            foreignField: '_id',
            as: 'answer'
        }
    });
    stages.push({
        $addFields: {
            answer: { $arrayElemAt: ['$answer', 0] }
        }
    });

    // Pre-compute answer tokens once so the combined totals can reuse them
    stages.push({
        $addFields: {
            answerInputTokens: { $convert: { input: '$answer.inputTokens', to: 'int', onError: 0, onNull: 0 } },
            answerOutputTokens: { $convert: { input: '$answer.outputTokens', to: 'int', onError: 0, onNull: 0 } }
        }
    });

    stages.push({
        $project: {
            chatId: 1,
            createdAt: 1,
            searchProvider: 1,
            pageLanguage: 1,
            department: 1,
            contextInputTokens: '$contextInputTokens',
            answerInputTokens: 1,
            contextOutputTokens: '$contextOutputTokens',
            answerOutputTokens: 1,
            inputTokens: { $add: ['$contextInputTokens', '$answerInputTokens'] },
            outputTokens: { $add: ['$contextOutputTokens', '$answerOutputTokens'] },
            answerType: { $ifNull: ['$answer.answerType', 'normal'] },
            evalInformedEligible: 1,
            evalInformed: { $and: ['$evalInformedEligible', '$hasQaMatches'] },
            expertFeedbackId: 1,
            autoEvalId: 1
        }
    });

    // 1. Answer Type Filter
    if (answerTypeFilter) {
        stages.push({ $match: answerTypeFilter });
    }

    // 2. Partner Eval Filter (Requires Lookup)
    if (partnerEvalFilter) {
        stages.push(
            {
                $lookup: {
                    from: 'expertfeedbacks',
                    localField: 'expertFeedbackId',
                    foreignField: '_id',
                    as: 'ef_filter'
                }
            },
            {
                $addFields: {
                    category: getPartnerEvalAggregationExpression({ $arrayElemAt: ['$ef_filter', 0] }),
                    hasCitationError: getHasCitationErrorAggregationExpression({ $arrayElemAt: ['$ef_filter', 0] })
                }
            },
            { $match: partnerEvalFilter },
            { $project: { ef_filter: 0, category: 0, hasCitationError: 0 } } // Cleanup temporary fields
        );
    }

    // 3. AI Eval Filter (Requires Lookup)
    if (aiEvalFilter) {
        stages.push(
            {
                $lookup: {
                    from: 'evals',
                    localField: 'autoEvalId',
                    foreignField: '_id',
                    as: 'ae_filter_doc'
                }
            },
            {
                $lookup: {
                    from: 'expertfeedbacks',
                    localField: 'ae_filter_doc.expertFeedback',
                    foreignField: '_id',
                    as: 'ae_ef_filter'
                }
            },
            {
                $addFields: {
                    category: getAiEvalAggregationExpression({ $arrayElemAt: ['$ae_ef_filter', 0] }),
                    hasCitationError: getHasCitationErrorAggregationExpression({ $arrayElemAt: ['$ae_ef_filter', 0] })
                }
            },
            { $match: aiEvalFilter },
            { $project: { ae_filter_doc: 0, ae_ef_filter: 0, category: 0, hasCitationError: 0 } } // Cleanup
        );
    }

    // Aggregate
    stages.push({
        $group: {
            _id: null,
            firstDataDate: { $min: '$createdAt' },
            totalQuestions: { $sum: 1 },
            totalQuestionsEn: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'en'] }, 1, 0] } },
            totalQuestionsFr: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'fr'] }, 1, 0] } },
            totalInputTokens: { $sum: '$inputTokens' },
            totalInputTokensEn: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'en'] }, '$inputTokens', 0] } },
            totalInputTokensFr: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'fr'] }, '$inputTokens', 0] } },
            totalOutputTokens: { $sum: '$outputTokens' },
            totalOutputTokensEn: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'en'] }, '$outputTokens', 0] } },
            totalOutputTokensFr: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'fr'] }, '$outputTokens', 0] } },
            totalGoogleSearches: { $sum: { $cond: [{ $eq: ['$searchProvider', 'google'] }, 1, 0] } },
            evalInformedEligible: { $sum: { $cond: ['$evalInformedEligible', 1, 0] } },
            // $min skips nulls, so this is the first eligible question's date.
            evalInformedFirstDate: { $min: { $cond: ['$evalInformedEligible', '$createdAt', null] } },
            evalInformedEligibleEn: { $sum: { $cond: [{ $and: ['$evalInformedEligible', { $eq: ['$pageLanguage', 'en'] }] }, 1, 0] } },
            evalInformedEligibleFr: { $sum: { $cond: [{ $and: ['$evalInformedEligible', { $eq: ['$pageLanguage', 'fr'] }] }, 1, 0] } },
            evalInformedCount: { $sum: { $cond: ['$evalInformed', 1, 0] } },
            evalInformedCountEn: { $sum: { $cond: [{ $and: ['$evalInformed', { $eq: ['$pageLanguage', 'en'] }] }, 1, 0] } },
            evalInformedCountFr: { $sum: { $cond: [{ $and: ['$evalInformed', { $eq: ['$pageLanguage', 'fr'] }] }, 1, 0] } },
            // Answer types
            normalCount: { $sum: { $cond: [{ $eq: ['$answerType', 'normal'] }, 1, 0] } },
            normalCountEn: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'normal'] }, { $eq: ['$pageLanguage', 'en'] }] }, 1, 0] } },
            normalCountFr: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'normal'] }, { $eq: ['$pageLanguage', 'fr'] }] }, 1, 0] } },
            clarifyingCount: { $sum: { $cond: [{ $eq: ['$answerType', 'clarifying-question'] }, 1, 0] } },
            clarifyingCountEn: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'clarifying-question'] }, { $eq: ['$pageLanguage', 'en'] }] }, 1, 0] } },
            clarifyingCountFr: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'clarifying-question'] }, { $eq: ['$pageLanguage', 'fr'] }] }, 1, 0] } },
            ptMuniCount: { $sum: { $cond: [{ $eq: ['$answerType', 'pt-muni'] }, 1, 0] } },
            ptMuniCountEn: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'pt-muni'] }, { $eq: ['$pageLanguage', 'en'] }] }, 1, 0] } },
            ptMuniCountFr: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'pt-muni'] }, { $eq: ['$pageLanguage', 'fr'] }] }, 1, 0] } },
            notGcCount: { $sum: { $cond: [{ $eq: ['$answerType', 'not-gc'] }, 1, 0] } },
            notGcCountEn: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'not-gc'] }, { $eq: ['$pageLanguage', 'en'] }] }, 1, 0] } },
            notGcCountFr: { $sum: { $cond: [{ $and: [{ $eq: ['$answerType', 'not-gc'] }, { $eq: ['$pageLanguage', 'fr'] }] }, 1, 0] } },
            // Context vs answer token breakdown
            totalContextInputTokens: { $sum: '$contextInputTokens' },
            totalContextInputTokensEn: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'en'] }, '$contextInputTokens', 0] } },
            totalContextInputTokensFr: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'fr'] }, '$contextInputTokens', 0] } },
            totalAnswerInputTokens: { $sum: '$answerInputTokens' },
            totalAnswerInputTokensEn: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'en'] }, '$answerInputTokens', 0] } },
            totalAnswerInputTokensFr: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'fr'] }, '$answerInputTokens', 0] } },
            totalContextOutputTokens: { $sum: '$contextOutputTokens' },
            totalContextOutputTokensEn: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'en'] }, '$contextOutputTokens', 0] } },
            totalContextOutputTokensFr: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'fr'] }, '$contextOutputTokens', 0] } },
            totalAnswerOutputTokens: { $sum: '$answerOutputTokens' },
            totalAnswerOutputTokensEn: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'en'] }, '$answerOutputTokens', 0] } },
            totalAnswerOutputTokensFr: { $sum: { $cond: [{ $eq: ['$pageLanguage', 'fr'] }, '$answerOutputTokens', 0] } }
        }
    });

    return stages;
}

async function getUsageMetrics(req, res) {
    if (req.method !== 'GET') return res.status(405).json({ message: 'Method not allowed' });
    try {
        await dbConnect();
        const { dateFilter, extraFilterConditions, departmentFilter, answerTypeFilter, partnerEvalFilter, aiEvalFilter } = await parseRequestFilters(req);

        if (!dateFilter.createdAt) return res.status(400).json({ error: 'Invalid date range' });

        const result = await executeWithRetry(() => Chat.aggregate(buildOverallStatsPipeline(dateFilter, extraFilterConditions, departmentFilter, answerTypeFilter, partnerEvalFilter, aiEvalFilter)).allowDiskUse(true));
        const overall = result[0] || {};

        const metrics = {
            // Earliest chat createdAt within the applied range — lets the UI clamp
            // the displayed range heading to the first date that actually has data.
            firstDataDate: overall.firstDataDate || null,
            totalQuestions: overall.totalQuestions || 0,
            totalQuestionsEn: overall.totalQuestionsEn || 0,
            totalQuestionsFr: overall.totalQuestionsFr || 0,
            totalInputTokens: overall.totalInputTokens || 0,
            totalInputTokensEn: overall.totalInputTokensEn || 0,
            totalInputTokensFr: overall.totalInputTokensFr || 0,
            totalOutputTokens: overall.totalOutputTokens || 0,
            totalOutputTokensEn: overall.totalOutputTokensEn || 0,
            totalOutputTokensFr: overall.totalOutputTokensFr || 0,
            totalGoogleSearches: overall.totalGoogleSearches || 0,
            // eligible = questions answered by the eval-informed workflow
            // (the rate's denominator, per language too); informed =
            // eval-informed answers.
            evalInformed: {
                eligible: { total: overall.evalInformedEligible || 0, en: overall.evalInformedEligibleEn || 0, fr: overall.evalInformedEligibleFr || 0 },
                informed: { total: overall.evalInformedCount || 0, en: overall.evalInformedCountEn || 0, fr: overall.evalInformedCountFr || 0 },
                // Earliest eligible question in range; later than firstDataDate
                // when the range starts before eval-informed answering did.
                firstDate: overall.evalInformedFirstDate || null
            },
            answerTypes: {
                normal: { total: overall.normalCount || 0, en: overall.normalCountEn || 0, fr: overall.normalCountFr || 0 },
                'clarifying-question': { total: overall.clarifyingCount || 0, en: overall.clarifyingCountEn || 0, fr: overall.clarifyingCountFr || 0 },
                'pt-muni': { total: overall.ptMuniCount || 0, en: overall.ptMuniCountEn || 0, fr: overall.ptMuniCountFr || 0 },
                'not-gc': { total: overall.notGcCount || 0, en: overall.notGcCountEn || 0, fr: overall.notGcCountFr || 0 }
            },
            totalContextInputTokens: overall.totalContextInputTokens || 0,
            totalContextInputTokensEn: overall.totalContextInputTokensEn || 0,
            totalContextInputTokensFr: overall.totalContextInputTokensFr || 0,
            totalAnswerInputTokens: overall.totalAnswerInputTokens || 0,
            totalAnswerInputTokensEn: overall.totalAnswerInputTokensEn || 0,
            totalAnswerInputTokensFr: overall.totalAnswerInputTokensFr || 0,
            totalContextOutputTokens: overall.totalContextOutputTokens || 0,
            totalContextOutputTokensEn: overall.totalContextOutputTokensEn || 0,
            totalContextOutputTokensFr: overall.totalContextOutputTokensFr || 0,
            totalAnswerOutputTokens: overall.totalAnswerOutputTokens || 0,
            totalAnswerOutputTokensEn: overall.totalAnswerOutputTokensEn || 0,
            totalAnswerOutputTokensFr: overall.totalAnswerOutputTokensFr || 0
        };
        return res.status(200).json({ success: true, metrics });
    } catch (error) {
        console.error('Error in usage metrics:', error);
        return res.status(500).json({ error: 'Failed to fetch usage metrics' });
    }
}

export default withProtection(getUsageMetrics, authMiddleware, partnerOrAdminMiddleware);
