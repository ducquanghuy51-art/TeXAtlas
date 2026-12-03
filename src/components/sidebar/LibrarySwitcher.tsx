import { useEffect, useRef, useState } from 'react';
import { Check, ChevronsUpDown, Layers } from 'lucide-react';
import type { LatexLibrary } from '../../types/latex';
import { countLibraryCommands } from '../../data/libraries';

interface LibrarySwitcherProps {
  libraries: LatexLibrary[];
  activeLibrary: LatexLibrary;
  onSelectLibrary: (libraryId: string) => void;
}

export function LibrarySwitcher({
  libraries,
  activeLibrary,
  onSelectLibrary,
}: LibrarySwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <div className="px-1 pb-1.5 text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
        Thư viện đang mở
      </div>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="w-full min-h-[46px] px-3 py-2 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/70 hover:border-neutral-300 dark:hover:border-neutral-700 flex items-center justify-between gap-2 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[13px] font-medium text-neutral-900 dark:text-neutral-100 truncate">
              {activeLibrary.name}
            </div>
            <div className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 truncate">
              {activeLibrary.packageTag}
            </div>
          </div>
        </div>
        <ChevronsUpDown className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Chọn thư viện LaTeX"
          className="absolute left-0 right-0 mt-1.5 z-50 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] shadow-lg py-1 max-h-72 overflow-y-auto"
        >
          {libraries.map((lib) => {
            const isActive = lib.id === activeLibrary.id;
            const cmdCount = countLibraryCommands(lib);
            return (
              <button
                key={lib.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  onSelectLibrary(lib.id);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2.5 text-left flex items-start justify-between gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-blue-600/8 dark:bg-blue-500/15'
                    : 'hover:bg-neutral-100 dark:hover:bg-neutral-800/70'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div
                    className={`text-[13px] font-medium truncate ${
                      isActive
                        ? 'text-blue-700 dark:text-blue-300'
                        : 'text-neutral-900 dark:text-neutral-100'
                    }`}
                  >
                    {lib.name}
                  </div>
                  <div className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 tabular-nums truncate">
                    {lib.packageTag} · {cmdCount} lệnh
                  </div>
                </div>
                {isActive && (
                  <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
