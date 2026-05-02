import { describe, it, expect } from 'vitest';
import { NAV_ITEMS, PERSONA_LABELS, ECI_LINKS } from './constants';

describe('NAV_ITEMS', () => {
  it('should have exactly 5 navigation items', () => {
    expect(NAV_ITEMS).toHaveLength(5);
  });

  it('each nav item should have required properties', () => {
    NAV_ITEMS.forEach(item => {
      expect(item).toHaveProperty('path');
      expect(item).toHaveProperty('label');
      expect(item).toHaveProperty('icon');
      expect(item).toHaveProperty('desc');
      expect(item).toHaveProperty('color');
      expect(item.path).toMatch(/^\//);
    });
  });
});

describe('PERSONA_LABELS', () => {
  it('should have all 4 persona keys', () => {
    expect(Object.keys(PERSONA_LABELS)).toHaveLength(4);
    expect(PERSONA_LABELS).toHaveProperty('firstTime');
    expect(PERSONA_LABELS).toHaveProperty('rural');
    expect(PERSONA_LABELS).toHaveProperty('researcher');
    expect(PERSONA_LABELS).toHaveProperty('student');
  });

  it('each label should be a non-empty string', () => {
    Object.values(PERSONA_LABELS).forEach(label => {
      expect(typeof label).toBe('string');
      expect(label.length).toBeGreaterThan(0);
    });
  });
});

describe('ECI_LINKS', () => {
  it('should have at least 5 links', () => {
    expect(ECI_LINKS.length).toBeGreaterThanOrEqual(5);
  });

  it('each link should have a label and a valid URL', () => {
    ECI_LINKS.forEach(link => {
      expect(link).toHaveProperty('label');
      expect(link).toHaveProperty('url');
      expect(link.url).toMatch(/^https:\/\//);
    });
  });
});
