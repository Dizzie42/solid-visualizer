import type { ComponentType } from 'react';
import type { DiagramProps, PrincipleId } from '../../types';
import { SRPDiagram } from './SRPDiagram';
import { OCPDiagram } from './OCPDiagram';
import { LSPDiagram } from './LSPDiagram';
import { ISPDiagram } from './ISPDiagram';
import { DIPDiagram } from './DIPDiagram';

export const DIAGRAM_REGISTRY: Record<PrincipleId, ComponentType<DiagramProps>> = {
  S: SRPDiagram,
  O: OCPDiagram,
  L: LSPDiagram,
  I: ISPDiagram,
  D: DIPDiagram,
};
