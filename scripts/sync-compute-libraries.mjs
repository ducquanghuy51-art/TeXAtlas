import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { FUNC_COMPUTE_MWES } from './mwe-registry/funcCompute.mjs';
import { GEO_COMPUTE_MWES } from './mwe-registry/geoCompute.mjs';
import { GEO_SOLVE_GROUP_DEFS } from './mwe-registry/geoSolveTypes.mjs';
import { GRAPH_COMPUTE_MWES } from './mwe-registry/graphCompute.mjs';
import { LINALG_COMPUTE_MWES } from './mwe-registry/linAlgCompute.mjs';
import { PROB_COMPUTE_MWES } from './mwe-registry/probCompute.mjs';
import { SEQ_COMPUTE_MWES } from './mwe-registry/seqCompute.mjs';
import { SET_COMPUTE_MWES } from './mwe-registry/setCompute.mjs';
import { STAT_COMPUTE_MWES } from './mwe-registry/statCompute.mjs';
import { TRIG_COMPUTE_MWES } from './mwe-registry/trigCompute.mjs';

const require = createRequire(import.meta.url);
const katex = require('../node_modules/katex/dist/katex.js');

const MWE_REGISTRIES = {
  'func-compute': FUNC_COMPUTE_MWES,
  'geo-compute': GEO_COMPUTE_MWES,
  'graph-compute': GRAPH_COMPUTE_MWES,
  'linalg-compute': LINALG_COMPUTE_MWES,
  'prob-compute': PROB_COMPUTE_MWES,
  'seq-compute': SEQ_COMPUTE_MWES,
  'set-compute': SET_COMPUTE_MWES,
  'stat-compute': STAT_COMPUTE_MWES,
  'trig-compute': TRIG_COMPUTE_MWES,
};

const FUNC_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['CalcVersion', 'CalcVersionDate', 'CalcRequireVersion', 'CalcSetup', 'CalcSetupPush', 'CalcSetupPop', 'CalcSet', 'CalcSetLocale', 'CalcQuiet', 'CalcLoud', 'CalcDeleteFunction', 'CalcClear', 'CalcClearWorkspace', 'CalcScopeBegin', 'CalcScopeEnd'],
  },
  {
    name: '2. Khai báo Hàm số & Đường cong',
    cmds: ['CalcNewFunction', 'CalcSetParams', 'CalcNewTransform', 'CalcNewComposite', 'CalcNewPiecewise', 'CalcAddBranch', 'CalcNewSpline', 'CalcNewPolyline', 'CalcNewAccumulation', 'CalcNewParametric', 'CalcNewPolar', 'CalcNewImplicit', 'CalcNewConic'],
  },
  {
    name: '3. Khảo sát Hàm số Cơ bản',
    cmds: ['CalcGetDomain', 'CalcGetAsymptotes', 'CalcGetSpecialPoints', 'CalcGetVariationTable', 'CalcGetValueTable', 'CalcGetCurvePath', 'CalcGetSummary', 'CalcGetLimit', 'CalcGetContinuity', 'CalcGetDifferentiability', 'CalcGetConcavity', 'CalcGetSymmetry'],
  },
  {
    name: '4. Tiếp tuyến, Cực trị & Tương giao',
    cmds: ['CalcGetTangents', 'CalcGetNormal', 'CalcGetLineRelation', 'CalcGetOptimum', 'CalcGetCurveIntersections', 'CalcGetInverse'],
  },
  {
    name: '5. Tích phân, Chuỗi, ODE & Tham số',
    cmds: ['CalcGetArea', 'CalcGetSolid', 'CalcGetSurfaceArea', 'CalcGetArcLength', 'CalcGetCentroid', 'CalcGetRiemann', 'CalcGetTaylor', 'CalcGetODE', 'CalcGetODERungeKutta', 'CalcGetParamCondition', 'CalcQuerySolutionsAt', 'CalcGetKinematics', 'CalcGetParametricAnalysis', 'CalcGetConic'],
  },
  {
    name: '6. Truy xuất, Định dạng & Payload',
    cmds: ['CalcVal', 'CalcValStrict', 'CalcPrint', 'CalcGet', 'CalcGetFP', 'CalcFormatNumber', 'CalcPrintPiecewise', 'CalcExportTable', 'CalcValidate', 'CalcIfValid', 'CalcIfField', 'CalcField', 'CalcCountRecords', 'CalcMapRecords', 'CalcRecordGet', 'CalcRecordMap'],
  },
  {
    name: '7. Vẽ Tổng hợp, Khung nhìn & Hệ trục',
    cmds: ['CalcDraw', 'CalcDrawSubplots', 'CalcViewport', 'CalcViewportFit', 'CalcDrawAxes', 'CalcLegend', 'CalcExportCoords'],
  },
  {
    name: '8. Vẽ Đường cong, Tiệm cận & Tiếp tuyến',
    cmds: ['CalcDrawCurves', 'CalcDrawAsymptotes', 'CalcDrawTangents'],
  },
  {
    name: '9. Vẽ Điểm, Nhãn & Đường gióng',
    cmds: ['CalcDrawSpecialPoints', 'CalcDrawLabelPoints', 'CalcDrawEndpoints', 'CalcDrawProjections'],
  },
  {
    name: '10. Vẽ Miền Tích phân, ODE & Khối 3D',
    cmds: ['CalcDrawRegion', 'CalcDrawRiemann', 'CalcDrawODE', 'CalcDrawSolid', 'CalcDrawSurface'],
  },
  {
    name: '11. Bảng Biến Thiên',
    cmds: ['CalcTkzTab', 'CalcTkzTabSign'],
  },
  {
    name: '12. Chiếu 3D',
    cmds: ['CalcProjectionBuild', 'CalcProjectionMapEllipses', 'CalcProjectionMapOutline'],
  },
  {
    name: '13. Xuất JSON',
    cmds: ['CalcJsonEncode', 'CalcJsonWrite', 'CalcJsonExportAll'],
  },
  {
    name: '14. Hệ thống Theme',
    cmds: ['CalcTheme', 'CalcDefineTheme', 'CalcThemeStyle'],
  },
];

const FUNC_CMD_GROUP_MAP = new Map();
FUNC_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    FUNC_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const GEO_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['GeoVersion', 'GeoVersionDate', 'GeoRequireVersion', 'GeoSetup', 'GeoSetupPush', 'GeoSetupPop', 'GeoSetSeed', 'GeoClearWorkspace', 'GeoScopeBegin', 'GeoScopeEnd'],
  },
  {
    name: '2. Khởi tạo Đối tượng Cơ bản',
    cmds: ['GeoPoint', 'GeoLine', 'GeoVector', 'GeoTriangle', 'GeoCircle', 'GeoArc', 'GeoSector', 'GeoConic', 'GeoEllipse', 'GeoHyperbola', 'GeoParabola', 'GeoPlane', 'GeoSphere', 'GeoRealize'],
  },
  {
    name: '3. Dựng hình Cơ bản & Tam giác THPT',
    cmds: ['GeoMidpoint', 'GeoPerpendicularLineFromPoints', 'GeoCircumcenterFromPoints', 'GeoOrthocenter', 'GeoAngleBisector', 'GeoAngleBisectorEx', 'GeoIncenterAndContacts', 'GeoPointReflect', 'GeoDivideSegment'],
  },
  {
    name: '4. Hình học Tam giác & Olympiad',
    cmds: ['GeoPointBarycentric', 'GeoPointTrilinear', 'GeoToBarycentric', 'GeoGergonnePoint', 'GeoNagelPoint', 'GeoLemoineAxis', 'GeoNewtonLine', 'GeoDrozFarnyLine', 'GeoOrthopole', 'GeoMiquelPoint', 'GeoSchifflerPoint', 'GeoSimsonLine', 'GeoSteinerLine', 'GeoDesarguesAxis', 'GeoPascalLine', 'GeoPappusLine', 'GeoMongeLine', 'GeoExMixtilinearCircle', 'GeoHaggeCircle', 'GeoTerquemCircle', 'GeoTerquemPoint', 'GeoTerquemPoints'],
  },
  {
    name: '5. Phép Biến hình & Xạ ảnh',
    cmds: ['GeoTranslation', 'GeoRotation', 'GeoHomothety', 'GeoReflection', 'GeoPointReflection', 'GeoGlideReflection', 'GeoSpiral', 'GeoInversion', 'GeoHomothetyCenter', 'GeoHomotheticCenter', 'GeoSpiralCenter', 'GeoSimilarityCenter', 'GeoHarmonicConjugate', 'GeoHarmonicPoint', 'GeoPolarLine', 'GeoPolePoint'],
  },
  {
    name: '6. Đo lường, Tối ưu & Quét Tham số',
    cmds: ['GeoDistanceVal', 'GeoPolygonArea', 'GeoPower', 'GeoTangentLength', 'GeoOptimize', 'GeoLocusPlot', 'GeoSweep'],
  },
  ...GEO_SOLVE_GROUP_DEFS.map((g) => ({ name: g.groupName, cmds: g.groupName === '7. GeoSolve: Giao điểm 2D & 3D' ? ['GeoSolve'] : [] })),
  {
    name: '13. Truy xuất Giá trị & Tính toán',
    cmds: ['GeoVal', 'GeoValP', 'GeoValStrict', 'GeoValCheck', 'GeoGet', 'GeoPrint', 'GeoCalc', 'GeoNum', 'GeoTypeOf'],
  },
  {
    name: '14. Điều kiện Logic & Kiểm chứng Định lý',
    cmds: ['GeoIfDefined', 'GeoIfType', 'GeoIfClipActive', 'GeoIfInside', 'GeoIfThemesOn', 'GeoIfCollinear', 'GeoIfConcyclic', 'GeoIfConcurrent', 'GeoIfParallel', 'GeoIfPerpendicular', 'GeoIfTangent', 'GeoAssertCollinear', 'GeoAssertConcyclic', 'GeoAssertConcurrent', 'GeoAssertOrthogonal', 'GeoAssertTangent', 'GeoAssertParallel', 'GeoAssertMidpoint', 'GeoAssertEqualDistances', 'GeoAssertBisector', 'GeoAssertSupplementary', 'GeoAssertPower', 'GeoAssertEqualPower', 'GeoAssertBetween', 'GeoAssertInside'],
  },
  {
    name: '15. Vẽ Tổng hợp, Khung nhìn & Cắt hình',
    cmds: ['GeoDraw', 'GeoViewport', 'GeoGrid', 'GeoAutoClip', 'GeoClipVal', 'GeoExportCoords', 'GeoActivateLayers'],
  },
  {
    name: '16. Vẽ Điểm, Đường thẳng & Đa giác 2D',
    cmds: ['GeoDrawPoint', 'GeoDrawSegment', 'GeoDrawLine', 'GeoDrawRay', 'GeoDrawVector', 'GeoDrawPolygon'],
  },
  {
    name: '17. Vẽ Đường tròn, Cung, Conic & Quỹ tích',
    cmds: ['GeoDrawCircle', 'GeoDrawArc', 'GeoDrawSector', 'GeoDrawConic', 'GeoDrawLocus'],
  },
  {
    name: '18. Vẽ Hình học Không gian 3D',
    cmds: ['GeoDrawPlane', 'GeoDrawSphere', 'GeoDrawSolid'],
  },
  {
    name: '19. Nhãn & Ký hiệu Hình học',
    cmds: ['GeoDrawLabel', 'GeoAutoLabel', 'GeoMarkRightAngle', 'GeoMarkAngle', 'GeoMarkEqual', 'GeoMarkEqualSegments', 'GeoMarkParallel', 'GeoMarkLength'],
  },
  {
    name: '20. Chú giải & Trình bày Mã nguồn',
    cmds: ['GeoPrintLegend', 'GeoLegendBox', 'GeoCodeRule', 'GeoVerbatimSetup'],
  },
  {
    name: '21. Hệ thống Theme',
    cmds: ['GeoTheme', 'GeoDefineTheme', 'GeoThemeStyle'],
  },
];

const GEO_CMD_GROUP_MAP = new Map();
GEO_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    GEO_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const GRAPH_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['GraphVersion', 'GraphVersionDate', 'GraphRequireVersion', 'GraphSetup', 'GraphSetupPush', 'GraphSetupPop', 'GraphClearWorkspace', 'GraphScopeBegin', 'GraphScopeEnd'],
  },
  {
    name: '2. Khởi tạo, Biến đổi & Cây Prüfer',
    cmds: ['GraphNew', 'GraphTransform', 'GraphFromPrufer'],
  },
  {
    name: '3. Phân tích Cấu trúc & Đại số Đồ thị',
    cmds: ['GraphAnalyze', 'GraphAlgebra'],
  },
  {
    name: '4. Duyệt, Đường đi Ngắn nhất & Chu trình',
    cmds: ['GraphTraverse', 'GraphDijkstra', 'GraphFloydWarshall', 'GraphEuler', 'GraphHamilton'],
  },
  {
    name: '5. Cây khung, Cặp ghép & Luồng Cực đại',
    cmds: ['GraphMST', 'GraphMatching', 'GraphFlow'],
  },
  {
    name: '6. Tô màu, Cực trị & Giải đấu',
    cmds: ['GraphColoring', 'GraphExtremal', 'GraphTournament'],
  },
  {
    name: '7. Hình học Rời rạc, Lưới & Số học',
    cmds: ['GraphFromPoints', 'GraphConvexHull', 'GraphLatticePolygon', 'GraphFarey', 'GraphGridTile'],
  },
  {
    name: '8. Truy xuất Giá trị & Biến',
    cmds: ['GraphVal', 'GraphValStrict', 'GraphGet', 'GraphPrint'],
  },
  {
    name: '9. Bảng biểu, Ma trận & Lời giải Sư phạm',
    cmds: ['GraphPrintDegreeTable', 'GraphPrintMatrix', 'GraphPrintTraceTable', 'GraphExplainEuler', 'GraphPrintProofBox'],
  },
  {
    name: '10. Đề thi THPT 2025+ (Đúng/Sai & Trả lời ngắn)',
    cmds: ['GraphBuildTrueFalse', 'GraphPrintTrueFalseItems', 'GraphFormatShortAnswer'],
  },
  {
    name: '11. Vẽ TikZ — Tổng hợp & Xuất Tọa độ',
    cmds: ['GraphDraw', 'GraphExportCoords'],
  },
  {
    name: '12. Vẽ TikZ — Đỉnh, Cạnh, Đường đi & Bước thuật toán',
    cmds: ['GraphDrawVertices', 'GraphDrawEdges', 'GraphDrawHighlightPath', 'GraphDrawStep'],
  },
  {
    name: '13. Vẽ TikZ — Cây, Bao lồi & Bàn cờ Lưới',
    cmds: ['GraphDrawTree', 'GraphDrawHull', 'GraphDrawGrid'],
  },
  {
    name: '14. Hệ thống Theme',
    cmds: ['GraphTheme', 'GraphDefineTheme', 'GraphThemeStyle'],
  },
];

const GRAPH_CMD_GROUP_MAP = new Map();
GRAPH_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    GRAPH_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const LINALG_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['LPVersion', 'LPVersionDate', 'LPRequireVersion', 'LPSetup', 'LPSetupPush', 'LPSetupPop', 'LPClearWorkspace', 'LPScopeBegin', 'LPScopeEnd'],
  },
  {
    name: '2. Khởi tạo & Giải Hệ, Ma trận, Quy hoạch tuyến tính',
    cmds: ['LPSystem', 'LinAlgSystem', 'LPIneqSystem', 'LinAlgIneqSystem', 'LPObjective', 'LinAlgObjective', 'LPMatrix', 'LinAlgMatrix', 'LPOptimize', 'LinAlgOptimize', 'LPSolve', 'LinAlgSolve'],
  },
  {
    name: '3. Truy xuất Giá trị & Biến',
    cmds: ['LPVal', 'LinAlgVal', 'LPValStrict', 'LPGet', 'LinAlgGet', 'LPPrint', 'LinAlgPrint'],
  },
  {
    name: '4. Bảng biểu & Lời giải Sư phạm (Gauss, Miền, Đỉnh)',
    cmds: ['LPPrintMatrix', 'LinAlgPrintMatrix', 'LPPrintGaussSteps', 'LinAlgPrintGaussSteps', 'LPPrintParamDiscussion', 'LinAlgPrintParamDiscussion', 'LPExplainRegionSteps', 'LinAlgExplainRegionSteps', 'LPPrintVertexList', 'LinAlgPrintVertexList', 'LPPrintVertexTable', 'LinAlgPrintVertexTable'],
  },
  {
    name: '5. Tiện ích CASIO & Cân bằng Phương trình Hóa học',
    cmds: ['LPCasioSystemKeys', 'LinAlgCasioSystemKeys', 'LPBalanceChemEq', 'LinAlgBalanceChemEq'],
  },
  {
    name: '6. Vẽ TikZ — Miền nghiệm & Hệ Phương trình',
    cmds: ['LinAlgDrawRegion', 'LinAlgDrawSystem', 'LinAlgDrawStep'],
  },
  {
    name: '7. Vẽ TikZ — Đường tham số, Hàm mục tiêu & Lưới nguyên',
    cmds: ['LinAlgDrawParamLine', 'LinAlgDrawObjective', 'LinAlgDrawLattice'],
  },
  {
    name: '8. Vẽ TikZ — Điểm thử & Xuất Tọa độ',
    cmds: ['LinAlgTestPoint', 'LinAlgExportCoords'],
  },
  {
    name: '9. Hệ thống Theme',
    cmds: ['LPTheme', 'LPDefineTheme', 'LPThemeStyle'],
  },
];

const LINALG_CMD_GROUP_MAP = new Map();
LINALG_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    LINALG_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const PROB_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['ProbVersion', 'ProbVersionDate', 'ProbRequireVersion', 'ProbSetup', 'ProbSetupPush', 'ProbSetupPop', 'ProbClearWorkspace', 'ProbScopeBegin', 'ProbScopeEnd'],
  },
  {
    name: '2. Tổ hợp, Xác suất Cổ điển & Nhị thức Newton',
    cmds: ['ProbCount', 'ProbClassical', 'ProbNewton', 'ProbUrn'],
  },
  {
    name: '3. Biến cố, Bao hàm–Loại trừ & Không gian mẫu',
    cmds: ['ProbEvents', 'ProbEventQuery', 'ProbIncExc'],
  },
  {
    name: '4. Cây Xác suất, Bảng Chéo & Công thức Bayes',
    cmds: ['ProbTree', 'ProbTotalProb', 'ProbTable', 'ProbTableToTree', 'ProbBayes'],
  },
  {
    name: '5. Biến Ngẫu nhiên & Phân bố Xác suất',
    cmds: ['ProbRV', 'ProbRVTransform', 'ProbBinomial', 'ProbHypergeom', 'ProbGeometric', 'ProbPoisson'],
  },
  {
    name: '6. Truy xuất Giá trị & Biến',
    cmds: ['ProbVal', 'ProbValStrict', 'ProbGet', 'ProbPrint'],
  },
  {
    name: '7. Bảng biểu, Lời giải & Đề thi THPT 2025+',
    cmds: ['ProbPrintNewton', 'ProbPrintTreeTable', 'ProbExplainBayes', 'ProbPrintTable', 'ProbPrintRVTable', 'ProbBuildTrueFalse', 'ProbPrintTrueFalseItems', 'ProbFormatShortAnswer'],
  },
  {
    name: '8. Vẽ TikZ — Sơ đồ Cây, Biểu đồ Ven & Không gian mẫu',
    cmds: ['ProbDrawTree', 'ProbDrawVenn', 'ProbDrawSampleSpace', 'ProbDrawPascal'],
  },
  {
    name: '9. Vẽ TikZ — Phân bố PMF, CDF & Xuất Tọa độ',
    cmds: ['ProbDrawDistribution', 'ProbDrawCDF', 'ProbExportCoords'],
  },
  {
    name: '10. Hệ thống Theme',
    cmds: ['ProbTheme', 'ProbDefineTheme', 'ProbThemeStyle'],
  },
];

const PROB_CMD_GROUP_MAP = new Map();
PROB_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    PROB_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const SEQ_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['SeqVersion', 'SeqVersionDate', 'SeqRequireVersion', 'SeqSetup', 'SeqSetupPush', 'SeqSetupPop', 'SeqClearWorkspace', 'SeqScopeBegin', 'SeqScopeEnd'],
  },
  {
    name: '2. Cấp số, Dãy số, Truy hồi & Quy nạp',
    cmds: ['SeqAP', 'SeqGP', 'SeqCheck', 'SeqRepeatDecimal', 'SeqFormula', 'SeqRecurrence', 'SeqDiff', 'SeqTransform', 'SeqInduction'],
  },
  {
    name: '3. Tổng, Chỉ số & Giới hạn Dãy số',
    cmds: ['SeqSum', 'SeqFindIndex', 'SeqLimit'],
  },
  {
    name: '4. Toán Tài chính (Lãi, Tiết kiệm & Vay trả nợ)',
    cmds: ['FinSimple', 'FinCompound', 'FinSavings', 'FinLoan', 'FinAnnuity', 'FinCompare', 'SeqFinSimple', 'SeqFinCompound', 'SeqFinSavings', 'SeqFinLoan', 'SeqFinAnnuity', 'SeqFinCompare'],
  },
  {
    name: '5. Truy xuất Giá trị & Payload',
    cmds: ['SeqVal', 'SeqValStrict', 'SeqPrint', 'SeqGet'],
  },
  {
    name: '6. Bảng biểu, Lời giải & Đề thi THPT',
    cmds: ['SeqPrintTermsTable', 'SeqExplainProgression', 'SeqExplainLimit', 'SeqPrintInduction', 'FinPrintSchedule', 'FinExplainPlan', 'SeqFinPrintSchedule', 'SeqFinExplainPlan', 'SeqBuildTrueFalse', 'SeqPrintTrueFalseItems', 'SeqFormatShortAnswer'],
  },
  {
    name: '7. Vẽ TikZ — Dãy số & Xuất Tọa độ',
    cmds: ['SeqDrawPlot', 'SeqDrawCobweb', 'SeqDrawPartialSums', 'SeqDrawGeometric', 'SeqExportCoords'],
  },
  {
    name: '8. Vẽ TikZ — Toán Tài chính',
    cmds: ['FinDrawCashFlow', 'FinDrawBreakdown', 'FinDrawCompare', 'SeqFinDrawCashFlow', 'SeqFinDrawBreakdown', 'SeqFinDrawCompare'],
  },
  {
    name: '9. Hệ thống Theme',
    cmds: ['SeqTheme', 'SeqDefineTheme', 'SeqThemeStyle'],
  },
];

const SEQ_CMD_GROUP_MAP = new Map();
SEQ_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    SEQ_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const SET_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['SetVersion', 'SetVersionDate', 'SetRequireVersion', 'SetSetup', 'SetSetupPush', 'SetSetupPop', 'SetClearWorkspace', 'SetScopeBegin', 'SetScopeEnd'],
  },
  {
    name: '2. Tập Số thực, Bất phương trình & Tham số m',
    cmds: ['SetReal', 'SetEval', 'SetRelation', 'SetFromIneq', 'SetParamInterval', 'SetParamCondition'],
  },
  {
    name: '3. Tập Hữu hạn, Phép đếm & Biểu đồ Ven',
    cmds: ['SetFinite', 'SetPowerSet', 'SetBetween', 'SetCartesian', 'SetVenn', 'SetVennCount'],
  },
  {
    name: '4. Logic Mệnh đề, Điều kiện, Lượng từ & Karnaugh',
    cmds: ['LogicExpr', 'LogicEquiv', 'LogicTransform', 'LogicCondition', 'LogicQuantifier', 'LogicKarnaugh', 'SetLogicExpr', 'SetLogicEquiv', 'SetLogicTransform', 'SetLogicCondition', 'SetLogicQuantifier', 'SetLogicKarnaugh'],
  },
  {
    name: '5. Truy xuất Giá trị & Payload',
    cmds: ['SetVal', 'SetValStrict', 'SetPrint', 'SetGet'],
  },
  {
    name: '6. Bảng biểu, Lời giải & Đề thi THPT',
    cmds: ['SetPrintSteps', 'SetPrintVennReport', 'SetPrintElements', 'SetPrintBetween', 'LogicPrintTruthTable', 'LogicExplain', 'SetLogicPrintTruthTable', 'SetLogicExplain', 'SetBuildTrueFalse', 'SetPrintTrueFalseItems', 'SetFormatShortAnswer'],
  },
  {
    name: '7. Vẽ TikZ — Trục số thực & Xuất Tọa độ',
    cmds: ['SetDrawNumberLine', 'SetDrawCompareLines', 'SetDrawNumberHierarchy', 'SetExportCoords'],
  },
  {
    name: '8. Vẽ TikZ — Venn, Hasse, Đề-các & Karnaugh',
    cmds: ['SetDrawVenn', 'SetDrawHasse', 'SetDrawCartesian', 'LogicDrawKarnaugh', 'SetLogicDrawKarnaugh'],
  },
  {
    name: '9. Hệ thống Theme',
    cmds: ['SetTheme', 'SetDefineTheme', 'SetThemeStyle'],
  },
];

const SET_CMD_GROUP_MAP = new Map();
SET_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    SET_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const STAT_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['StatVersion', 'StatVersionDate', 'StatRequireVersion', 'StatSetup', 'StatSetupPush', 'StatSetupPop', 'StatClearWorkspace', 'StatScopeBegin', 'StatScopeEnd'],
  },
  {
    name: '2. Khởi tạo Dữ liệu Rời rạc & Định danh',
    cmds: ['StatCreateRaw', 'StatCreateRawUnsorted', 'StatCreateRawRepeat', 'StatCreateRepeat', 'StatCreateRawRange', 'StatCreateRange', 'StatCreateRawMatrix', 'StatCreateFreq', 'StatCreateFreqLists', 'StatCreateFreqTable', 'StatCreateFreqFromTally', 'StatCreateTally', 'StatCreateRelFreq', 'StatCreateRelFreqLists', 'StatCreateCumFreq', 'StatCreateCumRelFreq', 'StatCreateCategorical', 'StatCreateCategoricalLists', 'StatCreateCategoricalRaw', 'StatCreateVote'],
  },
  {
    name: '3. Khởi tạo Dữ liệu Ghép nhóm',
    cmds: ['StatCreateGrouped', 'StatCreateGroupedLists', 'StatCreateGroupedTable', 'StatCreateGroupedMidpoints', 'StatCreateGroupedMidpointsLists', 'StatCreateGroupedUniform', 'StatCreateGroupedBounds', 'StatCreateGroupedFromDiscreteBins', 'StatCreateGroupedRelFreq', 'StatCreateGroupedRelFreqLists', 'StatCreateGroupedCumFreq', 'StatCreateGroupedCumFreqUpper', 'StatCreateGroupedDensity', 'StatGroupRaw', 'StatGroupQuantiles'],
  },
  {
    name: '4. Biến Ngẫu nhiên, Chuỗi Thời gian & Đa chiều',
    cmds: ['StatCreateRV', 'StatCreateRVLists', 'StatCreateRVTable', 'StatCreateRVAutoLast', 'StatCreateRVCumDist', 'StatCreateBinomial', 'StatCreateBernoulli', 'StatCreateHypergeometric', 'StatCreateDiscreteUniform', 'StatCreateGeometricTruncated', 'StatCreateSeries', 'StatCreateSeriesLists', 'StatCreateMultiSeries', 'StatCreateBivariate', 'StatCreateBivariateLists', 'StatCreateBivariateWeighted', 'StatCreateContingency'],
  },
  {
    name: '5. Biến đổi, Lọc, Gộp & Đại số Dữ liệu',
    cmds: ['StatTransformLinear', 'StatStandardize', 'StatCenter', 'StatScaleMinMax', 'StatTransformMap', 'StatNormalizeWeights', 'StatFilter', 'StatTrimOutliers', 'StatTrimPercent', 'StatSlice', 'StatTopK', 'StatMerge', 'StatAppend', 'StatConcatSeries', 'StatZipBivariate', 'StatConvolutionRV', 'StatRebin', 'StatDiscretize', 'StatExpandToRaw', 'StatSort', 'StatExtractAxis', 'StatExtractSeries', 'StatMarginalize', 'StatConditionalSlice'],
  },
  {
    name: '6. Vòng đời Dataset, Siêu dữ liệu & Kiểm định',
    cmds: ['StatInitEmpty', 'StatSetMeta', 'StatConfig', 'StatSetDefaultMeta', 'StatGetMeta', 'StatHasMetaTF', 'StatHasMetaT', 'StatHasMetaF', 'StatRemoveMeta', 'StatCopyMeta', 'StatClone', 'StatRename', 'StatDelete', 'StatDeleteMany', 'StatPurgePrefix', 'StatResetAll', 'StatIfExistTF', 'StatIfExistT', 'StatIfExistF', 'StatGetType', 'StatIfTypeTF', 'StatIfTypeT', 'StatIfTypeF', 'StatListDatasets', 'StatCountDatasets', 'StatValidate', 'StatIsValidTF', 'StatIsValidT', 'StatIsValidF', 'StatAssertCompatibleTF', 'StatAssertCompatibleT', 'StatAssertCompatibleF', 'StatRebuildCache', 'StatDebugDump', 'StatSerialize'],
  },
  {
    name: '7. Thống kê Mô tả, Xác suất & Hồi quy',
    cmds: ['StatGroupCount', 'StatValAt', 'StatLabelAt', 'StatFreqAt', 'StatRelFreqAt', 'StatPercentAt', 'StatCumFreqAt', 'StatFreqOf', 'StatCumFreqOf', 'StatLowerAt', 'StatUpperAt', 'StatBinWidthAt', 'StatDensityAt', 'StatTrimmedMean', 'StatMode', 'StatModalClass', 'StatQuartile', 'StatPercentile', 'StatDecile', 'StatOutlierBounds', 'StatOutliers', 'StatOutlierCount', 'StatCV', 'StatGetRaw', 'StatGetMetrics', 'StatExprMean', 'StatExprVarPop', 'StatExprMedian', 'StatExprQuartile', 'StatExportSymbolicSteps', 'StatProbEq', 'StatProbLe', 'StatProbLt', 'StatProbGe', 'StatProbGt', 'StatProbBetween', 'StatVarX', 'StatVarY', 'StatSDX', 'StatSDY', 'StatPredictY', 'StatRowTotal', 'StatColTotal', 'StatCellAt', 'StatExpectedCellAt', 'StatGrowthAbs', 'StatGrowthRate'],
  },
  {
    name: '8. Truy xuất Giá trị, Bộ lặp & Xuất IR',
    cmds: ['StatVal', 'StatValStrict', 'StatPrint', 'StatGet', 'StatMapRows', 'StatMapCells', 'StatMapMultiSeries', 'StatMapBivariate', 'StatExportCoords', 'StatExportHistRects', 'StatExportOgiveCoords', 'StatExportFreqPolygon', 'StatExportStepCDF', 'StatExportBoxSummary', 'StatExportPieAngles', 'StatExportScatterCoords', 'StatExportRegressionSegment', 'StatExportDelimited', 'StatExportContingencyMatrix', 'StatExportTickSpecs', 'StatExportForPlotEngine'],
  },
  {
    name: '9. Vẽ Biểu đồ Thống kê (fastplots)',
    cmds: ['StatDrawHistogram', 'StatDrawOgive', 'StatDrawPie', 'StatDrawScatter', 'StatDrawStepCDF', 'StatDrawCoords', 'StatPlotHistogram', 'StatPlotOgive', 'StatPlotPie', 'StatPlotScatter', 'StatPlotStepCDF', 'StatPlotCoords', 'StatMapHistRects', 'StatMapPieSlices', 'StatMapStepCDF'],
  },
  {
    name: '10. Hệ thống Theme',
    cmds: ['StatTheme', 'StatDefineTheme', 'StatThemeStyle'],
  },
];

const STAT_CMD_GROUP_MAP = new Map();
STAT_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    STAT_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const TRIG_COMPUTE_TAXONOMY = [
  {
    name: '1. Cấu hình, Phiên bản & Phạm vi',
    cmds: ['TrigVersion', 'TrigVersionDate', 'TrigRequireVersion', 'TrigSetup', 'TrigSetupPush', 'TrigSetupPop', 'TrigClearWorkspace', 'TrigScopeBegin', 'TrigScopeEnd'],
  },
  {
    name: '2. Góc, Biến đổi & Kiểm chứng Lượng giác',
    cmds: ['TrigAngle', 'TrigConvert', 'TrigFromValue', 'TrigReduce', 'TrigIdentity', 'TrigVerify'],
  },
  {
    name: '3. Họ nghiệm, Phương trình, Bất phương trình & Tham số',
    cmds: ['TrigRootSet', 'TrigCombineRoots', 'TrigExcludeRoots', 'TrigFilterDomain', 'TrigSolveEq', 'TrigSolveIneq', 'TrigParamEq'],
  },
  {
    name: '4. Hàm sóng, Cực trị, Tam giác & Mô hình',
    cmds: ['TrigWave', 'TrigExtrema', 'TrigTriangle', 'TrigModel'],
  },
  {
    name: '5. Truy xuất Giá trị & Xuất Tọa độ',
    cmds: ['TrigVal', 'TrigValStrict', 'TrigPrint', 'TrigGet', 'TrigExportCoords'],
  },
  {
    name: '6. Bảng, Lời giải & Đề thi THPT',
    cmds: ['TrigPrintValueTable', 'TrigPrintSignTable', 'TrigPrintTriangleReport', 'TrigPrintSolutions', 'TrigPrintDomainRoots', 'TrigExplainAngle', 'TrigExplainEq', 'TrigExplainExtrema', 'TrigBuildTrueFalse', 'TrigPrintTrueFalseItems', 'TrigFormatShortAnswer'],
  },
  {
    name: '7. Vẽ TikZ — Đường tròn, Sóng, Tam giác & Mô hình',
    cmds: ['TrigDrawBaseCircle', 'TrigDrawDirectedArc', 'TrigDrawPoints', 'TrigDrawAxisLine', 'TrigDrawUnitCircle', 'TrigDrawWave', 'TrigDrawTriangle', 'TrigDrawModel'],
  },
  {
    name: '8. Hệ thống Theme',
    cmds: ['TrigTheme', 'TrigDefineTheme', 'TrigThemeStyle'],
  },
];

const TRIG_CMD_GROUP_MAP = new Map();
TRIG_COMPUTE_TAXONOMY.forEach((grp, idx) => {
  for (const c of grp.cmds) {
    TRIG_CMD_GROUP_MAP.set(c, { name: grp.name, order: idx });
  }
});

const TAXONOMY_BY_PKG = {
  'func-compute': { list: FUNC_COMPUTE_TAXONOMY, map: FUNC_CMD_GROUP_MAP },
  'geo-compute': { list: GEO_COMPUTE_TAXONOMY, map: GEO_CMD_GROUP_MAP },
  'graph-compute': { list: GRAPH_COMPUTE_TAXONOMY, map: GRAPH_CMD_GROUP_MAP },
  'linalg-compute': { list: LINALG_COMPUTE_TAXONOMY, map: LINALG_CMD_GROUP_MAP },
  'prob-compute': { list: PROB_COMPUTE_TAXONOMY, map: PROB_CMD_GROUP_MAP },
  'seq-compute': { list: SEQ_COMPUTE_TAXONOMY, map: SEQ_CMD_GROUP_MAP },
  'set-compute': { list: SET_COMPUTE_TAXONOMY, map: SET_CMD_GROUP_MAP },
  'stat-compute': { list: STAT_COMPUTE_TAXONOMY, map: STAT_CMD_GROUP_MAP },
  'trig-compute': { list: TRIG_COMPUTE_TAXONOMY, map: TRIG_CMD_GROUP_MAP },
};

const TEXATLAS_ROOT = path.resolve(import.meta.dirname, '..');
const WORKSPACE_ROOT = path.resolve(TEXATLAS_ROOT, '..');
const LIBS_OUT_DIR = path.join(TEXATLAS_ROOT, 'src', 'data', 'libraries');

const PACKAGES = [
  {
    dir: 'FuncCompute',
    id: 'func-compute',
    exportName: 'funcComputeLibrary',
    fileName: 'funcCompute.ts',
    name: 'FuncCompute · Giải tích & Hàm số',
    packageTag: 'fastcalc.sty',
    canonicalPrefix: 'Calc',
    description:
      'Khảo sát hàm số, đạo hàm, tích phân, cực trị, bảng biến thiên (tkz-tab) và vẽ đồ thị hàm số (TikZ).',
  },
  {
    dir: 'GeoCompute',
    id: 'geo-compute',
    exportName: 'geoComputeLibrary',
    fileName: 'geoCompute.ts',
    name: 'GeoCompute · Hình học phẳng & Không gian',
    packageTag: 'fastgeo.sty',
    canonicalPrefix: 'Geo',
    description:
      'Dựng hình phẳng và hình học không gian 3D, giải giao điểm, tâm đặc biệt tam giác, kiểm chứng hình học và xuất TikZ.',
  },
  {
    dir: 'GraphCompute',
    id: 'graph-compute',
    exportName: 'graphComputeLibrary',
    fileName: 'graphCompute.ts',
    name: 'GraphCompute · Lý thuyết đồ thị',
    packageTag: 'fastgraph.sty',
    canonicalPrefix: 'Graph',
    description:
      'Phân tích đồ thị, duyệt BFS/DFS, cây khung nhỏ nhất, đường đi ngắn nhất, luồng cực đại, tô màu và vẽ sơ đồ đồ thị.',
  },
  {
    dir: 'LinAlgCompute',
    id: 'linalg-compute',
    exportName: 'linAlgComputeLibrary',
    fileName: 'linAlgCompute.ts',
    name: 'LinAlgCompute · Đại số tuyến tính & Tối ưu',
    packageTag: 'fastlinalg.sty',
    canonicalPrefix: 'LP',
    description:
      'Ma trận, khử Gauss, hệ phương trình tuyến tính có tham số, hệ bất phương trình hai ẩn và quy hoạch tuyến tính.',
  },
  {
    dir: 'ProbCompute',
    id: 'prob-compute',
    exportName: 'probComputeLibrary',
    fileName: 'probCompute.ts',
    name: 'ProbCompute · Xác suất & Tổ hợp',
    packageTag: 'fastprob.sty',
    canonicalPrefix: 'Prob',
    description:
      'Tổ hợp đếm, nhị thức Newton, biến cố xác suất, sơ đồ cây Bayes, phân phối xác suất và xuất bảng/cây TikZ.',
  },
  {
    dir: 'SeqCompute',
    id: 'seq-compute',
    exportName: 'seqComputeLibrary',
    fileName: 'seqCompute.ts',
    name: 'SeqCompute · Dãy số & Tài chính',
    packageTag: 'fastseq.sty',
    canonicalPrefix: 'Seq',
    description:
      'Cấp số cộng, cấp số nhân, hệ thức truy hồi, giới hạn dãy số, phân số liên tục và bài toán lãi suất – trả góp.',
  },
  {
    dir: 'SetCompute',
    id: 'set-compute',
    exportName: 'setComputeLibrary',
    fileName: 'setCompute.ts',
    name: 'SetCompute · Tập hợp & Logic',
    packageTag: 'fastset.sty',
    canonicalPrefix: 'Set',
    description:
      'Phép toán tập số thực, giải bất phương trình, tập hữu hạn, bảng chân trị mệnh đề, bìa Karnaugh và biểu đồ Venn.',
  },
  {
    dir: 'StatCompute',
    id: 'stat-compute',
    exportName: 'statComputeLibrary',
    fileName: 'statCompute.ts',
    name: 'StatCompute · Thống kê & Dữ liệu',
    packageTag: 'faststats.sty',
    canonicalPrefix: 'Stat',
    description:
      'Mẫu số liệu rời rạc/ghép nhóm, tứ phân vị, phương sai, hồi quy tuyến tính, kiểm định giả thuyết và biểu đồ thống kê.',
  },
  {
    dir: 'TrigCompute',
    id: 'trig-compute',
    exportName: 'trigComputeLibrary',
    fileName: 'trigCompute.ts',
    name: 'TrigCompute · Lượng giác',
    packageTag: 'fasttrig.sty',
    canonicalPrefix: 'Trig',
    description:
      'Giá trị lượng giác chính xác, rút gọn biểu thức, phương trình/bất phương trình lượng giác, giải tam giác và vòng tròn lượng giác.',
  },
];

function slugify(s) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'misc';
}

function cleanMd(s) {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function listCodeFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const res = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isFile() && /\.(sty|code\.tex)$/.test(entry.name)) {
      res.push(path.join(dir, entry.name));
    }
  }
  return res.sort();
}

function extractPublicCommands(pkgDir) {
  const map = new Map();
  for (const sub of ['src', 'drivers']) {
    const files = listCodeFiles(path.join(pkgDir, sub));
    for (const filePath of files) {
      const relFile = path.relative(pkgDir, filePath).replace(/\\/g, '/');
      const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let m = line.match(/^\s*\\New(Expandable)?DocumentCommand\s*\\([A-Za-z][A-Za-z0-9]*)\s*(\{[^}]*\})?/);
        if (m) {
          const cmdName = m[2];
          const argSpec = (m[3] || '{ m }').trim();
          const defLines = lines.slice(i, Math.min(lines.length, i + 10));
          // Trim trailing blank lines
          while (defLines.length > 1 && defLines[defLines.length - 1].trim() === '') {
            defLines.pop();
          }
          map.set(cmdName, {
            name: '\\' + cmdName,
            bare: cmdName,
            argSpec,
            isDriver: sub === 'drivers',
            sourceFile: relFile,
            definition: defLines.join('\n'),
            copyTarget: null,
          });
          continue;
        }
        m = line.match(/^\s*\\NewCommandCopy\s*\\([A-Za-z][A-Za-z0-9]*)\s*\\([A-Za-z][A-Za-z0-9]*)/);
        if (m) {
          const alias = m[1];
          const target = m[2];
          map.set(alias, {
            name: '\\' + alias,
            bare: alias,
            argSpec: null,
            isDriver: sub === 'drivers',
            sourceFile: relFile,
            definition: line.trim(),
            copyTarget: target,
          });
          continue;
        }
        m = line.match(/^\s*\\cs_new_protected:Npn\s*\\(Calc[A-Za-z0-9]*)\s*(.*)/);
        if (m) {
          const cmdName = m[1];
          const params = (m[2] || '').trim();
          const argSpec = params === '#1#2' ? '{ m }{ m }' : params === '#1' ? '{ m }' : '';
          const defLines = lines.slice(i, Math.min(lines.length, i + 6));
          while (defLines.length > 1 && defLines[defLines.length - 1].trim() === '') {
            defLines.pop();
          }
          if (!map.has(cmdName)) {
            map.set(cmdName, {
              name: '\\' + cmdName,
              bare: cmdName,
              argSpec,
              isDriver: sub === 'drivers',
              sourceFile: relFile,
              definition: defLines.join('\n'),
              copyTarget: null,
            });
          }
        }
      }
    }
  }

  // Resolve argSpec and definition context for \NewCommandCopy aliases
  for (const cmd of map.values()) {
    if (cmd.copyTarget && map.has(cmd.copyTarget)) {
      const tgt = map.get(cmd.copyTarget);
      cmd.argSpec = tgt.argSpec || '{ m }';
      cmd.definition = `${cmd.definition}\n\n% Tham chiếu định nghĩa gốc (${tgt.sourceFile}):\n${tgt.definition}`;
    } else if (!cmd.argSpec) {
      cmd.argSpec = '{ m O{} }';
    }
  }
  return map;
}

function parseUserApiDocs(userApiPath) {
  const infoMap = new Map(); // bare cmd -> { group, summary, example }
  if (!fs.existsSync(userApiPath)) return infoMap;
  const text = fs.readFileSync(userApiPath, 'utf8');
  const lines = text.split(/\r?\n/);

  let currentSection = 'Lệnh chính';
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const hm = l.match(/^#{2,4}\s+(.+)/);
    if (hm) {
      const title = cleanMd(hm[1]).replace(/^\d+(\.\d+)*\.?\s*/, '').trim();
      if (title && !/^(Mục lục|Bảng Tra cứu|Tổng quan|Quy ước|Hợp đồng)/i.test(title)) {
        currentSection = title;
      }
      continue;
    }
    if (l.trim().startsWith('|') && l.includes('\\')) {
      const cells = l.split('|').map((c) => c.trim()).filter(Boolean);
      const cmdMatches = [...l.matchAll(/\\([A-Za-z][A-Za-z0-9]*)/g)].map((m) => m[1]);
      // Find summary from last meaningful cell
      let summary = '';
      for (let cIdx = cells.length - 1; cIdx >= 0; cIdx--) {
        const cell = cleanMd(cells[cIdx]);
        if (cell && !cell.startsWith('\\') && !/^\{.*\}$/.test(cell) && !/^\d+$/.test(cell) && cell.length > 8) {
          summary = cell;
          break;
        }
      }
      for (const bare of cmdMatches) {
        if (!infoMap.has(bare)) {
          infoMap.set(bare, { group: currentSection, summary, example: '' });
        } else {
          const prev = infoMap.get(bare);
          if (!prev.summary && summary) prev.summary = summary;
        }
      }
    }
  }

  // Extract runnable fenced latex examples containing each command
  const codeBlocks = [...text.matchAll(/```(?:latex|tex)\r?\n([\s\S]*?)```/g)].map((m) => m[1].trim());
  for (const rawBlock of codeBlocks) {
    if (rawBlock.length > 700) continue;
    // Skip signature/placeholder templates (including Unicode/spaced placeholders like <tên hàm>, <id Area>)
    if (/<[^>\n]{1,60}>/.test(rawBlock)) continue;
    // Skip internal expl3 snippets
    if (/\\__?[a-z]+_/.test(rawBlock)) continue;
    let cleanBlock = rawBlock;
    const docMatch = cleanBlock.match(/\\begin\{document\}([\s\S]*?)\\end\{document\}/);
    if (docMatch) cleanBlock = docMatch[1].trim();
    cleanBlock = cleanBlock
      .split(/\r?\n/)
      .filter((l) => !/^\s*\\(documentclass|usepackage|RequirePackage|begin\{document\}|end\{document\})\b/.test(l))
      .join('\n')
      .trim();
    if (!cleanBlock) continue;
    // Check balanced \begin{...} and \end{...}
    const begins = (cleanBlock.match(/\\begin\{/g) || []).length;
    const ends = (cleanBlock.match(/\\end\{/g) || []).length;
    if (begins !== ends) continue;
    const cmds = [...cleanBlock.matchAll(/\\([A-Za-z][A-Za-z0-9]*)/g)].map((m) => m[1]);
    for (const bare of new Set(cmds)) {
      const entry = infoMap.get(bare);
      if (entry && !entry.example) {
        entry.example = cleanBlock;
      }
    }
  }

  return infoMap;
}

function extractInternalFunctions(pkgDir, styName) {
  const internals = new Map();
  for (const sub of ['src', 'drivers']) {
    const files = listCodeFiles(path.join(pkgDir, sub));
    for (const filePath of files) {
      const relFile = path.relative(pkgDir, filePath).replace(/\\/g, '/');
      const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let m = line.match(/^\s*\\(?:cs_new_protected|cs_new|prg_new_protected_conditional|prg_new_conditional):[A-Za-z]+\s+(\\[A-Za-z_@]+:[A-Za-z]*)/);
        if (m) {
          const fnName = m[1];
          const isPrivate = fnName.startsWith('\\__');
          if (!internals.has(fnName)) {
            internals.set(fnName, {
              name: fnName,
              kind: isPrivate ? 'internal-helper' : 'expl3-api',
              sourceFile: relFile,
              definition: lines.slice(i, Math.min(lines.length, i + 8)).join('\n'),
            });
          }
          continue;
        }
        m = line.match(/^\s*\\keys_define:nn\s*\{\s*([^}]+)\s*\}/);
        if (m) {
          const modName = m[1].trim();
          const keyId = 'keys:' + modName;
          if (!internals.has(keyId)) {
            internals.set(keyId, {
              name: modName,
              kind: 'l3keys-module',
              sourceFile: relFile,
              definition: lines.slice(i, Math.min(lines.length, i + 10)).join('\n'),
            });
          }
        }
      }
    }
  }
  return internals;
}

function argSpecToSignature(cmdName, argSpec) {
  const tokens = (argSpec || '{ m }')
    .replace(/[{}]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  let sig = cmdName;
  const params = [];
  let idx = 1;
  for (const t of tokens) {
    if (t === 's' || t === '*') {
      sig += '*';
      params.push({ token: '*', required: false, description: 'Cờ sao (*) điều chỉnh phạm vi hoặc chế độ xuất.' });
    } else if (t === 'm' || t === '+m') {
      const tok = idx === 1 ? '{<id/arg>}' : `{<arg${idx}>}`;
      sig += tok;
      params.push({ token: tok, required: true, description: idx === 1 ? 'Định danh đối tượng hoặc biểu thức đầu vào chính.' : `Đối số bắt buộc thứ ${idx}.` });
      idx++;
    } else if (t.startsWith('O{') || t === 'o' || t === '!o') {
      const tok = '[<keys>]';
      sig += tok;
      params.push({ token: tok, required: false, description: 'Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro].' });
    }
  }
  return { signature: sig, parameters: params };
}

function makeSafePreviewLatex(cmdName, styName) {
  const safeName = cmdName.replace(/\\/g, '\\textbackslash ').replace(/_/g, '\\_');
  const candidate = `\\texttt{${safeName}}\\;(\\text{gói }\\texttt{${styName}})`;
  try {
    katex.renderToString(candidate, { displayMode: true, throwOnError: true });
    return candidate;
  } catch {
    return `\\text{${cmdName.replace(/[^A-Za-z0-9\\]/g, '')}}`;
  }
}

function buildLibrary(pkg) {
  const pkgDir = path.join(WORKSPACE_ROOT, pkg.dir);
  const pubMap = extractPublicCommands(pkgDir);
  const userApiPath = path.join(pkgDir, 'api', `${pkg.styName || pkg.packageTag.replace('.sty', '')}-user-api.md`);
  const docInfo = parseUserApiDocs(userApiPath);
  const internalMap = extractInternalFunctions(pkgDir, pkg.packageTag);

  // Categorize public commands into thematic groups
  const pubGroupsMap = new Map();
  const internalIdMap = new Map();

  // First select internal commands: prioritize non-private expl3-api + any private helpers referenced by public commands + l3keys modules
  const referencedInternals = new Set();
  for (const cmd of pubMap.values()) {
    const refs = [...cmd.definition.matchAll(/\\([_a-z]+:[A-Za-z]*)/g)].map((m) => '\\' + m[1]);
    for (const r of refs) {
      if (internalMap.has(r)) referencedInternals.add(r);
    }
  }

  const expl3Commands = [];
  const l3keysCommands = [];
  let intIdx = 0;
  for (const [key, item] of internalMap.entries()) {
    if (item.kind === 'l3keys-module') {
      const id = `${pkg.id}-key-${slugify(item.name)}-${intIdx++}`;
      l3keysCommands.push({
        id,
        groupId: `${pkg.id}-internal-keys`,
        name: item.name,
        title: `Không gian khóa l3keys: ${item.name}`,
        summary: `Định nghĩa các khóa tùy chọn thuộc module ${item.name} trong ${item.sourceFile}.`,
        definition: item.definition,
        packages: [{ name: 'l3keys / expl3', purpose: 'Hệ thống phân tích khóa chuẩn LaTeX3.' }],
        dependentCommands: [],
        syntax: {
          signature: `\\keys_set:nn { ${item.name} } { <keys> }`,
          parameters: [{ token: '<keys>', required: true, description: 'Danh sách cặp khóa=giá trị kebab-case.' }],
        },
        exampleCode: `\\keys_set:nn { ${item.name} } { }`,
        previewLatex: `\\texttt{${item.name.replace(/_/g, '\\_')}}`,
        exampleCaption: `Module khóa l3keys định nghĩa trong ${item.sourceFile}`,
      });
    } else if (item.kind === 'expl3-api' || referencedInternals.has(key)) {
      if (expl3Commands.length >= 60 && !referencedInternals.has(key)) continue;
      const id = `${pkg.id}-int-${slugify(item.name)}-${intIdx++}`;
      internalIdMap.set(item.name, id);
      expl3Commands.push({
        id,
        groupId: `${pkg.id}-internal-expl3`,
        name: item.name,
        title: `Hàm lõi expl3: ${item.name}`,
        summary: `Hàm nội bộ/API tầng lập trình trong ${item.sourceFile}, phục vụ các lệnh người dùng cuối.`,
        definition: item.definition,
        packages: [{ name: 'expl3', purpose: 'Tầng lập trình lõi LaTeX3.' }],
        dependentCommands: [],
        syntax: {
          signature: item.name,
          parameters: [{ token: 'expl3 args', required: true, description: 'Tham số chuẩn theo chữ ký N/n/V của expl3.' }],
        },
        exampleCode: `% Goi trong moi truong \\ExplSyntaxOn\n${item.name}`,
        previewLatex: `\\texttt{${item.name.replace(/\\/g, '\\textbackslash ').replace(/_/g, '\\_')}}`,
        exampleCaption: `Định nghĩa tại ${item.sourceFile}`,
      });
    }
  }

  // Group public commands cleanly
  const pkgTax = TAXONOMY_BY_PKG[pkg.id];
  let cmdIdx = 0;
  for (const cmd of pubMap.values()) {
    const doc = docInfo.get(cmd.bare);
    let groupName = doc?.group || (cmd.isDriver ? 'Driver Trình bày & Vẽ (TikZ / Bảng)' : 'Lệnh Tính toán & Xử lý');
    if (pkgTax && pkgTax.map.has(cmd.bare)) {
      groupName = pkgTax.map.get(cmd.bare).name;
    } else if (groupName.length > 55) {
      groupName = cmd.isDriver ? 'Driver Trình bày & Vẽ (TikZ / Bảng)' : 'Lệnh Tính toán & Xử lý';
    }
    const groupId = `${pkg.id}-grp-${slugify(groupName)}`;
    if (!pubGroupsMap.has(groupId)) {
      pubGroupsMap.set(groupId, {
        id: groupId,
        name: groupName,
        description: `Nhóm lệnh ${groupName} thuộc gói ${pkg.packageTag}.`,
        commands: [],
      });
    }

    const { signature, parameters } = argSpecToSignature(cmd.name, cmd.argSpec);
    const deps = [];
    const seenDeps = new Set();
    const refs = [...cmd.definition.matchAll(/\\([_a-z]+:[A-Za-z]*)/g)].map((m) => '\\' + m[1]);
    for (const r of refs) {
      if (internalIdMap.has(r) && !seenDeps.has(r)) {
        seenDeps.add(r);
        deps.push({
          name: r,
          targetId: internalIdMap.get(r),
          note: 'Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh.',
        });
      }
    }

    const pkgs = [{ name: pkg.packageTag.replace('.sty', ''), purpose: `Gói chính cung cấp lệnh ${cmd.name}.` }];
    if (cmd.isDriver) {
      pkgs.push({ name: 'tikz', purpose: 'Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all]).' });
    }

    const mweReg = MWE_REGISTRIES[pkg.id] || {};
    const defaultExample =
      mweReg[cmd.bare] ||
      doc?.example ||
      `% Vi du su dung ${cmd.name}\n${signature}`;
    const summary = doc?.summary || `Lệnh công khai thuộc ${cmd.sourceFile} (${pkg.packageTag}).`;

    pubGroupsMap.get(groupId).commands.push({
      id: `${pkg.id}-cmd-${slugify(cmd.bare)}-${cmdIdx++}`,
      groupId,
      name: cmd.name,
      title: `${cmd.bare} (${cmd.sourceFile})`,
      summary,
      definition: cmd.definition,
      packages: pkgs,
      dependentCommands: deps,
      syntax: { signature, parameters },
      exampleCode: defaultExample,
      previewLatex: makeSafePreviewLatex(cmd.name, pkg.packageTag),
      exampleCaption: `Khai báo tại ${cmd.sourceFile}`,
    });
  }

  if (pkg.id === 'geo-compute') {
    const baseGroupId = `${pkg.id}-grp-${slugify('7. GeoSolve: Giao điểm 2D & 3D')}`;
    const baseGroup = pubGroupsMap.get(baseGroupId);
    const baseSolve = baseGroup?.commands?.[0];
    if (baseGroup && baseSolve) {
      baseGroup.commands.length = 0;
      for (const grpDef of GEO_SOLVE_GROUP_DEFS) {
        const gId = `${pkg.id}-grp-${slugify(grpDef.groupName)}`;
        if (!pubGroupsMap.has(gId)) {
          pubGroupsMap.set(gId, {
            id: gId,
            name: grpDef.groupName,
            description: `Phân nhóm ${grpDef.groupName} của lệnh \\GeoSolve thuộc gói ${pkg.packageTag}.`,
            commands: [],
          });
        }
        const targetGroup = pubGroupsMap.get(gId);
        for (const item of grpDef.items) {
          const sigKeys = item.keys
            .map((k) => (k === 'type' && item.slug !== 'overview' ? `type=${item.slug}` : `${k}=<${k}>`))
            .join(', ');
          const params = item.keys.map((k) => ({
            token: `${k}=<${k}>`,
            required: k === 'type',
            description: k === 'type'
              ? `Tên bộ giải (${item.slug}).`
              : `${k.endsWith('-out') || k === 'id' || k === 'out' || k === 'result' ? 'Đầu ra (ID)' : 'Đầu vào / Tùy chọn'} cho type=${item.slug}.`,
          }));
          targetGroup.commands.push({
            ...baseSolve,
            id: `${pkg.id}-cmd-geosolve-${item.slug}-${cmdIdx++}`,
            groupId: gId,
            name: item.name,
            title: item.title,
            summary: item.summary,
            syntax: {
              signature: `\\GeoSolve{${sigKeys}}`,
              parameters: params,
            },
            exampleCode: item.exampleCode,
            exampleCaption: `Phân loại theo type của \\GeoSolve (${baseSolve.exampleCaption})`,
          });
        }
      }
    }
  }

  const publicGroups = [...pubGroupsMap.values()].sort((a, b) => {
    if (pkgTax) {
      const idxA = pkgTax.list.findIndex((g) => g.name === a.name);
      const idxB = pkgTax.list.findIndex((g) => g.name === b.name);
      return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
    }
    return b.commands.length - a.commands.length;
  });
  const internalGroups = [];
  if (expl3Commands.length > 0) {
    internalGroups.push({
      id: `${pkg.id}-internal-expl3`,
      name: 'Hàm lõi expl3 (Developer API)',
      description: `Các hàm tầng lõi expl3 được định nghĩa trong ${pkg.dir}/src/ và ${pkg.dir}/drivers/.`,
      commands: expl3Commands,
    });
  }
  if (l3keysCommands.length > 0) {
    internalGroups.push({
      id: `${pkg.id}-internal-keys`,
      name: 'Không gian khóa l3keys',
      description: `Các module khóa l3keys điều khiển tham số lệnh trong ${pkg.packageTag}.`,
      commands: l3keysCommands,
    });
  }

  return {
    id: pkg.id,
    name: pkg.name,
    packageTag: pkg.packageTag,
    description: pkg.description,
    macros: {},
    majorGroups: [
      {
        id: 'user-commands',
        scope: 'public',
        name: 'Lệnh để người dùng cuối sử dụng',
        description: `Toàn bộ ${pubMap.size} lệnh công khai của ${pkg.dir} (${pkg.packageTag}).`,
        groups: publicGroups,
      },
      {
        id: 'internal-commands',
        scope: 'internal',
        name: 'Lệnh ngầm, được định nghĩa trong gói',
        description: `Các hàm lõi expl3 và không gian khóa l3keys nội bộ của ${pkg.dir}.`,
        groups: internalGroups,
      },
    ],
  };
}

function main() {
  const summaries = [];
  for (const pkg of PACKAGES) {
    const lib = buildLibrary(pkg);
    const outPath = path.join(LIBS_OUT_DIR, pkg.fileName);
    const content = `import type { LatexLibrary } from '../../types/latex';\n\nexport const ${pkg.exportName}: LatexLibrary = ${JSON.stringify(lib, null, 2)};\n`;
    fs.writeFileSync(outPath, content, 'utf8');
    const pubCount = lib.majorGroups[0].groups.reduce((s, g) => s + g.commands.length, 0);
    const intCount = lib.majorGroups[1].groups.reduce((s, g) => s + g.commands.length, 0);
    const groupCount = lib.majorGroups.reduce((s, m) => s + m.groups.length, 0);
    console.log(`${pkg.dir} -> ${pkg.fileName}: public=${pubCount} (${lib.majorGroups[0].groups.length} groups), internal=${intCount}`);
    summaries.push({
      pkg,
      summary: {
        id: lib.id,
        name: lib.name,
        packageTag: lib.packageTag,
        description: lib.description,
        macros: {},
        majorGroups: [],
        commandCount: pubCount + intCount,
        groupCount,
      },
    });
  }

  const libArr = summaries.map((s) => `  ${JSON.stringify(s.summary)},`).join('\n');
  const loaders = summaries
    .map(
      ({ pkg }) =>
        `  '${pkg.id}': () => import('./${pkg.fileName.replace(/\.ts$/, '')}').then((m) => m.${pkg.exportName}),`
    )
    .join('\n');

  const indexPath = path.join(LIBS_OUT_DIR, 'index.ts');
  const newIndex = `import type {
  LatexCommand,
  LatexGroup,
  LatexLibrary,
  LatexMajorGroup,
} from '../../types/latex';

export const LATEX_LIBRARIES: LatexLibrary[] = [
${libArr}
];

export const DEFAULT_LIBRARY_ID = LATEX_LIBRARIES[0].id;

const LIBRARY_LOADERS: Record<string, () => Promise<LatexLibrary>> = {
${loaders}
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
`;
  fs.writeFileSync(indexPath, newIndex, 'utf8');
  console.log('Updated src/data/libraries/index.ts with lazy-loaded 9 Compute libraries.');
}

main();
