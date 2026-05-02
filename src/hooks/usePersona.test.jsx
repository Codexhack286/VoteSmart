import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { PersonaProvider, usePersona } from '../components/persona/PersonaContext';

describe('usePersona Hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides default persona "firstTime"', () => {
    const wrapper = ({ children }) => <PersonaProvider>{children}</PersonaProvider>;
    const { result } = renderHook(() => usePersona(), { wrapper });

    expect(result.current.activePersona).toBe('firstTime');
  });

  it('updates persona and saves to localStorage', () => {
    const wrapper = ({ children }) => <PersonaProvider>{children}</PersonaProvider>;
    const { result } = renderHook(() => usePersona(), { wrapper });

    act(() => {
      result.current.setPersona('researcher');
    });

    expect(result.current.activePersona).toBe('researcher');
    expect(localStorage.getItem('voteSmart_persona')).toBe('researcher');
  });
});
