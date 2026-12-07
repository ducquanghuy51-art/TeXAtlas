import type { LatexLibrary } from '../../types/latex';

export const linAlgComputeLibrary: LatexLibrary = {
  "id": "linalg-compute",
  "name": "LinAlgCompute · Đại số tuyến tính & Tối ưu",
  "packageTag": "fastlinalg.sty",
  "description": "Ma trận, khử Gauss, hệ phương trình tuyến tính có tham số, hệ bất phương trình hai ẩn và quy hoạch tuyến tính.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 55 lệnh công khai của LinAlgCompute (fastlinalg.sty).",
      "groups": [
        {
          "id": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-lpversion-0",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPVersion",
              "title": "LPVersion (src/lpcompute-msg.code.tex)",
              "summary": "Trả về chuỗi phiên bản gói hiện tại (3.0.0-alpha.4).",
              "definition": "\\NewExpandableDocumentCommand \\LPVersion { } { 3.0.0-alpha.4 }\n\\NewExpandableDocumentCommand \\LPVersionDate { } { 2026-11-20 }\n\n\\tl_new:N   \\g__lpcompute_on_error_tl\n\\tl_gset:Nn \\g__lpcompute_on_error_tl { error }\n\\tl_new:N   \\g__lpcompute_locale_tl\n\\tl_gset:Nn \\g__lpcompute_locale_tl { vi }\n\\bool_new:N \\g__lpcompute_strict_bool\n\\seq_new:N  \\g__lpcompute_setup_stack_seq\n\\tl_new:N   \\l__lpcompute_setup_tmp_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPVersion."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{fastlinalg}: \\textbf{\\LPVersion}",
              "previewLatex": "\\texttt{\\textbackslash LPVersion}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpversiondate-1",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPVersionDate",
              "title": "LPVersionDate (src/lpcompute-msg.code.tex)",
              "summary": "Trả về ngày phát hành phiên bản gói (2026-11-20).",
              "definition": "\\NewExpandableDocumentCommand \\LPVersionDate { } { 2026-11-20 }\n\n\\tl_new:N   \\g__lpcompute_on_error_tl\n\\tl_gset:Nn \\g__lpcompute_on_error_tl { error }\n\\tl_new:N   \\g__lpcompute_locale_tl\n\\tl_gset:Nn \\g__lpcompute_locale_tl { vi }\n\\bool_new:N \\g__lpcompute_strict_bool\n\\seq_new:N  \\g__lpcompute_setup_stack_seq\n\\tl_new:N   \\l__lpcompute_setup_tmp_tl\n\\seq_new:N  \\l__lpcompute_rv_req_seq",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPVersionDate."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{fastlinalg}: \\textbf{\\LPVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash LPVersionDate}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lprequireversion-2",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPRequireVersion",
              "title": "LPRequireVersion (src/lpcompute-msg.code.tex)",
              "summary": "Kiểm tra phiên bản tối thiểu yêu cầu; báo lỗi version-too-old nếu cũ hơn.",
              "definition": "\\NewDocumentCommand \\LPRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__lpcompute_rv_req_seq { . } {#1}\n    \\tl_set:Ne \\l__lpcompute_rv_tmp_tl { \\LPVersion }\n    \\seq_set_split:NnV \\l__lpcompute_rv_cur_seq { . } \\l__lpcompute_rv_tmp_tl\n    \\int_compare:nNnT\n      { \\__lpcompute_rv_number:N \\l__lpcompute_rv_req_seq }\n      > { \\__lpcompute_rv_number:N \\l__lpcompute_rv_cur_seq }\n      { \\msg_error:nne { lpcompute } { version-too-old } { required~#1,~loaded~\\LPVersion } }\n  }",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_rv_number:N",
                  "targetId": "linalg-compute-int-lpcompute-rv-number-n-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\LPVersion}).",
              "previewLatex": "\\texttt{\\textbackslash LPRequireVersion}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpsetup-3",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPSetup",
              "title": "LPSetup (src/lpcompute-msg.code.tex)",
              "summary": "Cấu hình tập trung (on-error, locale, strict).",
              "definition": "\\NewDocumentCommand \\LPSetup { m }\n  { \\keys_set:nn { lpcompute / setup } {#1} }\n\n\\NewDocumentCommand \\LPSetupPush { }\n  {\n    \\seq_gpush:Nx \\g__lpcompute_setup_stack_seq\n      {\n        on-error = \\g__lpcompute_on_error_tl ,\n        locale   = \\g__lpcompute_locale_tl ,\n        strict   = \\bool_if:NTF \\g__lpcompute_strict_bool { true } { false }",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPSetup."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSetup{on-error=warning, locale=vi, strict=true}\n\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\nNghiệm: \\(x = \\LPVal{G.x},\\; y = \\LPVal{G.y}\\).",
              "previewLatex": "\\texttt{\\textbackslash LPSetup}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpsetuppush-4",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPSetupPush",
              "title": "LPSetupPush (src/lpcompute-msg.code.tex)",
              "summary": "Lưu snapshot cấu hình \\LPSetup vào ngăn xếp.",
              "definition": "\\NewDocumentCommand \\LPSetupPush { }\n  {\n    \\seq_gpush:Nx \\g__lpcompute_setup_stack_seq\n      {\n        on-error = \\g__lpcompute_on_error_tl ,\n        locale   = \\g__lpcompute_locale_tl ,\n        strict   = \\bool_if:NTF \\g__lpcompute_strict_bool { true } { false }\n      }\n  }",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPSetupPush",
                "parameters": []
              },
              "exampleCode": "\\LPSetupPush\n\\LPSetup{on-error=silent, locale=en}\n\\LPSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{LPSetup}.",
              "previewLatex": "\\texttt{\\textbackslash LPSetupPush}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpsetuppop-5",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPSetupPop",
              "title": "LPSetupPop (src/lpcompute-msg.code.tex)",
              "summary": "Khôi phục cấu hình \\LPSetup từ đỉnh ngăn xếp.",
              "definition": "\\NewDocumentCommand \\LPSetupPop { }\n  {\n    \\seq_gpop:NNT \\g__lpcompute_setup_stack_seq \\l__lpcompute_setup_tmp_tl\n      { \\keys_set:nV { lpcompute / setup } \\l__lpcompute_setup_tmp_tl }\n  }",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPSetupPop."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPSetupPop",
                "parameters": []
              },
              "exampleCode": "\\LPSetupPush\n\\LPSetup{locale=en}\n\\LPSetupPop\nNgăn xếp cấu hình \\texttt{LPSetup} đã được khôi phục.",
              "previewLatex": "\\texttt{\\textbackslash LPSetupPop}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpclearworkspace-6",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPClearWorkspace",
              "title": "LPClearWorkspace (src/lpcompute-store.code.tex)",
              "summary": "Xóa toàn bộ đối tượng đã đăng ký trong workspace hiện tại.",
              "definition": "\\NewDocumentCommand \\LPClearWorkspace { }\n  {\\seq_map_inline:Nn \\g__lpcompute_scope_ids_seq\n     {\\prop_if_exist:cT{g__lpcompute_obj_##1_prop}{\\prop_gclear:c{g__lpcompute_obj_##1_prop}}}\n   \\prop_gclear:N \\g__lpcompute_registry_type_prop\n   \\prop_gclear:N \\g__lpcompute_registry_state_prop\n   \\seq_gclear:N \\g__lpcompute_scope_ids_seq\n   \\seq_gclear:N \\g__lpcompute_scope_marks_seq}\n\n\\NewDocumentCommand \\LPScopeBegin { }\n  {\\seq_gpush:Nx \\g__lpcompute_scope_marks_seq { \\int_eval:n { \\seq_count:N \\g__lpcompute_scope_ids_seq } }}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPClearWorkspace."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\LPMatrix{M}[entries={1/2,2;3,-4/5}]\n\\LPClearWorkspace\nĐã xóa toàn bộ workspace đại số tuyến tính.",
              "previewLatex": "\\texttt{\\textbackslash LPClearWorkspace}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpscopebegin-7",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPScopeBegin",
              "title": "LPScopeBegin (src/lpcompute-store.code.tex)",
              "summary": "Đánh dấu mốc bắt đầu phạm vi đối tượng cục bộ.",
              "definition": "\\NewDocumentCommand \\LPScopeBegin { }\n  {\\seq_gpush:Nx \\g__lpcompute_scope_marks_seq { \\int_eval:n { \\seq_count:N \\g__lpcompute_scope_ids_seq } }}\n\n\\NewDocumentCommand \\LPScopeEnd { }\n  {\\seq_gpop:NNT \\g__lpcompute_scope_marks_seq \\l__lpcompute_scope_mark_tl\n     {\\int_while_do:nNnn { \\seq_count:N \\g__lpcompute_scope_ids_seq } > { \\l__lpcompute_scope_mark_tl }\n        {\\seq_gpop_right:NNT \\g__lpcompute_scope_ids_seq \\l__lpcompute_scope_id_tl\n           {\\__lpcompute_store_delete:V \\l__lpcompute_scope_id_tl}}}}\n\n\\NewDocumentEnvironment { LPScope } { O{} }",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPScopeBegin."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\LPScopeBegin\n\\LPMatrix{Mtmp}[entries={1,0;0,1}]\nTrong phạm vi: số dòng = \\(\\LPVal{Mtmp.rows}\\)\n\\LPScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash LPScopeBegin}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpscopeend-8",
              "groupId": "linalg-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\LPScopeEnd",
              "title": "LPScopeEnd (src/lpcompute-store.code.tex)",
              "summary": "Thu hồi các đối tượng được tạo từ \\LPScopeBegin (và hỗ trợ môi trường LPScope).",
              "definition": "\\NewDocumentCommand \\LPScopeEnd { }\n  {\\seq_gpop:NNT \\g__lpcompute_scope_marks_seq \\l__lpcompute_scope_mark_tl\n     {\\int_while_do:nNnn { \\seq_count:N \\g__lpcompute_scope_ids_seq } > { \\l__lpcompute_scope_mark_tl }\n        {\\seq_gpop_right:NNT \\g__lpcompute_scope_ids_seq \\l__lpcompute_scope_id_tl\n           {\\__lpcompute_store_delete:V \\l__lpcompute_scope_id_tl}}}}\n\n\\NewDocumentEnvironment { LPScope } { O{} }\n  {\\group_begin: \\LPScopeBegin \\tl_if_blank:nF {#1} { \\LPSetup{#1} }}\n  {\\LPScopeEnd \\group_end:}\n% A solver receives the ID and edits the local stage. It signals errors",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPScopeEnd."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\LPScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\LPScopeBegin\n\\LPMatrix{Mtmp}[entries={1,0;0,1}]\n\\LPScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash LPScopeEnd}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
          "name": "2. Khởi tạo & Giải Hệ, Ma trận, Quy hoạch tuyến tính",
          "description": "Nhóm lệnh 2. Khởi tạo & Giải Hệ, Ma trận, Quy hoạch tuyến tính thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-lpsolve-9",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LPSolve",
              "title": "LPSolve (src/lpcompute-store.code.tex)",
              "summary": "Xử lý đối tượng đã khai báo bằng cấu hình lưu tại thời điểm khai báo.",
              "definition": "\\NewDocumentCommand\\LPSolve{m}\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\prop_get:NnNTF\\g__lpcompute_registry_type_prop{#1}\\l__lpcompute_type_tl\n     {\\str_if_eq:eeT{\\prop_item:Nn\\g__lpcompute_registry_state_prop{#1}}{pending}\n       {\\prop_set_eq:Nc\\l__lpcompute_stage_prop{g__lpcompute_obj_#1_prop}\n        \\tl_set:Nn\\l__lpcompute_id_tl{#1}\n        \\__lpcompute_store_solve:n{#1}}}\n     {\\__lpcompute_fail:nn{unknown-id}{\\string\\LPSolve~#1}}\n   \\group_end:}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_store_solve:n",
                  "targetId": "linalg-compute-int-lpcompute-store-solve-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPSolve{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{Gr}[eq={x+y=3, x-y=1}, solve=false]\n\\LPSolve{Gr}\nNghiệm sau khi giải: \\((x, y) = (\\LPVal{Gr.x},\\, \\LPVal{Gr.y})\\).",
              "previewLatex": "\\texttt{\\textbackslash LPSolve}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpsystem-10",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LPSystem",
              "title": "LPSystem (src/lpcompute-store.code.tex)",
              "summary": "Khai báo và giải hệ tuyến tính theo biến đã chọn, hoặc biện luận hệ hai ẩn theo một tham số.",
              "definition": "\\NewDocumentCommand\\LPSystem{m O{}}{\\__lpcompute_dispatch:nnnn{system}{\\string\\LPSystem}{#1}{#2}}\n\\NewDocumentCommand\\LPIneqSystem{m O{}}{\\__lpcompute_dispatch:nnnn{ineq_system}{\\string\\LPIneqSystem}{#1}{#2}}\n\\NewDocumentCommand\\LPObjective{m O{}}{\\__lpcompute_dispatch:nnnn{objective}{\\string\\LPObjective}{#1}{#2}}\n\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPSystem."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPSystem{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\nTrạng thái: \\texttt{\\LPVal{G.status}}, nghiệm \\((x, y) = (\\LPVal{G.x},\\, \\LPVal{G.y})\\).",
              "previewLatex": "\\texttt{\\textbackslash LPSystem}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpineqsystem-11",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LPIneqSystem",
              "title": "LPIneqSystem (src/lpcompute-store.code.tex)",
              "summary": "Khai báo hệ bất phương trình hai ẩn và xác định miền nghiệm thực.",
              "definition": "\\NewDocumentCommand\\LPIneqSystem{m O{}}{\\__lpcompute_dispatch:nnnn{ineq_system}{\\string\\LPIneqSystem}{#1}{#2}}\n\\NewDocumentCommand\\LPObjective{m O{}}{\\__lpcompute_dispatch:nnnn{objective}{\\string\\LPObjective}{#1}{#2}}\n\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPIneqSystem."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPIneqSystem{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\nDiện tích miền nghiệm: \\(S = \\LPPrint{R.area}[frac]\\).",
              "previewLatex": "\\texttt{\\textbackslash LPIneqSystem}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpobjective-12",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LPObjective",
              "title": "LPObjective (src/lpcompute-store.code.tex)",
              "summary": "Khai báo hàm mục tiêu affine dùng lại trên nhiều miền.",
              "definition": "\\NewDocumentCommand\\LPObjective{m O{}}{\\__lpcompute_dispatch:nnnn{objective}{\\string\\LPObjective}{#1}{#2}}\n\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPObjective."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPObjective{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LPVal{Opt.max}\\).",
              "previewLatex": "\\texttt{\\textbackslash LPObjective}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpmatrix-13",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LPMatrix",
              "title": "LPMatrix (src/lpcompute-store.code.tex)",
              "summary": "Khai báo ma trận hữu tỉ hoặc tạo kết quả từ một phép toán ma trận.",
              "definition": "\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPMatrix."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPMatrix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPMatrix{M}[entries={1/2,2;3,-4/5}]\nPhần tử \\(m_{11} = \\LPPrint{M.cell.1.1}[frac]\\), \\(m_{22} = \\LPPrint{M.cell.2.2}[frac]\\).",
              "previewLatex": "\\texttt{\\textbackslash LPMatrix}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpoptimize-14",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LPOptimize",
              "title": "LPOptimize (src/lpcompute-store.code.tex)",
              "summary": "Tìm cực trị của một hàm mục tiêu trên miền đã phân tích.",
              "definition": "\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}\n    {\\str_if_eq:nnF{#2}{\\q_mark}{\\__lpcompute_val_key_path:w #2\\q_stop}}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPOptimize."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key_path:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-path-w-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPOptimize{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LPVal{Opt.max}\\), \\(\\min F = \\LPVal{Opt.min}\\).",
              "previewLatex": "\\texttt{\\textbackslash LPOptimize}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgsolve-19",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LinAlgSolve",
              "title": "LinAlgSolve (src/lpcompute-store.code.tex)",
              "summary": "Khởi tạo & Giải",
              "definition": "\\NewCommandCopy \\LinAlgSolve \\LPSolve\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPSolve{m}\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\prop_get:NnNTF\\g__lpcompute_registry_type_prop{#1}\\l__lpcompute_type_tl\n     {\\str_if_eq:eeT{\\prop_item:Nn\\g__lpcompute_registry_state_prop{#1}}{pending}\n       {\\prop_set_eq:Nc\\l__lpcompute_stage_prop{g__lpcompute_obj_#1_prop}\n        \\tl_set:Nn\\l__lpcompute_id_tl{#1}\n        \\__lpcompute_store_solve:n{#1}}}\n     {\\__lpcompute_fail:nn{unknown-id}{\\string\\LPSolve~#1}}\n   \\group_end:}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgSolve."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_store_solve:n",
                  "targetId": "linalg-compute-int-lpcompute-store-solve-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgSolve{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LinAlgSystem{Gr}[eq={x+y=3, x-y=1}, solve=false]\n\\LinAlgSolve{Gr}\nNghiệm sau khi giải: \\((x, y) = (\\LinAlgVal{Gr.x},\\, \\LinAlgVal{Gr.y})\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgSolve}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgsystem-20",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LinAlgSystem",
              "title": "LinAlgSystem (src/lpcompute-store.code.tex)",
              "summary": "Khởi tạo & Giải",
              "definition": "\\NewCommandCopy \\LinAlgSystem \\LPSystem\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPSystem{m O{}}{\\__lpcompute_dispatch:nnnn{system}{\\string\\LPSystem}{#1}{#2}}\n\\NewDocumentCommand\\LPIneqSystem{m O{}}{\\__lpcompute_dispatch:nnnn{ineq_system}{\\string\\LPIneqSystem}{#1}{#2}}\n\\NewDocumentCommand\\LPObjective{m O{}}{\\__lpcompute_dispatch:nnnn{objective}{\\string\\LPObjective}{#1}{#2}}\n\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgSystem."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgSystem{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LinAlgSystem{G}[eq={2*x+y=4, x-y=-1}]\nNghiệm: \\((x, y) = (\\LinAlgVal{G.x},\\, \\LinAlgVal{G.y})\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgSystem}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgineqsystem-21",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LinAlgIneqSystem",
              "title": "LinAlgIneqSystem (src/lpcompute-store.code.tex)",
              "summary": "Khởi tạo & Giải",
              "definition": "\\NewCommandCopy \\LinAlgIneqSystem \\LPIneqSystem\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPIneqSystem{m O{}}{\\__lpcompute_dispatch:nnnn{ineq_system}{\\string\\LPIneqSystem}{#1}{#2}}\n\\NewDocumentCommand\\LPObjective{m O{}}{\\__lpcompute_dispatch:nnnn{objective}{\\string\\LPObjective}{#1}{#2}}\n\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgIneqSystem."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgIneqSystem{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LinAlgIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\nDiện tích miền: \\(S = \\LinAlgPrint{R.area}[frac]\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgIneqSystem}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgobjective-22",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LinAlgObjective",
              "title": "LinAlgObjective (src/lpcompute-store.code.tex)",
              "summary": "Khởi tạo & Giải",
              "definition": "\\NewCommandCopy \\LinAlgObjective \\LPObjective\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPObjective{m O{}}{\\__lpcompute_dispatch:nnnn{objective}{\\string\\LPObjective}{#1}{#2}}\n\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgObjective."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgObjective{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LinAlgIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LinAlgObjective{F}[expr={40*x+30*y}]\n\\LinAlgOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LinAlgVal{Opt.max}\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgObjective}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgmatrix-23",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LinAlgMatrix",
              "title": "LinAlgMatrix (src/lpcompute-store.code.tex)",
              "summary": "Khởi tạo & Giải",
              "definition": "\\NewCommandCopy \\LinAlgMatrix \\LPMatrix\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPMatrix{m O{}}{\\__lpcompute_dispatch:nnnn{matrix}{\\string\\LPMatrix}{#1}{#2}}\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgMatrix."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgMatrix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LinAlgMatrix{M}[entries={1/2,2;3,-4/5}]\nPhần tử \\(m_{11} = \\LinAlgPrint{M.cell.1.1}[frac]\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgMatrix}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgoptimize-24",
              "groupId": "linalg-compute-grp-2-khoi-tao-giai-he-ma-tran-quy-hoach-tuyen-tinh",
              "name": "\\LinAlgOptimize",
              "title": "LinAlgOptimize (src/lpcompute-store.code.tex)",
              "summary": "Khởi tạo & Giải",
              "definition": "\\NewCommandCopy \\LinAlgOptimize \\LPOptimize\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPOptimize{m O{}}{\\__lpcompute_dispatch:nnnn{opt}{\\string\\LPOptimize}{#1}{#2}}\n\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}\n    {\\str_if_eq:nnF{#2}{\\q_mark}{\\__lpcompute_val_key_path:w #2\\q_stop}}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgOptimize."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_dispatch:nnnn",
                  "targetId": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key_path:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-path-w-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgOptimize{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LinAlgIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LinAlgObjective{F}[expr={40*x+30*y}]\n\\LinAlgOptimize{Opt}[region=R, obj=F, goal=both]\n\\(\\max F = \\LinAlgVal{Opt.max}\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgOptimize}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
          "name": "3. Truy xuất Giá trị & Biến",
          "description": "Nhóm lệnh 3. Truy xuất Giá trị & Biến thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-lpval-15",
              "groupId": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
              "name": "\\LPVal",
              "title": "LPVal (src/lpcompute-store.code.tex)",
              "summary": "Đọc giá trị máy theo đường dẫn thuộc tính bằng một phép mở rộng TeX.",
              "definition": "\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}\n    {\\str_if_eq:nnF{#2}{\\q_mark}{\\__lpcompute_val_key_path:w #2\\q_stop}}}\n\\cs_new:Npn \\__lpcompute_val_key_path:w #1=\\q_mark\\q_stop\n  {\\exp_args:Ne\\__lpcompute_val_unbrace:n{\\tl_trim_spaces:n{#1}}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key_path:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-path-w-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_unbrace:n",
                  "targetId": "linalg-compute-int-lpcompute-val-unbrace-n-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\nNghiệm thô: \\(x = \\LPVal{G.x},\\; y = \\LPVal{G.y}\\).",
              "previewLatex": "\\texttt{\\textbackslash LPVal}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpvalstrict-16",
              "groupId": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
              "name": "\\LPValStrict",
              "title": "LPValStrict (src/lpcompute-store.code.tex)",
              "summary": "Đọc . có kiểm tra tồn tại đối tượng/trường theo on-error.",
              "definition": "\\NewDocumentCommand \\LPValStrict { m }\n  {\\regex_extract_once:nnNTF {\\A([^.]+)\\.(.+)\\Z} {#1} \\l_tmpa_seq\n     {\\tl_set:Ne \\l_tmpa_tl { \\tl_trim_spaces:e { \\seq_item:Nn \\l_tmpa_seq { 2 } } }\n      \\tl_set:Ne \\l_tmpb_tl { \\tl_trim_spaces:e { \\seq_item:Nn \\l_tmpa_seq { 3 } } }\n      \\prop_if_exist:cTF { g__lpcompute_obj_\\l_tmpa_tl _prop }\n        {\\prop_get:cVNTF { g__lpcompute_obj_\\l_tmpa_tl _prop } \\l_tmpb_tl \\l_tmpa_tl\n           {\\tl_use:N \\l_tmpa_tl}\n           {\\__lpcompute_raise:nn { invalid-property } {#1} na}}\n        {\\__lpcompute_raise:nV { unknown-id } \\l_tmpa_tl na}}\n     {\\__lpcompute_raise:nn { invalid-property } {#1} na}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_raise:nn",
                  "targetId": "linalg-compute-int-lpcompute-raise-nn-1",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\nNghiệm kiểm tra chặt: \\(x = \\LPValStrict{G.x},\\; y = \\LPValStrict{G.y}\\).",
              "previewLatex": "\\texttt{\\textbackslash LPValStrict}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpprint-17",
              "groupId": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
              "name": "\\LPPrint",
              "title": "LPPrint (src/lpcompute-store.code.tex)",
              "summary": "Định dạng một thuộc tính để đưa vào văn bản hoặc công thức.",
              "definition": "\\NewDocumentCommand\\LPPrint{m O{frac}}\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_set:Nn\\l__lpcompute_access_fmt_tl{frac}\n   \\tl_set:Nn\\l__lpcompute_access_path_tl{#1}\n   \\str_case:nnF{#2}\n     {{frac}{}{dec}{\\tl_set:Nn\\l__lpcompute_access_fmt_tl{dec}}\n      {mixed}{\\tl_set:Nn\\l__lpcompute_access_fmt_tl{mixed}}}\n     {\\keys_set:nn{lpcompute/access}{#2}}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_access_read:}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_access_read:",
                  "targetId": "linalg-compute-int-lpcompute-access-read-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPPrint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\nDiện tích: \\LPPrint{R.area}[frac] \\(\\approx\\) \\LPPrint{R.area}[dec].",
              "previewLatex": "\\texttt{\\textbackslash LPPrint}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpget-18",
              "groupId": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
              "name": "\\LPGet",
              "title": "LPGet (src/lpcompute-store.code.tex)",
              "summary": "Gán giá trị thô của thuộc tính vào một macro trong phạm vi nhóm hiện hành.",
              "definition": "\\NewDocumentCommand\\LPGet{m O{}}\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_clear:N\\l__lpcompute_access_path_tl\n   \\tl_clear:N\\l__lpcompute_access_into_tl\n   \\keys_set:nn{lpcompute/access}{#2}\n   \\IfNoValueF{#1}\n     {\\tl_if_empty:NF\\l__lpcompute_access_path_tl{\\__lpcompute_fail:nn{dual-target-conflict}{\\string\\LPGet}}\n      \\tl_set:Nn\\l__lpcompute_access_path_tl{#1}}\n   \\tl_if_single_token:VTF\\l__lpcompute_access_into_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\LPGet{Opt.max}[into=\\MaxVal]\nGiá trị cực đại lưu vào macro: \\(\\MaxVal\\).",
              "previewLatex": "\\texttt{\\textbackslash LPGet}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgval-25",
              "groupId": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
              "name": "\\LinAlgVal",
              "title": "LinAlgVal (src/lpcompute-store.code.tex)",
              "summary": "Truy xuất",
              "definition": "\\NewCommandCopy \\LinAlgVal \\LPVal\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewExpandableDocumentCommand\\LPVal{m}\n  {\\str_if_eq:nnTF{#1}{[}{\\__lpcompute_val_keys:w}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}\n    {\\str_if_eq:nnF{#2}{\\q_mark}{\\__lpcompute_val_key_path:w #2\\q_stop}}}\n\\cs_new:Npn \\__lpcompute_val_key_path:w #1=\\q_mark\\q_stop\n  {\\exp_args:Ne\\__lpcompute_val_unbrace:n{\\tl_trim_spaces:n{#1}}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_val_keys:w",
                  "targetId": "linalg-compute-int-lpcompute-val-keys-w-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_path:n",
                  "targetId": "linalg-compute-int-lpcompute-val-path-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val:w",
                  "targetId": "linalg-compute-int-lpcompute-val-w-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-w-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_key_path:w",
                  "targetId": "linalg-compute-int-lpcompute-val-key-path-w-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_val_unbrace:n",
                  "targetId": "linalg-compute-int-lpcompute-val-unbrace-n-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\nNghiệm thô: \\(x = \\LinAlgVal{G.x},\\; y = \\LinAlgVal{G.y}\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgVal}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgprint-26",
              "groupId": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
              "name": "\\LinAlgPrint",
              "title": "LinAlgPrint (src/lpcompute-store.code.tex)",
              "summary": "Truy xuất",
              "definition": "\\NewCommandCopy \\LinAlgPrint \\LPPrint\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPPrint{m O{frac}}\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_set:Nn\\l__lpcompute_access_fmt_tl{frac}\n   \\tl_set:Nn\\l__lpcompute_access_path_tl{#1}\n   \\str_case:nnF{#2}\n     {{frac}{}{dec}{\\tl_set:Nn\\l__lpcompute_access_fmt_tl{dec}}\n      {mixed}{\\tl_set:Nn\\l__lpcompute_access_fmt_tl{mixed}}}\n     {\\keys_set:nn{lpcompute/access}{#2}}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_access_read:}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_access_read:",
                  "targetId": "linalg-compute-int-lpcompute-access-read-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgPrint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\nDiện tích: \\LinAlgPrint{R.area}[frac].",
              "previewLatex": "\\texttt{\\textbackslash LinAlgPrint}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgget-27",
              "groupId": "linalg-compute-grp-3-truy-xuat-gia-tri-bien",
              "name": "\\LinAlgGet",
              "title": "LinAlgGet (src/lpcompute-store.code.tex)",
              "summary": "Truy xuất",
              "definition": "\\NewCommandCopy \\LinAlgGet \\LPGet\n\n% Tham chiếu định nghĩa gốc (src/lpcompute-store.code.tex):\n\\NewDocumentCommand\\LPGet{m O{}}\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_clear:N\\l__lpcompute_access_path_tl\n   \\tl_clear:N\\l__lpcompute_access_into_tl\n   \\keys_set:nn{lpcompute/access}{#2}\n   \\IfNoValueF{#1}\n     {\\tl_if_empty:NF\\l__lpcompute_access_path_tl{\\__lpcompute_fail:nn{dual-target-conflict}{\\string\\LPGet}}\n      \\tl_set:Nn\\l__lpcompute_access_path_tl{#1}}\n   \\tl_if_single_token:VTF\\l__lpcompute_access_into_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\LPOptimize{Opt}[region=R, obj=F, goal=both]\n\\LinAlgGet{Opt.max}[into=\\MaxVal]\nGiá trị cực đại lưu vào macro: \\(\\MaxVal\\).",
              "previewLatex": "\\texttt{\\textbackslash LinAlgGet}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại src/lpcompute-store.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
          "name": "4. Bảng biểu & Lời giải Sư phạm (Gauss, Miền, Đỉnh)",
          "description": "Nhóm lệnh 4. Bảng biểu & Lời giải Sư phạm (Gauss, Miền, Đỉnh) thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-lpprintmatrix-28",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LPPrintMatrix",
              "title": "LPPrintMatrix (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Định dạng ma trận hữu tỉ để chèn vào công thức.",
              "definition": "\\NewDocumentCommand\\LPPrintMatrix{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{}{#1}{#2}{}{matrix}\\__lpcompute_doc_matrix:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_matrix:N #1\n  {\\clist_if_in:nVTF{pmatrix,bmatrix,vmatrix,Vmatrix}\\l__lpcompute_doc_type_tl\n    {\\tl_clear:N\\l__lpcompute_doc_body_tl\n     \\int_step_inline:nn{\\prop_item:Nn #1{rows}}\n       {\\int_compare:nNnT{##1}>{1}{\\tl_put_right:Nn\\l__lpcompute_doc_body_tl{\\\\}}\n        \\int_step_inline:nn{\\prop_item:Nn #1{cols}}\n          {\\int_compare:nNnT{####1}>{1}{\\tl_put_right:Nn\\l__lpcompute_doc_body_tl{&}}\n           \\__lpcompute_doc_fraction:eN{\\prop_item:Nn #1{cell.##1.####1}}\\l__lpcompute_doc_cell_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPPrintMatrix."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_matrix:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-matrix-n-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPPrintMatrix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPMatrix{M}[entries={1/2,2;3,-4/5}]\n\\[\n  M = \\LPPrintMatrix{M}[type=bmatrix]\n\\]",
              "previewLatex": "\\texttt{\\textbackslash LPPrintMatrix}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpprintvertexlist-29",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LPPrintVertexList",
              "title": "LPPrintVertexList (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "In danh sách các đỉnh hữu hạn của miền theo thứ tự ổn định.",
              "definition": "\\NewDocumentCommand\\LPPrintVertexList{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{}{#1}{#2}{}{ineq_system}\\__lpcompute_doc_vertices:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_vertices:N #1\n  {\\str_case:VnF\\l__lpcompute_doc_sep_tl\n    {{semicolon}{\\tl_set:Nn\\l__lpcompute_doc_sep_tl{;\\,}}\n     {comma}{\\tl_set:Nn\\l__lpcompute_doc_sep_tl{,\\,}}}\n    {\\__lpcompute_fail:nn{invalid-syntax}{sep}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n    {\\int_compare:nNnTF{\\prop_item:Nn #1{vertex_count}}={0}\n      {Không~có~đỉnh~hữu~hạn.}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPPrintVertexList."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_vertices:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-vertices-n-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPPrintVertexList{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\nDanh sách đỉnh miền nghiệm: \\LPPrintVertexList{R}[sep=comma]",
              "previewLatex": "\\texttt{\\textbackslash LPPrintVertexList}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpprintvertextable-30",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LPPrintVertexTable",
              "title": "LPPrintVertexTable (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "In bảng đỉnh và giá trị của hàm mục tiêu tại từng đỉnh.",
              "definition": "\\NewDocumentCommand\\LPPrintVertexTable{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{standard}{#1}{#2}{standard,compact}{opt}\\__lpcompute_doc_vertex_table:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_vertex_table:N #1\n  {\\clist_if_in:nVF{both,max,min,none}\\l__lpcompute_doc_highlight_tl\n    {\\__lpcompute_fail:nn{invalid-syntax}{highlight}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\exp_args:Nc\\__lpcompute_doc_vertex_table:NN\n       {g__lpcompute_obj_\\prop_item:Nn #1{option.region}_prop}#1}}\n\\cs_new_protected:Npn \\__lpcompute_doc_vertex_table:NN #1#2\n  {\\int_compare:nNnTF{\\prop_item:Nn #1{vertex_count}}={0}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPPrintVertexTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_vertex_table:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-vertex-table-n-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_vertex_table:NN",
                  "targetId": "linalg-compute-int-lpcompute-doc-vertex-table-nn-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPPrintVertexTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\LPOptimize{Opt}[region=R, obj=F]\n\\LPPrintVertexTable{Opt}[style=compact]",
              "previewLatex": "\\texttt{\\textbackslash LPPrintVertexTable}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpexplainregionsteps-31",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LPExplainRegionSteps",
              "title": "LPExplainRegionSteps (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "In ba bước xác định miền nghiệm bằng đường bờ và điểm thử.",
              "definition": "\\NewDocumentCommand\\LPExplainRegionSteps{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{textbook}{#1}{#2}{textbook,compact}{ineq_system}\\__lpcompute_doc_explain:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_explain:N #1\n  {\\tl_set_eq:NN\\l__lpcompute_doc_base_x_tl\\c__lpcompute_zero_tl\n   \\tl_set_eq:NN\\l__lpcompute_doc_base_y_tl\\c__lpcompute_zero_tl\n   \\str_if_eq:VnF\\l__lpcompute_doc_point_tl{auto}\n     {\\seq_set_split:NnV\\l__lpcompute_doc_point_seq{,}\\l__lpcompute_doc_point_tl\n      \\int_compare:nNnTF{\\seq_count:N\\l__lpcompute_doc_point_seq}={2}\n        {\\__lpcompute_rat_parse:eN{\\seq_item:Nn\\l__lpcompute_doc_point_seq{1}}\\l__lpcompute_doc_base_x_tl\n         \\__lpcompute_rat_parse:eN{\\seq_item:Nn\\l__lpcompute_doc_point_seq{2}}\\l__lpcompute_doc_base_y_tl}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPExplainRegionSteps."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_explain:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-explain-n-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPExplainRegionSteps{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPExplainRegionSteps{R}[style=compact, point={1,1}]",
              "previewLatex": "\\texttt{\\textbackslash LPExplainRegionSteps}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpprintgausssteps-32",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LPPrintGaussSteps",
              "title": "LPPrintGaussSteps (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "In vết biến đổi hàng của hệ đã giải bằng Gauss.",
              "definition": "\\NewDocumentCommand\\LPPrintGaussSteps{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{augmented}{#1}{#2}{augmented,system}{system}\\__lpcompute_doc_gauss:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_system_grid:N #1\n  {\\clist_set:Ne\\l__lpcompute_solver_vars_clist{\\prop_item:Nn #1{option.vars}}\n   \\int_set:Nn\\l__lpcompute_m_int{\\prop_item:Nn #1{count}}\n   \\int_set:Nn\\l__lpcompute_n_int{\\clist_count:N\\l__lpcompute_solver_vars_clist}\n   \\int_set:Nn\\l__lpcompute_w_int{\\l__lpcompute_n_int+1}\n   \\prop_clear:N\\l__lpcompute_grid_prop\n   \\int_step_inline:nn{\\l__lpcompute_m_int}\n     {\\int_step_inline:nn{\\l__lpcompute_n_int}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPPrintGaussSteps."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_gauss:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-gauss-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_system_grid:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-system-grid-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPPrintGaussSteps{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{Ggauss}[eq={2*x+y=4, x-y=-1}]\n\\LPPrintGaussSteps{Ggauss}[style=system, annotate=false]",
              "previewLatex": "\\texttt{\\textbackslash LPPrintGaussSteps}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpprintparamdiscussion-33",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LPPrintParamDiscussion",
              "title": "LPPrintParamDiscussion (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "In các trường hợp nghiệm của hệ đã biện luận theo tham số.",
              "definition": "\\NewDocumentCommand\\LPPrintParamDiscussion{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{textbook}{#1}{#2}{textbook,cases}{system}\\__lpcompute_doc_param:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_param:N #1\n  {\\str_if_eq:eeTF{\\prop_item:Nn #1{status}}{parametric}\n     {\\prop_get:NnN #1{option.param}\\l__lpcompute_param_name_tl\n      \\bool_if:NT\\l__lpcompute_doc_determinants_bool\n        {\\par\\noindent\\ensuremath{D=\\prop_item:Nn #1{det_D},\\quad\n          D\\sb{x}=\\prop_item:Nn #1{det_Dx},\\quad D\\sb{y}=\\prop_item:Nn #1{det_Dy}}}\n      \\str_if_eq:VnTF\\l__lpcompute_doc_style_tl{cases}\n         {\\par\\noindent\\__lpcompute_doc_param_table:N #1}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPPrintParamDiscussion."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_param:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-param-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_param_table:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-param-table-n-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPPrintParamDiscussion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{Q}[param=m, eq={m*x+y=m+1, x+m*y=2}]\n\\LPPrintParamDiscussion{Q}[style=cases]",
              "previewLatex": "\\texttt{\\textbackslash LPPrintParamDiscussion}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgprintmatrix-36",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LinAlgPrintMatrix",
              "title": "LinAlgPrintMatrix (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgPrintMatrix \\LPPrintMatrix\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPPrintMatrix{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{}{#1}{#2}{}{matrix}\\__lpcompute_doc_matrix:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_matrix:N #1\n  {\\clist_if_in:nVTF{pmatrix,bmatrix,vmatrix,Vmatrix}\\l__lpcompute_doc_type_tl\n    {\\tl_clear:N\\l__lpcompute_doc_body_tl\n     \\int_step_inline:nn{\\prop_item:Nn #1{rows}}\n       {\\int_compare:nNnT{##1}>{1}{\\tl_put_right:Nn\\l__lpcompute_doc_body_tl{\\\\}}\n        \\int_step_inline:nn{\\prop_item:Nn #1{cols}}\n          {\\int_compare:nNnT{####1}>{1}{\\tl_put_right:Nn\\l__lpcompute_doc_body_tl{&}}\n           \\__lpcompute_doc_fraction:eN{\\prop_item:Nn #1{cell.##1.####1}}\\l__lpcompute_doc_cell_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgPrintMatrix."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_matrix:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-matrix-n-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgPrintMatrix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPMatrix{M}[entries={1/2,2;3,-4/5}]\n\\[\n  M = \\LinAlgPrintMatrix{M}[type=bmatrix]\n\\]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgPrintMatrix}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgprintvertexlist-37",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LinAlgPrintVertexList",
              "title": "LinAlgPrintVertexList (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgPrintVertexList \\LPPrintVertexList\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPPrintVertexList{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{}{#1}{#2}{}{ineq_system}\\__lpcompute_doc_vertices:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_vertices:N #1\n  {\\str_case:VnF\\l__lpcompute_doc_sep_tl\n    {{semicolon}{\\tl_set:Nn\\l__lpcompute_doc_sep_tl{;\\,}}\n     {comma}{\\tl_set:Nn\\l__lpcompute_doc_sep_tl{,\\,}}}\n    {\\__lpcompute_fail:nn{invalid-syntax}{sep}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n    {\\int_compare:nNnTF{\\prop_item:Nn #1{vertex_count}}={0}\n      {Không~có~đỉnh~hữu~hạn.}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgPrintVertexList."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_vertices:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-vertices-n-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgPrintVertexList{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\nDanh sách đỉnh miền nghiệm: \\LinAlgPrintVertexList{R}[sep=comma]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgPrintVertexList}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgprintvertextable-38",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LinAlgPrintVertexTable",
              "title": "LinAlgPrintVertexTable (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgPrintVertexTable \\LPPrintVertexTable\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPPrintVertexTable{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{standard}{#1}{#2}{standard,compact}{opt}\\__lpcompute_doc_vertex_table:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_vertex_table:N #1\n  {\\clist_if_in:nVF{both,max,min,none}\\l__lpcompute_doc_highlight_tl\n    {\\__lpcompute_fail:nn{invalid-syntax}{highlight}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\exp_args:Nc\\__lpcompute_doc_vertex_table:NN\n       {g__lpcompute_obj_\\prop_item:Nn #1{option.region}_prop}#1}}\n\\cs_new_protected:Npn \\__lpcompute_doc_vertex_table:NN #1#2\n  {\\int_compare:nNnTF{\\prop_item:Nn #1{vertex_count}}={0}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgPrintVertexTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_vertex_table:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-vertex-table-n-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_vertex_table:NN",
                  "targetId": "linalg-compute-int-lpcompute-doc-vertex-table-nn-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgPrintVertexTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\LPOptimize{Opt}[region=R, obj=F]\n\\LinAlgPrintVertexTable{Opt}[style=compact]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgPrintVertexTable}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgexplainregionsteps-39",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LinAlgExplainRegionSteps",
              "title": "LinAlgExplainRegionSteps (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgExplainRegionSteps \\LPExplainRegionSteps\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPExplainRegionSteps{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{textbook}{#1}{#2}{textbook,compact}{ineq_system}\\__lpcompute_doc_explain:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_explain:N #1\n  {\\tl_set_eq:NN\\l__lpcompute_doc_base_x_tl\\c__lpcompute_zero_tl\n   \\tl_set_eq:NN\\l__lpcompute_doc_base_y_tl\\c__lpcompute_zero_tl\n   \\str_if_eq:VnF\\l__lpcompute_doc_point_tl{auto}\n     {\\seq_set_split:NnV\\l__lpcompute_doc_point_seq{,}\\l__lpcompute_doc_point_tl\n      \\int_compare:nNnTF{\\seq_count:N\\l__lpcompute_doc_point_seq}={2}\n        {\\__lpcompute_rat_parse:eN{\\seq_item:Nn\\l__lpcompute_doc_point_seq{1}}\\l__lpcompute_doc_base_x_tl\n         \\__lpcompute_rat_parse:eN{\\seq_item:Nn\\l__lpcompute_doc_point_seq{2}}\\l__lpcompute_doc_base_y_tl}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgExplainRegionSteps."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_explain:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-explain-n-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgExplainRegionSteps{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LinAlgExplainRegionSteps{R}[style=compact, point={1,1}]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgExplainRegionSteps}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgprintgausssteps-40",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LinAlgPrintGaussSteps",
              "title": "LinAlgPrintGaussSteps (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgPrintGaussSteps \\LPPrintGaussSteps\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPPrintGaussSteps{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{augmented}{#1}{#2}{augmented,system}{system}\\__lpcompute_doc_gauss:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_system_grid:N #1\n  {\\clist_set:Ne\\l__lpcompute_solver_vars_clist{\\prop_item:Nn #1{option.vars}}\n   \\int_set:Nn\\l__lpcompute_m_int{\\prop_item:Nn #1{count}}\n   \\int_set:Nn\\l__lpcompute_n_int{\\clist_count:N\\l__lpcompute_solver_vars_clist}\n   \\int_set:Nn\\l__lpcompute_w_int{\\l__lpcompute_n_int+1}\n   \\prop_clear:N\\l__lpcompute_grid_prop\n   \\int_step_inline:nn{\\l__lpcompute_m_int}\n     {\\int_step_inline:nn{\\l__lpcompute_n_int}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgPrintGaussSteps."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_gauss:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-gauss-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_system_grid:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-system-grid-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgPrintGaussSteps{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{Ggauss}[eq={2*x+y=4, x-y=-1}]\n\\LinAlgPrintGaussSteps{Ggauss}[style=system, annotate=false]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgPrintGaussSteps}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgprintparamdiscussion-41",
              "groupId": "linalg-compute-grp-4-bang-bieu-loi-giai-su-pham-gauss-mien-dinh",
              "name": "\\LinAlgPrintParamDiscussion",
              "title": "LinAlgPrintParamDiscussion (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgPrintParamDiscussion \\LPPrintParamDiscussion\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPPrintParamDiscussion{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{textbook}{#1}{#2}{textbook,cases}{system}\\__lpcompute_doc_param:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_param:N #1\n  {\\str_if_eq:eeTF{\\prop_item:Nn #1{status}}{parametric}\n     {\\prop_get:NnN #1{option.param}\\l__lpcompute_param_name_tl\n      \\bool_if:NT\\l__lpcompute_doc_determinants_bool\n        {\\par\\noindent\\ensuremath{D=\\prop_item:Nn #1{det_D},\\quad\n          D\\sb{x}=\\prop_item:Nn #1{det_Dx},\\quad D\\sb{y}=\\prop_item:Nn #1{det_Dy}}}\n      \\str_if_eq:VnTF\\l__lpcompute_doc_style_tl{cases}\n         {\\par\\noindent\\__lpcompute_doc_param_table:N #1}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgPrintParamDiscussion."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_param:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-param-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_param_table:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-param-table-n-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgPrintParamDiscussion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{Q}[param=m, eq={m*x+y=m+1, x+m*y=2}]\n\\LinAlgPrintParamDiscussion{Q}[style=cases]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgPrintParamDiscussion}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-5-tien-ich-casio-can-bang-phuong-trinh-hoa-hoc",
          "name": "5. Tiện ích CASIO & Cân bằng Phương trình Hóa học",
          "description": "Nhóm lệnh 5. Tiện ích CASIO & Cân bằng Phương trình Hóa học thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-lpcasiosystemkeys-34",
              "groupId": "linalg-compute-grp-5-tien-ich-casio-can-bang-phuong-trinh-hoa-hoc",
              "name": "\\LPCasioSystemKeys",
              "title": "LPCasioSystemKeys (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "In hướng dẫn nhập hệ hữu tỉ vào chế độ phương trình đồng thời trên máy CASIO.",
              "definition": "\\NewDocumentCommand\\LPCasioSystemKeys{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{}{#1}{#2}{}{system}\\__lpcompute_doc_casio:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_casio:N #1\n  {\\__lpcompute_doc_system_grid_if_casio:N #1\n   \\clist_if_in:nVF{580,880}\\l__lpcompute_doc_model_tl\n      {\\__lpcompute_fail:nn{invalid-syntax}{model}}\n   \\clist_if_in:nVF{boxed,inline}\\l__lpcompute_doc_display_tl\n      {\\__lpcompute_fail:nn{invalid-syntax}{display}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\__lpcompute_doc_system_grid:N #1",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPCasioSystemKeys."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_casio:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-casio-n-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_system_grid_if_casio:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-system-grid-if-casio-n-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_system_grid:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-system-grid-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPCasioSystemKeys{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\n\\LPCasioSystemKeys{G}[model=880]",
              "previewLatex": "\\texttt{\\textbackslash LPCasioSystemKeys}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpbalancechemeq-35",
              "groupId": "linalg-compute-grp-5-tien-ich-casio-can-bang-phuong-trinh-hoa-hoc",
              "name": "\\LPBalanceChemEq",
              "title": "LPBalanceChemEq (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Cân bằng phương trình hóa học đơn giản bằng hệ bảo toàn nguyên tố.",
              "definition": "\\NewDocumentCommand\\LPBalanceChemEq{O{}}\n  {\\group_begin:\n   \\__lpcompute_vi_font:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_clear:N\\l__lpcompute_chem_reaction_tl\n   \\tl_clear:N\\l__lpcompute_chem_id_tl\n   \\tl_set:Nn\\l__lpcompute_chem_style_tl{equation}\n   \\keys_set:nn{lpcompute/chemical}{#1}\n   \\clist_if_in:nVF{equation,system}\\l__lpcompute_chem_style_tl\n     {\\__lpcompute_fail:nn{invalid-syntax}{chemical~style}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPBalanceChemEq."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_vi_font:",
                  "targetId": "linalg-compute-int-lpcompute-vi-font-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPBalanceChemEq",
                "parameters": []
              },
              "exampleCode": "\\LPBalanceChemEq[reaction={Fe + O2 -> Fe2O3}, style=system, into=Fe]",
              "previewLatex": "\\texttt{\\textbackslash LPBalanceChemEq}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgcasiosystemkeys-42",
              "groupId": "linalg-compute-grp-5-tien-ich-casio-can-bang-phuong-trinh-hoa-hoc",
              "name": "\\LinAlgCasioSystemKeys",
              "title": "LinAlgCasioSystemKeys (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgCasioSystemKeys \\LPCasioSystemKeys\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPCasioSystemKeys{m O{}}\n  {\\__lpcompute_doc_run:nnnnnn{}{#1}{#2}{}{system}\\__lpcompute_doc_casio:N}\n\\cs_new_protected:Npn \\__lpcompute_doc_casio:N #1\n  {\\__lpcompute_doc_system_grid_if_casio:N #1\n   \\clist_if_in:nVF{580,880}\\l__lpcompute_doc_model_tl\n      {\\__lpcompute_fail:nn{invalid-syntax}{model}}\n   \\clist_if_in:nVF{boxed,inline}\\l__lpcompute_doc_display_tl\n      {\\__lpcompute_fail:nn{invalid-syntax}{display}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\__lpcompute_doc_system_grid:N #1",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgCasioSystemKeys."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_doc_run:nnnnnn",
                  "targetId": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_casio:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-casio-n-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_system_grid_if_casio:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-system-grid-if-casio-n-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_doc_system_grid:N",
                  "targetId": "linalg-compute-int-lpcompute-doc-system-grid-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgCasioSystemKeys{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\n\\LinAlgCasioSystemKeys{G}[model=880]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgCasioSystemKeys}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgbalancechemeq-43",
              "groupId": "linalg-compute-grp-5-tien-ich-casio-can-bang-phuong-trinh-hoa-hoc",
              "name": "\\LinAlgBalanceChemEq",
              "title": "LinAlgBalanceChemEq (drivers/lpcompute-pedagogy.code.tex)",
              "summary": "Sư phạm & Trình bày",
              "definition": "\\NewCommandCopy \\LinAlgBalanceChemEq \\LPBalanceChemEq\n\n% Tham chiếu định nghĩa gốc (drivers/lpcompute-pedagogy.code.tex):\n\\NewDocumentCommand\\LPBalanceChemEq{O{}}\n  {\\group_begin:\n   \\__lpcompute_vi_font:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_clear:N\\l__lpcompute_chem_reaction_tl\n   \\tl_clear:N\\l__lpcompute_chem_id_tl\n   \\tl_set:Nn\\l__lpcompute_chem_style_tl{equation}\n   \\keys_set:nn{lpcompute/chemical}{#1}\n   \\clist_if_in:nVF{equation,system}\\l__lpcompute_chem_style_tl\n     {\\__lpcompute_fail:nn{invalid-syntax}{chemical~style}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgBalanceChemEq."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_vi_font:",
                  "targetId": "linalg-compute-int-lpcompute-vi-font-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgBalanceChemEq",
                "parameters": []
              },
              "exampleCode": "\\LinAlgBalanceChemEq[reaction={Fe + O2 -> Fe2O3}, style=system, into=Fe]",
              "previewLatex": "\\texttt{\\textbackslash LinAlgBalanceChemEq}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-pedagogy.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-6-ve-tikz-mien-nghiem-he-phuong-trinh",
          "name": "6. Vẽ TikZ — Miền nghiệm & Hệ Phương trình",
          "description": "Nhóm lệnh 6. Vẽ TikZ — Miền nghiệm & Hệ Phương trình thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-linalgdrawregion-44",
              "groupId": "linalg-compute-grp-6-ve-tikz-mien-nghiem-he-phuong-trinh",
              "name": "\\LinAlgDrawRegion",
              "title": "LinAlgDrawRegion (drivers/lpcompute-tikz.code.tex)",
              "summary": "Vẽ đường bờ, gạch phần bị loại và biểu diễn miền nghiệm trong hệ trục.",
              "definition": "\\NewDocumentCommand\\LinAlgDrawRegion{m O{}}\n  {\\__lpcompute_tikz_do:nnNN{#1}{#2}\\__lpcompute_tikz_load_region:\\__lpcompute_tikz_region_draw:}\n\\cs_new_protected:Npn \\__lpcompute_tikz_region_draw:\n  {\\seq_set_eq:NN\\l__lpcompute_tikz_active_rows_seq\\l__lpcompute_halfplanes_seq\n   \\int_zero:N\\l__lpcompute_tikz_line_offset_int\n   \\bool_set:Nn\\l__lpcompute_tikz_closed_empty_bool\n     {\\str_if_eq_p:ee{\\prop_item:cn{\\l__lpcompute_tikz_region_prop_tl}{is_empty}}{true}}\n   \\__lpcompute_tikz_region_layers:\n   \\__lpcompute_tikz_on:nT{export-coords}{\\__lpcompute_tikz_export_points:}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_region_layers:",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgDrawRegion."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_do:nnNN",
                  "targetId": "linalg-compute-int-lpcompute-tikz-do-nnnn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_region:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-region-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_region_draw:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-region-draw-45",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_region_layers:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-region-layers-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_export_points:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-export-points-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgDrawRegion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgDrawRegion}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgdrawsystem-46",
              "groupId": "linalg-compute-grp-6-ve-tikz-mien-nghiem-he-phuong-trinh",
              "name": "\\LinAlgDrawSystem",
              "title": "LinAlgDrawSystem (drivers/lpcompute-tikz.code.tex)",
              "summary": "Vẽ hai đường thẳng của một hệ hai phương trình số hai ẩn và minh họa nghiệm.",
              "definition": "\\NewDocumentCommand\\LinAlgDrawSystem{m O{}}\n  {\\__lpcompute_tikz_do:nnNN{#1}{#2}\\__lpcompute_tikz_load_system:\\__lpcompute_tikz_lines_draw:}\n\\cs_new_protected:Npn \\__lpcompute_tikz_load_system:\n  {\\tl_if_empty:NTF\\l__lpcompute_tikz_id_tl{\\__lpcompute_fail:nn{missing-id}{TikZ~system}}\n    {\\__lpcompute_opt_require:Vn\\l__lpcompute_tikz_id_tl{system}\n     \\bool_if:NF\\l__lpcompute_error_bool\n       {\\exp_args:Nc\\__lpcompute_tikz_system_data:N{g__lpcompute_obj_\\l__lpcompute_tikz_id_tl _prop}}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_system_data:N #1\n  {\\clist_set:Ne\\l__lpcompute_solver_vars_clist{\\prop_item:Nn #1{option.vars}}\n   \\bool_if:nTF{\\tl_if_empty_p:e{\\prop_item:Nn #1{option.param}} &&",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgDrawSystem."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_do:nnNN",
                  "targetId": "linalg-compute-int-lpcompute-tikz-do-nnnn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_system:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-system-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_lines_draw:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-lines-draw-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_system_data:N",
                  "targetId": "linalg-compute-int-lpcompute-tikz-system-data-n-49",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgDrawSystem{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPSystem{G}[eq={2*x+y=4, x-y=-1}, method=cramer]\n\\begin{tikzpicture}\n  \\LinAlgDrawSystem{G}[line-labels=eq]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgDrawSystem}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgdrawstep-49",
              "groupId": "linalg-compute-grp-6-ve-tikz-mien-nghiem-he-phuong-trinh",
              "name": "\\LinAlgDrawStep",
              "title": "LinAlgDrawStep (drivers/lpcompute-tikz.code.tex)",
              "summary": "Minh họa riêng một bất phương trình hoặc tiến trình lấy giao các nửa mặt phẳng.",
              "definition": "\\NewDocumentCommand\\LinAlgDrawStep{m O{}}\n  {\\__lpcompute_tikz_do:nnNN{#1}{#2}\\__lpcompute_tikz_load_step:\\__lpcompute_tikz_draw_step:}\n\\cs_new_protected:Npn \\__lpcompute_tikz_load_step:\n  {\\__lpcompute_tikz_load_region:\n   \\bool_set_false:N\\l__lpcompute_tikz_overlay_bool\n   \\int_set:Nn\\l__lpcompute_tikz_step_first_int{1}\n   \\tl_set:Ne\\l_tmpa_tl{\\__lpcompute_tikz_get:n{step}}\n   \\str_if_eq:VnTF\\l_tmpa_tl{beamer}\n     {\\@ifclassloaded{beamer}{\\bool_set_true:N\\l__lpcompute_tikz_overlay_bool}\n        {\\__lpcompute_fail:nn{tikz-invalid-context}{step=beamer}}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgDrawStep."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_do:nnNN",
                  "targetId": "linalg-compute-int-lpcompute-tikz-do-nnnn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_step:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-step-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_draw_step:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-draw-step-54",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_region:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-region-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_get:n",
                  "targetId": "linalg-compute-int-lpcompute-tikz-get-n-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgDrawStep{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\begin{tikzpicture}\n  \\LinAlgDrawStep{R}[step=2, title={Bước 2}]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgDrawStep}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-7-ve-tikz-duong-tham-so-ham-muc-tieu-luoi-nguyen",
          "name": "7. Vẽ TikZ — Đường tham số, Hàm mục tiêu & Lưới nguyên",
          "description": "Nhóm lệnh 7. Vẽ TikZ — Đường tham số, Hàm mục tiêu & Lưới nguyên thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-linalgdrawparamline-47",
              "groupId": "linalg-compute-grp-7-ve-tikz-duong-tham-so-ham-muc-tieu-luoi-nguyen",
              "name": "\\LinAlgDrawParamLine",
              "title": "LinAlgDrawParamLine (drivers/lpcompute-tikz.code.tex)",
              "summary": "Vẽ họ đường thẳng ứng với các giá trị đã chọn của tham số.",
              "definition": "\\NewDocumentCommand\\LinAlgDrawParamLine{O{}}\n  {\\exp_args:NV\\__lpcompute_tikz_do:nnNN\\c_novalue_tl{#1}\\__lpcompute_tikz_load_param:\\__lpcompute_tikz_lines_draw:}\n\\cs_new_protected:Npn \\__lpcompute_tikz_load_param:\n  {\\tl_set:Ne\\l__lpcompute_tikz_pa_tl{\\__lpcompute_tikz_get:n{param}}\n   \\tl_set:Ne\\l__lpcompute_tikz_pb_tl{\\__lpcompute_tikz_get:n{vars}}\n   \\clist_set:NV\\l__lpcompute_solver_vars_clist\\l__lpcompute_tikz_pb_tl\n   \\bool_if:nTF{\\int_compare_p:n{\\clist_count:N\\l__lpcompute_solver_vars_clist=2} &&\n       !\\str_if_eq_p:ee{\\clist_item:Nn\\l__lpcompute_solver_vars_clist{1}}\n                       {\\clist_item:Nn\\l__lpcompute_solver_vars_clist{2}}}\n      {\\regex_match:nVTF{\\A[A-Za-z]\\Z}\\l__lpcompute_tikz_pa_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgDrawParamLine."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_do:nnNN",
                  "targetId": "linalg-compute-int-lpcompute-tikz-do-nnnn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_param:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-param-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_lines_draw:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-lines-draw-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_get:n",
                  "targetId": "linalg-compute-int-lpcompute-tikz-get-n-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgDrawParamLine",
                "parameters": []
              },
              "exampleCode": "\\begin{tikzpicture}\n  \\LinAlgDrawParamLine[eq={(m-1)*x+y=2*m-1}, values={-1,0,2}]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgDrawParamLine}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgdrawobjective-50",
              "groupId": "linalg-compute-grp-7-ve-tikz-duong-tham-so-ham-muc-tieu-luoi-nguyen",
              "name": "\\LinAlgDrawObjective",
              "title": "LinAlgDrawObjective (drivers/lpcompute-tikz.code.tex)",
              "summary": "Vẽ các đường mức và hướng tăng của hàm mục tiêu.",
              "definition": "\\NewDocumentCommand\\LinAlgDrawObjective{m O{}}\n  {\\__lpcompute_tikz_do:nnNN{#1}{#2}\\__lpcompute_tikz_load_objective:\\__lpcompute_tikz_objective_draw:}\n\\cs_new_protected:Npn \\__lpcompute_tikz_load_objective:\n  {\\tl_if_empty:NTF\\l__lpcompute_tikz_id_tl\n    {\\__lpcompute_fail:nn{missing-id}{TikZ~objective}}\n    {\\__lpcompute_opt_require:Vn\\l__lpcompute_tikz_id_tl{opt}\n     \\bool_if:NF\\l__lpcompute_error_bool\n       {\\tl_set:Ne\\l__lpcompute_tikz_opt_prop_tl{g__lpcompute_obj_\\l__lpcompute_tikz_id_tl _prop}\n        \\exp_args:Nc\\__lpcompute_tikz_objective_data:N\\l__lpcompute_tikz_opt_prop_tl}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_objective_data:N #1",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgDrawObjective."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_do:nnNN",
                  "targetId": "linalg-compute-int-lpcompute-tikz-do-nnnn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_objective:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-objective-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_objective_draw:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-objective-draw-57",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_objective_data:N",
                  "targetId": "linalg-compute-int-lpcompute-tikz-objective-data-n-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgDrawObjective{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\LPOptimize{Opt}[region=R, obj=F]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgDrawObjective{Opt}[levels={all-vertices}]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgDrawObjective}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgdrawlattice-51",
              "groupId": "linalg-compute-grp-7-ve-tikz-duong-tham-so-ham-muc-tieu-luoi-nguyen",
              "name": "\\LinAlgDrawLattice",
              "title": "LinAlgDrawLattice (drivers/lpcompute-tikz.code.tex)",
              "summary": "Vẽ và đếm điểm nguyên thỏa bộ lọc trong miền nghiệm.",
              "definition": "\\NewDocumentCommand\\LinAlgDrawLattice{m O{}}\n  {\\__lpcompute_tikz_begin:nn{#1}{#2}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_tikz_load_lattice:}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_tikz_intercepts:\\__lpcompute_tikz_frame:}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_tikz_lattice_scan:}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\__lpcompute_tikz_render:N\\__lpcompute_tikz_lattice_draw:\n      \\tl_if_empty:NF\\l__lpcompute_tikz_count_target_tl\n         {\\tl_put_right:Ne\\l__lpcompute_tikz_publish_tl\n            {\\exp_not:N\\cs_set:Npn\\exp_not:V\\l__lpcompute_tikz_count_target_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgDrawLattice."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_begin:nn",
                  "targetId": "linalg-compute-int-lpcompute-tikz-begin-nn-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_lattice:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-lattice-58",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_intercepts:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-intercepts-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_frame:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-frame-38",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_lattice_scan:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-lattice-scan-59",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_render:N",
                  "targetId": "linalg-compute-int-lpcompute-tikz-render-n-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_lattice_draw:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-lattice-draw-60",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgDrawLattice{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\LPObjective{F}[expr={40*x+30*y}]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgDrawLattice{R}[count-into=\\Count, optimize-obj=F]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgDrawLattice}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-8-ve-tikz-diem-thu-xuat-toa-do",
          "name": "8. Vẽ TikZ — Điểm thử & Xuất Tọa độ",
          "description": "Nhóm lệnh 8. Vẽ TikZ — Điểm thử & Xuất Tọa độ thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-linalgexportcoords-45",
              "groupId": "linalg-compute-grp-8-ve-tikz-diem-thu-xuat-toa-do",
              "name": "\\LinAlgExportCoords",
              "title": "LinAlgExportCoords (drivers/lpcompute-tikz.code.tex)",
              "summary": "Tạo tọa độ TikZ có tên để dùng trong các lệnh vẽ tiếp theo.",
              "definition": "\\NewDocumentCommand\\LinAlgExportCoords{m O{}}\n  {\\__lpcompute_tikz_begin:nn{#1}{#2}\n   \\bool_if:NF\\l__lpcompute_tikz_inside_bool{\\__lpcompute_fail:nn{tikz-invalid-context}{export-coords}}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_tikz_load_region:}\n   \\bool_if:NF\\l__lpcompute_error_bool\n    {\\__lpcompute_tikz_frame:\n     \\bool_if:NF\\l__lpcompute_error_bool\n       {\\__lpcompute_tikz_render:N\\__lpcompute_tikz_export_points:}}\n   \\__lpcompute_tikz_end:}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgExportCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_begin:nn",
                  "targetId": "linalg-compute-int-lpcompute-tikz-begin-nn-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_region:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-region-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_frame:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-frame-38",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_render:N",
                  "targetId": "linalg-compute-int-lpcompute-tikz-render-n-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_export_points:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-export-points-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_end:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-end-41",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgExportCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgExportCoords{R}[prefix=r-]\n  \\draw[dashed, red] (r-O) -- (r-B);\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgExportCoords}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-cmd-linalgtestpoint-48",
              "groupId": "linalg-compute-grp-8-ve-tikz-diem-thu-xuat-toa-do",
              "name": "\\LinAlgTestPoint",
              "title": "LinAlgTestPoint (drivers/lpcompute-tikz.code.tex)",
              "summary": "Chấm điểm thử và đánh dấu điểm thỏa hoặc vi phạm hệ bất phương trình.",
              "definition": "\\NewDocumentCommand\\LinAlgTestPoint{m O{}}\n  {\\__lpcompute_tikz_do:nnNN{#1}{#2}\\__lpcompute_tikz_load_tests:\\__lpcompute_tikz_draw_tests:}\n\\cs_new_protected:Npn \\__lpcompute_tikz_load_tests:\n  {\\__lpcompute_tikz_load_region:\n   \\bool_if:NF\\l__lpcompute_error_bool\n    {\\seq_clear:N\\l__lpcompute_tikz_points_seq\n     \\tl_set:Ne\\l_tmpa_tl{\\__lpcompute_tikz_get:n{points}}\n     \\tl_if_empty:NTF\\l_tmpa_tl\n       {\\__lpcompute_fail:nn{missing-required-key}{points}}\n       {\\exp_args:NnV\\__lpcompute_split_top_level:nnN{,}\\l_tmpa_tl\\l__lpcompute_tikz_temp_seq",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LinAlgTestPoint."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_do:nnNN",
                  "targetId": "linalg-compute-int-lpcompute-tikz-do-nnnn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_tests:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-tests-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_draw_tests:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-draw-tests-52",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_load_region:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-load-region-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_get:n",
                  "targetId": "linalg-compute-int-lpcompute-tikz-get-n-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_fail:nn",
                  "targetId": "linalg-compute-int-lpcompute-fail-nn-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_split_top_level:nnN",
                  "targetId": "linalg-compute-int-lpcompute-split-top-level-nnn-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LinAlgTestPoint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n  \\LinAlgTestPoint{R}[points={T(1/2,1), N(4,1)}]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LinAlgTestPoint}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-grp-9-he-thong-theme",
          "name": "9. Hệ thống Theme",
          "description": "Nhóm lệnh 9. Hệ thống Theme thuộc gói fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-cmd-lptheme-52",
              "groupId": "linalg-compute-grp-9-he-thong-theme",
              "name": "\\LPTheme",
              "title": "LPTheme (drivers/lpcompute-tikz.code.tex)",
              "summary": "Chọn theme theo nhóm TeX.",
              "definition": "\\NewDocumentCommand \\LPTheme { s m }\n  {\\__lpcompute_std_norm_theme:nN {#2} \\l_tmpa_tl\n   \\str_if_eq:VnTF\\l_tmpa_tl{default}\n     {\\IfBooleanTF{#1}{\\prop_gremove:Nn\\l__lpcompute_tikz_defaults_prop{theme}}{}\\prop_remove:Nn\\l__lpcompute_tikz_defaults_prop{theme}}\n     {\\exp_args:NV\\__lpcompute_tikz_theme_known:nTF\\l_tmpa_tl\n        {\\IfBooleanTF{#1}{\\prop_gput:Nne\\l__lpcompute_tikz_defaults_prop{theme}{\\l_tmpa_tl}}{}\\prop_put:Nne\\l__lpcompute_tikz_defaults_prop{theme}{\\l_tmpa_tl}}\n        {\\msg_error:nnn{lpcompute}{unknown-id}{TikZ~theme~#2}}}}\n\\clist_const:Ne \\c__lpcompute_tikz_theme_fields_clist\n  {\\tl_to_str:n{canvas-style,axes,grid,grid-style,axis-style,line-style,strict-line-style,\n   region-style,exclude-mode,hatch-style,hatch-colors,proj-style,vertex-style,",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_std_norm_theme:nN",
                  "targetId": "linalg-compute-int-lpcompute-std-norm-theme-nn-61",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPTheme*{<id/arg>}",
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
              "exampleCode": "\\LPTheme{cornell-pastel}\n\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LPTheme}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpdefinetheme-53",
              "groupId": "linalg-compute-grp-9-he-thong-theme",
              "name": "\\LPDefineTheme",
              "title": "LPDefineTheme (drivers/lpcompute-tikz.code.tex)",
              "summary": "Đặt tên cho một bộ kiểu trình bày.",
              "definition": "\\NewDocumentCommand \\LPDefineTheme { m O{sgk-vietnam} m }\n  {\\__LPDefineTheme_impl:nnn{#1}{#2}{#3}}\n\\cs_new:Npn \\__lpcompute_theme_style_lookup:nn #1#2\n  {\\prop_if_exist:cTF{g__lpcompute_tikz_theme_#1_prop}\n     {\\prop_if_in:cnTF{g__lpcompute_tikz_theme_#1_prop}{#2}\n        {\\prop_item:cn{g__lpcompute_tikz_theme_#1_prop}{#2}}\n        {\\prop_item:Nn\\c__lpcompute_tikz_textbook_prop{#2}}}\n     {\\str_if_eq:nnTF{#1}{classicbw}\n        {\\prop_if_in:NnTF\\c__lpcompute_tikz_classicbw_prop{#2}\n           {\\prop_item:Nn\\c__lpcompute_tikz_classicbw_prop{#2}}",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_theme_style_lookup:nn",
                  "targetId": "linalg-compute-int-lpcompute-theme-style-lookup-nn-62",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPDefineTheme{my-lp}[sgk-vietnam]{grid=false, line-style={draw=blue, line width=1pt}}\n\\LPTheme{my-lp}\n\\LPIneqSystem{R}[ineq={x+2*y<=10, 2*x+y<=8, x>=0, y>=0}]\n\\begin{tikzpicture}\n  \\LinAlgDrawRegion{R}[window={-1:6,-1:6}, show-projections=false]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash LPDefineTheme}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-cmd-lpthemestyle-54",
              "groupId": "linalg-compute-grp-9-he-thong-theme",
              "name": "\\LPThemeStyle",
              "title": "LPThemeStyle (drivers/lpcompute-tikz.code.tex)",
              "summary": "Trả về chuỗi style TikZ đang hiệu lực cho phần tử (vertex-style, line-style, ...).",
              "definition": "\\NewExpandableDocumentCommand \\LPThemeStyle { m }\n  {\\prop_if_in:NnTF\\l__lpcompute_tikz_defaults_prop{theme}\n     {\\__lpcompute_theme_style_lookup:en{\\prop_item:Nn\\l__lpcompute_tikz_defaults_prop{theme}}{#1}}\n     {\\prop_item:Nn\\c__lpcompute_tikz_textbook_prop{#1}}}\n\\prg_new_conditional:Npnn \\__lpcompute_tikz_theme_known:n #1 {TF}\n  {\\__lpcompute_std_norm_theme:nN{#1}\\l_tmpb_tl\n   \\str_case:VnTF\\l_tmpb_tl{{textbook}{}{obsidian}{}{classicbw}{}{cornell}{}{handwriting-sketch}{}{chalkboard-edu}{}{class-sync}{}}{\\prg_return_true:}\n     {\\prop_if_exist:cTF{g__lpcompute_tikz_theme_\\l_tmpb_tl _prop}{\\prg_return_true:}{\\prg_return_false:}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_theme_select:\n  {\\tl_clear:N\\l__lpcompute_tikz_theme_tl",
              "packages": [
                {
                  "name": "fastlinalg",
                  "purpose": "Gói chính cung cấp lệnh \\LPThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__lpcompute_tikz_theme_known:n",
                  "targetId": "linalg-compute-int-lpcompute-tikz-theme-known-n-63",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_std_norm_theme:nN",
                  "targetId": "linalg-compute-int-lpcompute-std-norm-theme-nn-61",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__lpcompute_tikz_theme_select:",
                  "targetId": "linalg-compute-int-lpcompute-tikz-theme-select-64",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LPThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LPTheme{sgk-vietnam}\nStyle đường viền mặc định: \\texttt{\\detokenize\\expandafter{\\LPThemeStyle{line-style}}}",
              "previewLatex": "\\texttt{\\textbackslash LPThemeStyle}\\;(\\text{gói }\\texttt{fastlinalg.sty})",
              "exampleCaption": "Khai báo tại drivers/lpcompute-tikz.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của LinAlgCompute.",
      "groups": [
        {
          "id": "linalg-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong LinAlgCompute/src/ và LinAlgCompute/drivers/.",
          "commands": [
            {
              "id": "linalg-compute-int-lpcompute-fail-nn-0",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_fail:nn",
              "title": "Hàm lõi expl3: \\__lpcompute_fail:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-msg.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_fail:nn #1#2\n  {\\bool_set_true:N \\l__lpcompute_error_bool \\msg_error:nnn {lpcompute}{#1}{#2}}\n\\cs_generate_variant:Nn \\regex_match:nnTF {nV}\n\\cs_generate_variant:Nn \\regex_extract_once:nnNTF {nV}\n\n% ---------------------------------------------------------------------------\n% Version, RequireVersion & Global Setup (\\LPVersion, \\LPSetup*)\n% ---------------------------------------------------------------------------",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_fail:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_fail:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_fail:nn}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-raise-nn-1",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_raise:nn",
              "title": "Hàm lõi expl3: \\__lpcompute_raise:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-msg.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_raise:nn #1#2\n  {\n    \\str_case:VnF \\g__lpcompute_on_error_tl\n      {\n        { error }   { \\msg_error:nnn { lpcompute } {#1} {#2} }\n        { warning } { \\msg_warning:nnn { lpcompute } {#1} {#2} }\n        { silent }  { }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_raise:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_raise:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_raise:nn}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-rv-number-n-2",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_rv_number:N",
              "title": "Hàm lõi expl3: \\__lpcompute_rv_number:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-msg.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_rv_number:N #1\n  {\n    \\int_eval:n\n      {\n        \\__lpcompute_rv_part:Nn #1 { 1 } * 1000000\n        + \\__lpcompute_rv_part:Nn #1 { 2 } * 1000\n        + \\__lpcompute_rv_part:Nn #1 { 3 }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_rv_number:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_rv_number:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_rv\\_number:N}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-split-top-level-nnn-4",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_split_top_level:nnN",
              "title": "Hàm lõi expl3: \\__lpcompute_split_top_level:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-parser.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_split_top_level:nnN #1#2#3\n  {\\group_begin:\n   \\seq_clear:N\\l__lpcompute_split_seq\n   \\tl_clear:N\\l__lpcompute_split_tl\n   \\int_zero:N\\l__lpcompute_depth_int\n   \\str_set:Nn\\l__lpcompute_split_str{#2}\n   \\str_map_inline:Nn\\l__lpcompute_split_str\n     {\\str_if_in:eeTF{#1}{##1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_split_top_level:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_split_top_level:nnN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_split\\_top\\_level:nnN}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-parser.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-dispatch-nnnn-11",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_dispatch:nnnn",
              "title": "Hàm lõi expl3: \\__lpcompute_dispatch:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_dispatch:nnnn #1#2#3#4\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\bool_set_true:N\\l__lpcompute_solve_bool\n   \\prop_clear:N\\l__lpcompute_stage_prop\n   \\tl_clear:N\\l__lpcompute_id_tl\n   \\tl_clear:N\\l__lpcompute_input_tl\n   \\tl_clear:N\\l__lpcompute_param_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_dispatch:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_dispatch:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_dispatch:nnnn}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-store-solve-n-12",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_store_solve:n",
              "title": "Hàm lõi expl3: \\__lpcompute_store_solve:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_store_solve:n #1\n  {\\cs_if_exist:cTF{__lpcompute_solve_\\l__lpcompute_type_tl :n}\n     {\\use:c{__lpcompute_solve_\\l__lpcompute_type_tl :n}{#1}\n      \\bool_if:NF\\l__lpcompute_error_bool\n        {\\exp_args:NnV\\__lpcompute_store_commit:nnn{#1}\\l__lpcompute_type_tl{solved}\n         \\cs_if_exist:cT{__lpcompute_render_\\l__lpcompute_type_tl :n}\n           {\\use:c{__lpcompute_render_\\l__lpcompute_type_tl :n}{#1}}}}\n     {\\__lpcompute_fail:nn{solver-unavailable}{#1~(\\l__lpcompute_type_tl)}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_store_solve:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_store_solve:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_store\\_solve:n}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-val-path-n-13",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_val_path:n",
              "title": "Hàm lõi expl3: \\__lpcompute_val_path:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_val_path:n #1 {\\__lpcompute_val:w #1.\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}\n    {\\str_if_eq:nnF{#2}{\\q_mark}{\\__lpcompute_val_key_path:w #2\\q_stop}}}\n\\cs_new:Npn \\__lpcompute_val_key_path:w #1=\\q_mark\\q_stop\n  {\\exp_args:Ne\\__lpcompute_val_unbrace:n{\\tl_trim_spaces:n{#1}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_val_path:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_val_path:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_val\\_path:n}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-val-keys-w-14",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_val_keys:w",
              "title": "Hàm lõi expl3: \\__lpcompute_val_keys:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_val_keys:w #1]\n  {\\__lpcompute_val_key:w #1=\\q_mark\\q_stop}\n\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}\n    {\\str_if_eq:nnF{#2}{\\q_mark}{\\__lpcompute_val_key_path:w #2\\q_stop}}}\n\\cs_new:Npn \\__lpcompute_val_key_path:w #1=\\q_mark\\q_stop\n  {\\exp_args:Ne\\__lpcompute_val_unbrace:n{\\tl_trim_spaces:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_unbrace:n #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_val_keys:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_val_keys:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_val\\_keys:w}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-val-key-w-15",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_val_key:w",
              "title": "Hàm lõi expl3: \\__lpcompute_val_key:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_val_key:w #1=#2\\q_stop\n  {\\str_if_eq:eeT{\\tl_trim_spaces:n{#1}}{id}\n    {\\str_if_eq:nnF{#2}{\\q_mark}{\\__lpcompute_val_key_path:w #2\\q_stop}}}\n\\cs_new:Npn \\__lpcompute_val_key_path:w #1=\\q_mark\\q_stop\n  {\\exp_args:Ne\\__lpcompute_val_unbrace:n{\\tl_trim_spaces:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_unbrace:n #1\n  {\\tl_if_head_is_group:nTF{#1}{\\__lpcompute_val_path:n #1}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val:w #1.#2\\q_stop",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_val_key:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_val_key:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_val\\_key:w}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-val-key-path-w-16",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_val_key_path:w",
              "title": "Hàm lõi expl3: \\__lpcompute_val_key_path:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_val_key_path:w #1=\\q_mark\\q_stop\n  {\\exp_args:Ne\\__lpcompute_val_unbrace:n{\\tl_trim_spaces:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val_unbrace:n #1\n  {\\tl_if_head_is_group:nTF{#1}{\\__lpcompute_val_path:n #1}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val:w #1.#2\\q_stop\n  {\\str_if_eq:nnF{#2}{\\q_mark}\n    {\\prop_if_exist:cT{g__lpcompute_obj_#1_prop}\n      {\\__lpcompute_val_aux:w{#1}#2\\q_stop}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_val_key_path:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_val_key_path:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_val\\_key\\_path:w}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-val-unbrace-n-17",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_val_unbrace:n",
              "title": "Hàm lõi expl3: \\__lpcompute_val_unbrace:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_val_unbrace:n #1\n  {\\tl_if_head_is_group:nTF{#1}{\\__lpcompute_val_path:n #1}{\\__lpcompute_val_path:n{#1}}}\n\\cs_new:Npn \\__lpcompute_val:w #1.#2\\q_stop\n  {\\str_if_eq:nnF{#2}{\\q_mark}\n    {\\prop_if_exist:cT{g__lpcompute_obj_#1_prop}\n      {\\__lpcompute_val_aux:w{#1}#2\\q_stop}}}\n\\cs_new:Npn \\__lpcompute_val_aux:w #1#2.\\q_mark\\q_stop\n  {\\prop_item:cn{g__lpcompute_obj_#1_prop}{#2}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_val_unbrace:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_val_unbrace:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_val\\_unbrace:n}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-val-w-18",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_val:w",
              "title": "Hàm lõi expl3: \\__lpcompute_val:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_val:w #1.#2\\q_stop\n  {\\str_if_eq:nnF{#2}{\\q_mark}\n    {\\prop_if_exist:cT{g__lpcompute_obj_#1_prop}\n      {\\__lpcompute_val_aux:w{#1}#2\\q_stop}}}\n\\cs_new:Npn \\__lpcompute_val_aux:w #1#2.\\q_mark\\q_stop\n  {\\prop_item:cn{g__lpcompute_obj_#1_prop}{#2}}\n\n\\NewDocumentCommand \\LPValStrict { m }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_val:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_val:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_val:w}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-access-read-20",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_access_read:",
              "title": "Hàm lõi expl3: \\__lpcompute_access_read:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/lpcompute-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_access_read:\n  {\\regex_extract_once:nVNTF{\\A([^.]+)\\.(.+)\\Z}\\l__lpcompute_access_path_tl\\l_tmpa_seq\n    {\\tl_set:Ne\\l_tmpa_tl{\\seq_item:Nn\\l_tmpa_seq{2}}\n     \\tl_set:Ne\\l_tmpb_tl{\\seq_item:Nn\\l_tmpa_seq{3}}\n     \\prop_if_exist:cTF{g__lpcompute_obj_\\l_tmpa_tl _prop}\n       {\\prop_get:cVNTF{g__lpcompute_obj_\\l_tmpa_tl _prop}\\l_tmpb_tl\\l__lpcompute_access_value_tl\n         {\\prop_get:ceN{g__lpcompute_obj_\\l_tmpa_tl _prop}{meta.\\l_tmpb_tl}\\l__lpcompute_access_type_tl}\n         {\\__lpcompute_access_missing:}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_access_read:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_access_read:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_access\\_read:}",
              "exampleCaption": "Định nghĩa tại src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-vi-font-21",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_vi_font:",
              "title": "Hàm lõi expl3: \\__lpcompute_vi_font:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_vi_font:\n  {\\sys_if_engine_pdftex:T{\\cs_if_exist:cT{T@T5}{\\fontencoding{T5}\\selectfont}}}\n\\tl_new:N \\l__lpcompute_doc_id_tl\n\\tl_new:N \\l__lpcompute_doc_style_tl\n\\tl_new:N \\l__lpcompute_doc_highlight_tl\n\\tl_new:N \\l__lpcompute_doc_sep_tl\n\\tl_new:N \\l__lpcompute_doc_point_tl\n\\tl_new:N \\l__lpcompute_doc_type_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_vi_font:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_vi_font:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_vi\\_font:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-run-nnnnnn-23",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_run:nnnnnn",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_run:nnnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_run:nnnnnn #1#2#3#4#5#6\n  {\\__lpcompute_doc_begin:nnn{#1}{#2}{#3}\n   \\tl_if_empty:nF{#4}\n      {\\clist_if_in:nVF{#4}\\l__lpcompute_doc_style_tl\n        {\\__lpcompute_fail:nn{invalid-syntax}{style}}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n      {\\__lpcompute_opt_require:Vn\\l__lpcompute_doc_id_tl{#5}}\n   \\bool_if:NF\\l__lpcompute_error_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_run:nnnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_run:nnnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_run:nnnnnn}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-matrix-n-24",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_matrix:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_matrix:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_matrix:N #1\n  {\\clist_if_in:nVTF{pmatrix,bmatrix,vmatrix,Vmatrix}\\l__lpcompute_doc_type_tl\n    {\\tl_clear:N\\l__lpcompute_doc_body_tl\n     \\int_step_inline:nn{\\prop_item:Nn #1{rows}}\n       {\\int_compare:nNnT{##1}>{1}{\\tl_put_right:Nn\\l__lpcompute_doc_body_tl{\\\\}}\n        \\int_step_inline:nn{\\prop_item:Nn #1{cols}}\n          {\\int_compare:nNnT{####1}>{1}{\\tl_put_right:Nn\\l__lpcompute_doc_body_tl{&}}\n           \\__lpcompute_doc_fraction:eN{\\prop_item:Nn #1{cell.##1.####1}}\\l__lpcompute_doc_cell_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_matrix:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_matrix:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_matrix:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-vertices-n-25",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_vertices:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_vertices:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_vertices:N #1\n  {\\str_case:VnF\\l__lpcompute_doc_sep_tl\n    {{semicolon}{\\tl_set:Nn\\l__lpcompute_doc_sep_tl{;\\,}}\n     {comma}{\\tl_set:Nn\\l__lpcompute_doc_sep_tl{,\\,}}}\n    {\\__lpcompute_fail:nn{invalid-syntax}{sep}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n    {\\int_compare:nNnTF{\\prop_item:Nn #1{vertex_count}}={0}\n      {Không~có~đỉnh~hữu~hạn.}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_vertices:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_vertices:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_vertices:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-vertex-table-n-26",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_vertex_table:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_vertex_table:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_vertex_table:N #1\n  {\\clist_if_in:nVF{both,max,min,none}\\l__lpcompute_doc_highlight_tl\n    {\\__lpcompute_fail:nn{invalid-syntax}{highlight}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\exp_args:Nc\\__lpcompute_doc_vertex_table:NN\n       {g__lpcompute_obj_\\prop_item:Nn #1{option.region}_prop}#1}}\n\\cs_new_protected:Npn \\__lpcompute_doc_vertex_table:NN #1#2\n  {\\int_compare:nNnTF{\\prop_item:Nn #1{vertex_count}}={0}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_vertex_table:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_vertex_table:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_vertex\\_table:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-vertex-table-nn-27",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_vertex_table:NN",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_vertex_table:NN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_vertex_table:NN #1#2\n  {\\int_compare:nNnTF{\\prop_item:Nn #1{vertex_count}}={0}\n    {Không~có~đỉnh~hữu~hạn.}\n    {\\bool_set_false:N\\l__lpcompute_doc_open_bool\n     \\tl_set:Nn\\l__lpcompute_doc_sep_tl{;\\,}\n     \\str_if_eq:VnTF\\l__lpcompute_doc_style_tl{compact}\n       {\\__lpcompute_doc_table_horizontal:NN #1#2}\n       {\\__lpcompute_doc_table_vertical:NN #1#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_vertex_table:NN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_vertex_table:NN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_vertex\\_table:NN}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-explain-n-28",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_explain:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_explain:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_explain:N #1\n  {\\tl_set_eq:NN\\l__lpcompute_doc_base_x_tl\\c__lpcompute_zero_tl\n   \\tl_set_eq:NN\\l__lpcompute_doc_base_y_tl\\c__lpcompute_zero_tl\n   \\str_if_eq:VnF\\l__lpcompute_doc_point_tl{auto}\n     {\\seq_set_split:NnV\\l__lpcompute_doc_point_seq{,}\\l__lpcompute_doc_point_tl\n      \\int_compare:nNnTF{\\seq_count:N\\l__lpcompute_doc_point_seq}={2}\n        {\\__lpcompute_rat_parse:eN{\\seq_item:Nn\\l__lpcompute_doc_point_seq{1}}\\l__lpcompute_doc_base_x_tl\n         \\__lpcompute_rat_parse:eN{\\seq_item:Nn\\l__lpcompute_doc_point_seq{2}}\\l__lpcompute_doc_base_y_tl}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_explain:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_explain:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_explain:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-system-grid-n-29",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_system_grid:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_system_grid:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_system_grid:N #1\n  {\\clist_set:Ne\\l__lpcompute_solver_vars_clist{\\prop_item:Nn #1{option.vars}}\n   \\int_set:Nn\\l__lpcompute_m_int{\\prop_item:Nn #1{count}}\n   \\int_set:Nn\\l__lpcompute_n_int{\\clist_count:N\\l__lpcompute_solver_vars_clist}\n   \\int_set:Nn\\l__lpcompute_w_int{\\l__lpcompute_n_int+1}\n   \\prop_clear:N\\l__lpcompute_grid_prop\n   \\int_step_inline:nn{\\l__lpcompute_m_int}\n     {\\int_step_inline:nn{\\l__lpcompute_n_int}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_system_grid:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_system_grid:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_system\\_grid:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-gauss-n-30",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_gauss:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_gauss:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_gauss:N #1\n  {\\bool_if:nTF\n      {\\tl_if_empty_p:e{\\prop_item:Nn #1{option.param}} &&\n       (\\tl_if_empty_p:e{\\prop_item:Nn #1{option.method}} ||\n        \\str_if_eq_p:ee{\\prop_item:Nn #1{option.method}}{gauss})}\n     {\\__lpcompute_doc_system_grid:N #1\n      \\clist_set:Ne\\l__lpcompute_doc_trace_clist{\\prop_item:Nn #1{steps}}\n      \\mode_if_math:F{\\par\\noindent}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_gauss:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_gauss:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_gauss:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-param-n-31",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_param:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_param:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_param:N #1\n  {\\str_if_eq:eeTF{\\prop_item:Nn #1{status}}{parametric}\n     {\\prop_get:NnN #1{option.param}\\l__lpcompute_param_name_tl\n      \\bool_if:NT\\l__lpcompute_doc_determinants_bool\n        {\\par\\noindent\\ensuremath{D=\\prop_item:Nn #1{det_D},\\quad\n          D\\sb{x}=\\prop_item:Nn #1{det_Dx},\\quad D\\sb{y}=\\prop_item:Nn #1{det_Dy}}}\n      \\str_if_eq:VnTF\\l__lpcompute_doc_style_tl{cases}\n         {\\par\\noindent\\__lpcompute_doc_param_table:N #1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_param:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_param:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_param:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-param-table-n-32",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_param_table:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_param_table:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_param_table:N #1\n  {\\tl_set:Nn\\l__lpcompute_doc_body_tl\n      {\\textbf{Điều~kiện}&\\textbf{Trạng~thái}&\\textbf{Tập~nghiệm}\\\\\\hline}\n   \\int_step_inline:nnn{0}{\\prop_item:Nn #1{exception.count}}\n     {\\tl_put_right:Nn\\l__lpcompute_doc_body_tl\n        {\\__lpcompute_doc_param_condition:Nn #1{##1}&\n         \\__lpcompute_doc_param_status:Nn #1{##1}&\n         \\__lpcompute_doc_param_solution:Nn #1{##1}\\\\}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_param_table:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_param_table:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_param\\_table:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-casio-n-33",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_casio:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_casio:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_casio:N #1\n  {\\__lpcompute_doc_system_grid_if_casio:N #1\n   \\clist_if_in:nVF{580,880}\\l__lpcompute_doc_model_tl\n      {\\__lpcompute_fail:nn{invalid-syntax}{model}}\n   \\clist_if_in:nVF{boxed,inline}\\l__lpcompute_doc_display_tl\n      {\\__lpcompute_fail:nn{invalid-syntax}{display}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\__lpcompute_doc_system_grid:N #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_casio:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_casio:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_casio:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-doc-system-grid-if-casio-n-34",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_doc_system_grid_if_casio:N",
              "title": "Hàm lõi expl3: \\__lpcompute_doc_system_grid_if_casio:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-pedagogy.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_doc_system_grid_if_casio:N #1\n  {\\int_set:Nn\\l__lpcompute_n_int\n     {\\exp_args:Ne\\clist_count:n{\\prop_item:Nn #1{option.vars}}}\n   \\bool_if:nF\n     {\\tl_if_empty_p:e{\\prop_item:Nn #1{option.param}} &&\n      \\int_compare_p:n{\\l__lpcompute_n_int=\\prop_item:Nn #1{count}} &&\n      \\int_compare_p:n{2<=\\l__lpcompute_n_int} &&\n      \\int_compare_p:n{\\l__lpcompute_n_int<=4}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_doc_system_grid_if_casio:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_doc_system_grid_if_casio:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_doc\\_system\\_grid\\_if\\_casio:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-get-n-36",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_get:n",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_get:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_tikz_get:n #1{\\prop_item:Nn\\l__lpcompute_tikz_config_prop{#1}}\n\\prg_new_conditional:Npnn \\__lpcompute_tikz_on:n #1 {p,T,F,TF}\n  {\\str_if_eq:eeTF{\\__lpcompute_tikz_get:n{#1}}{true}{\\prg_return_true:}{\\prg_return_false:}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_read_keys:nN #1#2\n  {\\prop_clear:N #2\n   \\keyval_parse:NNn\\__lpcompute_tikz_bare:n\\__lpcompute_tikz_pair:nn{#1}\n   \\prop_set_eq:NN #2\\l__lpcompute_tikz_work_prop\n   \\prop_clear:N\\l__lpcompute_tikz_work_prop}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_get:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_get:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_get:n}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-intercepts-37",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_intercepts:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_intercepts:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_intercepts:\n  {\\seq_clear:N\\l__lpcompute_tikz_intercepts_seq\n   \\seq_map_inline:Nn\\l__lpcompute_halfplanes_seq{\\__lpcompute_tikz_intercept_row:nnnn ##1}\n   \\seq_remove_duplicates:N\\l__lpcompute_tikz_intercepts_seq}\n\\cs_new_protected:Npn \\__lpcompute_tikz_intercept_row:nnnn #1#2#3#4\n  {\\__lpcompute_rat_zero:nTF{#1}{}\n    {\\__lpcompute_rat_div:nnN{#3}{#1}\\l__lpcompute_x_tl\n     \\seq_put_right:Ne\\l__lpcompute_tikz_intercepts_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_intercepts:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_intercepts:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_intercepts:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-frame-38",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_frame:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_frame:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_frame:\n  {\\bool_set_true:N\\l__lpcompute_tikz_first_bool\n   \\bool_set_false:N\\l__lpcompute_tikz_explicit_window_bool\n   \\bool_set_false:N\\l__lpcompute_tikz_frame_given_bool\n   \\tl_set:Ne\\l__lpcompute_tikz_window_tl{\\__lpcompute_tikz_get:n{window}}\n   \\bool_if:NT\\l__lpcompute_tikz_inside_bool\n    {\\clist_map_inline:nn{align,caption}\n       {\\prop_if_in:NnT\\l__lpcompute_tikz_call_prop{##1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_frame:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_frame:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_frame:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-render-n-39",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_render:N",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_render:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_render:N #1\n  {\\bool_if:NTF\\l__lpcompute_tikz_inside_bool\n      {\\group_begin:\n       \\bool_if:NT\\l__lpcompute_tikz_scaled_bool\n          {\\pgfsettransform\\l__lpcompute_tikz_base_transform_tl}\n       \\bool_if:NT\\l__lpcompute_tikz_first_bool{\\__lpcompute_tikz_bbox:}\n       \\__lpcompute_tikz_theme_colors:\n       \\cs_if_eq:NNF #1\\__lpcompute_tikz_export_points:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_render:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_render:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_render:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-begin-nn-40",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_begin:nn",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_begin:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_begin:nn #1#2\n  {\\group_begin:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_clear:N\\l__lpcompute_tikz_publish_tl\n   \\tl_clear:N\\l__lpcompute_tikz_count_target_tl\n   \\tl_clear:N\\l__lpcompute_tikz_region_prop_tl\n   \\seq_clear:N\\l__lpcompute_halfplanes_seq\n   \\seq_clear:N\\l__lpcompute_tikz_points_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_begin:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_begin:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_begin:nn}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-end-41",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_end:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_end:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_end:\n  {\\use:e{\\group_end:\\exp_not:V\\l__lpcompute_tikz_publish_tl}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_do:nnNN #1#2#3#4\n  {\\__lpcompute_tikz_begin:nn{#1}{#2}\n   \\bool_if:NF\\l__lpcompute_error_bool{#3}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\__lpcompute_tikz_intercepts:\\__lpcompute_tikz_frame:}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_tikz_render:N #4}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_end:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_end:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_end:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-do-nnnn-42",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_do:nnNN",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_do:nnNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_do:nnNN #1#2#3#4\n  {\\__lpcompute_tikz_begin:nn{#1}{#2}\n   \\bool_if:NF\\l__lpcompute_error_bool{#3}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\__lpcompute_tikz_intercepts:\\__lpcompute_tikz_frame:}\n   \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_tikz_render:N #4}\n   \\__lpcompute_tikz_end:}\n\\cs_new_protected:Npn \\__lpcompute_tikz_load_region:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_do:nnNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_do:nnNN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_do:nnNN}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-load-region-43",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_load_region:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_load_region:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_load_region:\n  {\\tl_if_empty:NTF\\l__lpcompute_tikz_id_tl{\\__lpcompute_fail:nn{missing-id}{TikZ~region}}\n    {\\exp_args:NV\\__lpcompute_tikz_region:n\\l__lpcompute_tikz_id_tl}}\n\n\n% Fabrication of physical drawing coordinates is confined to L6.\n\\fp_new:N \\l__lpcompute_tikz_ox_fp\n\\fp_new:N \\l__lpcompute_tikz_oy_fp",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_load_region:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_load_region:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_load\\_region:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-export-points-44",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_export_points:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_export_points:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_export_points:\n  {\\begin{pgfinterruptboundingbox}\n   \\seq_map_inline:Nn\\l__lpcompute_tikz_points_seq{\\__lpcompute_tikz_export_point:nnnn ##1}\n   \\end{pgfinterruptboundingbox}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_export_point:nnnn #1#2#3#4\n  {\\tl_set:Ne\\l__lpcompute_tikz_coord_name_tl{\\__lpcompute_tikz_get:n{prefix}\\exp_not:n{#1}}\n   \\regex_match:nVTF{\\A[A-Za-z][A-Za-z0-9_\\-]*\\Z}\\l__lpcompute_tikz_coord_name_tl\n     {\\__lpcompute_tikz_name_used:TF",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_export_points:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_export_points:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_export\\_points:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-region-draw-45",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_region_draw:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_region_draw:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_region_draw:\n  {\\seq_set_eq:NN\\l__lpcompute_tikz_active_rows_seq\\l__lpcompute_halfplanes_seq\n   \\int_zero:N\\l__lpcompute_tikz_line_offset_int\n   \\bool_set:Nn\\l__lpcompute_tikz_closed_empty_bool\n     {\\str_if_eq_p:ee{\\prop_item:cn{\\l__lpcompute_tikz_region_prop_tl}{is_empty}}{true}}\n   \\__lpcompute_tikz_region_layers:\n   \\__lpcompute_tikz_on:nT{export-coords}{\\__lpcompute_tikz_export_points:}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_region_layers:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_region_draw:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_region_draw:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_region\\_draw:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-region-layers-46",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_region_layers:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_region_layers:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_region_layers:\n  {\\__lpcompute_tikz_fill_styles:\n   \\__lpcompute_tikz_region_obstacles:\n   \\tl_set:Nn\\l__lpcompute_tikz_defer_ticks_tl{true}\n   \\__lpcompute_tikz_axes:\n   \\tl_clear:N\\l__lpcompute_tikz_defer_ticks_tl\n   \\bool_if:nT{\\__lpcompute_tikz_on_p:n{show-projections} && \\__lpcompute_tikz_on_p:n{show-vertices}}\n     {\\seq_map_inline:Nn\\l__lpcompute_tikz_points_seq{\\__lpcompute_tikz_projection_obstacle:nnnn ##1}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_region_layers:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_region_layers:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_region\\_layers:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-lines-draw-47",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_lines_draw:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_lines_draw:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_lines_draw:\n  {\\__lpcompute_tikz_axes:\n   \\int_zero:N\\l__lpcompute_tikz_line_int\n   \\seq_map_inline:Nn\\l__lpcompute_halfplanes_seq{\\__lpcompute_tikz_boundary:nnnn ##1}\n   \\__lpcompute_tikz_on:nT{show-intercepts}\n      {\\seq_map_inline:Nn\\l__lpcompute_tikz_intercepts_seq{\\__lpcompute_tikz_intercept_draw:nnnn ##1}}\n   \\__lpcompute_tikz_on:nT{show-vertices}\n      {\\seq_map_inline:Nn\\l__lpcompute_tikz_points_seq{\\__lpcompute_tikz_marker_draw:nnnn ##1}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_lines_draw:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_lines_draw:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_lines\\_draw:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-load-system-48",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_load_system:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_load_system:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_load_system:\n  {\\tl_if_empty:NTF\\l__lpcompute_tikz_id_tl{\\__lpcompute_fail:nn{missing-id}{TikZ~system}}\n    {\\__lpcompute_opt_require:Vn\\l__lpcompute_tikz_id_tl{system}\n     \\bool_if:NF\\l__lpcompute_error_bool\n       {\\exp_args:Nc\\__lpcompute_tikz_system_data:N{g__lpcompute_obj_\\l__lpcompute_tikz_id_tl _prop}}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_system_data:N #1\n  {\\clist_set:Ne\\l__lpcompute_solver_vars_clist{\\prop_item:Nn #1{option.vars}}\n   \\bool_if:nTF{\\tl_if_empty_p:e{\\prop_item:Nn #1{option.param}} &&",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_load_system:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_load_system:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_load\\_system:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-system-data-n-49",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_system_data:N",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_system_data:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_system_data:N #1\n  {\\clist_set:Ne\\l__lpcompute_solver_vars_clist{\\prop_item:Nn #1{option.vars}}\n   \\bool_if:nTF{\\tl_if_empty_p:e{\\prop_item:Nn #1{option.param}} &&\n                 \\int_compare_p:n{\\clist_count:N\\l__lpcompute_solver_vars_clist=2} &&\n                 \\int_compare_p:n{\\prop_item:Nn #1{count}=2}}\n     {\\int_step_inline:nn{2}\n       {\\__lpcompute_rat_parse:eN\n          {\\prop_item:Ne #1{eq.##1.coeff.\\clist_item:Nn\\l__lpcompute_solver_vars_clist{1}}}\\l__lpcompute_a_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_system_data:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_system_data:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_system\\_data:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-load-param-50",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_load_param:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_load_param:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_load_param:\n  {\\tl_set:Ne\\l__lpcompute_tikz_pa_tl{\\__lpcompute_tikz_get:n{param}}\n   \\tl_set:Ne\\l__lpcompute_tikz_pb_tl{\\__lpcompute_tikz_get:n{vars}}\n   \\clist_set:NV\\l__lpcompute_solver_vars_clist\\l__lpcompute_tikz_pb_tl\n   \\bool_if:nTF{\\int_compare_p:n{\\clist_count:N\\l__lpcompute_solver_vars_clist=2} &&\n       !\\str_if_eq_p:ee{\\clist_item:Nn\\l__lpcompute_solver_vars_clist{1}}\n                       {\\clist_item:Nn\\l__lpcompute_solver_vars_clist{2}}}\n      {\\regex_match:nVTF{\\A[A-Za-z]\\Z}\\l__lpcompute_tikz_pa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_load_param:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_load_param:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_load\\_param:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-load-tests-51",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_load_tests:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_load_tests:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_load_tests:\n  {\\__lpcompute_tikz_load_region:\n   \\bool_if:NF\\l__lpcompute_error_bool\n    {\\seq_clear:N\\l__lpcompute_tikz_points_seq\n     \\tl_set:Ne\\l_tmpa_tl{\\__lpcompute_tikz_get:n{points}}\n     \\tl_if_empty:NTF\\l_tmpa_tl\n       {\\__lpcompute_fail:nn{missing-required-key}{points}}\n       {\\exp_args:NnV\\__lpcompute_split_top_level:nnN{,}\\l_tmpa_tl\\l__lpcompute_tikz_temp_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_load_tests:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_load_tests:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_load\\_tests:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-draw-tests-52",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_draw_tests:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_draw_tests:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_draw_tests:\n  {\\__lpcompute_tikz_axes:\\__lpcompute_tikz_markers:}\n\\int_new:N \\l__lpcompute_tikz_step_int\n\\int_new:N \\l__lpcompute_tikz_step_first_int\n\\bool_new:N \\l__lpcompute_tikz_overlay_bool\n\\prop_new:N \\l__lpcompute_tikz_step_prop\n\\NewDocumentCommand\\LinAlgDrawStep{m O{}}\n  {\\__lpcompute_tikz_do:nnNN{#1}{#2}\\__lpcompute_tikz_load_step:\\__lpcompute_tikz_draw_step:}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_draw_tests:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_draw_tests:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_draw\\_tests:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-load-step-53",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_load_step:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_load_step:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_load_step:\n  {\\__lpcompute_tikz_load_region:\n   \\bool_set_false:N\\l__lpcompute_tikz_overlay_bool\n   \\int_set:Nn\\l__lpcompute_tikz_step_first_int{1}\n   \\tl_set:Ne\\l_tmpa_tl{\\__lpcompute_tikz_get:n{step}}\n   \\str_if_eq:VnTF\\l_tmpa_tl{beamer}\n     {\\@ifclassloaded{beamer}{\\bool_set_true:N\\l__lpcompute_tikz_overlay_bool}\n        {\\__lpcompute_fail:nn{tikz-invalid-context}{step=beamer}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_load_step:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_load_step:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_load\\_step:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-draw-step-54",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_draw_step:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_draw_step:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_draw_step:\n  {\\bool_if:NTF\\l__lpcompute_tikz_overlay_bool\n    {\\int_step_inline:nn{\\seq_count:N\\l__lpcompute_halfplanes_seq}\n       {\\only<##1>{\\__lpcompute_tikz_step_layer:nn{1}{##1}}}}\n    {\\__lpcompute_tikz_step_layer:nn{\\l__lpcompute_tikz_step_first_int}{\\l__lpcompute_tikz_step_int}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_step_layer:nn #1#2\n  {\\group_begin:\n   \\int_set:Nn\\l__lpcompute_tikz_line_offset_int{#1-1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_draw_step:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_draw_step:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_draw\\_step:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-load-objective-55",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_load_objective:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_load_objective:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_load_objective:\n  {\\tl_if_empty:NTF\\l__lpcompute_tikz_id_tl\n    {\\__lpcompute_fail:nn{missing-id}{TikZ~objective}}\n    {\\__lpcompute_opt_require:Vn\\l__lpcompute_tikz_id_tl{opt}\n     \\bool_if:NF\\l__lpcompute_error_bool\n       {\\tl_set:Ne\\l__lpcompute_tikz_opt_prop_tl{g__lpcompute_obj_\\l__lpcompute_tikz_id_tl _prop}\n        \\exp_args:Nc\\__lpcompute_tikz_objective_data:N\\l__lpcompute_tikz_opt_prop_tl}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_objective_data:N #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_load_objective:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_load_objective:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_load\\_objective:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-objective-data-n-56",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_objective_data:N",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_objective_data:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_objective_data:N #1\n  {\\__lpcompute_tikz_region:n{\\prop_item:Nn #1{option.region}}\n   \\bool_if:NF\\l__lpcompute_error_bool\n     {\\__lpcompute_tikz_objective_load:NN #1\\l__lpcompute_tikz_region_prop_tl\n      \\bool_if:NF\\l__lpcompute_error_bool{\\__lpcompute_tikz_level_data:N #1}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_objective_load:NN #1#2\n  {\\prop_get:NnN #1{option.obj}\\l__lpcompute_tikz_obj_source_tl\n   \\tl_set:Ne\\l__lpcompute_region_vars_tl{\\prop_item:cn{#2}{option.vars}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_objective_data:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_objective_data:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_objective\\_data:N}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-objective-draw-57",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_objective_draw:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_objective_draw:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_objective_draw:\n  {\\__lpcompute_tikz_axes:\n   \\bool_if:NF\\l__lpcompute_tikz_const_obj_bool\n     {\\__lpcompute_tikz_on:nT{show-gradient}{\\__lpcompute_tikz_gradient:}}\n   \\str_if_eq:eeTF{\\__lpcompute_tikz_get:n{level-mode}}{beamer}\n     {\\cs_if_exist:NTF\\only\n        {\\seq_map_indexed_inline:Nn\\l__lpcompute_tikz_levels_seq\n           {\\only<##1>{\\__lpcompute_tikz_level_draw:n{##2}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_objective_draw:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_objective_draw:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_objective\\_draw:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-load-lattice-58",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_load_lattice:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_load_lattice:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_load_lattice:\n  {\\__lpcompute_tikz_load_region:\n   \\prop_get:NnN\\l__lpcompute_tikz_config_prop{count-into}\\l__lpcompute_tikz_count_target_tl\n   \\tl_if_empty:NF\\l__lpcompute_tikz_count_target_tl\n      {\\tl_if_single_token:VTF\\l__lpcompute_tikz_count_target_tl\n         {\\exp_after:wN\\token_if_cs:NF\\l__lpcompute_tikz_count_target_tl\n            {\\__lpcompute_fail:nn{invalid-syntax}{count-into}}}\n         {\\__lpcompute_fail:nn{invalid-syntax}{count-into}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_load_lattice:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_load_lattice:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_load\\_lattice:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-lattice-scan-59",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_lattice_scan:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_lattice_scan:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_lattice_scan:\n  {\\tl_set:Nn\\l__lpcompute_tikz_count_tl{0}\n   \\seq_clear:N\\l__lpcompute_tikz_lattice_seq\n   \\seq_set_eq:NN\\l__lpcompute_tikz_lattice_source_seq\\l__lpcompute_halfplanes_seq\n   \\str_if_eq:eeF{\\prop_item:cn{\\l__lpcompute_tikz_region_prop_tl}{is_empty}}{true}\n     {\\str_if_eq:eeF{\\prop_item:cn{\\l__lpcompute_tikz_region_prop_tl}{is_bounded}}{true}\n        {\\bool_if:NTF\\l__lpcompute_tikz_explicit_window_bool\n           {\\__lpcompute_tikz_lattice_bound:}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_lattice_scan:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_lattice_scan:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_lattice\\_scan:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-lattice-draw-60",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_lattice_draw:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_lattice_draw:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_lattice_draw:\n  {\\__lpcompute_tikz_axes:\n   \\int_zero:N\\l__lpcompute_tikz_lattice_labels_int\n   \\seq_map_inline:Nn\\l__lpcompute_tikz_lattice_seq{\\__lpcompute_tikz_lattice_dot:nnn ##1}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_lattice_dot:nnn #1#2#3\n  {\\__lpcompute_tikz_uv:nn{#1}{#2}\n   \\__lpcompute_tikz_node:nnee{}{point-style}\n      {\\__lpcompute_tikz_at:nn\\l__lpcompute_tikz_u_fp\\l__lpcompute_tikz_v_fp}{}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_lattice_draw:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_lattice_draw:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_lattice\\_draw:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-std-norm-theme-nn-61",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_std_norm_theme:nN",
              "title": "Hàm lõi expl3: \\__lpcompute_std_norm_theme:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_std_norm_theme:nN #1#2\n  {\\tl_set:Ne #2 { \\str_lowercase:f { \\tl_trim_spaces:n {#1} } }\n   \\str_set:NV \\l_tmpb_str #2 \\str_replace_all:Nnn \\l_tmpb_str { _ } { - } \\tl_set:Ne #2 { \\str_use:N \\l_tmpb_str }\n   \\str_case:Vn #2\n     {{sgk-vietnam}{\\tl_set:Nn #2 {textbook}}\n      {cornell-pastel}{\\tl_set:Nn #2 {cornell}}\n      {handwriting-ink}{\\tl_set:Nn #2 {handwriting-sketch}}\n      {handdrawn-sketch}{\\tl_set:Nn #2 {handwriting-sketch}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_std_norm_theme:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_std_norm_theme:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_std\\_norm\\_theme:nN}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-theme-style-lookup-nn-62",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_theme_style_lookup:nn",
              "title": "Hàm lõi expl3: \\__lpcompute_theme_style_lookup:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__lpcompute_theme_style_lookup:nn #1#2\n  {\\prop_if_exist:cTF{g__lpcompute_tikz_theme_#1_prop}\n     {\\prop_if_in:cnTF{g__lpcompute_tikz_theme_#1_prop}{#2}\n        {\\prop_item:cn{g__lpcompute_tikz_theme_#1_prop}{#2}}\n        {\\prop_item:Nn\\c__lpcompute_tikz_textbook_prop{#2}}}\n     {\\str_if_eq:nnTF{#1}{classicbw}\n        {\\prop_if_in:NnTF\\c__lpcompute_tikz_classicbw_prop{#2}\n           {\\prop_item:Nn\\c__lpcompute_tikz_classicbw_prop{#2}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_theme_style_lookup:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_theme_style_lookup:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_theme\\_style\\_lookup:nn}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-theme-known-n-63",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_theme_known:n",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_theme_known:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\__lpcompute_tikz_theme_known:n #1 {TF}\n  {\\__lpcompute_std_norm_theme:nN{#1}\\l_tmpb_tl\n   \\str_case:VnTF\\l_tmpb_tl{{textbook}{}{obsidian}{}{classicbw}{}{cornell}{}{handwriting-sketch}{}{chalkboard-edu}{}{class-sync}{}}{\\prg_return_true:}\n     {\\prop_if_exist:cTF{g__lpcompute_tikz_theme_\\l_tmpb_tl _prop}{\\prg_return_true:}{\\prg_return_false:}}}\n\\cs_new_protected:Npn \\__lpcompute_tikz_theme_select:\n  {\\tl_clear:N\\l__lpcompute_tikz_theme_tl\n   \\prop_get:NnNT\\l__lpcompute_tikz_defaults_prop{theme}\\l__lpcompute_tikz_theme_tl{}\n   \\bool_if:NT\\l__lpcompute_tikz_inside_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_theme_known:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_theme_known:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_theme\\_known:n}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            },
            {
              "id": "linalg-compute-int-lpcompute-tikz-theme-select-64",
              "groupId": "linalg-compute-internal-expl3",
              "name": "\\__lpcompute_tikz_theme_select:",
              "title": "Hàm lõi expl3: \\__lpcompute_tikz_theme_select:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/lpcompute-tikz.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__lpcompute_tikz_theme_select:\n  {\\tl_clear:N\\l__lpcompute_tikz_theme_tl\n   \\prop_get:NnNT\\l__lpcompute_tikz_defaults_prop{theme}\\l__lpcompute_tikz_theme_tl{}\n   \\bool_if:NT\\l__lpcompute_tikz_inside_bool\n     {\\str_if_eq:eeT{\\__lpcompute_tikz_pic_item:n{frame}}{true}\n        {\\tl_set:Ne\\l__lpcompute_tikz_theme_tl{\\__lpcompute_tikz_pic_item:n{theme}}}}\n   \\tl_if_empty:NF\\l__lpcompute_tikz_named_tl\n     {\\prop_get:cnNTF{g__lpcompute_tikz_named_\\l__lpcompute_tikz_named_tl _prop}{theme}\\l_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__lpcompute_tikz_theme_select:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__lpcompute_tikz_theme_select:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_lpcompute\\_tikz\\_theme\\_select:}",
              "exampleCaption": "Định nghĩa tại drivers/lpcompute-tikz.code.tex"
            }
          ]
        },
        {
          "id": "linalg-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fastlinalg.sty.",
          "commands": [
            {
              "id": "linalg-compute-key-lpcompute-setup-3",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute / setup",
              "title": "Không gian khóa l3keys: lpcompute / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute / setup trong src/lpcompute-msg.code.tex.",
              "definition": "\\keys_define:nn { lpcompute / setup }\n  {\n    on-error .choices:nn = { error, warning, silent }\n      { \\tl_gset:Ne \\g__lpcompute_on_error_tl { \\l_keys_choice_tl } },\n    locale .choices:nn = { vi, en }\n      { \\tl_gset:Ne \\g__lpcompute_locale_tl { \\l_keys_choice_tl } },\n    strict .bool_gset:N = \\g__lpcompute_strict_bool,\n    strict .default:n = true,\n    unknown .code:n = { \\__lpcompute_fail:nn { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute / setup } { }",
              "previewLatex": "\\texttt{lpcompute / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-msg.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-common-5",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/common",
              "title": "Không gian khóa l3keys: lpcompute/common",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/common trong src/lpcompute-store.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/common}\n  {id .tl_set:N=\\l__lpcompute_id_tl,id .default:n={},\n   solve .choice:,solve/true .code:n=\\bool_set_true:N\\l__lpcompute_solve_bool,\n   solve/false .code:n=\\bool_set_false:N\\l__lpcompute_solve_bool,\n   solve/unknown .code:n=\\__lpcompute_fail:nn{invalid-syntax}{solve=#1},\n   unknown .code:n=\\__lpcompute_fail:nn{unknown-key}{\\l_keys_key_str}}\n\\cs_new_protected:Npn \\__lpcompute_option:nn #1#2\n  {\\prop_put:Nnn\\l__lpcompute_stage_prop{option.#1}{#2}}\n\\keys_define:nn{lpcompute/system}\n {eq .tl_set:N=\\l__lpcompute_input_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/common } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/common } { }",
              "previewLatex": "\\texttt{lpcompute/common}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-system-6",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/system",
              "title": "Không gian khóa l3keys: lpcompute/system",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/system trong src/lpcompute-store.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/system}\n {eq .tl_set:N=\\l__lpcompute_input_tl,\n  vars .tl_set:N=\\l__lpcompute_vars_tl,\n  param .tl_set:N=\\l__lpcompute_param_tl,\n  method .code:n=\\__lpcompute_option:nn{method}{#1},\n  show-steps .code:n=\\__lpcompute_option:nn{show-steps}{#1},\n  show-keys .code:n=\\__lpcompute_option:nn{show-keys}{#1},\n  unknown .code:n=\\__lpcompute_fail:nn{unknown-key}{\\l_keys_key_str}}\n\\keys_define:nn{lpcompute/ineq_system}\n {ineq .tl_set:N=\\l__lpcompute_input_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/system } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/system } { }",
              "previewLatex": "\\texttt{lpcompute/system}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-ineq-system-7",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/ineq_system",
              "title": "Không gian khóa l3keys: lpcompute/ineq_system",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/ineq_system trong src/lpcompute-store.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/ineq_system}\n {ineq .tl_set:N=\\l__lpcompute_input_tl,\n  vars .tl_set:N=\\l__lpcompute_vars_tl,\n  window .code:n=\\__lpcompute_option:nn{window}{#1},\n  vertex-labels .code:n=\\__lpcompute_option:nn{vertex-labels}{#1},\n  explain .code:n=\\__lpcompute_option:nn{explain}{#1},\n  unknown .code:n=\\__lpcompute_fail:nn{unknown-key}{\\l_keys_key_str}}\n\\keys_define:nn{lpcompute/objective}\n {expr .tl_set:N=\\l__lpcompute_input_tl,\n  vars .tl_set:N=\\l__lpcompute_vars_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/ineq_system } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/ineq_system } { }",
              "previewLatex": "\\texttt{lpcompute/ineq\\_system}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-objective-8",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/objective",
              "title": "Không gian khóa l3keys: lpcompute/objective",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/objective trong src/lpcompute-store.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/objective}\n {expr .tl_set:N=\\l__lpcompute_input_tl,\n  vars .tl_set:N=\\l__lpcompute_vars_tl,\n  unknown .code:n=\\__lpcompute_fail:nn{unknown-key}{\\l_keys_key_str}}\n\\keys_define:nn{lpcompute/matrix}\n {entries .tl_set:N=\\l__lpcompute_input_tl,\n  rows .tl_set:N=\\l__lpcompute_rows_tl,\n  cols .tl_set:N=\\l__lpcompute_cols_tl,\n  op .code:n=\\__lpcompute_option:nn{op}{#1},\n  a .code:n=\\__lpcompute_option:nn{a}{#1},",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/objective } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/objective } { }",
              "previewLatex": "\\texttt{lpcompute/objective}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-matrix-9",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/matrix",
              "title": "Không gian khóa l3keys: lpcompute/matrix",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/matrix trong src/lpcompute-store.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/matrix}\n {entries .tl_set:N=\\l__lpcompute_input_tl,\n  rows .tl_set:N=\\l__lpcompute_rows_tl,\n  cols .tl_set:N=\\l__lpcompute_cols_tl,\n  op .code:n=\\__lpcompute_option:nn{op}{#1},\n  a .code:n=\\__lpcompute_option:nn{a}{#1},\n  b .code:n=\\__lpcompute_option:nn{b}{#1},\n  scalar .code:n=\\__lpcompute_option:nn{scalar}{#1},\n  power .code:n=\\__lpcompute_option:nn{power}{#1},\n  print .code:n=\\__lpcompute_option:nn{print}{#1},",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/matrix } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/matrix } { }",
              "previewLatex": "\\texttt{lpcompute/matrix}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-opt-10",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/opt",
              "title": "Không gian khóa l3keys: lpcompute/opt",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/opt trong src/lpcompute-store.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/opt}\n {region .code:n=\\__lpcompute_option:nn{region}{#1},\n  obj .code:n=\\__lpcompute_option:nn{obj}{#1},\n  goal .code:n=\\__lpcompute_option:nn{goal}{#1},\n  domain .code:n=\\__lpcompute_option:nn{domain}{#1},\n  show-table .code:n=\\__lpcompute_option:nn{show-table}{#1},\n  unknown .code:n=\\__lpcompute_fail:nn{unknown-key}{\\l_keys_key_str}}\n\n\\cs_new_protected:Npn \\__lpcompute_dispatch:nnnn #1#2#3#4\n  {\\group_begin:",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/opt } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/opt } { }",
              "previewLatex": "\\texttt{lpcompute/opt}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-access-19",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/access",
              "title": "Không gian khóa l3keys: lpcompute/access",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/access trong src/lpcompute-store.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/access}\n {id .tl_set:N=\\l__lpcompute_access_path_tl,\n  into .tl_set:N=\\l__lpcompute_access_into_tl,\n  fmt .choice:,\n  fmt/unknown .code:n=\\__lpcompute_fail:nn{invalid-syntax}{fmt=#1},\n  fmt/frac .code:n=\\tl_set:Nn\\l__lpcompute_access_fmt_tl{frac},\n  fmt/dec .code:n=\\tl_set:Nn\\l__lpcompute_access_fmt_tl{dec},\n  fmt/mixed .code:n=\\tl_set:Nn\\l__lpcompute_access_fmt_tl{mixed},\n  unknown .code:n=\\__lpcompute_fail:nn{unknown-key}{\\l_keys_key_str}}\n\\cs_new_protected:Npn \\__lpcompute_access_read:",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/access } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/access } { }",
              "previewLatex": "\\texttt{lpcompute/access}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/lpcompute-store.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-doc-22",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/doc",
              "title": "Không gian khóa l3keys: lpcompute/doc",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/doc trong drivers/lpcompute-pedagogy.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/doc}\n  {id .tl_set:N=\\l__lpcompute_doc_id_tl,\n   style .tl_set:N=\\l__lpcompute_doc_style_tl,\n   highlight .tl_set:N=\\l__lpcompute_doc_highlight_tl,\n   sep .tl_set:N=\\l__lpcompute_doc_sep_tl,\n   point .tl_set:N=\\l__lpcompute_doc_point_tl,\n   type .tl_set:N=\\l__lpcompute_doc_type_tl,\n   model .tl_set:N=\\l__lpcompute_doc_model_tl,\n   display .tl_set:N=\\l__lpcompute_doc_display_tl,\n   annotate .choice:,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/doc } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/doc } { }",
              "previewLatex": "\\texttt{lpcompute/doc}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/lpcompute-pedagogy.code.tex"
            },
            {
              "id": "linalg-compute-key-lpcompute-chemical-35",
              "groupId": "linalg-compute-internal-keys",
              "name": "lpcompute/chemical",
              "title": "Không gian khóa l3keys: lpcompute/chemical",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module lpcompute/chemical trong drivers/lpcompute-pedagogy.code.tex.",
              "definition": "\\keys_define:nn{lpcompute/chemical}\n  {reaction .tl_set:N=\\l__lpcompute_chem_reaction_tl,\n   into .tl_set:N=\\l__lpcompute_chem_id_tl,\n   style .tl_set:N=\\l__lpcompute_chem_style_tl,\n   unknown .code:n=\\__lpcompute_fail:nn{unknown-key}{\\l_keys_key_str}}\n\\NewDocumentCommand\\LPBalanceChemEq{O{}}\n  {\\group_begin:\n   \\__lpcompute_vi_font:\n   \\bool_set_false:N\\l__lpcompute_error_bool\n   \\tl_clear:N\\l__lpcompute_chem_reaction_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { lpcompute/chemical } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { lpcompute/chemical } { }",
              "previewLatex": "\\texttt{lpcompute/chemical}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/lpcompute-pedagogy.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
