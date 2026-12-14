import { describe, it, expect } from 'vitest';
import { buildConversationCopyText, answerSentencesByParagraph } from '../answerCopyText.js';

describe('answerSentencesByParagraph', () => {
  it('splits paragraphs into sentences, strips the translated question, decodes entities and drops blanks', () => {
    expect(answerSentencesByParagraph({
      paragraphs: [
        '<translated-question>hidden</translated-question><s-1>One &amp; two.</s-1> <s-2></s-2>',
        '<translated-question>hidden</translated-question>',
        'Plain paragraph.',
      ],
    })).toEqual([['One & two.'], ['Plain paragraph.']]);
  });

  it('falls back to sentences as one paragraph', () => {
    expect(answerSentencesByParagraph({ sentences: ['One.', ' ', 'Two.'] })).toEqual([['One.', 'Two.']]);
  });

  it('returns nothing for an answer with no text', () => {
    expect(answerSentencesByParagraph(undefined)).toEqual([]);
    expect(answerSentencesByParagraph({ paragraphs: [] })).toEqual([]);
  });
});

const labels = {
  questionLabel: 'Question',
  answerLabel: 'Answer',
  citationHeading: 'Continue with this link:',
  chatIdLabel: 'Chat ID',
};

describe('buildConversationCopyText', () => {
  it('lists each question and answer with its citation, then the chat ID', () => {
    const text = buildConversationCopyText({
      ...labels,
      chatId: 'abc-123',
      messages: [
        { id: 'u1', sender: 'user', text: 'First question?' },
        {
          id: 'a1',
          sender: 'ai',
          interaction: {
            citationUrl: 'https://www.canada.ca/en/page.html',
            answer: {
              paragraphs: [
                '<s-1>First sentence.</s-1> <s-2>Second &amp; last.</s-2>',
                '<translated-question>ignored</translated-question><s-3>Next paragraph.</s-3>',
              ],
            },
          },
        },
        { id: 'u2', sender: 'user', text: 'Follow-up?' },
        {
          id: 'a2',
          sender: 'ai',
          interaction: {
            answer: {
              sentences: ['One.', 'Two.'],
              citation: { providedCitationUrl: 'https://example.ca' },
            },
          },
        },
      ],
    });
    expect(text).toBe(
      'Question: First question?\n\n' +
      'Answer:\nFirst sentence. Second & last.\n\n' +
      'Next paragraph.\n\n' +
      'Continue with this link:\nhttps://www.canada.ca/en/page.html\n\n' +
      'Question: Follow-up?\n\n' +
      'Answer:\nOne. Two.\n\n' +
      'Continue with this link:\nhttps://example.ca\n\n' +
      'Chat ID: abc-123'
    );
  });

  it('leaves out questions that got no answer', () => {
    const text = buildConversationCopyText({
      ...labels,
      chatId: 'abc',
      messages: [
        { id: 'u1', sender: 'user', text: 'Blocked?', error: true },
        { id: 'e1', sender: 'ai', error: true, text: 'Error' },
        { id: 'u2', sender: 'user', text: 'Failed?' },
        { id: 'e2', sender: 'ai', error: true, text: 'Error' },
        { id: 'u3', sender: 'user', text: 'Works?' },
        { id: 'a3', sender: 'ai', interaction: { answer: { paragraphs: ['Plain text.'] } } },
        { id: 'u4', sender: 'user', text: 'Still loading?' },
      ],
    });
    expect(text).toBe('Question: Works?\n\nAnswer:\nPlain text.\n\nChat ID: abc');
  });
});
