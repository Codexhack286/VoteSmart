import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';
import { PersonaProvider } from './components/persona/PersonaContext';

// Mock the Gemini API to avoid actual network calls during tests
vi.mock('./lib/gemini', () => ({
  genAI: {
    getGenerativeModel: vi.fn(),
  },
}));

describe('App Smoke Test', () => {
  it('renders VoteSmart branding on the home page', () => {
    render(
      <PersonaProvider>
        <App />
      </PersonaProvider>
    );
    
    // Check if the logo/brand name exists in the Navbar
    const brandElements = screen.getAllByText(/VoteSmart/i);
    expect(brandElements.length).toBeGreaterThan(0);
  });

  it('renders persona selection cards on the home page', () => {
    render(
      <PersonaProvider>
        <App />
      </PersonaProvider>
    );
    
    expect(screen.getAllByText(/First-Time Voter/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Rural Voter/i).length).toBeGreaterThan(0);
  });
});
