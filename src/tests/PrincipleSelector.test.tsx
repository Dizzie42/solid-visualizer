import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PrincipleSelector } from '../components/PrincipleSelector';
import type { PrincipleId } from '../types';

function setup(selected: PrincipleId[] = ['S', 'O', 'L', 'I', 'D']) {
  const onToggle = vi.fn();
  const selectedIds = new Set<PrincipleId>(selected);
  render(<PrincipleSelector selectedIds={selectedIds} onToggle={onToggle} />);
  return { onToggle };
}

describe('PrincipleSelector', () => {
  it('renders a button for each of the five principles', () => {
    setup();
    for (const letter of ['S', 'O', 'L', 'I', 'D']) {
      expect(screen.getByText(letter)).toBeInTheDocument();
    }
  });

  it('marks selected buttons as aria-pressed=true', () => {
    setup(['S', 'O']);
    const buttons = screen.getAllByRole('button');
    const pressed = buttons.filter((b) => b.getAttribute('aria-pressed') === 'true');
    expect(pressed).toHaveLength(2);
  });

  it('marks unselected buttons as aria-pressed=false', () => {
    setup(['S']);
    const buttons = screen.getAllByRole('button');
    const notPressed = buttons.filter((b) => b.getAttribute('aria-pressed') === 'false');
    expect(notPressed).toHaveLength(4);
  });

  it('calls onToggle with the correct id when a button is clicked', async () => {
    const { onToggle } = setup();
    const user = userEvent.setup();
    const sButton = screen.getByText('S').closest('button')!;
    await user.click(sButton);
    expect(onToggle).toHaveBeenCalledWith('S');
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
