import { useState } from 'react';
import { LATEX_LIBRARIES } from './data/libraries';
import { useLibraryExplorer } from './hooks/useLibraryExplorer';
import { useTheme } from './hooks/useTheme';
import { TopBar } from './components/layout/TopBar';
import { Sidebar } from './components/sidebar/Sidebar';
import { CommandDetail } from './components/detail/CommandDetail';
import { LibraryOverview } from './components/overview/LibraryOverview';

export default function App() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const {
    activeLibrary,
    expandedMajorGroupIds,
    expandedGroupIds,
    selectedMajorGroup,
    selectedGroup,
    selectedCommand,
    selectedCommandId,
    searchQuery,
    setSearchQuery,
    selectLibrary,
    toggleMajorGroup,
    toggleGroup,
    openGroup,
    selectCommand,
    clearSelectedCommand,
  } = useLibraryExplorer();

  return (
    <div className="h-screen overflow-hidden flex bg-[#FAFAFA] dark:bg-[#0B0F17] text-[#111827] dark:text-[#F3F4F6]">
      <Sidebar
        libraries={LATEX_LIBRARIES}
        activeLibrary={activeLibrary}
        expandedMajorGroupIds={expandedMajorGroupIds}
        expandedGroupIds={expandedGroupIds}
        selectedCommandId={selectedCommandId}
        searchQuery={searchQuery}
        onSelectLibrary={selectLibrary}
        onSearchChange={setSearchQuery}
        onToggleMajorGroup={toggleMajorGroup}
        onToggleGroup={toggleGroup}
        onSelectCommand={selectCommand}
        onGoHome={clearSelectedCommand}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <TopBar
          library={activeLibrary}
          majorGroup={selectedMajorGroup}
          group={selectedGroup}
          command={selectedCommand}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onGoLibraryOverview={clearSelectedCommand}
        />

        <main className="flex-1 overflow-y-auto">
          {selectedCommand ? (
            <CommandDetail
              library={activeLibrary}
              majorGroup={selectedMajorGroup}
              group={selectedGroup}
              command={selectedCommand}
              onSelectCommand={selectCommand}
            />
          ) : (
            <LibraryOverview
              libraries={LATEX_LIBRARIES}
              activeLibrary={activeLibrary}
              onSelectLibrary={selectLibrary}
              onOpenGroup={(groupId) => {
                openGroup(groupId);
                setIsMobileSidebarOpen(true);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
