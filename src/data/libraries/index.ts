import type {
  LatexCommand,
  LatexGroup,
  LatexLibrary,
  LatexMajorGroup,
} from '../../types/latex';

export const LATEX_LIBRARIES: LatexLibrary[] = [
  {"id":"func-compute","name":"FuncCompute · Giải tích & Hàm số","packageTag":"fastcalc.sty","description":"Khảo sát hàm số, đạo hàm, tích phân, cực trị, bảng biến thiên (tkz-tab) và vẽ đồ thị hàm số (TikZ).","macros":{},"majorGroups":[],"commandCount":242,"groupCount":16},
  {"id":"geo-compute","name":"GeoCompute · Hình học phẳng & Không gian","packageTag":"fastgeo.sty","description":"Dựng hình phẳng và hình học không gian 3D, giải giao điểm, tâm đặc biệt tam giác, kiểm chứng hình học và xuất TikZ.","macros":{},"majorGroups":[],"commandCount":352,"groupCount":23},
  {"id":"graph-compute","name":"GraphCompute · Lý thuyết đồ thị","packageTag":"fastgraph.sty","description":"Phân tích đồ thị, duyệt BFS/DFS, cây khung nhỏ nhất, đường đi ngắn nhất, luồng cực đại, tô màu và vẽ sơ đồ đồ thị.","macros":{},"majorGroups":[],"commandCount":190,"groupCount":16},
  {"id":"linalg-compute","name":"LinAlgCompute · Đại số tuyến tính & Tối ưu","packageTag":"fastlinalg.sty","description":"Ma trận, khử Gauss, hệ phương trình tuyến tính có tham số, hệ bất phương trình hai ẩn và quy hoạch tuyến tính.","macros":{},"majorGroups":[],"commandCount":120,"groupCount":11},
  {"id":"prob-compute","name":"ProbCompute · Xác suất & Tổ hợp","packageTag":"fastprob.sty","description":"Tổ hợp đếm, nhị thức Newton, biến cố xác suất, sơ đồ cây Bayes, phân phối xác suất và xuất bảng/cây TikZ.","macros":{},"majorGroups":[],"commandCount":97,"groupCount":12},
  {"id":"seq-compute","name":"SeqCompute · Dãy số & Tài chính","packageTag":"fastseq.sty","description":"Cấp số cộng, cấp số nhân, hệ thức truy hồi, giới hạn dãy số, phân số liên tục và bài toán lãi suất – trả góp.","macros":{},"majorGroups":[],"commandCount":197,"groupCount":11},
  {"id":"set-compute","name":"SetCompute · Tập hợp & Logic","packageTag":"fastset.sty","description":"Phép toán tập số thực, giải bất phương trình, tập hữu hạn, bảng chân trị mệnh đề, bìa Karnaugh và biểu đồ Venn.","macros":{},"majorGroups":[],"commandCount":200,"groupCount":11},
  {"id":"stat-compute","name":"StatCompute · Thống kê & Dữ liệu","packageTag":"faststats.sty","description":"Mẫu số liệu rời rạc/ghép nhóm, tứ phân vị, phương sai, hồi quy tuyến tính, kiểm định giả thuyết và biểu đồ thống kê.","macros":{},"majorGroups":[],"commandCount":432,"groupCount":12},
  {"id":"trig-compute","name":"TrigCompute · Lượng giác","packageTag":"fasttrig.sty","description":"Giá trị lượng giác chính xác, rút gọn biểu thức, phương trình/bất phương trình lượng giác, giải tam giác và vòng tròn lượng giác.","macros":{},"majorGroups":[],"commandCount":175,"groupCount":10},
];

export const DEFAULT_LIBRARY_ID = LATEX_LIBRARIES[0].id;

const LIBRARY_LOADERS: Record<string, () => Promise<LatexLibrary>> = {
  'func-compute': () => import('./funcCompute').then((m) => m.funcComputeLibrary),
  'geo-compute': () => import('./geoCompute').then((m) => m.geoComputeLibrary),
  'graph-compute': () => import('./graphCompute').then((m) => m.graphComputeLibrary),
  'linalg-compute': () => import('./linAlgCompute').then((m) => m.linAlgComputeLibrary),
  'prob-compute': () => import('./probCompute').then((m) => m.probComputeLibrary),
  'seq-compute': () => import('./seqCompute').then((m) => m.seqComputeLibrary),
  'set-compute': () => import('./setCompute').then((m) => m.setComputeLibrary),
  'stat-compute': () => import('./statCompute').then((m) => m.statComputeLibrary),
  'trig-compute': () => import('./trigCompute').then((m) => m.trigComputeLibrary),
};

const loadedLibraryCache = new Map<string, LatexLibrary>();

export function getLoadedLibraryById(libraryId: string): LatexLibrary | undefined {
  return loadedLibraryCache.get(libraryId);
}

export async function loadLibraryById(libraryId: string): Promise<LatexLibrary> {
  const cached = loadedLibraryCache.get(libraryId);
  if (cached) return cached;
  const loader = LIBRARY_LOADERS[libraryId] ?? LIBRARY_LOADERS[DEFAULT_LIBRARY_ID];
  const lib = await loader();
  loadedLibraryCache.set(lib.id, lib);
  return lib;
}

export interface ResolvedCommandLocation {
  majorGroup: LatexMajorGroup;
  group: LatexGroup;
  command: LatexCommand;
}

export function getLibraryById(libraryId: string): LatexLibrary {
  return (
    loadedLibraryCache.get(libraryId) ??
    LATEX_LIBRARIES.find((lib) => lib.id === libraryId) ??
    LATEX_LIBRARIES[0]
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
  if (library.majorGroups.length === 0 && typeof library.groupCount === 'number') {
    return library.groupCount;
  }
  return library.majorGroups.reduce(
    (sum, major) => sum + major.groups.length,
    0
  );
}

export function countLibraryCommands(library: LatexLibrary): number {
  if (library.majorGroups.length === 0 && typeof library.commandCount === 'number') {
    return library.commandCount;
  }
  return library.majorGroups.reduce(
    (sum, major) => sum + countMajorGroupCommands(major),
    0
  );
}
