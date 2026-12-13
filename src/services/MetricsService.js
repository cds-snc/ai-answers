import AuthService from './AuthService.js';
import { getApiUrl } from '../utils/apiToUrl.js';

class MetricsService {
  static async getUsageMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-usage', filters, signal);
  }

  static async getSessionMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-sessions', filters, signal);
  }

  static async getExpertMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-expert-feedback', filters, signal);
  }

  static async getAiEvalMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-ai-eval', filters, signal);
  }

  static async getPublicFeedbackMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-public-feedback', filters, signal);
  }

  static async getDepartmentMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-departments', filters, signal);
  }

  static async getTechnicalMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-technical', filters, signal);
  }

  static async getBlockedMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-blocked', filters, signal);
  }

  static async getReferralMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-referrals', filters, signal);
  }

  static async getProgramMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-programs', filters, signal);
  }

  static async getEvalCoverageMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-eval-coverage', filters, signal);
  }

  static async getMostUsedEvalsMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-eval-reuse', filters, signal);
  }

  static async getCitationMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-citations', filters, signal);
  }

  static async getContentIssueChatsMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-content-issue-chats', filters, signal);
  }

  static async getHarmfulChatsMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-harmful-chats', filters, signal);
  }

  static async getEvalInformedChatsMetrics(filters = {}, signal) {
    return this._fetchMetric('metrics-eval-informed-chats', filters, signal);
  }

  static async _fetchMetric(endpoint, filters, signal) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const fetchOptions = signal ? { signal } : {};
      const response = await AuthService.fetch(getApiUrl(`${endpoint}?${queryParams}`), fetchOptions);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to get ${endpoint}`);
      }
      const data = await response.json();
      return data.metrics;
    } catch (error) {
      // Don't log abort errors as they're intentional
      if (error.name !== 'AbortError') {
        console.error(`Error getting ${endpoint}:`, error);
      }
      throw error;
    }
  }

  /**
   * Fetch pre-calculated metrics (Legacy Monolithic Support - calls all endpoints parallel)
   */
  static async getCalculatedMetrics(filters = {}) {
    try {
      const [usage, session, expert, ai, publicFb, dept] = await Promise.all([
        this.getUsageMetrics(filters),
        this.getSessionMetrics(filters),
        this.getExpertMetrics(filters),
        this.getAiEvalMetrics(filters),
        this.getPublicFeedbackMetrics(filters),
        this.getDepartmentMetrics(filters)
      ]);

      // Merge results into single object matching old structure
      return {
        ...usage,
        ...session,
        ...expert,
        ...ai,
        ...publicFb,
        ...dept
      };
    } catch (error) {
      console.error('Error in getCalculatedMetrics:', error);
      throw error;
    }
  }
}

export default MetricsService;
