import { getCitationUrl } from '../getCitationUrl.js';

// Pure helpers for turning stored answers into plain text. ChatAppContainer
// renders the answer with these, and the "Copy chat" button builds
// the clipboard text with them, so the copy matches what's on screen.

export const decodeHTMLEntities = (text) => {
  const entities = {
    '&nbsp;': '\u00A0',  // Non-breaking space
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
  };

  let decoded = text;
  Object.entries(entities).forEach(([entity, char]) => {
    decoded = decoded.split(entity).join(char);
  });
  return decoded;
};

export const extractSentences = (paragraph) => {
  const sentenceRegex = /<s-?\d+>(.*?)<\/s-?\d+>/g;
  const sentences = [];
  let match;
  while ((match = sentenceRegex.exec(paragraph)) !== null) {
    sentences.push(match[1].trim());
  }
  return sentences.length > 0 ? sentences : [paragraph];
};

// One answer as plain text: paragraphs (blank line between), then the
// citation heading and URL. Same paragraph/sentence rules as formatAIResponse.
const answerBlocks = (interaction, citationHeading) => {
  const answer = interaction?.answer || {};
  let paragraphs = [];
  if (Array.isArray(answer.paragraphs) && answer.paragraphs.length > 0) {
    paragraphs = answer.paragraphs.map((paragraph) =>
      extractSentences(paragraph.replace(/<translated-question>.*?<\/translated-question>/g, ''))
    );
  } else if (Array.isArray(answer.sentences) && answer.sentences.length > 0) {
    paragraphs = [answer.sentences];
  }

  const blocks = paragraphs
    .map((sentences) => sentences
      .filter((sentence) => typeof sentence === 'string' && sentence.trim())
      .map((sentence) => decodeHTMLEntities(sentence).trim())
      .join(' '))
    .filter(Boolean);

  const citationUrl = getCitationUrl(interaction);
  if (citationUrl) blocks.push(`${citationHeading}\n${citationUrl}`);
  return blocks;
};

// The whole conversation for the "Copy chat" button: each answered
// question and its answer, in order, then "Chat ID: …". Questions that got
// no answer (blocked, failed, still loading) are left out.
export const buildConversationCopyText = ({
  messages, chatId, questionLabel, answerLabel, citationHeading, chatIdLabel,
}) => {
  const blocks = [];
  let pendingQuestion = null;
  for (const message of messages || []) {
    if (message.sender === 'user') {
      pendingQuestion = message.error ? null : message.text;
    } else if (message.sender === 'ai' && !message.error && message.interaction?.answer) {
      if (pendingQuestion) blocks.push(`${questionLabel}: ${pendingQuestion}`);
      const answer = answerBlocks(message.interaction, citationHeading);
      if (answer.length > 0) {
        answer[0] = `${answerLabel}:\n${answer[0]}`;
        blocks.push(...answer);
      }
      pendingQuestion = null;
    }
  }
  if (chatId) blocks.push(`${chatIdLabel}: ${chatId}`);
  return blocks.join('\n\n');
};
