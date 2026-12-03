import type {
  LatexCommand,
  LatexGroup,
  LatexLibrary,
  LatexMajorGroup,
} from '../../types/latex';
import { algorithmDiscreteLibrary } from './algorithmDiscrete';
import { mathCoreLibrary } from './mathCore';
import { quantumDiracLibrary } from './quantumDirac';

export const LATEX_LIBRARIES: LatexLibrary[] = [
  mathCoreLibrary,
  quantumDiracLibrary,
  algorithmDiscreteLibrary,
];

export const DEFAULT_LIBRARY_ID = LATEX_LIBRARIES[0].id;

export interface ResolvedCommandLocation {
  majorGroup: LatexMajorGroup;
  group: LatexGroup;
  command: LatexCommand;
}

export function getLibraryById(libraryId: string): LatexLibrary {
  return (
    LATEX_LIBRARIES.find((lib) => lib.id === libraryId) ?? LATEX_LIBRARIES[0]
  );
}

export function resolveCommandInLibrary(
  library: LatexLibrary,
  commandId: string | null
): ResolvedCommandLocation | undefined {
  if (!commandId) return undefined;
  for (const majorGroup of library.majorGroups) {
    for (const group of majorGroup.groups) {
      const command = group.commands.find((cmd) => cmd.id === commandId);
      if (command) {
        return { majorGroup, group, command };
      }
    }
  }
  return undefined;
}

export function findGroupLocationInLibrary(
  library: LatexLibrary,
  groupId: string
): { majorGroup: LatexMajorGroup; group: LatexGroup } | undefined {
  for (const majorGroup of library.majorGroups) {
    const group = majorGroup.groups.find((g) => g.id === groupId);
    if (group) {
      return { majorGroup, group };
    }
  }
  return undefined;
}

export function countMajorGroupCommands(majorGroup: LatexMajorGroup): number {
  return majorGroup.groups.reduce(
    (sum, group) => sum + group.commands.length,
    0
  );
}

export function countLibraryGroups(library: LatexLibrary): number {
  return library.majorGroups.reduce(
    (sum, major) => sum + major.groups.length,
    0
  );
}

export function countLibraryCommands(library: LatexLibrary): number {
  return library.majorGroups.reduce(
    (sum, major) => sum + countMajorGroupCommands(major),
    0
  );
}
