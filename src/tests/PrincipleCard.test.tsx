import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PrincipleCard } from '../components/PrincipleCard';
import { PRINCIPLES } from '../data/principles';
import type { DiagramProps } from '../types';

function MockDiagram({ isViolation }: DiagramProps) {
  return <div data-testid="diagram">{isViolation ? 'violation' : 'compliant'}</div>;
}

const srp = PRINCIPLES.find((p) => p.id === 'S')!;

describe('PrincipleCard', () => {
  it('renders the principle letter and name', () => {
    render(<PrincipleCard principle={srp} DiagramComponent={MockDiagram} />);
    expect(screen.getByText('S')).toBeInTheDocument();
    expect(screen.getByText(srp.fullName)).toBeInTheDocument();
  });

  it('starts in compliant state', () => {
    render(<PrincipleCard principle={srp} DiagramComponent={MockDiagram} />);
    expect(screen.getByTestId('diagram')).toHaveTextContent('compliant');
  });

  it('switches to violation when Violation button is clicked', async () => {
    const user = userEvent.setup();
    render(<PrincipleCard principle={srp} DiagramComponent={MockDiagram} />);
    await user.click(screen.getByRole('button', { name: /violation/i }));
    expect(screen.getByTestId('diagram')).toHaveTextContent('violation');
  });

  it('switches back to compliant when Compliant button is clicked', async () => {
    const user = userEvent.setup();
    render(<PrincipleCard principle={srp} DiagramComponent={MockDiagram} />);
    await user.click(screen.getByRole('button', { name: /violation/i }));
    await user.click(screen.getByRole('button', { name: /compliant/i }));
    expect(screen.getByTestId('diagram')).toHaveTextContent('compliant');
  });

  it('renders the compliant summary hint when in compliant state', () => {
    render(<PrincipleCard principle={srp} DiagramComponent={MockDiagram} />);
    expect(screen.getByText(`✓ ${srp.compliantSummary}`)).toBeInTheDocument();
  });

  it('renders the violation summary hint when in violation state', async () => {
    const user = userEvent.setup();
    render(<PrincipleCard principle={srp} DiagramComponent={MockDiagram} />);
    await user.click(screen.getByRole('button', { name: /violation/i }));
    expect(screen.getByText(`⚠ ${srp.violationSummary}`)).toBeInTheDocument();
  });
});
