// Self-contained, runnable MWE registry for all 53 public commands of TrigCompute (fasttrig.sty)

const BASE_ANG = `\\TrigAngle{angA}[angle={30deg}]`;
const BASE_EQ = `\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]`;
const BASE_EQ_DOM = `${BASE_EQ}\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]`;
const BASE_WAVE = `\\TrigWave{wSin}[expr={2*sin(2*x - pi/3) + 1}, var=x]`;
const BASE_TRI = `\\TrigTriangle{triA}[b=8, c=5, A=60deg]`;
const BASE_MOD = `\\TrigModel{ferris}[type=ferris-wheel, radius=25, center-height=28, period=120, start-pos=bottom, target-height=40]`;

const MWE = {
  // 1. Cấu hình, Phiên bản & Phạm vi
  TrigVersion: `Phiên bản \\texttt{fasttrig}: \\textbf{\\TrigVersion}`,
  TrigVersionDate: `Ngày phát hành \\texttt{fasttrig}: \\textbf{\\TrigVersionDate}`,
  TrigRequireVersion: `\\TrigRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\TrigVersion}).`,
  TrigSetup: `\\TrigSetup{on-error=warning, locale=vi, backend=exact}\n${BASE_ANG}\nGiá trị sin: $\\TrigVal{angA.sin}$.`,
  TrigSetupPush: `\\TrigSetupPush\n\\TrigSetup{on-error=silent, locale=en}\n\\TrigSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{TrigSetup}.`,
  TrigSetupPop: `\\TrigSetupPush\n\\TrigSetup{locale=en}\n\\TrigSetupPop\nNgăn xếp cấu hình \\texttt{TrigSetup} đã được khôi phục.`,
  TrigClearWorkspace: `${BASE_ANG}\n\\TrigClearWorkspace\nĐã xóa sạch toàn bộ bảng đối tượng \\texttt{TrigCompute}.`,
  TrigScopeBegin: `\\TrigScopeBegin\n\\TrigAngle{tmpA}[angle={45deg}]\nTrong phạm vi: $\\cos(45^\\circ) = \\TrigVal{tmpA.cos}$.\n\\TrigScopeEnd`,
  TrigScopeEnd: `\\TrigScopeBegin\n\\TrigAngle{tmpA}[angle={45deg}]\n\\TrigScopeEnd\nĐã giải phóng đối tượng tạm trong phạm vi cục bộ.`,

  // 2. Góc, Biến đổi & Kiểm chứng Lượng giác
  TrigAngle: `\\TrigAngle{a1}[angle={15deg}]\nĐổi sang radian: $\\TrigVal{a1.rad_tex}$, giá trị $\\sin = \\TrigVal{a1.sin}$.`,
  TrigConvert: `\\TrigConvert{cv1}[angle={150deg}, to=rad]\nKết quả quy đổi: $150^\\circ = \\TrigVal{cv1.rad_tex}$.`,
  TrigFromValue: `\\TrigFromValue{fv1}[given={sin=3/5}, quadrant=2, var=a, eval={sin(2*a)}]\nVới $\\sin a = \\tfrac{3}{5}$ (góc phần tư II): $\\sin 2a = \\TrigVal{fv1.eval_tex}$.`,
  TrigReduce: `\\TrigReduce{rd1}[expr={sin(pi/2 + x) + cos(pi - x) - tan(3*pi - x)}, var=x]\nBiểu thức rút gọn: $\\TrigVal{rd1.result_tex}$.`,
  TrigIdentity: `\\TrigIdentity{id1}[op=harmonic, expr={sin(x) + sqrt(3)*cos(x)}]\nBiến đổi điều hòa: $\\TrigVal{id1.result_tex}$.`,
  TrigVerify: `\\TrigVerify{vf1}[lhs={sin(2*x)/(1 + cos(2*x))}, rhs={tan(x)}, var=x]\nTrạng thái kiểm chứng đồng nhất thức: \\texttt{\\TrigVal{vf1.verified}}.`,

  // 3. Họ nghiệm, Phương trình, Bất phương trình & Tham số
  TrigRootSet: `\\TrigRootSet{rs1}[families={pi/4 + k*pi}]\nSố họ nghiệm: \\TrigVal{rs1.family_count}.`,
  TrigCombineRoots: `\\TrigCombineRoots{comb1}[families={pi/6 + k*pi, 5*pi/6 + k*pi}, var=x]\nHọ nghiệm gộp: $\\TrigVal{comb1.tex}$.`,
  TrigExcludeRoots: `${BASE_EQ}\n\\TrigExcludeRoots{eq1}[exclude={sin(x) = 0}, into=eqEx]\nSố họ nghiệm sau khi loại: \\TrigVal{eqEx.family_count}.`,
  TrigFilterDomain: `${BASE_EQ}\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]\nSố nghiệm trên $[0; 2\\pi]$: \\TrigVal{eqDom.count}.`,
  TrigSolveEq: `\\TrigSolveEq{eqS}[expr={cos(3*x) = 0}, var=x]\n\\TrigPrintSolutions{eqS}`,
  TrigSolveIneq: `\\TrigSolveIneq{iq1}[expr={sin(x) > 1/2}, var=x]\nTập nghiệm BPT: $\\TrigVal{iq1.tex}$.`,
  TrigParamEq: `\\TrigParamEq{pm1}[expr={sin(x) + sqrt(3)*cos(x) = m}, param=m, cond={has-solution}]\nĐiều kiện có nghiệm: $\\TrigVal{pm1.condition}$.`,

  // 4. Hàm sóng, Cực trị, Tam giác & Mô hình
  TrigWave: `${BASE_WAVE}\nChu kỳ hàm sóng: $T = \\TrigVal{wSin.period_tex}$.`,
  TrigExtrema: `\\TrigExtrema{ex1}[expr={sin(x) + cos(x)}, var=x]\nGTLN: $\\TrigVal{ex1.max_tex}$, GTNN: $\\TrigVal{ex1.min_tex}$.`,
  TrigTriangle: `${BASE_TRI}\nCạnh $a = \\TrigVal{triA.a}$, diện tích $S = \\TrigVal{triA.area_tex}$.`,
  TrigModel: `${BASE_MOD}\nĐộ cao cực đại của cabin: $h_{\\max} = \\TrigVal{ferris.max_height}$ m.`,

  // 5. Truy xuất Giá trị & Xuất Tọa độ
  TrigVal: `${BASE_ANG}\nGiá trị $\\sin(30^\\circ) = \\TrigVal{angA.sin}$, $\\cos(30^\\circ) = \\TrigVal{angA.cos}$.`,
  TrigValStrict: `${BASE_ANG}\nTruy xuất nghiêm ngặt: $30^\\circ = \\TrigValStrict{angA.rad_tex}$.`,
  TrigPrint: `${BASE_ANG}\nHiển thị định dạng: $\\TrigPrint{angA.rad}$.`,
  TrigGet: `${BASE_ANG}\n\\TrigGet{angA.deg}[into=\\DegVal]\nGiá trị góc lưu vào macro: $\\DegVal$.`,
  TrigExportCoords: `${BASE_TRI}\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=4.5cm]\n  \\TrigExportCoords{triA}[prefix=t]\n\\end{tikzpicture}\n\\par\\noindent Đã xuất tọa độ đỉnh tam giác theo tiền tố \\texttt{t}.`,

  // 6. Bảng, Lời giải & Đề thi THPT
  TrigPrintValueTable: `\\TrigPrintValueTable`,
  TrigPrintSignTable: `\\TrigWave{wS}[expr={sin(x)}, var=x]\n\\TrigPrintSignTable{wS}[range={0, 2*pi}, show-extrema=true]`,
  TrigPrintTriangleReport: `${BASE_TRI}\n\\TrigPrintTriangleReport{triA}[show-steps=true, fmt=exact]`,
  TrigPrintSolutions: `${BASE_EQ}\n\\TrigPrintSolutions{eq1}`,
  TrigPrintDomainRoots: `${BASE_EQ_DOM}\n\\TrigPrintDomainRoots{eqDom}[show-sum=true]`,
  TrigExplainAngle: `\\TrigFromValue{fv1}[given={sin=3/5}, quadrant=2, var=a]\n\\TrigExplainAngle{fv1}`,
  TrigExplainEq: `${BASE_EQ_DOM}\n\\TrigExplainEq{eq1}[domain=eqDom, style=textbook]`,
  TrigExplainExtrema: `\\TrigExtrema{exA}[expr={sin(x) + cos(x)}, var=x]\n\\TrigExplainExtrema{exA}`,
  TrigBuildTrueFalse: `${BASE_EQ_DOM}\n\\TrigBuildTrueFalse{eq1}[domain=eqDom, seed=0, into=tfA]\n\\TrigPrintTrueFalseItems{tfA}[mode=student, layout=1col]`,
  TrigPrintTrueFalseItems: `${BASE_EQ_DOM}\n\\TrigBuildTrueFalse{eq1}[domain=eqDom, seed=0, into=tfA]\n\\TrigPrintTrueFalseItems{tfA}[mode=student, layout=1col]`,
  TrigFormatShortAnswer: `${BASE_EQ_DOM}\n\\TrigFormatShortAnswer{eqDom.count}[into=\\AnsInt]\nĐáp án điền ô quét OMR: \\textbf{\\AnsInt}.`,

  // 7. Vẽ TikZ — Đường tròn, Sóng, Tam giác & Mô hình
  TrigDrawBaseCircle: `\\begin{tikzpicture}\n  \\TrigDrawBaseCircle[radius=2cm]\n\\end{tikzpicture}\n\\par\\noindent Khung đường tròn lượng giác cơ sở.`,
  TrigDrawDirectedArc: `\\begin{tikzpicture}\n  \\TrigDrawBaseCircle[radius=2cm]\n  \\TrigDrawDirectedArc[start=0, end={pi/3}]\n\\end{tikzpicture}\n\\par\\noindent Cung lượng giác định hướng từ $0$ đến $\\frac{\\pi}{3}$.`,
  TrigDrawPoints: `\\TrigSolveEq{eqU}[expr={sin(x) = 1/2}, var=x]\n\\begin{tikzpicture}\n  \\TrigDrawBaseCircle[radius=2cm]\n  \\TrigDrawPoints{eqU}\n\\end{tikzpicture}\n\\par\\noindent Điểm biểu diễn nghiệm của $\\sin x = \\frac{1}{2}$.`,
  TrigDrawAxisLine: `\\begin{tikzpicture}\n  \\TrigDrawAxisLine[func=sin, value=1/2]\n\\end{tikzpicture}\n\\par\\noindent Đường thẳng gióng $\\sin x = \\frac{1}{2}$.`,
  TrigDrawUnitCircle: `\\TrigSolveEq{eqU}[expr={sin(x) = 1/2}, var=x]\n\\begin{tikzpicture}\n  \\TrigDrawUnitCircle{eqU}[theme=sgk-vietnam]\n\\end{tikzpicture}`,
  TrigDrawWave: `\\TrigWave{wS}[expr={sin(x)}, var=x]\n\\begin{tikzpicture}\n  \\TrigDrawWave{wS}[theme=sgk-vietnam, range={-pi, pi}, width=6cm, height=3cm]\n\\end{tikzpicture}`,
  TrigDrawTriangle: `${BASE_TRI}\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=5cm]\n\\end{tikzpicture}`,
  TrigDrawModel: `\\TrigModel{ferris}[type=ferris-wheel, radius=25, center-height=28, period=120, start-pos=bottom]\n\\begin{tikzpicture}\n  \\TrigDrawModel{ferris}[width=5cm, theme=sgk-vietnam]\n\\end{tikzpicture}`,

  // 8. Hệ thống Theme
  TrigTheme: `\\TrigTheme{cornell-pastel}\n${BASE_TRI}\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=4.5cm]\n\\end{tikzpicture}`,
  TrigDefineTheme: `\\TrigDefineTheme{my-trig}[sgk-vietnam]{bg=white}\n\\TrigTheme{my-trig}\n${BASE_TRI}\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=4.5cm]\n\\end{tikzpicture}`,
  TrigThemeStyle: `\\TrigTheme{sgk-vietnam}\nStyle đang kích hoạt: \\texttt{\\TrigThemeStyle{theme}}.`,
};

export const TRIG_COMPUTE_MWES = MWE;
export default MWE;
