// Self-contained, runnable MWE registry for all 71 public commands of LinAlgCompute (fastlinalg.sty)

const BASE_SYS = `\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]`;
const BASE_INEQ = `\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]`;
const BASE_OBJ = `\\LPObjective{F}[expr={40*x+30*y}]`;
const BASE_MAT = `\\LPMatrix{M}[entries={1/2,2;3,-4/5}]`;
const BASE_PARAM = `\\LPSystem{Q}[param=m, eq={m*x+y=m+1, x+m*y=2}]`;

const MWE = {
  // 1. Cấu hình, Phiên bản & Phạm vi
  LPVersion: `Phiên bản \\texttt{fastlinalg}: \\textbf{\\LPVersion}`,
  LPVersionDate: `Ngày phát hành \\texttt{fastlinalg}: \\textbf{\\LPVersionDate}`,
  LPRequireVersion: `\\LPRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\LPVersion}).`,
  LPSetup: `\\LPSetup{on-error=warning, locale=vi, strict=true}\n${BASE_SYS}\nNghiệm: \\(x = \\LPVal{G.x},\\; y = \\LPVal{G.y}\\).`,
  LPSetupPush: `\\LPSetupPush\n\\LPSetup{on-error=silent, locale=en}\n\\LPSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{LPSetup}.`,
  LPSetupPop: `\\LPSetupPush\n\\LPSetup{locale=en}\n\\LPSetupPop\nNgăn xếp cấu hình \\texttt{LPSetup} đã được khôi phục.`,
  LPClearWorkspace: `${BASE_MAT}\n\\LPClearWorkspace\nĐã xóa toàn bộ workspace đại số tuyến tính.`,
  LPScopeBegin: `\\LPScopeBegin\n\\LPMatrix{Mtmp}[entries={1,0;0,1}]\nTrong phạm vi: số dòng = \\(\\LPVal{Mtmp.rows}\\)\n\\LPScopeEnd`,
  LPScopeEnd: `\\LPScopeBegin\n\\LPMatrix{Mtmp}[entries={1,0;0,1}]\n\\LPScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.`,

  // 2. Khởi tạo & Giải Hệ, Ma trận, Quy hoạch tuyến tính
  LPSystem: `${BASE_SYS}\nTrạng thái: \\texttt{\\LPVal{G.status}}, nghiệm \\((x, y) = (\\LPVal{G.x},\\, \\LPVal{G.y})\\).`,
  LinAlgSystem: `\\LinAlgSystem{G}[eq={2*x+y=4, x-y=-1}]\nNghiệm: \\((x, y) = (\\LinAlgVal{G.x},\\, \\LinAlgVal{G.y})\\).`,
  LPIneqSystem: `${BASE_INEQ}\nDiện tích miền nghiệm: \\(S = \\LPPrint{R.area}[frac]\\).`,
  LinAlgIneqSystem: `\\LinAlgIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\nDiện tích miền: \\(S = \\LinAlgPrint{R.area}[frac]\\).`,
  LPObjective: `${BASE_INEQ}\n${BASE_OBJ}\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LPVal{Opt.max}\\).`,
  LinAlgObjective: `\\LinAlgIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LinAlgObjective{F}[expr={40*x+30*y}]\n\\LinAlgOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LinAlgVal{Opt.max}\\).`,
  LPMatrix: `${BASE_MAT}\nPhần tử \\(m_{11} = \\LPPrint{M.cell.1.1}[frac]\\), \\(m_{22} = \\LPPrint{M.cell.2.2}[frac]\\).`,
  LinAlgMatrix: `\\LinAlgMatrix{M}[entries={1/2,2;3,-4/5}]\nPhần tử \\(m_{11} = \\LinAlgPrint{M.cell.1.1}[frac]\\).`,
  LPOptimize: `${BASE_INEQ}\n${BASE_OBJ}\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LPVal{Opt.max}\\), \\(\\min F = \\LPVal{Opt.min}\\).`,
  LinAlgOptimize: `\\LinAlgIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LinAlgObjective{F}[expr={40*x+30*y}]\n\\LinAlgOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LinAlgVal{Opt.max}\\).`,
  LPSolve: `\\LPSystem{Gr}[eq={x+y=3, x-y=1}, solve=false]\n\\LPSolve{Gr}\nNghiệm sau khi giải: \\((x, y) = (\\LPVal{Gr.x},\\, \\LPVal{Gr.y})\\).`,
  LinAlgSolve: `\\LinAlgSystem{Gr}[eq={x+y=3, x-y=1}, solve=false]\n\\LinAlgSolve{Gr}\nNghiệm sau khi giải: \\((x, y) = (\\LinAlgVal{Gr.x},\\, \\LinAlgVal{Gr.y})\\).`,

  // 3. Truy xuất Giá trị & Biến
  LPVal: `${BASE_SYS}\nNghiệm thô: \\(x = \\LPVal{G.x},\\; y = \\LPVal{G.y}\\).`,
  LinAlgVal: `${BASE_SYS}\nNghiệm thô: \\(x = \\LinAlgVal{G.x},\\; y = \\LinAlgVal{G.y}\\).`,
  LPValStrict: `${BASE_SYS}\nNghiệm kiểm tra chặt: \\(x = \\LPValStrict{G.x},\\; y = \\LPValStrict{G.y}\\).`,
  LPGet: `${BASE_INEQ}\n${BASE_OBJ}\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\LPGet{Opt.max}[into=\\MaxVal]\nGiá trị cực đại lưu vào macro: \\(\\MaxVal\\).`,
  LinAlgGet: `${BASE_INEQ}\n${BASE_OBJ}\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\LinAlgGet{Opt.max}[into=\\MaxVal]\nGiá trị cực đại lưu vào macro: \\(\\MaxVal\\).`,
  LPPrint: `${BASE_INEQ}\nDiện tích: \\LPPrint{R.area}[frac] \\(\\approx\\) \\LPPrint{R.area}[dec].`,
  LinAlgPrint: `${BASE_INEQ}\nDiện tích: \\LinAlgPrint{R.area}[frac].`,

  // 4. Bảng biểu & Lời giải Sư phạm (Gauss, Miền, Đỉnh)
  LPPrintMatrix: `${BASE_MAT}\n\\[\n  M = \\LPPrintMatrix{M}[type=bmatrix]\n\\]`,
  LinAlgPrintMatrix: `${BASE_MAT}\n\\[\n  M = \\LinAlgPrintMatrix{M}[type=bmatrix]\n\\]`,
  LPPrintGaussSteps: `\\LPSystem{Ggauss}[eq={2*x+y=4, x-y=-1}]\n\\LPPrintGaussSteps{Ggauss}[style=system, annotate=false]`,
  LinAlgPrintGaussSteps: `\\LPSystem{Ggauss}[eq={2*x+y=4, x-y=-1}]\n\\LinAlgPrintGaussSteps{Ggauss}[style=system, annotate=false]`,
  LPPrintParamDiscussion: `${BASE_PARAM}\n\\LPPrintParamDiscussion{Q}[style=cases]`,
  LinAlgPrintParamDiscussion: `${BASE_PARAM}\n\\LinAlgPrintParamDiscussion{Q}[style=cases]`,
  LPExplainRegionSteps: `${BASE_INEQ}\n\\LPExplainRegionSteps{R}[style=compact, point={1,1}]`,
  LinAlgExplainRegionSteps: `${BASE_INEQ}\n\\LinAlgExplainRegionSteps{R}[style=compact, point={1,1}]`,
  LPPrintVertexList: `${BASE_INEQ}\nDanh sách đỉnh miền nghiệm: \\LPPrintVertexList{R}[sep=comma]`,
  LinAlgPrintVertexList: `${BASE_INEQ}\nDanh sách đỉnh miền nghiệm: \\LinAlgPrintVertexList{R}[sep=comma]`,
  LPPrintVertexTable: `${BASE_INEQ}\n${BASE_OBJ}\n\\LPOptimize{Opt}[region=R, obj=F]\n\\LPPrintVertexTable{Opt}[style=compact]`,
  LinAlgPrintVertexTable: `${BASE_INEQ}\n${BASE_OBJ}\n\\LPOptimize{Opt}[region=R, obj=F]\n\\LinAlgPrintVertexTable{Opt}[style=compact]`,

  // 5. Tiện ích CASIO & Cân bằng Phương trình Hóa học
  LPCasioSystemKeys: `${BASE_SYS}\n\\LPCasioSystemKeys{G}[model=880]`,
  LinAlgCasioSystemKeys: `${BASE_SYS}\n\\LinAlgCasioSystemKeys{G}[model=880]`,
  LPBalanceChemEq: `\\LPBalanceChemEq[reaction={Fe + O2 -> Fe2O3}, style=system, into=Fe]`,
  LinAlgBalanceChemEq: `\\LinAlgBalanceChemEq[reaction={Fe + O2 -> Fe2O3}, style=system, into=Fe]`,

  // 6. Vẽ TikZ — Miền nghiệm & Hệ Phương trình
  LinAlgDrawRegion: `${BASE_INEQ}\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n\\end{tikzpicture}`,
  LinAlgDrawSystem: `${BASE_SYS}\n\\begin{tikzpicture}\n  \\LinAlgDrawSystem{G}[line-labels=eq]\n\\end{tikzpicture}`,
  LinAlgDrawStep: `${BASE_INEQ}\n\\begin{tikzpicture}\n  \\LinAlgDrawStep{R}[step=2, title={Bước 2}]\n\\end{tikzpicture}`,

  // 7. Vẽ TikZ — Đường tham số, Hàm mục tiêu & Lưới nguyên
  LinAlgDrawParamLine: `\\begin{tikzpicture}\n  \\LinAlgDrawParamLine[eq={(m-1)*x+y=2*m-1}, values={-1,0,2}]\n\\end{tikzpicture}`,
  LinAlgDrawObjective: `${BASE_INEQ}\n${BASE_OBJ}\n\\LPOptimize{Opt}[region=R, obj=F]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgDrawObjective{Opt}[levels={all-vertices}]\n\\end{tikzpicture}`,
  LinAlgDrawLattice: `${BASE_INEQ}\n${BASE_OBJ}\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgDrawLattice{R}[count-into=\\Count, optimize-obj=F]\n\\end{tikzpicture}`,

  // 8. Vẽ TikZ — Điểm thử, Xuất Tọa độ & Khung Cornell
  LinAlgTestPoint: `${BASE_INEQ}\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgTestPoint{R}[points={T(1/2,1), N(4,1)}]\n\\end{tikzpicture}`,
  LinAlgExportCoords: `${BASE_INEQ}\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgExportCoords{R}[prefix=r-]\n  \\draw[dashed, red] (r-O) -- (r-B);\n\\end{tikzpicture}`,

  // 9. Hệ thống Theme
  LPTheme: `\\LPTheme{cornell-pastel}\n${BASE_INEQ}\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n\\end{tikzpicture}`,
  LPDefineTheme: `\\LPDefineTheme{my-lp}[sgk-vietnam]{grid=false, line-style={draw=blue, line width=1pt}}\n\\LPTheme{my-lp}\n${BASE_INEQ}\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n\\end{tikzpicture}`,
  LPThemeStyle: `\\LPTheme{sgk-vietnam}\nStyle đường viền mặc định: \\texttt{\\detokenize\\expandafter{\\LPThemeStyle{line-style}}}`,
};

export const LINALG_COMPUTE_MWES = MWE;
export default MWE;
