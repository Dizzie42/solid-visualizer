import { PRINCIPLES } from '../data/principles';
import type { PrincipleId } from '../types';

describe('PRINCIPLES data', () => {
  const expectedIds: PrincipleId[] = ['S', 'O', 'L', 'I', 'D'];

  it('contains exactly five principles', () => {
    expect(PRINCIPLES).toHaveLength(5);
  });

  it('has all five SOLID ids in order', () => {
    expect(PRINCIPLES.map((p) => p.id)).toEqual(expectedIds);
  });

  it('every principle has required non-empty string fields', () => {
    const requiredFields = [
      'id', 'letter', 'name', 'fullName', 'description',
      'color', 'keyRule', 'violationSummary', 'compliantSummary',
    ] as const;

    for (const p of PRINCIPLES) {
      for (const field of requiredFields) {
        expect(p[field], `${p.id}.${field} should be a non-empty string`).toBeTruthy();
      }
    }
  });

  it('every principle color is a valid PrincipleColor', () => {
    const validColors = ['blue', 'violet', 'amber', 'rose', 'emerald'];
    for (const p of PRINCIPLES) {
      expect(validColors).toContain(p.color);
    }
  });

  it('principle ids match their letter', () => {
    for (const p of PRINCIPLES) {
      expect(p.id).toBe(p.letter);
    }
  });
});
