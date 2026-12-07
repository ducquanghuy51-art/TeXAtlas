// Self-contained, runnable MWE registry for all 63 public commands of ProbCompute (fastprob.sty)

const BASE_TREE = `\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]`;
const BASE_BIN = `\\ProbBinomial{X}[n=4, p=1/2]`;
const BASE_EV = `\\ProbEvents{ev}[p-a=.6, p-b=.5, p-ab=.3]`;
const BASE_IE = `\\ProbIncExc{ie}[sets={A:40,B:35,A&B:12}, universe=100]`;
const BASE_TAB = `\\ProbTable{tb}[counts={{38,2},{12,148}}, rows={A,nA}, cols={B,nB}, row-labels={{D},{H}}, col-labels={{P},{N}}]`;

const MWE = {
  // 1. Cấu hình, Phiên bản & Phạm vi
  ProbVersion: `Phiên bản \\texttt{fastprob}: \\textbf{\\ProbVersion}`,
  ProbVersionDate: `Ngày phát hành \\texttt{fastprob}: \\textbf{\\ProbVersionDate}`,
  ProbRequireVersion: `\\ProbRequireVersion{2.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{2.0.0}: đạt (hiện tại \\textbf{\\ProbVersion}).`,
  ProbSetup: `\\ProbSetup{on-error=warning, locale=vi, strict=true}\n\\ProbCount{c1}[op=comb, n=5, k=2]\nSố tổ hợp: \\(C_5^2 = \\ProbVal{c1.value}\\).`,
  ProbSetupPush: `\\ProbSetupPush\n\\ProbSetup{on-error=silent, locale=en}\n\\ProbSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{ProbSetup}.`,
  ProbSetupPop: `\\ProbSetupPush\n\\ProbSetup{locale=en}\n\\ProbSetupPop\nNgăn xếp cấu hình \\texttt{ProbSetup} đã được khôi phục.`,
  ProbClearWorkspace: `\\ProbCount{c1}[op=comb, n=5, k=2]\n\\ProbClearWorkspace\nĐã xóa toàn bộ workspace xác suất (truy vấn sau xóa: \\texttt{\\ProbVal{c1.value}}).`,
  ProbScopeBegin: `\\ProbScopeBegin\n\\ProbCount{ctmp}[op=comb, n=4, k=2]\nTrong phạm vi: \\(C_4^2 = \\ProbVal{ctmp.value}\\)\n\\ProbScopeEnd`,
  ProbScopeEnd: `\\ProbScopeBegin\n\\ProbCount{ctmp}[op=comb, n=4, k=2]\n\\ProbScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.`,

  // 2. Tổ hợp, Xác suất Cổ điển & Nhị thức Newton
  ProbCount: `\\ProbCount{c1}[op=comb, n=52, k=5]\nSố cách chọn 5 lá từ 52 lá: \\(\\ProbVal{c1.value}\\).`,
  ProbClassical: `\\ProbClassical{cl}[favorable={C(6,2)*C(4,1)+C(6,3)}, omega={C(10,3)}]\nXác suất: \\(P = \\ProbPrint{cl.prob}\\).`,
  ProbNewton: `\\ProbNewton{nw}[expr={(2*x-3/x^2)^6}, find-power=0, find-max-coeff=true]\nTổng số hạng: \\(\\ProbVal{nw.term_count}\\), hệ số lớn nhất: \\(\\ProbVal{nw.max_coeff}\\).`,
  ProbUrn: `\\ProbUrn{urn}[items={red:6, blue:4}, draw=3, event={red>=2}]\nXác suất lấy được ít nhất 2 bi đỏ: \\(P = \\ProbPrint{urn.prob}\\).`,

  // 3. Biến cố, Bao hàm–Loại trừ & Không gian mẫu
  ProbEvents: `${BASE_EV}\nXác suất hợp: \\(P(A\\cup B) = \\ProbPrint{ev.p_union}\\).`,
  ProbEventQuery: `${BASE_EV}\n\\ProbEventQuery{ev}[expr={A and not B}, given={A or B}, into=q]\nXác suất có điều kiện: \\(P = \\ProbPrint{q.prob}\\).`,
  ProbIncExc: `${BASE_IE}\nSố phần tử thuộc \\(A\\cup B\\): \\(\\ProbVal{ie.union}\\).`,

  // 4. Cây Xác suất, Bảng Chéo & Công thức Bayes
  ProbTree: `${BASE_TREE}\n\\ProbTotalProb{T}[event=B, into=tot]\nXác suất toàn phần \\(P(B) = \\ProbPrint{tot.prob}\\).`,
  ProbTotalProb: `${BASE_TREE}\n\\ProbTotalProb{T}[event=B, into=tot]\n\\(P(B) = \\ProbPrint{tot.prob}\\).`,
  ProbTable: `${BASE_TAB}\nTổng mẫu: \\(\\ProbVal{tb.total}\\).`,
  ProbTableToTree: `${BASE_TAB}\n\\ProbTableToTree{tb}[into=fromtab]\nTổng số phần tử trên cây: \\(\\ProbVal{fromtab.total}\\).`,
  ProbBayes: `${BASE_TREE}\n\\ProbTotalProb{T}[event=B,into=tot]\n\\ProbBayes{T}[hypothesis=A1,evidence=B,into=bs]\n\\ProbExplainBayes{bs}`,

  // 5. Biến Ngẫu nhiên & Phân bố Xác suất
  ProbRV: `\\ProbRV{rv}[dist={1/1/4, 2/1/2, 3/auto}]\nKỳ vọng \\(E(X) = \\ProbPrint{rv.mean}\\), phương sai \\(V(X) = \\ProbPrint{rv.var}\\).`,
  ProbRVTransform: `\\ProbRV{rv}[dist={1/1/4, 2/1/2, 3/auto}]\n\\ProbRVTransform{rv}[linear={-2,3}, into=lin]\nKỳ vọng biến đổi \\(E(-2X+3) = \\ProbPrint{lin.mean}\\).`,
  ProbBinomial: `${BASE_BIN}\nPhân bố nhị thức \\(B(4, 1/2)\\): \\(E(X) = \\ProbPrint{X.mean}\\), \\(V(X) = \\ProbPrint{X.var}\\).`,
  ProbHypergeom: `\\ProbHypergeom{hyp}[pop=10, success=4, draw=3]\nKỳ vọng siêu bội: \\(E(X) = \\ProbPrint{hyp.mean}\\).`,
  ProbGeometric: `\\ProbGeometric{geo}[p=1/2, max-k=5]\nXác suất tích lũy \\(P(X \\le 3) = \\ProbPrint{geo.cdf.3}\\).`,
  ProbPoisson: `\\ProbPoisson{poi}[lambda=2, max-k=20]\nKỳ vọng Poisson: \\(E(X) = \\ProbPrint{poi.mean}\\).`,

  // 6. Truy xuất Giá trị & Biến
  ProbVal: `\\ProbCount{c1}[op=comb, n=5, k=2]\nGiá trị thô: \\(C_5^2 = \\ProbVal{c1.value}\\).`,
  ProbValStrict: `\\ProbCount{c1}[op=comb, n=5, k=2]\nGiá trị kiểm tra chặt: \\(C_5^2 = \\ProbValStrict{c1.value}\\).`,
  ProbGet: `\\ProbClassical{cl}[favorable=3, omega=8]\n\\ProbGet{cl.prob}[into=\\MyProb]\nLưu vào macro: \\(\\MyProb\\).`,
  ProbPrint: `\\ProbClassical{cl}[favorable=3, omega=8]\nĐịnh dạng phân số: \\(\\ProbPrint{cl.prob}\\), thập phân: \\(\\ProbPrint{cl.prob}[fmt=dec, decimals=3]\\).`,

  // 7. Bảng biểu, Lời giải & Đề thi THPT 2025+
  ProbPrintNewton: `\\ProbNewton{nw}[expr={(x+2)^4}]\n\\ProbPrintNewton{nw}`,
  ProbPrintTreeTable: `${BASE_TREE}\n\\ProbBayes{T}[hypothesis=A1,evidence=B,into=bs]\n\\ProbPrintTreeTable{T}[highlight=bs]`,
  ProbExplainBayes: `${BASE_TREE}\n\\ProbTotalProb{T}[event=B, into=tot]\n\\ProbExplainBayes{tot}`,
  ProbPrintTable: `${BASE_TAB}\n\\ProbPrintTable{tb}[mode=percent, highlight=A.B]`,
  ProbPrintRVTable: `\\ProbRV{rv}[dist={1/1/4, 2/1/2, 3/auto}]\n\\ProbPrintRVTable{rv}[show-cdf=true]`,
  ProbBuildTrueFalse: `${BASE_BIN}\n\\ProbBuildTrueFalse{X}[seed=42,into=tf1]\nĐã sinh \\(\\ProbVal{tf1.item_count}\\) mệnh đề Đúng/Sai.`,
  ProbPrintTrueFalseItems: `${BASE_BIN}\n\\ProbBuildTrueFalse{X}[seed=42,into=tf1]\n\\ProbPrintTrueFalseItems{tf1}[mode=student,show-levels=true,layout=2col]`,
  ProbFormatShortAnswer: `\\ProbClassical{cl}[favorable=3, omega=8]\n\\ProbFormatShortAnswer{cl.prob}[decimals=2, into=\\Short]\nĐáp án phiếu tô: \\textbf{\\Short}`,

  // 8. Vẽ TikZ — Sơ đồ Cây, Biểu đồ Ven & Không gian mẫu
  ProbDrawTree: `${BASE_TREE}\n\\ProbDrawTree{T}[show-joint=false]`,
  ProbDrawVenn: `${BASE_EV}\n\\ProbDrawVenn{ev}[width=40mm,show-probs=true]`,
  ProbDrawSampleSpace: `\\ProbDrawSampleSpace[x={1,4}, y={1,4}, event={x+y>=5}, show-count=true]`,
  ProbDrawPascal: `\\ProbDrawPascal[mode=symbol, cell-size=5mm, highlight-row=4]`,

  // 9. Vẽ TikZ — Phân bố PMF, CDF, Tọa độ & Khung Cornell
  ProbDrawDistribution: `${BASE_BIN}\n\\ProbDrawDistribution{X}[show-mean=true]`,
  ProbDrawCDF: `${BASE_BIN}\n\\ProbDrawCDF{X}[width=55mm]`,
  ProbExportCoords: `${BASE_TREE}\n\\begin{tikzpicture}\n  \\ProbExportCoords{T}[show-joint=false, prefix=p-]\n  \\node[above] at (p-root) {Gốc};\n\\end{tikzpicture}`,

  // 10. Hệ thống Theme
  ProbTheme: `\\ProbTheme{sgk-vietnam}\n${BASE_BIN}\n\\ProbDrawDistribution{X}[show-mean=true]`,
  ProbDefineTheme: `\\ProbDefineTheme{my-prob}[sgk-vietnam]{axis-color=black}\n\\ProbTheme{my-prob}\n${BASE_BIN}\n\\ProbDrawDistribution{X}`,
  ProbThemeStyle: `\\ProbTheme{sgk-vietnam}\nTheme hiện hành: \\texttt{\\ProbThemeStyle{theme}}`,
};

export const PROB_COMPUTE_MWES = MWE;
export default MWE;
