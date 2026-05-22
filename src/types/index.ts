export type PrincipleId = 'S' | 'O' | 'L' | 'I' | 'D';

export type PrincipleColor = 'blue' | 'violet' | 'amber' | 'rose' | 'emerald';

export interface Principle {
  id: PrincipleId;
  letter: string;
  name: string;
  fullName: string;
  description: string;
  color: PrincipleColor;
  keyRule: string;
  violationSummary: string;
  compliantSummary: string;
}

export interface DiagramProps {
  isViolation: boolean;
}
