import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import type { LatexLibrary } from '../../types/latex';
import { countMajorGroupCommands } from '../../data/libraries';
import { LibrarySwitcher } from './LibrarySwitcher';

interface SidebarProps {
  libraries: LatexLibrary[];
  activeLibrary: LatexLibrary;
  expandedMajorGroupIds: Set<string>;
  expandedGroupIds: Set<string>;
  selectedCommandId: string | null;
  searchQuery: string;
  onSelectLibrary: (libraryId: string) => void;
  onSearchChange: (value: string) => void;
  onToggleMajorGroup: (majorGroupId: string) => void;
  onToggleGroup: (groupId: string) => void;
  onSelectCommand: (commandId: string) => void;
  onGoHome: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  libraries,
  activeLibrary,
  expandedMajorGroupIds,
  expandedGroupIds,
  selectedCommandId,
  searchQuery,
  onSelectLibrary,
  onSearchChange,
  onToggleMajorGroup,
  onToggleGroup,
  onSelectCommand,
  onGoHome,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMajorGroups = activeLibrary.majorGroups
    .map((majorGroup) => {
      if (!normalizedQuery) {
        return majorGroup;
      }

      const majorMatches = majorGroup.name
        .toLowerCase()
        .includes(normalizedQuery);

      const matchingGroups = majorGroup.groups
        .map((group) => {
          const groupMatches = group.name
            .toLowerCase()
            .includes(normalizedQuery);
          const matchingCommands = group.commands.filter(
            (cmd) =>
              cmd.name.toLowerCase().includes(normalizedQuery) ||
              cmd.title.toLowerCase().includes(normalizedQuery) ||
              cmd.summary.toLowerCase().includes(normalizedQuery)
          );

          if ((groupMatches || majorMatches) && matchingCommands.length === 0) {
            return group;
          }
          return { ...group, commands: matchingCommands };
        })
        .filter((group) => group.commands.length > 0);

      return { ...majorGroup, groups: matchingGroups };
    })
    .filter((majorGroup) => majorGroup.groups.length > 0);

  return (
    <>
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-[290px] lg:h-full shrink-0 bg-white dark:bg-[#0E131D] border-r border-neutral-200 dark:border-neutral-800 flex flex-col transition-transform duration-150 ease-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        aria-label="Danh mục thư viện và nhóm lệnh LaTeX"
      >
        {/* Brand Header */}
        <div className="h-14 px-5 flex items-center justify-between border-b border-neutral-200/80 dark:border-neutral-800 shrink-0">
          <button
            type="button"
            onClick={() => {
              onGoHome();
              onCloseMobile();
            }}
            className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            TeXAtlas
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 -mr-2 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            aria-label="Đóng thanh bên"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Multi-Library Switcher + Search */}
        <div className="p-3 space-y-3 border-b border-neutral-200/80 dark:border-neutral-800 shrink-0">
          <LibrarySwitcher
            libraries={libraries}
            activeLibrary={activeLibrary}
            onSelectLibrary={onSelectLibrary}
          />

          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm lệnh trong thư viện..."
              className="w-full h-9 pl-8 pr-8 text-xs rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
              aria-label="Tìm kiếm lệnh LaTeX"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2 p-1 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* 2-Tier Collapsible Command Groups (Both tiers always closed by default) */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1.5">
          <div className="px-2.5 pb-1 flex items-center justify-between text-xs font-medium text-neutral-400 dark:text-neutral-500">
            <span>Phân nhóm lệnh</span>
            <span className="font-mono tabular-nums text-[11px]">
              {activeLibrary.majorGroups.length}
            </span>
          </div>

          {filteredMajorGroups.length === 0 ? (
            <div className="px-3 py-8 text-center text-xs text-neutral-500 dark:text-neutral-400">
              Không tìm thấy lệnh phù hợp với &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredMajorGroups.map((majorGroup) => {
              const isMajorExpanded =
                normalizedQuery.length > 0 ||
                expandedMajorGroupIds.has(majorGroup.id);
              const majorCommandCount = countMajorGroupCommands(majorGroup);

              return (
                <div key={majorGroup.id} className="space-y-0.5">
                  {/* Tier 1: Major Group (Public vs Internal) */}
                  <button
                    type="button"
                    onClick={() => onToggleMajorGroup(majorGroup.id)}
                    aria-expanded={isMajorExpanded}
                    className="w-full min-h-[42px] px-2.5 py-2 flex items-center justify-between gap-2 rounded-md text-left text-[13px] font-semibold text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800/70 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {isMajorExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      )}
                      <span className="truncate">{majorGroup.name}</span>
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-neutral-400 dark:text-neutral-500 shrink-0">
                      {majorCommandCount}
                    </span>
                  </button>

                  {/* Tier 2: Existing Thematic Sub-Groups */}
                  {isMajorExpanded && (
                    <div className="pl-3 space-y-0.5">
                      {majorGroup.groups.map((group) => {
                        const isGroupExpanded =
                          normalizedQuery.length > 0 ||
                          expandedGroupIds.has(group.id);

                        return (
                          <div key={group.id} className="space-y-0.5">
                            <button
                              type="button"
                              onClick={() => onToggleGroup(group.id)}
                              aria-expanded={isGroupExpanded}
                              className="w-full min-h-[40px] px-2.5 py-1.5 flex items-center justify-between gap-2 rounded-md text-left text-[12.5px] font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/70 hover:text-neutral-900 dark:hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                {isGroupExpanded ? (
                                  <ChevronDown className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                ) : (
                                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                )}
                                <span className="truncate">{group.name}</span>
                              </span>
                              <span className="text-[11px] font-mono tabular-nums text-neutral-400 dark:text-neutral-500 shrink-0">
                                {group.commands.length}
                              </span>
                            </button>

                            {/* Tier 3: Commands */}
                            {isGroupExpanded && (
                              <div className="pl-5 pr-1 pb-1 space-y-0.5">
                                {group.commands.map((cmd) => {
                                  const isSelected = selectedCommandId === cmd.id;
                                  return (
                                    <button
                                      key={cmd.id}
                                      type="button"
                                      onClick={() => {
                                        onSelectCommand(cmd.id);
                                        onCloseMobile();
                                      }}
                                      className={`w-full min-h-[40px] px-3 py-1.5 rounded-md text-left flex flex-col justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                                        isSelected
                                          ? 'bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 font-medium'
                                          : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 hover:text-neutral-900 dark:hover:text-white'
                                      }`}
                                    >
                                      <span className="font-mono text-[12.5px] truncate">
                                        {cmd.name}
                                      </span>
                                      <span className="text-[11px] text-neutral-400 dark:text-neutral-500 truncate">
                                        {cmd.title}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </nav>
      </aside>
    </>
  );
}
