// Self-contained, runnable MWE registry for all 70 public commands of SeqCompute (fastseq.sty)

const BASE_AP = `\\SeqAP{ap1}[u1=1, d=3]`;
const BASE_GP = `\\SeqGP{gp1}[u1=4, q=1/2]`;
const BASE_FORMULA = `\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]`;
const BASE_REC = `\\SeqRecurrence{rec1}[init={2}, expr={(1/2)*u_n + 3}]`;
const BASE_LIM = `${BASE_FORMULA}\n\\SeqLimit{dayA}[epsilon=0.4, into=limA]`;
const BASE_LOAN = `\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]`;
const BASE_LOAN2 = `\\FinLoan{vayGoc}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-principal]`;
const BASE_CMP = `${BASE_LOAN}\n${BASE_LOAN2}\n\\FinCompare{ssVay}[first=vayDeu, second=vayGoc, labels={Trả đều, Gốc đều}]`;
const BASE_COMP = `\\FinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]`;

const MWE = {
  // 1. Cấu hình, Phiên bản & Phạm vi
  SeqVersion: `Phiên bản \\texttt{fastseq}: \\textbf{\\SeqVersion}`,
  SeqVersionDate: `Ngày phát hành \\texttt{fastseq}: \\textbf{\\SeqVersionDate}`,
  SeqRequireVersion: `\\SeqRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\SeqVersion}).`,
  SeqSetup: `\\SeqSetup{on-error=warning, locale=vi, backend=exact}\n${BASE_AP}\nSố hạng thứ 5: \\(u_5 = \\SeqPrint{ap1.term.5}\\).`,
  SeqSetupPush: `\\SeqSetupPush\n\\SeqSetup{on-error=silent, locale=en}\n\\SeqSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{SeqSetup}.`,
  SeqSetupPop: `\\SeqSetupPush\n\\SeqSetup{locale=en}\n\\SeqSetupPop\nNgăn xếp cấu hình \\texttt{SeqSetup} đã được khôi phục.`,
  SeqClearWorkspace: `${BASE_AP}\n\\SeqClearWorkspace\nĐã xóa toàn bộ workspace dãy số (truy vấn sau xóa: \\texttt{\\SeqVal{ap1.u1}}).`,
  SeqScopeBegin: `\\SeqScopeBegin\n\\SeqAP{aptmp}[u1=2, d=5]\nTrong phạm vi: \\(u_1 = \\SeqPrint{aptmp.u1}\\)\n\\SeqScopeEnd`,
  SeqScopeEnd: `\\SeqScopeBegin\n\\SeqAP{aptmp}[u1=2, d=5]\n\\SeqScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.`,

  // 2. Cấp số, Dãy số, Truy hồi & Quy nạp
  SeqAP: `\\SeqAP{csc1}[given={u_3 = 7, u_8 = 22}]\nCấp số cộng: \\(u_1 = \\SeqPrint{csc1.u1}\\), công sai \\(d = \\SeqPrint{csc1.d}\\), \\(u_{10} = \\SeqPrint{csc1.term.10}\\).`,
  SeqGP: `\\SeqGP{Bong}[u1=10, q=3/5]\nTổng quãng đường nảy vô hạn: \\(S = \\SeqPrint{Bong.bouncing_distance}\\).`,
  SeqCheck: `\\SeqCheck{timM}[type=ap, param=m, terms={m-1, 2*m+1, m^2+3}]\nNghiệm tham số \\(m\\): \\(\\SeqPrint{timM.solutions}\\).`,
  SeqRepeatDecimal: `\\SeqRepeatDecimal{rd1}[value={-2,1(45)}]\nPhân số tối giản: \\(\\SeqPrint{rd1.fraction}\\).`,
  SeqFormula: `${BASE_FORMULA}\nSố hạng \\(u_5 = \\SeqPrint{dayA.term.5}\\).`,
  SeqRecurrence: `${BASE_REC}\nĐiểm bất động: \\(\\SeqPrint{rec1.fixed_point}\\), số hạng \\(u_4 = \\SeqPrint{rec1.term.4}\\).`,
  SeqDiff: `\\SeqDiff{sq}[terms={1, 4, 9, 16, 25}, max-order=3]\nBậc sai phân: \\(\\SeqVal{sq.order}\\), công thức: \\(\\SeqPrint{sq.formula}\\).`,
  SeqTransform: `${BASE_FORMULA}\n\\SeqTransform{dayA}[op=even, into=dayChan]\nSố hạng thứ 3 của dãy chẵn: \\(\\SeqPrint{dayChan.term.3}\\).`,
  SeqInduction: `\\SeqInduction{ind1}[type=sum, var=k, lhs={k^2}, rhs={n*(n+1)*(2*n+1)/6}, base=1]\n\\SeqPrintInduction{ind1}`,

  // 3. Tổng, Chỉ số & Giới hạn Dãy số
  SeqSum: `\\SeqSum{tele}[var=k, expr={1/(k*(k+1))}, from=1, to=99, closed-form=true]\nTổng \\(S = \\SeqPrint{tele.value}\\).`,
  SeqFindIndex: `${BASE_AP}\n\\SeqFindIndex{ap1}[cond={S_n >= 100}, into=idx1]\nChỉ số nhỏ nhất: \\(n = \\SeqVal{idx1.n}\\).`,
  SeqLimit: `\\SeqLimit{}[expr={sqrt(n^2 + 4*n) - n}, var=n, into=limCan]\nGiới hạn: \\(L = \\SeqPrint{limCan.limit}\\).`,

  // 4. Toán Tài chính (Lãi, Tiết kiệm & Vay trả nợ)
  FinSimple: `\\FinSimple{fs1}[principal=100000000, rate=6\\%, years=3]\nTổng tiền cuối kỳ: \\(\\SeqPrint{fs1.final_amount}[fmt=money]\\) đồng.`,
  FinCompound: `${BASE_COMP}\nCuối kỳ: \\(\\SeqPrint{tk1.final_amount}[fmt=money]\\), giá trị thực: \\(\\SeqPrint{tk1.real_value}[fmt=money]\\).`,
  FinSavings: `\\FinSavings{sav1}[deposit=5000000, rate=0.5\\%, rate-unit=monthly, target=100000000, timing=begin]\nSố kỳ cần gửi: \\(\\SeqVal{sav1.periods}\\) tháng.`,
  FinLoan: `${BASE_LOAN}\nKhoản trả hàng tháng: \\(\\SeqPrint{vayDeu.payment}[fmt=money]\\), dư nợ cuối kỳ 6: \\(\\SeqPrint{vayDeu.row.6.end}[fmt=money]\\).`,
  FinAnnuity: `\\FinAnnuity{quy1}[principal=500000000, rate=0.6\\%, rate-unit=monthly, withdraw=6000000]\nSố kỳ rút tối đa: \\(\\SeqVal{quy1.periods}\\) tháng.`,
  FinCompare: `${BASE_CMP}\n\\FinExplainPlan{ssVay}`,
  SeqFinSimple: `\\SeqFinSimple{fs1}[principal=100000000, rate=6\\%, years=3]\nTổng tiền cuối kỳ: \\(\\SeqPrint{fs1.final_amount}[fmt=money]\\) đồng.`,
  SeqFinCompound: `\\SeqFinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]\nCuối kỳ: \\(\\SeqPrint{tk1.final_amount}[fmt=money]\\).`,
  SeqFinSavings: `\\SeqFinSavings{sav1}[deposit=5000000, rate=0.5\\%, rate-unit=monthly, target=100000000, timing=begin]\nSố kỳ cần gửi: \\(\\SeqVal{sav1.periods}\\) tháng.`,
  SeqFinLoan: `\\SeqFinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\nKhoản trả: \\(\\SeqPrint{vayDeu.payment}[fmt=money]\\).`,
  SeqFinAnnuity: `\\SeqFinAnnuity{quy1}[principal=500000000, rate=0.6\\%, rate-unit=monthly, withdraw=6000000]\nSố kỳ rút tối đa: \\(\\SeqVal{quy1.periods}\\) tháng.`,
  SeqFinCompare: `${BASE_LOAN}\n${BASE_LOAN2}\n\\SeqFinCompare{ssVay}[first=vayDeu, second=vayGoc, labels={Trả đều, Gốc đều}]\n\\SeqFinExplainPlan{ssVay}`,

  // 5. Truy xuất Giá trị & Payload
  SeqVal: `${BASE_AP}\nGiá trị thô \\(u_1 = \\SeqVal{ap1.u1}\\), công sai \\(d = \\SeqVal{ap1.d}\\).`,
  SeqValStrict: `${BASE_AP}\nTruy xuất chặt chẽ: \\(u_4 = \\SeqValStrict{ap1.term.4}\\).`,
  SeqPrint: `${BASE_COMP}\nĐịnh dạng tiền tệ: \\(\\SeqPrint{tk1.final_amount}[fmt=money]\\) đồng.`,
  SeqGet: `${BASE_AP}\n\\SeqGet{ap1.term.5}[into=\\ketqua]\nGiá trị lưu vào macro: \\(\\ketqua\\).`,

  // 6. Bảng biểu, Lời giải & Đề thi THPT
  SeqPrintTermsTable: `${BASE_AP}\n\\SeqPrintTermsTable{ap1}[from=1, to=6, show-sum=true]`,
  SeqExplainProgression: `${BASE_AP}\n\\SeqExplainProgression{ap1}`,
  SeqExplainLimit: `${BASE_LIM}\n\\SeqExplainLimit{limA}[style=textbook]`,
  SeqPrintInduction: `\\SeqInduction{ind1}[type=sum, var=k, lhs={k^2}, rhs={n*(n+1)*(2*n+1)/6}, base=1]\n\\SeqPrintInduction{ind1}`,
  FinPrintSchedule: `${BASE_LOAN}\n\\FinPrintSchedule{vayDeu}[rows={head-tail:3,2}, unit-scale=1e6]`,
  FinExplainPlan: `${BASE_COMP}\n\\FinExplainPlan{tk1}`,
  SeqFinPrintSchedule: `${BASE_LOAN}\n\\SeqFinPrintSchedule{vayDeu}[rows={head-tail:3,2}, unit-scale=1e6]`,
  SeqFinExplainPlan: `${BASE_COMP}\n\\SeqFinExplainPlan{tk1}`,
  SeqBuildTrueFalse: `${BASE_LOAN}\n\\SeqBuildTrueFalse{vayDeu}[seed=2026, into=tfFin]\n\\SeqPrintTrueFalseItems{tfFin}[mode=student, layout=1col]`,
  SeqPrintTrueFalseItems: `${BASE_LOAN}\n\\SeqBuildTrueFalse{vayDeu}[seed=2026, into=tfFin]\n\\SeqPrintTrueFalseItems{tfFin}[mode=key, layout=1col]`,
  SeqFormatShortAnswer: `${BASE_COMP}\nĐáp án điền số (triệu đồng): \\textbf{\\SeqFormatShortAnswer{tk1.final_amount}[unit-scale=1e6, decimals=0]}`,

  // 7. Vẽ TikZ — Dãy số & Xuất Tọa độ
  SeqDrawPlot: `${BASE_LIM}\n\\SeqDrawPlot{dayA}[theme=modern-color, count=10, limit=limA, show-epsilon-band=true, width=6.5cm, height=3.8cm]`,
  SeqDrawCobweb: `${BASE_REC}\n\\SeqDrawCobweb{rec1}[steps=5, range={0, 7}, width=5.5cm]`,
  SeqDrawPartialSums: `${BASE_GP}\n\\SeqDrawPartialSums{gp1}[count=6, show-infinite-line=true, width=6cm, height=3.8cm]`,
  SeqDrawGeometric: `${BASE_GP}\n\\SeqDrawGeometric{gp1}[mode=bouncing-ball, steps=4, width=6cm]`,
  SeqExportCoords: `${BASE_FORMULA}\n\\begin{tikzpicture}\n  \\SeqExportCoords{dayA}[prefix=pt, count=4, width=5cm, height=3cm]\n  \\fill (pt1) circle (1.5pt) node[above] {\\(u_1\\)};\n  \\fill (pt4) circle (1.5pt) node[above] {\\(u_4\\)};\n\\end{tikzpicture}`,

  // 8. Vẽ TikZ — Toán Tài chính
  SeqFinDrawCashFlow: `${BASE_LOAN}\n\\SeqFinDrawCashFlow{vayDeu}[unit-scale=1e6, width=6.5cm]`,
  FinDrawCashFlow: `${BASE_LOAN}\n\\FinDrawCashFlow{vayDeu}[unit-scale=1e6, width=6.5cm]`,
  SeqFinDrawBreakdown: `${BASE_LOAN}\n\\SeqFinDrawBreakdown{vayDeu}[theme=exam-bw, unit-scale=1e6, show-balance-line=true, width=6.5cm]`,
  FinDrawBreakdown: `${BASE_LOAN}\n\\FinDrawBreakdown{vayDeu}[theme=exam-bw, unit-scale=1e6, show-balance-line=true, width=6.5cm]`,
  SeqFinDrawCompare: `${BASE_CMP}\n\\SeqFinDrawCompare{ssVay}[unit-scale=1e6, width=6.5cm]`,
  FinDrawCompare: `${BASE_CMP}\n\\FinDrawCompare{ssVay}[unit-scale=1e6, width=6.5cm]`,

  // 9. Hệ thống Theme
  SeqTheme: `\\SeqTheme{sgk-vietnam}\n${BASE_LIM}\n\\SeqDrawPlot{dayA}[count=8, limit=limA, width=6cm, height=3.5cm]`,
  SeqDefineTheme: `\\SeqDefineTheme{my-seq}[sgk-vietnam]{bg=white}\n\\SeqTheme{my-seq}\n${BASE_LIM}\n\\SeqDrawPlot{dayA}[count=8, limit=limA, width=6cm, height=3.5cm]`,
  SeqThemeStyle: `\\SeqTheme{sgk-vietnam}\nTheme hiện hành: \\texttt{\\SeqThemeStyle{theme}}, màu chính: \\texttt{\\SeqThemeStyle{primary}}`,
};

export const SEQ_COMPUTE_MWES = MWE;
export default MWE;
