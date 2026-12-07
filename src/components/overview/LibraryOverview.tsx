import { ChevronRight } from 'lucide-react';
import type { LatexCommand, LatexLibrary } from '../../types/latex';
import {
  countLibraryCommands,
  countLibraryGroups,
  countMajorGroupCommands,
} from '../../data/libraries';
import { LatexCodeBlock } from '../ui/LatexCodeBlock';
import { LatexLiveRenderer } from '../ui/LatexLiveRenderer';

function pickFeaturedCommand(library: LatexLibrary): LatexCommand | undefined {
  const userGroups = library.majorGroups[0]?.groups ?? [];
  const coreGroups = userGroups.filter((g) => !/^1\./.test(g.name));
  for (const grp of [...coreGroups, ...userGroups]) {
    const found = grp.commands.find((cmd) => cmd.exampleCode.trim().length > 0);
    if (found) return found;
  }
  return undefined;
}

interface LibraryOverviewProps {
  libraries: LatexLibrary[];
  activeLibrary: LatexLibrary;
  onSelectLibrary: (libraryId: string) => void;
  onOpenGroup: (groupId: string) => void;
}

export function LibraryOverview({
  libraries,
  activeLibrary,
  onSelectLibrary,
  onOpenGroup,
}: LibraryOverviewProps) {
  const activeGroupCount = countLibraryGroups(activeLibrary);
  const activeCommandCount = countLibraryCommands(activeLibrary);
  const featuredCommand = pickFeaturedCommand(activeLibrary);

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12 sm:py-16 space-y-12">
      {/* Active Library Hero */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-medium text-blue-600 dark:text-blue-400">
            Thư viện đang chọn
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{activeLibrary.packageTag}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white [text-wrap:balance]">
          {activeLibrary.name}
        </h1>

        <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-2xl">
          {activeLibrary.description} Mở một trong hai nhóm lệnh lớn ở thanh bên trái để duyệt các lệnh người dùng cuối hoặc các lệnh ngầm định nghĩa bên trong gói.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="tabular-nums">
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
              {activeLibrary.majorGroups.length}
            </strong>{' '}
            nhóm lệnh lớn
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
              {activeGroupCount}
            </strong>{' '}
            nhóm chuyên đề
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
              {activeCommandCount}
            </strong>{' '}
            lệnh &amp; macro
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
              {libraries.length}
            </strong>{' '}
            thư viện khả dụng
          </span>
        </div>
      </header>

      {/* Multi-Library Directory Switcher */}
      <section className="space-y-3 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <div className="pt-6 space-y-1">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Các thư viện LaTeX hiện có
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Chọn một thư viện để tải bộ macro và danh mục lệnh tương ứng.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {libraries.map((lib) => {
            const isActive = lib.id === activeLibrary.id;
            const totalGroups = countLibraryGroups(lib);
            const totalCmds = countLibraryCommands(lib);
            return (
              <button
                key={lib.id}
                type="button"
                onClick={() => onSelectLibrary(lib.id)}
                className={`p-4 rounded-lg border text-left flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'border-blue-600/60 dark:border-blue-500/60 bg-white dark:bg-[#0F1623]'
                    : 'border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-[#0E131D] hover:border-neutral-300 dark:hover:border-neutral-700'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
                    <span>{lib.packageTag}</span>
                    {isActive && (
                      <span className="font-sans font-medium text-blue-600 dark:text-blue-400">
                        Đang mở
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {lib.name}
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {lib.description}
                  </p>
                </div>

                <div className="text-[11px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                  {totalGroups} nhóm · {totalCmds} lệnh
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Library Sample Preview */}
      {featuredCommand && (
        <section className="space-y-3 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
          <div className="pt-6 space-y-1">
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              Lệnh tiêu biểu của thư viện:{' '}
              <span className="font-mono text-blue-600 dark:text-blue-400">
                {featuredCommand.name}
              </span>
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {featuredCommand.summary || (
                <>
                  Kết quả biên dịch trực tiếp bằng TeX Live với gói{' '}
                  <span className="font-mono">{activeLibrary.packageTag}</span>.
                </>
              )}
            </p>
          </div>
          <LatexCodeBlock code={featuredCommand.exampleCode} label="LaTeX Example" />
          <LatexLiveRenderer
            key={`${activeLibrary.id}::${featuredCommand.id}`}
            packageId={activeLibrary.id}
            code={featuredCommand.exampleCode}
            immediate={true}
            fallbackLatex={featuredCommand.previewLatex}
            macros={activeLibrary.macros}
          />
        </section>
      )}

      {/* 2-Tier Command Groups Index in Active Library */}
      <section className="space-y-8 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <div className="pt-6 space-y-1">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Cấu trúc lệnh trong {activeLibrary.name}
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Mặc định các nhóm ở thanh bên trái đều đóng. Bấm vào nhóm chuyên đề bên dưới để mở trực tiếp trên sidebar.
          </p>
        </div>

        <div className="space-y-8">
          {activeLibrary.majorGroups.map((majorGroup, idx) => (
            <div key={majorGroup.id} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    0{idx + 1}. {majorGroup.name}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {majorGroup.description}
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-neutral-400 dark:text-neutral-500">
                  {countMajorGroupCommands(majorGroup)} lệnh
                </span>
              </div>

              <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800 border-y border-neutral-200/80 dark:border-neutral-800">
                {majorGroup.groups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => onOpenGroup(group.id)}
                    className="w-full py-3.5 px-2 -mx-2 rounded-md flex items-center justify-between gap-4 text-left hover:bg-neutral-100/70 dark:hover:bg-neutral-900/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {group.name}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        {group.description}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-xs font-mono tabular-nums text-neutral-400 dark:text-neutral-500">
                      <span>{group.commands.length} lệnh</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
