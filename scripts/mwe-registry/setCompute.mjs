// Self-contained, runnable MWE registry for all 68 public commands of SetCompute (fastset.sty)

const BASE_A = `\\SetReal{A}[expr={[-2; 3)}]`;
const BASE_B = `\\SetReal{B}[expr={[0; 5]}]`;
const BASE_F1 = `\\SetFinite{F1}[elements={1, 2, 3}]`;
const BASE_F2 = `\\SetFinite{F2}[elements={1, 2, 3, 4}]`;
const BASE_PF = `\\SetFinite{F2}[elements={1, 2}]\n\\SetPowerSet{PF}[of=F2]`;
const BASE_CART = `\\SetFinite{F1}[elements={1, 2}]\n\\SetFinite{F2}[elements={3, 4}]\n\\SetCartesian{Cart}[first=F1, second=F2]`;
const BASE_VC = `\\SetVennCount{VC}[mode=exact, universe=30, sets={A,B}, counts={A:15, B:12, A&B:5}]`;
const BASE_L1 = `\\LogicExpr{L1}[expr={p => q}, normal-forms=true]`;
const BASE_CD1 = `\\LogicCondition{Cd1}[p={x > 2}, q={x^2 > 4}, domain=R]`;
const BASE_K1 = `\\LogicKarnaugh{K1}[vars={A, B, C, D}, minterms={0, 2, 8, 10}]`;

const MWE = {
  // 1. Cấu hình, Phiên bản & Phạm vi
  SetVersion: `Phiên bản \\texttt{fastset}: \\textbf{\\SetVersion}`,
  SetVersionDate: `Ngày phát hành \\texttt{fastset}: \\textbf{\\SetVersionDate}`,
  SetRequireVersion: `\\SetRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\SetVersion}).`,
  SetSetup: `\\SetSetup{on-error=warning, locale=vi, backend=exact}\n${BASE_F1}\nSố phần tử: \\(|F_1| = \\SetVal{F1.card}\\).`,
  SetSetupPush: `\\SetSetupPush\n\\SetSetup{on-error=silent, locale=en}\n\\SetSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{SetSetup}.`,
  SetSetupPop: `\\SetSetupPush\n\\SetSetup{locale=en}\n\\SetSetupPop\nNgăn xếp cấu hình \\texttt{SetSetup} đã được khôi phục.`,
  SetClearWorkspace: `${BASE_F1}\n\\SetClearWorkspace\nĐã xóa toàn bộ workspace tập hợp (truy vấn sau xóa: \\texttt{\\SetVal{F1.card}}).`,
  SetScopeBegin: `\\SetScopeBegin\n\\SetFinite{Ftmp}[elements={7, 8}]\nTrong phạm vi: \\(|F_{\\text{tmp}}| = \\SetVal{Ftmp.card}\\)\n\\SetScopeEnd`,
  SetScopeEnd: `\\SetScopeBegin\n\\SetFinite{Ftmp}[elements={7, 8}]\n\\SetScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.`,

  // 2. Tập Số thực, Bất phương trình & Tham số m
  SetReal: `${BASE_A}\nBiểu diễn: \\(\\SetPrint{A}\\).`,
  SetEval: `${BASE_A}\n${BASE_B}\n\\SetEval{C}[expr={A \\cap B}]\nGiao hai tập: \\(A \\cap B = \\SetPrint{C}\\).`,
  SetRelation: `${BASE_A}\n${BASE_B}\n\\SetEval{C}[expr={A \\cap B}]\n\\SetRelation{Rel}[first=C, second=A, type=subset]\nKiểm tra \\(C \\subset A\\): \\textbf{\\SetVal{Rel.result}}.`,
  SetFromIneq: `\\SetFromIneq{Iq}[expr={2*x - 3 <= 5}]\nTập nghiệm BPT: \\(S = \\SetPrint{Iq}\\).`,
  SetParamInterval: `\\SetParamInterval{Am}[param=m, expr={[m-1; m+3]}, require-nonempty=true]\nĐiều kiện khác rỗng: \\(\\SetPrint{Am}\\).`,
  SetParamCondition: `${BASE_B}\n\\SetParamInterval{Am}[param=m, expr={[m-1; m+3]}, require-nonempty=true]\n\\SetParamCondition{P1}[cond={Am \\cap B != empty}, domain-m={[-5; 10]}]\nMiền giá trị tham số \\(m\\): \\(\\SetPrint{P1}\\).`,

  // 3. Tập Hữu hạn, Phép đếm & Biểu đồ Ven
  SetFinite: `${BASE_F1}\nSố phần tử: \\(|F_1| = \\SetVal{F1.card}\\), liệt kê: \\(\\SetPrintElements{F1}\\).`,
  SetPowerSet: `${BASE_PF}\nSố tập con của \\(F_2\\): \\(|\\mathcal{P}(F_2)| = \\SetVal{PF.count}\\).`,
  SetBetween: `${BASE_F1}\n${BASE_F2}\n\\SetBetween{Bw}[lower=F1, upper=F2]\n\\SetPrintBetween{Bw}`,
  SetCartesian: `${BASE_CART}\nSố cặp tích Đề-các: \\(|F_1 \\times F_2| = \\SetVal{Cart.count}\\).`,
  SetVenn: `${BASE_F1}\n${BASE_F2}\n\\SetVenn{V1}[sets={F1, F2}]\nHợp hai tập: \\(|F_1 \\cup F_2| = \\SetVal{V1.union}\\).`,
  SetVennCount: `${BASE_VC}\nSố phần tử thuộc \\(A \\cup B\\): \\(\\SetVal{VC.union}\\).`,

  // 4. Logic Mệnh đề, Điều kiện, Lượng từ & Karnaugh
  LogicExpr: `${BASE_L1}\nHằng đúng (tautology): \\textbf{\\SetVal{L1.tautology}}, DNF: \\(\\SetPrint{L1}\\).`,
  SetLogicExpr: `\\SetLogicExpr{L1}[expr={p => q}, normal-forms=true]\nHằng đúng: \\textbf{\\SetVal{L1.tautology}}.`,
  LogicEquiv: `\\LogicEquiv{E1}[lhs={\\neg(p \\land q)}, rhs={\\neg p \\lor \\neg q}]\nTương đương logic (De Morgan): \\textbf{\\SetVal{E1.equiv}}.`,
  SetLogicEquiv: `\\SetLogicEquiv{E1}[lhs={\\neg(p \\land q)}, rhs={\\neg p \\lor \\neg q}]\nTương đương logic: \\textbf{\\SetVal{E1.equiv}}.`,
  LogicTransform: `\\LogicTransform{Tr1}[expr={p => q}, op=converse]\nMệnh đề đảo của \\(p \\Rightarrow q\\): \\(\\SetPrint{Tr1}\\).`,
  SetLogicTransform: `\\SetLogicTransform{Tr1}[expr={p => q}, op=converse]\nMệnh đề đảo: \\(\\SetPrint{Tr1}\\).`,
  LogicCondition: `${BASE_CD1}\n\\LogicExplain{Cd1}`,
  SetLogicCondition: `\\SetLogicCondition{Cd1}[p={x > 2}, q={x^2 > 4}, domain=R]\n\\SetLogicExplain{Cd1}`,
  LogicQuantifier: `\\LogicQuantifier{Q1}[quant=forall, var=x, domain=R, pred={x^2 + 1 > 0}]\nChân trị: \\textbf{\\SetVal{Q1.truth}}.`,
  SetLogicQuantifier: `\\SetLogicQuantifier{Q1}[quant=forall, var=x, domain=R, pred={x^2 + 1 > 0}]\nChân trị: \\textbf{\\SetVal{Q1.truth}}.`,
  LogicKarnaugh: `${BASE_K1}\nDạng SOP tối tiểu: \\(\\SetVal{K1.sop}\\).`,
  SetLogicKarnaugh: `\\SetLogicKarnaugh{K1}[vars={A, B, C, D}, minterms={0, 2, 8, 10}]\nDạng SOP tối tiểu: \\(\\SetVal{K1.sop}\\).`,

  // 5. Truy xuất Giá trị & Payload
  SetVal: `${BASE_F1}\nTruy xuất thô expandable: \\(|F_1| = \\SetVal{F1.card}\\).`,
  SetValStrict: `${BASE_F1}\nTruy xuất chặt chẽ: \\(|F_1| = \\SetValStrict{F1.card}\\).`,
  SetPrint: `${BASE_A}\nBiểu diễn LaTeX: \\(\\SetPrint{A}\\).`,
  SetGet: `${BASE_A}\n\\SetGet{A.tex}[into=\\AVal]\nGiá trị lưu vào macro: \\(\\AVal\\).`,

  // 6. Bảng biểu, Lời giải & Đề thi THPT
  SetPrintSteps: `${BASE_A}\n\\SetPrintSteps{A}`,
  SetPrintVennReport: `${BASE_VC}\n\\SetPrintVennReport{VC}`,
  SetPrintElements: `${BASE_F1}\nCác phần tử của \\(F_1\\): \\SetPrintElements{F1}`,
  SetPrintBetween: `${BASE_F1}\n${BASE_F2}\n\\SetBetween{Bw}[lower=F1, upper=F2]\n\\SetPrintBetween{Bw}`,
  LogicPrintTruthTable: `${BASE_L1}\n\\LogicPrintTruthTable{L1}[labels=ds]`,
  SetLogicPrintTruthTable: `${BASE_L1}\n\\SetLogicPrintTruthTable{L1}[labels=ds]`,
  LogicExplain: `${BASE_CD1}\n\\LogicExplain{Cd1}`,
  SetLogicExplain: `${BASE_CD1}\n\\SetLogicExplain{Cd1}`,
  SetBuildTrueFalse: `\\SetBuildTrueFalse{TF1}[topic=mixed, seed=1]\n\\SetPrintTrueFalseItems{TF1}[mode=student, layout=1col]`,
  SetPrintTrueFalseItems: `\\SetBuildTrueFalse{TF1}[topic=mixed, seed=1]\n\\SetPrintTrueFalseItems{TF1}[mode=teacher, layout=1col]`,
  SetFormatShortAnswer: `\\SetFormatShortAnswer{5/2}[target=\\ShortAns, decimals=0]\nĐáp án điền số: \\textbf{\\ShortAns}`,

  // 7. Vẽ TikZ — Trục số thực & Xuất Tọa độ
  SetDrawNumberLine: `${BASE_A}\n\\SetDrawNumberLine{A}[theme=sgk-vietnam]`,
  SetDrawCompareLines: `${BASE_A}\n${BASE_B}\n\\SetDrawCompareLines{A, B}[step=beamer]`,
  SetDrawNumberHierarchy: `\\SetDrawNumberHierarchy{}[samples={3, 0, -2, 1/2, sqrt(2)}]`,
  SetExportCoords: `${BASE_A}\n\\begin{tikzpicture}\n  \\SetExportCoords{A}[prefix=a_]\n  \\node at (0,0) {Đã xuất tọa độ cho \\(A = [-2; 3)\\)};\n\\end{tikzpicture}`,

  // 8. Vẽ TikZ — Venn, Hasse, Đề-các & Karnaugh
  SetDrawVenn: `${BASE_VC}\n\\SetDrawVenn{VC}[show-counts=true]`,
  SetDrawHasse: `${BASE_PF}\n\\SetDrawHasse{PF}`,
  SetDrawCartesian: `${BASE_CART}\n\\SetDrawCartesian{Cart}`,
  SetLogicDrawKarnaugh: `${BASE_K1}\n\\SetLogicDrawKarnaugh{K1}`,
  LogicDrawKarnaugh: `${BASE_K1}\n\\LogicDrawKarnaugh{K1}`,

  // 9. Hệ thống Theme
  SetTheme: `\\SetTheme{sgk-vietnam}\n${BASE_A}\n\\SetDrawNumberLine{A}`,
  SetDefineTheme: `\\SetDefineTheme{my-set}[sgk-vietnam]{bg=white}\n\\SetTheme{my-set}\n${BASE_A}\n\\SetDrawNumberLine{A}`,
  SetThemeStyle: `\\SetTheme{sgk-vietnam}\nTheme hiện hành: \\texttt{\\SetThemeStyle{theme}}, nền: \\texttt{\\SetThemeStyle{bg}}`,
};

export const SET_COMPUTE_MWES = MWE;
export default MWE;
