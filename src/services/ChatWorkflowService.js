import DataStoreService from './DataStoreService.js';
import { WORKFLOW_VALUES } from '../config/workflows.js';

export const WorkflowStatus = {
  REDACTING: 'redacting',
  MODERATING_QUESTION: 'moderatingQuestion',
  SEARCHING: 'searching',
  GETTING_CONTEXT: 'gettingContext',
  BUILDING_CONTEXT: 'buildingContext',
  READING_WEB_PAGES: 'readingWebPages',
  GENERATING_ANSWER: 'generatingAnswer',
  COMPLETE: 'complete',
  VERIFYING_CITATION: 'verifyingCitation',
  UPDATING_DATASTORE: 'updatingDatastore',
  MODERATING_ANSWER: 'moderatingAnswer',
  ERROR: 'error',
  NEED_CLARIFICATION: 'needClarification',
};

// Helper function to control which status updates are actually sent to the UI
const sendStatusUpdate = (onStatusUpdate, status) => {
  // Only send status updates for the statuses we want to display
  const displayableStatuses = [
    WorkflowStatus.MODERATING_QUESTION,
    WorkflowStatus.SEARCHING,
    WorkflowStatus.BUILDING_CONTEXT,
    WorkflowStatus.READING_WEB_PAGES,
    WorkflowStatus.GENERATING_ANSWER,
    WorkflowStatus.VERIFYING_CITATION,
    WorkflowStatus.MODERATING_ANSWER,
    WorkflowStatus.ERROR,
    WorkflowStatus.NEED_CLARIFICATION
  ];

  if (displayableStatuses.includes(status)) {
    onStatusUpdate(status);
  }
};

export const ChatWorkflowService = {
  processResponse: async (
    chatId,
    userMessage,
    userMessageId,
    conversationHistory,
    lang,
    department,
    referringUrl,
    selectedAI,
    translationF,
    workflow,
    onStatusUpdate,
    searchProvider,
    overrideUserId = null,
    batchId = null,
    requestedServiceProfile = null
  ) => {
    // If caller didn't provide a workflow (null/undefined/empty), we pass null to the GraphClient.
    // The server will then assign the configured 'workflow.default' for valid requests.
    let resolvedWorkflow = workflow;

    const { default: GraphClient } = await import('../workflows/GraphClient.js');
    const graphName = WORKFLOW_VALUES.includes(resolvedWorkflow) ? resolvedWorkflow : null;

    const implInstance = new GraphClient(graphName);
    return implInstance.processResponse(
      chatId,
      userMessage,
      userMessageId,
      conversationHistory,
      lang,
      department,
      referringUrl,
      selectedAI,
      translationF,
      onStatusUpdate,
      searchProvider,
      overrideUserId,
      batchId,
      requestedServiceProfile
    );
  },

  // Expose the status update filter helper so workflows can reuse the centralized display rules
  sendStatusUpdate: (onStatusUpdate, status) => {
    return sendStatusUpdate(onStatusUpdate, status);
  }
};

export default ChatWorkflowService;

export class RedactionError extends Error {
  constructor(message, redactedText, redactedItems) {
    super(message);
    this.name = 'RedactionError';
    this.redactedText = redactedText;
    this.redactedItems = redactedItems;
  }
}

export class ChatRunInProgressError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ChatRunInProgressError';
  }
}

export class ShortQueryValidation extends Error {
  constructor(message, userMessage, searchUrl) {
    super(message);
    this.name = 'ShortQueryValidation';
    this.userMessage = userMessage;
    this.searchUrl = searchUrl;
  }
}
