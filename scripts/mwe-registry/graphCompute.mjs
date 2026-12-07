// Self-contained, runnable MWE registry for all 66 public commands of GraphCompute (fastgraph.sty)

const BASE_GRAPH = `\\GraphNew{G}[
  vertices = {A, B, C, D, E},
  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},
  layout   = circular
]`;

const BASE_DIGRAPH = `\\GraphNew{DG}[
  directed = true,
  vertices = {S, U, V, T},
  edges    = {S->U/4, S->V/2, U->V/1, U->T/5, V->T/3},
  layout   = circular
]`;

const BASE_BIPARTITE = `\\GraphNew{Bip}[
  vertices = {x1, x2, x3, y1, y2, y3},
  edges    = {x1--y1, x1--y2, x2--y2, x3--y2, x3--y3},
  layout   = {bipartite:3,3}
]`;

const BASE_EULER = `\\GraphNew{Eu}[
  vertices = {A, B, C, D},
  edges    = {A--B/1, B--C/1, C--D/1, D--A/1, A--C/1},
  layout   = circular
]`;

const BASE_HULL = `\\GraphConvexHull{HullS}[
  points={A/(0,0), B/(5,1), C/(4,4), D/(2,3), E/(0,3), F/(2,1)},
  calipers=true, jung=true
]`;

const MWE = {
  // 1. Cấu hình, Phiên bản & Phạm vi
  GraphVersion: `Phiên bản \\texttt{fastgraph}: \\textbf{\\GraphVersion}`,
  GraphVersionDate: `Ngày phát hành \\texttt{fastgraph}: \\textbf{\\GraphVersionDate}`,
  GraphRequireVersion: `\\GraphRequireVersion{2.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{2.0.0}: đạt (hiện tại \\textbf{\\GraphVersion}).`,
  GraphSetup: `\\GraphSetup{on-error=warning, locale=vi, strict=true}\n${BASE_GRAPH}\nSố đỉnh: \\(\\GraphVal{G.vertex_count}\\), số cạnh: \\(\\GraphVal{G.edge_count}\\).`,
  GraphSetupPush: `\\GraphSetupPush\n\\GraphSetup{on-error=silent, locale=en}\n\\GraphSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{GraphSetup}.`,
  GraphSetupPop: `\\GraphSetupPush\n\\GraphSetup{locale=en}\n\\GraphSetupPop\nNgăn xếp cấu hình \\texttt{GraphSetup} đã được khôi phục.`,
  GraphClearWorkspace: `${BASE_GRAPH}\n\\GraphClearWorkspace\nĐã xóa toàn bộ workspace đồ thị (truy vấn sau khi xóa: \\texttt{\\GraphVal{G.vertex_count}}).`,
  GraphScopeBegin: `\\GraphScopeBegin\n\\GraphNew{Gtmp}[preset=cycle:4]\nTrong phạm vi: \\(n = \\GraphVal{Gtmp.vertex_count}\\)\n\\GraphScopeEnd`,
  GraphScopeEnd: `\\GraphScopeBegin\n\\GraphNew{Gtmp}[preset=path:3]\n\\GraphScopeEnd\nĐã giải phóng các đối tượng đồ thị trong phạm vi cục bộ.`,

  // 2. Khởi tạo, Biến đổi & Cây Prüfer
  GraphNew: `\\GraphNew{K23}[preset={bipartite:2,3}]\n\\GraphNew{Net}[\n  directed = true,\n  vertices = {A/(0,0), B/(2,1), C/(4,0)},\n  edges    = {A->B/3/2, B->C/5, A->C/7/4:red},\n  labels   = {A=\\(s\\), B=\\(v\\), C=\\(t\\)}\n]\nSố đỉnh \\(K_{2,3}\\): \\GraphVal{K23.vertex_count}, tổng bậc \\texttt{Net}: \\GraphVal{Net.degree_sum}.`,
  GraphTransform: `${BASE_GRAPH}\n\\GraphTransform{G}[op=complement, into=Gcomp]\nSố cạnh đồ thị bù \\(\\overline{G}\\): \\(\\GraphVal{Gcomp.edge_count}\\).`,
  GraphFromPrufer: `\\GraphFromPrufer{Pr}[code={2,2,4,1}]\nCây tạo từ mã Prüfer có \\(\\GraphVal{Pr.vertex_count}\\) đỉnh và \\(\\GraphVal{Pr.edge_count}\\) cạnh.`,

  // 3. Phân tích Cấu trúc & Đại số Đồ thị
  GraphAnalyze: `\\GraphAnalyze{}[degree-sequence={3,3,2,2,2}, into=hh1]\nDãy \\((3,3,2,2,2)\\) có là dãy bậc đồ thị? \\textbf{\\GraphPrint{hh1.is_graphical}}.`,
  GraphAlgebra: `\\GraphNew{W5}[preset=wheel:5]\n\\GraphAlgebra{W5}[power=2, into=algW]\nSố tam giác của \\(W_5\\): \\(\\GraphVal{algW.triangles}\\).`,

  // 4. Duyệt, Đường đi Ngắn nhất & Chu trình
  GraphTraverse: `${BASE_GRAPH}\n\\GraphTraverse{G}[start=A, method=bfs, trace=true, into=trv1]\nThứ tự duyệt BFS từ \\(A\\): \\GraphPrint{trv1.order}.`,
  GraphDijkstra: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, trace=true, into=sp1]\nKhoảng cách ngắn nhất \\(A \\to E\\): \\(\\GraphVal{sp1.distance}\\) (đường đi: \\GraphPrint{sp1.path}).`,
  GraphFloydWarshall: `${BASE_GRAPH}\n\\GraphFloydWarshall{G}[trace=true, into=fw1]\nĐường kính đồ thị: \\(\\GraphVal{fw1.diameter}\\), bán kính: \\(\\GraphVal{fw1.radius}\\).`,
  GraphEuler: `${BASE_EULER}\n\\GraphEuler{Eu}[start=A, algorithm=fleury, trace=true, into=eu1]\nTrạng thái Euler: \\texttt{\\GraphVal{eu1.status}}, hành trình: \\GraphPrint{eu1.path}.`,
  GraphHamilton: `${BASE_GRAPH}\n\\GraphHamilton{G}[type=circuit, optimize=min-weight, into=ham1]\nChu trình TSP nhỏ nhất có tổng trọng số: \\(\\GraphVal{ham1.weight}\\).`,

  // 5. Cây khung, Cặp ghép & Luồng Cực đại
  GraphMST: `${BASE_GRAPH}\n\\GraphMST{G}[algorithm=kruskal, trace=true, into=mst1]\nTổng trọng số cây khung nhỏ nhất: \\(\\GraphVal{mst1.weight}\\).`,
  GraphMatching: `${BASE_BIPARTITE}\n\\GraphMatching{Bip}[verify-hall=true, vertex-cover=true, trace=true, into=mt1]\nCặp ghép cực đại: \\(\\GraphVal{mt1.size}\\), thỏa Hall? \\textbf{\\GraphPrint{mt1.hall_satisfied}}.`,
  GraphFlow: `${BASE_DIGRAPH}\n\\GraphFlow{DG}[source=S, sink=T, trace=true, into=flw1]\nLuồng cực đại \\(S \\to T\\): \\(\\GraphVal{flw1.max_flow}\\).`,

  // 6. Tô màu, Cực trị & Giải đấu
  GraphColoring: `${BASE_GRAPH}\n\\GraphColoring{G}[mode=vertex, algorithm=dsatur, into=col1]\nSố màu tối thiểu (DSATUR): \\(\\chi \\le \\GraphVal{col1.color_count}\\).`,
  GraphExtremal: `\\GraphNew{T83}[preset={turan:8,3}]\n\\GraphExtremal{T83}[forbidden=K4, max-cut=true, into=ext1]\nĐồ thị Turán \\(T(8,3)\\) có \\(\\GraphVal{T83.edge_count}\\) cạnh, Max-Cut: \\(\\GraphVal{ext1.max_cut_value}\\).`,
  GraphTournament: `\\GraphTournament{}[score-sequence={1,1,2,2}, into=trn1]\nDãy điểm \\((1,1,2,2)\\) hợp lệ theo Landau? \\textbf{\\GraphPrint{trn1.is_landau_valid}}.`,

  // 7. Hình học Rời rạc, Lưới & Số học
  GraphFromPoints: `\\GraphFromPoints{SqDiam}[points={A/(0,0), B/(1,0), C/(1,1), D/(0,1)}, mode=diameter]\nSố đỉnh: \\(\\GraphVal{SqDiam.vertex_count}\\), số cạnh đường kính: \\(\\GraphVal{SqDiam.edge_count}\\).`,
  GraphConvexHull: `${BASE_HULL}\nDiện tích bao lồi: \\(\\GraphVal{HullS.area}\\), đường kính\\(^2\\): \\(\\GraphVal{HullS.diameter_sq}\\).`,
  GraphLatticePolygon: `\\GraphLatticePolygon{Poly}[vertices={(0,0),(5,1),(3,4),(1,3)}, ehrhart=true]\nDiện tích Pick: \\(S = \\GraphVal{Poly.area}\\), điểm biên \\(B = \\GraphVal{Poly.boundary}\\), điểm trong \\(I = \\GraphVal{Poly.interior}\\).`,
  GraphFarey: `\\GraphFarey{F4}[order=4]\nDãy Farey \\(F_4\\) có \\(\\GraphVal{F4.count}\\) phân số: \\texttt{\\GraphVal{F4.sequence}}.`,
  GraphGridTile: `\\GraphGridTile{Board8}[rows=8, cols=8, holes={(1,1),(8,8)}, tile=1x2]\nLát được bằng domino \\(1\\times 2\\)? \\textbf{\\GraphPrint{Board8.tileable}} (ô đen: \\(\\GraphVal{Board8.black_count}\\), ô trắng: \\(\\GraphVal{Board8.white_count}\\)).`,

  // 8. Truy xuất Giá trị & Biến
  GraphVal: `${BASE_GRAPH}\nSố đỉnh: \\(\\GraphVal{G.vertex_count}\\), số cạnh: \\(\\GraphVal{G.edge_count}\\).`,
  GraphValStrict: `${BASE_GRAPH}\nSố đỉnh (kiểm tra chặt): \\(\\GraphValStrict{G.vertex_count}\\).`,
  GraphGet: `${BASE_GRAPH}\n\\GraphGet{G.edge_count}[into=\\MyEdges]\nSố cạnh lưu vào macro: \\(\\MyEdges\\).`,
  GraphPrint: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\nĐường đi ngắn nhất: \\GraphPrint{sp1.path}.`,

  // 9. Bảng biểu, Ma trận & Lời giải Sư phạm
  GraphPrintDegreeTable: `${BASE_GRAPH}\n\\GraphPrintDegreeTable{G}`,
  GraphPrintMatrix: `${BASE_GRAPH}\n\\GraphPrintMatrix{G}[type=weight, delimiters=table]`,
  GraphPrintTraceTable: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, trace=true, into=sp1]\n\\GraphPrintTraceTable{sp1}`,
  GraphExplainEuler: `${BASE_EULER}\n\\GraphEuler{Eu}[start=A, algorithm=fleury, trace=true, into=eu1]\n\\GraphExplainEuler{eu1}`,
  GraphPrintProofBox: `${BASE_BIPARTITE}\n\\GraphMatching{Bip}[verify-hall=true, vertex-cover=true, trace=true, into=mt1]\n\\GraphPrintProofBox{mt1}`,

  // 10. Đề thi THPT 2025+ (Đúng/Sai & Trả lời ngắn)
  GraphBuildTrueFalse: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\n\\GraphBuildTrueFalse{G}[result=sp1, into=tf1]\nĐã tạo \\(\\GraphVal{tf1.item_count}\\) mệnh đề Đúng/Sai.`,
  GraphPrintTrueFalseItems: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\n\\GraphBuildTrueFalse{G}[result=sp1, into=tf1]\n\\GraphPrintTrueFalseItems{tf1}[mode=solution]`,
  GraphFormatShortAnswer: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\nĐáp án phiếu tô: \\textbf{\\GraphFormatShortAnswer{sp1.distance}}`,

  // 11. Vẽ TikZ — Tổng hợp & Xuất Tọa độ
  GraphDraw: `${BASE_GRAPH}\n\\GraphDraw{G}[theme=sgk-vietnam, show-weights=true]`,
  GraphExportCoords: `${BASE_GRAPH}\n\\begin{tikzpicture}\n  \\GraphExportCoords{G}[prefix=p]\n  \\GraphDrawEdges{G}\n  \\GraphDrawVertices{G}\n  \\draw[dashed, red] (pA) -- (pD);\n\\end{tikzpicture}`,

  // 12. Vẽ TikZ — Đỉnh, Cạnh, Đường đi & Bước thuật toán
  GraphDrawVertices: `${BASE_GRAPH}\n\\begin{tikzpicture}\n  \\GraphDrawEdges{G}\n  \\GraphDrawVertices{G}[show-degrees=true]\n\\end{tikzpicture}`,
  GraphDrawEdges: `${BASE_GRAPH}\n\\begin{tikzpicture}\n  \\GraphDrawEdges{G}[show-weights=true]\n  \\GraphDrawVertices{G}\n\\end{tikzpicture}`,
  GraphDrawHighlightPath: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\n\\begin{tikzpicture}\n  \\GraphDrawEdges{G}\n  \\GraphDrawHighlightPath{G}[highlight=sp1]\n  \\GraphDrawVertices{G}\n\\end{tikzpicture}`,
  GraphDrawStep: `${BASE_GRAPH}\n\\GraphDijkstra{G}[start=A, end=E, trace=true, into=sp1]\n\\GraphDrawStep{G}[trace=sp1, step=2]`,

  // 13. Vẽ TikZ — Cây, Bao lồi & Bàn cờ Lưới
  GraphDrawTree: `\\GraphFromPrufer{CayT}[code={2,2,4,1}]\n\\GraphDrawTree{CayT}[root=1]`,
  GraphDrawHull: `${BASE_HULL}\n\\GraphDrawHull{HullS}[show-calipers=true, show-jung=true]`,
  GraphDrawGrid: `\\GraphGridTile{Board4}[rows=4, cols=4, holes={(1,1),(4,4)}, tile=1x2]\n\\GraphDrawGrid{Board4}`,

  // 14. Hệ thống Theme
  GraphTheme: `\\GraphTheme{cornell-pastel}\n${BASE_GRAPH}\n\\GraphDraw{G}[show-weights=true]`,
  GraphDefineTheme: `\\GraphDefineTheme{my-graph}[cornell-pastel]{vertex-style={draw=black, fill=yellow!20}}\n\\GraphTheme{my-graph}\n${BASE_GRAPH}\n\\GraphDraw{G}`,
  GraphThemeStyle: `\\GraphTheme{sgk-vietnam}\nStyle đỉnh mặc định: \\texttt{\\detokenize\\expandafter{\\GraphThemeStyle{vertex}}}`,
};

export const GRAPH_COMPUTE_MWES = MWE;
export default MWE;
