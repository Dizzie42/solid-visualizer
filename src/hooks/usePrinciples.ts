import { useState } from 'react';
import type { PrincipleId } from '../types';
import { PRINCIPLES } from '../data/principles';

export function usePrinciples() {
  const [selectedIds, setSelectedIds] = useState<Set<PrincipleId>>(
    new Set(PRINCIPLES.map((p) => p.id)),
  );

  const toggle = (id: PrincipleId) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectedPrinciples = PRINCIPLES.filter((p) => selectedIds.has(p.id));

  return { selectedIds, toggle, selectedPrinciples };
}
