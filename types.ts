// FIX: Import React to resolve 'React' and 'JSX' namespace errors.
import React from 'react';

export enum PhysiologicalSystem {
  NERVOUS = 'NERVOUS',
  ENDOCRINE = 'ENDOCRINE',
  DIGESTIVE = 'DIGESTIVE',
  CIRCULATORY = 'CIRCULATORY',
  RESPIRATORY = 'RESPIRATORY',
  EXCRETORY = 'EXCRETORY',
  REPRODUCTIVE = 'REPRODUCTIVE',
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface SystemData {
  id: PhysiologicalSystem;
  name: string;
  description: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
  systemInstruction: string;
}