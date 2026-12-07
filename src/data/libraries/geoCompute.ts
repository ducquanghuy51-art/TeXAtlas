import type { LatexLibrary } from '../../types/latex';

export const geoComputeLibrary: LatexLibrary = {
  "id": "geo-compute",
  "name": "GeoCompute · Hình học phẳng & Không gian",
  "packageTag": "fastgeo.sty",
  "description": "Dựng hình phẳng và hình học không gian 3D, giải giao điểm, tâm đặc biệt tam giác, kiểm chứng hình học và xuất TikZ.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 149 lệnh công khai của GeoCompute (fastgeo.sty).",
      "groups": [
        {
          "id": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geoversion-8",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoVersion",
              "title": "GeoVersion (src/fastgeo.sty)",
              "summary": "Trả về phiên bản package dưới dạng văn bản có thể khai triển.",
              "definition": "\\NewExpandableDocumentCommand \\GeoVersion { } { 2.4.0 }\n\\NewExpandableDocumentCommand \\GeoVersionDate { } { 2026/11/12 }\n\n\\RequirePackage{amsmath}\n\\RequirePackage{array}\n\n% MODULE 1 — LAYER 1: RAW FLOATING-POINT REGISTERS (l3fp Dynamic Variables)\n\n% List of the registered objects, needed by \\GeoScopeEnd / \\GeoClearWorkspace.  A single sequence would be copied\n% in full by every \\seq_gput_right (a quadratic cost: 8000 points took 3 times longer per point than 1000), so the",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoVersion."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoVersion",
                "parameters": []
              },
              "exampleCode": "\\GeoVersion",
              "previewLatex": "\\texttt{\\textbackslash GeoVersion}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoversiondate-9",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoVersionDate",
              "title": "GeoVersionDate (src/fastgeo.sty)",
              "summary": "Trả về ngày phát hành theo dạng yyyy/mm/dd; có thể khai triển.",
              "definition": "\\NewExpandableDocumentCommand \\GeoVersionDate { } { 2026/11/12 }\n\n\\RequirePackage{amsmath}\n\\RequirePackage{array}\n\n% MODULE 1 — LAYER 1: RAW FLOATING-POINT REGISTERS (l3fp Dynamic Variables)\n\n% List of the registered objects, needed by \\GeoScopeEnd / \\GeoClearWorkspace.  A single sequence would be copied\n% in full by every \\seq_gput_right (a quadratic cost: 8000 points took 3 times longer per point than 1000), so the\n% list is kept in chunks of 64 identifiers: \\g_fastgeo_objects_seq is the last (partial) chunk, the full ones are",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoVersionDate."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoVersionDate",
                "parameters": []
              },
              "exampleCode": "\\GeoVersionDate",
              "previewLatex": "\\texttt{\\textbackslash GeoVersionDate}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-georequireversion-15",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoRequireVersion",
              "title": "GeoRequireVersion (src/fastgeo.sty)",
              "summary": "Gói giao diện gọi lệnh này ngay sau \\RequirePackage{fastgeo}: một lỗi khi bản fastgeo đang nạp cũ hơn bản yêu cầu; im lặng nếu bằng hoặc mới hơn.",
              "definition": "\\NewDocumentCommand \\GeoRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__fastgeo_rv_req_seq { . } {#1}\n    \\tl_set:Ne \\l__fastgeo_rv_tmp_tl { \\GeoVersion }\n    \\seq_set_split:NnV \\l__fastgeo_rv_cur_seq { . } \\l__fastgeo_rv_tmp_tl\n    \\int_compare:nNnT { \\__fastgeo_rv_number:N \\l__fastgeo_rv_req_seq } > { \\__fastgeo_rv_number:N \\l__fastgeo_rv_cur_seq }\n      { \\msg_error:nnee { fastgeo } { version-too-old } {#1} { \\GeoVersion } }\n  }\n\n% Public backend type queries (plan-011, phase 1)",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_rv_number:N",
                  "targetId": "geo-compute-int-fastgeo-rv-number-n-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoRequireVersion{2.3}\nfastgeo \\GeoVersion{} is at least 2.3.",
              "previewLatex": "\\texttt{\\textbackslash GeoRequireVersion}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosetup-65",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoSetup",
              "title": "GeoSetup (src/fastgeo.sty)",
              "summary": "Thiết lập chính sách báo lỗi, ghi đè ID, dung sai và chế độ tương thích.",
              "definition": "\\NewDocumentCommand \\GeoSetup { m }\n  {\n    \\keys_set:nn { fastgeo / setup } {#1}\n  }\n% \\GeoSetupPush / \\GeoSetupPop (version 2.4, plan PLAN-FRONTEND-01): save and restore the values that \\GeoSetup sets (on-error, overwrite,\n% legacy-zero, tol, assert-legacy, snap-zero, surd-search, triangle-objects, themes; compat is a mix of these).  \\GeoSetup is global, also inside a\n% TeX group, so a figure that changes a setting changed the next figure too; a figure environment pushes before and pops after.  Pairs nest;\n% a pop with nothing pushed does nothing.  The random seed and the prefix are not saved.\n\\seq_new:N \\g__fastgeo_setup_stack_seq\n\\NewDocumentCommand \\GeoSetupPush { }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSetup."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoSetup{on-error=warning,overwrite=warn,tol=1e-9}\n\\GeoPoint{id=A,pos={1,2}}\n\\GeoPrint{A}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSetup}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosetuppush-66",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoSetupPush",
              "title": "GeoSetupPush (src/fastgeo.sty)",
              "summary": "Lưu các giá trị thiết lập hiện hành của \\GeoSetup vào ngăn xếp (on-error, overwrite, legacy-zero, tol, assert-legacy, snap-zero, surd-search, triangle-objects, compat).",
              "definition": "\\NewDocumentCommand \\GeoSetupPush { }\n  {\n    \\seq_gpush:Ne \\g__fastgeo_setup_stack_seq\n      {\n        { \\exp_not:V \\g__fastgeo_on_error_tl }\n        { \\exp_not:V \\g__fastgeo_overwrite_mode_tl }\n        { \\bool_if:NTF \\g__fastgeo_legacy_zero_bool { true } { false } }\n        { \\fp_to_tl:N \\g__fastgeo_tol_fp }\n        { \\bool_if:NTF \\g__fastgeo_assert_legacy_bool { true } { false } }\n        { \\bool_if:NTF \\g__fastgeo_snap_bool { true } { false } }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoSetupPush",
                "parameters": []
              },
              "exampleCode": "\\GeoSetupPush\n\\GeoSetupPop",
              "previewLatex": "\\texttt{\\textbackslash GeoSetupPush}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosetuppop-67",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoSetupPop",
              "title": "GeoSetupPop (src/fastgeo.sty)",
              "summary": "Khôi phục bộ giá trị thiết lập đã lưu gần nhất bởi \\GeoSetupPush.",
              "definition": "\\NewDocumentCommand \\GeoSetupPop { }\n  {\n    \\seq_gpop:NN \\g__fastgeo_setup_stack_seq \\l_tmpa_tl\n    \\quark_if_no_value:NF \\l_tmpa_tl\n      { \\exp_last_unbraced:NV \\__fastgeo_setup_restore:nnnnnnnnn \\l_tmpa_tl }\n  }\n\n\\NewDocumentCommand \\GeoSetSeed { m }\n  {\n    \\__fastgeo_set_seed:n {#1}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSetupPop."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_setup_restore:nnnnnnnnn",
                  "targetId": "geo-compute-int-fastgeo-setup-restore-nnnnnnnnn-79",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_set_seed:n",
                  "targetId": "geo-compute-int-fastgeo-set-seed-n-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSetupPop",
                "parameters": []
              },
              "exampleCode": "\\GeoSetupPush\n\\GeoSetupPop",
              "previewLatex": "\\texttt{\\textbackslash GeoSetupPop}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosetseed-68",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoSetSeed",
              "title": "GeoSetSeed (src/fastgeo.sty)",
              "summary": "Đặt hạt giống số nguyên cho bộ sinh điểm ngẫu nhiên để tái lập cấu hình.",
              "definition": "\\NewDocumentCommand \\GeoSetSeed { m }\n  {\n    \\__fastgeo_set_seed:n {#1}\n  }\n\n% Forget one object: its flags, its pending Layer-2 builder, its lean-triangle mark and its Layer-2 strings\n\\cs_new_protected:Npn \\__fastgeo_forget_obj:n #1\n  {\n    \\cs_undefine:c { g__fastgeo_seen_ #1 _tl }\n    \\cs_undefine:c { g__fastgeo_seen_ \\tl_to_str:n {#1} _tl }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSetSeed."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_set_seed:n",
                  "targetId": "geo-compute-int-fastgeo-set-seed-n-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_forget_obj:n",
                  "targetId": "geo-compute-int-fastgeo-forget-obj-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSetSeed{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoSetSeed{2026}\n\\GeoPoint{id=R,type=random-in-box,range-x={0,1},range-y={0,1}}\n\\GeoPrint{R}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSetSeed}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoclearworkspace-69",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoClearWorkspace",
              "title": "GeoClearWorkspace (src/fastgeo.sty)",
              "summary": "Quên toàn bộ đối tượng đã đăng ký trong workspace.",
              "definition": "\\NewDocumentCommand \\GeoClearWorkspace { }\n  {\n    \\__fastgeo_clear_workspace:\n  }\n\n\\NewDocumentCommand \\GeoScopeBegin { }\n  {\n    \\seq_gpush:Nx \\g__fastgeo_scope_stack_seq { \\int_use:N \\g__fastgeo_obj_total_int }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoClearWorkspace."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_clear_workspace:",
                  "targetId": "geo-compute-int-fastgeo-clear-workspace-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\GeoClearWorkspace",
              "previewLatex": "\\texttt{\\textbackslash GeoClearWorkspace}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoscopebegin-70",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoScopeBegin",
              "title": "GeoScopeBegin (src/fastgeo.sty)",
              "summary": "Ghi mốc đối tượng hiện tại để các đối tượng tạo sau mốc được quên khi kết thúc scope.",
              "definition": "\\NewDocumentCommand \\GeoScopeBegin { }\n  {\n    \\seq_gpush:Nx \\g__fastgeo_scope_stack_seq { \\int_use:N \\g__fastgeo_obj_total_int }\n  }\n\n\\NewDocumentCommand \\GeoScopeEnd { }\n  {\n    \\seq_gpop:NNT \\g__fastgeo_scope_stack_seq \\l_tmpa_tl\n      { \\exp_args:NV \\__fastgeo_forget_to:n \\l_tmpa_tl }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoScopeBegin."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_forget_to:n",
                  "targetId": "geo-compute-int-fastgeo-forget-to-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={-0.5,2}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoDistance{id=AB,from=A,to=B}\n\\GeoValCheck{A.x}\\GeoValStrict{A.y}\n\\GeoScopeBegin\n\\GeoPoint{id=tmp,pos={7,7}}\n\\GeoScopeEnd\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoRealize{T_Ha}\n\\GeoClearWorkspace\n\\noindent fastgeo \\GeoVersion, \\GeoVersionDate\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoScopeBegin}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoscopeend-71",
              "groupId": "geo-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GeoScopeEnd",
              "title": "GeoScopeEnd (src/fastgeo.sty)",
              "summary": "Đóng scope trong cùng và quên các đối tượng tạo sau mốc tương ứng; không khôi phục giá trị cũ của ID bị ghi đè.",
              "definition": "\\NewDocumentCommand \\GeoScopeEnd { }\n  {\n    \\seq_gpop:NNT \\g__fastgeo_scope_stack_seq \\l_tmpa_tl\n      { \\exp_args:NV \\__fastgeo_forget_to:n \\l_tmpa_tl }\n  }\n\n\\NewDocumentEnvironment { GeoScope } { O{} }\n  {\n    \\group_begin:\n    \\GeoScopeBegin",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoScopeEnd."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_forget_to:n",
                  "targetId": "geo-compute-int-fastgeo-forget-to-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={-0.5,2}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoDistance{id=AB,from=A,to=B}\n\\GeoValCheck{A.x}\\GeoValStrict{A.y}\n\\GeoScopeBegin\n\\GeoPoint{id=tmp,pos={7,7}}\n\\GeoScopeEnd\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoRealize{T_Ha}\n\\GeoClearWorkspace\n\\noindent fastgeo \\GeoVersion, \\GeoVersionDate\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoScopeEnd}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
          "name": "2. Khởi tạo Đối tượng Cơ bản",
          "description": "Nhóm lệnh 2. Khởi tạo Đối tượng Cơ bản thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geocircle-0",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoCircle",
              "title": "GeoCircle (src/fastgeo.sty)",
              "summary": "Tạo đường tròn 2D từ tâm, bán kính, đường kính, các điểm đi qua hoặc một phép dựng đường tròn chuyên biệt.",
              "definition": "\\NewDocumentCommand \\GeoCircle { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoCircle }\n    \\__fastgeo_build_hypersphere:nn { 2 } {#1}\n    \\__fastgeo_ctx_pop:\n  }\n\n\\NewDocumentCommand \\GeoSphere { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSphere }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoCircle."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_build_hypersphere:nn",
                  "targetId": "geo-compute-int-fastgeo-build-hypersphere-nn-1",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoCircle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoCircle{id=K,center=A,radius=2}\n\\GeoPrint{K}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoCircle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosphere-1",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoSphere",
              "title": "GeoSphere (src/fastgeo.sty)",
              "summary": "Tạo mặt cầu 3D; dùng chung họ khóa fastgeo/hypersphere với đường tròn.",
              "definition": "\\NewDocumentCommand \\GeoSphere { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSphere }\n    \\__fastgeo_build_hypersphere:nn { 3 } {#1}\n    \\__fastgeo_ctx_pop:\n  }\n\n% 4.6 \\GeoSolve{ <key-val list> } (Multi-Output Geometric Solvers)\n\\tl_new:N    \\l__fastgeo_sv_planea_tl\n\\tl_new:N    \\l__fastgeo_sv_planeb_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSphere."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_build_hypersphere:nn",
                  "targetId": "geo-compute-int-fastgeo-build-hypersphere-nn-1",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSphere{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0,0}}\n\\GeoSphere{id=S,center=O,radius=3}\n\\GeoPrint{S}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSphere}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoconic-2",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoConic",
              "title": "GeoConic (src/fastgeo.sty)",
              "summary": "Tạo conic dạng ellipse, hyperbola hoặc parabola, từ tham số hình học, phương trình hoặc năm điểm.",
              "definition": "\\NewDocumentCommand \\GeoConic { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoConic }\n    \\tl_clear:N    \\l__fastgeo_cn_id_tl\n    \\tl_set:Nn     \\l__fastgeo_cn_type_tl { ellipse }\n    \\tl_clear:N    \\l__fastgeo_cn_center_tl\n    \\clist_clear:N \\l__fastgeo_cn_center_clist\n    \\tl_clear:N    \\l__fastgeo_cn_a_tl\n    \\tl_clear:N    \\l__fastgeo_cn_b_tl\n    \\tl_clear:N    \\l__fastgeo_cn_p_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoConic."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoConic{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoConic{id=E,type=ellipse,center=A,a=3,b=2}\n\\GeoPrint{E}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoConic}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoellipse-3",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoEllipse",
              "title": "GeoEllipse (src/fastgeo.sty)",
              "summary": "Gọi bộ dựng conic với type=ellipse; có thể đặt tâm và bán trục hoặc hai tiêu điểm và tổng khoảng cách.",
              "definition": "\\NewDocumentCommand \\GeoEllipse { m }\n  {\n    \\GeoConic{ type = ellipse, #1 }\n  }\n\\NewDocumentCommand \\GeoHyperbola { m }\n  {\n    \\GeoConic{ type = hyperbola, #1 }\n  }\n\\NewDocumentCommand \\GeoParabola { m }\n  {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoEllipse."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoEllipse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoEllipse{id=E,center=A,a=3,b=2}\n\\GeoPrint{E}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoEllipse}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geohyperbola-4",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoHyperbola",
              "title": "GeoHyperbola (src/fastgeo.sty)",
              "summary": "Gọi bộ dựng conic với type=hyperbola; có thể dùng tâm và bán trục hoặc tiêu điểm và hiệu khoảng cách.",
              "definition": "\\NewDocumentCommand \\GeoHyperbola { m }\n  {\n    \\GeoConic{ type = hyperbola, #1 }\n  }\n\\NewDocumentCommand \\GeoParabola { m }\n  {\n    \\GeoConic{ type = parabola, #1 }\n  }\n\n% 4.8 \\GeoArc{ <key-val list> } (Circular Arc Primitive)",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoHyperbola."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoHyperbola{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoHyperbola{id=H,center=A,a=3,b=2}\n\\GeoPrint{H}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoHyperbola}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoparabola-5",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoParabola",
              "title": "GeoParabola (src/fastgeo.sty)",
              "summary": "Gọi bộ dựng conic với type=parabola.",
              "definition": "\\NewDocumentCommand \\GeoParabola { m }\n  {\n    \\GeoConic{ type = parabola, #1 }\n  }\n\n% 4.8 \\GeoArc{ <key-val list> } (Circular Arc Primitive)\n\\tl_new:N    \\l__fastgeo_arc_id_tl\n\\tl_new:N    \\l__fastgeo_arc_circle_tl\n\\tl_new:N    \\l__fastgeo_arc_center_tl\n\\tl_new:N    \\l__fastgeo_arc_r_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoParabola."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoParabola{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoParabola{id=Pa,center=A,p=2}\n\\GeoPrint{Pa}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoParabola}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoarc-6",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoArc",
              "title": "GeoArc (src/fastgeo.sty)",
              "summary": "Tạo cung tròn từ đường tròn hoặc tâm–bán kính và hai góc, hay từ các điểm/điều kiện dây cung.",
              "definition": "\\NewDocumentCommand \\GeoArc { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoArc }\n    \\tl_clear:N    \\l__fastgeo_arc_id_tl\n    \\tl_clear:N    \\l__fastgeo_arc_circle_tl\n    \\tl_clear:N    \\l__fastgeo_arc_center_tl\n    \\tl_clear:N    \\l__fastgeo_arc_r_tl\n    \\tl_clear:N    \\l__fastgeo_arc_start_tl\n    \\tl_clear:N    \\l__fastgeo_arc_end_tl\n    \\clist_clear:N \\l__fastgeo_arc_points_clist",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoArc."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoArc{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoArc{id=Arc,center=A,radius=2,start-angle=0,end-angle=90}\n\\GeoPrint{Arc}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoArc}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosector-7",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoSector",
              "title": "GeoSector (src/fastgeo.sty)",
              "summary": "Tạo miền quạt tròn, viên phân hoặc vành khăn theo type=sector, segment, annulus.",
              "definition": "\\NewDocumentCommand \\GeoSector { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSector }\n    \\tl_clear:N    \\l__fastgeo_sec_id_tl\n    \\tl_set:Nn     \\l__fastgeo_sec_type_tl { sector }\n    \\tl_clear:N    \\l__fastgeo_sec_circle_tl\n    \\tl_clear:N    \\l__fastgeo_sec_center_tl\n    \\tl_clear:N    \\l__fastgeo_sec_r_tl\n    \\tl_clear:N    \\l__fastgeo_sec_rin_tl\n    \\tl_clear:N    \\l__fastgeo_sec_start_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSector."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSector{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoSector{id=Sec,center=A,radius=2,start-angle=0,end-angle=90}\n\\GeoPrint{Sec}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSector}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoline-62",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoLine",
              "title": "GeoLine (src/fastgeo.sty)",
              "summary": "Tạo đường thẳng 2D/3D từ các điểm, phương trình, vector, điều kiện vuông góc/song song hoặc phép dựng chuyên biệt.",
              "definition": "\\NewDocumentCommand \\GeoLine { m }\n  {\n    \\__fastgeo_geoline_part_a:\n\n    \\keys_set:nn { fastgeo / line } {#1}\n    \\__fastgeo_geoline_part_b:\n\n    % Mode 6: intersection-of = {P, Q} (Line of intersection of two 3D planes)\n    \\__fastgeo_geoline_part_c:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoLine."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_geoline_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geoline-part-a-69",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geoline_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geoline-part-b-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geoline_part_c:",
                  "targetId": "geo-compute-int-fastgeo-geoline-part-c-71",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoLine{id=L,through={A,B}}\n\\GeoPrint{L}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoplane-63",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoPlane",
              "title": "GeoPlane (src/fastgeo.sty)",
              "summary": "Tạo mặt phẳng 3D theo phương trình, điểm và pháp tuyến, ba điểm hoặc quan hệ với các đối tượng khác.",
              "definition": "\\NewDocumentCommand \\GeoPlane { m }\n  {\n    \\__fastgeo_geoplane_part_a:\n\n    \\keys_set:nn { fastgeo / plane } {#1}\n    \\__fastgeo_geoplane_part_b:\n\n    % Mode 2: point = A, normal = {nx, ny, nz}\n    \\__fastgeo_geoplane_part_c:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPlane."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_geoplane_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geoplane-part-a-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geoplane_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geoplane-part-b-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geoplane_part_c:",
                  "targetId": "geo-compute-int-fastgeo-geoplane-part-c-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPlane{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0,0}}\n\\GeoPlane{id=Pi,point=A,normal={0,0,1}}\n\\GeoPrint{Pi}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPlane}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopoint-72",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoPoint",
              "title": "GeoPoint (src/fastgeo.sty)",
              "summary": "Tạo điểm 2D/3D từ tọa độ, phép dựng, phép biến hình hoặc bộ sinh ngẫu nhiên.",
              "definition": "\\NewDocumentCommand \\GeoPoint { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoPoint }\n    \\__fastgeo_pt_reset_keys:\n    \\keys_set:nn { fastgeo / point } {#1}\n    \\__fastgeo_ctx_id:N \\l__fastgeo_pt_id_tl\n    \\__fastgeo_require_id:N \\l__fastgeo_pt_id_tl\n    \\__fastgeo_require_objs:n\n      {\n        \\l__fastgeo_pt_from_tl,",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPoint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_pt_reset_keys:",
                  "targetId": "geo-compute-int-fastgeo-pt-reset-keys-85",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_id:N",
                  "targetId": "geo-compute-int-fastgeo-ctx-id-n-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_require_id:N",
                  "targetId": "geo-compute-int-fastgeo-require-id-n-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_require_objs:n",
                  "targetId": "geo-compute-int-fastgeo-require-objs-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoSetup{on-error=warning,overwrite=warn,tol=1e-9}\n\\GeoPoint{id=A,pos={1,2}}\n\\GeoPrint{A}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geovector-73",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoVector",
              "title": "GeoVector (src/fastgeo.sty)",
              "summary": "Tạo vector bằng cách gọi bộ dựng điểm với type=vector.",
              "definition": "\\NewDocumentCommand \\GeoVector { m }\n  {\n    \\GeoPoint { type = vector, #1 }\n  }\n\n% 4.2 \\GeoTriangle{ <key-val list> }\n% Lean triangles (phase 5).  \\GeoTriangle always builds the core (sides, area, R, r, the vertices and the classical\n% centres: level 1).  The rest of its ~110 internal objects (<id>_<name>) is built only when asked for:\n%   level 2 advanced centres (Fermat, Feuerbach, Brocard, Soddy, Apollonius, ...), level 4 circles, level 5 excenters,\n%   extouch points, Brocard points, feet of the Zc/Yb family ... and everything else.",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoVector."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoVector{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=C, pos={3,4}}\n\\GeoVector{id=V, from=A, to=C, unit=true}\n\\GeoPrint{V}",
              "previewLatex": "\\texttt{\\textbackslash GeoVector}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geotriangle-124",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoTriangle",
              "title": "GeoTriangle (src/fastgeo.sty)",
              "summary": "Tạo tam giác từ ba điểm, tính các đại lượng và tạo các đối tượng con theo mức chi tiết.",
              "definition": "\\NewDocumentCommand \\GeoTriangle { m }\n  {\n    \\__fastgeo_geotriangle_part_a:\n\n    \\keys_set:nn { fastgeo / triangle } {#1}\n    \\__fastgeo_geotriangle_part_b:\n\n    \\__fastgeo_geotriangle_part_c:\n    \\__fastgeo_geotriangle_part_d:\n    \\__fastgeo_geotriangle_part_e:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTriangle."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_geotriangle_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geotriangle-part-a-107",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geotriangle_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geotriangle-part-b-108",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geotriangle_part_c:",
                  "targetId": "geo-compute-int-fastgeo-geotriangle-part-c-109",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geotriangle_part_d:",
                  "targetId": "geo-compute-int-fastgeo-geotriangle-part-d-110",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geotriangle_part_e:",
                  "targetId": "geo-compute-int-fastgeo-geotriangle-part-e-111",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoTriangle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={-0.5,2}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoDistance{id=AB,from=A,to=B}\n\\GeoValCheck{A.x}\\GeoValStrict{A.y}\n\\GeoScopeBegin\n\\GeoPoint{id=tmp,pos={7,7}}\n\\GeoScopeEnd\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoRealize{T_Ha}\n\\GeoClearWorkspace\n\\noindent fastgeo \\GeoVersion, \\GeoVersionDate\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoTriangle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-georealize-125",
              "groupId": "geo-compute-grp-2-khoi-tao-doi-tuong-co-ban",
              "name": "\\GeoRealize",
              "title": "GeoRealize (src/fastgeo.sty)",
              "summary": "Dựng ngay các đối tượng con chưa có của tam giác lean.",
              "definition": "\\NewDocumentCommand \\GeoRealize { m }\n  {\n    \\clist_map_inline:nn {#1}\n      {\n        \\tl_set:Ne \\l__fastgeo_tri_pre_tl { \\tl_trim_spaces:n {##1} }\n        \\use:e { \\__fastgeo_tri_realize:nn { \\l__fastgeo_tri_pre_tl } { 5 } }\n        \\use:e { \\__fastgeo_tri_realize_name:n { \\l__fastgeo_tri_pre_tl } }\n      }\n  }\n\\cs_generate_variant:Nn \\__fastgeo_tri_realize:nn { ee }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoRealize."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_tri_realize:nn",
                  "targetId": "geo-compute-int-fastgeo-tri-realize-nn-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_tri_realize_name:n",
                  "targetId": "geo-compute-int-fastgeo-tri-realize-name-n-113",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoRealize{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={-0.5,2}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoDistance{id=AB,from=A,to=B}\n\\GeoValCheck{A.x}\\GeoValStrict{A.y}\n\\GeoScopeBegin\n\\GeoPoint{id=tmp,pos={7,7}}\n\\GeoScopeEnd\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoRealize{T_Ha}\n\\GeoClearWorkspace\n\\noindent fastgeo \\GeoVersion, \\GeoVersionDate\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoRealize}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
          "name": "3. Dựng hình Cơ bản & Tam giác THPT",
          "description": "Nhóm lệnh 3. Dựng hình Cơ bản & Tam giác THPT thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geomidpoint-35",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoMidpoint",
              "title": "GeoMidpoint (src/fastgeo.sty)",
              "summary": "Dựng trung điểm của hai điểm bằng dạng vị trí hoặc dạng key–value.",
              "definition": "        \\NewDocumentCommand \\GeoMidpoint { O{} m }\n          { \\GeoPoint{ type = midpoint, ##1, ##2 } }\n      }\n    \\cs_if_exist:NF \\GeoPointReflect\n      {\n        \\NewDocumentCommand \\GeoPointReflect { O{} m }\n          { \\__fastgeo_kv_point_reflect:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoPerpendicularLineFromPoints\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMidpoint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_point_reflect:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-point-reflect-nn-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoMidpoint",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoMidpoint{id=M, points={A,C}}\n\\GeoPrint{M}",
              "previewLatex": "\\texttt{\\textbackslash GeoMidpoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopointreflect-36",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoPointReflect",
              "title": "GeoPointReflect (src/fastgeo.sty)",
              "summary": "Dạng vị trí của phép phản xạ: Q là ảnh của P qua đối tượng across, có thể là điểm, đường hoặc mặt phẳng.",
              "definition": "        \\NewDocumentCommand \\GeoPointReflect { O{} m }\n          { \\__fastgeo_kv_point_reflect:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoPerpendicularLineFromPoints\n      {\n        \\NewDocumentCommand \\GeoPerpendicularLineFromPoints { O{} m }\n          { \\__fastgeo_kv_perp_line:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoCircumcenterFromPoints\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPointReflect."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_point_reflect:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-point-reflect-nn-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_kv_perp_line:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-perp-line-nn-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPointReflect",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoCircle{id=K,center=A,radius=2}\n\\GeoLine{id=L,through={B,C}}\n\\GeoPointReflect{id=Q, point=P, across=L}\n\\GeoPrint{Q}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPointReflect}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoperpendicularlinefrompoints-37",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoPerpendicularLineFromPoints",
              "title": "GeoPerpendicularLineFromPoints (src/fastgeo.sty)",
              "summary": "Dựng đường thẳng phẳng qua P và vuông góc với đường AB.",
              "definition": "        \\NewDocumentCommand \\GeoPerpendicularLineFromPoints { O{} m }\n          { \\__fastgeo_kv_perp_line:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoCircumcenterFromPoints\n      {\n        \\NewDocumentCommand \\GeoCircumcenterFromPoints { O{} m }\n          { \\__fastgeo_kv_circumcenter:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoOrthocenter\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPerpendicularLineFromPoints."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_perp_line:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-perp-line-nn-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_kv_circumcenter:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-circumcenter-nn-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPerpendicularLineFromPoints",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,0}}\n\\GeoPoint{id=P, pos={2,3}}\n\\GeoPerpendicularLineFromPoints{id=Lp, through=P, perpendicular-to={A,B}}\n\\GeoPrint{Lp}",
              "previewLatex": "\\texttt{\\textbackslash GeoPerpendicularLineFromPoints}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geocircumcenterfrompoints-38",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoCircumcenterFromPoints",
              "title": "GeoCircumcenterFromPoints (src/fastgeo.sty)",
              "summary": "Dựng tâm ngoại tiếp từ ba điểm, tùy chọn lưu bán kính vào một scalar.",
              "definition": "        \\NewDocumentCommand \\GeoCircumcenterFromPoints { O{} m }\n          { \\__fastgeo_kv_circumcenter:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoOrthocenter\n      {\n        \\NewDocumentCommand \\GeoOrthocenter { O{} m }\n          { \\__fastgeo_kv_orthocenter:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoAngleBisector\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoCircumcenterFromPoints."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_circumcenter:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-circumcenter-nn-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_kv_orthocenter:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-orthocenter-nn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoCircumcenterFromPoints",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoCircumcenterFromPoints{id=O, of={A,B,C}, radius=R}\n\\GeoPrint{O}",
              "previewLatex": "\\texttt{\\textbackslash GeoCircumcenterFromPoints}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoorthocenter-39",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoOrthocenter",
              "title": "GeoOrthocenter (src/fastgeo.sty)",
              "summary": "Dựng trực tâm của tam giác có ba đỉnh cho trước.",
              "definition": "        \\NewDocumentCommand \\GeoOrthocenter { O{} m }\n          { \\__fastgeo_kv_orthocenter:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoAngleBisector\n      {\n        \\NewDocumentCommand \\GeoAngleBisector { O{} m }\n          { \\__fastgeo_kv_bisector:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoAngleBisectorEx\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoOrthocenter."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_orthocenter:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-orthocenter-nn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_kv_bisector:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-bisector-nn-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoOrthocenter",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoOrthocenter{id=H, of={A,B,C}}\n\\GeoPrint{H}",
              "previewLatex": "\\texttt{\\textbackslash GeoOrthocenter}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoanglebisector-40",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoAngleBisector",
              "title": "GeoAngleBisector (src/fastgeo.sty)",
              "summary": "Dựng đường phân giác trong tại điểm đầu tiên A của góc $BAC$.",
              "definition": "        \\NewDocumentCommand \\GeoAngleBisector { O{} m }\n          { \\__fastgeo_kv_bisector:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoAngleBisectorEx\n      {\n        \\NewDocumentCommand \\GeoAngleBisectorEx { O{} m }\n          { \\__fastgeo_kv_bisector_ex:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoIncenterAndContacts\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAngleBisector."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_bisector:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-bisector-nn-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_kv_bisector_ex:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-bisector-ex-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAngleBisector",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoAngleBisector{id=Bi, vertex=A, between={B,C}, foot=Fb}\n\\GeoPrint{Bi}",
              "previewLatex": "\\texttt{\\textbackslash GeoAngleBisector}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoanglebisectorex-41",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoAngleBisectorEx",
              "title": "GeoAngleBisectorEx (src/fastgeo.sty)",
              "summary": "Dựng đường phân giác ngoài tại A.",
              "definition": "        \\NewDocumentCommand \\GeoAngleBisectorEx { O{} m }\n          { \\__fastgeo_kv_bisector_ex:nn {##1} {##2} }\n      }\n    \\cs_if_exist:NF \\GeoIncenterAndContacts\n      {\n        \\NewDocumentCommand \\GeoIncenterAndContacts { O{} m }\n          { \\__fastgeo_kv_incenter_contacts:nn {##1} {##2} }\n      }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAngleBisectorEx."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_bisector_ex:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-bisector-ex-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_kv_incenter_contacts:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-incenter-contacts-nn-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAngleBisectorEx",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoAngleBisectorEx{id=Be, vertex=A, between={B,C}, foot=Fe}\n\\GeoPrint{Be}",
              "previewLatex": "\\texttt{\\textbackslash GeoAngleBisectorEx}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoincenterandcontacts-42",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoIncenterAndContacts",
              "title": "GeoIncenterAndContacts (src/fastgeo.sty)",
              "summary": "Dựng tâm nội tiếp và ba tiếp điểm trên các cạnh BC, CA, AB theo thứ tự.",
              "definition": "        \\NewDocumentCommand \\GeoIncenterAndContacts { O{} m }\n          { \\__fastgeo_kv_incenter_contacts:nn {##1} {##2} }\n      }\n  }\n\n\\hook_gput_code:nnn { begindocument } { fastgeo / core_construction }\n  {\n    \\__fastgeo_register_core_construction_macros:\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIncenterAndContacts."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_kv_incenter_contacts:nn",
                  "targetId": "geo-compute-int-fastgeo-kv-incenter-contacts-nn-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_register_core_construction_macros:",
                  "targetId": "geo-compute-int-fastgeo-register-core-construction-macros-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIncenterAndContacts",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoIncenterAndContacts{id=I, contacts={Ta,Tb,Tc}, radius=rIn, of={A,B,C}}\n\\GeoPrint{I}",
              "previewLatex": "\\texttt{\\textbackslash GeoIncenterAndContacts}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geodividesegment-115",
              "groupId": "geo-compute-grp-3-dung-hinh-co-ban-tam-giac-thpt",
              "name": "\\GeoDivideSegment",
              "title": "GeoDivideSegment (src/fastgeo.sty)",
              "summary": "Dựng điểm P=(A-rB)/(1-r) theo tỉ số đại số r.",
              "definition": "\\NewDocumentCommand \\GeoDivideSegment { m }\n  {\n    \\GeoPoint{ type = divide-segment, #1 }\n  }\n\n% \\GeoTranslation, \\GeoPointReflection, \\GeoHomothety are defined in fastgeo-transform.code.tex\n\n% -----------------------------------------------------------------------------\n% Metrics & Radical System Solvers (Shoelace, Circle Power, Radical Center)\n% -----------------------------------------------------------------------------",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDivideSegment."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoDivideSegment{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={2,1}}\\GeoPoint{id=Q,pos={6,2}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=D,pos={5,4}}\n\\GeoCircle{id=K,center=O,radius=2}\\GeoLine{id=M,through={C,D}}\n\\GeoPolarLine{id=Pl,circle=K,point=P}\n\\GeoPolePoint{id=Po,circle=K,line=M}\n\\GeoPower{point=P,circle=K,out=pw}\n\\GeoTangentLength{point=Q,circle=K,out=tl}\n\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=X,pos={3,0}}\n\\GeoHarmonicConjugate{id=H1,of={A,B},point=X}\n\\GeoHarmonicPoint{id=H2,of={A,B},point=X}\n\\GeoDivideSegment{id=S1,of={A,B},ratio=-3}\n\\GeoDivideSegment{id=S2,of={A,B},ratio=3}\n\\noindent \\GeoPrint{Pl}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoDivideSegment}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
          "name": "4. Hình học Tam giác & Olympiad",
          "description": "Nhóm lệnh 4. Hình học Tam giác & Olympiad thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geopointbarycentric-84",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoPointBarycentric",
              "title": "GeoPointBarycentric (src/fastgeo.sty)",
              "summary": "Dựng điểm theo ba trọng số barycentric đối với ba đỉnh tam giác.",
              "definition": "\\NewDocumentCommand \\GeoPointBarycentric { m }\n  {\n    \\GeoPoint{ type = barycentric, #1 }\n  }\n\n\\NewDocumentCommand \\GeoPointTrilinear { m }\n  {\n    \\GeoPoint{ type = trilinear, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPointBarycentric."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoPointBarycentric{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoGergonnePoint{id=Ge,in=T}\n\\GeoNagelPoint{id=Na,in=T}\n\\GeoSchifflerPoint{id=Sc,in=T}\n\\GeoPointBarycentric{id=Pb,in={A,B,C},barycentric={1,2,3}}\n\\GeoPointTrilinear{id=Pt,in={A,B,C},trilinear={1,2,3}}\n\\GeoToBarycentric{point=Pb,triangle={A,B,C},out={u,v,w}}\n\\noindent \\GeoPrint{Ge}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPointBarycentric}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopointtrilinear-85",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoPointTrilinear",
              "title": "GeoPointTrilinear (src/fastgeo.sty)",
              "summary": "Dựng điểm theo tọa độ tam tuyến x:y:z, tương đương trọng số barycentric ax:by:cz.",
              "definition": "\\NewDocumentCommand \\GeoPointTrilinear { m }\n  {\n    \\GeoPoint{ type = trilinear, #1 }\n  }\n\n\\NewDocumentCommand \\GeoToBarycentric { m }\n  {\n    \\GeoSolve{ type = barycentric-coords, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPointTrilinear."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoPointTrilinear{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoGergonnePoint{id=Ge,in=T}\n\\GeoNagelPoint{id=Na,in=T}\n\\GeoSchifflerPoint{id=Sc,in=T}\n\\GeoPointBarycentric{id=Pb,in={A,B,C},barycentric={1,2,3}}\n\\GeoPointTrilinear{id=Pt,in={A,B,C},trilinear={1,2,3}}\n\\GeoToBarycentric{point=Pb,triangle={A,B,C},out={u,v,w}}\n\\noindent \\GeoPrint{Ge}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPointTrilinear}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geotobarycentric-86",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoToBarycentric",
              "title": "GeoToBarycentric (src/fastgeo.sty)",
              "summary": "Chuyển một điểm sang ba tọa độ trọng tâm chuẩn hóa có tổng bằng 1 và lưu vào ba scalar.",
              "definition": "\\NewDocumentCommand \\GeoToBarycentric { m }\n  {\n    \\GeoSolve{ type = barycentric-coords, #1 }\n  }\n\n\n\n% Apollonius Tangency & Pole-Polar Solvers (Expl3)\n\\cs_new_protected:Npn \\__fastgeo_solve_polar_line:\n  {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoToBarycentric."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_solve_polar_line:",
                  "targetId": "geo-compute-int-fastgeo-solve-polar-line-92",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoToBarycentric{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoGergonnePoint{id=Ge,in=T}\n\\GeoNagelPoint{id=Na,in=T}\n\\GeoSchifflerPoint{id=Sc,in=T}\n\\GeoPointBarycentric{id=Pb,in={A,B,C},barycentric={1,2,3}}\n\\GeoPointTrilinear{id=Pt,in={A,B,C},trilinear={1,2,3}}\n\\GeoToBarycentric{point=Pb,triangle={A,B,C},out={u,v,w}}\n\\noindent \\GeoPrint{Ge}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoToBarycentric}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geolemoineaxis-88",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoLemoineAxis",
              "title": "GeoLemoineAxis (src/fastgeo.sty)",
              "summary": "Dựng trục Lemoine bằng các giao điểm của tiếp tuyến tại đỉnh với đường cạnh đối diện.",
              "definition": "\\NewDocumentCommand \\GeoLemoineAxis { m }\n  {\n    \\GeoLine{ type = lemoine-axis, #1 }\n  }\n\n\\NewDocumentCommand \\GeoNewtonLine { m }\n  {\n    \\GeoLine{ type = newton, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoLemoineAxis."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoLemoineAxis{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoLemoineAxis{id=Lm,in=T}\n\\GeoDrozFarnyLine{id=Df,in=T,angle=30}\n\\GeoPoint{id=D,pos={1,1}}\\GeoPoint{id=E,pos={5,1}}\\GeoPoint{id=F,pos={1,4}}\n\\GeoTriangle{id=U,points={D,E,F}}\n\\GeoPoint{id=P,pos={5,4}}\n\\GeoSimsonLine{id=Sm,point=P,in=U}\n\\GeoSteinerLine{id=St,point=P,in=U}\n\\noindent \\GeoPrint{Lm}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoLemoineAxis}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geonewtonline-89",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoNewtonLine",
              "title": "GeoNewtonLine (src/fastgeo.sty)",
              "summary": "Dựng đường Newton–Gauss của tứ giác toàn phần qua trung điểm các đường chéo.",
              "definition": "\\NewDocumentCommand \\GeoNewtonLine { m }\n  {\n    \\GeoLine{ type = newton, #1 }\n  }\n\n\\NewDocumentCommand \\GeoDrozFarnyLine { m }\n  {\n    \\GeoLine{ type = droz-farny, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoNewtonLine."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoNewtonLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={6,1}}\n\\GeoPoint{id=C, pos={7,5}}\n\\GeoPoint{id=D, pos={2,4}}\n\\GeoNewtonLine{id=N, through={A,B,C,D}}\n\\GeoPrint{N}",
              "previewLatex": "\\texttt{\\textbackslash GeoNewtonLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geodrozfarnyline-90",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoDrozFarnyLine",
              "title": "GeoDrozFarnyLine (src/fastgeo.sty)",
              "summary": "Dựng đường Droz–Farny từ hai đường vuông góc qua trực tâm. Hướng đường đầu được chọn bằng angle hoặc line.",
              "definition": "\\NewDocumentCommand \\GeoDrozFarnyLine { m }\n  {\n    \\GeoLine{ type = droz-farny, #1 }\n  }\n\n\\NewDocumentCommand \\GeoOrthopole { m }\n  {\n    \\GeoPoint{ type = orthopole, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrozFarnyLine."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoDrozFarnyLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoLemoineAxis{id=Lm,in=T}\n\\GeoDrozFarnyLine{id=Df,in=T,angle=30}\n\\GeoPoint{id=D,pos={1,1}}\\GeoPoint{id=E,pos={5,1}}\\GeoPoint{id=F,pos={1,4}}\n\\GeoTriangle{id=U,points={D,E,F}}\n\\GeoPoint{id=P,pos={5,4}}\n\\GeoSimsonLine{id=Sm,point=P,in=U}\n\\GeoSteinerLine{id=St,point=P,in=U}\n\\noindent \\GeoPrint{Lm}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrozFarnyLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoorthopole-91",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoOrthopole",
              "title": "GeoOrthopole (src/fastgeo.sty)",
              "summary": "Dựng cực trực giao của một đường thẳng đối với tam giác bằng các hình chiếu của ba đỉnh và các đường vuông góc tương ứng.",
              "definition": "\\NewDocumentCommand \\GeoOrthopole { m }\n  {\n    \\GeoPoint{ type = orthopole, #1 }\n  }\n\n\\NewDocumentCommand \\GeoMiquelPoint { m }\n  {\n    \\GeoPoint{ type = miquel, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoOrthopole."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoOrthopole{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=P,pos={2,1.5}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoTerquemCircle{id=Kt,in=T,point=P}\n\\GeoTerquemPoint{id=Qt,in=T,point=P}\n\\GeoTerquemPoints{id=Qs,in=T,point=P}\n\\GeoHaggeCircle{id=Kh,in=T,point=P}\n\\GeoExMixtilinearCircle{id=Ke,in=T}\n\\GeoLine{id=L,through={A,P}}\n\\GeoOrthopole{id=Op,in=T,line=L}\n\\noindent \\GeoPrint{Op}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoOrthopole}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geomiquelpoint-92",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoMiquelPoint",
              "title": "GeoMiquelPoint (src/fastgeo.sty)",
              "summary": "Dựng điểm Miquel của bốn đường thẳng ở vị trí tổng quát, là điểm chung của các đường tròn ngoại tiếp tam giác tạo bởi chúng.",
              "definition": "\\NewDocumentCommand \\GeoMiquelPoint { m }\n  {\n    \\GeoPoint{ type = miquel, #1 }\n  }\n\n\\NewDocumentCommand \\GeoSchifflerPoint { m }\n  {\n    \\GeoPoint{ type = schiffler, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMiquelPoint."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoMiquelPoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=p1,pos={0,0}}\\GeoPoint{id=q1,pos={4,1}}\\GeoPoint{id=p2,pos={0,3}}\\GeoPoint{id=q2,pos={5,0}}\n\\GeoPoint{id=p3,pos={1,-2}}\\GeoPoint{id=q3,pos={2,5}}\\GeoPoint{id=p4,pos={-3,1}}\\GeoPoint{id=q4,pos={3,4}}\n\\GeoLine{id=L1,through={p1,q1}}\\GeoLine{id=L2,through={p2,q2}}\\GeoLine{id=L3,through={p3,q3}}\\GeoLine{id=L4,through={p4,q4}}\n\\GeoMiquelPoint{id=Mq,of={L1,L2,L3,L4}}\n\\noindent \\GeoPrint{Mq}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoMiquelPoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoschifflerpoint-93",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoSchifflerPoint",
              "title": "GeoSchifflerPoint (src/fastgeo.sty)",
              "summary": "Dựng điểm Schiffler của tam giác, nơi đồng quy các đường Euler của ABC, IBC, ICA, IAB với I là tâm nội tiếp.",
              "definition": "\\NewDocumentCommand \\GeoSchifflerPoint { m }\n  {\n    \\GeoPoint{ type = schiffler, #1 }\n  }\n\n\\cs_new_protected:Npn \\__fastgeo_solve_mixtilinear_circle:\n  {\n    \\tl_if_empty:NT \\l__fastgeo_sv_vertex_tl\n      { \\tl_set:Nn \\l__fastgeo_sv_vertex_tl {A} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSchifflerPoint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_solve_mixtilinear_circle:",
                  "targetId": "geo-compute-int-fastgeo-solve-mixtilinear-circle-97",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSchifflerPoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoGergonnePoint{id=Ge,in=T}\n\\GeoNagelPoint{id=Na,in=T}\n\\GeoSchifflerPoint{id=Sc,in=T}\n\\GeoPointBarycentric{id=Pb,in={A,B,C},barycentric={1,2,3}}\n\\GeoPointTrilinear{id=Pt,in={A,B,C},trilinear={1,2,3}}\n\\GeoToBarycentric{point=Pb,triangle={A,B,C},out={u,v,w}}\n\\noindent \\GeoPrint{Ge}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSchifflerPoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoexmixtilinearcircle-94",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoExMixtilinearCircle",
              "title": "GeoExMixtilinearCircle (src/fastgeo.sty)",
              "summary": "Dựng đường tròn mixtilinear bàng tiếp tại đỉnh chọn của tam giác, tiếp xúc với hai đường cạnh và tiếp xúc ngoài đường tròn ngoại tiếp.",
              "definition": "\\NewDocumentCommand \\GeoExMixtilinearCircle { m }\n  {\n    \\GeoCircle{ type = ex-mixtilinear, #1 }\n  }\n\n\\NewDocumentCommand \\GeoHaggeCircle { m }\n  {\n    \\GeoCircle{ type = hagge, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoExMixtilinearCircle."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoExMixtilinearCircle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=P,pos={2,1.5}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoTerquemCircle{id=Kt,in=T,point=P}\n\\GeoTerquemPoint{id=Qt,in=T,point=P}\n\\GeoTerquemPoints{id=Qs,in=T,point=P}\n\\GeoHaggeCircle{id=Kh,in=T,point=P}\n\\GeoExMixtilinearCircle{id=Ke,in=T}\n\\GeoLine{id=L,through={A,P}}\n\\GeoOrthopole{id=Op,in=T,line=L}\n\\noindent \\GeoPrint{Op}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoExMixtilinearCircle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geohaggecircle-95",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoHaggeCircle",
              "title": "GeoHaggeCircle (src/fastgeo.sty)",
              "summary": "Dựng đường tròn Hagge của điểm P đối với tam giác.",
              "definition": "\\NewDocumentCommand \\GeoHaggeCircle { m }\n  {\n    \\GeoCircle{ type = hagge, #1 }\n  }\n\n\\NewDocumentCommand \\GeoTerquemCircle { m }\n  {\n    \\GeoCircle{ type = terquem, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoHaggeCircle."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoHaggeCircle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=P,pos={2,1.5}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoTerquemCircle{id=Kt,in=T,point=P}\n\\GeoTerquemPoint{id=Qt,in=T,point=P}\n\\GeoTerquemPoints{id=Qs,in=T,point=P}\n\\GeoHaggeCircle{id=Kh,in=T,point=P}\n\\GeoExMixtilinearCircle{id=Ke,in=T}\n\\GeoLine{id=L,through={A,P}}\n\\GeoOrthopole{id=Op,in=T,line=L}\n\\noindent \\GeoPrint{Op}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoHaggeCircle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoterquemcircle-96",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoTerquemCircle",
              "title": "GeoTerquemCircle (src/fastgeo.sty)",
              "summary": "Dựng đường tròn đi qua ba chân cevian của điểm P đối với tam giác.",
              "definition": "\\NewDocumentCommand \\GeoTerquemCircle { m }\n  {\n    \\GeoCircle{ type = terquem, #1 }\n  }\n\n\\NewDocumentCommand \\GeoTerquemPoint { m }\n  {\n    \\GeoPoint{ type = terquem, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTerquemCircle."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoTerquemCircle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=P,pos={2,1.5}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoTerquemCircle{id=Kt,in=T,point=P}\n\\GeoTerquemPoint{id=Qt,in=T,point=P}\n\\GeoTerquemPoints{id=Qs,in=T,point=P}\n\\GeoHaggeCircle{id=Kh,in=T,point=P}\n\\GeoExMixtilinearCircle{id=Ke,in=T}\n\\GeoLine{id=L,through={A,P}}\n\\GeoOrthopole{id=Op,in=T,line=L}\n\\noindent \\GeoPrint{Op}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoTerquemCircle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoterquempoint-97",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoTerquemPoint",
              "title": "GeoTerquemPoint (src/fastgeo.sty)",
              "summary": "Dựng điểm Terquem từ các giao điểm thứ hai của đường tròn cevian với ba đường cạnh.",
              "definition": "\\NewDocumentCommand \\GeoTerquemPoint { m }\n  {\n    \\GeoPoint{ type = terquem, #1 }\n  }\n\n\\NewDocumentCommand \\GeoTerquemPoints { m }\n  {\n    \\GeoPoint{ type = terquem, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTerquemPoint."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoTerquemPoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=P,pos={2,1.5}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoTerquemCircle{id=Kt,in=T,point=P}\n\\GeoTerquemPoint{id=Qt,in=T,point=P}\n\\GeoTerquemPoints{id=Qs,in=T,point=P}\n\\GeoHaggeCircle{id=Kh,in=T,point=P}\n\\GeoExMixtilinearCircle{id=Ke,in=T}\n\\GeoLine{id=L,through={A,P}}\n\\GeoOrthopole{id=Op,in=T,line=L}\n\\noindent \\GeoPrint{Op}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoTerquemPoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoterquempoints-98",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoTerquemPoints",
              "title": "GeoTerquemPoints (src/fastgeo.sty)",
              "summary": "Tên đồng nghĩa của GeoTerquemPoint; lệnh tạo một điểm, không phải một cặp điểm.",
              "definition": "\\NewDocumentCommand \\GeoTerquemPoints { m }\n  {\n    \\GeoPoint{ type = terquem, #1 }\n  }\n\n\\NewDocumentCommand \\GeoGergonnePoint { m }\n  {\n    \\GeoPoint{ type = gergonne, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTerquemPoints."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoTerquemPoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=P,pos={2,1.5}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoTerquemCircle{id=Kt,in=T,point=P}\n\\GeoTerquemPoint{id=Qt,in=T,point=P}\n\\GeoTerquemPoints{id=Qs,in=T,point=P}\n\\GeoHaggeCircle{id=Kh,in=T,point=P}\n\\GeoExMixtilinearCircle{id=Ke,in=T}\n\\GeoLine{id=L,through={A,P}}\n\\GeoOrthopole{id=Op,in=T,line=L}\n\\noindent \\GeoPrint{Op}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoTerquemPoints}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geogergonnepoint-99",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoGergonnePoint",
              "title": "GeoGergonnePoint (src/fastgeo.sty)",
              "summary": "Dựng điểm Gergonne của tam giác: giao ba đường nối đỉnh với tiếp điểm nội tiếp trên cạnh đối diện.",
              "definition": "\\NewDocumentCommand \\GeoGergonnePoint { m }\n  {\n    \\GeoPoint{ type = gergonne, #1 }\n  }\n\n\\NewDocumentCommand \\GeoNagelPoint { m }\n  {\n    \\GeoPoint{ type = nagel, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoGergonnePoint."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoGergonnePoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoGergonnePoint{id=Ge,in=T}\n\\GeoNagelPoint{id=Na,in=T}\n\\GeoSchifflerPoint{id=Sc,in=T}\n\\GeoPointBarycentric{id=Pb,in={A,B,C},barycentric={1,2,3}}\n\\GeoPointTrilinear{id=Pt,in={A,B,C},trilinear={1,2,3}}\n\\GeoToBarycentric{point=Pb,triangle={A,B,C},out={u,v,w}}\n\\noindent \\GeoPrint{Ge}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoGergonnePoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geonagelpoint-100",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoNagelPoint",
              "title": "GeoNagelPoint (src/fastgeo.sty)",
              "summary": "Dựng điểm Nagel của tam giác, có tọa độ trọng tâm (s-a:s-b:s-c).",
              "definition": "\\NewDocumentCommand \\GeoNagelPoint { m }\n  {\n    \\GeoPoint{ type = nagel, #1 }\n  }\n\n\\NewDocumentCommand \\GeoSimsonLine { m }\n  {\n    \\GeoLine{ type = simson, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoNagelPoint."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoNagelPoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoGergonnePoint{id=Ge,in=T}\n\\GeoNagelPoint{id=Na,in=T}\n\\GeoSchifflerPoint{id=Sc,in=T}\n\\GeoPointBarycentric{id=Pb,in={A,B,C},barycentric={1,2,3}}\n\\GeoPointTrilinear{id=Pt,in={A,B,C},trilinear={1,2,3}}\n\\GeoToBarycentric{point=Pb,triangle={A,B,C},out={u,v,w}}\n\\noindent \\GeoPrint{Ge}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoNagelPoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosimsonline-101",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoSimsonLine",
              "title": "GeoSimsonLine (src/fastgeo.sty)",
              "summary": "Dựng đường qua các chân chiếu của P lên ba đường cạnh tam giác.",
              "definition": "\\NewDocumentCommand \\GeoSimsonLine { m }\n  {\n    \\GeoLine{ type = simson, #1 }\n  }\n\n\\NewDocumentCommand \\GeoSteinerLine { m }\n  {\n    \\GeoLine{ type = steiner, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSimsonLine."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoSimsonLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoLemoineAxis{id=Lm,in=T}\n\\GeoDrozFarnyLine{id=Df,in=T,angle=30}\n\\GeoPoint{id=D,pos={1,1}}\\GeoPoint{id=E,pos={5,1}}\\GeoPoint{id=F,pos={1,4}}\n\\GeoTriangle{id=U,points={D,E,F}}\n\\GeoPoint{id=P,pos={5,4}}\n\\GeoSimsonLine{id=Sm,point=P,in=U}\n\\GeoSteinerLine{id=St,point=P,in=U}\n\\noindent \\GeoPrint{Lm}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSimsonLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosteinerline-102",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoSteinerLine",
              "title": "GeoSteinerLine (src/fastgeo.sty)",
              "summary": "Dựng đường qua các ảnh phản xạ của P trên ba đường cạnh khi P thuộc đường tròn ngoại tiếp.",
              "definition": "\\NewDocumentCommand \\GeoSteinerLine { m }\n  {\n    \\GeoLine{ type = steiner, #1 }\n  }\n\n\\cs_new_protected:Npn \\__fastgeo_solve_harmonic_point:\n  {\n    \\tl_if_empty:NF \\l__fastgeo_pt_point_tl\n      {\n        \\int_compare:nNnT { \\clist_count:N \\l__fastgeo_pt_of_clist } = { 2 }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSteinerLine."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_solve_harmonic_point:",
                  "targetId": "geo-compute-int-fastgeo-solve-harmonic-point-98",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSteinerLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoLemoineAxis{id=Lm,in=T}\n\\GeoDrozFarnyLine{id=Df,in=T,angle=30}\n\\GeoPoint{id=D,pos={1,1}}\\GeoPoint{id=E,pos={5,1}}\\GeoPoint{id=F,pos={1,4}}\n\\GeoTriangle{id=U,points={D,E,F}}\n\\GeoPoint{id=P,pos={5,4}}\n\\GeoSimsonLine{id=Sm,point=P,in=U}\n\\GeoSteinerLine{id=St,point=P,in=U}\n\\noindent \\GeoPrint{Lm}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSteinerLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geodesarguesaxis-105",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoDesarguesAxis",
              "title": "GeoDesarguesAxis (src/fastgeo.sty)",
              "summary": "Dựng trục Desargues của hai tam giác phối cảnh, chứa các giao điểm của những cặp cạnh tương ứng.",
              "definition": "\\NewDocumentCommand \\GeoDesarguesAxis { m }\n  {\n    \\GeoLine{ type = desargues-axis, #1 }\n  }\n\n\\NewDocumentCommand \\GeoPascalLine { m }\n  {\n    \\GeoLine{ type = pascal, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDesarguesAxis."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoDesarguesAxis{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A1, pos={0,3}}\n\\GeoPoint{id=B1, pos={-2,0}}\n\\GeoPoint{id=C1, pos={2,0}}\n\\GeoPoint{id=A2, pos={0.2,1.6}}\n\\GeoPoint{id=B2, pos={-1.1,0.2}}\n\\GeoPoint{id=C2, pos={0.9,-0.2}}\n\\GeoTriangle{id=T1, vertices={A1,B1,C1}}\n\\GeoTriangle{id=T2, vertices={A2,B2,C2}}\n\\GeoDesarguesAxis{id=DA, through={T1,T2}}\n\\GeoPrint{DA}",
              "previewLatex": "\\texttt{\\textbackslash GeoDesarguesAxis}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopascalline-106",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoPascalLine",
              "title": "GeoPascalLine (src/fastgeo.sty)",
              "summary": "Dựng đường Pascal của sáu điểm trên conic theo thứ tự lục giác.",
              "definition": "\\NewDocumentCommand \\GeoPascalLine { m }\n  {\n    \\GeoLine{ type = pascal, #1 }\n  }\n\n% \\GeoPappusLine[<keys>]{A1,A2,A3 ; B1,B2,B3}: the Pappus line of the points A1, A2, A3 on one line and B1, B2, B3 on\n% another.  It is the Pascal line of the hexagon A1 B2 A3 B1 A2 B3, which this command puts in order for you (phase 7,\n% DG-03 #23).  The key form \\GeoPappusLine{id = L, through = {<six points in hexagon order>}} is unchanged.\n\\NewDocumentCommand \\GeoPappusLine { O{} m }\n  {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPascalLine."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoPascalLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=p1, pos={4,0}}\n\\GeoPoint{id=p2, pos={2.4,3.2}}\n\\GeoPoint{id=p3, pos={0,4}}\n\\GeoPoint{id=p4, pos={-3.2,2.4}}\n\\GeoPoint{id=p5, pos={-2.4,-3.2}}\n\\GeoPoint{id=p6, pos={3.2,-2.4}}\n\\GeoPascalLine{id=Pa, through={p1,p2,p3,p4,p5,p6}, intersections={X,Y,Z}}\n\\GeoPrint{Pa}",
              "previewLatex": "\\texttt{\\textbackslash GeoPascalLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopappusline-107",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoPappusLine",
              "title": "GeoPappusLine (src/fastgeo.sty)",
              "summary": "Dựng đường Pappus của hai bộ ba điểm thẳng hàng.",
              "definition": "\\NewDocumentCommand \\GeoPappusLine { O{} m }\n  {\n    \\tl_if_in:nnTF {#2} { ; }\n      { \\__fastgeo_pappus_ordered:nn {#1} {#2} }\n      { \\GeoLine{ type = pappus, #1, #2 } }\n  }\n\\cs_new_protected:Npn \\__fastgeo_pappus_ordered:nn #1 #2\n  {\n    \\seq_set_split:Nnn \\l_tmpa_seq { ; } {#2}\n    \\clist_set:Ne \\l_tmpa_clist { \\seq_item:Nn \\l_tmpa_seq { 1 } }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPappusLine."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_pappus_ordered:nn",
                  "targetId": "geo-compute-int-fastgeo-pappus-ordered-nn-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPappusLine",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A1,pos={0,0}}\n\\GeoPoint{id=A2,pos={2,0}}\n\\GeoPoint{id=A3,pos={5,0}}\n\\GeoPoint{id=B1,pos={1,2}}\n\\GeoPoint{id=B2,pos={4,2}}\n\\GeoPoint{id=B3,pos={8,2}}\n\\GeoPappusLine[id=L]{A1,A2,A3;B1,B2,B3}\n\\GeoPrint{L}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPappusLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geomongeline-112",
              "groupId": "geo-compute-grp-4-hinh-hoc-tam-giac-olympiad",
              "name": "\\GeoMongeLine",
              "title": "GeoMongeLine (src/fastgeo.sty)",
              "summary": "Dựng đường Monge qua ba tâm vị tự ngoài của ba cặp đường tròn.",
              "definition": "\\NewDocumentCommand \\GeoMongeLine { m }\n  {\n    \\GeoLine{ type = monge-line, #1 }\n  }\n\n% \\GeoGlideReflection is defined in fastgeo-transform.code.tex\n\n\\NewDocumentCommand \\GeoSpiralCenter { m }\n  {\n    \\GeoPoint{ type = spiral-center, #1 }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMongeLine."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoMongeLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O1, pos={0,0}}\n\\GeoPoint{id=O2, pos={6,0}}\n\\GeoPoint{id=O3, pos={2,5}}\n\\GeoCircle{id=K1, center=O1, radius=1}\n\\GeoCircle{id=K2, center=O2, radius=2}\n\\GeoCircle{id=K3, center=O3, radius=1.5}\n\\GeoMongeLine{id=Mo, circles={K1,K2,K3}}\n\\GeoPrint{Mo}",
              "previewLatex": "\\texttt{\\textbackslash GeoMongeLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
          "name": "5. Phép Biến hình & Xạ ảnh",
          "description": "Nhóm lệnh 5. Phép Biến hình & Xạ ảnh thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geoharmonicconjugate-103",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoHarmonicConjugate",
              "title": "GeoHarmonicConjugate (src/fastgeo.sty)",
              "summary": "Dựng điểm D liên hợp điều hòa với C đối với A và B, thỏa tỉ số kép (A,B;C,D)=-1.",
              "definition": "\\NewDocumentCommand \\GeoHarmonicConjugate { m }\n  {\n    \\GeoPoint{ type = harmonic, #1 }\n  }\n\n\\NewDocumentCommand \\GeoHarmonicPoint { m }\n  {\n    \\GeoPoint{ type = harmonic, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoHarmonicConjugate."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoHarmonicConjugate{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={2,1}}\\GeoPoint{id=Q,pos={6,2}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=D,pos={5,4}}\n\\GeoCircle{id=K,center=O,radius=2}\\GeoLine{id=M,through={C,D}}\n\\GeoPolarLine{id=Pl,circle=K,point=P}\n\\GeoPolePoint{id=Po,circle=K,line=M}\n\\GeoPower{point=P,circle=K,out=pw}\n\\GeoTangentLength{point=Q,circle=K,out=tl}\n\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=X,pos={3,0}}\n\\GeoHarmonicConjugate{id=H1,of={A,B},point=X}\n\\GeoHarmonicPoint{id=H2,of={A,B},point=X}\n\\GeoDivideSegment{id=S1,of={A,B},ratio=-3}\n\\GeoDivideSegment{id=S2,of={A,B},ratio=3}\n\\noindent \\GeoPrint{Pl}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoHarmonicConjugate}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoharmonicpoint-104",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoHarmonicPoint",
              "title": "GeoHarmonicPoint (src/fastgeo.sty)",
              "summary": "Tên đồng nghĩa của GeoHarmonicConjugate.",
              "definition": "\\NewDocumentCommand \\GeoHarmonicPoint { m }\n  {\n    \\GeoPoint{ type = harmonic, #1 }\n  }\n\n\\NewDocumentCommand \\GeoDesarguesAxis { m }\n  {\n    \\GeoLine{ type = desargues-axis, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoHarmonicPoint."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoHarmonicPoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={2,1}}\\GeoPoint{id=Q,pos={6,2}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=D,pos={5,4}}\n\\GeoCircle{id=K,center=O,radius=2}\\GeoLine{id=M,through={C,D}}\n\\GeoPolarLine{id=Pl,circle=K,point=P}\n\\GeoPolePoint{id=Po,circle=K,line=M}\n\\GeoPower{point=P,circle=K,out=pw}\n\\GeoTangentLength{point=Q,circle=K,out=tl}\n\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=X,pos={3,0}}\n\\GeoHarmonicConjugate{id=H1,of={A,B},point=X}\n\\GeoHarmonicPoint{id=H2,of={A,B},point=X}\n\\GeoDivideSegment{id=S1,of={A,B},ratio=-3}\n\\GeoDivideSegment{id=S2,of={A,B},ratio=3}\n\\noindent \\GeoPrint{Pl}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoHarmonicPoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopolarline-108",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoPolarLine",
              "title": "GeoPolarLine (src/fastgeo.sty)",
              "summary": "Dựng đường đối cực của điểm đối với đường tròn.",
              "definition": "\\NewDocumentCommand \\GeoPolarLine { m }\n  {\n    \\GeoLine{ type = polar, #1 }\n  }\n\n\\NewDocumentCommand \\GeoPolePoint { m }\n  {\n    \\GeoPoint{ type = pole, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPolarLine."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoPolarLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={2,1}}\\GeoPoint{id=Q,pos={6,2}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=D,pos={5,4}}\n\\GeoCircle{id=K,center=O,radius=2}\\GeoLine{id=M,through={C,D}}\n\\GeoPolarLine{id=Pl,circle=K,point=P}\n\\GeoPolePoint{id=Po,circle=K,line=M}\n\\GeoPower{point=P,circle=K,out=pw}\n\\GeoTangentLength{point=Q,circle=K,out=tl}\n\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=X,pos={3,0}}\n\\GeoHarmonicConjugate{id=H1,of={A,B},point=X}\n\\GeoHarmonicPoint{id=H2,of={A,B},point=X}\n\\GeoDivideSegment{id=S1,of={A,B},ratio=-3}\n\\GeoDivideSegment{id=S2,of={A,B},ratio=3}\n\\noindent \\GeoPrint{Pl}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPolarLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopolepoint-109",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoPolePoint",
              "title": "GeoPolePoint (src/fastgeo.sty)",
              "summary": "Dựng điểm cực của đường thẳng đối với đường tròn.",
              "definition": "\\NewDocumentCommand \\GeoPolePoint { m }\n  {\n    \\GeoPoint{ type = pole, #1 }\n  }\n\n% \\GeoInversion is defined in fastgeo-transform.code.tex (with the other transformations)\n\n\\cs_new_protected:Npn \\__fastgeo_calc_homothety_center:nnnNN #1 #2 #3 #4 #5\n  {\n    \\fp_set:Nn \\l__fastgeo_math_ux_fp { \\__fastgeo_fp_ref:nn {#1} {cx} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPolePoint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_calc_homothety_center:nnnNN",
                  "targetId": "geo-compute-int-fastgeo-calc-homothety-center-nnnnn-100",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_fp_ref:nn",
                  "targetId": "geo-compute-int-fastgeo-fp-ref-nn-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPolePoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={2,1}}\\GeoPoint{id=Q,pos={6,2}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=D,pos={5,4}}\n\\GeoCircle{id=K,center=O,radius=2}\\GeoLine{id=M,through={C,D}}\n\\GeoPolarLine{id=Pl,circle=K,point=P}\n\\GeoPolePoint{id=Po,circle=K,line=M}\n\\GeoPower{point=P,circle=K,out=pw}\n\\GeoTangentLength{point=Q,circle=K,out=tl}\n\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=X,pos={3,0}}\n\\GeoHarmonicConjugate{id=H1,of={A,B},point=X}\n\\GeoHarmonicPoint{id=H2,of={A,B},point=X}\n\\GeoDivideSegment{id=S1,of={A,B},ratio=-3}\n\\GeoDivideSegment{id=S2,of={A,B},ratio=3}\n\\noindent \\GeoPrint{Pl}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPolePoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geohomothetycenter-110",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoHomothetyCenter",
              "title": "GeoHomothetyCenter (src/fastgeo.sty)",
              "summary": "Dựng tâm vị tự ngoài hoặc trong của hai đường tròn theo branch=external hoặc internal.",
              "definition": "\\NewDocumentCommand \\GeoHomothetyCenter { m }\n  {\n    \\GeoPoint{ type = homothety-center, #1 }\n  }\n\n\\NewDocumentCommand \\GeoHomotheticCenter { m }\n  {\n    \\GeoPoint{ type = homothety-center, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoHomothetyCenter."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoHomothetyCenter{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O1, pos={0,0}}\n\\GeoPoint{id=O2, pos={6,0}}\n\\GeoCircle{id=K1, center=O1, radius=1}\n\\GeoCircle{id=K2, center=O2, radius=3}\n\\GeoHomothetyCenter{id=H, of={K1,K2}, branch=external}\n\\GeoPrint{H}",
              "previewLatex": "\\texttt{\\textbackslash GeoHomothetyCenter}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geohomotheticcenter-111",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoHomotheticCenter",
              "title": "GeoHomotheticCenter (src/fastgeo.sty)",
              "summary": "Tên đồng nghĩa của GeoHomothetyCenter.",
              "definition": "\\NewDocumentCommand \\GeoHomotheticCenter { m }\n  {\n    \\GeoPoint{ type = homothety-center, #1 }\n  }\n\n\\NewDocumentCommand \\GeoMongeLine { m }\n  {\n    \\GeoLine{ type = monge-line, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoHomotheticCenter."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoHomotheticCenter{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoCircle{id=K1,center=A,r=1}\n\\GeoCircle{id=K2,center=B,r=2}\n\\GeoHomotheticCenter{id=S,of={K1,K2},branch=internal}\n\\GeoPrint{S}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoHomotheticCenter}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geospiralcenter-113",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoSpiralCenter",
              "title": "GeoSpiralCenter (src/fastgeo.sty)",
              "summary": "Dựng tâm đồng dạng thuận ánh xạ đầu mút của đoạn thứ nhất sang đầu mút tương ứng của đoạn thứ hai.",
              "definition": "\\NewDocumentCommand \\GeoSpiralCenter { m }\n  {\n    \\GeoPoint{ type = spiral-center, #1 }\n  }\n\n\\NewDocumentCommand \\GeoSimilarityCenter { m }\n  {\n    \\GeoPoint{ type = spiral-center, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSpiralCenter."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoSpiralCenter{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={2,0}}\n\\GeoPoint{id=C, pos={1,2}}\n\\GeoPoint{id=D, pos={1,5}}\n\\GeoSpiralCenter{id=S, segment1={A,B}, segment2={C,D}}\n\\GeoPrint{S}",
              "previewLatex": "\\texttt{\\textbackslash GeoSpiralCenter}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosimilaritycenter-114",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoSimilarityCenter",
              "title": "GeoSimilarityCenter (src/fastgeo.sty)",
              "summary": "Tên đồng nghĩa của GeoSpiralCenter.",
              "definition": "\\NewDocumentCommand \\GeoSimilarityCenter { m }\n  {\n    \\GeoPoint{ type = spiral-center, #1 }\n  }\n\n\\NewDocumentCommand \\GeoDivideSegment { m }\n  {\n    \\GeoPoint{ type = divide-segment, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSimilarityCenter."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoSimilarityCenter{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={2,0}}\n\\GeoPoint{id=C, pos={1,2}}\n\\GeoPoint{id=D, pos={1,5}}\n\\GeoSimilarityCenter{id=S, segment1={A,B}, segment2={C,D}}\n\\GeoPrint{S}",
              "previewLatex": "\\texttt{\\textbackslash GeoSimilarityCenter}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geotranslation-116",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoTranslation",
              "title": "GeoTranslation (src/fastgeo.sty)",
              "summary": "Tạo ảnh của điểm, đường thẳng phẳng hoặc đường tròn phẳng qua phép tịnh tiến theo vector cho trước.",
              "definition": "\\NewDocumentCommand \\GeoTranslation { m }\n  { \\__fastgeo_xf_run:nn { translation } {#1} }\n\\NewDocumentCommand \\GeoPointReflection { m }\n  { \\__fastgeo_xf_run:nn { reflection } {#1} }\n\\NewDocumentCommand \\GeoReflection { m }\n  { \\__fastgeo_xf_run:nn { reflection } {#1} }\n\\NewDocumentCommand \\GeoHomothety { m }\n  { \\__fastgeo_xf_run:nn { homothety } {#1} }\n\\NewDocumentCommand \\GeoRotation { m }\n  { \\__fastgeo_xf_run:nn { rotation } {#1} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTranslation."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_run:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-run-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoTranslation{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=P, pos={1,2}}\n\\GeoTranslation{id=Q, point=P, vector={3,-1}}\n\\GeoPrint{Q}",
              "previewLatex": "\\texttt{\\textbackslash GeoTranslation}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopointreflection-117",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoPointReflection",
              "title": "GeoPointReflection (src/fastgeo.sty)",
              "summary": "Tên đồng nghĩa 100% của \\GeoPointReflection; hỗ trợ đối xứng trục/tâm/mặt phẳng (điểm) cho point, line, circle, object.",
              "definition": "\\NewDocumentCommand \\GeoPointReflection { m }\n  { \\__fastgeo_xf_run:nn { reflection } {#1} }\n\\NewDocumentCommand \\GeoReflection { m }\n  { \\__fastgeo_xf_run:nn { reflection } {#1} }\n\\NewDocumentCommand \\GeoHomothety { m }\n  { \\__fastgeo_xf_run:nn { homothety } {#1} }\n\\NewDocumentCommand \\GeoRotation { m }\n  { \\__fastgeo_xf_run:nn { rotation } {#1} }\n\\NewDocumentCommand \\GeoGlideReflection { m }\n  { \\__fastgeo_xf_run:nn { glide-reflection } {#1} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPointReflection."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_run:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-run-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPointReflection{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoCircle{id=K,center=A,radius=2}\n\\GeoLine{id=L,through={B,C}}\n\\GeoPointReflection{id=Q,point=P,across=L}\n\\GeoPrint{Q}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPointReflection}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-georeflection-118",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoReflection",
              "title": "GeoReflection (src/fastgeo.sty)",
              "summary": "Tên đồng nghĩa 100% của \\GeoPointReflection; hỗ trợ đối xứng trục/tâm/mặt phẳng (điểm) cho point, line, circle, object.",
              "definition": "\\NewDocumentCommand \\GeoReflection { m }\n  { \\__fastgeo_xf_run:nn { reflection } {#1} }\n\\NewDocumentCommand \\GeoHomothety { m }\n  { \\__fastgeo_xf_run:nn { homothety } {#1} }\n\\NewDocumentCommand \\GeoRotation { m }\n  { \\__fastgeo_xf_run:nn { rotation } {#1} }\n\\NewDocumentCommand \\GeoGlideReflection { m }\n  { \\__fastgeo_xf_run:nn { glide-reflection } {#1} }\n\\NewDocumentCommand \\GeoSpiral { m }\n  { \\__fastgeo_xf_run:nn { spiral } {#1} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoReflection."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_run:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-run-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoReflection{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={1,1}}\\GeoPoint{id=C,pos={2,3}}\n\\GeoLine{id=M,through={O,P}}\\GeoCircle{id=K,center=C,radius=1.5}\n\\GeoReflection{id=K2,circle=K,across=M}   % tâm (3, 2)\n\\noindent \\GeoPrint{K2.cx}, \\GeoPrint{K2.cy}",
              "previewLatex": "\\texttt{\\textbackslash GeoReflection}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geohomothety-119",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoHomothety",
              "title": "GeoHomothety (src/fastgeo.sty)",
              "summary": "Tạo ảnh P' = O + k(P-O) của điểm, đường thẳng phẳng hoặc đường tròn phẳng qua phép vị tự tâm O, tỉ số k.",
              "definition": "\\NewDocumentCommand \\GeoHomothety { m }\n  { \\__fastgeo_xf_run:nn { homothety } {#1} }\n\\NewDocumentCommand \\GeoRotation { m }\n  { \\__fastgeo_xf_run:nn { rotation } {#1} }\n\\NewDocumentCommand \\GeoGlideReflection { m }\n  { \\__fastgeo_xf_run:nn { glide-reflection } {#1} }\n\\NewDocumentCommand \\GeoSpiral { m }\n  { \\__fastgeo_xf_run:nn { spiral } {#1} }\n\\NewDocumentCommand \\GeoInversion { m }\n  { \\__fastgeo_xf_invert:nn { inversion } {#1} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoHomothety."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_run:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-run-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_xf_invert:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-invert-nn-104",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoHomothety{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={2,1}}\n\\GeoHomothety{id=Q, center=O, point=P, ratio=2.5}\n\\GeoPrint{Q}",
              "previewLatex": "\\texttt{\\textbackslash GeoHomothety}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-georotation-120",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoRotation",
              "title": "GeoRotation (src/fastgeo.sty)",
              "summary": "Quay điểm (2D hoặc 3D quanh axis=), đường thẳng phẳng hoặc đường tròn phẳng một góc angle (độ, ngược chiều kim đồng hồ) quanh center.",
              "definition": "\\NewDocumentCommand \\GeoRotation { m }\n  { \\__fastgeo_xf_run:nn { rotation } {#1} }\n\\NewDocumentCommand \\GeoGlideReflection { m }\n  { \\__fastgeo_xf_run:nn { glide-reflection } {#1} }\n\\NewDocumentCommand \\GeoSpiral { m }\n  { \\__fastgeo_xf_run:nn { spiral } {#1} }\n\\NewDocumentCommand \\GeoInversion { m }\n  { \\__fastgeo_xf_invert:nn { inversion } {#1} }\n% 4.7 \\GeoConic{ <key-val list> } (Unified Conic Object Engine)\n\\tl_new:N    \\l__fastgeo_cn_id_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoRotation."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_run:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-run-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_xf_invert:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-invert-nn-104",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoRotation{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={1,1}}\\GeoPoint{id=Q,pos={4,2}}\\GeoPoint{id=C,pos={2,3}}\n\\GeoLine{id=L,through={P,Q}}\\GeoCircle{id=K,center=C,radius=1.5}\n\\GeoRotation{id=P2,point=Q,center=O,angle=90}   % (-2, 4)\n\\GeoRotation{id=K2,circle=K,center=O,angle=90}  % tâm (-3, 2), bán kính 1.5\n\\GeoRotation{id=L2,line=L,center=O,angle=90}\n\\noindent \\GeoPrint{P2.x}, \\GeoPrint{P2.y}; \\GeoPrint{K2.cx}, \\GeoPrint{K2.cy}; \\GeoPrint{K2.r}",
              "previewLatex": "\\texttt{\\textbackslash GeoRotation}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoglidereflection-121",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoGlideReflection",
              "title": "GeoGlideReflection (src/fastgeo.sty)",
              "summary": "Phản xạ đối tượng (point, line, circle, object) qua đường (across=/axis=) rồi tịnh tiến theo thành phần vector song song với đường đó.",
              "definition": "\\NewDocumentCommand \\GeoGlideReflection { m }\n  { \\__fastgeo_xf_run:nn { glide-reflection } {#1} }\n\\NewDocumentCommand \\GeoSpiral { m }\n  { \\__fastgeo_xf_run:nn { spiral } {#1} }\n\\NewDocumentCommand \\GeoInversion { m }\n  { \\__fastgeo_xf_invert:nn { inversion } {#1} }\n% 4.7 \\GeoConic{ <key-val list> } (Unified Conic Object Engine)\n\\tl_new:N    \\l__fastgeo_cn_id_tl\n\\tl_new:N    \\l__fastgeo_cn_type_tl\n\\tl_new:N    \\l__fastgeo_cn_center_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoGlideReflection."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_run:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-run-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_xf_invert:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-invert-nn-104",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoGlideReflection{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=X, pos={4,0}}\n\\GeoPoint{id=P, pos={1,2}}\n\\GeoLine{id=Ax, through={O,X}}\n\\GeoGlideReflection{id=Q, point=P, across=Ax, vector={2,0}}\n\\GeoPrint{Q}",
              "previewLatex": "\\texttt{\\textbackslash GeoGlideReflection}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geospiral-122",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoSpiral",
              "title": "GeoSpiral (src/fastgeo.sty)",
              "summary": "Thực hiện phép vị tự quay (spiral similarity) tâm center, góc angle, tỉ số ratio cho point, line, circle, object trong mặt phẳng 2D.",
              "definition": "\\NewDocumentCommand \\GeoSpiral { m }\n  { \\__fastgeo_xf_run:nn { spiral } {#1} }\n\\NewDocumentCommand \\GeoInversion { m }\n  { \\__fastgeo_xf_invert:nn { inversion } {#1} }\n% 4.7 \\GeoConic{ <key-val list> } (Unified Conic Object Engine)\n\\tl_new:N    \\l__fastgeo_cn_id_tl\n\\tl_new:N    \\l__fastgeo_cn_type_tl\n\\tl_new:N    \\l__fastgeo_cn_center_tl\n\\clist_new:N \\l__fastgeo_cn_center_clist\n\\tl_new:N    \\l__fastgeo_cn_a_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSpiral."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_run:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-run-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_xf_invert:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-invert-nn-104",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSpiral{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=A,pos={1,0}}\\GeoPoint{id=C,pos={2,0}}\n\\GeoCircle{id=K,center=C,radius=1.5}\n\\GeoSpiral{id=A2,point=A,center=O,angle=90,ratio=2}    % (0, 2)\n\\GeoSpiral{id=K2,circle=K,center=O,angle=90,ratio=2}   % tâm (0, 4), r = 3\n\\noindent \\GeoPrint{A2}, r=\\GeoPrint{K2.r}",
              "previewLatex": "\\texttt{\\textbackslash GeoSpiral}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoinversion-123",
              "groupId": "geo-compute-grp-5-phep-bien-hinh-xa-anh",
              "name": "\\GeoInversion",
              "title": "GeoInversion (src/fastgeo.sty)",
              "summary": "Tạo ảnh nghịch đảo của điểm, đường thẳng phẳng hoặc đường tròn phẳng (object=) qua đường tròn (circle=) hoặc mặt cầu (điểm 3D).",
              "definition": "\\NewDocumentCommand \\GeoInversion { m }\n  { \\__fastgeo_xf_invert:nn { inversion } {#1} }\n% 4.7 \\GeoConic{ <key-val list> } (Unified Conic Object Engine)\n\\tl_new:N    \\l__fastgeo_cn_id_tl\n\\tl_new:N    \\l__fastgeo_cn_type_tl\n\\tl_new:N    \\l__fastgeo_cn_center_tl\n\\clist_new:N \\l__fastgeo_cn_center_clist\n\\tl_new:N    \\l__fastgeo_cn_a_tl\n\\tl_new:N    \\l__fastgeo_cn_b_tl\n\\tl_new:N    \\l__fastgeo_cn_p_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoInversion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_xf_invert:nn",
                  "targetId": "geo-compute-int-fastgeo-xf-invert-nn-104",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoInversion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={4,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoInversion{id=Q, point=P, circle=K}\n\\GeoPrint{Q}",
              "previewLatex": "\\texttt{\\textbackslash GeoInversion}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
          "name": "6. Đo lường, Tối ưu & Quét Tham số",
          "description": "Nhóm lệnh 6. Đo lường, Tối ưu & Quét Tham số thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geodistanceval-43",
              "groupId": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
              "name": "\\GeoDistanceVal",
              "title": "GeoDistanceVal (src/fastgeo.sty)",
              "summary": "Expandable: trả về giá trị số học khoảng cách giữa hai điểm A, B (hoặc nan nếu chưa tồn tại)",
              "definition": "\\NewExpandableDocumentCommand \\GeoDistanceVal { m m }\n  {\n    \\bool_lazy_and:nnTF\n      { \\__fastgeo_obj_seen_p:n {#1} }\n      { \\__fastgeo_obj_seen_p:n {#2} }\n      { \\fp_eval:n { \\__fastgeo_point_dist:nn {#1} {#2} } }\n      { nan }\n  }\n\n\\cs_new_protected:Npn \\__fastgeo_calc_angle:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDistanceVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_point_dist:nn",
                  "targetId": "geo-compute-int-fastgeo-point-dist-nn-67",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_calc_angle:",
                  "targetId": "geo-compute-int-fastgeo-calc-angle-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDistanceVal{<id/arg>}{<arg2>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={3,4}}\n$AB = \\GeoDistanceVal{A}{B}$",
              "previewLatex": "\\texttt{\\textbackslash GeoDistanceVal}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geooptimize-57",
              "groupId": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
              "name": "\\GeoOptimize",
              "title": "GeoOptimize (src/fastgeo.sty)",
              "summary": "Lấy mẫu đại lượng target theo tham số rồi tinh chỉnh quanh mẫu tốt nhất bằng tìm kiếm tỉ lệ vàng.",
              "definition": "\\NewDocumentCommand \\GeoOptimize { m +m }\n  {\n    \\keys_set:nn { fastgeo / optimize }\n      {\n        var = {},\n        from = 0,\n        to = nan,\n        steps = 50,\n        step = 0,\n        mode = max,",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoOptimize."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoOptimize{<id/arg>}{<arg2>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  }
                ]
              },
              "exampleCode": "\\def\\total{0}\n\\GeoSweep{var=\\t,from=0,to=3,step=1}{\\xdef\\total{\\GeoCalc{\\total+\\t}}}\n\\GeoOptimize{var=\\tv,from=0,to=3,steps=30,mode=max,target=M.y,opt-var-out=bestT,opt-val-out=bestY}\n  {\\GeoPoint{id=M,pos={\\tv,3-(\\tv-1)^2}}}\n\\begin{tikzpicture}[scale=0.5]\n\\GeoLocusPlot[red,thick]{var=u,from=0,to=6.2831853,steps=40,point=P,cycle=true,path-out=ell}\n  {\\GeoPoint{id=P,pos={3*cos(\\u),2*sin(\\u)}}}\n\\end{tikzpicture}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoOptimize}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geolocusplot-58",
              "groupId": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
              "name": "\\GeoLocusPlot",
              "title": "GeoLocusPlot (src/fastgeo.sty)",
              "summary": "Chạy thân mã qua các giá trị tham số và nối các vị trí của điểm thành quỹ tích TikZ.",
              "definition": "\\NewDocumentCommand \\GeoLocusPlot { O{} m +m }\n  {\n    \\keys_set:nn { fastgeo / locus }\n      {\n        var = {},\n        from = 0,\n        to = nan,\n        point = {},\n        steps = 50,\n        step = 0,",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoLocusPlot."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoLocusPlot",
                "parameters": []
              },
              "exampleCode": "\\def\\total{0}\n\\GeoSweep{var=\\t,from=0,to=3,step=1}{\\xdef\\total{\\GeoCalc{\\total+\\t}}}\n\\GeoOptimize{var=\\tv,from=0,to=3,steps=30,mode=max,target=M.y,opt-var-out=bestT,opt-val-out=bestY}\n  {\\GeoPoint{id=M,pos={\\tv,3-(\\tv-1)^2}}}\n\\begin{tikzpicture}[scale=0.5]\n\\GeoLocusPlot[red,thick]{var=u,from=0,to=6.2831853,steps=40,point=P,cycle=true,path-out=ell}\n  {\\GeoPoint{id=P,pos={3*cos(\\u),2*sin(\\u)}}}\n\\end{tikzpicture}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoLocusPlot}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geosweep-80",
              "groupId": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
              "name": "\\GeoSweep",
              "title": "GeoSweep (src/fastgeo.sty)",
              "summary": "Lặp thân mã với các giá trị từ from đến to theo bước step. Điểm cuối được chạy khi rơi trên lưới bước quét.",
              "definition": "\\NewDocumentCommand \\GeoSweep { m +m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSweep }\n    % every call starts from the defaults (2.3): before, from, to and var of the previous call were kept when a key was left out\n    \\tl_clear:N \\l__fastgeo_sw_var_tl\n    \\fp_set:Nn \\l__fastgeo_sw_from_fp { 0 }\n    \\fp_set:Nn \\l__fastgeo_sw_to_fp { nan }\n    \\fp_set:Nn \\l__fastgeo_sw_step_fp { 1 }\n    \\int_zero:N \\l__fastgeo_sw_steps_int\n    \\keys_set:nn { fastgeo / sweep } {#1}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSweep."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSweep{<id/arg>}{<arg2>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  }
                ]
              },
              "exampleCode": "\\def\\total{0}\n\\GeoSweep{var=\\t,from=0,to=3,step=1}{\\xdef\\total{\\GeoCalc{\\total+\\t}}}\n\\GeoOptimize{var=\\tv,from=0,to=3,steps=30,mode=max,target=M.y,opt-var-out=bestT,opt-val-out=bestY}\n  {\\GeoPoint{id=M,pos={\\tv,3-(\\tv-1)^2}}}\n\\begin{tikzpicture}[scale=0.5]\n\\GeoLocusPlot[red,thick]{var=u,from=0,to=6.2831853,steps=40,point=P,cycle=true,path-out=ell}\n  {\\GeoPoint{id=P,pos={3*cos(\\u),2*sin(\\u)}}}\n\\end{tikzpicture}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoSweep}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopolygonarea-81",
              "groupId": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
              "name": "\\GeoPolygonArea",
              "title": "GeoPolygonArea (src/fastgeo.sty)",
              "summary": "Tính trị tuyệt đối diện tích đa giác phẳng theo công thức dây giày.",
              "definition": "\\NewDocumentCommand \\GeoPolygonArea { m }\n  {\n    \\GeoSolve{ type = polygon-area, #1 }\n  }\n\n\\NewDocumentCommand \\GeoPower { m }\n  {\n    \\GeoSolve{ type = power, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPolygonArea."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoPolygonArea{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,0}}\n\\GeoPoint{id=C, pos={4,3}}\n\\GeoPoint{id=D, pos={0,3}}\n\\GeoPolygonArea{id=S, points={A,B,C,D}}\n$S = \\GeoVal{S}$",
              "previewLatex": "\\texttt{\\textbackslash GeoPolygonArea}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geopower-82",
              "groupId": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
              "name": "\\GeoPower",
              "title": "GeoPower (src/fastgeo.sty)",
              "summary": "Tính phương tích của điểm P đối với đường tròn (O,r): \\",
              "definition": "\\NewDocumentCommand \\GeoPower { m }\n  {\n    \\GeoSolve{ type = power, #1 }\n  }\n\n\\NewDocumentCommand \\GeoTangentLength { m }\n  {\n    \\GeoSolve{ type = tangent-length, #1 }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPower."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoPower{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={2,1}}\\GeoPoint{id=Q,pos={6,2}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=D,pos={5,4}}\n\\GeoCircle{id=K,center=O,radius=2}\\GeoLine{id=M,through={C,D}}\n\\GeoPolarLine{id=Pl,circle=K,point=P}\n\\GeoPolePoint{id=Po,circle=K,line=M}\n\\GeoPower{point=P,circle=K,out=pw}\n\\GeoTangentLength{point=Q,circle=K,out=tl}\n\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=X,pos={3,0}}\n\\GeoHarmonicConjugate{id=H1,of={A,B},point=X}\n\\GeoHarmonicPoint{id=H2,of={A,B},point=X}\n\\GeoDivideSegment{id=S1,of={A,B},ratio=-3}\n\\GeoDivideSegment{id=S2,of={A,B},ratio=3}\n\\noindent \\GeoPrint{Pl}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPower}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geotangentlength-83",
              "groupId": "geo-compute-grp-6-do-luong-toi-uu-quet-tham-so",
              "name": "\\GeoTangentLength",
              "title": "GeoTangentLength (src/fastgeo.sty)",
              "summary": "Tính độ dài tiếp tuyến từ điểm tới đường tròn. Điểm trong đường tròn cho kết quả nan theo mặc định.",
              "definition": "\\NewDocumentCommand \\GeoTangentLength { m }\n  {\n    \\GeoSolve{ type = tangent-length, #1 }\n  }\n\n\\cs_new_protected:Npn \\__fastgeo_radical_center_pos_four:nnnn #1 #2 #3 #4\n  {\n    \\GeoSolve{ type = radical-center, id = {#1}, circles = { #2, #3, #4 } }\n  }\n\\cs_new_protected:Npn \\__fastgeo_radical_center_pos_dispatch:nn #1 #2",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTangentLength."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_radical_center_pos_four:nnnn",
                  "targetId": "geo-compute-int-fastgeo-radical-center-pos-four-nnnn-90",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_radical_center_pos_dispatch:nn",
                  "targetId": "geo-compute-int-fastgeo-radical-center-pos-dispatch-nn-91",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoTangentLength{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={2,1}}\\GeoPoint{id=Q,pos={6,2}}\\GeoPoint{id=C,pos={1,3}}\\GeoPoint{id=D,pos={5,4}}\n\\GeoCircle{id=K,center=O,radius=2}\\GeoLine{id=M,through={C,D}}\n\\GeoPolarLine{id=Pl,circle=K,point=P}\n\\GeoPolePoint{id=Po,circle=K,line=M}\n\\GeoPower{point=P,circle=K,out=pw}\n\\GeoTangentLength{point=Q,circle=K,out=tl}\n\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=X,pos={3,0}}\n\\GeoHarmonicConjugate{id=H1,of={A,B},point=X}\n\\GeoHarmonicPoint{id=H2,of={A,B},point=X}\n\\GeoDivideSegment{id=S1,of={A,B},ratio=-3}\n\\GeoDivideSegment{id=S2,of={A,B},ratio=3}\n\\noindent \\GeoPrint{Pl}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoTangentLength}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
          "name": "7. GeoSolve: Giao điểm 2D & 3D",
          "description": "Nhóm lệnh 7. GeoSolve: Giao điểm 2D & 3D thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geosolve-overview-149",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve (Tổng quan)",
              "title": "GeoSolve — Bộ giải đa năng theo khóa type",
              "summary": "Lệnh tổng hợp giải giao điểm, hình chiếu, đối xứng, tiếp tuyến, đo lường và bài toán tam giác theo khóa type=<tên-bộ-giải>. Xem các mục bên dưới cho từng type cụ thể.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=<type>, id=<id>, out=<out>, result=<result>, point-out=<point-out>, points-out=<points-out>, line-out=<line-out>, lines-out=<lines-out>, circle-out=<circle-out>, circles-out=<circles-out>, center-out=<center-out>, radius-out=<radius-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (overview)."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "result=<result>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "lines-out=<lines-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "circles-out=<circles-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=overview."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,1}}\n\\GeoPoint{id=P, pos={2,3}}\n\\GeoLine{id=L, through={A,B}}\n\\GeoSolve{type=project, point=P, onto=L, id=H}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{L,P,H}\n  \\GeoDrawSegment[auxiliary]{P,H}\n  \\GeoAutoLabel{P,H}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-line-line-intersect-150",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: line-line-intersect",
              "title": "type=line-line-intersect (Giao hai đường thẳng 2D/3D)",
              "summary": "Tìm giao điểm của hai đường thẳng 2D hoặc 3D.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=line-line-intersect, line1=<line1>, line2=<line2>, lines=<lines>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (line-line-intersect)."
                  },
                  {
                    "token": "line1=<line1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-line-intersect."
                  },
                  {
                    "token": "line2=<line2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-line-intersect."
                  },
                  {
                    "token": "lines=<lines>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-line-intersect."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-line-intersect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-line-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,2}}\n\\GeoPoint{id=C, pos={0,3}}\n\\GeoPoint{id=D, pos={4,0}}\n\\GeoLine{id=L1, through={A,B}}\n\\GeoLine{id=L2, through={C,D}}\n\\GeoSolve{type=line-line-intersect, line1=L1, line2=L2, point-out=I}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{L1,L2,A,B,C,D,I}\n  \\GeoAutoLabel{A,B,C,D,I}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-line-plane-intersect-151",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: line-plane-intersect",
              "title": "type=line-plane-intersect (Giao đường thẳng và mặt phẳng 3D)",
              "summary": "Tìm giao điểm của đường thẳng 3D và mặt phẳng 3D.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=line-plane-intersect, line=<line>, plane=<plane>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (line-plane-intersect)."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-plane-intersect."
                  },
                  {
                    "token": "plane=<plane>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-plane-intersect."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-plane-intersect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-plane-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0,0}}\n\\GeoPoint{id=B, pos={3,0,0}}\n\\GeoPoint{id=C, pos={0,3,0}}\n\\GeoPlane{id=Pl, through={A,B,C}}\n\\GeoPoint{id=P, pos={1,1,3}}\n\\GeoPoint{id=Q, pos={1,1,-1}}\n\\GeoLine{id=L, through={P,Q}}\n\\GeoSolve{type=line-plane-intersect, line=L, plane=Pl, point-out=I}\nGiao điểm 3D: \\GeoPrint{I}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-plane-plane-intersect-152",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: plane-plane-intersect",
              "title": "type=plane-plane-intersect (Giao tuyến hai mặt phẳng 3D)",
              "summary": "Tìm giao tuyến của hai mặt phẳng 3D.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=plane-plane-intersect, plane1=<plane1>, plane2=<plane2>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (plane-plane-intersect)."
                  },
                  {
                    "token": "plane1=<plane1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=plane-plane-intersect."
                  },
                  {
                    "token": "plane2=<plane2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=plane-plane-intersect."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=plane-plane-intersect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=plane-plane-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0,0}}\n\\GeoPoint{id=B, pos={3,0,0}}\n\\GeoPoint{id=C, pos={0,3,0}}\n\\GeoPoint{id=D, pos={0,0,3}}\n\\GeoPlane{id=P1, through={A,B,C}}\n\\GeoPlane{id=P2, through={A,B,D}}\n\\GeoSolve{type=plane-plane-intersect, plane1=P1, plane2=P2, line-out=Delta}\nGiao tuyến: \\GeoPrint{Delta}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-plane-sphere-intersect-153",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: plane-sphere-intersect",
              "title": "type=plane-sphere-intersect (Giao mặt phẳng và mặt cầu 3D)",
              "summary": "Tìm tâm và bán kính đường tròn giao tuyến giữa mặt phẳng và mặt cầu 3D.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=plane-sphere-intersect, plane=<plane>, sphere=<sphere>, center-out=<center-out>, radius-out=<radius-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (plane-sphere-intersect)."
                  },
                  {
                    "token": "plane=<plane>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=plane-sphere-intersect."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=plane-sphere-intersect."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=plane-sphere-intersect."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=plane-sphere-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0,0}}\n\\GeoSphere{id=S, center=O, radius=3}\n\\GeoPoint{id=A, pos={0,0,1}}\n\\GeoPoint{id=B, pos={2,0,1}}\n\\GeoPoint{id=C, pos={0,2,1}}\n\\GeoPlane{id=Pl, through={A,B,C}}\n\\GeoSolve{type=plane-sphere-intersect, plane=Pl, sphere=S, center-out=H, radius-out=r}\nTâm cắt: \\GeoPrint{H}, bán kính $r = \\GeoVal{r}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-line-conic-intersect-154",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: line-conic-intersect",
              "title": "type=line-conic-intersect (Giao đường thẳng và đường Conic 2D)",
              "summary": "Tìm các giao điểm của đường thẳng và đường Conic (Elip/Hypebol/Parabol).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=line-conic-intersect, line=<line>, conic=<conic>, points-out=<points-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (line-conic-intersect)."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-conic-intersect."
                  },
                  {
                    "token": "conic=<conic>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-conic-intersect."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-conic-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoEllipse{id=E, center=O, a=3, b=2}\n\\GeoPoint{id=P, pos={-3,-1}}\n\\GeoPoint{id=Q, pos={3,2}}\n\\GeoLine{id=L, through={P,Q}}\n\\GeoSolve{type=line-conic-intersect, line=L, conic=E, points-out={M,N}}\n\\begin{geofigure}[scale=0.65]\n  \\GeoDraw{E,L,M,N}\n  \\GeoAutoLabel{M,N}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-line-circle-intersect-155",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: line-circle-intersect",
              "title": "type=line-circle-intersect | line-circle-other-intersect",
              "summary": "Tìm giao điểm của đường thẳng và đường tròn (hoặc giao điểm thứ hai khác điểm đã biết qua other-than).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=line-circle-intersect, line=<line>, line1=<line1>, circle=<circle>, circle1=<circle1>, which=<which>, other-than=<other-than>, filter=<filter>, point-out=<point-out>, points-out=<points-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (line-circle-intersect)."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-circle-intersect."
                  },
                  {
                    "token": "line1=<line1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-circle-intersect."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-circle-intersect."
                  },
                  {
                    "token": "circle1=<circle1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-circle-intersect."
                  },
                  {
                    "token": "which=<which>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-circle-intersect."
                  },
                  {
                    "token": "other-than=<other-than>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-circle-intersect."
                  },
                  {
                    "token": "filter=<filter>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-circle-intersect."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-circle-intersect."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-circle-intersect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-circle-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoPoint{id=A, pos={-2.5,-1}}\n\\GeoPoint{id=B, pos={2.5,1.5}}\n\\GeoLine{id=L, through={A,B}}\n\\GeoSolve{type=line-circle-intersect, line=L, circle=K, points-out={M,N}}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{K,L,M,N}\n  \\GeoAutoLabel{M,N}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-circle-circle-intersect-156",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: circle-circle-intersect",
              "title": "type=circle-circle-intersect | circle-circle-other-intersect",
              "summary": "Tìm giao điểm của hai đường tròn (hoặc giao điểm thứ hai khác điểm đã biết qua other-than).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=circle-circle-intersect, circle=<circle>, circle1=<circle1>, circle2=<circle2>, circles=<circles>, which=<which>, other-than=<other-than>, filter=<filter>, point-out=<point-out>, points-out=<points-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (circle-circle-intersect)."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-circle-intersect."
                  },
                  {
                    "token": "circle1=<circle1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-circle-intersect."
                  },
                  {
                    "token": "circle2=<circle2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-circle-intersect."
                  },
                  {
                    "token": "circles=<circles>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-circle-intersect."
                  },
                  {
                    "token": "which=<which>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-circle-intersect."
                  },
                  {
                    "token": "other-than=<other-than>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-circle-intersect."
                  },
                  {
                    "token": "filter=<filter>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-circle-intersect."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-circle-intersect."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-circle-intersect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-circle-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O1, pos={0,0}}\n\\GeoPoint{id=O2, pos={2.4,0}}\n\\GeoCircle{id=K1, center=O1, radius=2}\n\\GeoCircle{id=K2, center=O2, radius=1.8}\n\\GeoSolve{type=circle-circle-intersect, circle1=K1, circle2=K2, points-out={M,N}}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K1,K2,M,N}\n  \\GeoAutoLabel{M,N}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-segment-segment-intersect-157",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: segment-segment-intersect",
              "title": "type=segment-segment-intersect (Giao hai đoạn/tia/đường thẳng)",
              "summary": "Tìm giao điểm của hai đoạn thẳng (hoặc tia/đường thẳng tùy khóa domain=segment|ray|line).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=segment-segment-intersect, segment1=<segment1>, segment2=<segment2>, domain=<domain>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (segment-segment-intersect)."
                  },
                  {
                    "token": "segment1=<segment1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=segment-segment-intersect."
                  },
                  {
                    "token": "segment2=<segment2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=segment-segment-intersect."
                  },
                  {
                    "token": "domain=<domain>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=segment-segment-intersect."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=segment-segment-intersect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=segment-segment-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={3,3}}\n\\GeoPoint{id=C, pos={0,3}}\n\\GeoPoint{id=D, pos={3,0}}\n\\GeoSolve{type=segment-segment-intersect, segment1={A,B}, segment2={C,D}, domain=segment, point-out=I}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDrawSegment{A,B}\n  \\GeoDrawSegment{C,D}\n  \\GeoDraw{I}\n  \\GeoAutoLabel{A,B,C,D,I}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-segment-circle-intersect-158",
              "groupId": "geo-compute-grp-7-geosolve-giao-diem-2d-3d",
              "name": "GeoSolve: segment-circle-intersect",
              "title": "type=segment-circle-intersect (Giao đoạn/tia và đường tròn)",
              "summary": "Tìm giao điểm của đoạn thẳng (hoặc tia/đường thẳng qua domain) với đường tròn.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=segment-circle-intersect, segment1=<segment1>, circle=<circle>, domain=<domain>, which=<which>, point-out=<point-out>, points-out=<points-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (segment-circle-intersect)."
                  },
                  {
                    "token": "segment1=<segment1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=segment-circle-intersect."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=segment-circle-intersect."
                  },
                  {
                    "token": "domain=<domain>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=segment-circle-intersect."
                  },
                  {
                    "token": "which=<which>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=segment-circle-intersect."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=segment-circle-intersect."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=segment-circle-intersect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=segment-circle-intersect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoPoint{id=A, pos={-3,0.5}}\n\\GeoPoint{id=B, pos={3,0.5}}\n\\GeoSolve{type=segment-circle-intersect, segment1={A,B}, circle=K, domain=segment, points-out={M,N}}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K}\n  \\GeoDrawSegment{A,B}\n  \\GeoDraw{M,N}\n  \\GeoAutoLabel{A,B,M,N}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            }
          ]
        },
        {
          "id": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
          "name": "8. GeoSolve: Chiếu, Đối xứng & Biến hình",
          "description": "Phân nhóm 8. GeoSolve: Chiếu, Đối xứng & Biến hình của lệnh \\GeoSolve thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geosolve-project-159",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: project",
              "title": "type=project (Hình chiếu vuông góc)",
              "summary": "Tìm hình chiếu vuông góc của điểm lên đường thẳng (2D/3D) hoặc mặt phẳng.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=project, point=<point>, onto=<onto>, point-out=<point-out>, dist-out=<dist-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (project)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=project."
                  },
                  {
                    "token": "onto=<onto>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=project."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=project."
                  },
                  {
                    "token": "dist-out=<dist-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=project."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=project."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,1}}\n\\GeoPoint{id=P, pos={2,3}}\n\\GeoLine{id=L, through={A,B}}\n\\GeoSolve{type=project, point=P, onto=L, point-out=H, dist-out=d}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{L,P,H}\n  \\GeoDrawSegment[auxiliary]{P,H}\n  \\GeoAutoLabel{P,H}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-reflect-160",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: reflect",
              "title": "type=reflect (Phép đối xứng điểm hoặc đường thẳng)",
              "summary": "Tìm ảnh đối xứng của điểm (point) hoặc đường thẳng (line) qua điểm/đường thẳng/mặt phẳng (across).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=reflect, point=<point>, line=<line>, across=<across>, point-out=<point-out>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (reflect)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=reflect."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=reflect."
                  },
                  {
                    "token": "across=<across>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=reflect."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=reflect."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=reflect."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=reflect."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,1}}\n\\GeoPoint{id=P, pos={1.5,2.8}}\n\\GeoLine{id=L, through={A,B}}\n\\GeoSolve{type=reflect, point=P, across=L, point-out=P1}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{L,P,P1}\n  \\GeoDrawSegment[auxiliary]{P,P1}\n  \\GeoAutoLabel{P,P1}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-inversion-161",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: inversion",
              "title": "type=inversion (Phép nghịch đảo qua đường tròn)",
              "summary": "Tìm ảnh của điểm, đường thẳng hoặc đường tròn qua phép nghịch đảo.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=inversion, point=<point>, line=<line>, circle=<circle>, circle1=<circle1>, circle2=<circle2>, sphere=<sphere>, of=<of>, wrt=<wrt>, center=<center>, radius=<radius>, power=<power>, point-out=<point-out>, line-out=<line-out>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (inversion)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "circle1=<circle1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "circle2=<circle2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "wrt=<wrt>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "center=<center>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "radius=<radius>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "power=<power>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=inversion."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=inversion."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=inversion."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=inversion."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=inversion."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=inversion."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=inversion."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={3.2,1.2}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoSolve{type=inversion, point=P, wrt=K, point-out=P1}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{K,O,P,P1}\n  \\GeoAutoLabel{O,P,P1}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-spiral-162",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: spiral",
              "title": "type=spiral (Phép vị tự quay)",
              "summary": "Tìm ảnh của điểm, đường thẳng hoặc đường tròn qua phép vị tự quay (tâm center, tỉ số ratio, góc angle).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=spiral, point=<point>, line=<line>, circle=<circle>, of=<of>, center=<center>, ratio=<ratio>, angle=<angle>, point-out=<point-out>, line-out=<line-out>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (spiral)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral."
                  },
                  {
                    "token": "center=<center>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral."
                  },
                  {
                    "token": "ratio=<ratio>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral."
                  },
                  {
                    "token": "angle=<angle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={2.5,0.5}}\n\\GeoSolve{type=spiral, point=P, center=O, ratio=1.2, angle=45, point-out=P1}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{O,P,P1}\n  \\GeoDrawSegment[auxiliary]{O,P}\n  \\GeoDrawSegment[auxiliary]{O,P1}\n  \\GeoAutoLabel{O,P,P1}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-spiral-center-163",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: spiral-center",
              "title": "type=spiral-center (Tìm tâm vị tự quay của hai đoạn)",
              "summary": "Tìm tâm, tỉ số và góc của phép vị tự quay biến segment1 thành segment2.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=spiral-center, segment1=<segment1>, segment2=<segment2>, point-out=<point-out>, center-out=<center-out>, ratio-out=<ratio-out>, angle-out=<angle-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (spiral-center)."
                  },
                  {
                    "token": "segment1=<segment1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral-center."
                  },
                  {
                    "token": "segment2=<segment2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=spiral-center."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral-center."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral-center."
                  },
                  {
                    "token": "ratio-out=<ratio-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral-center."
                  },
                  {
                    "token": "angle-out=<angle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral-center."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=spiral-center."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={2,0}}\n\\GeoPoint{id=C, pos={2,2}}\n\\GeoPoint{id=D, pos={2,4}}\n\\GeoSolve{type=spiral-center, segment1={A,B}, segment2={C,D}, center-out=S}\n\\begin{geofigure}[scale=0.65]\n  \\GeoDrawSegment{A,B}\n  \\GeoDrawSegment{C,D}\n  \\GeoDraw{S}\n  \\GeoAutoLabel{A,B,C,D,S}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-angle-copy-164",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: angle-copy",
              "title": "type=angle-copy (Dựng điểm quay theo góc có hướng)",
              "summary": "Quay điểm point quanh vertex một góc có hướng bằng góc between={X,Y,Z}.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=angle-copy, between=<between>, vertex=<vertex>, point=<point>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (angle-copy)."
                  },
                  {
                    "token": "between=<between>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=angle-copy."
                  },
                  {
                    "token": "vertex=<vertex>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=angle-copy."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=angle-copy."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=angle-copy."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=angle-copy."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=X, pos={2,0}}\n\\GeoPoint{id=Y, pos={0,0}}\n\\GeoPoint{id=Z, pos={1,1.732}}\n\\GeoPoint{id=V, pos={4,0}}\n\\GeoPoint{id=P, pos={5.5,0}}\n\\GeoSolve{type=angle-copy, between={X,Y,Z}, vertex=V, point=P, point-out=Q}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDrawSegment{Y,X}\n  \\GeoDrawSegment{Y,Z}\n  \\GeoDrawSegment{V,P}\n  \\GeoDrawSegment{V,Q}\n  \\GeoAutoLabel{X,Y,Z,V,P,Q}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-skew-lines-165",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: skew-lines | common-perpendicular",
              "title": "type=skew-lines | common-perpendicular (Đoạn vuông góc chung 3D)",
              "summary": "Tìm khoảng cách, hai chân đường vuông góc chung, đường vuông góc chung và trung điểm của hai đường chéo nhau 3D.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=skew-lines, line1=<line1>, line2=<line2>, dist-out=<dist-out>, foot1-out=<foot1-out>, foot2-out=<foot2-out>, perp-line-out=<perp-line-out>, mid-out=<mid-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (skew-lines)."
                  },
                  {
                    "token": "line1=<line1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=skew-lines."
                  },
                  {
                    "token": "line2=<line2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=skew-lines."
                  },
                  {
                    "token": "dist-out=<dist-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=skew-lines."
                  },
                  {
                    "token": "foot1-out=<foot1-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=skew-lines."
                  },
                  {
                    "token": "foot2-out=<foot2-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=skew-lines."
                  },
                  {
                    "token": "perp-line-out=<perp-line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=skew-lines."
                  },
                  {
                    "token": "mid-out=<mid-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=skew-lines."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0,0}}\n\\GeoPoint{id=B, pos={2,0,0}}\n\\GeoPoint{id=C, pos={0,1,2}}\n\\GeoPoint{id=D, pos={0,2,2}}\n\\GeoLine{id=L1, through={A,B}}\n\\GeoLine{id=L2, through={C,D}}\n\\GeoSolve{type=skew-lines, line1=L1, line2=L2, dist-out=d, foot1-out=H1, foot2-out=H2}\nKhoảng cách chéo nhau: $d = \\GeoVal{d}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-random-points-166",
              "groupId": "geo-compute-grp-8-geosolve-chieu-doi-xung-bien-hinh",
              "name": "GeoSolve: random-points",
              "title": "type=random-points (Sinh ngẫu nhiên tập điểm có ràng buộc)",
              "summary": "Sinh count điểm ngẫu nhiên trên/trong đối tượng (on, in, circle, sphere, ...) với tiền tố prefix.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=random-points, on=<on>, in=<in>, of=<of>, circle=<circle>, sphere=<sphere>, segment1=<segment1>, segment2=<segment2>, center=<center>, radius=<radius>, ratio=<ratio>, angle=<angle>, power=<power>, wrt=<wrt>, count=<count>, prefix=<prefix>, range=<range>, angle-range=<angle-range>, range-x=<range-x>, range-y=<range-y>, range-z=<range-z>, point=<point>, point-out=<point-out>, center-out=<center-out>, ratio-out=<ratio-out>, angle-out=<angle-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (random-points)."
                  },
                  {
                    "token": "on=<on>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "in=<in>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "segment1=<segment1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "segment2=<segment2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "center=<center>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "radius=<radius>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "ratio=<ratio>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "angle=<angle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "power=<power>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "wrt=<wrt>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "count=<count>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "prefix=<prefix>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "range=<range>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "angle-range=<angle-range>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "range-x=<range-x>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "range-y=<range-y>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "range-z=<range-z>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=random-points."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=random-points."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=random-points."
                  },
                  {
                    "token": "ratio-out=<ratio-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=random-points."
                  },
                  {
                    "token": "angle-out=<angle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=random-points."
                  }
                ]
              },
              "exampleCode": "\\GeoSetSeed{42}\n\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoSolve{type=random-points, on=K, count=4, prefix=R}\n\\begin{geofigure}[scale=0.75]\n  \\GeoDraw{K,R1,R2,R3,R4}\n  \\GeoAutoLabel{R1,R2,R3,R4}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            }
          ]
        },
        {
          "id": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
          "name": "9. GeoSolve: Tiếp tuyến, Dây cung & Phân giác",
          "description": "Phân nhóm 9. GeoSolve: Tiếp tuyến, Dây cung & Phân giác của lệnh \\GeoSolve thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geosolve-tangent-points-167",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: tangent-points",
              "title": "type=tangent-points (Hai tiếp tuyến từ điểm ngoài đường tròn)",
              "summary": "Tìm hai tiếp điểm (points-out) và hai đường tiếp tuyến (lines-out) kẻ từ điểm point tới đường tròn circle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=tangent-points, point=<point>, circle=<circle>, points-out=<points-out>, lines-out=<lines-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (tangent-points)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=tangent-points."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=tangent-points."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=tangent-points."
                  },
                  {
                    "token": "lines-out=<lines-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=tangent-points."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={4,0}}\n\\GeoCircle{id=K, center=O, radius=1.8}\n\\GeoSolve{type=tangent-points, point=P, circle=K, points-out={T1,T2}, lines-out={t1,t2}}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,O,P,T1,T2,t1,t2}\n  \\GeoAutoLabel{O,P,T1,T2}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-parallel-tangents-168",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: parallel-tangents",
              "title": "type=parallel-tangents (Hai tiếp tuyến song song đường thẳng)",
              "summary": "Tìm hai đường tiếp tuyến với circle cùng song song với đường thẳng line.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=parallel-tangents, line=<line>, circle=<circle>, lines-out=<lines-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (parallel-tangents)."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=parallel-tangents."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=parallel-tangents."
                  },
                  {
                    "token": "lines-out=<lines-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=parallel-tangents."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=1.6}\n\\GeoPoint{id=A, pos={-2,-2}}\n\\GeoPoint{id=B, pos={2,1}}\n\\GeoLine{id=L, through={A,B}}\n\\GeoSolve{type=parallel-tangents, line=L, circle=K, lines-out={t1,t2}}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,L,t1,t2}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-common-tangent-169",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: common-tangent",
              "title": "type=common-tangent (Tiếp tuyến chung hai đường tròn)",
              "summary": "Tìm tiếp tuyến chung ngoài/trong (branch=external|internal, which=1|2) của hai đường tròn.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=common-tangent, circle1=<circle1>, circle2=<circle2>, circles=<circles>, branch=<branch>, which=<which>, line-out=<line-out>, points-out=<points-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (common-tangent)."
                  },
                  {
                    "token": "circle1=<circle1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=common-tangent."
                  },
                  {
                    "token": "circle2=<circle2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=common-tangent."
                  },
                  {
                    "token": "circles=<circles>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=common-tangent."
                  },
                  {
                    "token": "branch=<branch>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=common-tangent."
                  },
                  {
                    "token": "which=<which>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=common-tangent."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=common-tangent."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=common-tangent."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O1, pos={0,0}}\n\\GeoPoint{id=O2, pos={3.2,0}}\n\\GeoCircle{id=K1, center=O1, radius=1.5}\n\\GeoCircle{id=K2, center=O2, radius=1.0}\n\\GeoSolve{type=common-tangent, circle1=K1, circle2=K2, branch=external, which=1, line-out=t, points-out={T1,T2}}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K1,K2,t,T1,T2}\n  \\GeoAutoLabel{T1,T2}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-secant-170",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: secant",
              "title": "type=secant (Cát tuyến qua điểm và cắt đường tròn)",
              "summary": "Dựng cát tuyến đi qua point, cắt circle theo góc angle hoặc tham số param / độ dài dây cung chord-length.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=secant, point=<point>, circle=<circle>, angle=<angle>, param=<param>, chord-length=<chord-length>, point-out=<point-out>, points-out=<points-out>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (secant)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=secant."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=secant."
                  },
                  {
                    "token": "angle=<angle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=secant."
                  },
                  {
                    "token": "param=<param>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=secant."
                  },
                  {
                    "token": "chord-length=<chord-length>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=secant."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=secant."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=secant."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=secant."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=secant."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={4,0}}\n\\GeoCircle{id=K, center=O, radius=1.8}\n\\GeoSolve{type=secant, point=P, circle=K, angle=15, points-out={M,N}, line-out=Ls}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,P,Ls,M,N}\n  \\GeoAutoLabel{P,M,N}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-chord-of-contact-171",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: chord-of-contact",
              "title": "type=chord-of-contact (Dây cung tiếp điểm)",
              "summary": "Tìm đường thẳng nối hai tiếp điểm kẻ từ point tới circle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=chord-of-contact, point=<point>, circle=<circle>, point-out=<point-out>, points-out=<points-out>, line-out=<line-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (chord-of-contact)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=chord-of-contact."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=chord-of-contact."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=chord-of-contact."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=chord-of-contact."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=chord-of-contact."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={4,0}}\n\\GeoCircle{id=K, center=O, radius=1.8}\n\\GeoSolve{type=chord-of-contact, point=P, circle=K, line-out=Lc, points-out={T1,T2}}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,P,Lc,T1,T2}\n  \\GeoAutoLabel{P,T1,T2}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-chord-of-length-172",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: chord-of-length",
              "title": "type=chord-of-length (Dây cung có độ dài cho trước)",
              "summary": "Dựng dây cung của circle có độ dài chord-length đi qua point hoặc theo góc angle / đường thẳng line.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=chord-of-length, point=<point>, line=<line>, circle=<circle>, angle=<angle>, chord-length=<chord-length>, point-out=<point-out>, points-out=<points-out>, line-out=<line-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (chord-of-length)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=chord-of-length."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=chord-of-length."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=chord-of-length."
                  },
                  {
                    "token": "angle=<angle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=chord-of-length."
                  },
                  {
                    "token": "chord-length=<chord-length>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=chord-of-length."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=chord-of-length."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=chord-of-length."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=chord-of-length."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={0.8,0.4}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoSolve{type=chord-of-length, point=P, circle=K, chord-length=3.2, points-out={M,N}, line-out=Lc}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,P,Lc,M,N}\n  \\GeoAutoLabel{P,M,N}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-butterfly-chord-173",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: butterfly-chord",
              "title": "type=butterfly-chord (Dây cung bài toán con bướm)",
              "summary": "Dựng dây cung/điểm đối xứng trong cấu hình định lý con bướm trên đường tròn.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=butterfly-chord, point=<point>, circle=<circle>, lines=<lines>, mid=<mid>, which=<which>, point-out=<point-out>, points-out=<points-out>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (butterfly-chord)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=butterfly-chord."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=butterfly-chord."
                  },
                  {
                    "token": "lines=<lines>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=butterfly-chord."
                  },
                  {
                    "token": "mid=<mid>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=butterfly-chord."
                  },
                  {
                    "token": "which=<which>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=butterfly-chord."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=butterfly-chord."
                  },
                  {
                    "token": "points-out=<points-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=butterfly-chord."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=butterfly-chord."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=butterfly-chord."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoPoint{id=M, pos={0,0.8}}\n\\GeoPoint{id=A, pos={1,1.6}}\n\\GeoPoint{id=B, pos={-1,1.6}}\n\\GeoLine{id=L1, through={M,A}}\n\\GeoLine{id=L2, through={M,B}}\n\\GeoSolve{type=butterfly-chord, mid=M, circle=K, lines={L1,L2}, line-out=Lm, points-out={P,Q}}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,M,L1,L2,P,Q}\n  \\GeoDrawLine[accent]{Lm}\n  \\GeoAutoLabel{M,P,Q}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-arc-midpoint-174",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: arc-midpoint",
              "title": "type=arc-midpoint (Điểm chính giữa cung tròn)",
              "summary": "Tìm điểm chính giữa cung từ from đến to trên circle (chọn cung không chứa ref-point hoặc theo which=1|2).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=arc-midpoint, circle=<circle>, from=<from>, to=<to>, ref-point=<ref-point>, which=<which>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (arc-midpoint)."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=arc-midpoint."
                  },
                  {
                    "token": "from=<from>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=arc-midpoint."
                  },
                  {
                    "token": "to=<to>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=arc-midpoint."
                  },
                  {
                    "token": "ref-point=<ref-point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=arc-midpoint."
                  },
                  {
                    "token": "which=<which>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=arc-midpoint."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=arc-midpoint."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=arc-midpoint."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoPoint{id=A, pos={2,0}}\n\\GeoPoint{id=B, pos={0,2}}\n\\GeoSolve{type=arc-midpoint, circle=K, from=A, to=B, which=1, point-out=M}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,A,B,M}\n  \\GeoAutoLabel{A,B,M}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-line-bisector-175",
              "groupId": "geo-compute-grp-9-geosolve-tiep-tuyen-day-cung-phan-giac",
              "name": "GeoSolve: line-bisector",
              "title": "type=line-bisector (Đường phân giác góc tạo bởi hai đường thẳng)",
              "summary": "Tìm đường phân giác thứ nhất hoặc thứ hai (which=1|2) của hai đường thẳng lines={L1,L2}.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=line-bisector, lines=<lines>, which=<which>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (line-bisector)."
                  },
                  {
                    "token": "lines=<lines>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-bisector."
                  },
                  {
                    "token": "which=<which>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=line-bisector."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-bisector."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=line-bisector."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,2}}\n\\GeoPoint{id=C, pos={0,3}}\n\\GeoPoint{id=D, pos={4,0}}\n\\GeoLine{id=L1, through={A,B}}\n\\GeoLine{id=L2, through={C,D}}\n\\GeoSolve{type=line-bisector, lines={L1,L2}, which=1, line-out=Lb}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{L1,L2}\n  \\GeoDrawLine[accent]{Lb}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            }
          ]
        },
        {
          "id": "geo-compute-grp-10-geosolve-duong-tron-tiep-xuc-apollonius",
          "name": "10. GeoSolve: Đường tròn Tiếp xúc (Apollonius)",
          "description": "Phân nhóm 10. GeoSolve: Đường tròn Tiếp xúc (Apollonius) của lệnh \\GeoSolve thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geosolve-apollonius-circle-176",
              "groupId": "geo-compute-grp-10-geosolve-duong-tron-tiep-xuc-apollonius",
              "name": "GeoSolve: apollonius-circle",
              "title": "type=apollonius-circle (Đường tròn Apollonius tỉ số khoảng cách)",
              "summary": "Tìm đường tròn Apollonius ứng với hai điểm points={A,B} và tỉ số ratio (hoặc tam giác + đỉnh vertex).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=apollonius-circle, points=<points>, ratio=<ratio>, triangle=<triangle>, vertex=<vertex>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (apollonius-circle)."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=apollonius-circle."
                  },
                  {
                    "token": "ratio=<ratio>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=apollonius-circle."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=apollonius-circle."
                  },
                  {
                    "token": "vertex=<vertex>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=apollonius-circle."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=apollonius-circle."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=apollonius-circle."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=apollonius-circle."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=apollonius-circle."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={-2,0}}\n\\GeoPoint{id=B, pos={2,0}}\n\\GeoSolve{type=apollonius-circle, points={A,B}, ratio=2, circle-out=Ka}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{Ka,A,B}\n  \\GeoAutoLabel{A,B}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-circle-tangent-ppl-177",
              "groupId": "geo-compute-grp-10-geosolve-duong-tron-tiep-xuc-apollonius",
              "name": "GeoSolve: circle-tangent-ppl",
              "title": "type=circle-tangent-ppl (Đường tròn qua 2 điểm tiếp xúc 1 đường)",
              "summary": "Dựng đường tròn đi qua 2 điểm points={A,B} và tiếp xúc đường thẳng line (chọn nghiệm solution=1|2).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=circle-tangent-ppl, points=<points>, line=<line>, solution=<solution>, circle-out=<circle-out>, circles-out=<circles-out>, center-out=<center-out>, radius-out=<radius-out>, touch-out=<touch-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (circle-tangent-ppl)."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "solution=<solution>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "circles-out=<circles-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "touch-out=<touch-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppl."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppl."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={-1,2}}\n\\GeoPoint{id=B, pos={1.5,1.5}}\n\\GeoPoint{id=P, pos={-3,0}}\n\\GeoPoint{id=Q, pos={3,0}}\n\\GeoLine{id=L, through={P,Q}}\n\\GeoSolve{type=circle-tangent-ppl, points={A,B}, line=L, solution=1, circle-out=K}\n\\begin{geofigure}[scale=0.65]\n  \\GeoDraw{L,K,A,B}\n  \\GeoAutoLabel{A,B}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-circle-tangent-pll-178",
              "groupId": "geo-compute-grp-10-geosolve-duong-tron-tiep-xuc-apollonius",
              "name": "GeoSolve: circle-tangent-pll",
              "title": "type=circle-tangent-pll (Đường tròn qua 1 điểm tiếp xúc 2 đường)",
              "summary": "Dựng đường tròn đi qua điểm point và tiếp xúc cả hai đường thẳng line1, line2 (hoặc lines).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=circle-tangent-pll, point=<point>, line1=<line1>, line2=<line2>, lines=<lines>, solution=<solution>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (circle-tangent-pll)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-pll."
                  },
                  {
                    "token": "line1=<line1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-pll."
                  },
                  {
                    "token": "line2=<line2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-pll."
                  },
                  {
                    "token": "lines=<lines>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-pll."
                  },
                  {
                    "token": "solution=<solution>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-pll."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-pll."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-pll."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-pll."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-pll."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=X, pos={4,0}}\n\\GeoPoint{id=Y, pos={0,4}}\n\\GeoPoint{id=P, pos={1.2,0.8}}\n\\GeoLine{id=L1, through={O,X}}\n\\GeoLine{id=L2, through={O,Y}}\n\\GeoSolve{type=circle-tangent-pll, point=P, line1=L1, line2=L2, solution=1, circle-out=K}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{L1,L2,K,P}\n  \\GeoAutoLabel{P}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-circle-tangent-ppc-179",
              "groupId": "geo-compute-grp-10-geosolve-duong-tron-tiep-xuc-apollonius",
              "name": "GeoSolve: circle-tangent-ppc",
              "title": "type=circle-tangent-ppc (Đường tròn qua 2 điểm tiếp xúc 1 đường tròn)",
              "summary": "Dựng đường tròn đi qua 2 điểm points={A,B} và tiếp xúc đường tròn circle (hoặc sphere).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=circle-tangent-ppc, points=<points>, circle=<circle>, sphere=<sphere>, solution=<solution>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, touch-out=<touch-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (circle-tangent-ppc)."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "solution=<solution>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "touch-out=<touch-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppc."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ppc."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=C0, center=O, radius=1.2}\n\\GeoPoint{id=A, pos={2,1}}\n\\GeoPoint{id=B, pos={2.5,-0.5}}\n\\GeoSolve{type=circle-tangent-ppc, points={A,B}, circle=C0, solution=1, circle-out=K}\n\\begin{geofigure}[scale=0.65]\n  \\GeoDraw{C0,K,A,B}\n  \\GeoAutoLabel{A,B}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-circle-tangent-llr-180",
              "groupId": "geo-compute-grp-10-geosolve-duong-tron-tiep-xuc-apollonius",
              "name": "GeoSolve: circle-tangent-llr",
              "title": "type=circle-tangent-llr (Đường tròn bán kính r tiếp xúc 2 đường)",
              "summary": "Dựng đường tròn có bán kính radius cho trước và tiếp xúc hai đường thẳng line1, line2.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=circle-tangent-llr, line1=<line1>, line2=<line2>, lines=<lines>, radius=<radius>, solution=<solution>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (circle-tangent-llr)."
                  },
                  {
                    "token": "line1=<line1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-llr."
                  },
                  {
                    "token": "line2=<line2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-llr."
                  },
                  {
                    "token": "lines=<lines>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-llr."
                  },
                  {
                    "token": "radius=<radius>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-llr."
                  },
                  {
                    "token": "solution=<solution>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-llr."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-llr."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-llr."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-llr."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-llr."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=X, pos={4,0}}\n\\GeoPoint{id=Y, pos={0,4}}\n\\GeoLine{id=L1, through={O,X}}\n\\GeoLine{id=L2, through={O,Y}}\n\\GeoSolve{type=circle-tangent-llr, line1=L1, line2=L2, radius=1.2, solution=1, circle-out=K}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{L1,L2,K}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-circle-tangent-ccc-181",
              "groupId": "geo-compute-grp-10-geosolve-duong-tron-tiep-xuc-apollonius",
              "name": "GeoSolve: circle-tangent-ccc",
              "title": "type=circle-tangent-ccc (Bài toán Apollonius: tiếp xúc 3 đường tròn)",
              "summary": "Dựng đường tròn tiếp xúc với cả ba đường tròn circle1, circle2, circle3 (hoặc circles), điều khiển tiếp xúc ngoài/trong qua contact và mode.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=circle-tangent-ccc, circle1=<circle1>, circle2=<circle2>, circle3=<circle3>, circles=<circles>, contact=<contact>, mode=<mode>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (circle-tangent-ccc)."
                  },
                  {
                    "token": "circle1=<circle1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "circle2=<circle2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "circle3=<circle3>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "circles=<circles>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "contact=<contact>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "mode=<mode>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ccc."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=circle-tangent-ccc."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O1, pos={0,0}}\n\\GeoPoint{id=O2, pos={3.5,0}}\n\\GeoPoint{id=O3, pos={1.5,3}}\n\\GeoCircle{id=K1, center=O1, radius=1.2}\n\\GeoCircle{id=K2, center=O2, radius=1.0}\n\\GeoCircle{id=K3, center=O3, radius=0.9}\n\\GeoSolve{type=circle-tangent-ccc, circle1=K1, circle2=K2, circle3=K3, circle-out=Ks}\n\\begin{geofigure}[scale=0.6]\n  \\GeoDraw{K1,K2,K3}\n  \\GeoDrawCircle[accent]{Ks}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            }
          ]
        },
        {
          "id": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
          "name": "11. GeoSolve: Đo lường 2D & 3D",
          "description": "Phân nhóm 11. GeoSolve: Đo lường 2D & 3D của lệnh \\GeoSolve thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geosolve-distance-182",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: distance",
              "title": "type=distance (Khoảng cách giữa hai đối tượng)",
              "summary": "Tính khoảng cách giữa hai đối tượng bất kỳ (điểm–điểm, điểm–đường, điểm–mặt phẳng, hai đường song song).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=distance, from=<from>, to=<to>, out=<out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (distance)."
                  },
                  {
                    "token": "from=<from>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=distance."
                  },
                  {
                    "token": "to=<to>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=distance."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=distance."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=distance."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={3,4}}\n\\GeoSolve{type=distance, from=A, to=B, out=d}\nKhoảng cách $AB = \\GeoVal{d}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-angle-183",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: angle",
              "title": "type=angle (Góc giữa ba điểm hoặc hai đường)",
              "summary": "Tính số đo góc (độ), cos và sin qua khóa between, out, cos-out, sin-out.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=angle, between=<between>, out=<out>, cos-out=<cos-out>, sin-out=<sin-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (angle)."
                  },
                  {
                    "token": "between=<between>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=angle."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=angle."
                  },
                  {
                    "token": "cos-out=<cos-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=angle."
                  },
                  {
                    "token": "sin-out=<sin-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=angle."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=angle."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoSolve{type=angle, between={B,A,C}, out=ang, cos-out=ca}\nGóc $\\widehat{BAC} = \\GeoVal{ang}^\\circ$, $\\cos A = \\GeoVal{ca}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-triangle-area-184",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: triangle-area",
              "title": "type=triangle-area (Diện tích tam giác 2D/3D)",
              "summary": "Tính diện tích tam giác từ 3 điểm points={A,B,C}.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=triangle-area, points=<points>, out=<out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (triangle-area)."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=triangle-area."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=triangle-area."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=triangle-area."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoSolve{type=triangle-area, points={A,B,C}, out=S}\nDiện tích $S_{\\triangle ABC} = \\GeoVal{S}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-tetrahedron-volume-185",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: tetrahedron-volume",
              "title": "type=tetrahedron-volume (Thể tích tứ diện 3D)",
              "summary": "Tính thể tích khối tứ diện từ 4 đỉnh points={A,B,C,D}.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=tetrahedron-volume, points=<points>, out=<out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (tetrahedron-volume)."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=tetrahedron-volume."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=tetrahedron-volume."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=tetrahedron-volume."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0,0}}\n\\GeoPoint{id=B, pos={3,0,0}}\n\\GeoPoint{id=C, pos={0,2,0}}\n\\GeoPoint{id=D, pos={0,0,4}}\n\\GeoSolve{type=tetrahedron-volume, points={A,B,C,D}, out=V}\nThể tích tứ diện $V = \\GeoVal{V}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-area-186",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: area",
              "title": "type=area (Diện tích miền 2D, hình tròn, cung quạt, đa giác)",
              "summary": "Tính diện tích đối tượng 2D (of) hoặc đa giác (points/vertices), có tùy chọn signed=true|false.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=area, of=<of>, points=<points>, vertices=<vertices>, sphere=<sphere>, signed=<signed>, out=<out>, into=<into>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (area)."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=area."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=area."
                  },
                  {
                    "token": "vertices=<vertices>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=area."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=area."
                  },
                  {
                    "token": "signed=<signed>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=area."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=area."
                  },
                  {
                    "token": "into=<into>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=area."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=area."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=area."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoSolve{type=area, of=K, out=S}\nDiện tích hình tròn $(O;2)$: $S = \\GeoVal{S}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-perimeter-187",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: perimeter",
              "title": "type=perimeter (Chu vi hình tròn, cung, quạt, elip, đa giác)",
              "summary": "Tính chu vi của đường cong kín 2D (of).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=perimeter, of=<of>, sphere=<sphere>, out=<out>, into=<into>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (perimeter)."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=perimeter."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=perimeter."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=perimeter."
                  },
                  {
                    "token": "into=<into>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=perimeter."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=perimeter."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=2}\n\\GeoSolve{type=perimeter, of=K, out=P}\nChu vi hình tròn $(O;2)$: $C = \\GeoVal{P}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-polygon-area-188",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: polygon-area",
              "title": "type=polygon-area (Diện tích đa giác phẳng)",
              "summary": "Tính diện tích đa giác từ danh sách đỉnh points/vertices hoặc đối tượng of.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=polygon-area, of=<of>, points=<points>, vertices=<vertices>, signed=<signed>, out=<out>, into=<into>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (polygon-area)."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polygon-area."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polygon-area."
                  },
                  {
                    "token": "vertices=<vertices>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polygon-area."
                  },
                  {
                    "token": "signed=<signed>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polygon-area."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=polygon-area."
                  },
                  {
                    "token": "into=<into>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polygon-area."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=polygon-area."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=polygon-area."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={4,0}}\n\\GeoPoint{id=C, pos={4,3}}\n\\GeoPoint{id=D, pos={0,3}}\n\\GeoSolve{type=polygon-area, points={A,B,C,D}, out=S}\nDiện tích hình chữ nhật $ABCD$: $S = \\GeoVal{S}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-power-189",
              "groupId": "geo-compute-grp-11-geosolve-do-luong-2d-3d",
              "name": "GeoSolve: power | tangent-length",
              "title": "type=power | tangent-length (Phương tích & Độ dài tiếp tuyến)",
              "summary": "Tính phương tích của điểm (point/from) đối với đường tròn (circle/wrt/of) và độ dài đoạn tiếp tuyến.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=power, point=<point>, from=<from>, circle=<circle>, circle1=<circle1>, of=<of>, in=<in>, wrt=<wrt>, out=<out>, into=<into>, point-out=<point-out>, power-out=<power-out>, tangent-length=<tangent-length>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (power)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "from=<from>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "circle1=<circle1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "in=<in>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "wrt=<wrt>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=power."
                  },
                  {
                    "token": "into=<into>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=power."
                  },
                  {
                    "token": "power-out=<power-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=power."
                  },
                  {
                    "token": "tangent-length=<tangent-length>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=power."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=power."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={4,0}}\n\\GeoCircle{id=K, center=O, radius=1.8}\n\\GeoSolve{type=power, point=P, circle=K, power-out=pw, tangent-length=tl}\nPhương tích $\\mathcal{P}_{P/(K)} = \\GeoVal{pw}$, tiếp tuyến $PT = \\GeoVal{tl}$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            }
          ]
        },
        {
          "id": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
          "name": "12. GeoSolve: Tam giác Olympiad & Cực – Đối cực",
          "description": "Phân nhóm 12. GeoSolve: Tam giác Olympiad & Cực – Đối cực của lệnh \\GeoSolve thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geosolve-perspective-triangles-190",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: perspective-triangles",
              "title": "type=perspective-triangles (Tâm và trục thấu xạ Desargues)",
              "summary": "Tìm tâm thấu xạ (center-out/point-out) và trục thấu xạ (axis-out/line-out) của hai tam giác tri1, tri2.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=perspective-triangles, tri1=<tri1>, tri2=<tri2>, point-out=<point-out>, center-out=<center-out>, line-out=<line-out>, axis-out=<axis-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (perspective-triangles)."
                  },
                  {
                    "token": "tri1=<tri1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=perspective-triangles."
                  },
                  {
                    "token": "tri2=<tri2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=perspective-triangles."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=perspective-triangles."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=perspective-triangles."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=perspective-triangles."
                  },
                  {
                    "token": "axis-out=<axis-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=perspective-triangles."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A1, pos={0,3}}\n\\GeoPoint{id=B1, pos={-2,0}}\n\\GeoPoint{id=C1, pos={2,0}}\n\\GeoPoint{id=A2, pos={0.2,1.6}}\n\\GeoPoint{id=B2, pos={-1.1,0.2}}\n\\GeoPoint{id=C2, pos={0.9,-0.2}}\n\\GeoTriangle{id=T1, vertices={A1,B1,C1}}\n\\GeoTriangle{id=T2, vertices={A2,B2,C2}}\n\\GeoSolve{type=perspective-triangles, tri1=T1, tri2=T2, center-out=S, axis-out=Ax}\nTâm thấu xạ: \\GeoPrint{S}.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-isogonal-conjugate-191",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: isogonal-conjugate",
              "title": "type=isogonal-conjugate (Điểm liên hợp đẳng giác)",
              "summary": "Tìm điểm liên hợp đẳng giác của point đối với tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=isogonal-conjugate, point=<point>, triangle=<triangle>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (isogonal-conjugate)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=isogonal-conjugate."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=isogonal-conjugate."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isogonal-conjugate."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isogonal-conjugate."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoPoint{id=P, pos={0.4,1.1}}\n\\GeoSolve{type=isogonal-conjugate, point=P, triangle=T, point-out=Q}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDraw{P,Q}\n  \\GeoAutoLabel{A,B,C,P,Q}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-isotomic-conjugate-192",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: isotomic-conjugate",
              "title": "type=isotomic-conjugate (Điểm liên hợp đẳng cự)",
              "summary": "Tìm điểm liên hợp đẳng cự của point đối với tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=isotomic-conjugate, point=<point>, triangle=<triangle>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (isotomic-conjugate)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=isotomic-conjugate."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=isotomic-conjugate."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isotomic-conjugate."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isotomic-conjugate."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoPoint{id=P, pos={0.5,1.2}}\n\\GeoSolve{type=isotomic-conjugate, point=P, triangle=T, point-out=Q}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDraw{P,Q}\n  \\GeoAutoLabel{A,B,C,P,Q}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-cyclocevian-conjugate-193",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: cyclocevian-conjugate",
              "title": "type=cyclocevian-conjugate (Điểm liên hợp đường tròn Cevian)",
              "summary": "Tìm điểm liên hợp cyclocevian của point đối với tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=cyclocevian-conjugate, point=<point>, triangle=<triangle>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (cyclocevian-conjugate)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=cyclocevian-conjugate."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=cyclocevian-conjugate."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=cyclocevian-conjugate."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=cyclocevian-conjugate."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoPoint{id=P, pos={0.3,1.0}}\n\\GeoSolve{type=cyclocevian-conjugate, point=P, triangle=T, point-out=Q}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDraw{P,Q}\n  \\GeoAutoLabel{A,B,C,P,Q}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-isogonal-line-194",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: isogonal-line",
              "title": "type=isogonal-line (Đường thẳng đẳng giác tại đỉnh)",
              "summary": "Dựng đường thẳng đẳng giác của line qua đỉnh đầu tiên của bộ 3 điểm points={A,B,C}.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=isogonal-line, line=<line>, points=<points>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (isogonal-line)."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=isogonal-line."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=isogonal-line."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isogonal-line."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isogonal-line."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoPoint{id=P, pos={0.4,1.1}}\n\\GeoLine{id=Lp, through={A,P}}\n\\GeoSolve{type=isogonal-line, line=Lp, points={A,B,C}, line-out=Lq}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDraw{Lp,Lq}\n  \\GeoAutoLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-simson-line-195",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: simson-line",
              "title": "type=simson-line (Đường thẳng Simson)",
              "summary": "Dựng đường thẳng Simson ứng với điểm point (trên đường tròn ngoại tiếp) và tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=simson-line, point=<point>, triangle=<triangle>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (simson-line)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=simson-line."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=simson-line."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=simson-line."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=simson-line."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=A, pos={0,2}}\n\\GeoPoint{id=B, pos={-1.732,-1}}\n\\GeoPoint{id=C, pos={1.732,-1}}\n\\GeoPoint{id=P, pos={1.414,1.414}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoSolve{type=simson-line, point=P, triangle=T, line-out=Ls}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawLine[accent]{Ls}\n  \\GeoDraw{P}\n  \\GeoAutoLabel{A,B,C,P}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-steiner-line-196",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: steiner-line",
              "title": "type=steiner-line (Đường thẳng Steiner)",
              "summary": "Dựng đường thẳng Steiner ứng với điểm point trên đường tròn ngoại tiếp tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=steiner-line, point=<point>, triangle=<triangle>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (steiner-line)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=steiner-line."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=steiner-line."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=steiner-line."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=steiner-line."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,2}}\n\\GeoPoint{id=B, pos={-1.732,-1}}\n\\GeoPoint{id=C, pos={1.732,-1}}\n\\GeoPoint{id=P, pos={1.414,1.414}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoSolve{type=steiner-line, point=P, triangle=T, line-out=Lst}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawLine[accent]{Lst}\n  \\GeoDraw{P}\n  \\GeoAutoLabel{A,B,C,P}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-trilinear-polar-197",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: trilinear-polar",
              "title": "type=trilinear-polar (Đường đối cực tam tuyến)",
              "summary": "Dựng đường đối cực tam tuyến (trilinear polar) của điểm point đối với tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=trilinear-polar, point=<point>, triangle=<triangle>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (trilinear-polar)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=trilinear-polar."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=trilinear-polar."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=trilinear-polar."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=trilinear-polar."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoPoint{id=P, pos={0.4,1.1}}\n\\GeoSolve{type=trilinear-polar, point=P, triangle=T, line-out=Ltp}\n\\begin{geofigure}[scale=0.6]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawLine[accent]{Ltp}\n  \\GeoDraw{P}\n  \\GeoAutoLabel{A,B,C,P}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-orthic-axis-198",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: orthic-axis",
              "title": "type=orthic-axis (Trục trực tâm)",
              "summary": "Dựng trục trực tâm (orthic axis) của tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=orthic-axis, triangle=<triangle>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (orthic-axis)."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=orthic-axis."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=orthic-axis."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=orthic-axis."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoSolve{type=orthic-axis, triangle=T, line-out=Loa}\n\\begin{geofigure}[scale=0.55]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawLine[accent]{Loa}\n  \\GeoAutoLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-mixtilinear-circle-199",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: mixtilinear-circle",
              "title": "type=mixtilinear-circle (Đường tròn nội tiếp hỗn hợp)",
              "summary": "Dựng đường tròn mixtilinear ứng với đỉnh vertex=A|B|C của tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=mixtilinear-circle, triangle=<triangle>, vertex=<vertex>, circle-out=<circle-out>, center-out=<center-out>, radius-out=<radius-out>, point-out=<point-out>, touch-out=<touch-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (mixtilinear-circle)."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=mixtilinear-circle."
                  },
                  {
                    "token": "vertex=<vertex>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=mixtilinear-circle."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=mixtilinear-circle."
                  },
                  {
                    "token": "center-out=<center-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=mixtilinear-circle."
                  },
                  {
                    "token": "radius-out=<radius-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=mixtilinear-circle."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=mixtilinear-circle."
                  },
                  {
                    "token": "touch-out=<touch-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=mixtilinear-circle."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=mixtilinear-circle."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoSolve{type=mixtilinear-circle, triangle=T, vertex=A, circle-out=Km}\n\\begin{geofigure}[scale=0.6]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawCircle[accent]{Km}\n  \\GeoAutoLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-polar-line-200",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: polar-line",
              "title": "type=polar-line (Đường đối cực của điểm qua đường tròn)",
              "summary": "Dựng đường đối cực của điểm point đối với đường tròn circle (hoặc mặt cầu sphere).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=polar-line, point=<point>, circle=<circle>, sphere=<sphere>, line-out=<line-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (polar-line)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polar-line."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polar-line."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polar-line."
                  },
                  {
                    "token": "line-out=<line-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=polar-line."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=polar-line."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=P, pos={4,0}}\n\\GeoCircle{id=K, center=O, radius=1.8}\n\\GeoSolve{type=polar-line, point=P, circle=K, line-out=Lp}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,O,P}\n  \\GeoDrawLine[accent]{Lp}\n  \\GeoAutoLabel{O,P}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-pole-point-201",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: pole-point",
              "title": "type=pole-point (Điểm cực của đường thẳng qua đường tròn)",
              "summary": "Tìm điểm cực của đường thẳng line (hoặc line1) đối với đường tròn circle (hoặc mặt cầu sphere).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=pole-point, line=<line>, line1=<line1>, circle=<circle>, sphere=<sphere>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (pole-point)."
                  },
                  {
                    "token": "line=<line>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=pole-point."
                  },
                  {
                    "token": "line1=<line1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=pole-point."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=pole-point."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=pole-point."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=pole-point."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=pole-point."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoCircle{id=K, center=O, radius=1.8}\n\\GeoPoint{id=A, pos={2.5,-2}}\n\\GeoPoint{id=B, pos={2.5,2}}\n\\GeoLine{id=L, through={A,B}}\n\\GeoSolve{type=pole-point, line=L, circle=K, point-out=Q}\n\\begin{geofigure}[scale=0.7]\n  \\GeoDraw{K,L,O,Q}\n  \\GeoAutoLabel{O,Q}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-polar-triangle-202",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: polar-triangle",
              "title": "type=polar-triangle (Tam giác đối cực)",
              "summary": "Dựng tam giác đối cực của tam giác triangle (hoặc of) qua đường tròn circle (hoặc sphere).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=polar-triangle, triangle=<triangle>, of=<of>, circle=<circle>, sphere=<sphere>, triangle-out=<triangle-out>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (polar-triangle)."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polar-triangle."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polar-triangle."
                  },
                  {
                    "token": "circle=<circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polar-triangle."
                  },
                  {
                    "token": "sphere=<sphere>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=polar-triangle."
                  },
                  {
                    "token": "triangle-out=<triangle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=polar-triangle."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoPoint{id=O, pos={0.3,1.0}}\n\\GeoCircle{id=K, center=O, radius=1.6}\n\\GeoSolve{type=polar-triangle, triangle=T, circle=K, triangle-out=Tp}\nTam giác đối cực đã dựng: \\GeoPrint{Tp}.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-isodynamic-203",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: isodynamic1 | isodynamic2",
              "title": "type=isodynamic1 | isodynamic2 (Hai điểm đẳng động)",
              "summary": "Tìm điểm đẳng động thứ nhất (isodynamic1) hoặc thứ hai (isodynamic2) của tam giác triangle.",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=isodynamic, triangle=<triangle>, point-out=<point-out>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (isodynamic)."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=isodynamic."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isodynamic."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=isodynamic."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoSolve{type=isodynamic1, triangle=T, point-out=S1}\n\\GeoSolve{type=isodynamic2, triangle=T, point-out=S2}\n\\begin{geofigure}[scale=0.65]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDraw{S1,S2}\n  \\GeoAutoLabel{A,B,C,S1,S2}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-radical-center-204",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: radical-center",
              "title": "type=radical-center (Tâm đẳng phương của ba đường tròn)",
              "summary": "Tìm tâm đẳng phương và đường tròn trực giao (orthogonal-circle) của ba đường tròn circle1, circle2, circle3 (hoặc circles).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=radical-center, circle1=<circle1>, circle2=<circle2>, circle3=<circle3>, circles=<circles>, points=<points>, orthogonal-circle=<orthogonal-circle>, circle-out=<circle-out>, point-out=<point-out>, out=<out>, into=<into>, id=<id>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (radical-center)."
                  },
                  {
                    "token": "circle1=<circle1>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=radical-center."
                  },
                  {
                    "token": "circle2=<circle2>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=radical-center."
                  },
                  {
                    "token": "circle3=<circle3>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=radical-center."
                  },
                  {
                    "token": "circles=<circles>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=radical-center."
                  },
                  {
                    "token": "points=<points>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=radical-center."
                  },
                  {
                    "token": "orthogonal-circle=<orthogonal-circle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=radical-center."
                  },
                  {
                    "token": "circle-out=<circle-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=radical-center."
                  },
                  {
                    "token": "point-out=<point-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=radical-center."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=radical-center."
                  },
                  {
                    "token": "into=<into>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=radical-center."
                  },
                  {
                    "token": "id=<id>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=radical-center."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O1, pos={0,0}}\n\\GeoPoint{id=O2, pos={3.5,0}}\n\\GeoPoint{id=O3, pos={1.5,3}}\n\\GeoCircle{id=K1, center=O1, radius=1.2}\n\\GeoCircle{id=K2, center=O2, radius=1.0}\n\\GeoCircle{id=K3, center=O3, radius=0.9}\n\\GeoSolve{type=radical-center, circle1=K1, circle2=K2, circle3=K3, point-out=Rc}\n\\begin{geofigure}[scale=0.65]\n  \\GeoDraw{K1,K2,K3,Rc}\n  \\GeoAutoLabel{Rc}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            },
            {
              "id": "geo-compute-cmd-geosolve-barycentric-coords-205",
              "groupId": "geo-compute-grp-12-geosolve-tam-giac-olympiad-cuc-doi-cuc",
              "name": "GeoSolve: barycentric-coords | barycentric",
              "title": "type=barycentric-coords | barycentric (Tọa độ tỉ cự)",
              "summary": "Tính bộ tọa độ tỉ cự của điểm point đối với tam giác triangle (hoặc of/in).",
              "definition": "\\NewDocumentCommand \\GeoSolve { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSolve }\n    \\__fastgeo_sv_reset:\n\n    \\keys_set:nn { fastgeo / solve } {#1}\n    \\__fastgeo_sv_apply_id:\n    \\__fastgeo_geosolve_part_a:\n    \\__fastgeo_geosolve_part_b:\n    \\__fastgeo_ctx_pop:",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_reset:",
                  "targetId": "geo-compute-int-fastgeo-sv-reset-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_sv_apply_id:",
                  "targetId": "geo-compute-int-fastgeo-sv-apply-id-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_a:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-a-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_geosolve_part_b:",
                  "targetId": "geo-compute-int-fastgeo-geosolve-part-b-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_pop:",
                  "targetId": "geo-compute-int-fastgeo-ctx-pop-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoSolve{type=barycentric-coords, point=<point>, triangle=<triangle>, of=<of>, in=<in>, coords-out=<coords-out>, out=<out>, into=<into>}",
                "parameters": [
                  {
                    "token": "type=<type>",
                    "required": true,
                    "description": "Tên bộ giải (barycentric-coords)."
                  },
                  {
                    "token": "point=<point>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=barycentric-coords."
                  },
                  {
                    "token": "triangle=<triangle>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=barycentric-coords."
                  },
                  {
                    "token": "of=<of>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=barycentric-coords."
                  },
                  {
                    "token": "in=<in>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=barycentric-coords."
                  },
                  {
                    "token": "coords-out=<coords-out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=barycentric-coords."
                  },
                  {
                    "token": "out=<out>",
                    "required": false,
                    "description": "Đầu ra (ID) cho type=barycentric-coords."
                  },
                  {
                    "token": "into=<into>",
                    "required": false,
                    "description": "Đầu vào / Tùy chọn cho type=barycentric-coords."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n\\GeoTriangle{id=T, vertices={A,B,C}}\n\\GeoPoint{id=P, pos={0.3,1.0}}\n\\GeoSolve{type=barycentric-coords, point=P, in={A,B,C}, coords-out={bu,bv,bw}}\nTọa độ tỉ cự của $P$: $(\\GeoVal{bu};\\, \\GeoVal{bv};\\, \\GeoVal{bw})$.",
              "previewLatex": "\\texttt{\\textbackslash GeoSolve}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Phân loại theo type của \\GeoSolve (Khai báo tại src/fastgeo.sty)"
            }
          ]
        },
        {
          "id": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
          "name": "13. Truy xuất Giá trị & Tính toán",
          "description": "Nhóm lệnh 13. Truy xuất Giá trị & Tính toán thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geoval-10",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoVal",
              "title": "GeoVal (src/fastgeo.sty)",
              "summary": "Đọc giá trị số của id.attr hoặc scalar id dưới dạng văn bản có thể khai triển.",
              "definition": "\\NewExpandableDocumentCommand \\GeoVal { m }\n  {\n    \\__fastgeo_val_parse:n {#1}\n  }\n\n% \\GeoValP{<id>.<attr>}: the same value, but in parentheses, for use inside expressions.  \\GeoVal{x}^2 is\n% -(0.5^2) when x = -0.5 (the sign is part of the text, not of the number); \\GeoValP{x}^2 is (-0.5)^2 (DG-03 #14,\n% #32).  Use \\GeoVal for printing and \\GeoValP inside \\fp_eval:n, \\GeoCalc, \\GeoNum, \\pgfmathparse...\n\\NewExpandableDocumentCommand \\GeoValP { m }\n  {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_val_parse:n",
                  "targetId": "geo-compute-int-fastgeo-val-parse-n-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoVal{A.x}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoVal}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geovalp-11",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoValP",
              "title": "GeoValP (src/fastgeo.sty)",
              "summary": "Đọc như \\GeoVal, nhưng đặt kết quả trong ngoặc tròn để dùng an toàn trong biểu thức có lũy thừa hoặc dấu âm.",
              "definition": "\\NewExpandableDocumentCommand \\GeoValP { m }\n  {\n    ( \\__fastgeo_val_parse:n {#1} )\n  }\n\n% \\GeoValStrict{<id>.<attr>}: the same value as \\GeoVal, but NOT expandable, so that it can tell you what is wrong:\n% a missing object or attribute is reported (message class chosen by \\GeoSetup{on-error=...}) and the value is\n% undefined (nan).  Use it while debugging, or where a wrong name must not go unnoticed.\n\\NewDocumentCommand \\GeoValStrict { m }\n  {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoValP."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_val_parse:n",
                  "targetId": "geo-compute-int-fastgeo-val-parse-n-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoValP{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoCalc{\\GeoValP{A.x}^2}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoValP}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geovalstrict-12",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoValStrict",
              "title": "GeoValStrict (src/fastgeo.sty)",
              "summary": "Kiểm tra như GeoValCheck rồi in giá trị số dạng văn bản; dữ liệu thiếu được báo và cho nan.",
              "definition": "\\NewDocumentCommand \\GeoValStrict { m }\n  {\n    \\GeoValCheck {#1}\n    \\__fastgeo_val_parse:n {#1}\n  }\n% \\GeoValCheck{<id>.<attr>}: only the check (it prints nothing), for use before an expandable \\GeoVal{...}\n\\NewDocumentCommand \\GeoValCheck { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoValStrict }\n    \\seq_set_split:Nnn \\l_tmpa_seq { . } {#1}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_val_parse:n",
                  "targetId": "geo-compute-int-fastgeo-val-parse-n-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={-0.5,2}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoDistance{id=AB,from=A,to=B}\n\\GeoValCheck{A.x}\\GeoValStrict{A.y}\n\\GeoScopeBegin\n\\GeoPoint{id=tmp,pos={7,7}}\n\\GeoScopeEnd\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoRealize{T_Ha}\n\\GeoClearWorkspace\n\\noindent fastgeo \\GeoVersion, \\GeoVersionDate\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoValStrict}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geovalcheck-13",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoValCheck",
              "title": "GeoValCheck (src/fastgeo.sty)",
              "summary": "Kiểm tra sự tồn tại của đối tượng và thuộc tính, không in kết quả.",
              "definition": "\\NewDocumentCommand \\GeoValCheck { m }\n  {\n    \\__fastgeo_ctx_push:n { GeoValStrict }\n    \\seq_set_split:Nnn \\l_tmpa_seq { . } {#1}\n    \\tl_set:Ne \\l_tmpa_tl { \\tl_trim_spaces:e { \\seq_item:Nn \\l_tmpa_seq { 1 } } }\n    \\int_compare:nNnTF { \\seq_count:N \\l_tmpa_seq } > { 1 }\n      { \\tl_set:Ne \\l_tmpb_tl { \\tl_trim_spaces:e { \\seq_item:Nn \\l_tmpa_seq { 2 } } } }\n      { \\tl_set:Nn \\l_tmpb_tl { value } }\n    % a sub-object of a lean triangle that has not been built yet is built now (this command is not expandable)\n    \\__fastgeo_obj_seen:VF \\l_tmpa_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoValCheck."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoValCheck{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={-0.5,2}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoDistance{id=AB,from=A,to=B}\n\\GeoValCheck{A.x}\\GeoValStrict{A.y}\n\\GeoScopeBegin\n\\GeoPoint{id=tmp,pos={7,7}}\n\\GeoScopeEnd\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoRealize{T_Ha}\n\\GeoClearWorkspace\n\\noindent fastgeo \\GeoVersion, \\GeoVersionDate\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoValCheck}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geotypeof-16",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoTypeOf",
              "title": "GeoTypeOf (src/fastgeo.sty)",
              "summary": "(Expandable) Trả về chuỗi kiểu nội bộ của đối tượng (point, line2d, circle, triangle, conic, arc, sector, ...) hoặc rỗng nếu chưa định nghĩa.",
              "definition": "\\NewExpandableDocumentCommand \\GeoTypeOf { m }\n  { \\__fastgeo_get_type:e {#1} }\n\\NewDocumentCommand \\GeoIfType { m m +m +m }\n  {\n    \\__fastgeo_obj_seen:nTF {#1}\n      {\n        \\tl_set:Ne \\l__fastgeo_ctx_tmp_tl { \\__fastgeo_get_type:e {#1} }\n        \\clist_if_in:nVTF {#2} \\l__fastgeo_ctx_tmp_tl {#3} {#4}\n      }\n      {#4}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTypeOf."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoTypeOf{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoCircle{id=K,center=O,radius=3}\nType of O: \\GeoTypeOf{O}; Type of K: \\GeoTypeOf{K}.",
              "previewLatex": "\\texttt{\\textbackslash GeoTypeOf}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoprint-28",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoPrint",
              "title": "GeoPrint (src/fastgeo.sty)",
              "summary": "In tọa độ, phương trình hoặc trường dữ liệu của đối tượng ở dạng toán học, với định dạng surd, frac, dec, raw.",
              "definition": "\\NewDocumentCommand \\GeoPrint { O{} m o }\n  {\n    \\__fastgeo_ctx_push:n { GeoPrint }\n    \\tl_set:Nn  \\l__fastgeo_pr_format_tl {surd}\n    \\int_set:Nn \\l__fastgeo_pr_prec_int  {4}\n    \\tl_clear:N \\l__fastgeo_pr_fieldkey_tl\n    \\keys_set:nn { fastgeo / print } {#1}\n    \\__fastgeo_split_id_field:n {#2}\n    \\__fastgeo_ctx_id:N \\l__fastgeo_pr_id_tl\n    % Field precedence: <id>.<field>, then field = ..., then the trailing [<field>]",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_split_id_field:n",
                  "targetId": "geo-compute-int-fastgeo-split-id-field-n-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_id:N",
                  "targetId": "geo-compute-int-fastgeo-ctx-id-n-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoPrint",
                "parameters": []
              },
              "exampleCode": "\\GeoSetup{on-error=warning,overwrite=warn,tol=1e-9}\n\\GeoPoint{id=A,pos={1,2}}\n\\GeoPrint{A}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPrint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoget-29",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoGet",
              "title": "GeoGet (src/fastgeo.sty)",
              "summary": "Lấy kết quả đã định dạng và gán vào macro chỉ định bởi into=\\macro; lệnh không trực tiếp in kết quả.",
              "definition": "\\NewDocumentCommand \\GeoGet { m O{} }\n  {\n    \\__fastgeo_ctx_push:n { GeoGet }\n    \\tl_clear:N \\l__fastgeo_get_id_tl\n    \\tl_clear:N \\l__fastgeo_get_field_tl\n    \\tl_set:Nn  \\l__fastgeo_get_format_tl {surd}\n    \\int_set:Nn \\l__fastgeo_get_prec_int  {4}\n    \\tl_clear:N \\l__fastgeo_get_into_tl\n\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoGet{id=A.x,format=dec,precision=2,into=\\result}\n$\\result$\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoGet}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geocalc-31",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoCalc",
              "title": "GeoCalc (src/fastgeo.sty)",
              "summary": "Đánh giá biểu thức l3fp và trả về số dạng văn bản có thể khai triển, tối đa khoảng 16 chữ số có nghĩa.",
              "definition": "\\NewExpandableDocumentCommand \\GeoCalc { m }\n  {\n    \\__fastgeo_nz:e { \\fp_to_tl:n {#1} }\n  }\n\n% \\GeoNum{<arg>} : a number from either\n%   * an object reference  <id>.<attr>  or  <id>  (value of a scalar object) -> same value as \\GeoVal, or\n%   * any l3fp expression, e.g. \\GeoNum{1+2} or \\GeoNum{2*\\GeoVal{T.R}}.\n% It is a reference when the object stores that attribute (or, for the aliases .d/.diam/.diameter, a radius r);\n% otherwise the argument is evaluated as an expression.  (DG-03 #7: it used to accept references only and returned",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoCalc."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoCalc{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\def\\total{0}\n\\GeoSweep{var=\\t,from=0,to=3,step=1}{\\xdef\\total{\\GeoCalc{\\total+\\t}}}\n\\GeoOptimize{var=\\tv,from=0,to=3,steps=30,mode=max,target=M.y,opt-var-out=bestT,opt-val-out=bestY}\n  {\\GeoPoint{id=M,pos={\\tv,3-(\\tv-1)^2}}}\n\\begin{tikzpicture}[scale=0.5]\n\\GeoLocusPlot[red,thick]{var=u,from=0,to=6.2831853,steps=40,point=P,cycle=true,path-out=ell}\n  {\\GeoPoint{id=P,pos={3*cos(\\u),2*sin(\\u)}}}\n\\end{tikzpicture}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoCalc}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geonum-32",
              "groupId": "geo-compute-grp-13-truy-xuat-gia-tri-tinh-toan",
              "name": "\\GeoNum",
              "title": "GeoNum (src/fastgeo.sty)",
              "summary": "Đọc tham chiếu id.attr đã tồn tại hoặc đánh giá đối số như biểu thức l3fp.",
              "definition": "\\NewExpandableDocumentCommand \\GeoNum { m }\n  {\n    \\__fastgeo_num:n {#1}\n  }\n\\cs_new:Npn \\__fastgeo_num:n #1\n  {\n    \\__fastgeo_num_aux:nw {#1} #1 . \\q_stop\n  }\n% #1 = the whole argument, #2 = text before the first dot, #3 = text after it (empty iff there was no dot)\n\\cs_new:Npn \\__fastgeo_num_aux:nw #1 #2 . #3 \\q_stop",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoNum."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_num:n",
                  "targetId": "geo-compute-int-fastgeo-num-n-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_num_aux:nw",
                  "targetId": "geo-compute-int-fastgeo-num-aux-nw-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoNum{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoNum{sqrt(2)}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoNum}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
          "name": "14. Điều kiện Logic & Kiểm chứng Định lý",
          "description": "Nhóm lệnh 14. Điều kiện Logic & Kiểm chứng Định lý thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geoifdefined-14",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfDefined",
              "title": "GeoIfDefined (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi đối tượng tồn tại và các số xác định nó đều hữu hạn (không phải nan, không vô cực); với . , khi thuộc tính đó tồn tại và hữu hạn.",
              "definition": "\\NewDocumentCommand \\GeoIfDefined { m +m +m }\n  {\n    \\seq_set_split:Nnn \\l__fastgeo_ifdef_seq { . } {#1}\n    \\tl_set:Ne \\l__fastgeo_ifdef_id_tl { \\tl_trim_spaces:e { \\seq_item:Nn \\l__fastgeo_ifdef_seq { 1 } } }\n    \\int_compare:nNnTF { \\seq_count:N \\l__fastgeo_ifdef_seq } > { 1 }\n      { \\tl_set:Ne \\l__fastgeo_ifdef_attr_tl { \\tl_trim_spaces:e { \\seq_item:Nn \\l__fastgeo_ifdef_seq { 2 } } } }\n      { \\tl_clear:N \\l__fastgeo_ifdef_attr_tl }\n    % a sub-object of a lean triangle that has not been built yet is built now (as \\GeoValCheck does)\n    \\__fastgeo_obj_seen:VF \\l__fastgeo_ifdef_id_tl\n      { \\use:e { \\__fastgeo_tri_realize_name:n { \\l__fastgeo_ifdef_id_tl } } }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfDefined."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_tri_realize_name:n",
                  "targetId": "geo-compute-int-fastgeo-tri-realize-name-n-113",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfDefined{<id/arg>}{<arg2>}{<arg3>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\n\\GeoLine{id=L1,through={A,B}}\\GeoLine{id=L2,through={A,B}}\n\\GeoPoint{id=X,type=intersection,of={L1,L2}}   % hai đường trùng nhau: X không xác định\n\\GeoIfDefined{A}{A defined}{A undefined}; \\GeoIfDefined{X}{X defined}{X undefined}; \\GeoIfDefined{X.x}{x defined}{x undefined}.",
              "previewLatex": "\\texttt{\\textbackslash GeoIfDefined}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoiftype-17",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfType",
              "title": "GeoIfType (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi kiểu của khớp một trong các kiểu liệt kê trong (vd line2d,line3d).",
              "definition": "\\NewDocumentCommand \\GeoIfType { m m +m +m }\n  {\n    \\__fastgeo_obj_seen:nTF {#1}\n      {\n        \\tl_set:Ne \\l__fastgeo_ctx_tmp_tl { \\__fastgeo_get_type:e {#1} }\n        \\clist_if_in:nVTF {#2} \\l__fastgeo_ctx_tmp_tl {#3} {#4}\n      }\n      {#4}\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfType."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoIfType{<id/arg>}{<arg2>}{<arg3>}{<arg4>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  },
                  {
                    "token": "{<arg4>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 4."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoCircle{id=K,center=O,radius=2}\n\\GeoIfType{K}{circle,sphere}{K là đường tròn/mặt cầu}{Khác}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfType}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifclipactive-22",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfClipActive",
              "title": "GeoIfClipActive (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi \\GeoAutoClip đang hoạt động trong phạm vi hình hiện tại.",
              "definition": "\\NewDocumentCommand \\GeoIfClipActive { +m +m }\n  { \\bool_if:NTF \\l__fastgeo_clip_active_bool {#1} {#2} }\n\\NewExpandableDocumentCommand \\GeoClipVal { m }\n  {\n    \\str_case:nnF {#1}\n      {\n        { xmin } { \\fp_to_decimal:N \\l__fastgeo_clip_bxmin_fp }\n        { ymin } { \\fp_to_decimal:N \\l__fastgeo_clip_bymin_fp }\n        { xmax } { \\fp_to_decimal:N \\l__fastgeo_clip_bxmax_fp }\n        { ymax } { \\fp_to_decimal:N \\l__fastgeo_clip_bymax_fp }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfClipActive."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoIfClipActive{<id/arg>}{<arg2>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={3,2}}\n\\begin{tikzpicture}\n  \\GeoAutoClip{A,B}\n  \\GeoIfClipActive{\\draw[dashed] (\\GeoClipVal{xmin},\\GeoClipVal{ymin}) rectangle (\\GeoClipVal{xmax},\\GeoClipVal{ymax});}{}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfClipActive}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertcollinear-44",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertCollinear",
              "title": "GeoAssertCollinear (src/fastgeo.sty)",
              "summary": "Đo sai số thẳng hàng của ba điểm hoặc nhiều hơn (mỗi điểm sau hai điểm đầu được so với đường thẳng qua hai điểm đó; sai số báo cáo là lớn nhất) và in PASS/FAIL, hoặc lưu kết quả theo các khóa đầu ra.",
              "definition": "\\NewDocumentCommand \\GeoAssertCollinear { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      {\n        \\__fastgeo_assert_arity:nnnnn { GeoAssertCollinear } { 3 } { -1 } { 3 }\n          { \\__fastgeo_assert_variadic:nNN { 2 } \\__fastgeo_assert_collinear_core: \\l__fastgeo_as_obj_c_tl }\n      }\n  }\n\n% \\GeoAssertConcyclic{P1,P2,P3,P4,...}: at least 4 points on one circle (the circle through the first three)",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertCollinear."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_arity:nnnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-arity-nnnnn-45",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_variadic:nNN",
                  "targetId": "geo-compute-int-fastgeo-assert-variadic-nnn-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_collinear_core:",
                  "targetId": "geo-compute-int-fastgeo-assert-collinear-core-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertCollinear",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={0,0}}\n\\GeoPoint{id=B, pos={1,1}}\n\\GeoPoint{id=C, pos={2,2}}\n\\GeoAssertCollinear[print=true]{A,B,C}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertCollinear}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertconcyclic-45",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertConcyclic",
              "title": "GeoAssertConcyclic (src/fastgeo.sty)",
              "summary": "/ bán kính trên các điểm còn lại.",
              "definition": "\\NewDocumentCommand \\GeoAssertConcyclic { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      {\n        \\__fastgeo_assert_arity:nnnnn { GeoAssertConcyclic } { 4 } { -1 } { 4 }\n          { \\__fastgeo_assert_variadic:nNN { 3 } \\__fastgeo_assert_concyclic_core: \\l__fastgeo_as_obj_d_tl }\n      }\n  }\n\n% \\GeoAssertConcurrent{L1,L2,L3,...}: at least 3 lines through one point",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertConcyclic."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_arity:nnnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-arity-nnnnn-45",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_variadic:nNN",
                  "targetId": "geo-compute-int-fastgeo-assert-variadic-nnn-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_concyclic_core:",
                  "targetId": "geo-compute-int-fastgeo-assert-concyclic-core-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertConcyclic",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A, pos={1,0}}\n\\GeoPoint{id=B, pos={0,1}}\n\\GeoPoint{id=C, pos={-1,0}}\n\\GeoPoint{id=D, pos={0,-1}}\n\\GeoAssertConcyclic[print=true]{A,B,C,D}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertConcyclic}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertconcurrent-46",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertConcurrent",
              "title": "GeoAssertConcurrent (src/fastgeo.sty)",
              "summary": "Đo sai số đồng quy của ba đường thẳng hoặc nhiều hơn (giao điểm của hai đường đầu, khoảng cách tới các đường còn lại).",
              "definition": "\\NewDocumentCommand \\GeoAssertConcurrent { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      {\n        \\__fastgeo_assert_arity:nnnnn { GeoAssertConcurrent } { 3 } { -1 } { 3 }\n          { \\__fastgeo_assert_variadic:nNN { 2 } \\__fastgeo_assert_concurrent_core: \\l__fastgeo_as_obj_c_tl }\n      }\n  }\n\n\\NewDocumentCommand \\GeoAssertOrthogonal { O{} m }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertConcurrent."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_arity:nnnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-arity-nnnnn-45",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_variadic:nNN",
                  "targetId": "geo-compute-int-fastgeo-assert-variadic-nnn-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_concurrent_core:",
                  "targetId": "geo-compute-int-fastgeo-assert-concurrent-core-49",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertConcurrent",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=A, pos={1,0}}\n\\GeoPoint{id=B, pos={0,1}}\n\\GeoPoint{id=C, pos={1,1}}\n\\GeoLine{id=L1, through={O,A}}\n\\GeoLine{id=L2, through={O,B}}\n\\GeoLine{id=L3, through={O,C}}\n\\GeoAssertConcurrent[print=true]{L1,L2,L3}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertConcurrent}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertorthogonal-47",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertOrthogonal",
              "title": "GeoAssertOrthogonal (src/fastgeo.sty)",
              "summary": "Đo sai số vuông góc của hai đường thẳng (hoặc hai mặt phẳng, hai vectơ).",
              "definition": "\\NewDocumentCommand \\GeoAssertOrthogonal { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      {\n        \\__fastgeo_assert_arity:nnnnn { GeoAssertOrthogonal } { 2 } { 2 } { 2 }\n          { \\__fastgeo_assert_orthogonal_exec: }\n      }\n  }\n\n\\NewDocumentCommand \\GeoAssertTangent { O{} m }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertOrthogonal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_arity:nnnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-arity-nnnnn-45",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_orthogonal_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-orthogonal-exec-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertOrthogonal",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=A, pos={1,0}}\n\\GeoPoint{id=B, pos={0,1}}\n\\GeoLine{id=Lx, through={O,A}}\n\\GeoLine{id=Ly, through={O,B}}\n\\GeoAssertOrthogonal[print=true]{Lx,Ly}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertOrthogonal}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoasserttangent-48",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertTangent",
              "title": "GeoAssertTangent (src/fastgeo.sty)",
              "summary": "Đo sai số tiếp xúc giữa đường thẳng và đường tròn, hoặc giữa hai đường tròn, rồi in hoặc lưu PASS/FAIL.",
              "definition": "\\NewDocumentCommand \\GeoAssertTangent { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      {\n        \\__fastgeo_assert_arity:nnnnn { GeoAssertTangent } { 2 } { 2 } { 2 }\n          { \\__fastgeo_assert_tangent_exec: }\n      }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertTangent."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_arity:nnnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-arity-nnnnn-45",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_tangent_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-tangent-exec-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertTangent",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=O, pos={0,0}}\n\\GeoPoint{id=A, pos={2,0}}\n\\GeoPoint{id=B, pos={2,3}}\n\\GeoCircle{id=C1, center=O, radius=2}\n\\GeoLine{id=Lt, through={A,B}}\n\\GeoAssertTangent[print=true]{Lt,C1}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertTangent}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertparallel-49",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertParallel",
              "title": "GeoAssertParallel (src/fastgeo.sty)",
              "summary": ")$ với $\\vec u,\\vec v$ là hai vectơ chỉ phương (pháp tuyến).",
              "definition": "\\NewDocumentCommand \\GeoAssertParallel { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertParallel } { 2 } { 2 } { \\__fastgeo_assert_parallel_exec: } }\n  }\n\\NewDocumentCommand \\GeoAssertMidpoint { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertMidpoint } { 3 } { 3 } { \\__fastgeo_assert_midpoint_exec: } }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertParallel."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_parallel_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-parallel-exec-54",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_midpoint_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-midpoint-exec-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertParallel",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={1,2}}\\GeoPoint{id=Q,pos={0,1}}\\GeoPoint{id=R,pos={1,3}}\n\\GeoLine{id=L1,through={O,P}}\\GeoLine{id=L2,through={Q,R}}\n\\GeoAssertParallel{L1,L2}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertParallel}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertmidpoint-50",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertMidpoint",
              "title": "GeoAssertMidpoint (src/fastgeo.sty)",
              "summary": "Kiểm tra $M$ là trung điểm của $AB$.",
              "definition": "\\NewDocumentCommand \\GeoAssertMidpoint { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertMidpoint } { 3 } { 3 } { \\__fastgeo_assert_midpoint_exec: } }\n  }\n\\NewDocumentCommand \\GeoAssertEqualDistances { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertEqualDistances } { 4 } { -1 } { \\__fastgeo_assert_eqdist_exec: } }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertMidpoint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_midpoint_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-midpoint-exec-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_eqdist_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-eqdist-exec-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertMidpoint",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,2}}\\GeoPoint{id=M,pos={2,1}}\n\\GeoAssertMidpoint{M,A,B}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertMidpoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertequaldistances-51",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertEqualDistances",
              "title": "GeoAssertEqualDistances (src/fastgeo.sty)",
              "summary": "/\\max(d_i,d_1)$ (0 khi cả hai bằng 0).",
              "definition": "\\NewDocumentCommand \\GeoAssertEqualDistances { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertEqualDistances } { 4 } { -1 } { \\__fastgeo_assert_eqdist_exec: } }\n  }\n\\NewDocumentCommand \\GeoAssertBisector { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertBisector } { 4 } { 4 } { \\__fastgeo_assert_bisector_exec: } }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertEqualDistances."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_eqdist_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-eqdist-exec-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_bisector_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-bisector-exec-57",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertEqualDistances",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={3,4}}\\GeoPoint{id=Q,pos={5,0}}\\GeoPoint{id=R,pos={0,-5}}\n\\GeoAssertEqualDistances{O,P,O,Q,O,R}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertEqualDistances}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertbisector-52",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertBisector",
              "title": "GeoAssertBisector (src/fastgeo.sty)",
              "summary": "/\\pi$, nên phân giác ngoài cho $1/2$.",
              "definition": "\\NewDocumentCommand \\GeoAssertBisector { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertBisector } { 4 } { 4 } { \\__fastgeo_assert_bisector_exec: } }\n  }\n\\NewDocumentCommand \\GeoAssertSupplementary { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertSupplementary } { 6 } { 6 } { \\__fastgeo_assert_supplementary_exec: } }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertBisector."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_bisector_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-bisector-exec-57",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_supplementary_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-supplementary-exec-58",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertBisector",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={1,0}}\\GeoPoint{id=C,pos={0,1}}\\GeoPoint{id=P,pos={1,1}}\n\\GeoAssertBisector{P,A,B,C}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertBisector}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertsupplementary-53",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertSupplementary",
              "title": "GeoAssertSupplementary (src/fastgeo.sty)",
              "summary": "Kiểm tra $\\angle ABC+\\angle DEF=180^\\circ$ (đỉnh là điểm thứ hai và thứ năm).",
              "definition": "\\NewDocumentCommand \\GeoAssertSupplementary { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertSupplementary } { 6 } { 6 } { \\__fastgeo_assert_supplementary_exec: } }\n  }\n\\NewDocumentCommand \\GeoAssertPower { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertPower } { 3 } { 3 } { \\__fastgeo_assert_power_exec: } }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertSupplementary."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_supplementary_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-supplementary-exec-58",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_power_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-power-exec-59",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertSupplementary",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={1,0}}\\GeoPoint{id=B,pos={0,0}}\\GeoPoint{id=C,pos={0,1}}\n\\GeoPoint{id=D,pos={11,0}}\\GeoPoint{id=E,pos={10,0}}\\GeoPoint{id=F,pos={10,1}}\n\\GeoAssertSupplementary{A,B,C,D,E,F}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertSupplementary}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertpower-54",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertPower",
              "title": "GeoAssertPower (src/fastgeo.sty)",
              "summary": "Kiểm tra phương tích của $P$ đối với đường tròn phẳng $K$ bằng số value: sai số $\\",
              "definition": "\\NewDocumentCommand \\GeoAssertPower { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertPower } { 3 } { 3 } { \\__fastgeo_assert_power_exec: } }\n  }\n\\NewDocumentCommand \\GeoAssertEqualPower { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertEqualPower } { 4 } { 4 } { \\__fastgeo_assert_eqpower_exec: } }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertPower."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_power_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-power-exec-59",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_eqpower_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-eqpower-exec-60",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertPower",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={3,0}}\\GeoCircle{id=K,center=O,radius=2}\n\\GeoAssertPower{P,K,5}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertPower}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertequalpower-55",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertEqualPower",
              "title": "GeoAssertEqualPower (src/fastgeo.sty)",
              "summary": "Kiểm tra phương tích của $P$ đối với $K$ bằng phương tích của $Q$ đối với $L$ (đường tròn phẳng).",
              "definition": "\\NewDocumentCommand \\GeoAssertEqualPower { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertEqualPower } { 4 } { 4 } { \\__fastgeo_assert_eqpower_exec: } }\n  }\n\\NewDocumentCommand \\GeoAssertBetween { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertBetween } { 3 } { 3 } { \\__fastgeo_assert_between_exec: } }\n  }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertEqualPower."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_eqpower_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-eqpower-exec-60",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_between_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-between-exec-61",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertEqualPower",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=O,pos={0,0}}\\GeoPoint{id=P,pos={3,0}}\\GeoPoint{id=Q,pos={0,3}}\\GeoCircle{id=K,center=O,radius=2}\n\\GeoAssertEqualPower{P,K,Q,K}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertEqualPower}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertbetween-56",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertBetween",
              "title": "GeoAssertBetween (src/fastgeo.sty)",
              "summary": "^2,\\,-t,\\,t-1,\\,0)$ với $t=\\vec{AM}\\cdot\\vec{AB}/\\",
              "definition": "\\NewDocumentCommand \\GeoAssertBetween { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertBetween } { 3 } { 3 } { \\__fastgeo_assert_between_exec: } }\n  }\n\n% --- 6.7 Parameter Optimization (\\GeoOptimize) & Smooth Locus Plotter (\\GeoLocusPlot) ---\n\\cs_generate_variant:Nn \\__fastgeo_val_parse:n { e, V }\n\n\\cs_new:Npn \\__fastgeo_clean_name:n #1",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertBetween."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_between_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-between-exec-61",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_val_parse:n",
                  "targetId": "geo-compute-int-fastgeo-val-parse-n-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_clean_name:n",
                  "targetId": "geo-compute-int-fastgeo-clean-name-n-62",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertBetween",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=M,pos={1,0}}\n\\GeoAssertBetween{A,M,B}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertBetween}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifinside-60",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfInside",
              "title": "GeoIfInside (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi điểm $P$ nằm trong tam giác $ABC$: các tọa độ trọng tâm của $P$ đều $\\ge -\\mathrm{tol}$ (biên được tính là trong; với strict=true đòi $>\\mathrm{tol}$).",
              "definition": "\\NewDocumentCommand \\GeoIfInside { O{} m }\n  {\n    \\int_compare:nNnTF { \\clist_count:n {#2} } > { 1 }\n      { \\__fastgeo_ifinside_list {#1} {#2} }\n      { \\__fastgeo_ifinside_pos {#1} {#2} }\n  }\n\\cs_new_protected:Npn \\__fastgeo_assert_inside_exec:\n  {\n    \\__fastgeo_assert_need:n { 4 }\n    \\__fastgeo_ctx_push:n { GeoAssertInside }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfInside."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_inside_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-inside-exec-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_need:n",
                  "targetId": "geo-compute-int-fastgeo-assert-need-n-52",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfInside",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={0,4}}\n\\GeoPoint{id=P,pos={1,1}}\\GeoPoint{id=Q,pos={5,5}}\\GeoPoint{id=E,pos={2,0}}\n\\GeoIfInside{P}{A,B,C}{P inside}{P outside}; \\GeoIfInside{Q}{A,B,C}{Q inside}{Q outside};\n\\GeoIfInside{E}{A,B,C}{E on the edge: inside}{outside};\n\\GeoIfInside[strict=true]{E}{A,B,C}{inside}{E on the edge: not strictly inside}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfInside}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoassertinside-61",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoAssertInside",
              "title": "GeoAssertInside (src/fastgeo.sty)",
              "summary": "Kiểm tra $P$ nằm trong (hoặc trên biên) tam giác $ABC$: sai số là $\\max(0,-\\min\\lambda_i)$ với $\\lambda_i$ là các tọa độ trọng tâm của $P$.",
              "definition": "\\NewDocumentCommand \\GeoAssertInside { O{} m }\n  {\n    \\__fastgeo_assert_dispatch:nnn {#1} {#2}\n      { \\__fastgeo_assert_pos:nnnn { GeoAssertInside } { 4 } { 4 } { \\__fastgeo_assert_inside_exec: } }\n  }\n\n\\bool_if:NT \\l__fastgeo_opt_draw_bool\n  { \\RequirePackage{fastgeo-draw} }\n\n% End of fastgeo.sty",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAssertInside."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_assert_dispatch:nnn",
                  "targetId": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_pos:nnnn",
                  "targetId": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_assert_inside_exec:",
                  "targetId": "geo-compute-int-fastgeo-assert-inside-exec-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAssertInside",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={0,4}}\\GeoPoint{id=P,pos={1,1}}\n\\GeoAssertInside{P,A,B,C}",
              "previewLatex": "\\texttt{\\textbackslash GeoAssertInside}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifthemeson-64",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfThemesOn",
              "title": "GeoIfThemesOn (src/fastgeo.sty)",
              "summary": "(Expandable) Chạy nhánh then khi \\GeoSetup{themes=true} đang bật, ngược lại chạy else.",
              "definition": "\\NewExpandableDocumentCommand \\GeoIfThemesOn { +m +m }\n  { \\bool_if:NTF \\g__fastgeo_themes_bool {#1} {#2} }\n\n\\keys_define:nn { fastgeo / setup }\n  {\n    seed     .code:n = { \\__fastgeo_set_seed:n {#1} },\n    on-error .choices:nn = { warning, error, silent }\n      { \\tl_gset_eq:NN \\g__fastgeo_on_error_tl \\l_keys_choice_tl },\n    overwrite .choices:nn = { allow, warn, error }\n      { \\tl_gset_eq:NN \\g__fastgeo_overwrite_mode_tl \\l_keys_choice_tl },",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfThemesOn."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_set_seed:n",
                  "targetId": "geo-compute-int-fastgeo-set-seed-n-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfThemesOn{<id/arg>}{<arg2>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  }
                ]
              },
              "exampleCode": "\\GeoSetup{themes=false}\n\\GeoIfThemesOn{Themes ON}{Themes OFF}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfThemesOn}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifcollinear-74",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfCollinear",
              "title": "GeoIfCollinear (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi ba điểm thẳng hàng trong dung sai; ngược lại chạy else.",
              "definition": "\\NewDocumentCommand \\GeoIfCollinear { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_collinear { GeoIfCollinear } { 3 } { -1 } { 3 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfConcyclic { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_concyclic { GeoIfConcyclic } { 4 } { -1 } { 4 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfConcurrent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_concurrent { GeoIfConcurrent } { 3 } { -1 } { 3 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfParallel { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_parallel { GeoIfParallel } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfPerpendicular { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_perpendicular { GeoIfPerpendicular } { 2 } { 2 } { 2 } {#2} {#3} {#4} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfCollinear."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_pred_opts:n",
                  "targetId": "geo-compute-int-fastgeo-pred-opts-n-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_pred_variadic:Nnnnnnnn",
                  "targetId": "geo-compute-int-fastgeo-pred-variadic-nnnnnnnn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfCollinear[<keys>]{<id/arg>}{<arg2>}{<arg3>}",
                "parameters": [
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  },
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={1,1}}\\GeoPoint{id=C,pos={2,2.00000002}}\n\\GeoIfCollinear{A,B,C}{collinear}{not collinear}; \\GeoSetupPush \\GeoSetup{tol=1e-3}\\GeoIfCollinear{A,B,C}{collinear}{not collinear}; \\GeoSetupPop \\GeoIfCollinear{A,B,C}{collinear}{not collinear}.",
              "previewLatex": "\\texttt{\\textbackslash GeoIfCollinear}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifconcyclic-75",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfConcyclic",
              "title": "GeoIfConcyclic (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi bốn điểm cùng thuộc một đường tròn trong dung sai.",
              "definition": "\\NewDocumentCommand \\GeoIfConcyclic { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_concyclic { GeoIfConcyclic } { 4 } { -1 } { 4 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfConcurrent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_concurrent { GeoIfConcurrent } { 3 } { -1 } { 3 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfParallel { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_parallel { GeoIfParallel } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfPerpendicular { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_perpendicular { GeoIfPerpendicular } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfTangent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_tangent { GeoIfTangent } { 2 } { 2 } { 2 } {#2} {#3} {#4} }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfConcyclic."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_pred_opts:n",
                  "targetId": "geo-compute-int-fastgeo-pred-opts-n-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_pred_variadic:Nnnnnnnn",
                  "targetId": "geo-compute-int-fastgeo-pred-variadic-nnnnnnnn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfConcyclic[<keys>]{<id/arg>}{<arg2>}{<arg3>}",
                "parameters": [
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  },
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={1,0}}\n\\GeoPoint{id=B,pos={0,1}}\n\\GeoPoint{id=C,pos={-1,0}}\n\\GeoPoint{id=D,pos={0,-1}}\n\\GeoIfConcyclic{A,B,C,D}{Yes}{No}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfConcyclic}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifconcurrent-76",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfConcurrent",
              "title": "GeoIfConcurrent (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi ba đường đồng quy trong dung sai; hai đường trùng và đường thứ ba cũng được tính là đồng quy.",
              "definition": "\\NewDocumentCommand \\GeoIfConcurrent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_concurrent { GeoIfConcurrent } { 3 } { -1 } { 3 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfParallel { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_parallel { GeoIfParallel } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfPerpendicular { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_perpendicular { GeoIfPerpendicular } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfTangent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_tangent { GeoIfTangent } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\n% 7. \\GeoSweep{var = \\t, from = ..., to = ..., step = ...}{<code>}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfConcurrent."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_pred_opts:n",
                  "targetId": "geo-compute-int-fastgeo-pred-opts-n-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_pred_variadic:Nnnnnnnn",
                  "targetId": "geo-compute-int-fastgeo-pred-variadic-nnnnnnnn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfConcurrent[<keys>]{<id/arg>}{<arg2>}{<arg3>}",
                "parameters": [
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  },
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoLine{id=L1,through={A,B}}\n\\GeoLine{id=L2,point=C,parallel-to=L1}\n\\GeoLine{id=L3,point=A,perp-to=L1}\n\\GeoIfConcurrent{L1,L2,L3}{Yes}{No}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfConcurrent}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifparallel-77",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfParallel",
              "title": "GeoIfParallel (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi hai đường song song hoặc trùng nhau trong dung sai.",
              "definition": "\\NewDocumentCommand \\GeoIfParallel { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_parallel { GeoIfParallel } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfPerpendicular { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_perpendicular { GeoIfPerpendicular } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfTangent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_tangent { GeoIfTangent } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\n% 7. \\GeoSweep{var = \\t, from = ..., to = ..., step = ...}{<code>}\n\\NewDocumentCommand \\GeoSweep { m +m }\n  {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfParallel."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_pred_opts:n",
                  "targetId": "geo-compute-int-fastgeo-pred-opts-n-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_pred_variadic:Nnnnnnnn",
                  "targetId": "geo-compute-int-fastgeo-pred-variadic-nnnnnnnn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfParallel[<keys>]{<id/arg>}{<arg2>}{<arg3>}",
                "parameters": [
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  },
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoLine{id=L1,through={A,B}}\n\\GeoLine{id=L2,point=C,parallel-to=L1}\n\\GeoLine{id=L3,point=A,perp-to=L1}\n\\GeoIfParallel{L1,L2}{Yes}{No}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfParallel}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoifperpendicular-78",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfPerpendicular",
              "title": "GeoIfPerpendicular (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi hai đường vuông góc trong dung sai.",
              "definition": "\\NewDocumentCommand \\GeoIfPerpendicular { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_perpendicular { GeoIfPerpendicular } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\\NewDocumentCommand \\GeoIfTangent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_tangent { GeoIfTangent } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\n% 7. \\GeoSweep{var = \\t, from = ..., to = ..., step = ...}{<code>}\n\\NewDocumentCommand \\GeoSweep { m +m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSweep }\n    % every call starts from the defaults (2.3): before, from, to and var of the previous call were kept when a key was left out",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfPerpendicular."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_pred_opts:n",
                  "targetId": "geo-compute-int-fastgeo-pred-opts-n-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_pred_variadic:Nnnnnnnn",
                  "targetId": "geo-compute-int-fastgeo-pred-variadic-nnnnnnnn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfPerpendicular[<keys>]{<id/arg>}{<arg2>}{<arg3>}",
                "parameters": [
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  },
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoLine{id=L1,through={A,B}}\n\\GeoLine{id=L2,point=C,parallel-to=L1}\n\\GeoLine{id=L3,point=A,perp-to=L1}\n\\GeoIfPerpendicular{L1,L3}{Yes}{No}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfPerpendicular}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoiftangent-79",
              "groupId": "geo-compute-grp-14-dieu-kien-logic-kiem-chung-dinh-ly",
              "name": "\\GeoIfTangent",
              "title": "GeoIfTangent (src/fastgeo.sty)",
              "summary": "Chạy nhánh then khi một đường thẳng tiếp xúc một đường tròn trong dung sai.",
              "definition": "\\NewDocumentCommand \\GeoIfTangent { o m m m }\n  { \\__fastgeo_pred_opts:n {#1} \\__fastgeo_pred_variadic:Nnnnnnnn \\__fastgeo_if_tangent { GeoIfTangent } { 2 } { 2 } { 2 } {#2} {#3} {#4} }\n\n% 7. \\GeoSweep{var = \\t, from = ..., to = ..., step = ...}{<code>}\n\\NewDocumentCommand \\GeoSweep { m +m }\n  {\n    \\__fastgeo_ctx_push:n { GeoSweep }\n    % every call starts from the defaults (2.3): before, from, to and var of the previous call were kept when a key was left out\n    \\tl_clear:N \\l__fastgeo_sw_var_tl\n    \\fp_set:Nn \\l__fastgeo_sw_from_fp { 0 }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoIfTangent."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_pred_opts:n",
                  "targetId": "geo-compute-int-fastgeo-pred-opts-n-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_pred_variadic:Nnnnnnnn",
                  "targetId": "geo-compute-int-fastgeo-pred-variadic-nnnnnnnn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoIfTangent[<keys>]{<id/arg>}{<arg2>}{<arg3>}",
                "parameters": [
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  },
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "{<arg3>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 3."
                  }
                ]
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\GeoCircle{id=K,center=A,r=2}\n\\GeoLine{id=L,horizontal=2}\n\\GeoIfTangent{L,K}{Yes}{No}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoIfTangent}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
          "name": "15. Vẽ Tổng hợp, Khung nhìn & Cắt hình",
          "description": "Nhóm lệnh 15. Vẽ Tổng hợp, Khung nhìn & Cắt hình thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geoclipval-23",
              "groupId": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
              "name": "\\GeoClipVal",
              "title": "GeoClipVal (src/fastgeo.sty)",
              "summary": "(Expandable) Đọc biên hộp cắt hiện hành của \\GeoAutoClip theo khóa xmin, ymin, xmax, ymax.",
              "definition": "\\NewExpandableDocumentCommand \\GeoClipVal { m }\n  {\n    \\str_case:nnF {#1}\n      {\n        { xmin } { \\fp_to_decimal:N \\l__fastgeo_clip_bxmin_fp }\n        { ymin } { \\fp_to_decimal:N \\l__fastgeo_clip_bymin_fp }\n        { xmax } { \\fp_to_decimal:N \\l__fastgeo_clip_bxmax_fp }\n        { ymax } { \\fp_to_decimal:N \\l__fastgeo_clip_bymax_fp }\n      }\n      { 0 }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoClipVal."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoClipVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoClipVal{xmin|ymin|xmax|ymax}",
              "previewLatex": "\\texttt{\\textbackslash GeoClipVal}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoautoclip-24",
              "groupId": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
              "name": "\\GeoAutoClip",
              "title": "GeoAutoClip (src/fastgeo.sty)",
              "summary": "(Expandable) Đọc biên hộp cắt hiện hành của \\GeoAutoClip theo khóa xmin, ymin, xmax, ymax.",
              "definition": "\\NewDocumentCommand \\GeoAutoClip { O{} }\n  {\n    \\__fastgeo_autoclip_opt:n {#1}\n  }\n\n\\cs_new_protected:Npn \\__fastgeo_autoclip_opt:n #1\n  {\n    \\tl_set:Nn \\l_tmpa_tl {#1}\n    \\peek_meaning_ignore_spaces:NTF \\c_group_begin_token\n      { \\__fastgeo_autoclip_brace:n }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAutoClip."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_autoclip_opt:n",
                  "targetId": "geo-compute-int-fastgeo-autoclip-opt-n-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_autoclip_brace:n",
                  "targetId": "geo-compute-int-fastgeo-autoclip-brace-n-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAutoClip",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,3}}\n\\begin{tikzpicture}\n  \\GeoAutoClip[padding=1]{A,B}\n  \\node at (2,1.5) {$x \\in [\\GeoClipVal{xmin}, \\GeoClipVal{xmax}]$};\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash GeoAutoClip}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoactivatelayers-26",
              "groupId": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
              "name": "\\GeoActivateLayers",
              "title": "GeoActivateLayers (src/fastgeo.sty)",
              "summary": "Kích hoạt thứ tự lớp TikZ geo-fill, geo-grid, main, geo-main, geo-nodes và các style lớp tương ứng.",
              "definition": "\\NewDocumentCommand \\GeoActivateLayers { }\n  {\n    \\cs_if_exist:NT \\pgfsetlayers\n      {\n        \\pgfsetlayers{geo-fill,geo-grid,main,geo-main,geo-nodes}\n      }\n    % with fastgeo-draw.sty (and themes on) the `geo point` style is the one of the current theme: it is not redefined here\n    \\__fastgeo_themes_if_on:F\n      {\n        \\cs_if_exist:NT \\tikzset",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoActivateLayers."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoActivateLayers",
                "parameters": []
              },
              "exampleCode": "\\GeoActivateLayers",
              "previewLatex": "\\texttt{\\textbackslash GeoActivateLayers}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoexportcoords-30",
              "groupId": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
              "name": "\\GeoExportCoords",
              "title": "GeoExportCoords (src/fastgeo.sty)",
              "summary": "Xuất tọa độ, macro và đường dẫn TikZ cho danh sách đối tượng; các điểm 3D được chiếu lên mặt phẳng theo cấu hình.",
              "definition": "\\NewDocumentCommand \\GeoExportCoords { O{} m }\n  {\n    \\__fastgeo_ctx_push:n { GeoExportCoords }\n    \\tl_set:Nn     \\l__fastgeo_tk_proj_tl      {ortho}\n    \\clist_set:Nn  \\l__fastgeo_tk_view_clist   {65, 25}\n    \\tl_set:Nn     \\l__fastgeo_tk_angle_tl     {45}\n    \\tl_set:Nn     \\l__fastgeo_tk_k_tl         {0.5}\n    \\tl_set:Nn     \\l__fastgeo_tk_scale_tl     {1}\n    \\tl_set:Nn     \\l__fastgeo_tk_dist_tl      {12}\n    \\clist_clear:N \\l__fastgeo_tk_target_clist",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoExportCoords."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_ctx_push:n",
                  "targetId": "geo-compute-int-fastgeo-ctx-push-n-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoExportCoords",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\n\\GeoPoint{id=B,pos={4,0}}\n\\GeoPoint{id=C,pos={1,3}}\n\\GeoPoint{id=P,pos={2,1}}\n\\begin{tikzpicture}\n\\GeoExportCoords{A,B,C,P}\n\\draw (A)--(B)--(C)--cycle;\n\\end{tikzpicture}\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoExportCoords}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoviewport-129",
              "groupId": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
              "name": "\\GeoViewport",
              "title": "GeoViewport (drivers/geodraw-viewport.code.tex)",
              "summary": "padding, padding-x, padding-y, aspect, fit-width, fit-height, label-margin, draw, outlier-factor, outlier-arrows, outlier-style — Thiết lập khung nhìn 2D/3D tự động",
              "definition": "\\NewDocumentCommand \\GeoViewport { O{} m }\n  {\n    \\fp_set:Nn \\l__geodraw_vp_padx_fp { 1.0 }\n    \\fp_set:Nn \\l__geodraw_vp_pady_fp { 1.0 }\n    \\tl_set:Nn \\l__geodraw_vp_aspect_tl { equal }\n    \\fp_set:Nn \\l__geodraw_vp_fitw_fp { \\tl_if_empty:NTF \\l__geodraw_fitw_tl { 0 } { \\dim_to_fp:n { \\l__geodraw_fitw_tl } } }\n    \\fp_set:Nn \\l__geodraw_vp_fith_fp { \\tl_if_empty:NTF \\l__geodraw_fith_tl { 0 } { \\dim_to_fp:n { \\l__geodraw_fith_tl } } }\n    \\fp_set:Nn \\l__geodraw_vp_lmargin_fp { \\dim_to_fp:n { 6mm } }\n    \\bool_set_false:N \\l__geodraw_vp_draw_bool\n    \\fp_zero:N \\l__geodraw_vp_outf_fp",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoViewport."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoViewport",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoViewport[padding=0.6, draw=true]{A,B,C}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawPoint{A,B,C}\n  \\GeoDrawLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoViewport}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-viewport.code.tex"
            },
            {
              "id": "geo-compute-cmd-geogrid-130",
              "groupId": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
              "name": "\\GeoGrid",
              "title": "GeoGrid (drivers/geodraw-viewport.code.tex)",
              "summary": "grid, subgrid, step, x-step, y-step, z-step, x-ticks, axes, axes-3d, x-label, y-label, z-label, origin-label, labels — Vẽ lưới & hệ trục Oxy/Oxyz",
              "definition": "\\NewDocumentCommand \\GeoGrid { O{} }\n  {\n    \\bool_set_true:N  \\l__geodraw_gr_grid_bool\n    \\bool_set_false:N \\l__geodraw_gr_sub_bool\n    \\fp_set:Nn \\l__geodraw_gr_xstep_fp { 1 }\n    \\fp_set:Nn \\l__geodraw_gr_ystep_fp { 1 }\n    \\fp_set:Nn \\l__geodraw_gr_zstep_fp { 1 }\n    \\tl_set:Nn \\l__geodraw_gr_xticks_tl { auto }\n    \\bool_set_true:N \\l__geodraw_gr_axes_bool\n    \\bool_set_eq:NN \\l__geodraw_gr_axes_threed_bool \\l__geodraw_threed_bool",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoGrid."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoGrid",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoViewport[padding=0.6]{A,B,C}\n  \\GeoGrid[grid=true, subgrid=true]\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawPoint{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoGrid}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-viewport.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodraw-148",
              "groupId": "geo-compute-grp-15-ve-tong-hop-khung-nhin-cat-hinh",
              "name": "\\GeoDraw",
              "title": "GeoDraw (drivers/geodraw-dispatch.code.tex)",
              "summary": "Lệnh vẽ đa hình một chạm: tự nhận diện \\GeoTypeOf và điều phối cho 11 kiểu (point, line2d, circle, arc, triangle, ellipse, hyperbola, parabola, sector, segment, annulus).",
              "definition": "\\NewDocumentCommand \\GeoDraw { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\__geodraw_dispatch_all:nn {#1} {#2} }\n      { \\__geodraw_dispatch_all:nn {#3} {#2} }\n  }\n\\cs_new_protected:Npn \\__geodraw_dispatch_all:nn #1#2\n  {\n    \\clist_map_inline:nn {#2}\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDraw."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_dispatch_all:nn",
                  "targetId": "geo-compute-int-geodraw-dispatch-all-nn-146",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDraw",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoTheme{sgk-vietnam}\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoTriangle{id=T, vertices={A,B,C}, centers={circumcenter=O}, circles={circumcircle=K}}\n  \\GeoLine{id=L, through={O,A}}\n  \\GeoViewport[padding=0.8]{A,B,C,K}\n  \\GeoDraw[primary]{T, K}\n  \\GeoDrawLine[auxiliary]{L}\n  \\GeoDrawPoint{A,B,C,O}\n  \\GeoDrawLabel{A,B,C,O}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDraw}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-dispatch.code.tex"
            }
          ]
        },
        {
          "id": "geo-compute-grp-16-ve-diem-duong-thang-da-giac-2d",
          "name": "16. Vẽ Điểm, Đường thẳng & Đa giác 2D",
          "description": "Nhóm lệnh 16. Vẽ Điểm, Đường thẳng & Đa giác 2D thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geodrawline-21",
              "groupId": "geo-compute-grp-16-ve-diem-duong-thang-da-giac-2d",
              "name": "\\GeoDrawLine",
              "title": "GeoDrawLine (src/fastgeo.sty)",
              "summary": "Vẽ đối tượng đường thẳng line2d (length= ) hoặc đoạn kéo dài qua 2 điểm (extend=/overshoot=, legacy).",
              "definition": "\\NewDocumentCommand \\GeoDrawLine { O{} m }\n  {\n    \\fp_set:Nn \\l__fastgeo_mk_overshoot_fp { 0.6 }\n    \\fp_set:Nn \\l__fastgeo_mk_length_fp { 8 }\n    \\tl_set:Ne \\l__fastgeo_mk_style_tl { \\__fastgeo_style:nn { line } { } }\n    \\tl_clear:N \\l__fastgeo_mk_rest_tl\n    \\keys_set_known:nnN { fastgeo / draw line } {#1} \\l__fastgeo_mk_rest_tl\n    \\__fastgeo_mk_merge_rest:NN \\l__fastgeo_mk_style_tl \\l__fastgeo_mk_rest_tl\n\n    \\clist_set:Nn \\l_tmpa_clist {#2}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawLine."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_style:nn",
                  "targetId": "geo-compute-int-fastgeo-style-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_mk_merge_rest:NN",
                  "targetId": "geo-compute-int-fastgeo-mk-merge-rest-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawLine",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3,2}}\n  \\GeoLine{id=L, through={A,B}}\n  \\GeoDrawLine{L}\n  \\GeoDrawPoint{A,B}\n  \\GeoAutoLabel{A,B}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawLine}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geodrawpoint-131",
              "groupId": "geo-compute-grp-16-ve-diem-duong-thang-da-giac-2d",
              "name": "\\GeoDrawPoint",
              "title": "GeoDrawPoint (drivers/geodraw-2d.code.tex)",
              "summary": "num>, mặc định 1.4pt, hỗ trợ role=, bỏ qua nan`).",
              "definition": "\\NewDocumentCommand \\GeoDrawPoint { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_pt_shape_tl { dot }\n    \\tl_set:Nn \\l__geodraw_pt_size_tl { 1.4pt }\n    \\bool_set_false:N \\l__geodraw_pt_lbl_bool\n    \\tl_clear:N \\l__geodraw_pt_lbls_tl\n    \\__geodraw_parse_opts:nn { geodraw / point } {#1}\n\n    \\clist_map_inline:nn {#2}\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawPoint."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawPoint",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoTheme{sgk-vietnam}\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoViewport[padding=0.6]{A,B,C}\n  \\GeoDrawPolygon[auxiliary]{A,B,C}\n  \\GeoDrawPoint{A,B,C}\n  \\GeoDrawLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawPoint}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawsegment-132",
              "groupId": "geo-compute-grp-16-ve-diem-duong-thang-da-giac-2d",
              "name": "\\GeoDrawSegment",
              "title": "GeoDrawSegment (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ đoạn thẳng nối đúng 2 điểm 2D/3D (extend= , overshoot= , role=, hidden).",
              "definition": "\\NewDocumentCommand \\GeoDrawSegment { O{} m }\n  {\n    \\fp_zero:N \\l__geodraw_seg_exta_fp\n    \\fp_zero:N \\l__geodraw_seg_extb_fp\n    \\tl_clear:N \\l__geodraw_seg_lbl_tl\n    \\tl_set:Nn \\l__geodraw_seg_lpos_tl { above }\n    \\bool_set_false:N \\l__geodraw_seg_sloped_bool\n    \\__geodraw_parse_opts:nn { geodraw / segment } {#1}\n\n    \\seq_set_split:Nnn \\l__geodraw_pairs_seq { ; } {#2}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawSegment."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawSegment",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={4,2}}\n  \\GeoViewport[padding=0.6]{A,B}\n  \\GeoDrawSegment[extend=0.4]{A,B}\n  \\GeoDrawPoint{A,B}\n  \\GeoDrawLabel{A,B}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawSegment}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawray-133",
              "groupId": "geo-compute-grp-16-ve-diem-duong-thang-da-giac-2d",
              "name": "\\GeoDrawRay",
              "title": "GeoDrawRay (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ tia từ gốc A qua điểm hướng B với độ dài length= (mặc định 8, hỗ trợ 2D/3D).",
              "definition": "\\NewDocumentCommand \\GeoDrawRay { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_ray_len_tl { auto }\n    \\tl_clear:N \\l__geodraw_ray_lbl_tl\n    \\tl_set:Nn \\l__geodraw_ray_lpos_tl { end }\n    \\__geodraw_parse_opts:nn { geodraw / ray } {#1}\n\n    \\seq_set_split:Nnn \\l__geodraw_pairs_seq { ; } {#2}\n    \\seq_map_inline:Nn \\l__geodraw_pairs_seq\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawRay."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawRay",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=O, pos={0,0}}\n  \\GeoPoint{id=A, pos={3,2}}\n  \\GeoViewport[padding=0.6]{O,A}\n  \\GeoDrawRay[length=4.5]{O,A}\n  \\GeoDrawPoint{O,A}\n  \\GeoDrawLabel{O,A}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawRay}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawvector-134",
              "groupId": "geo-compute-grp-16-ve-diem-duong-thang-da-giac-2d",
              "name": "\\GeoDrawVector",
              "title": "GeoDrawVector (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ mũi tên vector (->) từ 1 vector {V} (gốc (0,0)) hoặc 2 điểm {A,B} (hỗ trợ 2D/3D).",
              "definition": "\\NewDocumentCommand \\GeoDrawVector { O{} m }\n  {\n    \\tl_clear:N \\l__geodraw_vec_lbl_tl\n    \\tl_set:Nn \\l__geodraw_vec_lpos_tl { above }\n    \\__geodraw_parse_opts:nn { geodraw / vector } {#1}\n    \\clist_set:Nn \\l_tmpa_clist {#2}\n    \\int_case:nnF { \\clist_count:N \\l_tmpa_clist }\n      {\n        { 1 }\n          {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawVector."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawVector",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3.5,2}}\n  \\GeoViewport[padding=0.6]{A,B}\n  \\GeoDrawVector{A,B}\n  \\GeoDrawPoint{A,B}\n  \\GeoDrawLabel{A,B}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawVector}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawpolygon-138",
              "groupId": "geo-compute-grp-16-ve-diem-duong-thang-da-giac-2d",
              "name": "\\GeoDrawPolygon",
              "title": "GeoDrawPolygon (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ đa giác khép kín từ 3 điểm 2D/3D trở lên.",
              "definition": "\\NewDocumentCommand \\GeoDrawPolygon { O{} m }\n  {\n    \\bool_set_false:N \\l__geodraw_poly_verts_bool\n    \\tl_clear:N \\l__geodraw_poly_pat_tl\n    \\__geodraw_parse_opts:nn { geodraw / polygon } {#1}\n\n    \\clist_set:Nn \\l_tmpa_clist {#2}\n    \\int_compare:nNnTF { \\clist_count:N \\l_tmpa_clist } = { 1 }\n      {\n        \\GeoIfDefined {#2}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawPolygon."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawPolygon",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3.5,0}}\n  \\GeoPoint{id=C, pos={4,2.5}}\n  \\GeoPoint{id=D, pos={1,3}}\n  \\GeoViewport[padding=0.6]{A,B,C,D}\n  \\GeoDrawPolygon{A,B,C,D}\n  \\GeoDrawPoint{A,B,C,D}\n  \\GeoDrawLabel{A,B,C,D}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawPolygon}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            }
          ]
        },
        {
          "id": "geo-compute-grp-17-ve-duong-tron-cung-conic-quy-tich",
          "name": "17. Vẽ Đường tròn, Cung, Conic & Quỹ tích",
          "description": "Nhóm lệnh 17. Vẽ Đường tròn, Cung, Conic & Quỹ tích thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geodrawcircle-135",
              "groupId": "geo-compute-grp-17-ve-duong-tron-cung-conic-quy-tich",
              "name": "\\GeoDrawCircle",
              "title": "GeoDrawCircle (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ một hoặc nhiều đường tròn phẳng (role=, kiểm tra kiểu bằng \\GeoIfType).",
              "definition": "\\NewDocumentCommand \\GeoDrawCircle { O{} m }\n  {\n    \\bool_set_false:N \\l__geodraw_cir_ctr_bool\n    \\tl_clear:N \\l__geodraw_cir_radang_tl\n    \\tl_clear:N \\l__geodraw_cir_radlbl_tl\n    \\tl_clear:N \\l__geodraw_cir_pat_tl\n    \\__geodraw_parse_opts:nn { geodraw / circle } {#1}\n\n    \\clist_map_inline:nn {#2}\n      {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawCircle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawCircle",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=O, pos={0,0}}\n  \\GeoCircle{id=K, center=O, radius=2}\n  \\GeoViewport[padding=0.5]{K}\n  \\GeoDrawCircle[show-center=true, show-radius=true]{K}\n  \\GeoDrawLabel{O}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawCircle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawarc-136",
              "groupId": "geo-compute-grp-17-ve-duong-tron-cung-conic-quy-tich",
              "name": "\\GeoDrawArc",
              "title": "GeoDrawArc (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ một hoặc nhiều cung tròn phẳng (arc).",
              "definition": "\\NewDocumentCommand \\GeoDrawArc { O{} m }\n  {\n    \\tl_clear:N \\l__geodraw_arc_lbl_tl\n    \\__geodraw_parse_opts:nn { geodraw / arc } {#1}\n    \\clist_map_inline:nn {#2}\n      {\n        \\bool_set_true:N \\l__geodraw_ok_bool\n        \\GeoIfDefined {##1}\n          {\n            \\__geodraw_require_type:nnnn { GeoDrawArc } {##1} { arc } { an~arc }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawArc."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__geodraw_require_type:nnnn",
                  "targetId": "geo-compute-int-geodraw-require-type-nnnn-116",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawArc",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=O, pos={0,0}}\n  \\GeoArc{id=Arc1, center=O, radius=2, start-angle=20, end-angle=140}\n  \\GeoViewport[padding=0.5]{O,Arc1}\n  \\GeoDrawArc{Arc1}\n  \\GeoDrawPoint{O}\n  \\GeoDrawLabel{O}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawArc}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawsector-137",
              "groupId": "geo-compute-grp-17-ve-duong-tron-cung-conic-quy-tich",
              "name": "\\GeoDrawSector",
              "title": "GeoDrawSector (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ trực tiếp miền hình quạt (sector), viên phân (segment) hoặc vành khăn (annulus, even odd rule) kèm tô màu fill.",
              "definition": "\\NewDocumentCommand \\GeoDrawSector { O{} m }\n  {\n    \\tl_clear:N \\l__geodraw_sec_fill_tl\n    \\tl_set:Nn \\l__geodraw_sec_fop_tl { 0.25 }\n    \\tl_clear:N \\l__geodraw_sec_pat_tl\n    \\__geodraw_parse_opts:nn { geodraw / sector } {#1}\n\n    \\tl_if_empty:NT \\l__geodraw_sec_fill_tl\n      { \\tl_set:Ne \\l__geodraw_sec_fill_tl { \\__geodraw_style:n { fill } } }\n    \\tl_set:Ne \\l_tmpa_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawSector."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__geodraw_style:n",
                  "targetId": "geo-compute-int-geodraw-style-n-118",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawSector",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=O, pos={0,0}}\n  \\GeoSector{id=Sec1, type=sector, center=O, radius=2, start-angle=15, end-angle=110}\n  \\GeoViewport[padding=0.5]{O,Sec1}\n  \\GeoDrawSector{Sec1}\n  \\GeoDrawPoint{O}\n  \\GeoDrawLabel{O}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawSector}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawconic-139",
              "groupId": "geo-compute-grp-17-ve-duong-tron-cung-conic-quy-tich",
              "name": "\\GeoDrawConic",
              "title": "GeoDrawConic (drivers/geodraw-2d.code.tex)",
              "summary": "Vẽ trực tiếp ellipse, hyperbola (2 nhánh, domain=-1.8:1.8) hoặc parabola (domain=-4:4, samples=80).",
              "definition": "\\NewDocumentCommand \\GeoDrawConic { O{} m }\n  {\n    \\int_set:Nn \\l__geodraw_con_samples_int { 80 }\n    \\tl_clear:N \\l__geodraw_con_domain_tl\n    \\bool_set_false:N \\l__geodraw_con_foci_bool\n    \\bool_set_false:N \\l__geodraw_con_asym_bool\n    \\bool_set_false:N \\l__geodraw_con_dir_bool\n    \\bool_set_false:N \\l__geodraw_con_axes_bool\n    \\__geodraw_parse_opts:nn { geodraw / conic } {#1}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawConic."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawConic",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.75]\n  \\GeoPoint{id=O, pos={0,0}}\n  \\GeoEllipse{id=E1, center=O, a=3, b=1.8}\n  \\GeoViewport[padding=0.5]{E1}\n  \\GeoDrawConic[show-foci=true, show-axes=true]{E1}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawConic}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawlocus-140",
              "groupId": "geo-compute-grp-17-ve-duong-tron-cung-conic-quy-tich",
              "name": "\\GeoDrawLocus",
              "title": "GeoDrawLocus (drivers/geodraw-2d.code.tex)",
              "summary": "var, from, to, steps, point, cycle, smooth, jump-threshold, show-direction — Vẽ quỹ tích điểm theo biến quét",
              "definition": "\\NewDocumentCommand \\GeoDrawLocus { O{} +m }\n  {\n    \\tl_set:Nn \\l__geodraw_loc_var_tl { t }\n    \\fp_zero:N \\l__geodraw_loc_from_fp\n    \\fp_set:Nn \\l__geodraw_loc_to_fp { 1 }\n    \\int_set:Nn \\l__geodraw_loc_steps_int { 40 }\n    \\tl_clear:N \\l__geodraw_loc_pt_tl\n    \\bool_set_false:N \\l__geodraw_loc_cycle_bool\n    \\bool_set_true:N \\l__geodraw_loc_smooth_bool\n    \\fp_zero:N \\l__geodraw_loc_jump_fp",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawLocus."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoDrawLocus",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={-2,0}}\n  \\GeoPoint{id=B, pos={2,0}}\n  \\GeoViewport[padding=0.8]{A,B}\n  \\GeoGrid[grid=true]\n  \\GeoDrawLocus[var=t, from=0, to=360, steps=48, point=P]{\n    \\GeoPoint{id=P, pos={2*cosd(\\t), 1.4*sind(\\t)}}\n  }\n  \\GeoDrawPoint{A,B}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawLocus}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-2d.code.tex"
            }
          ]
        },
        {
          "id": "geo-compute-grp-18-ve-hinh-hoc-khong-gian-3d",
          "name": "18. Vẽ Hình học Không gian 3D",
          "description": "Nhóm lệnh 18. Vẽ Hình học Không gian 3D thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geodrawplane-141",
              "groupId": "geo-compute-grp-18-ve-hinh-hoc-khong-gian-3d",
              "name": "\\GeoDrawPlane",
              "title": "GeoDrawPlane (drivers/geodraw-3d.code.tex)",
              "summary": "size, center, through, label, label-corner, fill, fill-opacity — Vẽ mặt phẳng 3D kèm ký hiệu góc SGK",
              "definition": "\\NewDocumentCommand \\GeoDrawPlane { O{} m }\n  {\n    \\fp_set:Nn \\l__geodraw_pln_size_fp { 4 }\n    \\tl_clear:N \\l__geodraw_pln_ctr_tl\n    \\tl_clear:N \\l__geodraw_pln_thr_tl\n    \\tl_clear:N \\l__geodraw_pln_lbl_tl\n    \\tl_set:Nn \\l__geodraw_pln_cor_tl { sw }\n    \\tl_clear:N \\l__geodraw_pln_fill_tl\n    \\tl_set:Nn \\l__geodraw_pln_fop_tl { 0.15 }\n    \\__geodraw_parse_opts:nn { geodraw / plane } {#1}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawPlane."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawPlane",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[projection=cavalier, scale=0.8]\n  \\GeoPoint{id=A, pos={-2,-1,0}}\n  \\GeoPoint{id=B, pos={2,-1,0}}\n  \\GeoPoint{id=C, pos={2,2,0}}\n  \\GeoPoint{id=D, pos={-2,2,0}}\n  \\GeoPlane{id=Pl, through={A,B,C}}\n  \\GeoViewport{A,B,C,D}\n  \\GeoDrawPlane[through={A,B,C,D}, label=$(\\alpha)$]{Pl}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawPlane}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-3d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawsphere-142",
              "groupId": "geo-compute-grp-18-ve-hinh-hoc-khong-gian-3d",
              "name": "\\GeoDrawSphere",
              "title": "GeoDrawSphere (drivers/geodraw-3d.code.tex)",
              "summary": "equator, tilt, show-center, show-radius, radius-label, cut-by, shade — Vẽ mặt cầu 3D và giao tuyến mặt phẳng",
              "definition": "\\NewDocumentCommand \\GeoDrawSphere { O{} m }\n  {\n    \\bool_set_true:N  \\l__geodraw_sph_eq_bool\n    \\fp_set:Nn \\l__geodraw_sph_tilt_fp { 18 }\n    \\bool_set_false:N \\l__geodraw_sph_ctr_bool\n    \\tl_clear:N \\l__geodraw_sph_rad_tl\n    \\tl_clear:N \\l__geodraw_sph_radlbl_tl\n    \\tl_clear:N \\l__geodraw_sph_cut_tl\n    \\bool_set_false:N \\l__geodraw_sph_shade_bool\n    \\__geodraw_parse_opts:nn { geodraw / sphere } {#1}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawSphere."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDrawSphere",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[projection=cavalier, scale=0.85]\n  \\GeoPoint{id=O, pos={0,0,0}}\n  \\GeoSphere{id=Sp, center=O, radius=2}\n  \\GeoViewport[padding=0.5]{Sp}\n  \\GeoDrawSphere[equator=true, show-center=true, show-radius=true]{Sp}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawSphere}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-3d.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawsolid-143",
              "groupId": "geo-compute-grp-18-ve-hinh-hoc-khong-gian-3d",
              "name": "\\GeoDrawSolid",
              "title": "GeoDrawSolid (drivers/geodraw-3d.code.tex)",
              "summary": "shape, faces, highlight-face, fill-faces, center, top, apex, radius, show-axis — Vẽ khối đa diện/tròn xoay 3D tự tách nét đứt/liền",
              "definition": "\\NewDocumentCommand \\GeoDrawSolid { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_sol_shape_tl { polyhedron }\n    \\tl_clear:N \\l__geodraw_sol_faces_tl\n    \\tl_clear:N \\l__geodraw_sol_hface_tl\n    \\bool_set_false:N \\l__geodraw_sol_fill_bool\n    \\tl_clear:N \\l__geodraw_sol_ctr_tl\n    \\tl_clear:N \\l__geodraw_sol_top_tl\n    \\tl_clear:N \\l__geodraw_sol_apex_tl\n    \\fp_zero:N \\l__geodraw_sol_rad_fp",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawSolid."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoDrawSolid",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[projection=cavalier, scale=0.85]\n  \\GeoPoint{id=A, pos={-1.5,-1.5,0}}\n  \\GeoPoint{id=B, pos={1.5,-1.5,0}}\n  \\GeoPoint{id=C, pos={1.5,1.5,0}}\n  \\GeoPoint{id=D, pos={-1.5,1.5,0}}\n  \\GeoPoint{id=S, pos={0,0,3}}\n  \\GeoViewport{A,B,C,D,S}\n  \\GeoDrawSolid{faces={{A,B,C,D},{S,A,B},{S,B,C},{S,C,D},{S,D,A}}, highlight-face={A,B,C,D}}\n  \\GeoDrawLabel{A,B,C,D,S}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawSolid}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-3d.code.tex"
            }
          ]
        },
        {
          "id": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
          "name": "19. Nhãn & Ký hiệu Hình học",
          "description": "Nhóm lệnh 19. Nhãn & Ký hiệu Hình học thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geomarkrightangle-18",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoMarkRightAngle",
              "title": "GeoMarkRightAngle (src/fastgeo.sty)",
              "summary": "Vẽ dấu vuông tại điểm giữa của danh sách ba điểm (nhận trực tiếp và size= hỗ trợ đơn vị pt).",
              "definition": "\\NewDocumentCommand \\GeoMarkRightAngle { O{} m }\n  {\n    \\fp_set:Nn \\l__fastgeo_mk_size_fp { 0.22 }\n    \\tl_set:Ne \\l__fastgeo_mk_style_tl { \\__fastgeo_style:nn { right~angle~mark } { } }\n    \\tl_set:Ne \\l__fastgeo_mk_fill_tl { \\__fastgeo_style:nn { fill } { } }\n    \\tl_clear:N \\l__fastgeo_mk_rest_tl\n    \\keys_set_known:nnN { fastgeo / mark right angle } {#1} \\l__fastgeo_mk_rest_tl\n    \\__fastgeo_mk_merge_rest:NN \\l__fastgeo_mk_style_tl \\l__fastgeo_mk_rest_tl\n\n    \\clist_set:Nn \\l_tmpa_clist {#2}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMarkRightAngle."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_style:nn",
                  "targetId": "geo-compute-int-fastgeo-style-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_mk_merge_rest:NN",
                  "targetId": "geo-compute-int-fastgeo-mk-merge-rest-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoMarkRightAngle",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3,0}}\n  \\GeoPoint{id=C, pos={0,2.5}}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoMarkRightAngle{B,A,C}\n  \\GeoAutoLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoMarkRightAngle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geomarkequalsegments-19",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoMarkEqualSegments",
              "title": "GeoMarkEqualSegments (src/fastgeo.sty)",
              "summary": "Vẽ các vạch bằng nhau ở giữa những đoạn lấy theo từng cặp điểm liên tiếp (nhận trực tiếp).",
              "definition": "\\NewDocumentCommand \\GeoMarkEqualSegments { O{} m }\n  {\n    \\int_set:Nn \\l__fastgeo_mk_ticks_int { 1 }\n    \\fp_set:Nn \\l__fastgeo_mk_size_fp { 0.12 }\n    \\fp_set:Nn \\l__fastgeo_mk_gap_fp { 0.05 }\n    \\tl_set:Ne \\l__fastgeo_mk_style_tl { \\__fastgeo_style:nn { equal~tick } { } }\n    \\tl_clear:N \\l__fastgeo_mk_rest_tl\n    \\keys_set_known:nnN { fastgeo / mark equal segments } {#1} \\l__fastgeo_mk_rest_tl\n    \\__fastgeo_mk_merge_rest:NN \\l__fastgeo_mk_style_tl \\l__fastgeo_mk_rest_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMarkEqualSegments."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_style:nn",
                  "targetId": "geo-compute-int-fastgeo-style-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgeo_mk_merge_rest:NN",
                  "targetId": "geo-compute-int-fastgeo-mk-merge-rest-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoMarkEqualSegments",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3,0}}\n  \\GeoPoint{id=C, pos={1.5,2.6}}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoMarkEqualSegments[ticks=2]{A,C,B,C}\n  \\GeoAutoLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoMarkEqualSegments}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geomarkangle-20",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoMarkAngle",
              "title": "GeoMarkAngle (src/fastgeo.sty)",
              "summary": "Vẽ một hoặc nhiều cung đánh dấu góc; điểm ở giữa danh sách là đỉnh (nhận trực tiếp).",
              "definition": "\\NewDocumentCommand \\GeoMarkAngle { O{} m }\n  {\n    \\fp_set:Nn \\l__fastgeo_mk_radius_fp { 0.45 }\n    \\int_set:Nn \\l__fastgeo_mk_arcs_int { 1 }\n    \\fp_set:Nn \\l__fastgeo_mk_gap_fp { 0.06 }\n    \\fp_set:Nn \\l__fastgeo_mk_ecc_fp { 1.45 }\n    \\tl_clear:N \\l__fastgeo_mk_label_tl\n    \\tl_set:Ne \\l__fastgeo_mk_style_tl { \\__fastgeo_style:nn { angle~mark } { } }\n    \\tl_clear:N \\l__fastgeo_mk_lblstyle_tl\n    \\tl_clear:N \\l__fastgeo_mk_rest_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMarkAngle."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_style:nn",
                  "targetId": "geo-compute-int-fastgeo-style-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoMarkAngle",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3,0}}\n  \\GeoPoint{id=C, pos={1,2.2}}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoMarkAngle[arcs=1]{B,A,C}\n  \\GeoAutoLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoMarkAngle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoautolabel-25",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoAutoLabel",
              "title": "GeoAutoLabel (src/fastgeo.sty)",
              "summary": "Tự đặt nhãn điểm bằng lực đẩy (dịch chuyển screen-space bất biến theo scale=, hỗ trợ distance-mode=, labels={...}, trực tiếp).",
              "definition": "\\NewDocumentCommand \\GeoAutoLabel { O{} m }\n  {\n    \\tl_set:Nn \\l__fastgeo_lbl_dist_tl { 3.5mm }\n    \\tl_set:Nn \\l__fastgeo_lbl_dmode_tl { auto }\n    \\prop_clear:N \\l__fastgeo_lbl_custom_prop\n    \\tl_set:Ne \\l__fastgeo_lbl_style_tl { \\__fastgeo_style:nn { point~label } { } }\n    \\bool_set_false:N \\l__fastgeo_lbl_leader_bool\n    \\tl_set:Ne \\l__fastgeo_lbl_ldrstyle_tl { \\__fastgeo_style:nn { leader } { gray!60, thin } }\n    \\clist_clear:N \\l__fastgeo_lbl_avoid_clist\n    \\clist_clear:N \\l__fastgeo_lbl_avoid_circ_clist",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoAutoLabel."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgeo_style:nn",
                  "targetId": "geo-compute-int-fastgeo-style-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoAutoLabel",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3,0}}\n  \\GeoPoint{id=C, pos={1.5,2.4}}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawPoint{A,B,C}\n  \\GeoAutoLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoAutoLabel}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geomarkequal-144",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoMarkEqual",
              "title": "GeoMarkEqual (drivers/geodraw-marks.code.tex)",
              "summary": "circle, ticks, tilt, size, gap` — Đánh dấu các đoạn thẳng bằng nhau",
              "definition": "\\NewDocumentCommand \\GeoMarkEqual { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_eq_mark_tl { tick }\n    \\int_set:Nn \\l__geodraw_eq_ticks_int { 1 }\n    \\tl_set:Nn \\l__geodraw_eq_size_tl { 2.2mm }\n    \\tl_set:Nn \\l__geodraw_eq_gap_tl { 1.1mm }\n    \\fp_zero:N \\l__geodraw_eq_tilt_fp\n    \\__geodraw_parse_opts:nn { geodraw / mark-equal } {#1}\n\n    \\tl_set:Nn \\l_tmpa_tl {#2}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMarkEqual."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoMarkEqual",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={3,0}}\n  \\GeoPoint{id=C, pos={1.5,2.6}}\n  \\GeoViewport[padding=0.6]{A,B,C}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoMarkEqual[mark=tick, ticks=2]{A,C; B,C}\n  \\GeoDrawPoint{A,B,C}\n  \\GeoDrawLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoMarkEqual}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-marks.code.tex"
            },
            {
              "id": "geo-compute-cmd-geomarkparallel-145",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoMarkParallel",
              "title": "GeoMarkParallel (drivers/geodraw-marks.code.tex)",
              "summary": "arrows, pos, size, gap — Đánh dấu mũi tên song song trên hai đường/đoạn",
              "definition": "\\NewDocumentCommand \\GeoMarkParallel { O{} m }\n  {\n    \\int_set:Nn \\l__geodraw_par_arr_int { 1 }\n    \\fp_set:Nn \\l__geodraw_par_pos_fp { 0.5 }\n    \\tl_set:Nn \\l__geodraw_par_size_tl { 2.2mm }\n    \\tl_set:Nn \\l__geodraw_par_gap_tl { 1.2mm }\n    \\__geodraw_parse_opts:nn { geodraw / mark-parallel } {#1}\n\n    \\tl_set:Nn \\l_tmpa_tl {#2}\n    \\tl_replace_all:Nnn \\l_tmpa_tl { ; } { , }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMarkParallel."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoMarkParallel",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={4,0}}\n  \\GeoPoint{id=C, pos={4.8,2.2}}\n  \\GeoPoint{id=D, pos={0.8,2.2}}\n  \\GeoViewport[padding=0.6]{A,B,C,D}\n  \\GeoDrawPolygon{A,B,C,D}\n  \\GeoMarkParallel[arrows=2]{A,B; D,C}\n  \\GeoDrawPoint{A,B,C,D}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoMarkParallel}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-marks.code.tex"
            },
            {
              "id": "geo-compute-cmd-geomarklength-146",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoMarkLength",
              "title": "GeoMarkLength (drivers/geodraw-marks.code.tex)",
              "summary": "label, style, offset, side, sloped — Ghi nhãn độ dài/kích thước song song đoạn thẳng",
              "definition": "\\NewDocumentCommand \\GeoMarkLength { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_len_lbl_tl { auto }\n    \\tl_set:Nn \\l__geodraw_len_sty_tl { dimension }\n    \\tl_set:Nn \\l__geodraw_len_off_tl { 4.5mm }\n    \\tl_set:Nn \\l__geodraw_len_side_tl { right }\n    \\bool_set_true:N \\l__geodraw_len_sloped_bool\n    \\__geodraw_parse_opts:nn { geodraw / mark-length } {#1}\n\n    \\clist_set:Nn \\l_tmpa_clist {#2}",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoMarkLength."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_parse_opts:nn",
                  "targetId": "geo-compute-int-geodraw-parse-opts-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoMarkLength",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoPoint{id=A, pos={0,0}}\n  \\GeoPoint{id=B, pos={4,0}}\n  \\GeoPoint{id=C, pos={2,2.5}}\n  \\GeoViewport[padding=0.7]{A,B,C}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoMarkLength[style=dimension, label=auto]{A,B}\n  \\GeoDrawPoint{A,B,C}\n  \\GeoDrawLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoMarkLength}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-marks.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodrawlabel-147",
              "groupId": "geo-compute-grp-19-nhan-ky-hieu-hinh-hoc",
              "name": "\\GeoDrawLabel",
              "title": "GeoDrawLabel (drivers/geodraw-marks.code.tex)",
              "summary": "Đặt nhãn điểm 2D/3D (pos= , text= , auto=true ủy quyền sang \\GeoAutoLabel kèm auto-avoid=true mặc định).",
              "definition": "\\NewDocumentCommand \\GeoDrawLabel { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_lbl_mode_tl { auto }\n    \\tl_set:Nn \\l__geodraw_lbl_pos_tl { above~right }\n    \\tl_set:Nn \\l__geodraw_lbl_dist_tl { 3.5mm }\n    \\tl_clear:N \\l__geodraw_lbl_text_tl\n    \\bool_set_false:N \\l__geodraw_lbl_halo_bool\n    \\bool_set_true:N \\l__geodraw_lbl_aavoid_bool\n    \\clist_clear:N \\l__geodraw_lbl_avoid_clist\n    \\bool_set_false:N \\l__geodraw_lbl_ldr_bool",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDrawLabel."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoDrawLabel",
                "parameters": []
              },
              "exampleCode": "\\begin{geofigure}[scale=0.85]\n  \\GeoTheme{sgk-vietnam}\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoViewport[padding=0.6]{A,B,C}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawPoint{A,B,C}\n  \\GeoDrawLabel[auto-avoid=true, halo=true]{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDrawLabel}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-marks.code.tex"
            }
          ]
        },
        {
          "id": "geo-compute-grp-20-chu-giai-trinh-bay-ma-nguon",
          "name": "20. Chú giải & Trình bày Mã nguồn",
          "description": "Nhóm lệnh 20. Chú giải & Trình bày Mã nguồn thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geoprintlegend-27",
              "groupId": "geo-compute-grp-20-chu-giai-trinh-bay-ma-nguon",
              "name": "\\GeoPrintLegend",
              "title": "GeoPrintLegend (src/fastgeo.sty)",
              "summary": "In bảng tên, loại và dữ liệu của danh sách đối tượng; có thể tùy chỉnh định dạng số và tiêu đề cột.",
              "definition": "\\NewDocumentCommand \\GeoPrintLegend { O{} m }\n  {\n    \\tl_set:Nn \\l__fastgeo_lg_format_tl {surd}\n    \\int_set:Nn \\l__fastgeo_lg_prec_int {4}\n    \\tl_set:Nn \\l__fastgeo_lg_lang_tl   {en}\n    \\bool_set_true:N \\l__fastgeo_lg_hdr_bool\n    \\tl_set:Nn \\l__fastgeo_lg_align_tl  { c c l }\n    \\tl_clear:N \\l__fastgeo_lg_lbl_obj_tl\n    \\tl_clear:N \\l__fastgeo_lg_lbl_type_tl\n    \\tl_clear:N \\l__fastgeo_lg_lbl_val_tl",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoPrintLegend."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoPrintLegend",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoPrintLegend[format=dec,precision=2]{A,B,C}\n\\GeoLegendBox{A,B,C}\n\\GeoCodeRule\n\\GeoVerbatimSetup\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoPrintLegend}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geocoderule-33",
              "groupId": "geo-compute-grp-20-chu-giai-trinh-bay-ma-nguon",
              "name": "\\GeoCodeRule",
              "title": "GeoCodeRule (src/fastgeo.sty)",
              "summary": "Vẽ đường kẻ ngang dày 0.6pt, mặc định màu gray!40 khi có hỗ trợ màu.",
              "definition": "\\NewDocumentCommand \\GeoCodeRule { O{gray!40} }\n  {\n    \\par\\noindent\n    \\cs_if_exist:NTF \\color\n      { {\\color{#1}\\rule{\\linewidth}{0.6pt}} }\n      { \\rule{\\linewidth}{0.6pt} }\n    \\par\n  }\n\n\\NewDocumentCommand \\GeoVerbatimSetup { }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoCodeRule."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoCodeRule",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoPrintLegend[format=dec,precision=2]{A,B,C}\n\\GeoLegendBox{A,B,C}\n\\GeoCodeRule\n\\GeoVerbatimSetup\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoCodeRule}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geoverbatimsetup-34",
              "groupId": "geo-compute-grp-20-chu-giai-trinh-bay-ma-nguon",
              "name": "\\GeoVerbatimSetup",
              "title": "GeoVerbatimSetup (src/fastgeo.sty)",
              "summary": "Đặt cấu hình fancyvrb với số dòng bên trái, khoảng cách số dòng 6pt và commandchars=none.",
              "definition": "\\NewDocumentCommand \\GeoVerbatimSetup { }\n  {\n    \\cs_if_exist:NT \\fvset\n      {\n        \\fvset{commandchars=none, numbers=left, numbersep=6pt}\n      }\n  }\n\n\\hook_gput_code:nnn { begindocument } { fastgeo / verbatim }\n  {",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoVerbatimSetup."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoVerbatimSetup",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoPrintLegend[format=dec,precision=2]{A,B,C}\n\\GeoLegendBox{A,B,C}\n\\GeoCodeRule\n\\GeoVerbatimSetup\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoVerbatimSetup}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            },
            {
              "id": "geo-compute-cmd-geolegendbox-59",
              "groupId": "geo-compute-grp-20-chu-giai-trinh-bay-ma-nguon",
              "name": "\\GeoLegendBox",
              "title": "GeoLegendBox (src/fastgeo.sty)",
              "summary": "In bảng GeoPrintLegend với cấu hình cột mặc định dành phần lớn bề rộng cho dữ liệu.",
              "definition": "\\NewDocumentCommand \\GeoLegendBox { O{} m }\n  {\n    \\noindent\n    \\GeoPrintLegend[align = { c c >{\\raggedright\\arraybackslash}p{0.62\\linewidth} }, #1]{#2}\n  }\n\n% ==============================================================================\n% 6.8 Constructions added for the IMO examples (plan fix_example_evaluation_03, phase 3)\n% tangent-points, arc-midpoint, segment-segment-intersect, segment-circle-intersect, reflect (a line in a line),\n% parallel-tangents, isogonal-line, angle-copy, line-bisector (all \\GeoSolve types); \\GeoPoint types parallelogram and",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoLegendBox."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GeoLegendBox",
                "parameters": []
              },
              "exampleCode": "\\GeoPoint{id=A,pos={0,0}}\\GeoPoint{id=B,pos={4,0}}\\GeoPoint{id=C,pos={1,3}}\n\\GeoTriangle{id=T,points={A,B,C}}\n\\GeoPrintLegend[format=dec,precision=2]{A,B,C}\n\\GeoLegendBox{A,B,C}\n\\GeoCodeRule\n\\GeoVerbatimSetup\n\\mbox{}",
              "previewLatex": "\\texttt{\\textbackslash GeoLegendBox}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại src/fastgeo.sty"
            }
          ]
        },
        {
          "id": "geo-compute-grp-21-he-thong-theme",
          "name": "21. Hệ thống Theme",
          "description": "Nhóm lệnh 21. Hệ thống Theme thuộc gói fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-cmd-geothemestyle-126",
              "groupId": "geo-compute-grp-21-he-thong-theme",
              "name": "\\GeoThemeStyle",
              "title": "GeoThemeStyle (drivers/geodraw-theme.code.tex)",
              "summary": "(Expandable) Trả về chuỗi tùy chọn TikZ của một phần tử trong theme hiện hành (rơi về default khi themes=false).",
              "definition": "\\NewExpandableDocumentCommand \\GeoThemeStyle { m } { \\__geodraw_style:n {#1} }\n\n\\cs_generate_variant:Nn \\msg_warning:nnnn { nnVn }\n\\cs_new_protected:Npn \\__geodraw_theme_element:n #1\n  {\n    \\str_set:Ne \\l_tmpa_str {#1}\n    \\bool_set_false:N \\l_tmpb_bool\n    \\clist_map_inline:Nn \\c__geodraw_roles_clist\n      { \\str_if_eq:VnT \\l_tmpa_str {##1} { \\bool_set_true:N \\l_tmpb_bool } }\n    \\clist_map_inline:Nn \\c__geodraw_elements_clist",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_style:n",
                  "targetId": "geo-compute-int-geodraw-style-n-118",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__geodraw_theme_element:n",
                  "targetId": "geo-compute-int-geodraw-theme-element-n-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoViewport{A,B,C}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawPoint{A,B,C}\n\\end{geofigure}\n\\par\\noindent Style: \\texttt{\\GeoThemeStyle{primary}}",
              "previewLatex": "\\texttt{\\textbackslash GeoThemeStyle}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-theme.code.tex"
            },
            {
              "id": "geo-compute-cmd-geodefinetheme-127",
              "groupId": "geo-compute-grp-21-he-thong-theme",
              "name": "\\GeoDefineTheme",
              "title": "GeoDefineTheme (drivers/geodraw-theme.code.tex)",
              "summary": "Định nghĩa theme mới (Theme Engine 3 tầng kế thừa primary, hỗ trợ inherits= trên 20 phần tử).",
              "definition": "\\NewDocumentCommand \\GeoDefineTheme { m O{default} m }\n  {\n    \\__geodraw_std_norm_theme:nN {#2} \\l_tmpb_tl\n    \\__geodraw_define_theme:nn {#1} { inherits = \\l_tmpb_tl , #3 }\n  }\n\n\\NewDocumentCommand \\GeoTheme { s m }\n  {\n    \\__geodraw_std_norm_theme:nN {#2} \\l_tmpa_tl\n    \\__geodraw_theme_if_defined:nTF { \\l_tmpa_tl }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_std_norm_theme:nN",
                  "targetId": "geo-compute-int-geodraw-std-norm-theme-nn-122",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__geodraw_define_theme:nn",
                  "targetId": "geo-compute-int-geodraw-define-theme-nn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GeoDefineTheme{my-teal}[sgk-vietnam]{primary={draw=teal, line width=1.2pt}}\n\\begin{geofigure}[scale=0.8]\n  \\GeoTheme{my-teal}\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoViewport{A,B,C}\n  \\GeoDrawPolygon[primary]{A,B,C}\n  \\GeoDrawPoint{A,B,C}\n  \\GeoDrawLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoDefineTheme}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-theme.code.tex"
            },
            {
              "id": "geo-compute-cmd-geotheme-128",
              "groupId": "geo-compute-grp-21-he-thong-theme",
              "name": "\\GeoTheme",
              "title": "GeoTheme (drivers/geodraw-theme.code.tex)",
              "summary": "Kích hoạt theme cho toàn tài liệu (default, exam, textbook, slide, hoặc theme tùy biến).",
              "definition": "\\NewDocumentCommand \\GeoTheme { s m }\n  {\n    \\__geodraw_std_norm_theme:nN {#2} \\l_tmpa_tl\n    \\__geodraw_theme_if_defined:nTF { \\l_tmpa_tl }\n      {\n        \\IfBooleanTF {#1}\n          {\n            \\tl_gset:Ne \\g__geodraw_doc_tl { \\l_tmpa_tl }\n            \\tl_set:Ne  \\l__geodraw_cur_tl { \\l_tmpa_tl }\n          }",
              "packages": [
                {
                  "name": "fastgeo",
                  "purpose": "Gói chính cung cấp lệnh \\GeoTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__geodraw_std_norm_theme:nN",
                  "targetId": "geo-compute-int-geodraw-std-norm-theme-nn-122",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GeoTheme*{<id/arg>}",
                "parameters": [
                  {
                    "token": "*",
                    "required": false,
                    "description": "Cờ sao (*) điều chỉnh phạm vi hoặc chế độ xuất."
                  },
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\begin{geofigure}[scale=0.8]\n  \\GeoTheme{sgk-vietnam}\n  \\GeoPoint{id=A, pos={0,3}}\n\\GeoPoint{id=B, pos={-2,0}}\n\\GeoPoint{id=C, pos={3,0}}\n  \\GeoViewport{A,B,C}\n  \\GeoDraw{A,B,C}\n  \\GeoDrawPolygon{A,B,C}\n  \\GeoDrawLabel{A,B,C}\n\\end{geofigure}",
              "previewLatex": "\\texttt{\\textbackslash GeoTheme}\\;(\\text{gói }\\texttt{fastgeo.sty})",
              "exampleCaption": "Khai báo tại drivers/geodraw-theme.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của GeoCompute.",
      "groups": [
        {
          "id": "geo-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong GeoCompute/src/ và GeoCompute/drivers/.",
          "commands": [
            {
              "id": "geo-compute-int-fastgeo-build-hypersphere-nn-1",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_build_hypersphere:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_build_hypersphere:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-circle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_build_hypersphere:nn #1 #2\n  {\n    \\__fastgeo_build_hypersphere_part_a:\n\n    \\keys_set:nn { fastgeo / hypersphere } {#2}\n    \\__fastgeo_build_hypersphere_part_b:\n\n    % Apollonius, Tangency & Mixtilinear Dispatches",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_build_hypersphere:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_build_hypersphere:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_build\\_hypersphere:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-circle.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-fp-ref-nn-5",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_fp_ref:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_fp_ref:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_fp_ref:nn #1 #2\n  {\n    \\fp_if_exist:cTF { g_fastgeo_obj_ #1 _ #2 _fp }\n      { \\use:c { g_fastgeo_obj_ #1 _ #2 _fp } }\n      {\n        \\fp_if_exist:cTF { g_fastgeo_obj_ \\__fastgeo_sanitize_id:n {#1} _ #2 _fp }\n          { \\use:c { g_fastgeo_obj_ \\__fastgeo_sanitize_id:n {#1} _ #2 _fp } }\n          { \\__fastgeo_missing_fp:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_fp_ref:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_fp_ref:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_fp\\_ref:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-val-parse-n-6",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_val_parse:n",
              "title": "Hàm lõi expl3: \\__fastgeo_val_parse:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_val_parse:n #1\n  {\n    \\__fastgeo_val_split:w #1 . \\q_stop\n  }\n\n\\cs_new:Npn \\__fastgeo_val_split:w #1 . #2 \\q_stop\n  {\n    \\tl_if_empty:nTF {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_val_parse:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_val_parse:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_val\\_parse:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-rv-number-n-7",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_rv_number:N",
              "title": "Hàm lõi expl3: \\__fastgeo_rv_number:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_rv_number:N #1\n  { \\int_eval:n { \\__fastgeo_rv_item:Nn #1 { 1 } * 1000000 + \\__fastgeo_rv_item:Nn #1 { 2 } * 1000 + \\__fastgeo_rv_item:Nn #1 { 3 } } }\n\\NewDocumentCommand \\GeoRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__fastgeo_rv_req_seq { . } {#1}\n    \\tl_set:Ne \\l__fastgeo_rv_tmp_tl { \\GeoVersion }\n    \\seq_set_split:NnV \\l__fastgeo_rv_cur_seq { . } \\l__fastgeo_rv_tmp_tl\n    \\int_compare:nNnT { \\__fastgeo_rv_number:N \\l__fastgeo_rv_req_seq } > { \\__fastgeo_rv_number:N \\l__fastgeo_rv_cur_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_rv_number:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_rv_number:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_rv\\_number:N}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-ctx-push-n-8",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_ctx_push:n",
              "title": "Hàm lõi expl3: \\__fastgeo_ctx_push:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_ctx_push:n #1\n  {\n    \\seq_put_left:Ne \\l__fastgeo_ctx_seq\n      { { \\exp_not:V \\l__fastgeo_cmd_tl } { \\exp_not:V \\l__fastgeo_cur_id_tl } }\n    \\tl_set:Nn \\l__fastgeo_cmd_tl {#1}\n    \\tl_clear:N \\l__fastgeo_cur_id_tl\n  }\n\\cs_new_protected:Npn \\__fastgeo_ctx_id:N #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_ctx_push:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_ctx_push:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_ctx\\_push:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-ctx-id-n-9",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_ctx_id:N",
              "title": "Hàm lõi expl3: \\__fastgeo_ctx_id:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_ctx_id:N #1\n  { \\tl_set_eq:NN \\l__fastgeo_cur_id_tl #1 }\n\\cs_new_protected:Npn \\__fastgeo_ctx_pop:\n  {\n    \\seq_pop_left:NNT \\l__fastgeo_ctx_seq \\l__fastgeo_ctx_tmp_tl\n      { \\exp_after:wN \\__fastgeo_ctx_restore:nn \\l__fastgeo_ctx_tmp_tl }\n    \\bool_lazy_and:nnT\n      { \\l__fastgeo_fp_quiet_bool } { \\seq_if_empty_p:N \\l__fastgeo_ctx_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_ctx_id:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_ctx_id:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_ctx\\_id:N}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-ctx-pop-10",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_ctx_pop:",
              "title": "Hàm lõi expl3: \\__fastgeo_ctx_pop:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_ctx_pop:\n  {\n    \\seq_pop_left:NNT \\l__fastgeo_ctx_seq \\l__fastgeo_ctx_tmp_tl\n      { \\exp_after:wN \\__fastgeo_ctx_restore:nn \\l__fastgeo_ctx_tmp_tl }\n    \\bool_lazy_and:nnT\n      { \\l__fastgeo_fp_quiet_bool } { \\seq_if_empty_p:N \\l__fastgeo_ctx_seq }\n      {\n        \\fp_trap:nn { invalid_operation } { error }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_ctx_pop:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_ctx_pop:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_ctx\\_pop:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-require-id-n-11",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_require_id:N",
              "title": "Hàm lõi expl3: \\__fastgeo_require_id:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_require_id:N #1\n  { \\tl_if_blank:VT #1 { \\__fastgeo_issue:nnn { missing-id } { } { } } }\n\\cs_new_protected:Npn \\__fastgeo_require_obj:n #1\n  {\n    \\tl_if_blank:nF {#1}\n      {\n        \\cs_if_exist:cTF { g__fastgeo_seen_ \\tl_trim_spaces:e { \\tl_to_str:e {#1} } _tl }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_require_id:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_require_id:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_require\\_id:N}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-require-objs-n-12",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_require_objs:n",
              "title": "Hàm lõi expl3: \\__fastgeo_require_objs:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-core.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_require_objs:n #1\n  {\n    \\clist_map_inline:nn {#1}\n      { \\clist_map_inline:on {##1} { \\__fastgeo_require_obj:n {####1} } }\n  }\n% Type check (phase 2).  The kind of an object is stored as its \"type\": point, line2d, line3d, circle, sphere,\n% plane, triangle, arc, scalar.  \\__fastgeo_type_if_ok:nnTF {id} {comma list of acceptable kinds} is true when the\n% object exists and has one of these kinds.  Otherwise it reports the problem and is false.  Objects without a",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_require_objs:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_require_objs:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_require\\_objs:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-core.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-mk-merge-rest-nn-13",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_mk_merge_rest:NN",
              "title": "Hàm lõi expl3: \\__fastgeo_mk_merge_rest:NN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-draw.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_mk_merge_rest:NN #1 #2\n  {\n    \\tl_if_empty:NF #2\n      {\n        \\tl_if_empty:NTF #1\n          { \\tl_set_eq:NN #1 #2 }\n          { \\tl_put_right:Nn #1 { , } \\tl_put_right:NV #1 #2 }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_mk_merge_rest:NN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_mk_merge_rest:NN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_mk\\_merge\\_rest:NN}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-autoclip-opt-n-20",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_autoclip_opt:n",
              "title": "Hàm lõi expl3: \\__fastgeo_autoclip_opt:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-draw.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_autoclip_opt:n #1\n  {\n    \\tl_set:Nn \\l_tmpa_tl {#1}\n    \\peek_meaning_ignore_spaces:NTF \\c_group_begin_token\n      { \\__fastgeo_autoclip_brace:n }\n      { \\__fastgeo_autoclip_execute:Vn \\l_tmpa_tl { } }\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_autoclip_opt:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_autoclip_opt:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_autoclip\\_opt:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-autoclip-brace-n-21",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_autoclip_brace:n",
              "title": "Hàm lõi expl3: \\__fastgeo_autoclip_brace:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-draw.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_autoclip_brace:n #1\n  {\n    \\__fastgeo_autoclip_execute:Vn \\l_tmpa_tl {#1}\n  }\n\n% Keys added in phase 5 of the plan fix_example_evaluation_03 (D4):\n%   fit-width = <dim>, fit-height = <dim>: set the unit of the picture (x and y) so that the clipped box has that width (height); with\n%       both, the smaller unit is used, so the box fits in the rectangle.  Set before anything is drawn: what was drawn earlier keeps its scale.",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_autoclip_brace:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_autoclip_brace:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_autoclip\\_brace:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-split-id-field-n-23",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_split_id_field:n",
              "title": "Hàm lõi expl3: \\__fastgeo_split_id_field:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-export.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_split_id_field:n #1\n  {\n    \\seq_set_split:Nnx \\l__fastgeo_tmpa_seq { . } { \\tl_trim_spaces:e {#1} }\n    \\int_compare:nNnTF { \\seq_count:N \\l__fastgeo_tmpa_seq } > { 1 }\n      {\n        \\tl_set:Nx \\l__fastgeo_pr_id_tl    { \\tl_trim_spaces:e { \\tl_to_str:e { \\seq_item:Nn \\l__fastgeo_tmpa_seq {1} } } }\n        \\tl_set:Nx \\l__fastgeo_pr_field_tl { \\tl_trim_spaces:e { \\seq_item:Nn \\l__fastgeo_tmpa_seq {2} } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_split_id_field:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_split_id_field:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_split\\_id\\_field:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-export.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-num-n-27",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_num:n",
              "title": "Hàm lõi expl3: \\__fastgeo_num:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_num:n #1\n  {\n    \\__fastgeo_num_aux:nw {#1} #1 . \\q_stop\n  }\n% #1 = the whole argument, #2 = text before the first dot, #3 = text after it (empty iff there was no dot)\n\\cs_new:Npn \\__fastgeo_num_aux:nw #1 #2 . #3 \\q_stop\n  {\n    \\tl_if_empty:nTF {#3}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_num:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_num:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_num:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-num-aux-nw-28",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_num_aux:nw",
              "title": "Hàm lõi expl3: \\__fastgeo_num_aux:nw",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_num_aux:nw #1 #2 . #3 \\q_stop\n  {\n    \\tl_if_empty:nTF {#3}\n      { \\__fastgeo_num_try:nnn {#1} {#2} { value } }\n      { \\__fastgeo_num_dot:nnw {#1} #2 . #3 \\q_stop }\n  }\n% #3 (after splitting off the first dot) is \"<attr> .\" because of the sentinel dot added in \\__fastgeo_num:n\n\\cs_new:Npn \\__fastgeo_num_dot:nnw #1 #2 . #3 . \\q_stop",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_num_aux:nw",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_num_aux:nw",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_num\\_aux:nw}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-kv-point-reflect-nn-30",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_kv_point_reflect:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_kv_point_reflect:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_kv_point_reflect:nn #1 #2\n  {\n    \\__fastgeo_cons_parse:nn {#1} {#2}\n    \\__fastgeo_cons_need_tl:Nnn \\l__fastgeo_cons_id_tl { GeoPointReflect } { id }\n    \\__fastgeo_cons_need_tl:Nnn \\l__fastgeo_cons_point_tl { GeoPointReflect } { point }\n    \\__fastgeo_cons_need_tl:Nnn \\l__fastgeo_cons_across_tl { GeoPointReflect } { across }\n    \\bool_if:NT \\l__fastgeo_cons_ok_bool\n      { \\__fastgeo_cmd_point_reflect:VVV \\l__fastgeo_cons_id_tl \\l__fastgeo_cons_point_tl \\l__fastgeo_cons_across_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_kv_point_reflect:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_kv_point_reflect:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_kv\\_point\\_reflect:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-kv-perp-line-nn-31",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_kv_perp_line:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_kv_perp_line:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_kv_perp_line:nn #1 #2\n  {\n    \\__fastgeo_cons_parse:nn {#1} {#2}\n    \\__fastgeo_cons_need_tl:Nnn \\l__fastgeo_cons_id_tl { GeoPerpendicularLineFromPoints } { id }\n    \\__fastgeo_cons_need_tl:Nnn \\l__fastgeo_cons_through_tl { GeoPerpendicularLineFromPoints } { through }\n    \\__fastgeo_cons_need_list:Nnnn \\l__fastgeo_cons_perp_clist { GeoPerpendicularLineFromPoints } { perpendicular-to } { 2 }\n    \\bool_if:NT \\l__fastgeo_cons_ok_bool\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_kv_perp_line:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_kv_perp_line:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_kv\\_perp\\_line:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-kv-circumcenter-nn-32",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_kv_circumcenter:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_kv_circumcenter:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_kv_circumcenter:nn #1 #2\n  {\n    \\__fastgeo_cons_parse:nn {#1} {#2}\n    \\__fastgeo_cons_of_three:n { GeoCircumcenterFromPoints }\n    \\bool_if:NT \\l__fastgeo_cons_ok_bool\n      {\n        \\tl_set:Nx \\l__fastgeo_cons_ta_tl { \\l__fastgeo_cons_a_tl , \\l__fastgeo_cons_b_tl , \\l__fastgeo_cons_c_tl }\n        \\__fastgeo_cmd_circumcenter_dispatch:VVV \\l__fastgeo_cons_id_tl \\l__fastgeo_cons_radius_tl \\l__fastgeo_cons_ta_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_kv_circumcenter:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_kv_circumcenter:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_kv\\_circumcenter:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-kv-orthocenter-nn-33",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_kv_orthocenter:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_kv_orthocenter:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_kv_orthocenter:nn #1 #2\n  {\n    \\__fastgeo_cons_parse:nn {#1} {#2}\n    \\__fastgeo_cons_of_three:n { GeoOrthocenter }\n    \\bool_if:NT \\l__fastgeo_cons_ok_bool\n      { \\__fastgeo_cmd_orthocenter:VVVV \\l__fastgeo_cons_id_tl \\l__fastgeo_cons_a_tl \\l__fastgeo_cons_b_tl \\l__fastgeo_cons_c_tl }\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_kv_orthocenter:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_kv_orthocenter:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_kv\\_orthocenter:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-kv-bisector-nn-34",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_kv_bisector:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_kv_bisector:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_kv_bisector:nn #1 #2\n  {\n    \\__fastgeo_kv_bisector_aux:nnn { GeoAngleBisector } {#1} {#2}\n    \\bool_if:NT \\l__fastgeo_cons_ok_bool\n      {\n        \\__fastgeo_cmd_bisector:VVVVV \\l__fastgeo_cons_id_tl \\l__fastgeo_cons_foot_tl\n          \\l__fastgeo_cons_vertex_tl \\l__fastgeo_cons_a_tl \\l__fastgeo_cons_b_tl\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_kv_bisector:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_kv_bisector:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_kv\\_bisector:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-kv-bisector-ex-nn-35",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_kv_bisector_ex:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_kv_bisector_ex:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_kv_bisector_ex:nn #1 #2\n  {\n    \\__fastgeo_kv_bisector_aux:nnn { GeoAngleBisectorEx } {#1} {#2}\n    \\bool_if:NT \\l__fastgeo_cons_ok_bool\n      {\n        \\__fastgeo_cmd_bisector_ex:VVVVV \\l__fastgeo_cons_id_tl \\l__fastgeo_cons_foot_tl\n          \\l__fastgeo_cons_vertex_tl \\l__fastgeo_cons_a_tl \\l__fastgeo_cons_b_tl\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_kv_bisector_ex:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_kv_bisector_ex:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_kv\\_bisector\\_ex:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-kv-incenter-contacts-nn-36",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_kv_incenter_contacts:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_kv_incenter_contacts:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_kv_incenter_contacts:nn #1 #2\n  {\n    \\__fastgeo_cons_parse:nn {#1} {#2}\n    \\__fastgeo_cons_of_three:n { GeoIncenterAndContacts }\n    \\bool_if:NT \\l__fastgeo_cons_ok_bool\n      {\n        \\clist_if_empty:NTF \\l__fastgeo_cons_contacts_clist\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_kv_incenter_contacts:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_kv_incenter_contacts:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_kv\\_incenter\\_contacts:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-register-core-construction-macros-37",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_register_core_construction_macros:",
              "title": "Hàm lõi expl3: \\__fastgeo_register_core_construction_macros:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_register_core_construction_macros:\n  {\n    \\cs_if_exist:NF \\GeoMidpoint\n      {\n        % \\GeoMidpoint{id=M, points={A,B}} / \\GeoMidpoint[points={A,B}]{id=M} (key-value only)\n        \\NewDocumentCommand \\GeoMidpoint { O{} m }\n          { \\GeoPoint{ type = midpoint, ##1, ##2 } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_register_core_construction_macros:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_register_core_construction_macros:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_register\\_core\\_construction\\_macros:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-calc-angle-42",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_calc_angle:",
              "title": "Hàm lõi expl3: \\__fastgeo_calc_angle:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_calc_angle:\n  {\n    \\bool_lazy_or:nnTF\n      { \\int_compare_p:nNn { \\clist_count:N \\l__fastgeo_metric_pts_clist } = { 2 } }\n      {\n        \\bool_lazy_and_p:nn\n          { ! \\tl_if_empty_p:N \\l__fastgeo_metric_raya_tl }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_calc_angle:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_calc_angle:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_calc\\_angle:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-dispatch-nnn-44",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_dispatch:nnn",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_dispatch:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_dispatch:nnn #1 #2 #3\n  {\n    \\clist_clear:N \\l__fastgeo_as_pts_clist\n    \\tl_clear:N \\l__fastgeo_as_obj_a_tl\n    \\tl_clear:N \\l__fastgeo_as_obj_b_tl\n    \\tl_clear:N \\l__fastgeo_as_obj_c_tl\n    \\tl_clear:N \\l__fastgeo_as_obj_d_tl\n    \\keys_set:nn { fastgeo / assert }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_dispatch:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_dispatch:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_dispatch:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-arity-nnnnn-45",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_arity:nnnnn",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_arity:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_arity:nnnnn #1 #2 #3 #4 #5\n  {\n    \\clist_if_empty:NTF \\l__fastgeo_as_pts_clist\n      { #5 }\n      {\n        \\int_set:Nn \\l__fastgeo_as_n_int { \\clist_count:N \\l__fastgeo_as_pts_clist }\n        \\bool_lazy_or:nnTF\n          { \\int_compare_p:nNn { \\l__fastgeo_as_n_int } < {#2} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_arity:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_arity:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_arity:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-variadic-nnn-46",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_variadic:nNN",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_variadic:nNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_variadic:nNN #1 #2 #3\n  {\n    \\clist_if_empty:NTF \\l__fastgeo_as_pts_clist\n      {\n        #2\n        \\fp_set_eq:NN \\l__fastgeo_as_max_fp \\l_tmpa_fp\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_variadic:nNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_variadic:nNN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_variadic:nNN}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-collinear-core-47",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_collinear_core:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_collinear_core:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_collinear_core:\n  {\n    \\__fastgeo_require_objs:n { \\l__fastgeo_as_obj_a_tl, \\l__fastgeo_as_obj_b_tl, \\l__fastgeo_as_obj_c_tl }\n\n    \\fp_set:Nn \\l_tmpa_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_b_tl } {x} - \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_a_tl } {x} }\n    \\fp_set:Nn \\l_tmpb_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_b_tl } {y} - \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_a_tl } {y} }\n    \\fp_set:Nn \\l_tmpc_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_c_tl } {x} - \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_a_tl } {x} }\n    \\fp_set:Nn \\l_tmpd_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_c_tl } {y} - \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_a_tl } {y} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_collinear_core:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_collinear_core:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_collinear\\_core:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-concyclic-core-48",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_concyclic_core:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_concyclic_core:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_concyclic_core:\n  {\n    \\__fastgeo_require_objs:n { \\l__fastgeo_as_obj_a_tl, \\l__fastgeo_as_obj_b_tl, \\l__fastgeo_as_obj_c_tl, \\l__fastgeo_as_obj_d_tl }\n\n    \\__fastgeo_cmd_circumcenter:nnnnn { __fg_tmp_as_O } { __fg_tmp_as_R }\n      { \\l__fastgeo_as_obj_a_tl } { \\l__fastgeo_as_obj_b_tl } { \\l__fastgeo_as_obj_c_tl }\n    \\fp_set:Nn \\l_tmpb_fp { \\__fastgeo_fp_ref:nn { __fg_tmp_as_R } {value} }\n    \\fp_compare:nNnTF { \\l_tmpb_fp } < { 1e-12 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_concyclic_core:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_concyclic_core:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_concyclic\\_core:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-concurrent-core-49",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_concurrent_core:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_concurrent_core:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_concurrent_core:\n  {\n    \\__fastgeo_require_objs:n { \\l__fastgeo_as_obj_a_tl, \\l__fastgeo_as_obj_b_tl, \\l__fastgeo_as_obj_c_tl }\n\n    \\fp_set:Nn \\l__fastgeo_math_ka_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_a_tl } {a} }\n    \\fp_set:Nn \\l__fastgeo_math_kb_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_a_tl } {b} }\n    \\fp_set:Nn \\l__fastgeo_math_kc_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_as_obj_a_tl } {c} }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_concurrent_core:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_concurrent_core:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_concurrent\\_core:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-orthogonal-exec-50",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_orthogonal_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_orthogonal_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_orthogonal_exec:\n  {\n    \\clist_if_empty:NF \\l__fastgeo_as_pts_clist\n      {\n        \\tl_set:Nx \\l__fastgeo_as_obj_a_tl { \\clist_item:Nn \\l__fastgeo_as_pts_clist {1} }\n        \\tl_set:Nx \\l__fastgeo_as_obj_b_tl { \\clist_item:Nn \\l__fastgeo_as_pts_clist {2} }\n      }\n    \\__fastgeo_require_objs:n { \\l__fastgeo_as_obj_a_tl, \\l__fastgeo_as_obj_b_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_orthogonal_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_orthogonal_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_orthogonal\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-tangent-exec-51",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_tangent_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_tangent_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_tangent_exec:\n  {\n    \\clist_if_empty:NF \\l__fastgeo_as_pts_clist\n      {\n        \\tl_set:Nx \\l__fastgeo_as_obj_a_tl { \\clist_item:Nn \\l__fastgeo_as_pts_clist {1} }\n        \\tl_set:Nx \\l__fastgeo_as_obj_b_tl { \\clist_item:Nn \\l__fastgeo_as_pts_clist {2} }\n      }\n    \\__fastgeo_require_objs:n { \\l__fastgeo_as_obj_a_tl, \\l__fastgeo_as_obj_b_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_tangent_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_tangent_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_tangent\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-need-n-52",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_need:n",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_need:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_need:n #1\n  { \\int_step_inline:nn {#1} { \\__fastgeo_require_obj:e { \\__fastgeo_as_o:n {##1} } } }\n% #1 = command, #2 = minimum, #3 = maximum (-1: none), #4 = code.  An empty list (or one given with keys) is a wrong count.\n\\cs_new_protected:Npn \\__fastgeo_assert_pos:nnnn #1 #2 #3 #4\n  {\n    \\clist_if_empty:NTF \\l__fastgeo_as_pts_clist\n      {\n        \\__fastgeo_assert_arity_fail:nnn {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_need:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_need:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_need:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-pos-nnnn-53",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_pos:nnnn",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_pos:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_pos:nnnn #1 #2 #3 #4\n  {\n    \\clist_if_empty:NTF \\l__fastgeo_as_pts_clist\n      {\n        \\__fastgeo_assert_arity_fail:nnn {#1}\n          {\n            \\int_compare:nNnTF {#3} < { 0 }\n              { at~least~#2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_pos:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_pos:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_pos:nnnn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-parallel-exec-54",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_parallel_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_parallel_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_parallel_exec:\n  {\n    \\__fastgeo_assert_need:n { 2 }\n    \\tl_set:Ne \\l__fastgeo_as_obj_a_tl { \\__fastgeo_as_o:n { 1 } }\n    \\tl_set:Ne \\l__fastgeo_as_obj_b_tl { \\__fastgeo_as_o:n { 2 } }\n    \\__fastgeo_obj_vec:nNNN { \\l__fastgeo_as_obj_a_tl }\n      \\l__fastgeo_math_ux_fp \\l__fastgeo_math_uy_fp \\l__fastgeo_math_uz_fp\n    \\__fastgeo_obj_vec:nNNN { \\l__fastgeo_as_obj_b_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_parallel_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_parallel_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_parallel\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-midpoint-exec-55",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_midpoint_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_midpoint_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_midpoint_exec:\n  {\n    \\__fastgeo_assert_need:n { 3 }\n    \\fp_set:Nn \\l_tmpa_fp\n      {\n        sqrt(\n          ( \\__fastgeo_as_c:nn {1} {x} - ( \\__fastgeo_as_c:nn {2} {x} + \\__fastgeo_as_c:nn {3} {x} ) / 2 )^2 +\n          ( \\__fastgeo_as_c:nn {1} {y} - ( \\__fastgeo_as_c:nn {2} {y} + \\__fastgeo_as_c:nn {3} {y} ) / 2 )^2 +",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_midpoint_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_midpoint_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_midpoint\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-eqdist-exec-56",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_eqdist_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_eqdist_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_eqdist_exec:\n  {\n    \\int_if_odd:nTF { \\clist_count:N \\l__fastgeo_as_pts_clist }\n      {\n        \\__fastgeo_assert_arity_fail:nnn { GeoAssertEqualDistances } { an~even~number~(at~least~4) }\n          { \\int_use:N \\l__fastgeo_as_n_int }\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_eqdist_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_eqdist_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_eqdist\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-bisector-exec-57",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_bisector_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_bisector_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_bisector_exec:\n  {\n    \\__fastgeo_assert_need:n { 4 }\n    \\__fastgeo_ctx_push:n { GeoAssertBisector }\n    \\__fastgeo_as_angle:nnnN { 2 } { 3 } { 1 } \\l_tmpb_fp\n    \\__fastgeo_as_angle:nnnN { 2 } { 1 } { 4 } \\l_tmpc_fp\n    \\__fastgeo_ctx_pop:\n    \\fp_set:Nn \\l_tmpa_fp { abs( \\l_tmpb_fp - \\l_tmpc_fp ) / pi }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_bisector_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_bisector_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_bisector\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-supplementary-exec-58",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_supplementary_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_supplementary_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_supplementary_exec:\n  {\n    \\__fastgeo_assert_need:n { 6 }\n    \\__fastgeo_ctx_push:n { GeoAssertSupplementary }\n    \\__fastgeo_as_angle:nnnN { 2 } { 1 } { 3 } \\l_tmpb_fp\n    \\__fastgeo_as_angle:nnnN { 5 } { 4 } { 6 } \\l_tmpc_fp\n    \\__fastgeo_ctx_pop:\n    \\fp_set:Nn \\l_tmpa_fp { abs( \\l_tmpb_fp + \\l_tmpc_fp - pi ) / pi }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_supplementary_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_supplementary_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_supplementary\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-power-exec-59",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_power_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_power_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_power_exec:\n  {\n    \\__fastgeo_assert_need:n { 2 }\n    \\fp_set:Nn \\l_tmpb_fp { \\__fastgeo_as_pow:nn {1} {2} }\n    \\fp_set:Nn \\l_tmpc_fp { \\__fastgeo_as_o:n {3} }\n    \\fp_set:Nn \\l_tmpd_fp { max( abs( \\l_tmpb_fp ) , abs( \\l_tmpc_fp ) , ( \\__fastgeo_as_c:nn {2} {r} )^2 ) }\n    \\fp_compare:nNnTF { \\l_tmpd_fp } = { 0 }\n      { \\fp_zero:N \\l_tmpa_fp }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_power_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_power_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_power\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-eqpower-exec-60",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_eqpower_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_eqpower_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_eqpower_exec:\n  {\n    \\__fastgeo_assert_need:n { 4 }\n    \\fp_set:Nn \\l_tmpb_fp { \\__fastgeo_as_pow:nn {1} {2} }\n    \\fp_set:Nn \\l_tmpc_fp { \\__fastgeo_as_pow:nn {3} {4} }\n    \\fp_set:Nn \\l_tmpd_fp\n      {\n        max( abs( \\l_tmpb_fp ) , abs( \\l_tmpc_fp ) ,",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_eqpower_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_eqpower_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_eqpower\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-between-exec-61",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_between_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_between_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_between_exec:\n  {\n    \\__fastgeo_assert_need:n { 3 }\n    \\fp_set:Nn \\l__fastgeo_math_ux_fp { \\__fastgeo_as_c:nn {2} {x} - \\__fastgeo_as_c:nn {1} {x} }\n    \\fp_set:Nn \\l__fastgeo_math_uy_fp { \\__fastgeo_as_c:nn {2} {y} - \\__fastgeo_as_c:nn {1} {y} }\n    \\fp_set:Nn \\l__fastgeo_math_uz_fp { \\__fastgeo_as_c:nn {2} {z} - \\__fastgeo_as_c:nn {1} {z} }\n    \\fp_set:Nn \\l__fastgeo_math_vx_fp { \\__fastgeo_as_c:nn {3} {x} - \\__fastgeo_as_c:nn {1} {x} }\n    \\fp_set:Nn \\l__fastgeo_math_vy_fp { \\__fastgeo_as_c:nn {3} {y} - \\__fastgeo_as_c:nn {1} {y} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_between_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_between_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_between\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-clean-name-n-62",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_clean_name:n",
              "title": "Hàm lõi expl3: \\__fastgeo_clean_name:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_clean_name:n #1\n  {\n    \\exp_after:wN \\__fastgeo_clean_name_aux:w \\token_to_str:N #1 ~ \\q_stop\n  }\n\\cs_new:Npn \\__fastgeo_clean_name_aux:w #1 ~ #2 \\q_stop\n  {\n    \\str_if_eq:eeTF { \\str_head:n {#1} } { \\char_generate:nn { 92 } { 12 } }\n      { \\str_range:nnn {#1} { 2 } { -1 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_clean_name:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_clean_name:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_clean\\_name:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-assert-inside-exec-66",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_assert_inside_exec:",
              "title": "Hàm lõi expl3: \\__fastgeo_assert_inside_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-extra.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_assert_inside_exec:\n  {\n    \\__fastgeo_assert_need:n { 4 }\n    \\__fastgeo_ctx_push:n { GeoAssertInside }\n    \\__fastgeo_inside_min:nnnn { 1 } { 2 } { 3 } { 4 }\n    \\__fastgeo_ctx_pop:\n    \\fp_set:Nn \\l_tmpa_fp { max( 0 , - \\l_tmpa_fp ) }\n    \\__fastgeo_assert_finalize:n { \\l_tmpa_fp }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_assert_inside_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_assert_inside_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_assert\\_inside\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-point-dist-nn-67",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_point_dist:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_point_dist:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-linalg.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_point_dist:nn #1 #2\n  {\n    sqrt(\n      ( \\__fastgeo_fp_use:nn {#1} {x} - \\__fastgeo_fp_use:nn {#2} {x} )^2 +\n      ( \\__fastgeo_fp_use:nn {#1} {y} - \\__fastgeo_fp_use:nn {#2} {y} )^2 +\n      ( \\__fastgeo_fp_use:nn {#1} {z} - \\__fastgeo_fp_use:nn {#2} {z} )^2\n    )\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_point_dist:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_point_dist:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_point\\_dist:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-linalg.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geoline-part-a-69",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geoline_part_a:",
              "title": "Hàm lõi expl3: \\__fastgeo_geoline_part_a:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-line.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geoline_part_a:\n  {\n    \\__fastgeo_ctx_push:n { GeoLine }\n    \\tl_clear:N    \\l__fastgeo_ln_id_tl\n    \\tl_clear:N    \\l__fastgeo_ln_type_tl\n    \\tl_clear:N    \\l__fastgeo_ln_lineone_tl\n    \\tl_clear:N    \\l__fastgeo_ln_linetwo_tl\n    \\tl_clear:N    \\l__fastgeo_ln_vertex_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geoline_part_a:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geoline_part_a:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geoline\\_part\\_a:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-line.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geoline-part-b-70",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geoline_part_b:",
              "title": "Hàm lõi expl3: \\__fastgeo_geoline_part_b:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-line.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geoline_part_b:\n  {\n    \\str_if_eq:VnT \\l__fastgeo_ln_type_tl {radical-axis}\n      { \\__fastgeo_geoline_block: }\n    \\__fastgeo_ctx_id:N \\l__fastgeo_ln_id_tl\n    \\__fastgeo_require_id:N \\l__fastgeo_ln_id_tl\n    \\clist_clear:N \\l__fastgeo_modes_clist\n    \\tl_if_empty:NT \\l__fastgeo_ln_type_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geoline_part_b:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geoline_part_b:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geoline\\_part\\_b:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-line.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geoline-part-c-71",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geoline_part_c:",
              "title": "Hàm lõi expl3: \\__fastgeo_geoline_part_c:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-line.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geoline_part_c:\n  {\n    \\clist_if_empty:NF \\l__fastgeo_ln_inter_clist\n      { \\__fastgeo_geoline_mode_six_intersection: }\n\n    % Mode 7: slope = k [, intercept = m] or slope = k, point = A  (2D)\n    \\tl_if_empty:NF \\l__fastgeo_ln_slope_tl\n      { \\__fastgeo_geoline_mode_seven_slope: }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geoline_part_c:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geoline_part_c:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geoline\\_part\\_c:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-line.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geoplane-part-a-73",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geoplane_part_a:",
              "title": "Hàm lõi expl3: \\__fastgeo_geoplane_part_a:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-plane.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geoplane_part_a:\n  {\n    \\__fastgeo_ctx_push:n { GeoPlane }\n    \\tl_clear:N    \\l__fastgeo_pl_id_tl\n    \\clist_clear:N \\l__fastgeo_pl_through_clist\n    \\tl_clear:N    \\l__fastgeo_pl_point_tl\n    \\clist_clear:N \\l__fastgeo_pl_normal_clist\n    \\clist_clear:N \\l__fastgeo_pl_dira_clist",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geoplane_part_a:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geoplane_part_a:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geoplane\\_part\\_a:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-plane.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geoplane-part-b-74",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geoplane_part_b:",
              "title": "Hàm lõi expl3: \\__fastgeo_geoplane_part_b:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-plane.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geoplane_part_b:\n  {\n    \\__fastgeo_ctx_id:N \\l__fastgeo_pl_id_tl\n    \\__fastgeo_require_id:N \\l__fastgeo_pl_id_tl\n    \\__fastgeo_require_objs:n\n      {\n        \\l__fastgeo_pl_through_clist,\n        \\l__fastgeo_pl_point_tl,",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geoplane_part_b:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geoplane_part_b:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geoplane\\_part\\_b:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-plane.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geoplane-part-c-75",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geoplane_part_c:",
              "title": "Hàm lõi expl3: \\__fastgeo_geoplane_part_c:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-plane.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geoplane_part_c:\n  {\n    \\clist_if_empty:NF \\l__fastgeo_pl_normal_clist\n      {\n        \\__fastgeo_extract_vec_clist:NNNN\n          \\l__fastgeo_pl_normal_clist\n          \\l__fastgeo_math_ux_fp \\l__fastgeo_math_uy_fp \\l__fastgeo_math_uz_fp\n        \\__fastgeo_normalize_quad:nnnn",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geoplane_part_c:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geoplane_part_c:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geoplane\\_part\\_c:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-plane.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-set-seed-n-76",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_set_seed:n",
              "title": "Hàm lõi expl3: \\__fastgeo_set_seed:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_set_seed:n #1 { \\sys_gset_rand_seed:n {#1} }\n\n% 4.0 \\GeoSetup{ <key-val list> } & Global Environment Controls\n\\tl_new:N \\l__fastgeo_scope_prefix_tl\n\n% Themes (version 2.4, plan PLAN-FRONTEND-01, phase 4): when fastgeo-draw.sty is loaded and themes are on, the drawing commands take their default\n% style from the current theme (\\GeoThemeStyle); otherwise they use the value written in this file.  themes = false (also compat = 2.1 and 2.2)\n% ignores the themes.",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_set_seed:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_set_seed:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_set\\_seed:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-style-nn-77",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_style:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_style:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgeo_style:nn #1 #2\n  { \\__fastgeo_themes_if_on:TF { \\GeoThemeStyle {#1} } {#2} }\n\\NewExpandableDocumentCommand \\GeoIfThemesOn { +m +m }\n  { \\bool_if:NTF \\g__fastgeo_themes_bool {#1} {#2} }\n\n\\keys_define:nn { fastgeo / setup }\n  {\n    seed     .code:n = { \\__fastgeo_set_seed:n {#1} },",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_style:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_style:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_style:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-setup-restore-nnnnnnnnn-79",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_setup_restore:nnnnnnnnn",
              "title": "Hàm lõi expl3: \\__fastgeo_setup_restore:nnnnnnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_setup_restore:nnnnnnnnn #1 #2 #3 #4 #5 #6 #7 #8 #9\n  {\n    \\tl_gset:Nn \\g__fastgeo_on_error_tl {#1}\n    \\tl_gset:Nn \\g__fastgeo_overwrite_mode_tl {#2}\n    \\bool_gset:Nn \\g__fastgeo_legacy_zero_bool { \\str_if_eq_p:nn {#3} { true } }\n    \\fp_gset:Nn \\g__fastgeo_tol_fp {#4}\n    \\bool_gset:Nn \\g__fastgeo_assert_legacy_bool { \\str_if_eq_p:nn {#5} { true } }\n    \\bool_gset:Nn \\g__fastgeo_snap_bool { \\str_if_eq_p:nn {#6} { true } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_setup_restore:nnnnnnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_setup_restore:nnnnnnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_setup\\_restore:nnnnnnnnn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-forget-obj-n-80",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_forget_obj:n",
              "title": "Hàm lõi expl3: \\__fastgeo_forget_obj:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_forget_obj:n #1\n  {\n    \\cs_undefine:c { g__fastgeo_seen_ #1 _tl }\n    \\cs_undefine:c { g__fastgeo_seen_ \\tl_to_str:n {#1} _tl }\n    \\cs_undefine:c { g__fastgeo_seen_ \\__fastgeo_sanitize_id:n {#1} _tl }\n    \\cs_undefine:c { __fastgeo_pending_ #1 :n }\n    \\cs_undefine:c { __fastgeo_pending_ \\tl_to_str:n {#1} :n }\n    \\cs_if_exist:cT { g__fastgeo_lean_ \\tl_to_str:n {#1} _tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_forget_obj:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_forget_obj:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_forget\\_obj:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-forget-to-n-81",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_forget_to:n",
              "title": "Hàm lõi expl3: \\__fastgeo_forget_to:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_forget_to:n #1\n  {\n    \\int_while_do:nNnn { \\g__fastgeo_obj_total_int } > {#1}\n      {\n        \\seq_if_empty:NT \\g_fastgeo_objects_seq\n          {\n            \\int_gdecr:N \\g__fastgeo_obj_chunks_int\n            \\seq_gset_eq:Nc \\g_fastgeo_objects_seq { g__fastgeo_chunk_ \\int_use:N \\g__fastgeo_obj_chunks_int _seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_forget_to:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_forget_to:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_forget\\_to:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-clear-workspace-82",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_clear_workspace:",
              "title": "Hàm lõi expl3: \\__fastgeo_clear_workspace:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_clear_workspace:\n  { \\__fastgeo_forget_to:n { 0 } }\n\n\\seq_new:N \\g__fastgeo_scope_stack_seq\n\\seq_new:N \\g__fastgeo_frame_stack_seq\n\n\\cs_new_protected:Npn \\__fastgeo_frame_push:\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_clear_workspace:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_clear_workspace:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_clear\\_workspace:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-sv-reset-84",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_sv_reset:",
              "title": "Hàm lõi expl3: \\__fastgeo_sv_reset:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_sv_reset:\n  {\n    \\tl_clear:N    \\l__fastgeo_sv_type_tl\n    \\tl_clear:N    \\l__fastgeo_sv_line_tl\n    \\tl_clear:N    \\l__fastgeo_sv_plane_tl\n    \\tl_clear:N    \\l__fastgeo_sv_ptout_tl\n    \\tl_clear:N    \\l__fastgeo_sv_id_tl\n    \\tl_clear:N    \\l__fastgeo_sv_domain_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_sv_reset:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_sv_reset:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_sv\\_reset:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-pt-reset-keys-85",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_pt_reset_keys:",
              "title": "Hàm lõi expl3: \\__fastgeo_pt_reset_keys:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-point.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_pt_reset_keys:\n  {\n    \\tl_clear:N       \\l__fastgeo_pt_id_tl\n    \\tl_clear:N       \\l__fastgeo_pt_in_tl\n    \\clist_clear:N    \\l__fastgeo_pt_pos_clist\n    \\clist_clear:N    \\l__fastgeo_pt_polar_clist\n    \\clist_clear:N    \\l__fastgeo_pt_cyl_clist\n    \\clist_clear:N    \\l__fastgeo_pt_sph_clist",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_pt_reset_keys:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_pt_reset_keys:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_pt\\_reset\\_keys:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-pred-opts-n-88",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_pred_opts:n",
              "title": "Hàm lõi expl3: \\__fastgeo_pred_opts:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-predicates.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_pred_opts:n #1\n  {\n    \\fp_set_eq:NN \\l__fastgeo_pred_tol_fp \\g__fastgeo_tol_fp\n    \\IfNoValueF {#1} { \\keys_set:nn { fastgeo / pred } {#1} }\n  }\n% Version 2.3: like the \\GeoAssert... commands, the predicates examine EVERY object of the list and check how many they get.\n% Before, \\GeoIfCollinear{A,B,C,D} looked at A, B, C only (a wrong D gave \"true\"), \\GeoIfConcyclic at the first four, \\GeoIfConcurrent\n% at the first three, and too few objects gave \"true\" or a wrong answer.  Now: the first #5 objects are tested together, then",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_pred_opts:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_pred_opts:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_pred\\_opts:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-predicates.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-pred-variadic-nnnnnnnn-89",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_pred_variadic:Nnnnnnnn",
              "title": "Hàm lõi expl3: \\__fastgeo_pred_variadic:Nnnnnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-predicates.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_pred_variadic:Nnnnnnnn #1 #2 #3 #4 #5 #6 #7 #8\n  {\n    \\clist_set:Nn \\l__fastgeo_pred_list_clist {#6}\n    \\int_set:Nn \\l__fastgeo_pred_n_int { \\clist_count:N \\l__fastgeo_pred_list_clist }\n    \\bool_lazy_and:nnT\n      { \\g__fastgeo_assert_legacy_bool }\n      { \\int_compare_p:nNn { \\l__fastgeo_pred_n_int } > {#5} }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_pred_variadic:Nnnnnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_pred_variadic:Nnnnnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_pred\\_variadic:Nnnnnnnn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-predicates.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-radical-center-pos-four-nnnn-90",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_radical_center_pos_four:nnnn",
              "title": "Hàm lõi expl3: \\__fastgeo_radical_center_pos_four:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve-coords.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_radical_center_pos_four:nnnn #1 #2 #3 #4\n  {\n    \\GeoSolve{ type = radical-center, id = {#1}, circles = { #2, #3, #4 } }\n  }\n\\cs_new_protected:Npn \\__fastgeo_radical_center_pos_dispatch:nn #1 #2\n  {\n    \\tl_if_in:nnTF {#2} {,}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_radical_center_pos_four:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_radical_center_pos_four:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_radical\\_center\\_pos\\_four:nnnn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve-coords.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-radical-center-pos-dispatch-nn-91",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_radical_center_pos_dispatch:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_radical_center_pos_dispatch:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve-coords.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_radical_center_pos_dispatch:nn #1 #2\n  {\n    \\tl_if_in:nnTF {#2} {,}\n      {\n        \\GeoSolve{ type = radical-center, id = {#1}, circles = {#2} }\n      }\n      {\n        \\__fastgeo_radical_center_pos_four:nnnn {#1} {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_radical_center_pos_dispatch:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_radical_center_pos_dispatch:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_radical\\_center\\_pos\\_dispatch:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve-coords.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-solve-polar-line-92",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_solve_polar_line:",
              "title": "Hàm lõi expl3: \\__fastgeo_solve_polar_line:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve-coords.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_solve_polar_line:\n  {\n    \\tl_if_empty:NT \\l__fastgeo_sv_circle_tl\n      { \\tl_set_eq:NN \\l__fastgeo_sv_circle_tl \\l__fastgeo_sv_sphere_tl }\n    \\tl_if_empty:NT \\l__fastgeo_sv_point_tl\n      { \\tl_set_eq:NN \\l__fastgeo_sv_point_tl \\l__fastgeo_sv_pt_tl }\n\n    \\fp_set:Nn \\l__fastgeo_tri_ox_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_sv_circle_tl } {cx} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_solve_polar_line:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_solve_polar_line:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_solve\\_polar\\_line:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve-coords.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geosolve-part-a-93",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geosolve_part_a:",
              "title": "Hàm lõi expl3: \\__fastgeo_geosolve_part_a:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve-main.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geosolve_part_a:\n  {\n    \\__fastgeo_ctx_id:N \\l__fastgeo_sv_type_tl\n    \\__fastgeo_require_objs:n\n      {\n        \\l__fastgeo_sv_line_tl,\n        \\l__fastgeo_sv_plane_tl,\n        \\l__fastgeo_sv_linea_tl,",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geosolve_part_a:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geosolve_part_a:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geosolve\\_part\\_a:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve-main.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geosolve-part-b-94",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geosolve_part_b:",
              "title": "Hàm lõi expl3: \\__fastgeo_geosolve_part_b:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve-main.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geosolve_part_b:\n  {\n    \\str_case:VnF \\l__fastgeo_sv_type_tl\n      {\n        % Random Point Batch Generator\n        {random-points}\n          { \\__fastgeo_geosolve_random_points: }\n        % Advanced Transformations",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geosolve_part_b:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geosolve_part_b:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geosolve\\_part\\_b:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve-main.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-sv-apply-id-95",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_sv_apply_id:",
              "title": "Hàm lõi expl3: \\__fastgeo_sv_apply_id:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve-main.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_sv_apply_id:\n  {\n    \\tl_if_empty:NF \\l__fastgeo_sv_id_tl\n      {\n        \\str_case:VnF \\l__fastgeo_sv_type_tl\n          {\n            % a number\n            { distance }           { \\__fastgeo_sv_id_into:N \\l__fastgeo_sv_out_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_sv_apply_id:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_sv_apply_id:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_sv\\_apply\\_id:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve-main.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-solve-mixtilinear-circle-97",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_solve_mixtilinear_circle:",
              "title": "Hàm lõi expl3: \\__fastgeo_solve_mixtilinear_circle:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_solve_mixtilinear_circle:\n  {\n    \\tl_if_empty:NT \\l__fastgeo_sv_vertex_tl\n      { \\tl_set:Nn \\l__fastgeo_sv_vertex_tl {A} }\n\n    \\fp_set:Nn \\l__fastgeo_tri_a_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_sv_tri_tl } {a} }\n    \\fp_set:Nn \\l__fastgeo_tri_b_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_sv_tri_tl } {b} }\n    \\fp_set:Nn \\l__fastgeo_tri_c_fp { \\__fastgeo_fp_ref:nn { \\l__fastgeo_sv_tri_tl } {c} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_solve_mixtilinear_circle:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_solve_mixtilinear_circle:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_solve\\_mixtilinear\\_circle:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-solve-harmonic-point-98",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_solve_harmonic_point:",
              "title": "Hàm lõi expl3: \\__fastgeo_solve_harmonic_point:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_solve_harmonic_point:\n  {\n    \\tl_if_empty:NF \\l__fastgeo_pt_point_tl\n      {\n        \\int_compare:nNnT { \\clist_count:N \\l__fastgeo_pt_of_clist } = { 2 }\n          { \\clist_put_right:NV \\l__fastgeo_pt_of_clist \\l__fastgeo_pt_point_tl }\n      }\n    \\__fastgeo_infer_dim_from_clist:n { \\l__fastgeo_pt_of_clist }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_solve_harmonic_point:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_solve_harmonic_point:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_solve\\_harmonic\\_point:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-pappus-ordered-nn-99",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_pappus_ordered:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_pappus_ordered:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_pappus_ordered:nn #1 #2\n  {\n    \\seq_set_split:Nnn \\l_tmpa_seq { ; } {#2}\n    \\clist_set:Ne \\l_tmpa_clist { \\seq_item:Nn \\l_tmpa_seq { 1 } }\n    \\clist_set:Ne \\l_tmpb_clist { \\seq_item:Nn \\l_tmpa_seq { 2 } }\n    \\bool_if:nTF\n      {\n        \\int_compare_p:nNn { \\seq_count:N \\l_tmpa_seq } = { 2 } &&",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_pappus_ordered:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_pappus_ordered:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_pappus\\_ordered:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-calc-homothety-center-nnnnn-100",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_calc_homothety_center:nnnNN",
              "title": "Hàm lõi expl3: \\__fastgeo_calc_homothety_center:nnnNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-solve.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_calc_homothety_center:nnnNN #1 #2 #3 #4 #5\n  {\n    \\fp_set:Nn \\l__fastgeo_math_ux_fp { \\__fastgeo_fp_ref:nn {#1} {cx} }\n    \\fp_set:Nn \\l__fastgeo_math_uy_fp { \\__fastgeo_fp_ref:nn {#1} {cy} }\n    \\fp_set:Nn \\l__fastgeo_math_la_fp { \\__fastgeo_fp_ref:nn {#1} {r} }\n\n    \\fp_set:Nn \\l__fastgeo_math_vx_fp { \\__fastgeo_fp_ref:nn {#2} {cx} }\n    \\fp_set:Nn \\l__fastgeo_math_vy_fp { \\__fastgeo_fp_ref:nn {#2} {cy} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_calc_homothety_center:nnnNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_calc_homothety_center:nnnNN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_calc\\_homothety\\_center:nnnNN}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-solve.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-xf-run-nn-103",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_xf_run:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_xf_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_xf_run:nn #1 #2\n  {\n    \\__fastgeo_xf_reset:\n    \\keys_set_known:nnN { fastgeo/xf } {#2} \\l__fastgeo_xf_rest_tl\n    \\__fastgeo_xf_set_ctx:n {#1}\n    \\__fastgeo_xf_find:nn {#1} { true }\n    \\bool_if:NT \\l__fastgeo_xf_ok_bool\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_xf_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_xf_run:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_xf\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-transform.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-xf-invert-nn-104",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_xf_invert:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_xf_invert:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_xf_invert:nn #1 #2\n  {\n    \\__fastgeo_xf_reset:\n    \\keys_set_known:nnN { fastgeo/xfinv } {#2} \\l__fastgeo_xf_rest_tl\n    \\__fastgeo_xf_set_ctx:n {#1}\n    \\__fastgeo_xf_find:nn {#1} { false }\n    \\bool_if:NT \\l__fastgeo_xf_ok_bool\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_xf_invert:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_xf_invert:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_xf\\_invert:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-transform.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geotriangle-part-a-107",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geotriangle_part_a:",
              "title": "Hàm lõi expl3: \\__fastgeo_geotriangle_part_a:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-triangle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geotriangle_part_a:\n  {\n    \\__fastgeo_ctx_push:n { GeoTriangle }\n    \\tl_clear:N    \\l__fastgeo_tri_id_tl\n    \\clist_clear:N \\l__fastgeo_tri_verts_clist\n    \\tl_clear:N    \\l__fastgeo_tri_centers_tl\n    \\tl_clear:N    \\l__fastgeo_trx_lines_tl\n    \\tl_clear:N    \\l__fastgeo_trx_circles_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geotriangle_part_a:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geotriangle_part_a:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geotriangle\\_part\\_a:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geotriangle-part-b-108",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geotriangle_part_b:",
              "title": "Hàm lõi expl3: \\__fastgeo_geotriangle_part_b:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-triangle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geotriangle_part_b:\n  {\n    \\__fastgeo_ctx_id:N \\l__fastgeo_tri_id_tl\n    \\__fastgeo_require_id:N \\l__fastgeo_tri_id_tl\n    \\__fastgeo_require_objs:n\n      {\n        \\l__fastgeo_tri_verts_clist,\n        \\l__fastgeo_tri_of_tl,",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geotriangle_part_b:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geotriangle_part_b:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geotriangle\\_part\\_b:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geotriangle-part-c-109",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geotriangle_part_c:",
              "title": "Hàm lõi expl3: \\__fastgeo_geotriangle_part_c:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-triangle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geotriangle_part_c:\n  {\n    \\fp_set:Nn \\l__fastgeo_tri_area_fp\n      {\n        0.5 * \\__fastgeo_norm_threed:nnn\n          { \\l__fastgeo_math_ux_fp } { \\l__fastgeo_math_uy_fp } { \\l__fastgeo_math_uz_fp }\n      }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geotriangle_part_c:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geotriangle_part_c:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geotriangle\\_part\\_c:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geotriangle-part-d-110",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geotriangle_part_d:",
              "title": "Hàm lõi expl3: \\__fastgeo_geotriangle_part_d:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-triangle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geotriangle_part_d:\n  {\n    \\fp_set:Nn \\l__fastgeo_tri_hz_fp\n      {\n        \\__fastgeo_fp_ref:nn { \\l__fastgeo_tri_A_tl } {z} +\n        \\__fastgeo_fp_ref:nn { \\l__fastgeo_tri_B_tl } {z} +\n        \\__fastgeo_fp_ref:nn { \\l__fastgeo_tri_C_tl } {z} - 2 * \\l__fastgeo_tri_oz_fp\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geotriangle_part_d:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geotriangle_part_d:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geotriangle\\_part\\_d:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-geotriangle-part-e-111",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_geotriangle_part_e:",
              "title": "Hàm lõi expl3: \\__fastgeo_geotriangle_part_e:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-triangle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_geotriangle_part_e:\n  {\n    \\__fastgeo_tri_emit_line:nnn {nagelline}\n      { \\__fastgeo_tri_sub:n {centroid} } { \\__fastgeo_tri_sub:n {incenter} }\n    \\__fastgeo_tri_emit_line:nnn {brocardaxis}\n      { \\__fastgeo_tri_sub:n {circumcenter} } { \\__fastgeo_tri_sub:n {symmedian} }\n    \\__fastgeo_tri_emit_perpbis:nnn {perpbisectorA} { \\l__fastgeo_tri_B_tl } { \\l__fastgeo_tri_C_tl }\n    \\__fastgeo_tri_emit_perpbis:nnn {perpbisectorB} { \\l__fastgeo_tri_C_tl } { \\l__fastgeo_tri_A_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_geotriangle_part_e:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_geotriangle_part_e:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_geotriangle\\_part\\_e:}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-tri-realize-nn-112",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_tri_realize:nn",
              "title": "Hàm lõi expl3: \\__fastgeo_tri_realize:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-triangle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_tri_realize:nn #1 #2\n  {\n    \\cs_if_exist:cT { g__fastgeo_lean_ #1 _tl }\n      {\n        \\int_compare:nNnT { \\use:c { g__fastgeo_lean_ #1 _tl } } < {#2}\n          {\n            \\group_begin:\n              \\bool_gset_true:N \\g__fastgeo_realizing_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_tri_realize:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_tri_realize:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_tri\\_realize:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-int-fastgeo-tri-realize-name-n-113",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__fastgeo_tri_realize_name:n",
              "title": "Hàm lõi expl3: \\__fastgeo_tri_realize_name:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgeo-triangle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgeo_tri_realize_name:n #1\n  {\n    \\regex_extract_once:nnNT { \\A(.*)_([^_]*)\\Z } {#1} \\l__fastgeo_tri_seq\n      {\n        \\tl_set:Ne \\l__fastgeo_tri_pre_tl { \\seq_item:Nn \\l__fastgeo_tri_seq {2} }\n        \\tl_set:Ne \\l__fastgeo_tri_nm_tl { \\seq_item:Nn \\l__fastgeo_tri_seq {3} }\n        \\cs_if_exist:cT { g__fastgeo_lean_ \\l__fastgeo_tri_pre_tl _tl }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgeo_tri_realize_name:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgeo_tri_realize_name:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgeo\\_tri\\_realize\\_name:n}",
              "exampleCaption": "Định nghĩa tại src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-int-geodraw-parse-opts-nn-115",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__geodraw_parse_opts:nn",
              "title": "Hàm lõi expl3: \\__geodraw_parse_opts:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgeo-draw.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__geodraw_parse_opts:nn #1 #2\n  {\n    \\tl_clear:N \\l__geodraw_role_tl\n    \\tl_clear:N \\l__geodraw_rest_tl\n    \\keys_set_known:nnN { #1 } {#2} \\l__geodraw_rest_tl\n  }\n\n% --- Zero-NaN guards (Public Backend Contract only) ---",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__geodraw_parse_opts:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__geodraw_parse_opts:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_geodraw\\_parse\\_opts:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-int-geodraw-require-type-nnnn-116",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__geodraw_require_type:nnnn",
              "title": "Hàm lõi expl3: \\__geodraw_require_type:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgeo-draw.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__geodraw_require_type:nnnn #1 #2 #3 #4\n  {\n    \\GeoIfType {#2} {#3} { }\n      {\n        \\bool_set_false:N \\l__geodraw_ok_bool\n        \\msg_warning:nnnne { fastgeo-draw } { wrong-kind } {#1} {#2} {#4~(actual:~\\GeoTypeOf{#2})}\n      }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__geodraw_require_type:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__geodraw_require_type:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_geodraw\\_require\\_type:nnnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-int-geodraw-style-n-118",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__geodraw_style:n",
              "title": "Hàm lõi expl3: \\__geodraw_style:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgeo-draw.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__geodraw_style:n #1\n  {\n    \\cs_if_exist:NTF \\GeoIfThemesOn\n      {\n        \\GeoIfThemesOn\n          { \\exp_args:NV \\__geodraw_resolve_key:nn \\l__geodraw_cur_tl {#1} }\n          { \\__geodraw_resolve_key:nn { default } {#1} }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__geodraw_style:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__geodraw_style:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_geodraw\\_style:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-int-geodraw-theme-element-n-119",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__geodraw_theme_element:n",
              "title": "Hàm lõi expl3: \\__geodraw_theme_element:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgeo-draw.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__geodraw_theme_element:n #1\n  {\n    \\str_set:Ne \\l_tmpa_str {#1}\n    \\bool_set_false:N \\l_tmpb_bool\n    \\clist_map_inline:Nn \\c__geodraw_roles_clist\n      { \\str_if_eq:VnT \\l_tmpa_str {##1} { \\bool_set_true:N \\l_tmpb_bool } }\n    \\clist_map_inline:Nn \\c__geodraw_elements_clist\n      { \\str_if_eq:VnT \\l_tmpa_str {##1} { \\bool_set_true:N \\l_tmpb_bool } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__geodraw_theme_element:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__geodraw_theme_element:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_geodraw\\_theme\\_element:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-int-geodraw-define-theme-nn-121",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__geodraw_define_theme:nn",
              "title": "Hàm lõi expl3: \\__geodraw_define_theme:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgeo-draw.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__geodraw_define_theme:nn #1 #2\n  {\n    \\bool_set_true:N \\l_tmpa_bool\n    \\__geodraw_theme_if_defined:nT {#1}\n      {\n        \\tl_if_exist:cTF { g__geodraw_th/#1/builtin_tl }\n          { \\cs_undefine:c { g__geodraw_th/#1/builtin_tl } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__geodraw_define_theme:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__geodraw_define_theme:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_geodraw\\_define\\_theme:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-int-geodraw-std-norm-theme-nn-122",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__geodraw_std_norm_theme:nN",
              "title": "Hàm lõi expl3: \\__geodraw_std_norm_theme:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgeo-draw.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__geodraw_std_norm_theme:nN #1#2\n  {\n    \\tl_set:Ne #2 { \\str_lowercase:f { \\tl_trim_spaces:n {#1} } }\n    \\__geodraw_theme_if_defined:nTF { #2 }\n      { }\n      {\n        \\str_set:NV \\l_tmpb_str #2 \\str_replace_all:Nnn \\l_tmpb_str { _ } { - } \\tl_set:Ne #2 { \\str_use:N \\l_tmpb_str }\n        \\str_case:Vn #2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__geodraw_std_norm_theme:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__geodraw_std_norm_theme:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_geodraw\\_std\\_norm\\_theme:nN}",
              "exampleCaption": "Định nghĩa tại drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-int-geodraw-dispatch-all-nn-146",
              "groupId": "geo-compute-internal-expl3",
              "name": "\\__geodraw_dispatch_all:nn",
              "title": "Hàm lõi expl3: \\__geodraw_dispatch_all:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgeo-draw.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__geodraw_dispatch_all:nn #1#2\n  {\n    \\clist_map_inline:nn {#2}\n      {\n        \\GeoIfDefined {##1}\n          {\n            \\str_case:enF { \\GeoTypeOf {##1} }\n              {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__geodraw_dispatch_all:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__geodraw_dispatch_all:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_geodraw\\_dispatch\\_all:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgeo-draw.sty"
            }
          ]
        },
        {
          "id": "geo-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fastgeo.sty.",
          "commands": [
            {
              "id": "geo-compute-key-fastgeo-hypersphere-0",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / hypersphere",
              "title": "Không gian khóa l3keys: fastgeo / hypersphere",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / hypersphere trong src/fastgeo-circle.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / hypersphere }\n  {\n    id         .tl_set:N    = \\l__fastgeo_sp_id_tl,\n    type       .tl_set:N    = \\l__fastgeo_sp_type_tl,\n    in         .tl_set:N    = \\l__fastgeo_sp_in_tl,\n    triangle   .tl_set:N    = \\l__fastgeo_sp_in_tl,\n    vertex     .tl_set:N    = \\l__fastgeo_sp_vertex_tl,\n    touch-out  .tl_set:N    = \\l__fastgeo_sp_touchout_tl,\n    center     .tl_set:N    = \\l__fastgeo_sp_center_tl,\n    center-pt  .tl_set:N    = \\l__fastgeo_sp_center_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / hypersphere } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / hypersphere } { }",
              "previewLatex": "\\texttt{fastgeo / hypersphere}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-circle.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-conic-2",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / conic",
              "title": "Không gian khóa l3keys: fastgeo / conic",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / conic trong src/fastgeo-conic.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / conic }\n  {\n    id        .tl_set:N    = \\l__fastgeo_cn_id_tl,\n    type      .tl_set:N    = \\l__fastgeo_cn_type_tl,\n    center    .tl_set:N    = \\l__fastgeo_cn_center_tl,\n    a         .tl_set:N    = \\l__fastgeo_cn_a_tl,\n    b         .tl_set:N    = \\l__fastgeo_cn_b_tl,\n    p         .tl_set:N    = \\l__fastgeo_cn_p_tl,\n    theta     .tl_set:N    = \\l__fastgeo_cn_theta_tl,\n    foci      .clist_set:N = \\l__fastgeo_cn_foci_clist,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / conic } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / conic } { }",
              "previewLatex": "\\texttt{fastgeo / conic}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-conic.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-arc-3",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / arc",
              "title": "Không gian khóa l3keys: fastgeo / arc",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / arc trong src/fastgeo-conic.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / arc }\n  {\n    id          .tl_set:N    = \\l__fastgeo_arc_id_tl,\n    circle      .tl_set:N    = \\l__fastgeo_arc_circle_tl,\n    center      .tl_set:N    = \\l__fastgeo_arc_center_tl,\n    radius      .tl_set:N    = \\l__fastgeo_arc_r_tl,\n    r           .tl_set:N    = \\l__fastgeo_arc_r_tl,\n    start-angle .tl_set:N    = \\l__fastgeo_arc_start_tl,\n    end-angle   .tl_set:N    = \\l__fastgeo_arc_end_tl,\n    points      .clist_set:N = \\l__fastgeo_arc_points_clist,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / arc } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / arc } { }",
              "previewLatex": "\\texttt{fastgeo / arc}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-conic.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-sector-4",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / sector",
              "title": "Không gian khóa l3keys: fastgeo / sector",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / sector trong src/fastgeo-conic.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / sector }\n  {\n    id           .tl_set:N    = \\l__fastgeo_sec_id_tl,\n    type         .tl_set:N    = \\l__fastgeo_sec_type_tl,\n    circle       .tl_set:N    = \\l__fastgeo_sec_circle_tl,\n    center       .tl_set:N    = \\l__fastgeo_sec_center_tl,\n    radius       .tl_set:N    = \\l__fastgeo_sec_r_tl,\n    r            .tl_set:N    = \\l__fastgeo_sec_r_tl,\n    inner-radius .tl_set:N    = \\l__fastgeo_sec_rin_tl,\n    r-inner      .tl_set:N    = \\l__fastgeo_sec_rin_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / sector } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / sector } { }",
              "previewLatex": "\\texttt{fastgeo / sector}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-conic.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-mark-right-angle-14",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / mark right angle",
              "title": "Không gian khóa l3keys: fastgeo / mark right angle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / mark right angle trong src/fastgeo-draw.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / mark right angle }\n  {\n    size        .code:n   = { \\__fastgeo_mk_parse_coord_size:nN {#1} \\l__fastgeo_mk_size_fp },\n    style       .tl_set:N = \\l__fastgeo_mk_style_tl,\n    fill        .tl_set:N = \\l__fastgeo_mk_fill_tl,\n  }\n\n\\NewDocumentCommand \\GeoMarkRightAngle { O{} m }\n  {\n    \\fp_set:Nn \\l__fastgeo_mk_size_fp { 0.22 }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / mark right angle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / mark right angle } { }",
              "previewLatex": "\\texttt{fastgeo / mark right angle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-mark-equal-segments-15",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / mark equal segments",
              "title": "Không gian khóa l3keys: fastgeo / mark equal segments",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / mark equal segments trong src/fastgeo-draw.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / mark equal segments }\n  {\n    ticks       .int_set:N = \\l__fastgeo_mk_ticks_int,\n    size        .code:n    = { \\__fastgeo_mk_parse_coord_size:nN {#1} \\l__fastgeo_mk_size_fp },\n    gap         .fp_set:N  = \\l__fastgeo_mk_gap_fp,\n    style       .tl_set:N  = \\l__fastgeo_mk_style_tl,\n  }\n\n\\NewDocumentCommand \\GeoMarkEqualSegments { O{} m }\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / mark equal segments } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / mark equal segments } { }",
              "previewLatex": "\\texttt{fastgeo / mark equal segments}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-mark-angle-16",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / mark angle",
              "title": "Không gian khóa l3keys: fastgeo / mark angle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / mark angle trong src/fastgeo-draw.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / mark angle }\n  {\n    radius        .fp_set:N = \\l__fastgeo_mk_radius_fp,\n    arcs          .int_set:N = \\l__fastgeo_mk_arcs_int,\n    gap           .fp_set:N = \\l__fastgeo_mk_gap_fp,\n    label         .tl_set:N = \\l__fastgeo_mk_label_tl,\n    eccentricity  .fp_set:N = \\l__fastgeo_mk_ecc_fp,\n    style         .tl_set:N = \\l__fastgeo_mk_style_tl,\n    label-style   .tl_set:N = \\l__fastgeo_mk_lblstyle_tl,\n    label-style   .tl_set:N = \\l__fastgeo_mk_lblstyle_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / mark angle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / mark angle } { }",
              "previewLatex": "\\texttt{fastgeo / mark angle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-draw-line-17",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / draw line",
              "title": "Không gian khóa l3keys: fastgeo / draw line",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / draw line trong src/fastgeo-draw.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / draw line }\n  {\n    overshoot   .fp_set:N = \\l__fastgeo_mk_overshoot_fp,\n    extend      .fp_set:N = \\l__fastgeo_mk_overshoot_fp,\n    length      .fp_set:N = \\l__fastgeo_mk_length_fp,\n    style       .tl_set:N = \\l__fastgeo_mk_style_tl,\n  }\n\n\\NewDocumentCommand \\GeoDrawLine { O{} m }\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / draw line } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / draw line } { }",
              "previewLatex": "\\texttt{fastgeo / draw line}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-auto-clip-18",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / auto clip",
              "title": "Không gian khóa l3keys: fastgeo / auto clip",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / auto clip trong src/fastgeo-draw.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / auto clip }\n  {\n    focus          .clist_set:N = \\l__fastgeo_clip_focus_clist,\n    padding        .code:n      = {\n      \\fp_set:Nn \\l__fastgeo_clip_pad_fp {#1}\n      \\fp_set:Nn \\l__fastgeo_clip_padx_fp {#1}\n      \\fp_set:Nn \\l__fastgeo_clip_pady_fp {#1}\n    },\n    padding-x      .fp_set:N    = \\l__fastgeo_clip_padx_fp,\n    padding-x      .fp_set:N    = \\l__fastgeo_clip_padx_fp,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / auto clip } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / auto clip } { }",
              "previewLatex": "\\texttt{fastgeo / auto clip}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-auto-label-19",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / auto label",
              "title": "Không gian khóa l3keys: fastgeo / auto label",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / auto label trong src/fastgeo-draw.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / auto label }\n  {\n    points        .clist_set:N = \\l__fastgeo_lbl_pts_clist,\n    distance      .tl_set:N   = \\l__fastgeo_lbl_dist_tl,\n    distance-mode .tl_set:N   = \\l__fastgeo_lbl_dmode_tl,\n    distance-mode .tl_set:N   = \\l__fastgeo_lbl_dmode_tl,\n    distance_mode .meta:n     = { distance-mode = {#1} },\n    labels        .code:n     = { \\prop_set_from_keyval:Nn \\l__fastgeo_lbl_custom_prop {#1} },\n    style         .tl_set:N   = \\l__fastgeo_lbl_style_tl,\n    node-style    .tl_set:N   = \\l__fastgeo_lbl_style_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / auto label } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / auto label } { }",
              "previewLatex": "\\texttt{fastgeo / auto label}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-legend-22",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / legend",
              "title": "Không gian khóa l3keys: fastgeo / legend",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / legend trong src/fastgeo-draw.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / legend }\n  {\n    format        .tl_set:N   = \\l__fastgeo_lg_format_tl,\n    precision     .int_set:N  = \\l__fastgeo_lg_prec_int,\n    lang          .tl_set:N   = \\l__fastgeo_lg_lang_tl,\n    header        .bool_set:N = \\l__fastgeo_lg_hdr_bool,\n    align         .tl_set:N   = \\l__fastgeo_lg_align_tl,\n    label-obj     .tl_set:N   = \\l__fastgeo_lg_lbl_obj_tl,\n    label-obj     .tl_set:N   = \\l__fastgeo_lg_lbl_obj_tl,\n    label_obj     .meta:n     = { label-obj = {#1} },",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / legend } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / legend } { }",
              "previewLatex": "\\texttt{fastgeo / legend}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-draw.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-print-24",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / print",
              "title": "Không gian khóa l3keys: fastgeo / print",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / print trong src/fastgeo-export.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / print }\n  {\n    format    .tl_set:N  = \\l__fastgeo_pr_format_tl,\n    precision .int_set:N = \\l__fastgeo_pr_prec_int,\n    field     .tl_set:N  = \\l__fastgeo_pr_fieldkey_tl,\n  }\n\n\\NewDocumentCommand \\GeoPrint { O{} m o }\n  {\n    \\__fastgeo_ctx_push:n { GeoPrint }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / print } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / print } { }",
              "previewLatex": "\\texttt{fastgeo / print}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-export.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-get-25",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / get",
              "title": "Không gian khóa l3keys: fastgeo / get",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / get trong src/fastgeo-export.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / get }\n  {\n    id        .tl_set:N  = \\l__fastgeo_get_id_tl,\n    field     .tl_set:N  = \\l__fastgeo_get_field_tl,\n    format    .tl_set:N  = \\l__fastgeo_get_format_tl,\n    precision .int_set:N = \\l__fastgeo_get_prec_int,\n    into      .tl_set:N  = \\l__fastgeo_get_into_tl,\n  }\n\n\\NewDocumentCommand \\GeoGet { m O{} }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / get } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / get } { }",
              "previewLatex": "\\texttt{fastgeo / get}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-export.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-tikz-26",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / tikz",
              "title": "Không gian khóa l3keys: fastgeo / tikz",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / tikz trong src/fastgeo-export.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / tikz }\n  {\n    projection  .tl_set:N    = \\l__fastgeo_tk_proj_tl,\n    view        .clist_set:N = \\l__fastgeo_tk_view_clist,\n    angle       .tl_set:N    = \\l__fastgeo_tk_angle_tl,\n    foreshorten .tl_set:N    = \\l__fastgeo_tk_k_tl,\n    scale       .tl_set:N    = \\l__fastgeo_tk_scale_tl,\n    distance    .tl_set:N    = \\l__fastgeo_tk_dist_tl,\n    target      .clist_set:N = \\l__fastgeo_tk_target_clist,\n    axes        .tl_set:N    = \\l__fastgeo_tk_axes_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / tikz } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / tikz } { }",
              "previewLatex": "\\texttt{fastgeo / tikz}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-export.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-cons-29",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo/cons",
              "title": "Không gian khóa l3keys: fastgeo/cons",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo/cons trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo/cons }\n  {\n    id               .tl_set:N    = \\l__fastgeo_cons_id_tl ,\n    of               .clist_set:N = \\l__fastgeo_cons_of_clist ,\n    point            .tl_set:N    = \\l__fastgeo_cons_point_tl ,\n    across           .tl_set:N    = \\l__fastgeo_cons_across_tl ,\n    through          .tl_set:N    = \\l__fastgeo_cons_through_tl ,\n    perpendicular-to .clist_set:N = \\l__fastgeo_cons_perp_clist ,\n    radius           .tl_set:N    = \\l__fastgeo_cons_radius_tl ,\n    foot             .tl_set:N    = \\l__fastgeo_cons_foot_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo/cons } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo/cons } { }",
              "previewLatex": "\\texttt{fastgeo/cons}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-bitangents-38",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / bitangents",
              "title": "Không gian khóa l3keys: fastgeo / bitangents",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / bitangents trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / bitangents }\n  {\n    circle1           .tl_set:N    = \\l__fastgeo_bt_ca_tl,\n    circle2           .tl_set:N    = \\l__fastgeo_bt_cb_tl,\n    circles           .clist_set:N = \\l__fastgeo_bt_circles_clist,\n    type              .tl_set:N    = \\l__fastgeo_bt_type_tl,\n    line1             .tl_set:N    = \\l__fastgeo_bt_la_tl,\n    line2             .tl_set:N    = \\l__fastgeo_bt_lb_tl,\n    external          .clist_set:N = \\l__fastgeo_bt_ext_clist,\n    outer             .clist_set:N = \\l__fastgeo_bt_ext_clist,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / bitangents } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / bitangents } { }",
              "previewLatex": "\\texttt{fastgeo / bitangents}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-metric-distance-39",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / metric / distance",
              "title": "Không gian khóa l3keys: fastgeo / metric / distance",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / metric / distance trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / metric / distance }\n  {\n    id       .tl_set:N    = \\l__fastgeo_metric_id_tl,\n    from     .tl_set:N    = \\l__fastgeo_metric_from_tl,\n    to       .tl_set:N    = \\l__fastgeo_metric_to_tl,\n    point1   .tl_set:N    = \\l__fastgeo_metric_from_tl,\n    point2   .tl_set:N    = \\l__fastgeo_metric_to_tl,\n    points   .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    between  .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    of       .clist_set:N = \\l__fastgeo_metric_pts_clist,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / metric / distance } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / metric / distance } { }",
              "previewLatex": "\\texttt{fastgeo / metric / distance}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-metric-angle-40",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / metric / angle",
              "title": "Không gian khóa l3keys: fastgeo / metric / angle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / metric / angle trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / metric / angle }\n  {\n    id       .tl_set:N    = \\l__fastgeo_metric_id_tl,\n    of       .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    points   .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    between  .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    lines    .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    line1    .tl_set:N    = \\l__fastgeo_metric_raya_tl,\n    line2    .tl_set:N    = \\l__fastgeo_metric_rayb_tl,\n    ray1     .tl_set:N    = \\l__fastgeo_metric_raya_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / metric / angle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / metric / angle } { }",
              "previewLatex": "\\texttt{fastgeo / metric / angle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-metric-area-41",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / metric / area",
              "title": "Không gian khóa l3keys: fastgeo / metric / area",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / metric / area trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / metric / area }\n  {\n    id       .tl_set:N    = \\l__fastgeo_metric_id_tl,\n    points   .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    vertices .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    of       .clist_set:N = \\l__fastgeo_metric_pts_clist,\n    into     .tl_set:N    = \\l__fastgeo_metric_id_tl,\n    out      .tl_set:N    = \\l__fastgeo_metric_id_tl,\n    register .tl_set:N    = \\l__fastgeo_metric_reg_tl,\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / metric / area } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / metric / area } { }",
              "previewLatex": "\\texttt{fastgeo / metric / area}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-assert-43",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / assert",
              "title": "Không gian khóa l3keys: fastgeo / assert",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / assert trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / assert }\n  {\n    tol         .fp_set:N    = \\l__fastgeo_as_tol_fp,\n    tolerance   .fp_set:N    = \\l__fastgeo_as_tol_fp,\n    error-out   .tl_set:N    = \\l__fastgeo_as_errout_tl,\n    err-out     .tl_set:N    = \\l__fastgeo_as_errout_tl,\n    error_out   .tl_set:N    = \\l__fastgeo_as_errout_tl,\n    err_out     .tl_set:N    = \\l__fastgeo_as_errout_tl,\n    status-out  .tl_set:N    = \\l__fastgeo_as_statusout_tl,\n    status_out  .tl_set:N    = \\l__fastgeo_as_statusout_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / assert } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / assert } { }",
              "previewLatex": "\\texttt{fastgeo / assert}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-optimize-63",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / optimize",
              "title": "Không gian khóa l3keys: fastgeo / optimize",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / optimize trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / optimize }\n  {\n    var         .code:n    = { \\tl_set:Nx \\l__fastgeo_opt_var_tl { \\__fastgeo_clean_name:n {#1} } },\n    variable    .code:n    = { \\tl_set:Nx \\l__fastgeo_opt_var_tl { \\__fastgeo_clean_name:n {#1} } },\n    from        .fp_set:N  = \\l__fastgeo_opt_from_fp,\n    to          .fp_set:N  = \\l__fastgeo_opt_to_fp,\n    steps       .int_set:N = \\l__fastgeo_opt_steps_int,\n    step        .fp_set:N  = \\l__fastgeo_opt_step_fp,\n    mode        .tl_set:N  = \\l__fastgeo_opt_mode_tl,\n    target      .tl_set:N  = \\l__fastgeo_opt_target_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / optimize } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / optimize } { }",
              "previewLatex": "\\texttt{fastgeo / optimize}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-locus-64",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / locus",
              "title": "Không gian khóa l3keys: fastgeo / locus",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / locus trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / locus }\n  {\n    var         .code:n     = { \\tl_set:Nx \\l__fastgeo_lp_var_tl { \\__fastgeo_clean_name:n {#1} } },\n    variable    .code:n     = { \\tl_set:Nx \\l__fastgeo_lp_var_tl { \\__fastgeo_clean_name:n {#1} } },\n    from        .fp_set:N   = \\l__fastgeo_lp_from_fp,\n    to          .fp_set:N   = \\l__fastgeo_lp_to_fp,\n    step        .fp_set:N   = \\l__fastgeo_lp_step_fp,\n    steps       .int_set:N  = \\l__fastgeo_lp_steps_int,\n    point       .tl_set:N   = \\l__fastgeo_lp_point_tl,\n    style       .tl_set:N   = \\l__fastgeo_lp_style_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / locus } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / locus } { }",
              "previewLatex": "\\texttt{fastgeo / locus}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-predinside-65",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / predinside",
              "title": "Không gian khóa l3keys: fastgeo / predinside",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / predinside trong src/fastgeo-extra.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / predinside }\n  {\n    tol    .fp_set:N   = \\l__fastgeo_pred_tol_fp,\n    strict .bool_set:N = \\l__fastgeo_pred_strict_bool,\n  }\n% minimum of the barycentric coordinates of the object number #1 of the list in the triangle (numbers #2, #3, #4) -> \\l_tmpa_fp\n\\cs_new_protected:Npn \\__fastgeo_inside_min:nnnn #1 #2 #3 #4\n  {\n    \\fp_set:Nn \\l_tmpb_fp\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / predinside } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / predinside } { }",
              "previewLatex": "\\texttt{fastgeo / predinside}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-extra.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-line-68",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / line",
              "title": "Không gian khóa l3keys: fastgeo / line",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / line trong src/fastgeo-line.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / line }\n  {\n    id              .tl_set:N    = \\l__fastgeo_ln_id_tl,\n    type            .tl_set:N    = \\l__fastgeo_ln_type_tl,\n    in              .tl_set:N    = \\l__fastgeo_ln_in_tl,\n    triangle        .tl_set:N    = \\l__fastgeo_ln_in_tl,\n    quad            .tl_set:N    = \\l__fastgeo_ln_in_tl,\n    wrt             .tl_set:N    = \\l__fastgeo_ln_in_tl,\n    dim             .int_set:N   = \\l__fastgeo_ln_dim_int,\n    through         .clist_set:N = \\l__fastgeo_ln_through_clist,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / line } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / line } { }",
              "previewLatex": "\\texttt{fastgeo / line}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-line.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-plane-72",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / plane",
              "title": "Không gian khóa l3keys: fastgeo / plane",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / plane trong src/fastgeo-plane.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / plane }\n  {\n    id            .tl_set:N    = \\l__fastgeo_pl_id_tl,\n    through       .clist_set:N = \\l__fastgeo_pl_through_clist,\n    point         .tl_set:N    = \\l__fastgeo_pl_point_tl,\n    normal        .clist_set:N = \\l__fastgeo_pl_normal_clist,\n    dir1          .clist_set:N = \\l__fastgeo_pl_dira_clist,\n    dir2          .clist_set:N = \\l__fastgeo_pl_dirb_clist,\n    perp-bisector .clist_set:N = \\l__fastgeo_pl_bisect_clist,\n    tangent-to    .tl_set:N    = \\l__fastgeo_pl_tan_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / plane } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / plane } { }",
              "previewLatex": "\\texttt{fastgeo / plane}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-plane.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-setup-78",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / setup",
              "title": "Không gian khóa l3keys: fastgeo / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / setup trong src/fastgeo-point.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / setup }\n  {\n    seed     .code:n = { \\__fastgeo_set_seed:n {#1} },\n    on-error .choices:nn = { warning, error, silent }\n      { \\tl_gset_eq:NN \\g__fastgeo_on_error_tl \\l_keys_choice_tl },\n    overwrite .choices:nn = { allow, warn, error }\n      { \\tl_gset_eq:NN \\g__fastgeo_overwrite_mode_tl \\l_keys_choice_tl },\n    prefix    .tl_set:N = \\l__fastgeo_scope_prefix_tl,\n    % legacy-zero = true restores the behaviour of the earlier releases: quantities that cannot be determined\n    % (parallel lines, a missing object or attribute, weights summing to 0, ...) silently become 0 instead of nan.",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / setup } { }",
              "previewLatex": "\\texttt{fastgeo / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-point-83",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / point",
              "title": "Không gian khóa l3keys: fastgeo / point",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / point trong src/fastgeo-point.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / point }\n  {\n    id          .tl_set:N    = \\l__fastgeo_pt_id_tl,\n    pos         .code:n      = {\n      \\tl_set:Nn \\l_tmpa_tl {#1}\n      \\regex_replace_once:nnN { ^\\s*\\((.*)\\)\\s*$ } { \\1 } \\l_tmpa_tl\n      \\clist_set:NV \\l__fastgeo_pt_pos_clist \\l_tmpa_tl\n    },\n    coord       .code:n      = {\n      \\tl_set:Nn \\l_tmpa_tl {#1}",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / point } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / point } { }",
              "previewLatex": "\\texttt{fastgeo / point}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-point.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-sweep-86",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / sweep",
              "title": "Không gian khóa l3keys: fastgeo / sweep",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / sweep trong src/fastgeo-predicates.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / sweep }\n  {\n    var   .tl_set:N = \\l__fastgeo_sw_var_tl,\n    from  .fp_set:N = \\l__fastgeo_sw_from_fp,\n    to    .fp_set:N = \\l__fastgeo_sw_to_fp,\n    step  .fp_set:N = \\l__fastgeo_sw_step_fp,\n    steps .int_set:N = \\l__fastgeo_sw_steps_int,\n  }\n\n% 1. \\GeoIfCollinear{A, B, C}{<true>}{<false>}",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / sweep } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / sweep } { }",
              "previewLatex": "\\texttt{fastgeo / sweep}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-predicates.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-pred-87",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / pred",
              "title": "Không gian khóa l3keys: fastgeo / pred",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / pred trong src/fastgeo-predicates.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / pred }\n  {\n    tol .fp_set:N = \\l__fastgeo_pred_tol_fp,\n  }\n\\cs_new_protected:Npn \\__fastgeo_pred_opts:n #1\n  {\n    \\fp_set_eq:NN \\l__fastgeo_pred_tol_fp \\g__fastgeo_tol_fp\n    \\IfNoValueF {#1} { \\keys_set:nn { fastgeo / pred } {#1} }\n  }\n% Version 2.3: like the \\GeoAssert... commands, the predicates examine EVERY object of the list and check how many they get.",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / pred } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / pred } { }",
              "previewLatex": "\\texttt{fastgeo / pred}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-predicates.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-solve-96",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / solve",
              "title": "Không gian khóa l3keys: fastgeo / solve",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / solve trong src/fastgeo-solve.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / solve }\n  {\n    type          .tl_set:N    = \\l__fastgeo_sv_type_tl,\n    line          .tl_set:N    = \\l__fastgeo_sv_line_tl,\n    plane         .tl_set:N    = \\l__fastgeo_sv_plane_tl,\n    point-out     .tl_set:N    = \\l__fastgeo_sv_ptout_tl,\n    % result = <name>: the name of the (single) object the solver makes, whatever its kind (DG-03 #26); a solver only\n    % looks at the output key of its own kind, the others are ignored\n    result        .code:n      =\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / solve } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / solve } { }",
              "previewLatex": "\\texttt{fastgeo / solve}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-solve.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-xf-101",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo/xf",
              "title": "Không gian khóa l3keys: fastgeo/xf",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo/xf trong src/fastgeo-transform.code.tex.",
              "definition": "\\keys_define:nn { fastgeo/xf }\n  {\n    id     .tl_set:N = \\l__fastgeo_xf_id_tl ,\n    point  .tl_set:N = \\l__fastgeo_xf_point_tl ,\n    line   .tl_set:N = \\l__fastgeo_xf_line_tl ,\n    circle .tl_set:N = \\l__fastgeo_xf_circle_tl ,\n    object .tl_set:N = \\l__fastgeo_xf_object_tl ,\n    ratio  .tl_set:N = \\l__fastgeo_xf_ratio_tl\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo/xf } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo/xf } { }",
              "previewLatex": "\\texttt{fastgeo/xf}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-transform.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-xfinv-102",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo/xfinv",
              "title": "Không gian khóa l3keys: fastgeo/xfinv",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo/xfinv trong src/fastgeo-transform.code.tex.",
              "definition": "\\keys_define:nn { fastgeo/xfinv }\n  {\n    id     .tl_set:N = \\l__fastgeo_xf_id_tl ,\n    point  .tl_set:N = \\l__fastgeo_xf_point_tl ,\n    line   .tl_set:N = \\l__fastgeo_xf_line_tl ,\n    circle .tl_set:N = \\l__fastgeo_xf_circle_tl ,\n    object .tl_set:N = \\l__fastgeo_xf_object_tl\n  }\n\n\\cs_new_protected:Npn \\__fastgeo_xf_reset:",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo/xfinv } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo/xfinv } { }",
              "previewLatex": "\\texttt{fastgeo/xfinv}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-transform.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-triangle-105",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / triangle",
              "title": "Không gian khóa l3keys: fastgeo / triangle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / triangle trong src/fastgeo-triangle.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / triangle }\n  {\n    objects  .choices:nn = { lean , all , core }\n      {\n        \\bool_set:Nn \\l__fastgeo_tri_objall_bool { \\str_if_eq_p:Vn \\l_keys_choice_tl { all } }\n        \\bool_set:Nn \\l__fastgeo_tri_objcore_bool { \\str_if_eq_p:Vn \\l_keys_choice_tl { core } }\n      },\n    level    .int_set:N   = \\l__fastgeo_tri_levelkey_int,\n    id       .tl_set:N    = \\l__fastgeo_tri_id_tl,\n    vertices .clist_set:N = \\l__fastgeo_tri_verts_clist,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / triangle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / triangle } { }",
              "previewLatex": "\\texttt{fastgeo / triangle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-key-fastgeo-triangle-centers-106",
              "groupId": "geo-compute-internal-keys",
              "name": "fastgeo / triangle / centers",
              "title": "Không gian khóa l3keys: fastgeo / triangle / centers",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgeo / triangle / centers trong src/fastgeo-triangle.code.tex.",
              "definition": "\\keys_define:nn { fastgeo / triangle / centers }\n  {\n    centroid     .tl_set:N = \\l__fastgeo_tc_centroid_tl,\n    orthocenter  .tl_set:N = \\l__fastgeo_tc_ortho_tl,\n    circumcenter .tl_set:N = \\l__fastgeo_tc_circum_tl,\n    incenter     .tl_set:N = \\l__fastgeo_tc_incenter_tl,\n    ninepoint    .tl_set:N = \\l__fastgeo_tc_nine_tl,\n    symmedian    .tl_set:N = \\l__fastgeo_tc_symmedian_tl,\n    excenter-a   .tl_set:N = \\l__fastgeo_tc_exa_tl,\n    excenterA    .meta:n   = { excenter-a = {#1} },",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgeo / triangle / centers } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgeo / triangle / centers } { }",
              "previewLatex": "\\texttt{fastgeo / triangle / centers}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgeo-triangle.code.tex"
            },
            {
              "id": "geo-compute-key-geodraw-common-114",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / common",
              "title": "Không gian khóa l3keys: geodraw / common",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / common trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / common }\n  {\n    role      .tl_set:N = \\l__geodraw_role_tl ,\n    primary   .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { primary } } ,\n    secondary .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { secondary } } ,\n    auxiliary .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { auxiliary } } ,\n    accent    .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { accent } } ,\n    hidden    .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { hidden } } ,\n    locus     .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { locus } } ,\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / common } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / common } { }",
              "previewLatex": "\\texttt{geodraw / common}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-figure-117",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / figure",
              "title": "Không gian khóa l3keys: geodraw / figure",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / figure trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / figure }\n  {\n    theme          .tl_set:N   = \\l__geodraw_theme_tl ,\n    canvas         .tl_set:N   = \\l__geodraw_canvas_tl ,\n    canvas-padding .tl_set:N   = \\l__geodraw_cpad_tl ,\n    projection     .tl_set:N   = \\l__geodraw_proj_tl ,\n    view           .tl_set:N   = \\l__geodraw_view_tl ,\n    axes           .tl_set:N   = \\l__geodraw_axes_tl ,\n    layers         .bool_set:N = \\l__geodraw_layers_bool ,\n    fit-width      .tl_set:N   = \\l__geodraw_fitw_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / figure } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / figure } { }",
              "previewLatex": "\\texttt{geodraw / figure}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-theme-120",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / theme",
              "title": "Không gian khóa l3keys: geodraw / theme",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / theme trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / theme }\n  {\n    inherits .code:n = { \\tl_set:Ne \\l__geodraw_parent_tl {#1} \\tl_trim_spaces:N \\l__geodraw_parent_tl } ,\n    unknown  .code:n = { \\__geodraw_theme_element:n { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\__geodraw_copy_parent_keys:nn #1 #2\n  {\n    \\clist_map_inline:Nn #2\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / theme } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / theme } { }",
              "previewLatex": "\\texttt{geodraw / theme}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-viewport-123",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / viewport",
              "title": "Không gian khóa l3keys: geodraw / viewport",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / viewport trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / viewport }\n  {\n    padding        .code:n     = { \\fp_set:Nn \\l__geodraw_vp_padx_fp {#1} \\fp_set:Nn \\l__geodraw_vp_pady_fp {#1} } ,\n    padding-x      .fp_set:N   = \\l__geodraw_vp_padx_fp ,\n    padding-y      .fp_set:N   = \\l__geodraw_vp_pady_fp ,\n    aspect         .tl_set:N   = \\l__geodraw_vp_aspect_tl ,\n    fit-width      .code:n     = { \\fp_set:Nn \\l__geodraw_vp_fitw_fp { \\dim_to_fp:n {#1} } } ,\n    fit-height     .code:n     = { \\fp_set:Nn \\l__geodraw_vp_fith_fp { \\dim_to_fp:n {#1} } } ,\n    label-margin   .code:n     = { \\fp_set:Nn \\l__geodraw_vp_lmargin_fp { \\dim_to_fp:n {#1} } } ,\n    draw           .bool_set:N = \\l__geodraw_vp_draw_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / viewport } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / viewport } { }",
              "previewLatex": "\\texttt{geodraw / viewport}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-grid-124",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / grid",
              "title": "Không gian khóa l3keys: geodraw / grid",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / grid trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / grid }\n  {\n    grid         .bool_set:N = \\l__geodraw_gr_grid_bool ,\n    subgrid      .bool_set:N = \\l__geodraw_gr_sub_bool ,\n    step         .code:n     = { \\fp_set:Nn \\l__geodraw_gr_xstep_fp {#1} \\fp_set:Nn \\l__geodraw_gr_ystep_fp {#1} \\fp_set:Nn \\l__geodraw_gr_zstep_fp {#1} } ,\n    x-step       .fp_set:N   = \\l__geodraw_gr_xstep_fp ,\n    y-step       .fp_set:N   = \\l__geodraw_gr_ystep_fp ,\n    z-step       .fp_set:N   = \\l__geodraw_gr_zstep_fp ,\n    x-ticks      .tl_set:N   = \\l__geodraw_gr_xticks_tl ,\n    axes         .bool_set:N = \\l__geodraw_gr_axes_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / grid } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / grid } { }",
              "previewLatex": "\\texttt{geodraw / grid}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-1-125",
              "groupId": "geo-compute-internal-keys",
              "name": "#1",
              "title": "Không gian khóa l3keys: #1",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module #1 trong drivers/fastgeo-draw.sty.",
              "definition": "    \\keys_define:nn {#1}\n      {\n        role       .tl_set:N = \\l__geodraw_role_tl ,\n        primary    .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { primary } } ,\n        secondary  .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { secondary } } ,\n        auxiliary  .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { auxiliary } } ,\n        accent     .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { accent } } ,\n        hidden     .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { hidden } } ,\n        locus      .code:n   = { \\tl_set:Nn \\l__geodraw_role_tl { locus } } ,\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { #1 } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { #1 } { }",
              "previewLatex": "\\texttt{#1}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-point-126",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / point",
              "title": "Không gian khóa l3keys: geodraw / point",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / point trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / point }\n  {\n    shape  .tl_set:N   = \\l__geodraw_pt_shape_tl ,\n    size   .code:n     = { \\__geodraw_parse_paper_dim:nnN {#1} { pt } \\l__geodraw_pt_size_tl } ,\n    label  .bool_set:N = \\l__geodraw_pt_lbl_bool ,\n    labels .tl_set:N   = \\l__geodraw_pt_lbls_tl ,\n  }\n\n\\NewDocumentCommand \\GeoDrawPoint { O{} m }\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / point } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / point } { }",
              "previewLatex": "\\texttt{geodraw / point}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-segment-127",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / segment",
              "title": "Không gian khóa l3keys: geodraw / segment",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / segment trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / segment }\n  {\n    extend       .code:n     = { \\fp_set:Nn \\l__geodraw_seg_exta_fp {#1} \\fp_set:Nn \\l__geodraw_seg_extb_fp {#1} } ,\n    extend-start .fp_set:N   = \\l__geodraw_seg_exta_fp ,\n    extend-end   .fp_set:N   = \\l__geodraw_seg_extb_fp ,\n    label        .tl_set:N   = \\l__geodraw_seg_lbl_tl ,\n    label-pos    .tl_set:N   = \\l__geodraw_seg_lpos_tl ,\n    sloped       .bool_set:N = \\l__geodraw_seg_sloped_bool ,\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / segment } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / segment } { }",
              "previewLatex": "\\texttt{geodraw / segment}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-ray-128",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / ray",
              "title": "Không gian khóa l3keys: geodraw / ray",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / ray trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / ray }\n  {\n    length    .tl_set:N = \\l__geodraw_ray_len_tl ,\n    label     .tl_set:N = \\l__geodraw_ray_lbl_tl ,\n    label-pos .tl_set:N = \\l__geodraw_ray_lpos_tl ,\n  }\n\n\\NewDocumentCommand \\GeoDrawRay { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_ray_len_tl { auto }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / ray } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / ray } { }",
              "previewLatex": "\\texttt{geodraw / ray}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-line-129",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / line",
              "title": "Không gian khóa l3keys: geodraw / line",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / line trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / line }\n  {\n    length    .tl_set:N = \\l__geodraw_ln_len_tl ,\n    label     .tl_set:N = \\l__geodraw_ln_lbl_tl ,\n    label-pos .tl_set:N = \\l__geodraw_ln_lpos_tl ,\n  }\n\n\\DeclareDocumentCommand \\GeoDrawLine { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_ln_len_tl { auto }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / line } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / line } { }",
              "previewLatex": "\\texttt{geodraw / line}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-vector-130",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / vector",
              "title": "Không gian khóa l3keys: geodraw / vector",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / vector trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / vector }\n  {\n    label     .tl_set:N = \\l__geodraw_vec_lbl_tl ,\n    label-pos .tl_set:N = \\l__geodraw_vec_lpos_tl ,\n  }\n\n\\NewDocumentCommand \\GeoDrawVector { O{} m }\n  {\n    \\tl_clear:N \\l__geodraw_vec_lbl_tl\n    \\tl_set:Nn \\l__geodraw_vec_lpos_tl { above }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / vector } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / vector } { }",
              "previewLatex": "\\texttt{geodraw / vector}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-circle-131",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / circle",
              "title": "Không gian khóa l3keys: geodraw / circle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / circle trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / circle }\n  {\n    show-center  .bool_set:N = \\l__geodraw_cir_ctr_bool ,\n    show-radius  .tl_set:N   = \\l__geodraw_cir_radang_tl ,\n    radius-label .tl_set:N   = \\l__geodraw_cir_radlbl_tl ,\n    pattern      .tl_set:N   = \\l__geodraw_cir_pat_tl ,\n  }\n\n\\NewDocumentCommand \\GeoDrawCircle { O{} m }\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / circle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / circle } { }",
              "previewLatex": "\\texttt{geodraw / circle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-arc-132",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / arc",
              "title": "Không gian khóa l3keys: geodraw / arc",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / arc trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / arc } { label .tl_set:N = \\l__geodraw_arc_lbl_tl }\n\n\\NewDocumentCommand \\GeoDrawArc { O{} m }\n  {\n    \\tl_clear:N \\l__geodraw_arc_lbl_tl\n    \\__geodraw_parse_opts:nn { geodraw / arc } {#1}\n    \\clist_map_inline:nn {#2}\n      {\n        \\bool_set_true:N \\l__geodraw_ok_bool\n        \\GeoIfDefined {##1}",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / arc } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / arc } { }",
              "previewLatex": "\\texttt{geodraw / arc}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-sector-133",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / sector",
              "title": "Không gian khóa l3keys: geodraw / sector",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / sector trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / sector }\n  {\n    fill         .tl_set:N = \\l__geodraw_sec_fill_tl ,\n    fill-opacity .tl_set:N = \\l__geodraw_sec_fop_tl ,\n    pattern      .tl_set:N = \\l__geodraw_sec_pat_tl ,\n  }\n\n\\NewDocumentCommand \\GeoDrawSector { O{} m }\n  {\n    \\tl_clear:N \\l__geodraw_sec_fill_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / sector } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / sector } { }",
              "previewLatex": "\\texttt{geodraw / sector}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-polygon-134",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / polygon",
              "title": "Không gian khóa l3keys: geodraw / polygon",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / polygon trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / polygon }\n  {\n    show-vertices .bool_set:N = \\l__geodraw_poly_verts_bool ,\n    pattern       .tl_set:N   = \\l__geodraw_poly_pat_tl ,\n  }\n\n\\NewDocumentCommand \\GeoDrawPolygon { O{} m }\n  {\n    \\bool_set_false:N \\l__geodraw_poly_verts_bool\n    \\tl_clear:N \\l__geodraw_poly_pat_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / polygon } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / polygon } { }",
              "previewLatex": "\\texttt{geodraw / polygon}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-conic-135",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / conic",
              "title": "Không gian khóa l3keys: geodraw / conic",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / conic trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / conic }\n  {\n    samples         .int_set:N  = \\l__geodraw_con_samples_int ,\n    domain          .tl_set:N   = \\l__geodraw_con_domain_tl ,\n    show-foci       .bool_set:N = \\l__geodraw_con_foci_bool ,\n    show-asymptotes .bool_set:N = \\l__geodraw_con_asym_bool ,\n    show-directrix  .bool_set:N = \\l__geodraw_con_dir_bool ,\n    show-axes       .bool_set:N = \\l__geodraw_con_axes_bool ,\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / conic } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / conic } { }",
              "previewLatex": "\\texttt{geodraw / conic}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-locus-136",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / locus",
              "title": "Không gian khóa l3keys: geodraw / locus",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / locus trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / locus }\n  {\n    var            .tl_set:N   = \\l__geodraw_loc_var_tl ,\n    from           .fp_set:N   = \\l__geodraw_loc_from_fp ,\n    to             .fp_set:N   = \\l__geodraw_loc_to_fp ,\n    steps          .int_set:N  = \\l__geodraw_loc_steps_int ,\n    point          .tl_set:N   = \\l__geodraw_loc_pt_tl ,\n    cycle          .bool_set:N = \\l__geodraw_loc_cycle_bool ,\n    smooth         .bool_set:N = \\l__geodraw_loc_smooth_bool ,\n    jump-threshold .fp_set:N   = \\l__geodraw_loc_jump_fp ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / locus } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / locus } { }",
              "previewLatex": "\\texttt{geodraw / locus}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-plane-137",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / plane",
              "title": "Không gian khóa l3keys: geodraw / plane",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / plane trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / plane }\n  {\n    size         .fp_set:N = \\l__geodraw_pln_size_fp ,\n    center       .tl_set:N = \\l__geodraw_pln_ctr_tl ,\n    through      .tl_set:N = \\l__geodraw_pln_thr_tl ,\n    label        .tl_set:N = \\l__geodraw_pln_lbl_tl ,\n    label-corner .tl_set:N = \\l__geodraw_pln_cor_tl ,\n    fill         .tl_set:N = \\l__geodraw_pln_fill_tl ,\n    fill-opacity .tl_set:N = \\l__geodraw_pln_fop_tl ,\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / plane } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / plane } { }",
              "previewLatex": "\\texttt{geodraw / plane}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-sphere-138",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / sphere",
              "title": "Không gian khóa l3keys: geodraw / sphere",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / sphere trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / sphere }\n  {\n    equator      .bool_set:N = \\l__geodraw_sph_eq_bool ,\n    tilt         .fp_set:N   = \\l__geodraw_sph_tilt_fp ,\n    show-center  .bool_set:N = \\l__geodraw_sph_ctr_bool ,\n    show-radius  .tl_set:N   = \\l__geodraw_sph_rad_tl ,\n    radius-label .tl_set:N   = \\l__geodraw_sph_radlbl_tl ,\n    cut-by       .tl_set:N   = \\l__geodraw_sph_cut_tl ,\n    shade        .bool_set:N = \\l__geodraw_sph_shade_bool ,\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / sphere } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / sphere } { }",
              "previewLatex": "\\texttt{geodraw / sphere}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-solid-139",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / solid",
              "title": "Không gian khóa l3keys: geodraw / solid",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / solid trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / solid }\n  {\n    shape          .tl_set:N   = \\l__geodraw_sol_shape_tl ,\n    faces          .tl_set:N   = \\l__geodraw_sol_faces_tl ,\n    highlight-face .tl_set:N   = \\l__geodraw_sol_hface_tl ,\n    fill-faces     .bool_set:N = \\l__geodraw_sol_fill_bool ,\n    center         .tl_set:N   = \\l__geodraw_sol_ctr_tl ,\n    top            .tl_set:N   = \\l__geodraw_sol_top_tl ,\n    apex           .tl_set:N   = \\l__geodraw_sol_apex_tl ,\n    radius         .fp_set:N   = \\l__geodraw_sol_rad_fp ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / solid } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / solid } { }",
              "previewLatex": "\\texttt{geodraw / solid}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-mark-right-140",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / mark-right",
              "title": "Không gian khóa l3keys: geodraw / mark-right",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / mark-right trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / mark-right }\n  {\n    mark .tl_set:N = \\l__geodraw_ra_mark_tl ,\n    size .tl_set:N = \\l__geodraw_ra_size_tl ,\n    fill .tl_set:N = \\l__geodraw_ra_fill_tl ,\n  }\n\n\\DeclareDocumentCommand \\GeoMarkRightAngle { O{} m }\n  {\n    \\tl_set:Nn \\l__geodraw_ra_mark_tl { square }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / mark-right } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / mark-right } { }",
              "previewLatex": "\\texttt{geodraw / mark-right}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-mark-angle-141",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / mark-angle",
              "title": "Không gian khóa l3keys: geodraw / mark-angle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / mark-angle trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / mark-angle }\n  {\n    radius       .tl_set:N   = \\l__geodraw_ang_rad_tl ,\n    arcs         .int_set:N  = \\l__geodraw_ang_arcs_int ,\n    ticks        .int_set:N  = \\l__geodraw_ang_ticks_int ,\n    gap          .tl_set:N   = \\l__geodraw_ang_gap_tl ,\n    reflex       .bool_set:N = \\l__geodraw_ang_ref_bool ,\n    directed     .bool_set:N = \\l__geodraw_ang_dir_bool ,\n    fill         .tl_set:N   = \\l__geodraw_ang_fill_tl ,\n    label        .tl_set:N   = \\l__geodraw_ang_lbl_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / mark-angle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / mark-angle } { }",
              "previewLatex": "\\texttt{geodraw / mark-angle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-mark-equal-142",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / mark-equal",
              "title": "Không gian khóa l3keys: geodraw / mark-equal",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / mark-equal trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / mark-equal }\n  {\n    mark  .tl_set:N  = \\l__geodraw_eq_mark_tl ,\n    ticks .int_set:N = \\l__geodraw_eq_ticks_int ,\n    size  .tl_set:N  = \\l__geodraw_eq_size_tl ,\n    gap   .tl_set:N  = \\l__geodraw_eq_gap_tl ,\n    tilt  .fp_set:N  = \\l__geodraw_eq_tilt_fp ,\n  }\n\n\\NewDocumentCommand \\GeoMarkEqual { O{} m }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / mark-equal } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / mark-equal } { }",
              "previewLatex": "\\texttt{geodraw / mark-equal}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-mark-parallel-143",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / mark-parallel",
              "title": "Không gian khóa l3keys: geodraw / mark-parallel",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / mark-parallel trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / mark-parallel }\n  {\n    arrows .int_set:N = \\l__geodraw_par_arr_int ,\n    pos    .fp_set:N  = \\l__geodraw_par_pos_fp ,\n    size   .tl_set:N  = \\l__geodraw_par_size_tl ,\n    gap    .tl_set:N  = \\l__geodraw_par_gap_tl ,\n  }\n\n\\NewDocumentCommand \\GeoMarkParallel { O{} m }\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / mark-parallel } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / mark-parallel } { }",
              "previewLatex": "\\texttt{geodraw / mark-parallel}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-mark-length-144",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / mark-length",
              "title": "Không gian khóa l3keys: geodraw / mark-length",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / mark-length trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / mark-length }\n  {\n    label  .tl_set:N   = \\l__geodraw_len_lbl_tl ,\n    style  .tl_set:N   = \\l__geodraw_len_sty_tl ,\n    offset .tl_set:N   = \\l__geodraw_len_off_tl ,\n    side   .tl_set:N   = \\l__geodraw_len_side_tl ,\n    sloped .bool_set:N = \\l__geodraw_len_sloped_bool ,\n  }\n\n\\NewDocumentCommand \\GeoMarkLength { O{} m }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / mark-length } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / mark-length } { }",
              "previewLatex": "\\texttt{geodraw / mark-length}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            },
            {
              "id": "geo-compute-key-geodraw-label-145",
              "groupId": "geo-compute-internal-keys",
              "name": "geodraw / label",
              "title": "Không gian khóa l3keys: geodraw / label",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module geodraw / label trong drivers/fastgeo-draw.sty.",
              "definition": "\\keys_define:nn { geodraw / label }\n  {\n    mode       .tl_set:N   = \\l__geodraw_lbl_mode_tl ,\n    pos        .code:n     = { \\tl_set:Nn \\l__geodraw_lbl_pos_tl {#1} \\bool_set_true:N \\l__geodraw_lbl_posset_bool } ,\n    distance   .code:n     = { \\__geodraw_parse_paper_dim:nnN {#1} { mm } \\l__geodraw_lbl_dist_tl } ,\n    labels     .code:n     = { \\prop_set_from_keyval:Nn \\l__geodraw_lbl_map_prop {#1} } ,\n    text       .code:n     = { \\tl_set:Nn \\l__geodraw_lbl_text_tl {#1} \\bool_set_true:N \\l__geodraw_lbl_posset_bool } ,\n    halo       .bool_set:N = \\l__geodraw_lbl_halo_bool ,\n    auto-avoid .bool_set:N = \\l__geodraw_lbl_aavoid_bool ,\n    avoid      .clist_set:N = \\l__geodraw_lbl_avoid_clist ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { geodraw / label } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { geodraw / label } { }",
              "previewLatex": "\\texttt{geodraw / label}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgeo-draw.sty"
            }
          ]
        }
      ]
    }
  ]
};
