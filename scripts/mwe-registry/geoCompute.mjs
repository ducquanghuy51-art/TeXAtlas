// Self-contained, runnable MWE registry for GeoCompute (fastgeo.sty + fastgeo-draw.sty)
// Covers all commands that lack short standalone MWEs in api/fastgeo-user-api.md

const TRI_2D = `\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}`;

export const GEO_COMPUTE_MWES = {
  // --- 8 Core Construction Commands (100% key-value) & Vector ---
  GeoMidpoint: `${TRI_2D}
\\GeoMidpoint{id=M, points={A,C}}
\\GeoPrint{M}`,

  GeoPerpendicularLineFromPoints: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=B, pos={4,0}}
\\GeoPoint{id=P, pos={2,3}}
\\GeoPerpendicularLineFromPoints{id=Lp, through=P, perpendicular-to={A,B}}
\\GeoPrint{Lp}`,

  GeoCircumcenterFromPoints: `${TRI_2D}
\\GeoCircumcenterFromPoints{id=O, of={A,B,C}, radius=R}
\\GeoPrint{O}`,

  GeoOrthocenter: `${TRI_2D}
\\GeoOrthocenter{id=H, of={A,B,C}}
\\GeoPrint{H}`,

  GeoAngleBisector: `${TRI_2D}
\\GeoAngleBisector{id=Bi, vertex=A, between={B,C}, foot=Fb}
\\GeoPrint{Bi}`,

  GeoAngleBisectorEx: `${TRI_2D}
\\GeoAngleBisectorEx{id=Be, vertex=A, between={B,C}, foot=Fe}
\\GeoPrint{Be}`,

  GeoIncenterAndContacts: `${TRI_2D}
\\GeoIncenterAndContacts{id=I, contacts={Ta,Tb,Tc}, radius=rIn, of={A,B,C}}
\\GeoPrint{I}`,

  GeoVector: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=C, pos={3,4}}
\\GeoVector{id=V, from=A, to=C, unit=true}
\\GeoPrint{V}`,

  // --- Lines (Newton, Desargues, Pascal, Monge) ---
  GeoNewtonLine: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=B, pos={6,1}}
\\GeoPoint{id=C, pos={7,5}}
\\GeoPoint{id=D, pos={2,4}}
\\GeoNewtonLine{id=N, through={A,B,C,D}}
\\GeoPrint{N}`,

  GeoDesarguesAxis: `\\GeoPoint{id=A1, pos={0,3}}
\\GeoPoint{id=B1, pos={-2,0}}
\\GeoPoint{id=C1, pos={2,0}}
\\GeoPoint{id=A2, pos={0.2,1.6}}
\\GeoPoint{id=B2, pos={-1.1,0.2}}
\\GeoPoint{id=C2, pos={0.9,-0.2}}
\\GeoTriangle{id=T1, vertices={A1,B1,C1}}
\\GeoTriangle{id=T2, vertices={A2,B2,C2}}
\\GeoDesarguesAxis{id=DA, through={T1,T2}}
\\GeoPrint{DA}`,

  GeoPascalLine: `\\GeoPoint{id=p1, pos={4,0}}
\\GeoPoint{id=p2, pos={2.4,3.2}}
\\GeoPoint{id=p3, pos={0,4}}
\\GeoPoint{id=p4, pos={-3.2,2.4}}
\\GeoPoint{id=p5, pos={-2.4,-3.2}}
\\GeoPoint{id=p6, pos={3.2,-2.4}}
\\GeoPascalLine{id=Pa, through={p1,p2,p3,p4,p5,p6}, intersections={X,Y,Z}}
\\GeoPrint{Pa}`,

  GeoMongeLine: `\\GeoPoint{id=O1, pos={0,0}}
\\GeoPoint{id=O2, pos={6,0}}
\\GeoPoint{id=O3, pos={2,5}}
\\GeoCircle{id=K1, center=O1, radius=1}
\\GeoCircle{id=K2, center=O2, radius=2}
\\GeoCircle{id=K3, center=O3, radius=1.5}
\\GeoMongeLine{id=Mo, circles={K1,K2,K3}}
\\GeoPrint{Mo}`,

  // --- Assertions ---
  GeoAssertCollinear: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=B, pos={1,1}}
\\GeoPoint{id=C, pos={2,2}}
\\GeoAssertCollinear[print=true]{A,B,C}`,

  GeoAssertConcyclic: `\\GeoPoint{id=A, pos={1,0}}
\\GeoPoint{id=B, pos={0,1}}
\\GeoPoint{id=C, pos={-1,0}}
\\GeoPoint{id=D, pos={0,-1}}
\\GeoAssertConcyclic[print=true]{A,B,C,D}`,

  GeoAssertConcurrent: `\\GeoPoint{id=O, pos={0,0}}
\\GeoPoint{id=A, pos={1,0}}
\\GeoPoint{id=B, pos={0,1}}
\\GeoPoint{id=C, pos={1,1}}
\\GeoLine{id=L1, through={O,A}}
\\GeoLine{id=L2, through={O,B}}
\\GeoLine{id=L3, through={O,C}}
\\GeoAssertConcurrent[print=true]{L1,L2,L3}`,

  GeoAssertOrthogonal: `\\GeoPoint{id=O, pos={0,0}}
\\GeoPoint{id=A, pos={1,0}}
\\GeoPoint{id=B, pos={0,1}}
\\GeoLine{id=Lx, through={O,A}}
\\GeoLine{id=Ly, through={O,B}}
\\GeoAssertOrthogonal[print=true]{Lx,Ly}`,

  GeoAssertTangent: `\\GeoPoint{id=O, pos={0,0}}
\\GeoPoint{id=A, pos={2,0}}
\\GeoPoint{id=B, pos={2,3}}
\\GeoCircle{id=C1, center=O, radius=2}
\\GeoLine{id=Lt, through={A,B}}
\\GeoAssertTangent[print=true]{Lt,C1}`,

  // --- Transformations & Centers ---
  GeoHomothetyCenter: `\\GeoPoint{id=O1, pos={0,0}}
\\GeoPoint{id=O2, pos={6,0}}
\\GeoCircle{id=K1, center=O1, radius=1}
\\GeoCircle{id=K2, center=O2, radius=3}
\\GeoHomothetyCenter{id=H, of={K1,K2}, branch=external}
\\GeoPrint{H}`,

  GeoSpiralCenter: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=B, pos={2,0}}
\\GeoPoint{id=C, pos={1,2}}
\\GeoPoint{id=D, pos={1,5}}
\\GeoSpiralCenter{id=S, segment1={A,B}, segment2={C,D}}
\\GeoPrint{S}`,

  GeoSimilarityCenter: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=B, pos={2,0}}
\\GeoPoint{id=C, pos={1,2}}
\\GeoPoint{id=D, pos={1,5}}
\\GeoSimilarityCenter{id=S, segment1={A,B}, segment2={C,D}}
\\GeoPrint{S}`,

  GeoTranslation: `\\GeoPoint{id=P, pos={1,2}}
\\GeoTranslation{id=Q, point=P, vector={3,-1}}
\\GeoPrint{Q}`,

  GeoHomothety: `\\GeoPoint{id=O, pos={0,0}}
\\GeoPoint{id=P, pos={2,1}}
\\GeoHomothety{id=Q, center=O, point=P, ratio=2.5}
\\GeoPrint{Q}`,

  GeoGlideReflection: `\\GeoPoint{id=O, pos={0,0}}
\\GeoPoint{id=X, pos={4,0}}
\\GeoPoint{id=P, pos={1,2}}
\\GeoLine{id=Ax, through={O,X}}
\\GeoGlideReflection{id=Q, point=P, across=Ax, vector={2,0}}
\\GeoPrint{Q}`,

  GeoInversion: `\\GeoPoint{id=O, pos={0,0}}
\\GeoPoint{id=P, pos={4,0}}
\\GeoCircle{id=K, center=O, radius=2}
\\GeoInversion{id=Q, point=P, circle=K}
\\GeoPrint{Q}`,

  // --- Polygon & Distance ---
  GeoPolygonArea: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=B, pos={4,0}}
\\GeoPoint{id=C, pos={4,3}}
\\GeoPoint{id=D, pos={0,3}}
\\GeoPolygonArea{id=S, points={A,B,C,D}}
$S = \\GeoVal{S}$`,

  GeoDistanceVal: `\\GeoPoint{id=A, pos={0,0}}
\\GeoPoint{id=B, pos={3,4}}
$AB = \\GeoDistanceVal{A}{B}$`,

  // --- Themes ---
  GeoTheme: `\\begin{geofigure}[scale=0.8]
  \\GeoTheme{sgk-vietnam}
  ${TRI_2D}
  \\GeoViewport{A,B,C}
  \\GeoDraw{A,B,C}
  \\GeoDrawPolygon{A,B,C}
  \\GeoDrawLabel{A,B,C}
\\end{geofigure}`,

  GeoDefineTheme: `\\GeoDefineTheme{my-teal}[sgk-vietnam]{primary={draw=teal, line width=1.2pt}}
\\begin{geofigure}[scale=0.8]
  \\GeoTheme{my-teal}
  ${TRI_2D}
  \\GeoViewport{A,B,C}
  \\GeoDrawPolygon[primary]{A,B,C}
  \\GeoDrawPoint{A,B,C}
  \\GeoDrawLabel{A,B,C}
\\end{geofigure}`,

  GeoThemeStyle: `\\begin{geofigure}[scale=0.8]
  ${TRI_2D}
  \\GeoViewport{A,B,C}
  \\GeoDrawPolygon{A,B,C}
  \\GeoDrawPoint{A,B,C}
\\end{geofigure}
\\par\\noindent Style: \\texttt{\\GeoThemeStyle{primary}}`,

  // --- 2D Draw & Dispatch (replacing phantom \GeoDrawStraight) ---
  GeoDraw: `\\begin{geofigure}[scale=0.85]
  \\GeoTheme{sgk-vietnam}
  ${TRI_2D}
  \\GeoTriangle{id=T, vertices={A,B,C}, centers={circumcenter=O}, circles={circumcircle=K}}
  \\GeoLine{id=L, through={O,A}}
  \\GeoViewport[padding=0.8]{A,B,C,K}
  \\GeoDraw[primary]{T, K}
  \\GeoDrawLine[auxiliary]{L}
  \\GeoDrawPoint{A,B,C,O}
  \\GeoDrawLabel{A,B,C,O}
\\end{geofigure}`,

  GeoDrawPoint: `\\begin{geofigure}[scale=0.85]
  \\GeoTheme{sgk-vietnam}
  ${TRI_2D}
  \\GeoViewport[padding=0.6]{A,B,C}
  \\GeoDrawPolygon[auxiliary]{A,B,C}
  \\GeoDrawPoint{A,B,C}
  \\GeoDrawLabel{A,B,C}
\\end{geofigure}`,

  GeoDrawLabel: `\\begin{geofigure}[scale=0.85]
  \\GeoTheme{sgk-vietnam}
  ${TRI_2D}
  \\GeoViewport[padding=0.6]{A,B,C}
  \\GeoDrawPolygon{A,B,C}
  \\GeoDrawPoint{A,B,C}
  \\GeoDrawLabel[auto-avoid=true, halo=true]{A,B,C}
\\end{geofigure}`,

  GeoDrawSegment: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={4,2}}
  \\GeoViewport[padding=0.6]{A,B}
  \\GeoDrawSegment[extend=0.4]{A,B}
  \\GeoDrawPoint{A,B}
  \\GeoDrawLabel{A,B}
\\end{geofigure}`,

  GeoDrawRay: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=O, pos={0,0}}
  \\GeoPoint{id=A, pos={3,2}}
  \\GeoViewport[padding=0.6]{O,A}
  \\GeoDrawRay[length=4.5]{O,A}
  \\GeoDrawPoint{O,A}
  \\GeoDrawLabel{O,A}
\\end{geofigure}`,

  GeoDrawVector: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3.5,2}}
  \\GeoViewport[padding=0.6]{A,B}
  \\GeoDrawVector{A,B}
  \\GeoDrawPoint{A,B}
  \\GeoDrawLabel{A,B}
\\end{geofigure}`,

  GeoDrawCircle: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=O, pos={0,0}}
  \\GeoCircle{id=K, center=O, radius=2}
  \\GeoViewport[padding=0.5]{K}
  \\GeoDrawCircle[show-center=true, show-radius=true]{K}
  \\GeoDrawLabel{O}
\\end{geofigure}`,

  GeoDrawArc: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=O, pos={0,0}}
  \\GeoArc{id=Arc1, center=O, radius=2, start-angle=20, end-angle=140}
  \\GeoViewport[padding=0.5]{O,Arc1}
  \\GeoDrawArc{Arc1}
  \\GeoDrawPoint{O}
  \\GeoDrawLabel{O}
\\end{geofigure}`,

  GeoDrawSector: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=O, pos={0,0}}
  \\GeoSector{id=Sec1, type=sector, center=O, radius=2, start-angle=15, end-angle=110}
  \\GeoViewport[padding=0.5]{O,Sec1}
  \\GeoDrawSector{Sec1}
  \\GeoDrawPoint{O}
  \\GeoDrawLabel{O}
\\end{geofigure}`,

  GeoDrawPolygon: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3.5,0}}
  \\GeoPoint{id=C, pos={4,2.5}}
  \\GeoPoint{id=D, pos={1,3}}
  \\GeoViewport[padding=0.6]{A,B,C,D}
  \\GeoDrawPolygon{A,B,C,D}
  \\GeoDrawPoint{A,B,C,D}
  \\GeoDrawLabel{A,B,C,D}
\\end{geofigure}`,

  GeoDrawConic: `\\begin{geofigure}[scale=0.75]
  \\GeoPoint{id=O, pos={0,0}}
  \\GeoEllipse{id=E1, center=O, a=3, b=1.8}
  \\GeoViewport[padding=0.5]{E1}
  \\GeoDrawConic[show-foci=true, show-axes=true]{E1}
\\end{geofigure}`,

  GeoDrawLocus: `\\begin{geofigure}[scale=0.8]
  \\GeoPoint{id=A, pos={-2,0}}
  \\GeoPoint{id=B, pos={2,0}}
  \\GeoViewport[padding=0.8]{A,B}
  \\GeoGrid[grid=true]
  \\GeoDrawLocus[var=t, from=0, to=360, steps=48, point=P]{
    \\GeoPoint{id=P, pos={2*cosd(\\t), 1.4*sind(\\t)}}
  }
  \\GeoDrawPoint{A,B}
\\end{geofigure}`,

  // --- Viewport & Grid ---
  GeoViewport: `\\begin{geofigure}[scale=0.85]
  ${TRI_2D}
  \\GeoViewport[padding=0.6, draw=true]{A,B,C}
  \\GeoDrawPolygon{A,B,C}
  \\GeoDrawPoint{A,B,C}
  \\GeoDrawLabel{A,B,C}
\\end{geofigure}`,

  GeoGrid: `\\begin{geofigure}[scale=0.8]
  ${TRI_2D}
  \\GeoViewport[padding=0.6]{A,B,C}
  \\GeoGrid[grid=true, subgrid=true]
  \\GeoDrawPolygon{A,B,C}
  \\GeoDrawPoint{A,B,C}
\\end{geofigure}`,

  // --- 3D Draw ---
  GeoDrawPlane: `\\begin{geofigure}[projection=cavalier, scale=0.8]
  \\GeoPoint{id=A, pos={-2,-1,0}}
  \\GeoPoint{id=B, pos={2,-1,0}}
  \\GeoPoint{id=C, pos={2,2,0}}
  \\GeoPoint{id=D, pos={-2,2,0}}
  \\GeoPlane{id=Pl, through={A,B,C}}
  \\GeoViewport{A,B,C,D}
  \\GeoDrawPlane[through={A,B,C,D}, label=$(\\alpha)$]{Pl}
\\end{geofigure}`,

  GeoDrawSphere: `\\begin{geofigure}[projection=cavalier, scale=0.85]
  \\GeoPoint{id=O, pos={0,0,0}}
  \\GeoSphere{id=Sp, center=O, radius=2}
  \\GeoViewport[padding=0.5]{Sp}
  \\GeoDrawSphere[equator=true, show-center=true, show-radius=true]{Sp}
\\end{geofigure}`,

  GeoDrawSolid: `\\begin{geofigure}[projection=cavalier, scale=0.85]
  \\GeoPoint{id=A, pos={-1.5,-1.5,0}}
  \\GeoPoint{id=B, pos={1.5,-1.5,0}}
  \\GeoPoint{id=C, pos={1.5,1.5,0}}
  \\GeoPoint{id=D, pos={-1.5,1.5,0}}
  \\GeoPoint{id=S, pos={0,0,3}}
  \\GeoViewport{A,B,C,D,S}
  \\GeoDrawSolid{faces={{A,B,C,D},{S,A,B},{S,B,C},{S,C,D},{S,D,A}}, highlight-face={A,B,C,D}}
  \\GeoDrawLabel{A,B,C,D,S}
\\end{geofigure}`,

  GeoDrawLine: `\\begin{geofigure}[scale=0.8]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3,2}}
  \\GeoLine{id=L, through={A,B}}
  \\GeoDrawLine{L}
  \\GeoDrawPoint{A,B}
  \\GeoAutoLabel{A,B}
\\end{geofigure}`,

  GeoMarkRightAngle: `\\begin{geofigure}[scale=0.8]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3,0}}
  \\GeoPoint{id=C, pos={0,2.5}}
  \\GeoDrawPolygon{A,B,C}
  \\GeoMarkRightAngle{B,A,C}
  \\GeoAutoLabel{A,B,C}
\\end{geofigure}`,

  GeoMarkEqualSegments: `\\begin{geofigure}[scale=0.8]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3,0}}
  \\GeoPoint{id=C, pos={1.5,2.6}}
  \\GeoDrawPolygon{A,B,C}
  \\GeoMarkEqualSegments[ticks=2]{A,C,B,C}
  \\GeoAutoLabel{A,B,C}
\\end{geofigure}`,

  GeoMarkAngle: `\\begin{geofigure}[scale=0.8]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3,0}}
  \\GeoPoint{id=C, pos={1,2.2}}
  \\GeoDrawPolygon{A,B,C}
  \\GeoMarkAngle[arcs=1]{B,A,C}
  \\GeoAutoLabel{A,B,C}
\\end{geofigure}`,

  GeoAutoLabel: `\\begin{geofigure}[scale=0.8]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3,0}}
  \\GeoPoint{id=C, pos={1.5,2.4}}
  \\GeoDrawPolygon{A,B,C}
  \\GeoDrawPoint{A,B,C}
  \\GeoAutoLabel{A,B,C}
\\end{geofigure}`,

  // --- Marks ---
  GeoMarkEqual: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={3,0}}
  \\GeoPoint{id=C, pos={1.5,2.6}}
  \\GeoViewport[padding=0.6]{A,B,C}
  \\GeoDrawPolygon{A,B,C}
  \\GeoMarkEqual[mark=tick, ticks=2]{A,C; B,C}
  \\GeoDrawPoint{A,B,C}
  \\GeoDrawLabel{A,B,C}
\\end{geofigure}`,

  GeoMarkParallel: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={4,0}}
  \\GeoPoint{id=C, pos={4.8,2.2}}
  \\GeoPoint{id=D, pos={0.8,2.2}}
  \\GeoViewport[padding=0.6]{A,B,C,D}
  \\GeoDrawPolygon{A,B,C,D}
  \\GeoMarkParallel[arrows=2]{A,B; D,C}
  \\GeoDrawPoint{A,B,C,D}
\\end{geofigure}`,

  GeoMarkLength: `\\begin{geofigure}[scale=0.85]
  \\GeoPoint{id=A, pos={0,0}}
  \\GeoPoint{id=B, pos={4,0}}
  \\GeoPoint{id=C, pos={2,2.5}}
  \\GeoViewport[padding=0.7]{A,B,C}
  \\GeoDrawPolygon{A,B,C}
  \\GeoMarkLength[style=dimension, label=auto]{A,B}
  \\GeoDrawPoint{A,B,C}
  \\GeoDrawLabel{A,B,C}
\\end{geofigure}`,
};
