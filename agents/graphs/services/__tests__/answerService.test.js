import { describe, expect, it } from 'vitest';
import { parseResponse } from '../answerService.js';

describe('parseResponse', () => {
  it('strips the obsolete confidence tag without returning a confidence rating', () => {
    const parsed = parseResponse('<answer>Answer text</answer><confidence>high</confidence>');

    expect(parsed.content).toBe('Answer text');
    expect(parsed).not.toHaveProperty('confidenceRating');
  });
});
