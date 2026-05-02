import { describe, it, expect } from 'vitest';
import quizData from './quizData';

describe('quizData', () => {
  it('should have exactly 6 stages', () => {
    expect(quizData).toHaveLength(6);
  });

  it('each stage should have required properties', () => {
    quizData.forEach(stage => {
      expect(stage).toHaveProperty('id');
      expect(stage).toHaveProperty('title');
      expect(stage).toHaveProperty('citizenActions');
      expect(stage).toHaveProperty('quiz');
      expect(Array.isArray(stage.quiz)).toBe(true);
      expect(stage.quiz).toHaveLength(3);
    });
  });

  it('each quiz question should have correct structure', () => {
    quizData.forEach(stage => {
      stage.quiz.forEach(q => {
        expect(q).toHaveProperty('question');
        expect(q).toHaveProperty('options');
        expect(q).toHaveProperty('correctIndex');
        expect(q.options.length).toBeGreaterThan(1);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      });
    });
  });
});
