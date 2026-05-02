import { describe, it, expect, vi } from 'vitest';

// Mock the genAI module before importing the hook
vi.mock('../lib/gemini', () => ({
  genAI: {
    getGenerativeModel: vi.fn(),
  },
}));

import useGroundedSearch from './useGroundedSearch';
import { renderHook, act } from '@testing-library/react';
import { genAI } from '../lib/gemini';

describe('useGroundedSearch', () => {
  it('returns initial state correctly', () => {
    const { result } = renderHook(() => useGroundedSearch());

    expect(result.current.results).toEqual([]);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(typeof result.current.searchFact).toBe('function');
    expect(typeof result.current.clearResults).toBe('function');
  });

  it('handles API errors gracefully', async () => {
    genAI.getGenerativeModel.mockReturnValue({
      generateContent: vi.fn().mockRejectedValue(new Error('API quota exceeded')),
    });

    const { result } = renderHook(() => useGroundedSearch());

    await act(async () => {
      await result.current.searchFact('test query');
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe('API quota exceeded');
    expect(result.current.results).toEqual([]);
  });

  it('parses valid JSON responses correctly', async () => {
    const mockResponse = [
      { claim: 'Test claim', evidence: 'Test evidence', source: 'https://example.com' }
    ];

    genAI.getGenerativeModel.mockReturnValue({
      generateContent: vi.fn().mockResolvedValue({
        response: {
          text: () => JSON.stringify(mockResponse),
        },
      }),
    });

    const { result } = renderHook(() => useGroundedSearch());

    await act(async () => {
      await result.current.searchFact('test query');
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.results).toEqual(mockResponse);
  });

  it('clears results when clearResults is called', async () => {
    genAI.getGenerativeModel.mockReturnValue({
      generateContent: vi.fn().mockResolvedValue({
        response: {
          text: () => JSON.stringify([{ claim: 'c', evidence: 'e', source: 's' }]),
        },
      }),
    });

    const { result } = renderHook(() => useGroundedSearch());

    await act(async () => {
      await result.current.searchFact('test');
    });

    expect(result.current.results.length).toBe(1);

    act(() => {
      result.current.clearResults();
    });

    expect(result.current.results).toEqual([]);
    expect(result.current.error).toBeNull();
  });
});
