import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_LIBRARY_ID,
  findGroupLocationInLibrary,
  getLibraryById,
  getLoadedLibraryById,
  loadLibraryById,
  resolveCommandInLibrary,
} from '../data/libraries';
import type { LatexLibrary } from '../types/latex';

/**
 * Encapsulates multi-library navigation, closed-by-default 2-tier group toggles,
 * command selection, lazy library loading, and live search filtering.
 */
export function useLibraryExplorer() {
  const [activeLibraryId, setActiveLibraryId] = useState<string>(DEFAULT_LIBRARY_ID);
  const [loadedLibraries, setLoadedLibraries] = useState<Record<string, LatexLibrary>>({});
  // Both major groups and sub-groups always start closed
  const [expandedMajorGroupIds, setExpandedMajorGroupIds] = useState<Set<string>>(
    () => new Set()
  );
  const [expandedGroupIds, setExpandedGroupIds] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedCommandId, setSelectedCommandId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    if (getLoadedLibraryById(activeLibraryId)) return;
    loadLibraryById(activeLibraryId).then((lib) => {
      if (!cancelled) {
        setLoadedLibraries((prev) => ({ ...prev, [lib.id]: lib }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeLibraryId]);

  const activeLibrary = useMemo(
    () => loadedLibraries[activeLibraryId] ?? getLibraryById(activeLibraryId),
    [loadedLibraries, activeLibraryId]
  );

  const resolvedLocation = useMemo(
    () => resolveCommandInLibrary(activeLibrary, selectedCommandId),
    [activeLibrary, selectedCommandId]
  );

  function selectLibrary(libraryId: string) {
    if (libraryId === activeLibraryId) {
      setSelectedCommandId(null);
      return;
    }
    setActiveLibraryId(libraryId);
    // Reset all groups to closed when switching libraries
    setExpandedMajorGroupIds(new Set());
    setExpandedGroupIds(new Set());
    setSelectedCommandId(null);
    setSearchQuery('');
  }

  function toggleMajorGroup(majorGroupId: string) {
    setExpandedMajorGroupIds((prev) => {
      const next = new Set(prev);
      if (next.has(majorGroupId)) {
        next.delete(majorGroupId);
      } else {
        next.add(majorGroupId);
      }
      return next;
    });
  }

  function toggleGroup(groupId: string) {
    setExpandedGroupIds((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) {
        next.delete(groupId);
      } else {
        next.add(groupId);
      }
      return next;
    });
  }

  function openGroup(groupId: string) {
    const location = findGroupLocationInLibrary(activeLibrary, groupId);
    if (!location) return;

    setExpandedMajorGroupIds((prev) => {
      if (prev.has(location.majorGroup.id)) return prev;
      const next = new Set(prev);
      next.add(location.majorGroup.id);
      return next;
    });

    setExpandedGroupIds((prev) => {
      if (prev.has(groupId)) return prev;
      const next = new Set(prev);
      next.add(groupId);
      return next;
    });
  }

  function selectCommand(commandId: string) {
    const location = resolveCommandInLibrary(activeLibrary, commandId);
    if (!location) return;

    setSelectedCommandId(commandId);
    setExpandedMajorGroupIds((prev) => {
      if (prev.has(location.majorGroup.id)) return prev;
      const next = new Set(prev);
      next.add(location.majorGroup.id);
      return next;
    });
    setExpandedGroupIds((prev) => {
      if (prev.has(location.group.id)) return prev;
      const next = new Set(prev);
      next.add(location.group.id);
      return next;
    });
  }

  function clearSelectedCommand() {
    setSelectedCommandId(null);
  }

  return {
    activeLibrary,
    expandedMajorGroupIds,
    expandedGroupIds,
    selectedMajorGroup: resolvedLocation?.majorGroup,
    selectedGroup: resolvedLocation?.group,
    selectedCommand: resolvedLocation?.command,
    selectedCommandId,
    searchQuery,
    setSearchQuery,
    selectLibrary,
    toggleMajorGroup,
    toggleGroup,
    openGroup,
    selectCommand,
    clearSelectedCommand,
  };
}
