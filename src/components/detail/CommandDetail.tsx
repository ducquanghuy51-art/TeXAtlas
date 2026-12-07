import { useEffect, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import type {
  LatexCommand,
  LatexGroup,
  LatexLibrary,
  LatexMajorGroup,
} from '../../types/latex';
import { LatexCodeBlock } from '../ui/LatexCodeBlock';
import { LatexLiveRenderer } from '../ui/LatexLiveRenderer';

interface CommandDetailProps {
  library: LatexLibrary;
  majorGroup: LatexMajorGroup | undefined;
  group: LatexGroup | undefined;
  command: LatexCommand;
  onSelectCommand: (commandId: string) => void;
}

export function CommandDetail({
  library,
  majorGroup,
  group,
  command,
  onSelectCommand,
}: CommandDetailProps) {
  const [isEditingExample, setIsEditingExample] = useState(false);
  const [liveLatex, setLiveLatex] = useState(command.exampleCode);

  useEffect(() => {
    setIsEditingExample(false);
    setLiveLatex(command.exampleCode);
  }, [command.id, command.exampleCode]);

  const isModified = liveLatex !== command.exampleCode;

  return (
    <article className="max-w-4xl mx-auto px-6 sm:px-10 py-10 space-y-10">
      {/* Header */}
      <header className="pb-8 border-b border-neutral-200 dark:border-neutral-800 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span>{library.name}</span>
          {majorGroup && (
            <>
              <span aria-hidden="true">·</span>
              <span>{majorGroup.name}</span>
            </>
          )}
          {group && (
            <>
              <span aria-hidden="true">·</span>
              <span>{group.name}</span>
            </>
          )}
          {command.packages.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">
                {command.packages.map((p) => p.name).join(', ')}
              </span>
            </>
          )}
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-mono">
            {command.name}
          </h1>
          <p className="text-base font-medium text-neutral-800 dark:text-neutral-200">
            {command.title}
          </p>
          <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-2xl">
            {command.summary}
          </p>
        </div>
      </header>

      {/* 1. Định nghĩa lệnh */}
      <section className="space-y-3">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            01. Định nghĩa lệnh
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Mã nguồn khai báo macro hoặc cấu trúc nội bộ trong{' '}
            <span className="font-mono">{library.packageTag}</span>.
          </p>
        </div>
        <LatexCodeBlock code={command.definition} label={library.packageTag} />
      </section>

      {/* 2. Các lệnh phụ thuộc */}
      <section className="space-y-4 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <div className="space-y-1 pt-6">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            02. Các lệnh &amp; gói phụ thuộc
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Gói LaTeX cần nạp ở phần preamble và các lệnh liên quan dùng cùng.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Gói thư viện yêu cầu
            </h3>
            <ul className="divide-y divide-neutral-200/70 dark:divide-neutral-800 border-y border-neutral-200/70 dark:border-neutral-800">
              {command.packages.map((pkg) => (
                <li key={pkg.name} className="py-2.5 space-y-0.5">
                  <div className="font-mono text-xs font-medium text-neutral-900 dark:text-neutral-100">
                    \usepackage&#123;{pkg.name}&#125;
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {pkg.purpose}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Lệnh phụ thuộc &amp; liên quan
            </h3>
            {command.dependentCommands.length === 0 ? (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 py-2">
                Không phụ thuộc thêm lệnh tùy biến nào khác.
              </p>
            ) : (
              <ul className="divide-y divide-neutral-200/70 dark:divide-neutral-800 border-y border-neutral-200/70 dark:border-neutral-800">
                {command.dependentCommands.map((dep) => (
                  <li key={dep.name} className="py-2.5 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      {dep.targetId ? (
                        <button
                          type="button"
                          onClick={() => onSelectCommand(dep.targetId!)}
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                        >
                          <span>{dep.name}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      ) : (
                        <span className="font-mono text-xs font-medium text-neutral-900 dark:text-neutral-100">
                          {dep.name}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {dep.note}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 3. Cú pháp sử dụng */}
      <section className="space-y-4 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <div className="space-y-1 pt-6">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            03. Cú pháp sử dụng
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Mẫu cú pháp chuẩn và ý nghĩa các tham số truyền vào.
          </p>
        </div>

        <LatexCodeBlock
          code={command.syntax.signature}
          label="Cú pháp"
          showLineNumbers={false}
        />

        {command.syntax.parameters.length > 0 && (
          <div className="overflow-x-auto border-y border-neutral-200/80 dark:border-neutral-800">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-neutral-200/80 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400">
                  <th className="py-2.5 pr-4 font-medium">Tham số</th>
                  <th className="py-2.5 px-4 font-medium">Tính chất</th>
                  <th className="py-2.5 pl-4 font-medium">Mô tả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/60 dark:divide-neutral-800/80">
                {command.syntax.parameters.map((param) => (
                  <tr key={param.token}>
                    <td className="py-2.5 pr-4 font-mono font-medium text-neutral-900 dark:text-neutral-100 whitespace-nowrap">
                      {param.token}
                    </td>
                    <td className="py-2.5 px-4 text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                      {param.required ? 'Bắt buộc' : 'Tùy chọn'}
                    </td>
                    <td className="py-2.5 pl-4 text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {param.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 4. Ví dụ code minh họa */}
      <section className="space-y-3 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              04. Ví dụ code minh họa
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Mã LaTeX minh họa cách dùng thực tế trong tài liệu.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isModified && (
              <button
                type="button"
                onClick={() => setLiveLatex(command.exampleCode)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Khôi phục</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsEditingExample((prev) => !prev)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isEditingExample
                  ? 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
                  : 'border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              {isEditingExample ? 'Xem highlight code' : 'Chỉnh sửa thử'}
            </button>
          </div>
        </div>

        {isEditingExample ? (
          <div className="rounded-lg border border-blue-500/60 dark:border-blue-400/50 bg-white dark:bg-[#0F1623] overflow-hidden">
            <div className="px-4 py-2 border-b border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/60 flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                Trình soạn thảo thử nghiệm trực tiếp
              </span>
              <span className="text-xs text-neutral-400 dark:text-neutral-500">
                Tự động render bên dưới
              </span>
            </div>
            <textarea
              value={liveLatex}
              onChange={(e) => setLiveLatex(e.target.value)}
              rows={Math.max(4, liveLatex.split('\n').length + 1)}
              spellCheck={false}
              className="w-full p-4 font-mono text-[13px] leading-6 bg-transparent text-neutral-900 dark:text-neutral-100 focus:outline-none resize-y"
              aria-label="Chỉnh sửa mã LaTeX ví dụ"
            />
          </div>
        ) : (
          <LatexCodeBlock code={liveLatex} label="LaTeX Example" />
        )}
      </section>

      {/* 5. Kết quả render công thức */}
      <section className="space-y-3 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
        <div className="space-y-1 pt-6">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            05. Kết quả hiển thị
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {majorGroup?.scope === 'internal' ? (
              <>
                Ký hiệu hàm nội bộ trong{' '}
                <span className="font-mono">{library.packageTag}</span>.
              </>
            ) : (
              <>
                Kết quả biên dịch trực tiếp bằng TeX Live với gói{' '}
                <span className="font-mono">{library.packageTag}</span>.
              </>
            )}
          </p>
        </div>

        <LatexLiveRenderer
          key={command.id}
          packageId={library.id}
          code={liveLatex}
          isInternal={majorGroup?.scope === 'internal'}
          immediate={!isEditingExample}
          fallbackLatex={command.previewLatex}
          macros={library.macros}
        />

        {command.exampleCaption && !isModified && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {command.exampleCaption}
          </p>
        )}
      </section>
    </article>
  );
}
