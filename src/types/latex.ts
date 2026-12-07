export type CommandScope = 'public' | 'internal';

export interface PackageDependency {
  name: string;
  purpose: string;
}

export interface CommandDependency {
  name: string;
  targetId?: string;
  note: string;
}

export interface SyntaxParameter {
  token: string;
  required: boolean;
  description: string;
}

export interface LatexCommand {
  id: string;
  groupId: string;
  name: string;
  title: string;
  summary: string;
  definition: string;
  packages: PackageDependency[];
  dependentCommands: CommandDependency[];
  syntax: {
    signature: string;
    parameters: SyntaxParameter[];
  };
  exampleCode: string;
  previewLatex?: string;
  exampleCaption?: string;
}

export interface LatexGroup {
  id: string;
  name: string;
  description: string;
  commands: LatexCommand[];
}

export interface LatexMajorGroup {
  id: string;
  scope: CommandScope;
  name: string;
  description: string;
  groups: LatexGroup[];
}

export interface LatexLibrary {
  id: string;
  name: string;
  packageTag: string;
  description: string;
  macros: Record<string, string>;
  majorGroups: LatexMajorGroup[];
  commandCount?: number;
  groupCount?: number;
}
