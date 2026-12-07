import type { LatexLibrary } from '../../types/latex';

export const funcComputeLibrary: LatexLibrary = {
  "id": "func-compute",
  "name": "FuncCompute · Giải tích & Hàm số",
  "packageTag": "fastcalc.sty",
  "description": "Khảo sát hàm số, đạo hàm, tích phân, cực trị, bảng biến thiên (tkz-tab) và vẽ đồ thị hàm số (TikZ).",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 106 lệnh công khai của FuncCompute (fastcalc.sty).",
      "groups": [
        {
          "id": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcversion-0",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcVersion",
              "title": "CalcVersion (src/fastcalc-user.sty)",
              "summary": "Tra cứu phiên bản/ngày phát hành và kiểm tra tương thích tối thiểu",
              "definition": "\\NewExpandableDocumentCommand \\CalcVersion { } { 0.1.0 }\n\\NewExpandableDocumentCommand \\CalcVersionDate { } { 2026-11-17 }\n\\msg_new:nnn { fastcalc } { version-too-old }\n  { fastcalc~#1~or~newer~is~required~but~#2~is~loaded;~update~fastcalc.sty. }\n\\seq_new:N \\l__fastcalc_rv_req_seq\n\\seq_new:N \\l__fastcalc_rv_cur_seq\n\\tl_new:N  \\l__fastcalc_rv_tmp_tl\n\\cs_new:Npn \\__fastcalc_rv_item:Nn #1 #2\n  { \\int_compare:nNnTF { \\seq_count:N #1 } < {#2} { 0 } { \\seq_item:Nn #1 {#2} } }\n\\cs_new:Npn \\__fastcalc_rv_number:N #1",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_rv_item:Nn",
                  "targetId": "func-compute-int-fastcalc-rv-item-nn-85",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_rv_number:N",
                  "targetId": "func-compute-int-fastcalc-rv-number-n-86",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{fastcalc}: \\textbf{\\CalcVersion}",
              "previewLatex": "\\texttt{\\textbackslash CalcVersion}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcversiondate-1",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcVersionDate",
              "title": "CalcVersionDate (src/fastcalc-user.sty)",
              "summary": "Tra cứu phiên bản/ngày phát hành và kiểm tra tương thích tối thiểu",
              "definition": "\\NewExpandableDocumentCommand \\CalcVersionDate { } { 2026-11-17 }\n\\msg_new:nnn { fastcalc } { version-too-old }\n  { fastcalc~#1~or~newer~is~required~but~#2~is~loaded;~update~fastcalc.sty. }\n\\seq_new:N \\l__fastcalc_rv_req_seq\n\\seq_new:N \\l__fastcalc_rv_cur_seq\n\\tl_new:N  \\l__fastcalc_rv_tmp_tl\n\\cs_new:Npn \\__fastcalc_rv_item:Nn #1 #2\n  { \\int_compare:nNnTF { \\seq_count:N #1 } < {#2} { 0 } { \\seq_item:Nn #1 {#2} } }\n\\cs_new:Npn \\__fastcalc_rv_number:N #1\n  { \\int_eval:n { \\__fastcalc_rv_item:Nn #1 { 1 } * 1000000 + \\__fastcalc_rv_item:Nn #1 { 2 } * 1000 + \\__fastcalc_rv_item:Nn #1 { 3 } } }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcVersionDate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_rv_item:Nn",
                  "targetId": "func-compute-int-fastcalc-rv-item-nn-85",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_rv_number:N",
                  "targetId": "func-compute-int-fastcalc-rv-number-n-86",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{fastcalc}: \\textbf{\\CalcVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash CalcVersionDate}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcrequireversion-2",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcRequireVersion",
              "title": "CalcRequireVersion (src/fastcalc-user.sty)",
              "summary": "Tra cứu phiên bản/ngày phát hành và kiểm tra tương thích tối thiểu",
              "definition": "\\NewDocumentCommand \\CalcRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__fastcalc_rv_req_seq { . } {#1}\n    \\tl_set:Ne \\l__fastcalc_rv_tmp_tl { \\CalcVersion }\n    \\seq_set_split:NnV \\l__fastcalc_rv_cur_seq { . } \\l__fastcalc_rv_tmp_tl\n    \\int_compare:nNnT { \\__fastcalc_rv_number:N \\l__fastcalc_rv_req_seq } > { \\__fastcalc_rv_number:N \\l__fastcalc_rv_cur_seq }\n      { \\msg_error:nnee { fastcalc } { version-too-old } {#1} { \\CalcVersion } }\n  }\n\\NewDocumentCommand \\CalcSet { m }\n  { \\__fastcalc_user_call:Nn \\fastcalc_set:n {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_rv_number:N",
                  "targetId": "func-compute-int-fastcalc-rv-number-n-86",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcRequireVersion{0.1.0}\nKiểm tra phiên bản tối thiểu \\texttt{0.1.0}: đạt (hiện tại \\textbf{\\CalcVersion}).",
              "previewLatex": "\\texttt{\\textbackslash CalcRequireVersion}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcset-3",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcSet",
              "title": "CalcSet (src/fastcalc-user.sty)",
              "summary": "Chọn backend (l3fp/lua), on-error (error/warning/silent), locale",
              "definition": "\\NewDocumentCommand \\CalcSet { m }\n  { \\__fastcalc_user_call:Nn \\fastcalc_set:n {#1} }\n\\NewDocumentCommand \\CalcSetup { m }\n  { \\__fastcalc_user_call:Nn \\fastcalc_set:n {#1} }\n\\NewDocumentCommand \\CalcSetupPush { }\n  { \\fastcalc_setup_push: }\n\\NewDocumentCommand \\CalcSetupPop { }\n  { \\fastcalc_setup_pop: }\n\\NewDocumentCommand \\CalcClearWorkspace { }\n  { \\fastcalc_clear_workspace: }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcSet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_setup_push:",
                  "targetId": "func-compute-int-fastcalc-setup-push-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_setup_pop:",
                  "targetId": "func-compute-int-fastcalc-setup-pop-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_workspace:",
                  "targetId": "func-compute-int-fastcalc-clear-workspace-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcSet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcSet{backend=l3fp}\n\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{sum}[func=f]\n\\(f'(x) = \\CalcVal{sum.derivative_tex}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcSet}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcsetup-4",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcSetup",
              "title": "CalcSetup (src/fastcalc-user.sty)",
              "summary": "Chọn backend (l3fp/lua), on-error (error/warning/silent), locale",
              "definition": "\\NewDocumentCommand \\CalcSetup { m }\n  { \\__fastcalc_user_call:Nn \\fastcalc_set:n {#1} }\n\\NewDocumentCommand \\CalcSetupPush { }\n  { \\fastcalc_setup_push: }\n\\NewDocumentCommand \\CalcSetupPop { }\n  { \\fastcalc_setup_pop: }\n\\NewDocumentCommand \\CalcClearWorkspace { }\n  { \\fastcalc_clear_workspace: }\n\\NewDocumentCommand \\CalcScopeBegin { }\n  { \\fastcalc_scope_begin: }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcSetup."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_setup_push:",
                  "targetId": "func-compute-int-fastcalc-setup-push-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_setup_pop:",
                  "targetId": "func-compute-int-fastcalc-setup-pop-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_workspace:",
                  "targetId": "func-compute-int-fastcalc-clear-workspace-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_begin:",
                  "targetId": "func-compute-int-fastcalc-scope-begin-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcSetup{backend=l3fp}\n\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\n\\(\\max_{[-2,2]} f = \\CalcVal{opt.max_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcSetup}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcsetuppush-5",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcSetupPush",
              "title": "CalcSetupPush (src/fastcalc-user.sty)",
              "summary": "Lưu/khôi phục ngăn xếp cấu hình (backend, on-error, locale)",
              "definition": "\\NewDocumentCommand \\CalcSetupPush { }\n  { \\fastcalc_setup_push: }\n\\NewDocumentCommand \\CalcSetupPop { }\n  { \\fastcalc_setup_pop: }\n\\NewDocumentCommand \\CalcClearWorkspace { }\n  { \\fastcalc_clear_workspace: }\n\\NewDocumentCommand \\CalcScopeBegin { }\n  { \\fastcalc_scope_begin: }\n\\NewDocumentCommand \\CalcScopeEnd { }\n  { \\fastcalc_scope_end: }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcSetupPush."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_setup_push:",
                  "targetId": "func-compute-int-fastcalc-setup-push-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_setup_pop:",
                  "targetId": "func-compute-int-fastcalc-setup-pop-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_workspace:",
                  "targetId": "func-compute-int-fastcalc-clear-workspace-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_begin:",
                  "targetId": "func-compute-int-fastcalc-scope-begin-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_end:",
                  "targetId": "func-compute-int-fastcalc-scope-end-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcSetupPush",
                "parameters": []
              },
              "exampleCode": "\\CalcSetupPush\n\\CalcSetup{on-error=warning, locale=en}\n\\CalcSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{CalcSetup}.",
              "previewLatex": "\\texttt{\\textbackslash CalcSetupPush}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcsetuppop-6",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcSetupPop",
              "title": "CalcSetupPop (src/fastcalc-user.sty)",
              "summary": "Lưu/khôi phục ngăn xếp cấu hình (backend, on-error, locale)",
              "definition": "\\NewDocumentCommand \\CalcSetupPop { }\n  { \\fastcalc_setup_pop: }\n\\NewDocumentCommand \\CalcClearWorkspace { }\n  { \\fastcalc_clear_workspace: }\n\\NewDocumentCommand \\CalcScopeBegin { }\n  { \\fastcalc_scope_begin: }\n\\NewDocumentCommand \\CalcScopeEnd { }\n  { \\fastcalc_scope_end: }\n\\NewDocumentEnvironment { CalcScope } { O{} }\n  {",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcSetupPop."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_setup_pop:",
                  "targetId": "func-compute-int-fastcalc-setup-pop-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_workspace:",
                  "targetId": "func-compute-int-fastcalc-clear-workspace-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_begin:",
                  "targetId": "func-compute-int-fastcalc-scope-begin-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_end:",
                  "targetId": "func-compute-int-fastcalc-scope-end-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcSetupPop",
                "parameters": []
              },
              "exampleCode": "\\CalcSetupPush\n\\CalcSetup{locale=en}\n\\CalcSetupPop\nNgăn xếp cấu hình đã được khôi phục về mặc định.",
              "previewLatex": "\\texttt{\\textbackslash CalcSetupPop}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcclearworkspace-7",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcClearWorkspace",
              "title": "CalcClearWorkspace (src/fastcalc-user.sty)",
              "summary": "Xóa toàn bộ workspace hoặc danh sách đối tượng chỉ định",
              "definition": "\\NewDocumentCommand \\CalcClearWorkspace { }\n  { \\fastcalc_clear_workspace: }\n\\NewDocumentCommand \\CalcScopeBegin { }\n  { \\fastcalc_scope_begin: }\n\\NewDocumentCommand \\CalcScopeEnd { }\n  { \\fastcalc_scope_end: }\n\\NewDocumentEnvironment { CalcScope } { O{} }\n  {\n    \\group_begin:\n    \\CalcScopeBegin",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcClearWorkspace."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_clear_workspace:",
                  "targetId": "func-compute-int-fastcalc-clear-workspace-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_begin:",
                  "targetId": "func-compute-int-fastcalc-scope-begin-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_end:",
                  "targetId": "func-compute-int-fastcalc-scope-end-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcClearWorkspace\nĐã dọn sạch toàn bộ workspace hàm số.",
              "previewLatex": "\\texttt{\\textbackslash CalcClearWorkspace}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcscopebegin-8",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcScopeBegin",
              "title": "CalcScopeBegin (src/fastcalc-user.sty)",
              "summary": "Cô lập phạm vi khai báo đối tượng hàm số",
              "definition": "\\NewDocumentCommand \\CalcScopeBegin { }\n  { \\fastcalc_scope_begin: }\n\\NewDocumentCommand \\CalcScopeEnd { }\n  { \\fastcalc_scope_end: }\n\\NewDocumentEnvironment { CalcScope } { O{} }\n  {\n    \\group_begin:\n    \\CalcScopeBegin\n    \\tl_if_blank:nF {#1} { \\CalcSetup{#1} }\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcScopeBegin."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_scope_begin:",
                  "targetId": "func-compute-int-fastcalc-scope-begin-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_scope_end:",
                  "targetId": "func-compute-int-fastcalc-scope-end-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\CalcScopeBegin\n\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{s}[func=f]\nTrong phạm vi: \\(f'(x)=\\CalcVal{s.derivative_tex}\\)\n\\CalcScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash CalcScopeBegin}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcscopeend-9",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcScopeEnd",
              "title": "CalcScopeEnd (src/fastcalc-user.sty)",
              "summary": "Cô lập phạm vi khai báo đối tượng hàm số",
              "definition": "\\NewDocumentCommand \\CalcScopeEnd { }\n  { \\fastcalc_scope_end: }\n\\NewDocumentEnvironment { CalcScope } { O{} }\n  {\n    \\group_begin:\n    \\CalcScopeBegin\n    \\tl_if_blank:nF {#1} { \\CalcSetup{#1} }\n  }\n  {\n    \\CalcScopeEnd",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcScopeEnd."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_scope_end:",
                  "targetId": "func-compute-int-fastcalc-scope-end-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\CalcScopeBegin\n\\CalcNewFunction{g_tmp}[expr={x^2}]\n\\CalcScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash CalcScopeEnd}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcdeletefunction-11",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcDeleteFunction",
              "title": "CalcDeleteFunction (src/fastcalc-user.sty)",
              "summary": "Xóa 1 hàm số (khuyến nghị dùng \\CalcClear{ })",
              "definition": "\\NewDocumentCommand \\CalcDeleteFunction { m }\n  { \\exp_args:Ne \\fastcalc_function_delete:n {#1} }\n\\cs_new_protected:Npn \\__fastcalc_user_new_mono:Nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\__fastcalc_user_call:Nn #1 {#2} }\n      { \\__fastcalc_user_call:Nn #1 { name={#2}, #3 } }\n  }\n\\NewDocumentCommand \\CalcNewTransform { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_transform_new:n {#1} {#2} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDeleteFunction."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_function_delete:n",
                  "targetId": "func-compute-int-fastcalc-function-delete-n-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_transform_new:n",
                  "targetId": "func-compute-int-fastcalc-transform-new-n-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDeleteFunction{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcDeleteFunction{f}\nĐã xóa hàm \\texttt{f} khỏi bộ nhớ.",
              "previewLatex": "\\texttt{\\textbackslash CalcDeleteFunction}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcquiet-18",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcQuiet",
              "title": "CalcQuiet (src/fastcalc-user.sty)",
              "summary": "Chuyển lỗi fastcalc thành cảnh báo nhẹ hoặc khôi phục báo lỗi",
              "definition": "\\NewDocumentCommand \\CalcQuiet { }\n  { \\fastcalc_set:n { on-error = warning } }\n\\NewDocumentCommand \\CalcLoud { }\n  { \\fastcalc_set:n { on-error = error } }\n\n% ===========================================================================\n% 2. Analysis queries:  \\CalcGet<Name>{<payload-id>}[<keys>]  (20)\n% ===========================================================================\n\\cs_new_protected:Npn \\__fastcalc_user_get:Nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcQuiet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcQuiet",
                "parameters": []
              },
              "exampleCode": "\\CalcQuiet\n\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{s}[func=f]\nChế độ \\texttt{Quiet}: \\(f'(x) = \\CalcVal{s.derivative_tex}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcQuiet}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcloud-19",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcLoud",
              "title": "CalcLoud (src/fastcalc-user.sty)",
              "summary": "Chuyển lỗi fastcalc thành cảnh báo nhẹ hoặc khôi phục báo lỗi",
              "definition": "\\NewDocumentCommand \\CalcLoud { }\n  { \\fastcalc_set:n { on-error = error } }\n\n% ===========================================================================\n% 2. Analysis queries:  \\CalcGet<Name>{<payload-id>}[<keys>]  (20)\n% ===========================================================================\n\\cs_new_protected:Npn \\__fastcalc_user_get:Nnn #1#2#3\n  {\n    \\__fastcalc_user_id:n {#3}\n    \\bool_if:NTF \\l__fastcalc_user_idok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcLoud."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_id:n",
                  "targetId": "func-compute-int-fastcalc-user-id-n-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcLoud",
                "parameters": []
              },
              "exampleCode": "\\CalcLoud\n\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{s}[func=f]\nChế độ \\texttt{Loud}: \\(f'(x) = \\CalcVal{s.derivative_tex}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcLoud}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcsetlocale-54",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcSetLocale",
              "title": "CalcSetLocale (src/fastcalc-user.sty)",
              "summary": "Chuẩn hóa dấu thập phân ,/. theo ngôn ngữ",
              "definition": "\\NewDocumentCommand \\CalcSetLocale { m }\n  { \\fastcalc_set_locale:n {#1} }\n\\NewDocumentCommand \\CalcGetLimit { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_limit:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetNormal { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_normal:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurveIntersections { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_intersections:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewParametric { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_parametric_new_kv:n {#1} {#2} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcSetLocale."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_set_locale:n",
                  "targetId": "func-compute-int-fastcalc-set-locale-n-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_limit:nN",
                  "targetId": "func-compute-int-fastcalc-get-limit-nn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_normal:nN",
                  "targetId": "func-compute-int-fastcalc-get-normal-nn-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_intersections:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-intersections-nn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_parametric_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-parametric-new-kv-n-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcSetLocale{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcSetLocale{vi}\nSố pi theo locale \\texttt{vi}: \\(\\CalcFormatNumber{3.14159}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcSetLocale}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcclear-60",
              "groupId": "func-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\CalcClear",
              "title": "CalcClear (src/fastcalc-user.sty)",
              "summary": "Xóa toàn bộ workspace hoặc danh sách đối tượng chỉ định",
              "definition": "\\NewDocumentCommand \\CalcClear { m }\n  { \\fastcalc_clear_objects:n {#1} }\n\\NewDocumentCommand \\CalcGetConcavity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_concavity:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSymmetry { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_symmetry:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSurfaceArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_surface_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODERungeKutta { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode_rkiv:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcClear."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_clear_objects:n",
                  "targetId": "func-compute-int-fastcalc-clear-objects-n-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_concavity:nN",
                  "targetId": "func-compute-int-fastcalc-get-concavity-nn-49",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_symmetry:nN",
                  "targetId": "func-compute-int-fastcalc-get-symmetry-nn-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_surface_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-surface-area-nn-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode_rkiv:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-rkiv-nn-52",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcClear{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcClear{f}\nĐã giải phóng hàm \\texttt{f} khỏi bộ nhớ.",
              "previewLatex": "\\texttt{\\textbackslash CalcClear}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
          "name": "2. Khai báo Hàm số & Đường cong",
          "description": "Nhóm lệnh 2. Khai báo Hàm số & Đường cong thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcsetparams-10",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcSetParams",
              "title": "CalcSetParams (src/fastcalc-user.sty)",
              "summary": "Gán hoặc cập nhật giá trị tham số (như m=2) cho hàm",
              "definition": "\\NewDocumentCommand \\CalcSetParams { m m }\n  { \\exp_args:Nee \\fastcalc_function_set_params:nn {#1} {#2} }\n\\NewDocumentCommand \\CalcDeleteFunction { m }\n  { \\exp_args:Ne \\fastcalc_function_delete:n {#1} }\n\\cs_new_protected:Npn \\__fastcalc_user_new_mono:Nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\__fastcalc_user_call:Nn #1 {#2} }\n      { \\__fastcalc_user_call:Nn #1 { name={#2}, #3 } }\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcSetParams."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_function_set_params:nn",
                  "targetId": "func-compute-int-fastcalc-function-set-params-nn-71",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_function_delete:n",
                  "targetId": "func-compute-int-fastcalc-function-delete-n-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcSetParams{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\CalcNewFunction{fp}[expr={a*x^2 - 2*x}, params={a}]\n\\CalcSetParams{fp}{a=3}\n\\CalcGetSummary{s}[func=fp]\n\\(f_3'(x) = \\CalcVal{s.derivative_tex}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcSetParams}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewtransform-12",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewTransform",
              "title": "CalcNewTransform (src/fastcalc-user.sty)",
              "summary": "Tạo hàm trị tuyệt đối \\lvert f(x)\\rvert hoặc f(\\lvert x\\rvert) từ hàm gốc",
              "definition": "\\NewDocumentCommand \\CalcNewTransform { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_transform_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewComposite { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_composite_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewSpline { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_spline_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewPolyline { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polyline_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewAccumulation { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_accumulation_new:n {#1} {#2} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewTransform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_transform_new:n",
                  "targetId": "func-compute-int-fastcalc-transform-new-n-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_composite_new:n",
                  "targetId": "func-compute-int-fastcalc-composite-new-n-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_spline_new:n",
                  "targetId": "func-compute-int-fastcalc-spline-new-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polyline_new:n",
                  "targetId": "func-compute-int-fastcalc-polyline-new-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_accumulation_new:n",
                  "targetId": "func-compute-int-fastcalc-accumulation-new-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewTransform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcNewTransform{g}[of=f, op=abs_y]\n\\CalcDraw{funcs={f,g}, range={-2,2}, width=7cm, height=4.2cm, theme=sgk-vietnam}",
              "previewLatex": "\\texttt{\\textbackslash CalcNewTransform}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewcomposite-13",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewComposite",
              "title": "CalcNewComposite (src/fastcalc-user.sty)",
              "summary": "Tạo hàm hợp f(u(x)) từ hai hàm đã khai báo",
              "definition": "\\NewDocumentCommand \\CalcNewComposite { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_composite_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewSpline { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_spline_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewPolyline { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polyline_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewAccumulation { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_accumulation_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewConic { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_conic_new:n {#1} {#2} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewComposite."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_composite_new:n",
                  "targetId": "func-compute-int-fastcalc-composite-new-n-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_spline_new:n",
                  "targetId": "func-compute-int-fastcalc-spline-new-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polyline_new:n",
                  "targetId": "func-compute-int-fastcalc-polyline-new-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_accumulation_new:n",
                  "targetId": "func-compute-int-fastcalc-accumulation-new-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_conic_new:n",
                  "targetId": "func-compute-int-fastcalc-conic-new-n-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewComposite{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={x+1}]\n\\CalcNewFunction{v}[expr={x^2}]\n\\CalcNewComposite{h}[outer=v, inner=u]\n\\CalcGetValueTable{vt}[func=h, x_list={-1,0,1,2}]\nGiá trị hợp hàm: \\CalcMapRecords{vt}{rows}{\\((\\CalcField{x_display}, \\CalcField{y_display})\\)\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcNewComposite}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewspline-14",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewSpline",
              "title": "CalcNewSpline (src/fastcalc-user.sty)",
              "summary": "Tạo hàm trơn nội suy Hermite bậc 3 từ điểm và hệ số góc",
              "definition": "\\NewDocumentCommand \\CalcNewSpline { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_spline_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewPolyline { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polyline_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewAccumulation { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_accumulation_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewConic { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_conic_new:n {#1} {#2} }\n\n% message level helpers",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewSpline."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_spline_new:n",
                  "targetId": "func-compute-int-fastcalc-spline-new-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polyline_new:n",
                  "targetId": "func-compute-int-fastcalc-polyline-new-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_accumulation_new:n",
                  "targetId": "func-compute-int-fastcalc-accumulation-new-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_conic_new:n",
                  "targetId": "func-compute-int-fastcalc-conic-new-n-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewSpline{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewSpline{sp}[knots={{0,0,0},{1,2,0},{2,0,1}}]\nĐã khởi tạo hàm nội suy Hermite \\texttt{sp} qua các nút \\((0,0), (1,2), (2,0)\\).",
              "previewLatex": "\\texttt{\\textbackslash CalcNewSpline}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewpolyline-15",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewPolyline",
              "title": "CalcNewPolyline (src/fastcalc-user.sty)",
              "summary": "Tạo hàm gấp khúc từng đoạn thẳng từ danh sách đỉnh",
              "definition": "\\NewDocumentCommand \\CalcNewPolyline { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polyline_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewAccumulation { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_accumulation_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewConic { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_conic_new:n {#1} {#2} }\n\n% message level helpers\n\\NewDocumentCommand \\CalcQuiet { }\n  { \\fastcalc_set:n { on-error = warning } }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewPolyline."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polyline_new:n",
                  "targetId": "func-compute-int-fastcalc-polyline-new-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_accumulation_new:n",
                  "targetId": "func-compute-int-fastcalc-accumulation-new-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_conic_new:n",
                  "targetId": "func-compute-int-fastcalc-conic-new-n-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewPolyline{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewPolyline{pl}[vertices={{0,0},{1,2},{2,0.5},{3,2.5}}]\nĐã khởi tạo đường gấp khúc \\texttt{pl} gồm 4 đỉnh.",
              "previewLatex": "\\texttt{\\textbackslash CalcNewPolyline}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewaccumulation-16",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewAccumulation",
              "title": "CalcNewAccumulation (src/fastcalc-user.sty)",
              "summary": "Tạo hàm tích phân tích lũy $f(x) = y_0 + \\int_{x_0}^x g(t)\\,dt$",
              "definition": "\\NewDocumentCommand \\CalcNewAccumulation { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_accumulation_new:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewConic { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_conic_new:n {#1} {#2} }\n\n% message level helpers\n\\NewDocumentCommand \\CalcQuiet { }\n  { \\fastcalc_set:n { on-error = warning } }\n\\NewDocumentCommand \\CalcLoud { }\n  { \\fastcalc_set:n { on-error = error } }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewAccumulation."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_accumulation_new:n",
                  "targetId": "func-compute-int-fastcalc-accumulation-new-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_conic_new:n",
                  "targetId": "func-compute-int-fastcalc-conic-new-n-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewAccumulation{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{g}[expr={2*x}]\n\\CalcNewAccumulation{F}[of=g, x0=0, y0=0]\nĐã khởi tạo hàm tích lũy \\(F(x) = \\int_0^x 2t\\,\\mathrm{d}t\\).",
              "previewLatex": "\\texttt{\\textbackslash CalcNewAccumulation}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewconic-17",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewConic",
              "title": "CalcNewConic (src/fastcalc-user.sty)",
              "summary": "Khai báo đường Conic (Elip, Hypebol, Parabol)",
              "definition": "\\NewDocumentCommand \\CalcNewConic { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_conic_new:n {#1} {#2} }\n\n% message level helpers\n\\NewDocumentCommand \\CalcQuiet { }\n  { \\fastcalc_set:n { on-error = warning } }\n\\NewDocumentCommand \\CalcLoud { }\n  { \\fastcalc_set:n { on-error = error } }\n\n% ===========================================================================",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewConic."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_conic_new:n",
                  "targetId": "func-compute-int-fastcalc-conic-new-n-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set:n",
                  "targetId": "func-compute-int-fastcalc-set-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewConic{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewConic{el}[type=ellipse, a=5, b=3, center={0,0}, axis=x]\n\\CalcGetConic{cinfo}[func=el]\nTâm sai elip: \\(e = \\CalcVal{cinfo.e_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcNewConic}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewpiecewise-50",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewPiecewise",
              "title": "CalcNewPiecewise (src/fastcalc-user.sty)",
              "summary": "Khai báo & thêm nhánh hàm nhiều công thức theo từng miền",
              "definition": "\\NewDocumentCommand \\CalcNewPiecewise { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_piecewise_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcAddBranch { m }\n  { \\__fastcalc_user_call:Nn \\fastcalc_piecewise_add_branch_kv:n {#1} }\n\\NewDocumentCommand \\CalcGetContinuity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_continuity:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetDifferentiability { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_differentiability:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcSetLocale { m }\n  { \\fastcalc_set_locale:n {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewPiecewise."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_piecewise_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-piecewise-new-kv-n-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_piecewise_add_branch_kv:n",
                  "targetId": "func-compute-int-fastcalc-piecewise-add-branch-kv-n-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_continuity:nN",
                  "targetId": "func-compute-int-fastcalc-get-continuity-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_differentiability:nN",
                  "targetId": "func-compute-int-fastcalc-get-differentiability-nn-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set_locale:n",
                  "targetId": "func-compute-int-fastcalc-set-locale-n-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewPiecewise{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewPiecewise{pw}[branches={{cond={x < 0}, expr={x^2 + 1}}, {cond={0 <= x <= 2}, expr={2*x - 1}}, {cond={x > 2}, expr={4/x + 1}}}]\n\\CalcGetContinuity{pwc}[func=pw]\n\\CalcMapRecords{pwc}{junctions}{Tại \\(x=\\CalcField{x_val}\\): \\texttt{\\CalcField{kind}} }",
              "previewLatex": "\\texttt{\\textbackslash CalcNewPiecewise}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcaddbranch-51",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcAddBranch",
              "title": "CalcAddBranch (src/fastcalc-user.sty)",
              "summary": "Khai báo & thêm nhánh hàm nhiều công thức theo từng miền",
              "definition": "\\NewDocumentCommand \\CalcAddBranch { m }\n  { \\__fastcalc_user_call:Nn \\fastcalc_piecewise_add_branch_kv:n {#1} }\n\\NewDocumentCommand \\CalcGetContinuity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_continuity:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetDifferentiability { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_differentiability:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcSetLocale { m }\n  { \\fastcalc_set_locale:n {#1} }\n\\NewDocumentCommand \\CalcGetLimit { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_limit:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcAddBranch."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_piecewise_add_branch_kv:n",
                  "targetId": "func-compute-int-fastcalc-piecewise-add-branch-kv-n-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_continuity:nN",
                  "targetId": "func-compute-int-fastcalc-get-continuity-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_differentiability:nN",
                  "targetId": "func-compute-int-fastcalc-get-differentiability-nn-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set_locale:n",
                  "targetId": "func-compute-int-fastcalc-set-locale-n-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_limit:nN",
                  "targetId": "func-compute-int-fastcalc-get-limit-nn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcAddBranch{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewPiecewise{pw}[branches={{cond={x<0}, expr={-x}}}]\n\\CalcAddBranch{name=pw, cond={x>=0}, expr={x+1}}\nĐã bổ sung nhánh \\(x+1\\) khi \\(x\\ge 0\\) vào hàm từng khúc \\texttt{pw}.",
              "previewLatex": "\\texttt{\\textbackslash CalcAddBranch}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewparametric-58",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewParametric",
              "title": "CalcNewParametric (src/fastcalc-user.sty)",
              "summary": "Khai báo đường cong tham số $(x(t),y(t))$ và cực $r(\\theta)$",
              "definition": "\\NewDocumentCommand \\CalcNewParametric { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_parametric_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewPolar { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polar_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcClear { m }\n  { \\fastcalc_clear_objects:n {#1} }\n\\NewDocumentCommand \\CalcGetConcavity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_concavity:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSymmetry { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_symmetry:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewParametric."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_parametric_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-parametric-new-kv-n-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polar_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-polar-new-kv-n-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_objects:n",
                  "targetId": "func-compute-int-fastcalc-clear-objects-n-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_concavity:nN",
                  "targetId": "func-compute-int-fastcalc-get-concavity-nn-49",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_symmetry:nN",
                  "targetId": "func-compute-int-fastcalc-get-symmetry-nn-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewParametric{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewParametric{cyc}[x={t - sin(t)}, y={1 - cos(t)}, t_range={0, 6.28318}]\nĐã khởi tạo đường cong tham số \\texttt{cyc}: \\(x(t)=t-\\sin t,\\; y(t)=1-\\cos t\\).",
              "previewLatex": "\\texttt{\\textbackslash CalcNewParametric}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewpolar-59",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewPolar",
              "title": "CalcNewPolar (src/fastcalc-user.sty)",
              "summary": "Khai báo đường cong tham số $(x(t),y(t))$ và cực $r(\\theta)$",
              "definition": "\\NewDocumentCommand \\CalcNewPolar { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polar_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcClear { m }\n  { \\fastcalc_clear_objects:n {#1} }\n\\NewDocumentCommand \\CalcGetConcavity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_concavity:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSymmetry { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_symmetry:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSurfaceArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_surface_area:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewPolar."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polar_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-polar-new-kv-n-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_objects:n",
                  "targetId": "func-compute-int-fastcalc-clear-objects-n-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_concavity:nN",
                  "targetId": "func-compute-int-fastcalc-get-concavity-nn-49",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_symmetry:nN",
                  "targetId": "func-compute-int-fastcalc-get-symmetry-nn-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_surface_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-surface-area-nn-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewPolar{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewPolar{rose}[r={cos(3*t)}, theta_range={0, 3.14159}]\nĐã khởi tạo đường cực \\texttt{rose}: \\(r(\\theta)=\\cos(3\\theta)\\).",
              "previewLatex": "\\texttt{\\textbackslash CalcNewPolar}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewimplicit-65",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewImplicit",
              "title": "CalcNewImplicit (src/fastcalc-user.sty)",
              "summary": "Khai báo đường cong ẩn $F(x,y)=0$ (Marching Squares)",
              "definition": "\\NewDocumentCommand \\CalcNewImplicit { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_implicit_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcGetCentroid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_centroid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetInverse { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_inverse:nN {#2} {#1} }\n\n\\int_new:N \\l__fastcalc_usr_digits_int\n\\tl_new:N  \\l__fastcalc_usr_loc_tl\n\\keys_define:nn { fastcalc / fmt }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewImplicit."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_implicit_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-implicit-new-kv-n-54",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_centroid:nN",
                  "targetId": "func-compute-int-fastcalc-get-centroid-nn-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_inverse:nN",
                  "targetId": "func-compute-int-fastcalc-get-inverse-nn-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewImplicit{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewImplicit{circ}[eq={x^2 + y^2 - 4}]\nĐã khởi tạo đường ẩn \\texttt{circ}: \\(x^2 + y^2 - 4 = 0\\).",
              "previewLatex": "\\texttt{\\textbackslash CalcNewImplicit}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcnewfunction-75",
              "groupId": "func-compute-grp-2-khai-bao-ham-so-duong-cong",
              "name": "\\CalcNewFunction",
              "title": "CalcNewFunction (src/fastcalc-user.sty)",
              "summary": "Khai báo hàm số đại số/siêu việt vào bộ nhớ",
              "definition": "\\NewDocumentCommand \\CalcNewFunction { m O{} }\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\__fastcalc_user_call:Nn \\fastcalc_function_new:n {#1} }\n      { \\__fastcalc_user_call:Nn \\fastcalc_function_new:n { name={#1}, #2 } }\n  }\n\n\\endinput",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcNewFunction."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_function_new:n",
                  "targetId": "func-compute-int-fastcalc-function-new-n-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcNewFunction{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{s}[func=f]\nĐạo hàm: \\(f'(x) = \\CalcVal{s.derivative_tex}\\), TXĐ: \\(\\CalcVal{s.domain_tex}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcNewFunction}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-3-khao-sat-ham-so-co-ban",
          "name": "3. Khảo sát Hàm số Cơ bản",
          "description": "Nhóm lệnh 3. Khảo sát Hàm số Cơ bản thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcgetvariationtable-20",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetVariationTable",
              "title": "CalcGetVariationTable (src/fastcalc-user.sty)",
              "summary": "Tính dữ liệu bảng biến thiên 3 hàng (kèm độ lồi/lõm nếu bật)",
              "definition": "\\NewDocumentCommand \\CalcGetVariationTable { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_variation_table:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetDomain { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_domain:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetAsymptotes { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_asymptotes:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSpecialPoints { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_special_points:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetValueTable { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_value_table:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetVariationTable."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_variation_table:nN",
                  "targetId": "func-compute-int-fastcalc-get-variation-table-nn-3",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_domain:nN",
                  "targetId": "func-compute-int-fastcalc-get-domain-nn-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_asymptotes:nN",
                  "targetId": "func-compute-int-fastcalc-get-asymptotes-nn-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_special_points:nN",
                  "targetId": "func-compute-int-fastcalc-get-special-points-nn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_value_table:nN",
                  "targetId": "func-compute-int-fastcalc-get-value-table-nn-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetVariationTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetVariationTable{vt}[func=f]\n\\CalcTkzTab{vt}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetVariationTable}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetdomain-21",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetDomain",
              "title": "CalcGetDomain (src/fastcalc-user.sty)",
              "summary": "Tìm tập xác định và các điểm loại trừ/gián đoạn",
              "definition": "\\NewDocumentCommand \\CalcGetDomain { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_domain:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetAsymptotes { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_asymptotes:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSpecialPoints { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_special_points:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetValueTable { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_value_table:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurvePath { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_path:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetDomain."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_domain:nN",
                  "targetId": "func-compute-int-fastcalc-get-domain-nn-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_asymptotes:nN",
                  "targetId": "func-compute-int-fastcalc-get-asymptotes-nn-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_special_points:nN",
                  "targetId": "func-compute-int-fastcalc-get-special-points-nn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_value_table:nN",
                  "targetId": "func-compute-int-fastcalc-get-value-table-nn-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_path:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-path-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetDomain{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{r}[expr={(2*x+1)/(x-1)}]\n\\CalcGetDomain{dom}[func=r]\nKhoảng xác định: \\CalcMapRecords{dom}{intervals}{\\((\\CalcField{min_val};\\,\\CalcField{max_val})\\)\\;\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetDomain}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetasymptotes-22",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetAsymptotes",
              "title": "CalcGetAsymptotes (src/fastcalc-user.sty)",
              "summary": "Tìm tiệm cận đứng, ngang, xiên và tâm đối xứng",
              "definition": "\\NewDocumentCommand \\CalcGetAsymptotes { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_asymptotes:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSpecialPoints { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_special_points:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetValueTable { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_value_table:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurvePath { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_path:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParametricAnalysis { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_parametric_analysis:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetAsymptotes."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_asymptotes:nN",
                  "targetId": "func-compute-int-fastcalc-get-asymptotes-nn-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_special_points:nN",
                  "targetId": "func-compute-int-fastcalc-get-special-points-nn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_value_table:nN",
                  "targetId": "func-compute-int-fastcalc-get-value-table-nn-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_path:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-path-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_parametric_analysis:nN",
                  "targetId": "func-compute-int-fastcalc-get-parametric-analysis-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetAsymptotes{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{r}[expr={(2*x+1)/(x-1)}]\n\\CalcGetAsymptotes{asym}[func=r]\nTCĐ: \\CalcMapRecords{asym}{vertical}{\\(x=\\CalcField{x_display}\\)\\;}; TCN: \\CalcMapRecords{asym}{horizontal}{\\(y=\\CalcField{y_display}\\)\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetAsymptotes}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetspecialpoints-23",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetSpecialPoints",
              "title": "CalcGetSpecialPoints (src/fastcalc-user.sty)",
              "summary": "Tìm nghiệm $f(x)=0$, cực trị, điểm uốn và giao trục $Oy$",
              "definition": "\\NewDocumentCommand \\CalcGetSpecialPoints { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_special_points:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetValueTable { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_value_table:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurvePath { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_path:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParametricAnalysis { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_parametric_analysis:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTangents { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_tangents:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetSpecialPoints."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_special_points:nN",
                  "targetId": "func-compute-int-fastcalc-get-special-points-nn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_value_table:nN",
                  "targetId": "func-compute-int-fastcalc-get-value-table-nn-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_path:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-path-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_parametric_analysis:nN",
                  "targetId": "func-compute-int-fastcalc-get-parametric-analysis-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_tangents:nN",
                  "targetId": "func-compute-int-fastcalc-get-tangents-nn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetSpecialPoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSpecialPoints{sp}[func=f]\nCực trị: \\CalcMapRecords{sp}{extrema}{\\texttt{\\CalcField{kind}} \\((\\CalcField{x_display};\\,\\CalcField{y_display})\\)\\;\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetSpecialPoints}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetvaluetable-24",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetValueTable",
              "title": "CalcGetValueTable (src/fastcalc-user.sty)",
              "summary": "Lập bảng giá trị $(x, f(x))$ theo danh sách hoặc bước nhảy",
              "definition": "\\NewDocumentCommand \\CalcGetValueTable { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_value_table:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurvePath { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_path:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParametricAnalysis { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_parametric_analysis:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTangents { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_tangents:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetLineRelation { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_line_relation:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetValueTable."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_value_table:nN",
                  "targetId": "func-compute-int-fastcalc-get-value-table-nn-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_path:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-path-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_parametric_analysis:nN",
                  "targetId": "func-compute-int-fastcalc-get-parametric-analysis-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_tangents:nN",
                  "targetId": "func-compute-int-fastcalc-get-tangents-nn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_line_relation:nN",
                  "targetId": "func-compute-int-fastcalc-get-line-relation-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetValueTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetValueTable{valtab}[func=f, x_list={-2,-1,0,1,2}]\nBảng giá trị: \\CalcMapRecords{valtab}{rows}{\\((\\CalcField{x_display};\\,\\CalcField{y_display})\\)\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetValueTable}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetcurvepath-25",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetCurvePath",
              "title": "CalcGetCurvePath (src/fastcalc-user.sty)",
              "summary": "Sinh các nhánh tọa độ trơn để vẽ đồ thị (tự ngắt tại tiệm cận)",
              "definition": "\\NewDocumentCommand \\CalcGetCurvePath { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_path:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParametricAnalysis { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_parametric_analysis:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTangents { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_tangents:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetLineRelation { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_line_relation:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSummary { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_summary:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetCurvePath."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_path:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-path-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_parametric_analysis:nN",
                  "targetId": "func-compute-int-fastcalc-get-parametric-analysis-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_tangents:nN",
                  "targetId": "func-compute-int-fastcalc-get-tangents-nn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_line_relation:nN",
                  "targetId": "func-compute-int-fastcalc-get-line-relation-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_summary:nN",
                  "targetId": "func-compute-int-fastcalc-get-summary-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetCurvePath{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2.5,2.5}, samples=50]\n\\CalcDraw{curves=cp, theme=sgk-vietnam, width=7cm, height=4.2cm}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetCurvePath}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetsummary-29",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetSummary",
              "title": "CalcGetSummary (src/fastcalc-user.sty)",
              "summary": "Tóm tắt loại hàm, tính chẵn/lẻ và biểu thức đạo hàm $f'(x)$",
              "definition": "\\NewDocumentCommand \\CalcGetSummary { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_summary:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetOptimum { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_optimum:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSolid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_solid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArcLength { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_arc_length:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetSummary."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_summary:nN",
                  "targetId": "func-compute-int-fastcalc-get-summary-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_optimum:nN",
                  "targetId": "func-compute-int-fastcalc-get-optimum-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-area-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_solid:nN",
                  "targetId": "func-compute-int-fastcalc-get-solid-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_arc_length:nN",
                  "targetId": "func-compute-int-fastcalc-get-arc-length-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetSummary{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{sum}[func=f]\nTXĐ: \\(\\CalcVal{sum.domain_tex}\\), Đạo hàm: \\(f'(x)=\\CalcVal{sum.derivative_tex}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetSummary}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetcontinuity-52",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetContinuity",
              "title": "CalcGetContinuity (src/fastcalc-user.sty)",
              "summary": "Kiểm tra liên tục (jump/removable) & đạo hàm 1 phía tại điểm nối",
              "definition": "\\NewDocumentCommand \\CalcGetContinuity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_continuity:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetDifferentiability { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_differentiability:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcSetLocale { m }\n  { \\fastcalc_set_locale:n {#1} }\n\\NewDocumentCommand \\CalcGetLimit { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_limit:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetNormal { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_normal:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetContinuity."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_continuity:nN",
                  "targetId": "func-compute-int-fastcalc-get-continuity-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_differentiability:nN",
                  "targetId": "func-compute-int-fastcalc-get-differentiability-nn-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set_locale:n",
                  "targetId": "func-compute-int-fastcalc-set-locale-n-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_limit:nN",
                  "targetId": "func-compute-int-fastcalc-get-limit-nn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_normal:nN",
                  "targetId": "func-compute-int-fastcalc-get-normal-nn-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetContinuity{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewPiecewise{pw}[branches={{cond={x < 0}, expr={x^2 + 1}}, {cond={0 <= x <= 2}, expr={2*x - 1}}, {cond={x > 2}, expr={4/x + 1}}}]\n\\CalcGetContinuity{pwc}[func=pw]\nĐiểm nối: \\CalcMapRecords{pwc}{junctions}{\\(x=\\CalcField{x_val}\\) (\\texttt{\\CalcField{kind}}) }",
              "previewLatex": "\\texttt{\\textbackslash CalcGetContinuity}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetdifferentiability-53",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetDifferentiability",
              "title": "CalcGetDifferentiability (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcGetDifferentiability { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_differentiability:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcSetLocale { m }\n  { \\fastcalc_set_locale:n {#1} }\n\\NewDocumentCommand \\CalcGetLimit { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_limit:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetNormal { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_normal:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurveIntersections { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_intersections:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetDifferentiability."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_differentiability:nN",
                  "targetId": "func-compute-int-fastcalc-get-differentiability-nn-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set_locale:n",
                  "targetId": "func-compute-int-fastcalc-set-locale-n-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_limit:nN",
                  "targetId": "func-compute-int-fastcalc-get-limit-nn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_normal:nN",
                  "targetId": "func-compute-int-fastcalc-get-normal-nn-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_intersections:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-intersections-nn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetDifferentiability{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewPiecewise{pw}[branches={{cond={x < 0}, expr={x^2 + 1}}, {cond={0 <= x <= 2}, expr={2*x - 1}}, {cond={x > 2}, expr={4/x + 1}}}]\n\\CalcGetDifferentiability{pwd}[func=pw]\nKhả vi tại điểm nối: \\CalcMapRecords{pwd}{junctions}{\\(x=\\CalcField{x_val}\\), \\(f'_-=\\CalcField{left_deriv}\\), \\(f'_+=\\CalcField{right_deriv}\\) }",
              "previewLatex": "\\texttt{\\textbackslash CalcGetDifferentiability}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetlimit-55",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetLimit",
              "title": "CalcGetLimit (src/fastcalc-user.sty)",
              "summary": "Tính giới hạn tại điểm hoặc $\\pm\\infty$ (`dir=+ \\",
              "definition": "\\NewDocumentCommand \\CalcGetLimit { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_limit:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetNormal { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_normal:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurveIntersections { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_intersections:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewParametric { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_parametric_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewPolar { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polar_new_kv:n {#1} {#2} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetLimit."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_limit:nN",
                  "targetId": "func-compute-int-fastcalc-get-limit-nn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_normal:nN",
                  "targetId": "func-compute-int-fastcalc-get-normal-nn-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_intersections:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-intersections-nn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_parametric_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-parametric-new-kv-n-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polar_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-polar-new-kv-n-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetLimit{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{r}[expr={(2*x+1)/(x-1)}]\n\\CalcGetLimit{lim}[func=r, at=inf]\nGiới hạn khi \\(x\\to+\\infty\\): \\(\\CalcVal{lim.display}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetLimit}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetconcavity-61",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetConcavity",
              "title": "CalcGetConcavity (src/fastcalc-user.sty)",
              "summary": "Xét khoảng lồi/lõm ($f''$) và nhận diện tính chẵn/lẻ",
              "definition": "\\NewDocumentCommand \\CalcGetConcavity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_concavity:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSymmetry { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_symmetry:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSurfaceArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_surface_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODERungeKutta { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode_rkiv:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewImplicit { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_implicit_new_kv:n {#1} {#2} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetConcavity."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_concavity:nN",
                  "targetId": "func-compute-int-fastcalc-get-concavity-nn-49",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_symmetry:nN",
                  "targetId": "func-compute-int-fastcalc-get-symmetry-nn-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_surface_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-surface-area-nn-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode_rkiv:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-rkiv-nn-52",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_implicit_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-implicit-new-kv-n-54",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetConcavity{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetConcavity{conc}[func=f, range={-2,2}]\nKhoảng lồi/lõm: \\CalcMapRecords{conc}{intervals}{\\(\\CalcField{interval_tex}\\) (\\texttt{\\CalcField{kind}})\\;\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetConcavity}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetsymmetry-62",
              "groupId": "func-compute-grp-3-khao-sat-ham-so-co-ban",
              "name": "\\CalcGetSymmetry",
              "title": "CalcGetSymmetry (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcGetSymmetry { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_symmetry:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSurfaceArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_surface_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODERungeKutta { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode_rkiv:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewImplicit { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_implicit_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcGetCentroid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_centroid:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetSymmetry."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_symmetry:nN",
                  "targetId": "func-compute-int-fastcalc-get-symmetry-nn-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_surface_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-surface-area-nn-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode_rkiv:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-rkiv-nn-52",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_implicit_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-implicit-new-kv-n-54",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_centroid:nN",
                  "targetId": "func-compute-int-fastcalc-get-centroid-nn-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetSymmetry{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSymmetry{sym}[func=f, range={-5,5}]\nTính đối xứng: \\texttt{\\CalcVal{sym.kind}}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetSymmetry}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-4-tiep-tuyen-cuc-tri-tuong-giao",
          "name": "4. Tiếp tuyến, Cực trị & Tương giao",
          "description": "Nhóm lệnh 4. Tiếp tuyến, Cực trị & Tương giao thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcgettangents-27",
              "groupId": "func-compute-grp-4-tiep-tuyen-cuc-tri-tuong-giao",
              "name": "\\CalcGetTangents",
              "title": "CalcGetTangents (src/fastcalc-user.sty)",
              "summary": "Tìm tiếp tuyến tại điểm, theo hệ số góc hoặc qua điểm ngoài",
              "definition": "\\NewDocumentCommand \\CalcGetTangents { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_tangents:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetLineRelation { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_line_relation:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSummary { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_summary:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetOptimum { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_optimum:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_area:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetTangents."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_tangents:nN",
                  "targetId": "func-compute-int-fastcalc-get-tangents-nn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_line_relation:nN",
                  "targetId": "func-compute-int-fastcalc-get-line-relation-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_summary:nN",
                  "targetId": "func-compute-int-fastcalc-get-summary-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_optimum:nN",
                  "targetId": "func-compute-int-fastcalc-get-optimum-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-area-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetTangents{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetTangents{tan}[func=f, at={0}]\nTiếp tuyến tại \\(x=0\\): \\CalcMapRecords{tan}{tangents}{\\(y = \\CalcField{slope_val}x + (\\CalcField{intercept_val})\\)}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetTangents}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetlinerelation-28",
              "groupId": "func-compute-grp-4-tiep-tuyen-cuc-tri-tuong-giao",
              "name": "\\CalcGetLineRelation",
              "title": "CalcGetLineRelation (src/fastcalc-user.sty)",
              "summary": "Xét song song / cắt nhau / vuông góc giữa 2 đường thẳng",
              "definition": "\\NewDocumentCommand \\CalcGetLineRelation { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_line_relation:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSummary { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_summary:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetOptimum { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_optimum:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSolid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_solid:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetLineRelation."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_line_relation:nN",
                  "targetId": "func-compute-int-fastcalc-get-line-relation-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_summary:nN",
                  "targetId": "func-compute-int-fastcalc-get-summary-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_optimum:nN",
                  "targetId": "func-compute-int-fastcalc-get-optimum-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-area-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_solid:nN",
                  "targetId": "func-compute-int-fastcalc-get-solid-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetLineRelation{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{l1}[expr={2*x+1}]\n\\CalcNewFunction{l2}[expr={-0.5*x+3}]\n\\CalcGetLineRelation{rel}[first=l1, second=l2]\nQuan hệ 2 đường thẳng: \\texttt{\\CalcVal{rel.relation}}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetLineRelation}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetoptimum-30",
              "groupId": "func-compute-grp-4-tiep-tuyen-cuc-tri-tuong-giao",
              "name": "\\CalcGetOptimum",
              "title": "CalcGetOptimum (src/fastcalc-user.sty)",
              "summary": "Tìm GTLN / GTNN trên đoạn đóng hoặc khoảng mở",
              "definition": "\\NewDocumentCommand \\CalcGetOptimum { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_optimum:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSolid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_solid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArcLength { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_arc_length:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParamCondition { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_param_condition:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetOptimum."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_optimum:nN",
                  "targetId": "func-compute-int-fastcalc-get-optimum-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-area-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_solid:nN",
                  "targetId": "func-compute-int-fastcalc-get-solid-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_arc_length:nN",
                  "targetId": "func-compute-int-fastcalc-get-arc-length-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_param_condition:nN",
                  "targetId": "func-compute-int-fastcalc-get-param-condition-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetOptimum{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\nCực đại: \\(\\CalcVal{opt.max_val}\\) (tại \\(x=\\CalcVal{opt.max_at}\\)), Cực tiểu: \\(\\CalcVal{opt.min_val}\\) (tại \\(x=\\CalcVal{opt.min_at}\\))",
              "previewLatex": "\\texttt{\\textbackslash CalcGetOptimum}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetnormal-56",
              "groupId": "func-compute-grp-4-tiep-tuyen-cuc-tri-tuong-giao",
              "name": "\\CalcGetNormal",
              "title": "CalcGetNormal (src/fastcalc-user.sty)",
              "summary": "Pháp tuyến, diện tích mặt tròn xoay và trọng tâm hình phẳng",
              "definition": "\\NewDocumentCommand \\CalcGetNormal { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_normal:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetCurveIntersections { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_intersections:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewParametric { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_parametric_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewPolar { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polar_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcClear { m }\n  { \\fastcalc_clear_objects:n {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetNormal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_normal:nN",
                  "targetId": "func-compute-int-fastcalc-get-normal-nn-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_intersections:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-intersections-nn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_parametric_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-parametric-new-kv-n-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polar_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-polar-new-kv-n-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_objects:n",
                  "targetId": "func-compute-int-fastcalc-clear-objects-n-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetNormal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetNormal{norm}[func=f, at=2]\nPháp tuyến tại \\(x=2\\): \\CalcMapRecords{norm}{normals}{\\(\\CalcField{eq_display}\\)}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetNormal}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetcurveintersections-57",
              "groupId": "func-compute-grp-4-tiep-tuyen-cuc-tri-tuong-giao",
              "name": "\\CalcGetCurveIntersections",
              "title": "CalcGetCurveIntersections (src/fastcalc-user.sty)",
              "summary": "Tìm giao điểm 2 đường cong bất kỳ và quỹ đạo hàm ngược $f^{-1}$",
              "definition": "\\NewDocumentCommand \\CalcGetCurveIntersections { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_curve_intersections:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewParametric { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_parametric_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcNewPolar { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_polar_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcClear { m }\n  { \\fastcalc_clear_objects:n {#1} }\n\\NewDocumentCommand \\CalcGetConcavity { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_concavity:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetCurveIntersections."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_curve_intersections:nN",
                  "targetId": "func-compute-int-fastcalc-get-curve-intersections-nn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_parametric_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-parametric-new-kv-n-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_polar_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-polar-new-kv-n-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_clear_objects:n",
                  "targetId": "func-compute-int-fastcalc-clear-objects-n-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_concavity:nN",
                  "targetId": "func-compute-int-fastcalc-get-concavity-nn-49",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetCurveIntersections{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f1}[expr={4-x^2}]\n\\CalcNewFunction{f2}[expr={x^2-2*x}]\n\\CalcGetCurveIntersections{ci}[f1=f1, f2=f2, range={-2.3,1.0}]\nGiao điểm: \\CalcMapRecords{ci}{intersections}{\\((\\CalcField{x_display};\\,\\CalcField{y_display})\\)\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetCurveIntersections}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetinverse-67",
              "groupId": "func-compute-grp-4-tiep-tuyen-cuc-tri-tuong-giao",
              "name": "\\CalcGetInverse",
              "title": "CalcGetInverse (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcGetInverse { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_inverse:nN {#2} {#1} }\n\n\\int_new:N \\l__fastcalc_usr_digits_int\n\\tl_new:N  \\l__fastcalc_usr_loc_tl\n\\keys_define:nn { fastcalc / fmt }\n  {\n    digits .int_set:N = \\l__fastcalc_usr_digits_int ,\n    locale .tl_set:N  = \\l__fastcalc_usr_loc_tl ,\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetInverse."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_inverse:nN",
                  "targetId": "func-compute-int-fastcalc-get-inverse-nn-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetInverse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{g}[expr={2*x+3}]\n\\CalcGetInverse{inv}[func=g, range={0,2}]\nHàm ngược của \\(g(x)=2x+3\\) trên \\([0,2]\\) đã được tính.",
              "previewLatex": "\\texttt{\\textbackslash CalcGetInverse}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
          "name": "5. Tích phân, Chuỗi, ODE & Tham số",
          "description": "Nhóm lệnh 5. Tích phân, Chuỗi, ODE & Tham số thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcgetparametricanalysis-26",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetParametricAnalysis",
              "title": "CalcGetParametricAnalysis (src/fastcalc-user.sty)",
              "summary": "Biện luận số nghiệm phương trình $f(x) = \\alpha m + \\beta$",
              "definition": "\\NewDocumentCommand \\CalcGetParametricAnalysis { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_parametric_analysis:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTangents { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_tangents:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetLineRelation { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_line_relation:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSummary { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_summary:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetOptimum { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_optimum:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetParametricAnalysis."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_parametric_analysis:nN",
                  "targetId": "func-compute-int-fastcalc-get-parametric-analysis-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_tangents:nN",
                  "targetId": "func-compute-int-fastcalc-get-tangents-nn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_line_relation:nN",
                  "targetId": "func-compute-int-fastcalc-get-line-relation-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_summary:nN",
                  "targetId": "func-compute-int-fastcalc-get-summary-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_optimum:nN",
                  "targetId": "func-compute-int-fastcalc-get-optimum-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetParametricAnalysis{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetParametricAnalysis{pa}[func=f, rhs={2,1}]\nSố nghiệm theo tham số: \\CalcMapRecords{pa}{records}{\\(m=\\CalcField{m_val}\\): \\CalcField{num_solutions} nghiệm\\;\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetParametricAnalysis}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetarea-31",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetArea",
              "title": "CalcGetArea (src/fastcalc-user.sty)",
              "summary": "Tính diện tích hình phẳng giữa hai đồ thị và biên tô màu",
              "definition": "\\NewDocumentCommand \\CalcGetArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetSolid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_solid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArcLength { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_arc_length:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParamCondition { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_param_condition:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetKinematics { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_kinematics:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetArea."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-area-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_solid:nN",
                  "targetId": "func-compute-int-fastcalc-get-solid-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_arc_length:nN",
                  "targetId": "func-compute-int-fastcalc-get-arc-length-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_param_condition:nN",
                  "targetId": "func-compute-int-fastcalc-get-param-condition-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_kinematics:nN",
                  "targetId": "func-compute-int-fastcalc-get-kinematics-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetArea{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f1}[expr={4-x^2}]\n\\CalcNewFunction{f2}[expr={x^2-2*x}]\n\\CalcGetArea{reg}[upper=f1, lower=f2, from=-1, to=2]\nDiện tích hình phẳng: \\(S = \\CalcVal{reg.area_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetArea}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetsolid-32",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetSolid",
              "title": "CalcGetSolid (src/fastcalc-user.sty)",
              "summary": "Tính thể tích khối tròn xoay (đĩa, vòng đệm, vỏ trụ) & lát cắt",
              "definition": "\\NewDocumentCommand \\CalcGetSolid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_solid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetArcLength { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_arc_length:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParamCondition { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_param_condition:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetKinematics { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_kinematics:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTaylor { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_taylor:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetSolid."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_solid:nN",
                  "targetId": "func-compute-int-fastcalc-get-solid-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_arc_length:nN",
                  "targetId": "func-compute-int-fastcalc-get-arc-length-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_param_condition:nN",
                  "targetId": "func-compute-int-fastcalc-get-param-condition-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_kinematics:nN",
                  "targetId": "func-compute-int-fastcalc-get-kinematics-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_taylor:nN",
                  "targetId": "func-compute-int-fastcalc-get-taylor-nn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetSolid{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={sqrt(x)}]\n\\CalcGetSolid{sol}[outer=u, axis={y=0}, from=0, to=4, sections=6]\nThể tích khối tròn xoay: \\(V = \\CalcVal{sol.volume_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetSolid}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetarclength-33",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetArcLength",
              "title": "CalcGetArcLength (src/fastcalc-user.sty)",
              "summary": "Tính độ dài cung cong (và diện tích mặt tròn xoay)",
              "definition": "\\NewDocumentCommand \\CalcGetArcLength { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_arc_length:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetParamCondition { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_param_condition:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetKinematics { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_kinematics:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTaylor { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_taylor:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetRiemann { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_riemann:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetArcLength."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_arc_length:nN",
                  "targetId": "func-compute-int-fastcalc-get-arc-length-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_param_condition:nN",
                  "targetId": "func-compute-int-fastcalc-get-param-condition-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_kinematics:nN",
                  "targetId": "func-compute-int-fastcalc-get-kinematics-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_taylor:nN",
                  "targetId": "func-compute-int-fastcalc-get-taylor-nn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_riemann:nN",
                  "targetId": "func-compute-int-fastcalc-get-riemann-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetArcLength{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={x^2}]\n\\CalcGetArcLength{arc}[func=u, from=0, to=1]\nĐộ dài cung: \\(L = \\CalcVal{arc.length_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetArcLength}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetparamcondition-34",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetParamCondition",
              "title": "CalcGetParamCondition (src/fastcalc-user.sty)",
              "summary": "Giải điều kiện tham số $m$ (đơn điệu, cực trị, tiệm cận...)",
              "definition": "\\NewDocumentCommand \\CalcGetParamCondition { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_param_condition:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetKinematics { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_kinematics:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTaylor { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_taylor:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetRiemann { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_riemann:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODE { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetParamCondition."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_param_condition:nN",
                  "targetId": "func-compute-int-fastcalc-get-param-condition-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_kinematics:nN",
                  "targetId": "func-compute-int-fastcalc-get-kinematics-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_taylor:nN",
                  "targetId": "func-compute-int-fastcalc-get-taylor-nn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_riemann:nN",
                  "targetId": "func-compute-int-fastcalc-get-riemann-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-nn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetParamCondition{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{rm}[expr={(x-1)/(x^2 - 2*m*x + m + 2)}, params={m}]\n\\CalcGetParamCondition{pc}[func=rm, param=m, condition=vertical_asymptote_count, count=2]\nTrạng thái: \\texttt{\\CalcVal{pc.status}}, điều kiện \\(m\\): \\CalcMapRecords{pc}{solution}{\\(\\CalcField{min_display} < m < \\CalcField{max_display}\\)}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetParamCondition}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetkinematics-35",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetKinematics",
              "title": "CalcGetKinematics (src/fastcalc-user.sty)",
              "summary": "Phân tích chuyển động $s-v-a$, quãng đường và tăng/giảm tốc",
              "definition": "\\NewDocumentCommand \\CalcGetKinematics { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_kinematics:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetTaylor { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_taylor:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetRiemann { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_riemann:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODE { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetConic { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_conic:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetKinematics."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_kinematics:nN",
                  "targetId": "func-compute-int-fastcalc-get-kinematics-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_taylor:nN",
                  "targetId": "func-compute-int-fastcalc-get-taylor-nn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_riemann:nN",
                  "targetId": "func-compute-int-fastcalc-get-riemann-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-nn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_conic:nN",
                  "targetId": "func-compute-int-fastcalc-get-conic-nn-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetKinematics{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{s}[expr={t^3 - 6*t^2 + 9*t}, var=t]\n\\CalcGetKinematics{kin}[func=s, from=0, to=2]\nQuãng đường \\([0,2]\\): \\(S = \\CalcVal{kin.distance_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetKinematics}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgettaylor-36",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetTaylor",
              "title": "CalcGetTaylor (src/fastcalc-user.sty)",
              "summary": "Khai triển đa thức Taylor/Maclaurin bậc $\\le 15$ và sai số Lagrange",
              "definition": "\\NewDocumentCommand \\CalcGetTaylor { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_taylor:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetRiemann { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_riemann:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODE { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetConic { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_conic:nN {#2} {#1} }\n\n% \\CalcQuerySolutionsAt*{<func>}{<m>}[\\macro]",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetTaylor."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_taylor:nN",
                  "targetId": "func-compute-int-fastcalc-get-taylor-nn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_riemann:nN",
                  "targetId": "func-compute-int-fastcalc-get-riemann-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-nn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_conic:nN",
                  "targetId": "func-compute-int-fastcalc-get-conic-nn-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetTaylor{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{ex}[expr={exp(x)}]\n\\CalcGetTaylor{tay}[func=ex, at=0, order=3]\nKhai triển Taylor bậc 3: \\(\\CalcVal{tay.poly_display}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetTaylor}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetriemann-37",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetRiemann",
              "title": "CalcGetRiemann (src/fastcalc-user.sty)",
              "summary": "Tính tổng Riemann (trái, phải, giữa, hình thang) và độ lệch",
              "definition": "\\NewDocumentCommand \\CalcGetRiemann { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_riemann:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODE { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetConic { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_conic:nN {#2} {#1} }\n\n% \\CalcQuerySolutionsAt*{<func>}{<m>}[\\macro]\n\\NewDocumentCommand \\CalcQuerySolutionsAt { s m m !o }\n  {",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetRiemann."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_riemann:nN",
                  "targetId": "func-compute-int-fastcalc-get-riemann-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-nn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_conic:nN",
                  "targetId": "func-compute-int-fastcalc-get-conic-nn-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetRiemann{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={x^2}]\n\\CalcGetRiemann{riem}[func=u, from=0, to=2, n=6, method=trapezoid]\nTổng Riemann (hình thang): \\(\\CalcVal{riem.sum_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetRiemann}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetode-38",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetODE",
              "title": "CalcGetODE (src/fastcalc-user.sty)",
              "summary": "Giải gần đúng phương trình vi phân bằng Euler & sinh trường hướng",
              "definition": "\\NewDocumentCommand \\CalcGetODE { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetConic { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_conic:nN {#2} {#1} }\n\n% \\CalcQuerySolutionsAt*{<func>}{<m>}[\\macro]\n\\NewDocumentCommand \\CalcQuerySolutionsAt { s m m !o }\n  {\n    \\exp_args:Nee \\fastcalc_query_solutions_at:nnN {#2} {#3} \\l__fastcalc_user_int\n    \\tl_set:Ne \\l__fastcalc_user_val_tl { \\int_use:N \\l__fastcalc_user_int }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetODE."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-nn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_conic:nN",
                  "targetId": "func-compute-int-fastcalc-get-conic-nn-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_query_solutions_at:nnN",
                  "targetId": "func-compute-int-fastcalc-query-solutions-at-nnn-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetODE{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{odefn}[expr={x + y}]\n\\CalcGetODE{ode}[func=odefn, x0=0, y0=1, step=0.2, steps=8, range={-1,2}, field={-1,2,8,8}]\n\\CalcDraw{funcs={odefn}, range={-1,2}, width=6.5cm, height=4cm, theme=sgk-vietnam}",
              "previewLatex": "\\texttt{\\textbackslash CalcGetODE}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetconic-39",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetConic",
              "title": "CalcGetConic (src/fastcalc-user.sty)",
              "summary": "Tính tiêu điểm, đỉnh, tâm sai, đường chuẩn và nhánh Conic",
              "definition": "\\NewDocumentCommand \\CalcGetConic { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_conic:nN {#2} {#1} }\n\n% \\CalcQuerySolutionsAt*{<func>}{<m>}[\\macro]\n\\NewDocumentCommand \\CalcQuerySolutionsAt { s m m !o }\n  {\n    \\exp_args:Nee \\fastcalc_query_solutions_at:nnN {#2} {#3} \\l__fastcalc_user_int\n    \\tl_set:Ne \\l__fastcalc_user_val_tl { \\int_use:N \\l__fastcalc_user_int }\n    \\__fastcalc_user_emit:nn {#1} {#4}\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetConic."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_conic:nN",
                  "targetId": "func-compute-int-fastcalc-get-conic-nn-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_query_solutions_at:nnN",
                  "targetId": "func-compute-int-fastcalc-query-solutions-at-nnn-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_emit:nn",
                  "targetId": "func-compute-int-fastcalc-user-emit-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetConic{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewConic{el}[type=ellipse, a=5, b=3, center={0,0}, axis=x]\n\\CalcGetConic{ci}[func=el]\nTâm sai elip: \\(e = \\CalcVal{ci.e_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetConic}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcquerysolutionsat-40",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcQuerySolutionsAt",
              "title": "CalcQuerySolutionsAt (src/fastcalc-user.sty)",
              "summary": "Đếm nhanh số nghiệm của $f(x) = m$ tại một giá trị $m$ cụ thể",
              "definition": "\\NewDocumentCommand \\CalcQuerySolutionsAt { s m m !o }\n  {\n    \\exp_args:Nee \\fastcalc_query_solutions_at:nnN {#2} {#3} \\l__fastcalc_user_int\n    \\tl_set:Ne \\l__fastcalc_user_val_tl { \\int_use:N \\l__fastcalc_user_int }\n    \\__fastcalc_user_emit:nn {#1} {#4}\n  }\n\n% ===========================================================================\n% 3. Accessors and validation (9 commands) + record helpers\n% ===========================================================================",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcQuerySolutionsAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_query_solutions_at:nnN",
                  "targetId": "func-compute-int-fastcalc-query-solutions-at-nnn-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_emit:nn",
                  "targetId": "func-compute-int-fastcalc-user-emit-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcQuerySolutionsAt*{<id/arg>}{<arg2>}[<keys>]",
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
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcQuerySolutionsAt{f}{0}[\\nsol]\nSố nghiệm của \\(f(x)=0\\): \\(\\nsol\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcQuerySolutionsAt}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetsurfacearea-63",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetSurfaceArea",
              "title": "CalcGetSurfaceArea (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcGetSurfaceArea { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_surface_area:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetODERungeKutta { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode_rkiv:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewImplicit { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_implicit_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcGetCentroid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_centroid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetInverse { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_inverse:nN {#2} {#1} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetSurfaceArea."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_surface_area:nN",
                  "targetId": "func-compute-int-fastcalc-get-surface-area-nn-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode_rkiv:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-rkiv-nn-52",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_implicit_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-implicit-new-kv-n-54",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_centroid:nN",
                  "targetId": "func-compute-int-fastcalc-get-centroid-nn-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_inverse:nN",
                  "targetId": "func-compute-int-fastcalc-get-inverse-nn-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetSurfaceArea{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={x}]\n\\CalcGetSurfaceArea{surf}[func=u, from=0, to=2]\nDiện tích mặt tròn xoay: \\(S = \\CalcVal{surf.display}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetSurfaceArea}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetoderungekutta-64",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetODERungeKutta",
              "title": "CalcGetODERungeKutta (src/fastcalc-user.sty)",
              "summary": "Giải ODE bậc 1 bằng phương pháp Runge-Kutta bậc 4 (RK4)",
              "definition": "\\NewDocumentCommand \\CalcGetODERungeKutta { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_ode_rkiv:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcNewImplicit { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_implicit_new_kv:n {#1} {#2} }\n\\NewDocumentCommand \\CalcGetCentroid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_centroid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetInverse { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_inverse:nN {#2} {#1} }\n\n\\int_new:N \\l__fastcalc_usr_digits_int",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetODERungeKutta."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_ode_rkiv:nN",
                  "targetId": "func-compute-int-fastcalc-get-ode-rkiv-nn-52",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_new_mono:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-new-mono-nnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_implicit_new_kv:n",
                  "targetId": "func-compute-int-fastcalc-implicit-new-kv-n-54",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_centroid:nN",
                  "targetId": "func-compute-int-fastcalc-get-centroid-nn-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_inverse:nN",
                  "targetId": "func-compute-int-fastcalc-get-inverse-nn-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetODERungeKutta{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{oderhs}[expr={-y}]\n\\CalcGetODERungeKutta{rk}[rhs=oderhs, x0=0, y0=1, to=1, steps=4]\nRK4 tại \\(x=1\\): \\(y(1) \\approx \\CalcVal{rk.y_end_display}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetODERungeKutta}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcgetcentroid-66",
              "groupId": "func-compute-grp-5-tich-phan-chuoi-ode-tham-so",
              "name": "\\CalcGetCentroid",
              "title": "CalcGetCentroid (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcGetCentroid { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_centroid:nN {#2} {#1} }\n\\NewDocumentCommand \\CalcGetInverse { m O{} }\n  { \\__fastcalc_user_get:Nnn \\fastcalc_get_inverse:nN {#2} {#1} }\n\n\\int_new:N \\l__fastcalc_usr_digits_int\n\\tl_new:N  \\l__fastcalc_usr_loc_tl\n\\keys_define:nn { fastcalc / fmt }\n  {\n    digits .int_set:N = \\l__fastcalc_usr_digits_int ,",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetCentroid."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get:Nnn",
                  "targetId": "func-compute-int-fastcalc-user-get-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_centroid:nN",
                  "targetId": "func-compute-int-fastcalc-get-centroid-nn-55",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_get_inverse:nN",
                  "targetId": "func-compute-int-fastcalc-get-inverse-nn-56",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetCentroid{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={4-x^2}]\n\\CalcGetCentroid{cen}[upper=u, from=-2, to=2]\nTrọng tâm: \\(G(\\CalcVal{cen.x_display};\\, \\CalcVal{cen.y_display})\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetCentroid}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
          "name": "6. Truy xuất, Định dạng & Payload",
          "description": "Nhóm lệnh 6. Truy xuất, Định dạng & Payload thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcgetfp-41",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcGetFP",
              "title": "CalcGetFP (src/fastcalc-user.sty)",
              "summary": "Đọc giá trị số thập phân thuần túy (không ký hiệu khoa học)",
              "definition": "\\NewDocumentCommand \\CalcGetFP { s m m !o }\n  {\n    \\__fastcalc_user_fetch:n {#2}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_field:n {#3}\n        \\exp_args:NNV \\fastcalc_payload_get_fp:NnN\n          \\l__fastcalc_user_cur_prop \\l__fastcalc_user_field_str \\l__fastcalc_user_fp\n        \\tl_set:Ne \\l__fastcalc_user_val_tl { \\fp_to_decimal:N \\l__fastcalc_user_fp }\n        \\__fastcalc_user_emit:nn {#1} {#4}",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGetFP."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_field:n",
                  "targetId": "func-compute-int-fastcalc-user-field-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_payload_get_fp:NnN",
                  "targetId": "func-compute-int-fastcalc-payload-get-fp-nnn-58",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_emit:nn",
                  "targetId": "func-compute-int-fastcalc-user-emit-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGetFP*{<id/arg>}{<arg2>}[<keys>]",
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
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\n\\CalcGetFP{opt}{max_val}[\\Mfp]\nGiá trị số thực: \\(\\Mfp\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGetFP}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calciffield-42",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcIfField",
              "title": "CalcIfField (src/fastcalc-user.sty)",
              "summary": "Rẽ nhánh nếu trường tồn tại và khác rỗng",
              "definition": "\\cs_new_protected:Npn \\CalcIfField #1#2#3#4\n  {\n    \\__fastcalc_user_fetch_silent:n {#1}\n    \\bool_if:NTF \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_field:n {#2}",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcIfField."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch_silent:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-silent-n-79",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_field:n",
                  "targetId": "func-compute-int-fastcalc-user-field-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcIfField{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\n\\CalcIfField{opt}{max_val}{Có trường \\texttt{max\\_val}}{Không có}",
              "previewLatex": "\\texttt{\\textbackslash CalcIfField}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcvalidate-43",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcValidate",
              "title": "CalcValidate (src/fastcalc-user.sty)",
              "summary": "Kiểm tra tính hợp lệ của gói kết quả",
              "definition": "\\cs_new_protected:Npn \\CalcValidate #1\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_payload_validate:N \\l__fastcalc_user_cur_prop }\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcValidate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_payload_validate:N",
                  "targetId": "func-compute-int-fastcalc-payload-validate-n-64",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcValidate{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{sum}[func=f]\n\\CalcValidate{sum}{summary}",
              "previewLatex": "\\texttt{\\textbackslash CalcValidate}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcifvalid-44",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcIfValid",
              "title": "CalcIfValid (src/fastcalc-user.sty)",
              "summary": "Kiểm tra tính hợp lệ của gói kết quả",
              "definition": "\\cs_new_protected:Npn \\CalcIfValid #1#2#3\n  {\n    \\__fastcalc_user_fetch_silent:n {#1}\n    \\bool_if:NTF \\l__fastcalc_user_ok_bool\n      {\n        \\fastcalc_payload_valid:NTF \\l__fastcalc_user_cur_prop",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcIfValid."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch_silent:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-silent-n-79",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcIfValid{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{sum}[func=f]\n\\CalcIfValid{sum}{summary}{Payload hợp lệ}{Không hợp lệ}",
              "previewLatex": "\\texttt{\\textbackslash CalcIfValid}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calccountrecords-45",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcCountRecords",
              "title": "CalcCountRecords (src/fastcalc-user.sty)",
              "summary": "Đếm số lượng bản ghi trong danh sách",
              "definition": "\\NewDocumentCommand \\CalcCountRecords { s m m !o }\n  {\n    \\__fastcalc_user_fetch:n {#2}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_field:n {#3}\n        \\exp_args:NNV \\fastcalc_payload_count_records:NnN\n          \\l__fastcalc_user_cur_prop \\l__fastcalc_user_field_str \\l__fastcalc_user_val_tl\n        \\__fastcalc_user_emit:nn {#1} {#4}\n      }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcCountRecords."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_field:n",
                  "targetId": "func-compute-int-fastcalc-user-field-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_payload_count_records:NnN",
                  "targetId": "func-compute-int-fastcalc-payload-count-records-nnn-61",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_emit:nn",
                  "targetId": "func-compute-int-fastcalc-user-emit-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcCountRecords*{<id/arg>}{<arg2>}[<keys>]",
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
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSpecialPoints{sp}[func=f]\n\\CalcCountRecords{sp}{extrema}[\\nExt]\nSố điểm cực trị: \\(\\nExt\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcCountRecords}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcmaprecords-46",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcMapRecords",
              "title": "CalcMapRecords (src/fastcalc-user.sty)",
              "summary": "Lặp qua từng bản ghi trong danh sách",
              "definition": "\\cs_new_protected:Npn \\CalcMapRecords #1#2#3\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_field:n {#2}",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcMapRecords."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_field:n",
                  "targetId": "func-compute-int-fastcalc-user-field-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcMapRecords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSpecialPoints{sp}[func=f]\nCác cực trị: \\CalcMapRecords{sp}{extrema}{\\((\\CalcField{x_display};\\,\\CalcField{y_display})\\)\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcMapRecords}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcrecordget-47",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcRecordGet",
              "title": "CalcRecordGet (src/fastcalc-user.sty)",
              "summary": "Đọc trường của bản ghi #1 bên trong vòng lặp",
              "definition": "\\NewDocumentCommand \\CalcRecordGet { s m m !o }\n  {\n    \\tl_set:Nn \\l__fastcalc_user_rec_tl {#2}\n    \\__fastcalc_user_field:n {#3}\n    \\exp_args:NVV \\fastcalc_record_get:nnN\n      \\l__fastcalc_user_rec_tl \\l__fastcalc_user_field_str \\l__fastcalc_user_val_tl\n    \\tl_if_eq:NNT \\l__fastcalc_user_val_tl \\q_no_value\n      {\n        \\msg_warning:nnee { fastcalc } { user-no-field }\n          { (record) } { \\l__fastcalc_user_field_str }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcRecordGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_field:n",
                  "targetId": "func-compute-int-fastcalc-user-field-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_record_get:nnN",
                  "targetId": "func-compute-int-fastcalc-record-get-nnn-62",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcRecordGet*{<id/arg>}{<arg2>}[<keys>]",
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
                  },
                  {
                    "token": "{<arg2>}",
                    "required": true,
                    "description": "Đối số bắt buộc thứ 2."
                  },
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSpecialPoints{sp}[func=f]\n\\CalcMapRecords{sp}{extrema}{\\CalcRecordGet{#1}{x_display}[\\rx]\\(x=\\rx\\)\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcRecordGet}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcrecordmap-48",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcRecordMap",
              "title": "CalcRecordMap (src/fastcalc-user.sty)",
              "summary": "Lặp qua danh sách con (ví dụ tọa độ nhánh) bên trong bản ghi",
              "definition": "\\cs_new_protected:Npn \\CalcRecordMap #1#2#3\n  {\n    \\__fastcalc_user_field:n {#2}\n    \\tl_set:Nn \\l__fastcalc_user_tmp_tl {#1}\n    \\group_begin:\n      \\__fastcalc_user_defbody:Nn \\__fastcalc_user_body:n",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcRecordMap."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_field:n",
                  "targetId": "func-compute-int-fastcalc-user-field-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_defbody:Nn",
                  "targetId": "func-compute-int-fastcalc-user-defbody-nn-83",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcRecordMap{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSpecialPoints{sp}[func=f]\n\\CalcCountRecords{sp}{extrema}[\\nExt]\nTổng số bản ghi: \\(\\nExt\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcRecordMap}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcfield-49",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcField",
              "title": "CalcField (src/fastcalc-user.sty)",
              "summary": "Đọc nhanh trường của bản ghi hiện tại (không cần #1)",
              "definition": "\\NewDocumentCommand \\CalcField { s m !o }\n  {\n    \\__fastcalc_user_field:n {#2}\n    \\IfBooleanTF {#1}\n      { \\tl_set_eq:NN \\l__fastcalc_user_tmp_tl \\l__fastcalc_user_parent_tl }\n      { \\tl_set_eq:NN \\l__fastcalc_user_tmp_tl \\l__fastcalc_user_rec_tl }\n    \\exp_args:NVV \\fastcalc_record_get:nnN\n      \\l__fastcalc_user_tmp_tl \\l__fastcalc_user_field_str \\l__fastcalc_user_val_tl\n    \\tl_if_eq:NNT \\l__fastcalc_user_val_tl \\q_no_value\n      { \\tl_clear:N \\l__fastcalc_user_val_tl }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcField."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_field:n",
                  "targetId": "func-compute-int-fastcalc-user-field-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_record_get:nnN",
                  "targetId": "func-compute-int-fastcalc-record-get-nnn-62",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcField*{<id/arg>}[<keys>]",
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
                  },
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSpecialPoints{sp}[func=f]\nDanh sách: \\CalcMapRecords{sp}{extrema}{\\texttt{\\CalcField{kind}} (\\CalcField{x_display}); }",
              "previewLatex": "\\texttt{\\textbackslash CalcField}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcformatnumber-68",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcFormatNumber",
              "title": "CalcFormatNumber (src/fastcalc-user.sty)",
              "summary": "Định dạng số theo Locale và in \\left\\{\\begin{array}...\\end{array}\\right.",
              "definition": "\\NewDocumentCommand \\CalcFormatNumber { O{} m }\n  {\n    \\int_set:Nn \\l__fastcalc_usr_digits_int { 2 }\n    \\tl_set_eq:NN \\l__fastcalc_usr_loc_tl \\g_fastcalc_locale_tl\n    \\tl_if_blank:nF {#1} { \\keys_set:nn { fastcalc / fmt } {#1} }\n    \\tl_set:Ne \\l_tmpa_tl { \\fp_to_decimal:n { round( (#2) , \\l__fastcalc_usr_digits_int ) } }\n    \\str_if_eq:VnT \\l__fastcalc_usr_loc_tl { vi }\n      { \\tl_replace_all:Nnn \\l_tmpa_tl { . } { , } }\n    \\tl_use:N \\l_tmpa_tl\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcFormatNumber."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\CalcFormatNumber",
                "parameters": []
              },
              "exampleCode": "\\CalcSetLocale{en}\nChuẩn hóa số: \\(\\CalcFormatNumber{12.3456}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcFormatNumber}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcprintpiecewise-69",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcPrintPiecewise",
              "title": "CalcPrintPiecewise (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcPrintPiecewise { m }\n  {\n    \\__fastcalc_store_if_exist:nTF {#1}\n      {\n        \\__fastcalc_store_get:nnN {#1} { pw_branches } \\l_tmpa_tl\n        \\ensuremath\n          {\n            f(x) = \\left\\{ \\begin{array}{ll}\n              \\tl_map_function:NN \\l_tmpa_tl \\__fastcalc_usr_pw_item:n\n            \\end{array} \\right.",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcPrintPiecewise."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_store_get:nnN",
                  "targetId": "func-compute-int-fastcalc-store-get-nnn-67",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_usr_pw_item:n",
                  "targetId": "func-compute-int-fastcalc-usr-pw-item-n-90",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcPrintPiecewise{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewPiecewise{pw}[branches={{cond={x<0}, expr={-x}}, {cond={x>=0}, expr={x^2}}}]\n\\CalcPrintPiecewise{pw}",
              "previewLatex": "\\texttt{\\textbackslash CalcPrintPiecewise}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcexporttable-70",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcExportTable",
              "title": "CalcExportTable (src/fastcalc-user.sty)",
              "summary": "Tự động dựng bảng tabular từ danh sách bản ghi",
              "definition": "\\NewDocumentCommand \\CalcExportTable { m m O{} }\n  {\n    \\clist_set:Nn \\l__fastcalc_usr_cols_clist { x_display , y_display }\n    \\tl_clear:N \\l__fastcalc_usr_hdr_tl\n    \\tl_if_blank:nF {#3} { \\keys_set:nn { fastcalc / exptbl } {#3} }\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\tl_clear:N \\l__fastcalc_usr_spec_tl\n        \\int_step_inline:nn { \\clist_count:N \\l__fastcalc_usr_cols_clist }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcExportTable."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcExportTable{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetValueTable{vt}[func=f, x_list={-1,0,1,2}]\nBảng giá trị: \\CalcMapRecords{vt}{rows}{\\((\\CalcField{x_display};\\,\\CalcField{y_display})\\)\\;}",
              "previewLatex": "\\texttt{\\textbackslash CalcExportTable}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcval-71",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcVal",
              "title": "CalcVal (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewExpandableDocumentCommand \\CalcVal { m }\n  {\n    \\tl_if_in:nnTF {#1} { . }\n      { \\__fastcalc_user_val_dot:w #1\\q_stop }\n      { }\n  }\n\\cs_new_protected:Npn \\__fastcalc_user_val_strict_dot:w #1.#2\\q_stop\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_val_dot:w",
                  "targetId": "func-compute-int-fastcalc-user-val-dot-w-92",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_val_strict_dot:w",
                  "targetId": "func-compute-int-fastcalc-user-val-strict-dot-w-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\nGiá trị cực đại: \\(\\CalcVal{opt.max_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcVal}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcvalstrict-72",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcValStrict",
              "title": "CalcValStrict (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcValStrict { m }\n  {\n    \\tl_if_in:nnTF {#1} { . }\n      { \\__fastcalc_user_val_strict_dot:w #1\\q_stop }\n      { \\msg_error:nnnn { fastcalc } { user-no-field } {#1} { } }\n  }\n\\cs_new_protected:Npn \\__fastcalc_user_print_dot:nw #1#2.#3\\q_stop\n  {\n    \\__fastcalc_user_fetch:n {#2}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_val_strict_dot:w",
                  "targetId": "func-compute-int-fastcalc-user-val-strict-dot-w-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_print_dot:nw",
                  "targetId": "func-compute-int-fastcalc-user-print-dot-nw-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\nGiá trị cực đại (strict): \\(\\CalcValStrict{opt.max_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcValStrict}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcprint-73",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcPrint",
              "title": "CalcPrint (src/fastcalc-user.sty)",
              "summary": "Lệnh công khai thuộc src/fastcalc-user.sty (fastcalc.sty).",
              "definition": "\\NewDocumentCommand \\CalcPrint { O{} m O{} }\n  {\n    \\tl_if_in:nnT {#2} { . }\n      {\n        \\tl_if_blank:nTF {#3}\n          { \\__fastcalc_user_print_dot:nw {#1} #2\\q_stop }\n          { \\__fastcalc_user_print_dot:nw {#3} #2\\q_stop }\n      }\n  }\n\\tl_new:N \\l__fastcalc_calcget_into_tl",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_print_dot:nw",
                  "targetId": "func-compute-int-fastcalc-user-print-dot-nw-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcPrint",
                "parameters": []
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\nKết quả định dạng: \\(\\CalcPrint[digits=2]{opt.max_val}\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcPrint}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-cmd-calcget-74",
              "groupId": "func-compute-grp-6-truy-xuat-dinh-dang-payload",
              "name": "\\CalcGet",
              "title": "CalcGet (src/fastcalc-user.sty)",
              "summary": "Đọc giá trị chuỗi của trường (in trực tiếp hoặc lưu \\m)",
              "definition": "\\NewDocumentCommand \\CalcGet { s m O{} }\n  {\n    \\tl_if_in:nnT {#2} { . }\n      { \\__fastcalc_user_get_dot:Nnw #1 {#3} #2\\q_stop }\n  }\n\\NewDocumentCommand \\CalcNewFunction { m O{} }\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\__fastcalc_user_call:Nn \\fastcalc_function_new:n {#1} }\n      { \\__fastcalc_user_call:Nn \\fastcalc_function_new:n { name={#1}, #2 } }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_get_dot:Nnw",
                  "targetId": "func-compute-int-fastcalc-user-get-dot-nnw-96",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_call:Nn",
                  "targetId": "func-compute-int-fastcalc-user-call-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_function_new:n",
                  "targetId": "func-compute-int-fastcalc-function-new-n-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcGet*{<id/arg>}",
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
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\n\\CalcGet{opt.max_display}[into=\\Mval]\nGiá trị trích xuất: \\(\\Mval\\)",
              "previewLatex": "\\texttt{\\textbackslash CalcGet}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại src/fastcalc-user.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
          "name": "7. Vẽ Tổng hợp, Khung nhìn & Hệ trục",
          "description": "Nhóm lệnh 7. Vẽ Tổng hợp, Khung nhìn & Hệ trục thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcexportcoords-87",
              "groupId": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
              "name": "\\CalcExportCoords",
              "title": "CalcExportCoords (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Chuyển chuỗi {x}{y}... thành (x,y) (x,y)... cho TikZ",
              "definition": "\\NewDocumentCommand \\CalcExportCoords { s m !o }\n  {\n    \\fastcalc_tikz_coordinates:nN {#2} \\l__fastcalc_user_val_tl\n    \\__fastcalc_user_emit:nn {#1} {#3}\n  }\n\\NewDocumentCommand \\CalcDrawCurves { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_curves:Nn \\l__fastcalc_user_cur_prop {#2} }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcExportCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_tikz_coordinates:nN",
                  "targetId": "func-compute-int-fastcalc-tikz-coordinates-nn-107",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_emit:nn",
                  "targetId": "func-compute-int-fastcalc-user-emit-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_curves:Nn",
                  "targetId": "func-compute-int-fastcalc-tikz-curves-nn-108",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcExportCoords*{<id/arg>}[<keys>]",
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
                  },
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  }
                ]
              },
              "exampleCode": "\\CalcExportCoords{{0}{0}{1}{1}{2}{4}}[\\mycoords]\nTọa độ TikZ: \\texttt{\\detokenize\\expandafter{\\mycoords}}",
              "previewLatex": "\\texttt{\\textbackslash CalcExportCoords}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdraw-96",
              "groupId": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
              "name": "\\CalcDraw",
              "title": "CalcDraw (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Lệnh một chạm hoàn chỉnh: Data $\\to$ Viewport $\\to$ Theme $\\to$ Draw",
              "definition": "\\NewDocumentCommand \\CalcDraw { m }\n  { \\fastcalc_plot:n {#1} }\n\n% ---- Endpoints: closed/open markers for piecewise CurvePathPayload (Wave 1) ---\n\\tl_new:N \\l__fastcalc_tk_lmark_tl\n\\tl_new:N \\l__fastcalc_tk_rmark_tl\n\\seq_new:N \\l__fastcalc_tk_ep_seq\n\\cs_new_protected:Npn \\__fastcalc_tk_draw_ep:nnn #1#2#3\n  {\n    % #1 = closed|open, #2 = x, #3 = y",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDraw."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_plot:n",
                  "targetId": "func-compute-int-fastcalc-plot-n-118",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_tk_draw_ep:nnn",
                  "targetId": "func-compute-int-fastcalc-tk-draw-ep-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDraw{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcDraw{funcs={f}, range={-2.5,2.5}, width=7.5cm, height=4.5cm, theme=sgk-vietnam}",
              "previewLatex": "\\texttt{\\textbackslash CalcDraw}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calclegend-99",
              "groupId": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
              "name": "\\CalcLegend",
              "title": "CalcLegend (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ đường gióng cực trị xuống $Ox, Oy$ và hộp chú giải theo Theme",
              "definition": "\\NewDocumentCommand \\CalcLegend { O{north~east} m }\n  { \\fastcalc_tikz_legend:nn {#1} {#2} }\n\n% ---- Subplots grid helper (Wave 4) ------------------------------------------\n\\int_new:N \\l__fastcalc_sp_cols_int\n\\int_new:N \\l__fastcalc_sp_idx_int\n\\keys_define:nn { fastcalc / subplots }\n  {\n    cols .int_set:N = \\l__fastcalc_sp_cols_int ,\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcLegend."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_tikz_legend:nn",
                  "targetId": "func-compute-int-fastcalc-tikz-legend-nn-123",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcLegend",
                "parameters": []
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n  \\CalcLegend[north east]{$f(x)=x^3-3x$}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcLegend}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawsubplots-100",
              "groupId": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
              "name": "\\CalcDrawSubplots",
              "title": "CalcDrawSubplots (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Sắp xếp lưới nhiều đồ thị đồng bộ",
              "definition": "\\NewDocumentCommand \\CalcDrawSubplots { O{} +m }\n  {\n    \\int_set:Nn \\l__fastcalc_sp_cols_int { 2 }\n    \\tl_if_blank:nF {#1} { \\keys_set:nn { fastcalc / subplots } {#1} }\n    \\int_zero:N \\l__fastcalc_sp_idx_int\n    \\par\\noindent\n    \\tl_map_inline:nn {#2}\n      {\n        \\int_incr:N \\l__fastcalc_sp_idx_int\n        \\begin{minipage}[t]{ \\fp_to_decimal:n { 0.96 / \\l__fastcalc_sp_cols_int } \\textwidth }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawSubplots."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\CalcDrawSubplots",
                "parameters": []
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcNewFunction{g}[expr={x^2 - 1}]\n\\CalcDrawSubplots[cols=2]{{\\CalcDraw{funcs={f}, range={-2,2}, width=5.2cm, height=3.6cm, theme=sgk-vietnam}}{\\CalcDraw{funcs={g}, range={-2,2}, width=5.2cm, height=3.6cm, theme=cornell-pastel}}}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawSubplots}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcviewport-103",
              "groupId": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
              "name": "\\CalcViewport",
              "title": "CalcViewport (drivers/fastcalc-viewport.code.tex)",
              "summary": "Auto-scaling khung width x height (cm) & Nice Ticks (auto/pi)",
              "definition": "\\NewDocumentCommand \\CalcViewport { m }\n  {\n    \\fastcalc_vp_reset:\n    \\keys_set:nn { fastcalc / viewport } {#1}\n    \\fastcalc_vp_finalize:\n  }\n\n\\NewDocumentCommand \\CalcViewportFit { m O{} }\n  {\n    \\fastcalc_vp_reset:",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcViewport."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_vp_reset:",
                  "targetId": "func-compute-int-fastcalc-vp-reset-132",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_vp_finalize:",
                  "targetId": "func-compute-int-fastcalc-vp-finalize-134",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcViewport{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\begin{tikzpicture}\n  \\CalcViewport{xmin=-2, xmax=2, ymin=-3, ymax=3, width=6.5cm, height=4cm}\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcViewport}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-viewport.code.tex"
            },
            {
              "id": "func-compute-cmd-calcviewportfit-104",
              "groupId": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
              "name": "\\CalcViewportFit",
              "title": "CalcViewportFit (drivers/fastcalc-viewport.code.tex)",
              "summary": "Auto-scaling khung width x height (cm) & Nice Ticks (auto/pi)",
              "definition": "\\NewDocumentCommand \\CalcViewportFit { m O{} }\n  {\n    \\fastcalc_vp_reset:\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_vp_scan_curve:N \\l__fastcalc_user_cur_prop }\n    \\tl_if_blank:nF {#2} { \\keys_set:nn { fastcalc / viewport } {#2} }\n    \\fastcalc_vp_finalize:\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcViewportFit."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_vp_reset:",
                  "targetId": "func-compute-int-fastcalc-vp-reset-132",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_vp_scan_curve:N",
                  "targetId": "func-compute-int-fastcalc-vp-scan-curve-n-133",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_vp_finalize:",
                  "targetId": "func-compute-int-fastcalc-vp-finalize-134",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcViewportFit{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2.5,2.5}, samples=40]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcViewportFit}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-viewport.code.tex"
            },
            {
              "id": "func-compute-cmd-calcdrawaxes-105",
              "groupId": "func-compute-grp-7-ve-tong-hop-khung-nhin-he-truc",
              "name": "\\CalcDrawAxes",
              "title": "CalcDrawAxes (drivers/fastcalc-viewport.code.tex)",
              "summary": "Vẽ lưới tọa độ, trục $Ox/Oy$, và vạch chia theo viewport hiện hành",
              "definition": "\\NewDocumentCommand \\CalcDrawAxes { }\n  { \\fastcalc_vp_draw_axes: }\n\n% --- Canonical Option A aliases (design-013 N1) ---\n\n\\ExplSyntaxOff\n\\endinput",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawAxes."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_vp_draw_axes:",
                  "targetId": "func-compute-int-fastcalc-vp-draw-axes-135",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawAxes",
                "parameters": []
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawAxes}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-viewport.code.tex"
            }
          ]
        },
        {
          "id": "func-compute-grp-8-ve-duong-cong-tiem-can-tiep-tuyen",
          "name": "8. Vẽ Đường cong, Tiệm cận & Tiếp tuyến",
          "description": "Nhóm lệnh 8. Vẽ Đường cong, Tiệm cận & Tiếp tuyến thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcdrawcurves-88",
              "groupId": "func-compute-grp-8-ve-duong-cong-tiem-can-tiep-tuyen",
              "name": "\\CalcDrawCurves",
              "title": "CalcDrawCurves (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ toàn bộ các nhánh đồ thị từ kết quả CurvePath",
              "definition": "\\NewDocumentCommand \\CalcDrawCurves { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_curves:Nn \\l__fastcalc_user_cur_prop {#2} }\n  }\n\\NewDocumentCommand \\CalcDrawRegion { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawCurves."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_curves:Nn",
                  "targetId": "func-compute-int-fastcalc-tikz-curves-nn-108",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawCurves{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawCurves}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawasymptotes-93",
              "groupId": "func-compute-grp-8-ve-duong-cong-tiem-can-tiep-tuyen",
              "name": "\\CalcDrawAsymptotes",
              "title": "CalcDrawAsymptotes (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ tiệm cận đứng/ngang/xiên tự động cắt theo khung (Liang-Barsky)",
              "definition": "\\NewDocumentCommand \\CalcDrawAsymptotes { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_asymptotes:Nnn \\l__fastcalc_user_cur_prop {#2} {#3} }\n  }\n\\NewDocumentCommand \\CalcDrawTangents { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawAsymptotes."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_asymptotes:Nnn",
                  "targetId": "func-compute-int-fastcalc-tikz-asymptotes-nnn-114",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawAsymptotes{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{r}[expr={(2*x+1)/(x-1)}]\n\\CalcGetCurvePath{cp}[func=r, range={-3,5}, samples=50, y-clip=6]\n\\CalcGetAsymptotes{asym}[func=r]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawAsymptotes{asym}[xmin=-3, xmax=5, ymin=-6, ymax=6]{dashed, red}\n  \\CalcDrawCurves{cp}[thick, blue]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawAsymptotes}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawtangents-94",
              "groupId": "func-compute-grp-8-ve-duong-cong-tiem-can-tiep-tuyen",
              "name": "\\CalcDrawTangents",
              "title": "CalcDrawTangents (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ tiếp tuyến cắt theo khung, tùy chọn chấm tiếp điểm (dot)",
              "definition": "\\NewDocumentCommand \\CalcDrawTangents { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_tangents:Nnn \\l__fastcalc_user_cur_prop {#2} {#3} }\n  }\n\\NewDocumentCommand \\CalcDrawLabelPoints { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawTangents."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_tangents:Nnn",
                  "targetId": "func-compute-int-fastcalc-tikz-tangents-nnn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawTangents{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\CalcGetTangents{tan}[func=f, at={0}]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n  \\CalcDrawTangents{tan}[xmin=-2, xmax=2, ymin=-3, ymax=3]{thick, red}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawTangents}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-9-ve-diem-nhan-duong-giong",
          "name": "9. Vẽ Điểm, Nhãn & Đường gióng",
          "description": "Nhóm lệnh 9. Vẽ Điểm, Nhãn & Đường gióng thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcdrawspecialpoints-92",
              "groupId": "func-compute-grp-9-ve-diem-nhan-duong-giong",
              "name": "\\CalcDrawSpecialPoints",
              "title": "CalcDrawSpecialPoints (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Đánh dấu điểm cực trị, nghiệm, điểm uốn từ SpecialPoints",
              "definition": "\\NewDocumentCommand \\CalcDrawSpecialPoints { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_special_points:Nn \\l__fastcalc_user_cur_prop {#2} }\n  }\n\\NewDocumentCommand \\CalcDrawAsymptotes { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawSpecialPoints."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_special_points:Nn",
                  "targetId": "func-compute-int-fastcalc-tikz-special-points-nn-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawSpecialPoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\CalcGetSpecialPoints{sp}[func=f]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n  \\CalcDrawSpecialPoints{sp}[fill=red]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawSpecialPoints}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawlabelpoints-95",
              "groupId": "func-compute-grp-9-ve-diem-nhan-duong-giong",
              "name": "\\CalcDrawLabelPoints",
              "title": "CalcDrawLabelPoints (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Tự động gán nhãn cực trị/nghiệm/điểm uốn kèm chọn vị trí tránh đè",
              "definition": "\\NewDocumentCommand \\CalcDrawLabelPoints { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_label_points:Nnn \\l__fastcalc_user_cur_prop {#2} {#3} }\n  }\n\n% ---------------------------------------------------------------------------\n% High-Level One-Liner: \\CalcDraw{...} (plan-004 Phase 3)\n% ---------------------------------------------------------------------------",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawLabelPoints."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_label_points:Nnn",
                  "targetId": "func-compute-int-fastcalc-tikz-label-points-nnn-116",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawLabelPoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\CalcGetSpecialPoints{sp}[func=f]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n  \\CalcDrawLabelPoints{sp}{black}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawLabelPoints}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawendpoints-97",
              "groupId": "func-compute-grp-9-ve-diem-nhan-duong-giong",
              "name": "\\CalcDrawEndpoints",
              "title": "CalcDrawEndpoints (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ chấm đặc/rỗng tại đầu mút nhánh của hàm nhiều công thức",
              "definition": "\\NewDocumentCommand \\CalcDrawEndpoints { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_endpoints:Nnn \\l__fastcalc_user_cur_prop {#2} {#3} }\n  }\n\n% ---- Projections: perpendicular dashed guides from extrema to axes (Wave 2) --\n\\cs_new_protected:Npn \\__fastcalc_tk_proj_one:n #1\n  {",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawEndpoints."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_endpoints:Nnn",
                  "targetId": "func-compute-int-fastcalc-tikz-endpoints-nnn-120",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_tk_proj_one:n",
                  "targetId": "func-compute-int-fastcalc-tk-proj-one-n-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawEndpoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-1.5,1.5}, samples=30]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n  \\CalcDrawEndpoints{cp}{fill=blue}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawEndpoints}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawprojections-98",
              "groupId": "func-compute-grp-9-ve-diem-nhan-duong-giong",
              "name": "\\CalcDrawProjections",
              "title": "CalcDrawProjections (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ đường gióng cực trị xuống $Ox, Oy$ và hộp chú giải theo Theme",
              "definition": "\\NewDocumentCommand \\CalcDrawProjections { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_projections:Nnn \\l__fastcalc_user_cur_prop {#2} {#3} }\n  }\n\n% ---- Legend: compact theme-synced legend box (Wave 2) ------------------------\n\\cs_new_protected:Npn \\fastcalc_tikz_legend:nn #1#2\n  {",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawProjections."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_projections:Nnn",
                  "targetId": "func-compute-int-fastcalc-tikz-projections-nnn-122",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_legend:nn",
                  "targetId": "func-compute-int-fastcalc-tikz-legend-nn-123",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawProjections{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetCurvePath{cp}[func=f, range={-2,2}, samples=40]\n\\CalcGetSpecialPoints{sp}[func=f]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n  \\CalcDrawProjections{sp}{dashed, gray}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawProjections}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-10-ve-mien-tich-phan-ode-khoi-3d",
          "name": "10. Vẽ Miền Tích phân, ODE & Khối 3D",
          "description": "Nhóm lệnh 10. Vẽ Miền Tích phân, ODE & Khối 3D thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcdrawsolid-82",
              "groupId": "func-compute-grp-10-ve-mien-tich-phan-ode-khoi-3d",
              "name": "\\CalcDrawSolid",
              "title": "CalcDrawSolid (drivers/fastcalc-projection-driver.sty)",
              "summary": "Vẽ khối tròn xoay 3D một chạm và mặt cong $z=f(x,y)$",
              "definition": "\\NewDocumentCommand \\CalcDrawSolid { m O{} }\n  {\n    \\tl_set:Nn \\l__fastcalc_pj_ang_tl { 45 }\n    \\tl_set:Nn \\l__fastcalc_pj_dep_tl { 0.5 }\n    \\tl_set:Nn \\l__fastcalc_pj_scl_tl { 1 }\n    \\tl_set:Nn \\l__fastcalc_pj_col_tl { blue!70!black }\n    \\tl_if_blank:nF {#2} { \\keys_set:nn { fastcalc / solid3d } {#2} }\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawSolid."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawSolid{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={sqrt(x)}]\n\\CalcGetSolid{sol}[outer=u, axis={y=0}, from=0, to=4, sections=6]\n\\CalcDrawSolid{sol}[azimuth=40, elevation=0.45, scale=0.85]",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawSolid}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-projection-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawsurface-83",
              "groupId": "func-compute-grp-10-ve-mien-tich-phan-ode-khoi-3d",
              "name": "\\CalcDrawSurface",
              "title": "CalcDrawSurface (drivers/fastcalc-projection-driver.sty)",
              "summary": "Vẽ khối tròn xoay 3D một chạm và mặt cong $z=f(x,y)$",
              "definition": "\\NewDocumentCommand \\CalcDrawSurface { m }\n  {\n    \\tl_set:Nn  \\l__fastcalc_sf_expr_tl { x^2 - y^2 }\n    \\fp_set:Nn  \\l__fastcalc_sf_xa_fp { -1.5 }\n    \\fp_set:Nn  \\l__fastcalc_sf_xb_fp { 1.5 }\n    \\fp_set:Nn  \\l__fastcalc_sf_ya_fp { -1.5 }\n    \\fp_set:Nn  \\l__fastcalc_sf_yb_fp { 1.5 }\n    \\int_set:Nn \\l__fastcalc_sf_n_int { 10 }\n    \\tl_set:Nn  \\l__fastcalc_sf_col_tl { blue!65!black }\n    \\tl_set:Nn  \\l__fastcalc_sf_scl_tl { 1 }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawSurface."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\CalcDrawSurface{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcDrawSurface{expr={x^2 - y^2}, grid=5, scale=0.6}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawSurface}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-projection-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawregion-89",
              "groupId": "func-compute-grp-10-ve-mien-tich-phan-ode-khoi-3d",
              "name": "\\CalcDrawRegion",
              "title": "CalcDrawRegion (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Tô miền diện tích hình phẳng từ kết quả Area",
              "definition": "\\NewDocumentCommand \\CalcDrawRegion { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_region:Nn \\l__fastcalc_user_cur_prop {#2} }\n  }\n\\NewDocumentCommand \\CalcDrawRiemann { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawRegion."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_region:Nn",
                  "targetId": "func-compute-int-fastcalc-tikz-region-nn-109",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawRegion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={4-x^2}]\n\\CalcGetCurvePath{cp}[func=u, range={-2.5,2.5}, samples=40]\n\\CalcGetArea{reg}[upper=u, from=-2, to=2]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawRegion{reg}[fill=blue!20]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawRegion}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawriemann-90",
              "groupId": "func-compute-grp-10-ve-mien-tich-phan-ode-khoi-3d",
              "name": "\\CalcDrawRiemann",
              "title": "CalcDrawRiemann (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ các hình chữ nhật/hình thang từ kết quả Riemann",
              "definition": "\\NewDocumentCommand \\CalcDrawRiemann { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_riemann:Nn \\l__fastcalc_user_cur_prop {#2} }\n  }\n\\NewDocumentCommand \\CalcDrawODE { m O{} O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawRiemann."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_riemann:Nn",
                  "targetId": "func-compute-int-fastcalc-tikz-riemann-nn-110",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawRiemann{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={x^2}]\n\\CalcGetCurvePath{cp}[func=u, range={0,2.5}, samples=30]\n\\CalcGetRiemann{riem}[func=u, from=0, to=2, n=4, method=midpoint]\n\\begin{tikzpicture}\n  \\CalcViewportFit{cp}[width=6.5cm, height=4cm]\n  \\CalcDrawRiemann{riem}[fill=teal!25, draw=teal]\n  \\CalcDrawAxes\n  \\CalcDrawCurves{cp}[thick, blue]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawRiemann}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcdrawode-91",
              "groupId": "func-compute-grp-10-ve-mien-tich-phan-ode-khoi-3d",
              "name": "\\CalcDrawODE",
              "title": "CalcDrawODE (drivers/fastcalc-tikz-driver.sty)",
              "summary": "Vẽ đường nghiệm Euler/RK4 và lưới trường hướng từ ODE",
              "definition": "\\NewDocumentCommand \\CalcDrawODE { m O{} O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_tikz_ode:Nnn \\l__fastcalc_user_cur_prop {#2} {#3} }\n  }\n\\NewDocumentCommand \\CalcDrawSpecialPoints { m O{} }\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDrawODE."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tikz_ode:Nnn",
                  "targetId": "func-compute-int-fastcalc-tikz-ode-nnn-111",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDrawODE{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{odefn}[expr={x - y}]\n\\CalcGetODE{ode}[func=odefn, x0=0, y0=1, step=0.25, steps=8, range={-1,2}, field={-1,2,8,8}]\n\\begin{tikzpicture}\n  \\CalcViewport{xmin=-1, xmax=2, ymin=-1, ymax=3, width=6.5cm, height=4cm}\n  \\CalcDrawAxes\n  \\CalcDrawODE{ode}[thick, blue][gray]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash CalcDrawODE}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-11-bang-bien-thien",
          "name": "11. Bảng Biến Thiên",
          "description": "Nhóm lệnh 11. Bảng Biến Thiên thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calctkztab-101",
              "groupId": "func-compute-grp-11-bang-bien-thien",
              "name": "\\CalcTkzTab",
              "title": "CalcTkzTab (drivers/fastcalc-tkztab-driver.sty)",
              "summary": "Vẽ bảng biến thiên hoàn chỉnh bằng tkz-tab",
              "definition": "\\NewDocumentCommand \\CalcTkzTab { O{} m }\n  { \\__fastcalc_user_tkztab:nn {#1} {#2} }\n\n% ---- Wave 2 (plan-006): TkzTab Theme & 2-row Sign Table ---------------------\n\\tl_new:N \\g__fastcalc_tkz_theme_tl\n\\tl_gset:Nn \\g__fastcalc_tkz_theme_tl { sgk_bw }\n\\cs_new_protected:Npn \\__fastcalc_tkz_set_theme:n #1\n  {\n    \\cs_if_exist:NTF \\__fastcalc_std_norm_theme:nN\n      { \\__fastcalc_std_norm_theme:nN {#1} \\l_tmpa_tl \\tl_gset_eq:NN \\g__fastcalc_tkz_theme_tl \\l_tmpa_tl }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcTkzTab."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_tkztab:nn",
                  "targetId": "func-compute-int-fastcalc-user-tkztab-nn-127",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_tkz_set_theme:n",
                  "targetId": "func-compute-int-fastcalc-tkz-set-theme-n-128",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_std_norm_theme:nN",
                  "targetId": "func-compute-int-fastcalc-std-norm-theme-nn-102",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcTkzTab",
                "parameters": []
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetVariationTable{vt}[func=f]\n\\CalcTkzTab{vt}",
              "previewLatex": "\\texttt{\\textbackslash CalcTkzTab}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tkztab-driver.sty"
            },
            {
              "id": "func-compute-cmd-calctkztabsign-102",
              "groupId": "func-compute-grp-11-bang-bien-thien",
              "name": "\\CalcTkzTabSign",
              "title": "CalcTkzTabSign (drivers/fastcalc-tkztab-driver.sty)",
              "summary": "Dựng bảng xét dấu 2 dòng gọn nhẹ cho lớp 10 (đồng bộ theme từ \\CalcTheme)",
              "definition": "\\NewDocumentCommand \\CalcTkzTabSign { O{} m }\n  {\n    \\__fastcalc_tkz_resolve_payload:n {#2}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\fastcalc_tkztab_build:N \\l__fastcalc_user_cur_prop\n        \\begin{tikzpicture}\n          \\__fastcalc_tkz_sign_init:nV {#1} \\g_fastcalc_tkz_x_tl\n          \\exp_args:NV \\tkzTabLine \\g_fastcalc_tkz_line_tl\n        \\end{tikzpicture}",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcTkzTabSign."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_tkz_resolve_payload:n",
                  "targetId": "func-compute-int-fastcalc-tkz-resolve-payload-n-126",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_tkztab_build:N",
                  "targetId": "func-compute-int-fastcalc-tkztab-build-n-125",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_tkz_sign_init:nV",
                  "targetId": "func-compute-int-fastcalc-tkz-sign-init-nv-130",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcTkzTabSign",
                "parameters": []
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetVariationTable{vt}[func=f]\n\\CalcTkzTabSign{vt}",
              "previewLatex": "\\texttt{\\textbackslash CalcTkzTabSign}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-tkztab-driver.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-12-chieu-3d",
          "name": "12. Chiếu 3D",
          "description": "Nhóm lệnh 12. Chiếu 3D thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcprojectionbuild-79",
              "groupId": "func-compute-grp-12-chieu-3d",
              "name": "\\CalcProjectionBuild",
              "title": "CalcProjectionBuild (drivers/fastcalc-projection-driver.sty)",
              "summary": "Chiếu khối tròn xoay từ kết quả Solid theo góc và độ sâu",
              "definition": "\\cs_new_protected:Npn \\CalcProjectionBuild #1#2#3\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_projection_build:Nnn \\l__fastcalc_user_cur_prop {#2} {#3} }\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcProjectionBuild."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_projection_build:Nnn",
                  "targetId": "func-compute-int-fastcalc-projection-build-nnn-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcProjectionBuild{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={sqrt(x)}]\n\\CalcGetSolid{sol}[outer=u, axis={y=0}, from=0, to=4, sections=5]\n\\CalcProjectionBuild{sol}{45}{0.5}\n\\CalcDrawSolid{sol}[azimuth=45, elevation=0.5, scale=0.8]",
              "previewLatex": "\\texttt{\\textbackslash CalcProjectionBuild}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-projection-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcprojectionmapellipses-80",
              "groupId": "func-compute-grp-12-chieu-3d",
              "name": "\\CalcProjectionMapEllipses",
              "title": "CalcProjectionMapEllipses (drivers/fastcalc-projection-driver.sty)",
              "summary": "Lặp qua từng elip lát cắt đã chiếu để vẽ",
              "definition": "\\cs_new_protected:Npn \\CalcProjectionMapEllipses #1\n  {\n    \\group_begin:\n      \\__fastcalc_user_defbody_ii:Nn \\__fastcalc_user_body:nn {#1}\n      \\seq_map_inline:Nn \\g_fastcalc_proj_ellipse_seq { \\__fastcalc_user_body:nn ##1 }\n    \\group_end:",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcProjectionMapEllipses."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_defbody_ii:Nn",
                  "targetId": "func-compute-int-fastcalc-user-defbody-ii-nn-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcProjectionMapEllipses{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={sqrt(x)}]\n\\CalcGetSolid{sol}[outer=u, axis={y=0}, from=0, to=4, sections=5]\n\\CalcDrawSolid{sol}[azimuth=40, elevation=0.45, scale=0.8]",
              "previewLatex": "\\texttt{\\textbackslash CalcProjectionMapEllipses}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-projection-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcprojectionmapoutline-81",
              "groupId": "func-compute-grp-12-chieu-3d",
              "name": "\\CalcProjectionMapOutline",
              "title": "CalcProjectionMapOutline (drivers/fastcalc-projection-driver.sty)",
              "summary": "Lặp qua hai đường bao trên/dưới đã chiếu để vẽ",
              "definition": "\\cs_new_protected:Npn \\CalcProjectionMapOutline #1\n  {\n    \\group_begin:\n      \\__fastcalc_user_defbody_ii:Nn \\__fastcalc_user_body:nn {#1}\n      \\seq_map_inline:Nn \\g_fastcalc_proj_outline_seq { \\__fastcalc_user_body:nn ##1 }\n    \\group_end:",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcProjectionMapOutline."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_defbody_ii:Nn",
                  "targetId": "func-compute-int-fastcalc-user-defbody-ii-nn-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcProjectionMapOutline{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{u}[expr={sqrt(x)}]\n\\CalcGetSolid{sol}[outer=u, axis={y=0}, from=0, to=4, sections=5]\n\\CalcDrawSolid{sol}[azimuth=40, elevation=0.45, scale=0.8]",
              "previewLatex": "\\texttt{\\textbackslash CalcProjectionMapOutline}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-projection-driver.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-13-xuat-json",
          "name": "13. Xuất JSON",
          "description": "Nhóm lệnh 13. Xuất JSON thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcjsonencode-76",
              "groupId": "func-compute-grp-13-xuat-json",
              "name": "\\CalcJsonEncode",
              "title": "CalcJsonEncode (drivers/fastcalc-json-driver.sty)",
              "summary": "Mã hóa gói kết quả thành chuỗi JSON",
              "definition": "\\NewDocumentCommand \\CalcJsonEncode { s m !o }\n  {\n    \\__fastcalc_user_fetch:n {#2}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\fastcalc_json_encode:NN \\l__fastcalc_user_cur_prop \\l__fastcalc_user_val_tl\n        \\IfNoValueTF {#3}\n          { \\begingroup \\ttfamily \\tl_use:N \\l__fastcalc_user_val_tl \\endgroup }\n          { \\__fastcalc_user_emit:nn {#1} {#3} }\n      }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcJsonEncode."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_json_encode:NN",
                  "targetId": "func-compute-int-fastcalc-json-encode-nn-97",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_user_emit:nn",
                  "targetId": "func-compute-int-fastcalc-user-emit-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcJsonEncode*{<id/arg>}[<keys>]",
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
                  },
                  {
                    "token": "[<keys>]",
                    "required": false,
                    "description": "Danh sách khóa tùy chọn l3keys (chuẩn kebab-case) hoặc biến nhận kết quả [into=\\macro]."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\n\\texttt{\\CalcJsonEncode{opt}}",
              "previewLatex": "\\texttt{\\textbackslash CalcJsonEncode}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-json-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcjsonwrite-77",
              "groupId": "func-compute-grp-13-xuat-json",
              "name": "\\CalcJsonWrite",
              "title": "CalcJsonWrite (drivers/fastcalc-json-driver.sty)",
              "summary": "Ghi chuỗi JSON của ra tệp",
              "definition": "\\cs_new_protected:Npn \\CalcJsonWrite #1#2\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      { \\fastcalc_json_write:Nn \\l__fastcalc_user_cur_prop {#2} }\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcJsonWrite."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_user_fetch:n",
                  "targetId": "func-compute-int-fastcalc-user-fetch-n-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_json_write:Nn",
                  "targetId": "func-compute-int-fastcalc-json-write-nn-98",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcJsonWrite{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetOptimum{opt}[func=f, range={-2,2}]\n\\CalcJsonWrite{opt}{opt.json}\nĐã ghi JSON ra tệp \\texttt{opt.json}.",
              "previewLatex": "\\texttt{\\textbackslash CalcJsonWrite}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-json-driver.sty"
            },
            {
              "id": "func-compute-cmd-calcjsonexportall-78",
              "groupId": "func-compute-grp-13-xuat-json",
              "name": "\\CalcJsonExportAll",
              "title": "CalcJsonExportAll (drivers/fastcalc-json-driver.sty)",
              "summary": "Xuất toàn bộ đối tượng đã khai báo trong tài liệu ra tệp JSON",
              "definition": "\\NewDocumentCommand \\CalcJsonExportAll { m }\n  {\n    \\tl_clear:N \\l__fastcalc_oj_acc_tl\n    \\tl_clear:N \\l__fastcalc_oj_sep_tl\n    \\seq_map_inline:Nn \\g__fastcalc_registry_seq\n      {\n        \\__fastcalc_oj_escape:nN {##1} \\l__fastcalc_oj_key_tl\n        \\__fastcalc_oj_escape:eN { \\__fastcalc_store_item:nn {##1} { kind } } \\l__fastcalc_oj_tmp_tl\n        \\tl_put_right:Ne \\l__fastcalc_oj_acc_tl\n          { \\l__fastcalc_oj_sep_tl \\exp_not:V \\l__fastcalc_oj_key_tl : \\exp_not:V \\l__fastcalc_oj_tmp_tl }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcJsonExportAll."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_store_item:nn",
                  "targetId": "func-compute-int-fastcalc-store-item-nn-68",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcJsonExportAll{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcGetSummary{sum}[func=f]\n\\texttt{\\CalcJsonEncode{sum}}",
              "previewLatex": "\\texttt{\\textbackslash CalcJsonExportAll}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-json-driver.sty"
            }
          ]
        },
        {
          "id": "func-compute-grp-14-he-thong-theme",
          "name": "14. Hệ thống Theme",
          "description": "Nhóm lệnh 14. Hệ thống Theme thuộc gói fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-cmd-calcthemestyle-84",
              "groupId": "func-compute-grp-14-he-thong-theme",
              "name": "\\CalcThemeStyle",
              "title": "CalcThemeStyle (drivers/fastcalc-themes.code.tex)",
              "summary": "Lệnh expandable trả về chuỗi style TikZ của trong theme hiện hành",
              "definition": "\\NewExpandableDocumentCommand \\CalcThemeStyle { m }\n  {\n    \\tl_if_exist:cTF { g__fastcalc_th_slot/\\l__fastcalc_cur_theme_tl/\\__fastcalc_th_norm_slot:n {#1}_tl }\n      { \\exp_not:v { g__fastcalc_th_slot/\\l__fastcalc_cur_theme_tl/\\__fastcalc_th_norm_slot:n {#1}_tl } }\n      {\n        \\tl_if_exist:cT { g__fastcalc_th_slot/sgk-vietnam/\\__fastcalc_th_norm_slot:n {#1}_tl }\n          { \\exp_not:v { g__fastcalc_th_slot/sgk-vietnam/\\__fastcalc_th_norm_slot:n {#1}_tl } }\n      }\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_th_norm_slot:n",
                  "targetId": "func-compute-int-fastcalc-th-norm-slot-n-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcTheme{sgk-vietnam}\nStyle: \\texttt{\\CalcThemeStyle{primary}}",
              "previewLatex": "\\texttt{\\textbackslash CalcThemeStyle}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-themes.code.tex"
            },
            {
              "id": "func-compute-cmd-calctheme-85",
              "groupId": "func-compute-grp-14-he-thong-theme",
              "name": "\\CalcTheme",
              "title": "CalcTheme (drivers/fastcalc-themes.code.tex)",
              "summary": "Kích hoạt theme chuẩn (cục bộ hoặc toàn cục *)",
              "definition": "\\NewDocumentCommand \\CalcTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\__fastcalc_std_norm_theme:nN {#2} \\l_tmpa_tl\n        \\__fastcalc_std_set_global_theme:V \\l_tmpa_tl\n      }\n      { \\fastcalc_set_theme:n {#2} }\n  }",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastcalc_std_norm_theme:nN",
                  "targetId": "func-compute-int-fastcalc-std-norm-theme-nn-102",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastcalc_set_theme:n",
                  "targetId": "func-compute-int-fastcalc-set-theme-n-104",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcTheme*{<id/arg>}",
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
              "exampleCode": "\\CalcTheme{cornell-pastel}\n\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcDraw{funcs={f}, range={-2.5,2.5}, width=7cm, height=4.2cm}",
              "previewLatex": "\\texttt{\\textbackslash CalcTheme}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-themes.code.tex"
            },
            {
              "id": "func-compute-cmd-calcdefinetheme-86",
              "groupId": "func-compute-grp-14-he-thong-theme",
              "name": "\\CalcDefineTheme",
              "title": "CalcDefineTheme (drivers/fastcalc-themes.code.tex)",
              "summary": "Định nghĩa theme mới (kế thừa từ , mặc định sgk-vietnam)",
              "definition": "\\NewDocumentCommand \\CalcDefineTheme { m O{sgk-vietnam} m }\n  {\n    \\fastcalc_define_theme_with_base:nnn {#1} {#2} {#3}\n    \\__fastcalc_std_norm_theme:nN {#2} \\l_tmpb_tl\n    \\prop_gput:Nxx \\g__fastcalc_themes_prop { #1.base } { \\l_tmpb_tl }\n  }\n\n% --- Canonical Option A aliases (design-013 N1) & design-015 T2 ---",
              "packages": [
                {
                  "name": "fastcalc",
                  "purpose": "Gói chính cung cấp lệnh \\CalcDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastcalc_define_theme_with_base:nnn",
                  "targetId": "func-compute-int-fastcalc-define-theme-with-base-nnn-106",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastcalc_std_norm_theme:nN",
                  "targetId": "func-compute-int-fastcalc-std-norm-theme-nn-102",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\CalcDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\CalcDefineTheme{custom_test}{grid={dotted, gray}}\n\\CalcTheme{custom_test}\n\\CalcNewFunction{f}[expr={x^3 - 3*x}]\n\\CalcDraw{funcs={f}, range={-2.5,2.5}, width=7cm, height=4.2cm}",
              "previewLatex": "\\texttt{\\textbackslash CalcDefineTheme}\\;(\\text{gói }\\texttt{fastcalc.sty})",
              "exampleCaption": "Khai báo tại drivers/fastcalc-themes.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của FuncCompute.",
      "groups": [
        {
          "id": "func-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong FuncCompute/src/ và FuncCompute/drivers/.",
          "commands": [
            {
              "id": "func-compute-int-fastcalc-get-variation-table-nn-3",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_variation_table:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_variation_table:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_variation_table:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\bool_set_true:N \\l__fastcalc_api_trig_bool\n    \\__fastcalc_api_have_func:TF\n      {\n        \\__fastcalc_ex_variation:eeeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_a_tl } { \\l__fastcalc_api_b_tl }\n          { \\bool_if:NTF \\l__fastcalc_api_conc_bool { true } { false } } #2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_variation_table:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_variation_table:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_variation\\_table:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-domain-nn-4",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_domain:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_domain:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_domain:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      { \\__fastcalc_ex_domain:eeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_a_tl } { \\l__fastcalc_api_b_tl } #2 }\n      { \\__fastcalc_api_fail:N #2 }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_ex_domain:nnnN { eeeN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_domain:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_domain:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_domain:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-asymptotes-nn-5",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_asymptotes:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_asymptotes:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_asymptotes:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      { \\__fastcalc_ex_asymptotes:eeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_a_tl } { \\l__fastcalc_api_b_tl } #2 }\n      { \\__fastcalc_api_fail:N #2 }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_ex_asymptotes:nnnN { eeeN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_asymptotes:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_asymptotes:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_asymptotes:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-special-points-nn-6",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_special_points:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_special_points:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_special_points:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\bool_set_true:N \\l__fastcalc_api_trig_bool\n    \\__fastcalc_api_have_func:TF\n      {\n        \\__fastcalc_ex_special:eeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_a_tl } { \\l__fastcalc_api_b_tl } #2\n        \\tl_if_empty:NF \\l__fastcalc_api_with_tl { \\__fastcalc_api_intersections:N #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_special_points:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_special_points:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_special\\_points:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-value-table-nn-7",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_value_table:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_value_table:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_value_table:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\clist_if_empty:NTF \\l__fastcalc_api_xlist_clist\n          {\n            \\__fastcalc_ex_valtable_range:eeeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_from_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_value_table:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_value_table:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_value\\_table:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-curve-path-nn-8",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_curve_path:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_curve_path:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_curve_path:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\tl_if_in:NnTF \\l__fastcalc_api_func_tl { , }\n          {\n            \\__fastcalc_ex_curves:eeeeeeN { \\l__fastcalc_api_func_tl } { \\__fastcalc_api_curve_a: } { \\__fastcalc_api_curve_b: }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_curve_path:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_curve_path:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_curve\\_path:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-parametric-analysis-nn-9",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_parametric_analysis:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_parametric_analysis:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_parametric_analysis:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\__fastcalc_ex_param:eeeeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_a_tl } { \\l__fastcalc_api_b_tl }\n          { \\l__fastcalc_api_alpha_tl } { \\l__fastcalc_api_beta_tl } #2\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_parametric_analysis:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_parametric_analysis:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_parametric\\_analysis:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-query-solutions-at-nnn-10",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_query_solutions_at:nnN",
              "title": "Hàm lõi expl3: \\fastcalc_query_solutions_at:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_query_solutions_at:nnN #1#2#3\n  {\n    \\__fastcalc_ex_query:nnnnnnN {#1} { -infinity } { +infinity } { 1 } { 0 } {#2} \\l__fastcalc_api_q_tl\n    \\int_set:Nn #3 { \\l__fastcalc_api_q_tl }\n  }\n\\tl_new:N \\l__fastcalc_api_q_tl\n\n\\cs_new_protected:Npn \\fastcalc_get_tangents:nN #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_query_solutions_at:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_query_solutions_at:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_query\\_solutions\\_at:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-tangents-nn-11",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_tangents:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_tangents:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_tangents:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\tl_if_empty:NF \\l__fastcalc_api_at_tl\n          { \\__fastcalc_ex_tangent_at:eeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_at_tl } #2 }\n        \\bool_lazy_and:nnT",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_tangents:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_tangents:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_tangents:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-line-relation-nn-12",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_line_relation:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_line_relation:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_line_relation:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\bool_lazy_or:nnTF { \\tl_if_empty_p:N \\l__fastcalc_api_func_tl } { \\tl_if_empty_p:N \\l__fastcalc_api_second_tl }\n      {\n        \\msg_error:nnnn { fastcalc } { missing-key } { first , second } { line_relation }\n        \\__fastcalc_api_fail:N #2\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_line_relation:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_line_relation:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_line\\_relation:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-summary-nn-13",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_summary:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_summary:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_summary:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      { \\__fastcalc_ex_summary:eeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_a_tl } { \\l__fastcalc_api_b_tl } #2 }\n      { \\__fastcalc_api_fail:N #2 }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_ex_summary:nnnN { eeeN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_summary:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_summary:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_summary:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-optimum-nn-14",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_optimum:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_optimum:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_optimum:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\bool_set_true:N \\l__fastcalc_api_trig_bool\n    \\__fastcalc_api_have_func:TF\n      {\n        \\tl_set:Nn \\l__fastcalc_api_ca_tl { false }\n        \\tl_set:Nn \\l__fastcalc_api_cb_tl { false }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_optimum:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_optimum:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_optimum:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-area-nn-15",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_area:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_area:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_area:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\tl_if_empty:NTF \\l__fastcalc_api_upper_tl\n      {\n        \\msg_error:nnnn { fastcalc } { missing-key } { upper } { area }\n        \\__fastcalc_api_fail:N #2\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_area:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_area:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_area:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-solid-nn-16",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_solid:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_solid:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_solid:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\tl_if_empty:NTF \\l__fastcalc_api_outer_tl\n      {\n        \\msg_error:nnnn { fastcalc } { missing-key } { outer } { solid }\n        \\__fastcalc_api_fail:N #2\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_solid:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_solid:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_solid:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-arc-length-nn-17",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_arc_length:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_arc_length:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_arc_length:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\__fastcalc_ex_arc:eeeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_from_tl } { \\l__fastcalc_api_to_tl }\n          { \\l__fastcalc_api_surface_tl } #2\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_arc_length:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_arc_length:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_arc\\_length:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-param-condition-nn-18",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_param_condition:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_param_condition:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_param_condition:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\bool_set_false:N \\l__fastcalc_api_numeric_bool\n    \\__fastcalc_api_have_func:TF\n      {\n        \\__fastcalc_api_one_param:TF\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_param_condition:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_param_condition:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_param\\_condition:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-transform-new-n-20",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_transform_new:n",
              "title": "Hàm lõi expl3: \\fastcalc_transform_new:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_transform_new:n #1\n  {\n    \\__fastcalc_api_newobj_keys:n {#1}\n    \\bool_lazy_or:nnTF { \\tl_if_empty_p:N \\l__fastcalc_api_name_tl } { \\tl_if_empty_p:N \\l__fastcalc_api_of_tl }\n      { \\msg_error:nnnn { fastcalc } { missing-key } { name , of } { transform } }\n      {\n        \\str_case:enF { \\l__fastcalc_api_op_tl }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_transform_new:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_transform_new:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_transform\\_new:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-composite-new-n-21",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_composite_new:n",
              "title": "Hàm lõi expl3: \\fastcalc_composite_new:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_composite_new:n #1\n  {\n    \\__fastcalc_api_newobj_keys:n {#1}\n    \\bool_lazy_or:nnTF { \\tl_if_empty_p:N \\l__fastcalc_api_name_tl }\n      { \\bool_lazy_or_p:nn { \\tl_if_empty_p:N \\l__fastcalc_api_outer_tl } { \\tl_if_empty_p:N \\l__fastcalc_api_inner_tl } }\n      { \\msg_error:nnnn { fastcalc } { missing-key } { name , outer , inner } { composite } }\n      { \\__fastcalc_tr_new_composite:eee { \\l__fastcalc_api_name_tl } { \\l__fastcalc_api_outer_tl } { \\l__fastcalc_api_inner_tl } }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_composite_new:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_composite_new:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_composite\\_new:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-kinematics-nn-22",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_kinematics:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_kinematics:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_kinematics:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\__fastcalc_ex_kinematics:eeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_from_tl } { \\l__fastcalc_api_to_tl } #2\n      }\n      { \\__fastcalc_api_fail:N #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_kinematics:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_kinematics:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_kinematics:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-taylor-nn-23",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_taylor:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_taylor:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_taylor:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\tl_if_empty:NT \\l__fastcalc_api_at_tl { \\tl_set:Nn \\l__fastcalc_api_at_tl { 0 } }\n        \\tl_if_empty:NT \\l__fastcalc_api_order_tl { \\tl_set:Nn \\l__fastcalc_api_order_tl { 3 } }\n        \\__fastcalc_ex_taylor:eeeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_at_tl } { \\l__fastcalc_api_order_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_taylor:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_taylor:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_taylor:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-riemann-nn-24",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_riemann:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_riemann:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_riemann:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\tl_if_empty:NT \\l__fastcalc_api_method_tl { \\tl_set:Nn \\l__fastcalc_api_method_tl { left } }\n        \\__fastcalc_ex_riemann:eeeeeN { \\l__fastcalc_api_func_tl } { \\l__fastcalc_api_from_tl } { \\l__fastcalc_api_to_tl }\n          { \\l__fastcalc_api_nsum_tl } { \\l__fastcalc_api_method_tl } #2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_riemann:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_riemann:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_riemann:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-ode-nn-25",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_ode:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_ode:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_ode:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      {\n        \\tl_if_empty:NT \\l__fastcalc_api_xzero_tl { \\tl_set:Nn \\l__fastcalc_api_xzero_tl { 0 } }\n        \\tl_if_empty:NT \\l__fastcalc_api_yzero_tl { \\tl_set:Nn \\l__fastcalc_api_yzero_tl { 0 } }\n        \\tl_if_empty:NT \\l__fastcalc_api_steps_tl { \\tl_set:Nn \\l__fastcalc_api_steps_tl { 10 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_ode:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_ode:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_ode:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-conic-nn-26",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_conic:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_conic:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_conic:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_api_have_func:TF\n      { \\__fastcalc_ex_conic:eeN { \\l__fastcalc_api_func_tl } { \\int_use:N \\l__fastcalc_api_samples_int } #2 }\n      { \\__fastcalc_api_fail:N #2 }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_ex_conic:nnN { eeN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_conic:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_conic:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_conic:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-conic-new-n-27",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_conic_new:n",
              "title": "Hàm lõi expl3: \\fastcalc_conic_new:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_conic_new:n #1 { \\__fastcalc_cn_new:n {#1} }\n\n\\keys_define:nn { fastcalc / shape }\n  {\n    name     .tl_set:N = \\l__fastcalc_api_sname_tl ,\n    knots    .tl_set:N = \\l__fastcalc_api_sknots_tl ,\n    vertices .tl_set:N = \\l__fastcalc_api_sverts_tl ,\n    of       .tl_set:N = \\l__fastcalc_api_sof_tl ,",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_conic_new:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_conic_new:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_conic\\_new:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-spline-new-n-29",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_spline_new:n",
              "title": "Hàm lõi expl3: \\fastcalc_spline_new:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_spline_new:n #1\n  {\n    \\__fastcalc_api_shape_keys:n {#1}\n    \\__fastcalc_sh_new_spline:ee { \\l__fastcalc_api_sname_tl } { \\l__fastcalc_api_sknots_tl }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_sh_new_spline:nn { ee }\n\\cs_new_protected:Npn \\fastcalc_polyline_new:n #1\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_spline_new:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_spline_new:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_spline\\_new:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-polyline-new-n-30",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_polyline_new:n",
              "title": "Hàm lõi expl3: \\fastcalc_polyline_new:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_polyline_new:n #1\n  {\n    \\__fastcalc_api_shape_keys:n {#1}\n    \\__fastcalc_sh_new_polyline:ee { \\l__fastcalc_api_sname_tl } { \\l__fastcalc_api_sverts_tl }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_sh_new_polyline:nn { ee }\n\\cs_new_protected:Npn \\fastcalc_accumulation_new:n #1\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_polyline_new:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_polyline_new:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_polyline\\_new:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-accumulation-new-n-31",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_accumulation_new:n",
              "title": "Hàm lõi expl3: \\fastcalc_accumulation_new:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_accumulation_new:n #1\n  {\n    \\__fastcalc_api_shape_keys:n {#1}\n    \\__fastcalc_sh_new_accumulation:eeee { \\l__fastcalc_api_sname_tl } { \\l__fastcalc_api_sof_tl } { \\l__fastcalc_api_sx_tl } { \\l__fastcalc_api_sy_tl }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_sh_new_accumulation:nnnn { eeee }\n\n% ---- Piecewise, Continuity, Differentiability & Locale (plan-006 Wave 1) ---",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_accumulation_new:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_accumulation_new:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_accumulation\\_new:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-piecewise-new-kv-n-33",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_piecewise_new_kv:n",
              "title": "Hàm lõi expl3: \\fastcalc_piecewise_new_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_piecewise_new_kv:n #1\n  {\n    \\tl_clear:N \\l__fastcalc_api_pw_name_tl\n    \\tl_clear:N \\l__fastcalc_api_pw_br_tl\n    \\keys_set:nn { fastcalc / pw } {#1}\n    \\fastcalc_piecewise_new:VV \\l__fastcalc_api_pw_name_tl \\l__fastcalc_api_pw_br_tl\n  }\n\\cs_generate_variant:Nn \\fastcalc_piecewise_new:nn { VV }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_piecewise_new_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_piecewise_new_kv:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_piecewise\\_new\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-piecewise-add-branch-kv-n-34",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_piecewise_add_branch_kv:n",
              "title": "Hàm lõi expl3: \\fastcalc_piecewise_add_branch_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_piecewise_add_branch_kv:n #1\n  {\n    \\tl_clear:N \\l__fastcalc_api_pw_name_tl\n    \\tl_set:Nn \\l__fastcalc_api_pw_cond_tl { otherwise }\n    \\tl_set:Nn \\l__fastcalc_api_pw_expr_tl { 0 }\n    \\keys_set:nn { fastcalc / pw } {#1}\n    \\fastcalc_piecewise_add_branch:Ve \\l__fastcalc_api_pw_name_tl\n      { cond = { \\exp_not:V \\l__fastcalc_api_pw_cond_tl } , expr = { \\exp_not:V \\l__fastcalc_api_pw_expr_tl } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_piecewise_add_branch_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_piecewise_add_branch_kv:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_piecewise\\_add\\_branch\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-continuity-nn-35",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_continuity:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_continuity:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_continuity:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_ex_continuity:VN \\l__fastcalc_api_func_tl #2\n  }\n\\cs_generate_variant:Nn \\__fastcalc_ex_continuity:nN { VN }\n\n\\cs_new_protected:Npn \\fastcalc_get_differentiability:nN #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_continuity:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_continuity:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_continuity:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-differentiability-nn-36",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_differentiability:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_differentiability:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_differentiability:nN #1#2\n  {\n    \\__fastcalc_api_keys:n {#1}\n    \\__fastcalc_ex_differentiability:VN \\l__fastcalc_api_func_tl #2\n  }\n\\cs_generate_variant:Nn \\__fastcalc_ex_differentiability:nN { VN }\n\n\\cs_new_protected:Npn \\fastcalc_set_locale:n #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_differentiability:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_differentiability:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_differentiability:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-set-locale-n-37",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_set_locale:n",
              "title": "Hàm lõi expl3: \\fastcalc_set_locale:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_set_locale:n #1\n  { \\tl_gset:Ne \\g_fastcalc_locale_tl { \\tl_trim_spaces:n {#1} } }\n\\keys_define:nn { fastcalc }\n  {\n    locale .code:n = { \\fastcalc_set_locale:n {#1} } ,\n  }\n\n\\seq_new:N \\g__fastcalc_setup_stack_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_set_locale:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_set_locale:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_set\\_locale:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-setup-push-39",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_setup_push:",
              "title": "Hàm lõi expl3: \\fastcalc_setup_push:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_setup_push:\n  {\n    \\seq_gpush:Ne \\g__fastcalc_setup_stack_seq\n      {\n        { \\bool_if:NTF \\g__fastcalc_lua_bool { lua } { l3fp } }\n        { \\exp_not:V \\g__fastcalc_on_error_tl }\n        { \\exp_not:V \\g_fastcalc_locale_tl }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_setup_push:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_setup_push:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_setup\\_push:}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-setup-pop-40",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_setup_pop:",
              "title": "Hàm lõi expl3: \\fastcalc_setup_pop:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_setup_pop:\n  {\n    \\seq_gpop:NNT \\g__fastcalc_setup_stack_seq \\l_tmpa_tl\n      { \\exp_last_unbraced:NV \\__fastcalc_setup_restore:nnn \\l_tmpa_tl }\n  }\n\n% ---- Wave 2 (plan-006): Limit, Normal, CurveIntersections ------------------\n\\tl_new:N \\l__fastcalc_api_lim_at_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_setup_pop:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_setup_pop:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_setup\\_pop:}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-limit-nn-42",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_limit:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_limit:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_limit:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_lim_at_tl { 0 }\n    \\tl_set:Nn  \\l__fastcalc_api_lim_dir_tl { both }\n    \\keys_set:nn { fastcalc / w2 } {#1}\n    \\__fastcalc_ex_limit:VVVN \\l__fastcalc_api_func_tl \\l__fastcalc_api_lim_at_tl \\l__fastcalc_api_lim_dir_tl #2\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_limit:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_limit:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_limit:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-normal-nn-43",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_normal:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_normal:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_normal:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_lim_at_tl { 0 }\n    \\keys_set:nn { fastcalc / w2 } {#1}\n    \\__fastcalc_ex_normal:VVN \\l__fastcalc_api_func_tl \\l__fastcalc_api_lim_at_tl #2\n  }\n\\cs_generate_variant:Nn \\__fastcalc_ex_normal:nnN { VVN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_normal:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_normal:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_normal:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-curve-intersections-nn-44",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_curve_intersections:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_curve_intersections:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_curve_intersections:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_ci_fa_tl\n    \\tl_clear:N \\l__fastcalc_api_ci_fb_tl\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { -5 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 5 }\n    \\keys_set:nn { fastcalc / w2 } {#1}\n    \\__fastcalc_ex_curve_intersections:VVVVN",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_curve_intersections:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_curve_intersections:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_curve\\_intersections:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-parametric-new-kv-n-46",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_parametric_new_kv:n",
              "title": "Hàm lõi expl3: \\fastcalc_parametric_new_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_parametric_new_kv:n #1\n  {\n    \\tl_clear:N \\l__fastcalc_api_wiii_name_tl\n    \\tl_set:Nn  \\l__fastcalc_api_wiii_x_tl { t }\n    \\tl_set:Nn  \\l__fastcalc_api_wiii_y_tl { t }\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { 0 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 6.283185 }\n    \\keys_set:nn { fastcalc / wiii } {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_parametric_new_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_parametric_new_kv:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_parametric\\_new\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-polar-new-kv-n-47",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_polar_new_kv:n",
              "title": "Hàm lõi expl3: \\fastcalc_polar_new_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_polar_new_kv:n #1\n  {\n    \\tl_clear:N \\l__fastcalc_api_wiii_name_tl\n    \\tl_set:Nn  \\l__fastcalc_api_wiii_r_tl { 1 }\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { 0 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 6.283185 }\n    \\keys_set:nn { fastcalc / wiii } {#1}\n    \\fastcalc_polar_new:VVVV",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_polar_new_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_polar_new_kv:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_polar\\_new\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-clear-objects-n-48",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_clear_objects:n",
              "title": "Hàm lõi expl3: \\fastcalc_clear_objects:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_clear_objects:n #1\n  { \\clist_map_inline:nn {#1} { \\__fastcalc_store_delete:n {##1} } }\n\n\\cs_new_protected:Npn \\fastcalc_get_concavity:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { -5 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 5 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_clear_objects:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_clear_objects:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_clear\\_objects:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-concavity-nn-49",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_concavity:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_concavity:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_concavity:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { -5 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 5 }\n    \\keys_set:nn { fastcalc / wiii } {#1}\n    \\__fastcalc_ex_concavity:VVVN \\l__fastcalc_api_func_tl \\l__fastcalc_api_a_tl \\l__fastcalc_api_b_tl #2\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_concavity:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_concavity:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_concavity:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-symmetry-nn-50",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_symmetry:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_symmetry:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_symmetry:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { -5 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 5 }\n    \\keys_set:nn { fastcalc / wiii } {#1}\n    \\__fastcalc_ex_symmetry:VVVN \\l__fastcalc_api_func_tl \\l__fastcalc_api_a_tl \\l__fastcalc_api_b_tl #2\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_symmetry:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_symmetry:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_symmetry:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-surface-area-nn-51",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_surface_area:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_surface_area:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_surface_area:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { 0 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 1 }\n    \\keys_set:nn { fastcalc / wiii } {#1}\n    \\__fastcalc_ex_surface_area:VVVN \\l__fastcalc_api_func_tl \\l__fastcalc_api_a_tl \\l__fastcalc_api_b_tl #2\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_surface_area:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_surface_area:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_surface\\_area:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-ode-rkiv-nn-52",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_ode_rkiv:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_ode_rkiv:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_ode_rkiv:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_wiii_xz_tl { 0 }\n    \\tl_set:Nn  \\l__fastcalc_api_wiii_yz_tl { 1 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 1 }\n    \\tl_set:Nn  \\l__fastcalc_api_wiii_steps_tl { 20 }\n    \\keys_set:nn { fastcalc / wiii } {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_ode_rkiv:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_ode_rkiv:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_ode\\_rkiv:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-implicit-new-kv-n-54",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_implicit_new_kv:n",
              "title": "Hàm lõi expl3: \\fastcalc_implicit_new_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_implicit_new_kv:n #1\n  {\n    \\tl_clear:N \\l__fastcalc_api_wiii_name_tl\n    \\tl_set:Nn  \\l__fastcalc_api_wiv_eq_tl { x^2 + y^2 - 1 }\n    \\keys_set:nn { fastcalc / wiv } {#1}\n    \\fastcalc_implicit_new:VV \\l__fastcalc_api_wiii_name_tl \\l__fastcalc_api_wiv_eq_tl\n  }\n\\cs_generate_variant:Nn \\fastcalc_implicit_new:nn { VV }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_implicit_new_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_implicit_new_kv:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_implicit\\_new\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-centroid-nn-55",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_centroid:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_centroid:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_centroid:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_wiv_up_tl\n    \\tl_clear:N \\l__fastcalc_api_wiv_lo_tl\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { 0 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 1 }\n    \\keys_set:nn { fastcalc / wiv } {#1}\n    \\__fastcalc_ex_centroid:VVVVN",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_centroid:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_centroid:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_centroid:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-get-inverse-nn-56",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_get_inverse:nN",
              "title": "Hàm lõi expl3: \\fastcalc_get_inverse:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-api.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_get_inverse:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_api_func_tl\n    \\tl_set:Nn  \\l__fastcalc_api_a_tl { -2 }\n    \\tl_set:Nn  \\l__fastcalc_api_b_tl { 2 }\n    \\keys_set:nn { fastcalc / wiv } {#1}\n    \\__fastcalc_ex_inverse:VVVN \\l__fastcalc_api_func_tl \\l__fastcalc_api_a_tl \\l__fastcalc_api_b_tl #2\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_get_inverse:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_get_inverse:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_get\\_inverse:nN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-int-fastcalc-payload-get-nnn-57",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_payload_get:NnN",
              "title": "Hàm lõi expl3: \\fastcalc_payload_get:NnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_payload_get:NnN #1#2#3\n  { \\prop_get:NnNF #1 {#2} #3 { \\tl_set:Nn #3 { \\q_no_value } } }\n\\cs_new_protected:Npn \\fastcalc_payload_get_fp:NnN #1#2#3\n  {\n    \\prop_get:NnNTF #1 {#2} \\l__fastcalc_exg_tl\n      { \\fp_set:Nn #3 { \\__fastcalc_to_fp:V \\l__fastcalc_exg_tl } }\n      { \\fp_set:Nn #3 { nan } }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_payload_get:NnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_payload_get:NnN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_payload\\_get:NnN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-payload-get-fp-nnn-58",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_payload_get_fp:NnN",
              "title": "Hàm lõi expl3: \\fastcalc_payload_get_fp:NnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_payload_get_fp:NnN #1#2#3\n  {\n    \\prop_get:NnNTF #1 {#2} \\l__fastcalc_exg_tl\n      { \\fp_set:Nn #3 { \\__fastcalc_to_fp:V \\l__fastcalc_exg_tl } }\n      { \\fp_set:Nn #3 { nan } }\n  }\n\\cs_generate_variant:Nn \\__fastcalc_to_fp:n { V }\n\\prg_new_protected_conditional:Npnn \\fastcalc_payload_if_field:Nn #1#2 { T , F , TF }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_payload_get_fp:NnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_payload_get_fp:NnN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_payload\\_get\\_fp:NnN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-payload-if-field-nn-59",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_payload_if_field:Nn",
              "title": "Hàm lõi expl3: \\fastcalc_payload_if_field:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_protected_conditional:Npnn \\fastcalc_payload_if_field:Nn #1#2 { T , F , TF }\n  { \\prop_if_in:NnTF #1 {#2} { \\prg_return_true: } { \\prg_return_false: } }\n% \\fastcalc_payload_map_records:Nnn <payload> {field} {code, #1 = record}\n\\cs_new_protected:Npn \\fastcalc_payload_map_records:Nnn #1#2#3\n  {\n    \\prop_get:NnNT #1 {#2} \\l__fastcalc_exm_tl\n      { \\tl_map_inline:Nn \\l__fastcalc_exm_tl {#3} }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_payload_if_field:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_payload_if_field:Nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_payload\\_if\\_field:Nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-payload-map-records-nnn-60",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_payload_map_records:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_payload_map_records:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_payload_map_records:Nnn #1#2#3\n  {\n    \\prop_get:NnNT #1 {#2} \\l__fastcalc_exm_tl\n      { \\tl_map_inline:Nn \\l__fastcalc_exm_tl {#3} }\n  }\n\\cs_new_protected:Npn \\fastcalc_payload_count_records:NnN #1#2#3\n  {\n    \\int_zero:N \\l__fastcalc_exc_int",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_payload_map_records:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_payload_map_records:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_payload\\_map\\_records:Nnn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-payload-count-records-nnn-61",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_payload_count_records:NnN",
              "title": "Hàm lõi expl3: \\fastcalc_payload_count_records:NnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_payload_count_records:NnN #1#2#3\n  {\n    \\int_zero:N \\l__fastcalc_exc_int\n    \\prop_get:NnNT #1 {#2} \\l__fastcalc_exm_tl\n      { \\tl_map_inline:Nn \\l__fastcalc_exm_tl { \\int_incr:N \\l__fastcalc_exc_int } }\n    \\tl_set:Ne #3 { \\int_use:N \\l__fastcalc_exc_int }\n  }\n\\cs_new_protected:Npn \\fastcalc_record_get:nnN #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_payload_count_records:NnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_payload_count_records:NnN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_payload\\_count\\_records:NnN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-record-get-nnn-62",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_record_get:nnN",
              "title": "Hàm lõi expl3: \\fastcalc_record_get:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_record_get:nnN #1#2#3\n  {\n    \\tl_set:Nn \\l__fastcalc_rg_key_tl {#2}\n    \\tl_set:Nn \\l__fastcalc_rg_res_tl { \\q_no_value }\n    \\keyval_parse:NNn \\use_none:n \\__fastcalc_rg_aux:nn {#1}\n    \\tl_set_eq:NN #3 \\l__fastcalc_rg_res_tl\n  }\n\\cs_new_protected:Npn \\__fastcalc_rg_aux:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_record_get:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_record_get:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_record\\_get:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-record-map-records-nnn-63",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_record_map_records:nnn",
              "title": "Hàm lõi expl3: \\fastcalc_record_map_records:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_record_map_records:nnn #1#2#3\n  {\n    \\fastcalc_record_get:nnN {#1} {#2} \\l__fastcalc_rm_tl\n    \\tl_map_inline:Nn \\l__fastcalc_rm_tl {#3}\n  }\n\n% ---------------------------------------------------------------------------\n% Schema validator: required scalar fields exist and are non-empty; every",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_record_map_records:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_record_map_records:nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_record\\_map\\_records:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-payload-validate-n-64",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_payload_validate:N",
              "title": "Hàm lõi expl3: \\fastcalc_payload_validate:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_payload_validate:N #1\n  {\n    \\bool_gset_true:N \\g__fastcalc_ex_valid_bool\n    \\__fastcalc_ex_need_scalar:Nn #1 { schema }\n    \\__fastcalc_ex_need_scalar:Nn #1 { schema_version }\n    \\prop_get:NnNT #1 { schema } \\l__fastcalc_vs_schema_tl\n      {\n        \\prop_get:NVNT \\g__fastcalc_ex_scal_prop \\l__fastcalc_vs_schema_tl \\l__fastcalc_vs_val_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_payload_validate:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_payload_validate:N",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_payload\\_validate:N}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-payload-valid-n-65",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_payload_valid:N",
              "title": "Hàm lõi expl3: \\fastcalc_payload_valid:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-exporter.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_protected_conditional:Npnn \\fastcalc_payload_valid:N #1 { T , F , TF }\n  {\n    \\fastcalc_payload_validate:N #1\n    \\bool_if:NTF \\g__fastcalc_ex_valid_bool { \\prg_return_true: } { \\prg_return_false: }\n  }\n\n% ===========================================================================\n% Context of an object and display helpers",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_payload_valid:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_payload_valid:N",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_payload\\_valid:N}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-exporter.sty"
            },
            {
              "id": "func-compute-int-fastcalc-set-n-66",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_set:n",
              "title": "Hàm lõi expl3: \\fastcalc_set:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_set:n #1 { \\keys_set:nn { fastcalc } {#1} }\n\n\\sys_if_engine_luatex:T\n  {\n    \\cs_new_protected:Npn \\__fastcalc_lua_load:\n      {\n        \\bool_if:NF \\g__fastcalc_lua_loaded_bool\n          { \\lua_load_module:n { fastcalc-kernel } \\bool_gset_true:N \\g__fastcalc_lua_loaded_bool }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_set:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_set:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_set:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-kernel.sty"
            },
            {
              "id": "func-compute-int-fastcalc-store-get-nnn-67",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_store_get:nnN",
              "title": "Hàm lõi expl3: \\__fastcalc_store_get:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_store_get:nnN #1#2#3\n  {\n    \\__fastcalc_store_if_exist:nTF {#1}\n      { \\tl_set:Ne #3 { \\prop_item:cn { \\__fastcalc_store_obj:n {#1} } {#2} } }\n      { \\tl_clear:N #3 }\n  }\n% expandable getter\n\\cs_new:Npn \\__fastcalc_store_item:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_store_get:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_store_get:nnN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_store\\_get:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-store-item-nn-68",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_store_item:nn",
              "title": "Hàm lõi expl3: \\__fastcalc_store_item:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastcalc_store_item:nn #1#2\n  { \\prop_item:cn { \\__fastcalc_store_obj:n {#1} } {#2} }\n\\cs_new_protected:Npn \\__fastcalc_store_set:nnn #1#2#3\n  { \\prop_gput:cnn { \\__fastcalc_store_obj:n {#1} } {#2} {#3} }\n\\cs_generate_variant:Nn \\__fastcalc_store_set:nnn { nnV , nne }\n% parameter values (Rat pair {p}{q}; empty if not assigned)\n\\cs_new:Npn \\__fastcalc_store_param_value:nn #1#2\n  { \\prop_item:cn { \\__fastcalc_store_par:n {#1} } { \\tl_to_str:n {#2} } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_store_item:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_store_item:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_store\\_item:nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-function-new-n-70",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_function_new:n",
              "title": "Hàm lõi expl3: \\fastcalc_function_new:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_function_new:n #1 { \\__fastcalc_store_new:n {#1} }\n\\cs_new_protected:Npn \\fastcalc_function_set_params:nn #1#2\n  { \\__fastcalc_store_set_params:nn {#1} {#2} }\n\\cs_new_protected:Npn \\fastcalc_function_delete:n #1 { \\__fastcalc_store_delete:n {#1} }\n\n\\seq_new:N \\g__fastcalc_scope_stack_seq\n\\seq_new:N \\l__fastcalc_scope_tmp_seq\n\\clist_new:N \\l__fastcalc_scope_keep_clist",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_function_new:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_function_new:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_function\\_new:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-function-set-params-nn-71",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_function_set_params:nn",
              "title": "Hàm lõi expl3: \\fastcalc_function_set_params:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_function_set_params:nn #1#2\n  { \\__fastcalc_store_set_params:nn {#1} {#2} }\n\\cs_new_protected:Npn \\fastcalc_function_delete:n #1 { \\__fastcalc_store_delete:n {#1} }\n\n\\seq_new:N \\g__fastcalc_scope_stack_seq\n\\seq_new:N \\l__fastcalc_scope_tmp_seq\n\\clist_new:N \\l__fastcalc_scope_keep_clist\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_function_set_params:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_function_set_params:nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_function\\_set\\_params:nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-function-delete-n-72",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_function_delete:n",
              "title": "Hàm lõi expl3: \\fastcalc_function_delete:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_function_delete:n #1 { \\__fastcalc_store_delete:n {#1} }\n\n\\seq_new:N \\g__fastcalc_scope_stack_seq\n\\seq_new:N \\l__fastcalc_scope_tmp_seq\n\\clist_new:N \\l__fastcalc_scope_keep_clist\n\n\\cs_new_protected:Npn \\fastcalc_clear_workspace:\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_function_delete:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_function_delete:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_function\\_delete:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-clear-workspace-73",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_clear_workspace:",
              "title": "Hàm lõi expl3: \\fastcalc_clear_workspace:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_clear_workspace:\n  {\n    \\seq_set_eq:NN \\l__fastcalc_scope_tmp_seq \\g__fastcalc_registry_seq\n    \\seq_map_inline:Nn \\l__fastcalc_scope_tmp_seq\n      { \\__fastcalc_store_delete:n {##1} }\n  }\n\n\\cs_new_protected:Npn \\fastcalc_scope_begin:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_clear_workspace:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_clear_workspace:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_clear\\_workspace:}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-scope-begin-74",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_scope_begin:",
              "title": "Hàm lõi expl3: \\fastcalc_scope_begin:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_scope_begin:\n  {\n    \\seq_gpush:Nx \\g__fastcalc_scope_stack_seq\n      { \\seq_use:Nn \\g__fastcalc_registry_seq { , } }\n  }\n\n\\cs_new_protected:Npn \\fastcalc_scope_end:\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_scope_begin:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_scope_begin:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_scope\\_begin:}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-scope-end-75",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_scope_end:",
              "title": "Hàm lõi expl3: \\fastcalc_scope_end:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_scope_end:\n  {\n    \\seq_gpop:NNT \\g__fastcalc_scope_stack_seq \\l_tmpa_tl\n      {\n        \\clist_set:NV \\l__fastcalc_scope_keep_clist \\l_tmpa_tl\n        \\seq_set_eq:NN \\l__fastcalc_scope_tmp_seq \\g__fastcalc_registry_seq\n        \\seq_map_inline:Nn \\l__fastcalc_scope_tmp_seq\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_scope_end:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_scope_end:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_scope\\_end:}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-id-n-77",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_id:n",
              "title": "Hàm lõi expl3: \\__fastcalc_user_id:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_id:n #1\n  {\n    \\__fastcalc_user_norm:Nn \\l__fastcalc_user_id_str {#1}\n    \\regex_match:nVTF { \\A [ A-Za-z0-9_\\- ]+ \\Z } \\l__fastcalc_user_id_str\n      { \\bool_set_true:N  \\l__fastcalc_user_idok_bool }\n      { \\bool_set_false:N \\l__fastcalc_user_idok_bool }\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_id:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_id:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_id:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-field-n-78",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_field:n",
              "title": "Hàm lõi expl3: \\__fastcalc_user_field:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_field:n #1\n  { \\__fastcalc_user_norm:Nn \\l__fastcalc_user_field_str {#1} }\n\n% ---------------------------------------------------------------------------\n% Registry\n% ---------------------------------------------------------------------------\n% copy \\l__fastcalc_user_tmp_prop to the global payload named by the current id\n\\cs_new_protected:Npn \\__fastcalc_user_store:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_field:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_field:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_field:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-fetch-silent-n-79",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_fetch_silent:n",
              "title": "Hàm lõi expl3: \\__fastcalc_user_fetch_silent:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_fetch_silent:n #1\n  {\n    \\__fastcalc_user_id:n {#1}\n    \\bool_set_false:N \\l__fastcalc_user_ok_bool\n    \\bool_if:NT \\l__fastcalc_user_idok_bool\n      {\n        \\cs_if_exist:cT { g__fastcalc_user_payload_ \\l__fastcalc_user_id_str _prop }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_fetch_silent:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_fetch_silent:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_fetch\\_silent:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-fetch-n-80",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_fetch:n",
              "title": "Hàm lõi expl3: \\__fastcalc_user_fetch:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_fetch:n #1\n  {\n    \\__fastcalc_user_fetch_silent:n {#1}\n    \\bool_if:NF \\l__fastcalc_user_ok_bool\n      {\n        \\bool_if:NTF \\l__fastcalc_user_idok_bool\n          { \\msg_error:nnn { fastcalc } { user-unknown-payload } { \\l__fastcalc_user_id_str } }\n          { \\msg_error:nnn { fastcalc } { user-bad-id } { #1 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_fetch:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_fetch:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_fetch:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-call-nn-81",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_call:Nn",
              "title": "Hàm lõi expl3: \\__fastcalc_user_call:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_call:Nn #1#2\n  {\n    \\__fastcalc_user_keys:n {#2}\n    \\exp_args:NV #1 \\l__fastcalc_user_keys_tl\n  }\n\n% ---------------------------------------------------------------------------\n% Output: inline printing, or [\\macro] storage (\\macro* = global)",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_call:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_call:Nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_call:Nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-emit-nn-82",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_emit:nn",
              "title": "Hàm lõi expl3: \\__fastcalc_user_emit:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_emit:nn #1#2\n  {\n    \\IfNoValueTF {#2}\n      { \\tl_use:N \\l__fastcalc_user_val_tl }\n      {\n        \\bool_lazy_and:nnTF\n          { \\tl_if_single_token_p:n {#2} }\n          { \\__fastcalc_user_is_cs_p:N #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_emit:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_emit:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_emit:nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-defbody-nn-83",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_defbody:Nn",
              "title": "Hàm lõi expl3: \\__fastcalc_user_defbody:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_defbody:Nn #1#2\n  { \\cs_set_protected:Npn #1 ##1 {#2} }\n\\cs_new_protected:Npn \\__fastcalc_user_defbody_ii:Nn #1#2\n  { \\cs_set_protected:Npn #1 ##1##2 {#2} }\n\\cs_new_protected:Npn \\__fastcalc_user_enter:n #1\n  {\n    \\tl_set_eq:NN \\l__fastcalc_user_parent_tl \\l__fastcalc_user_rec_tl\n    \\tl_set:Nn \\l__fastcalc_user_rec_tl {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_defbody:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_defbody:Nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_defbody:Nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-defbody-ii-nn-84",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_defbody_ii:Nn",
              "title": "Hàm lõi expl3: \\__fastcalc_user_defbody_ii:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_defbody_ii:Nn #1#2\n  { \\cs_set_protected:Npn #1 ##1##2 {#2} }\n\\cs_new_protected:Npn \\__fastcalc_user_enter:n #1\n  {\n    \\tl_set_eq:NN \\l__fastcalc_user_parent_tl \\l__fastcalc_user_rec_tl\n    \\tl_set:Nn \\l__fastcalc_user_rec_tl {#1}\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_defbody_ii:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_defbody_ii:Nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_defbody\\_ii:Nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-rv-item-nn-85",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_rv_item:Nn",
              "title": "Hàm lõi expl3: \\__fastcalc_rv_item:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastcalc_rv_item:Nn #1 #2\n  { \\int_compare:nNnTF { \\seq_count:N #1 } < {#2} { 0 } { \\seq_item:Nn #1 {#2} } }\n\\cs_new:Npn \\__fastcalc_rv_number:N #1\n  { \\int_eval:n { \\__fastcalc_rv_item:Nn #1 { 1 } * 1000000 + \\__fastcalc_rv_item:Nn #1 { 2 } * 1000 + \\__fastcalc_rv_item:Nn #1 { 3 } } }\n\\NewDocumentCommand \\CalcRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__fastcalc_rv_req_seq { . } {#1}\n    \\tl_set:Ne \\l__fastcalc_rv_tmp_tl { \\CalcVersion }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_rv_item:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_rv_item:Nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_rv\\_item:Nn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-rv-number-n-86",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_rv_number:N",
              "title": "Hàm lõi expl3: \\__fastcalc_rv_number:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastcalc_rv_number:N #1\n  { \\int_eval:n { \\__fastcalc_rv_item:Nn #1 { 1 } * 1000000 + \\__fastcalc_rv_item:Nn #1 { 2 } * 1000 + \\__fastcalc_rv_item:Nn #1 { 3 } } }\n\\NewDocumentCommand \\CalcRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__fastcalc_rv_req_seq { . } {#1}\n    \\tl_set:Ne \\l__fastcalc_rv_tmp_tl { \\CalcVersion }\n    \\seq_set_split:NnV \\l__fastcalc_rv_cur_seq { . } \\l__fastcalc_rv_tmp_tl\n    \\int_compare:nNnT { \\__fastcalc_rv_number:N \\l__fastcalc_rv_req_seq } > { \\__fastcalc_rv_number:N \\l__fastcalc_rv_cur_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_rv_number:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_rv_number:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_rv\\_number:N}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-new-mono-nnn-87",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_new_mono:Nnn",
              "title": "Hàm lõi expl3: \\__fastcalc_user_new_mono:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_new_mono:Nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\__fastcalc_user_call:Nn #1 {#2} }\n      { \\__fastcalc_user_call:Nn #1 { name={#2}, #3 } }\n  }\n\\NewDocumentCommand \\CalcNewTransform { m O{} }\n  { \\__fastcalc_user_new_mono:Nnn \\fastcalc_transform_new:n {#1} {#2} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_new_mono:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_new_mono:Nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_new\\_mono:Nnn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-get-nnn-88",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_get:Nnn",
              "title": "Hàm lõi expl3: \\__fastcalc_user_get:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_get:Nnn #1#2#3\n  {\n    \\__fastcalc_user_id:n {#3}\n    \\bool_if:NTF \\l__fastcalc_user_idok_bool\n      {\n        \\prop_clear:N \\l__fastcalc_user_tmp_prop\n        \\__fastcalc_user_keys:n {#2}\n        \\exp_args:NV #1 \\l__fastcalc_user_keys_tl \\l__fastcalc_user_tmp_prop",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_get:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_get:Nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_get:Nnn}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-usr-pw-item-n-90",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_usr_pw_item:n",
              "title": "Hàm lõi expl3: \\__fastcalc_usr_pw_item:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_usr_pw_item:n #1\n  { \\__fastcalc_usr_pw_row:nnnnnnn #1 }\n\\NewDocumentCommand \\CalcPrintPiecewise { m }\n  {\n    \\__fastcalc_store_if_exist:nTF {#1}\n      {\n        \\__fastcalc_store_get:nnN {#1} { pw_branches } \\l_tmpa_tl\n        \\ensuremath",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_usr_pw_item:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_usr_pw_item:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_usr\\_pw\\_item:n}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-val-dot-w-92",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_val_dot:w",
              "title": "Hàm lõi expl3: \\__fastcalc_user_val_dot:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastcalc_user_val_dot:w #1.#2\\q_stop\n  {\n    \\prop_if_exist:cT { g__fastcalc_user_payload_ \\tl_to_str:n {#1} _prop }\n      { \\prop_item:ce { g__fastcalc_user_payload_ \\tl_to_str:n {#1} _prop } { \\tl_trim_spaces:n {#2} } }\n  }\n\\NewExpandableDocumentCommand \\CalcVal { m }\n  {\n    \\tl_if_in:nnTF {#1} { . }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_val_dot:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_val_dot:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_val\\_dot:w}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-val-strict-dot-w-93",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_val_strict_dot:w",
              "title": "Hàm lõi expl3: \\__fastcalc_user_val_strict_dot:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_val_strict_dot:w #1.#2\\q_stop\n  {\n    \\__fastcalc_user_fetch:n {#1}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_norm:Nn \\l__fastcalc_user_field_str {#2}\n        \\exp_args:NNV \\fastcalc_payload_get:NnN \\l__fastcalc_user_cur_prop \\l__fastcalc_user_field_str \\l__fastcalc_user_val_tl\n        \\tl_if_eq:NNTF \\l__fastcalc_user_val_tl \\q_no_value",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_val_strict_dot:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_val_strict_dot:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_val\\_strict\\_dot:w}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-print-dot-nw-94",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_print_dot:nw",
              "title": "Hàm lõi expl3: \\__fastcalc_user_print_dot:nw",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_print_dot:nw #1#2.#3\\q_stop\n  {\n    \\__fastcalc_user_fetch:n {#2}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_norm:Nn \\l__fastcalc_user_field_str {#3}\n        \\exp_args:NNV \\fastcalc_payload_get:NnN \\l__fastcalc_user_cur_prop \\l__fastcalc_user_field_str \\l__fastcalc_user_val_tl\n        \\tl_if_eq:NNF \\l__fastcalc_user_val_tl \\q_no_value",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_print_dot:nw",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_print_dot:nw",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_print\\_dot:nw}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-get-dot-nnw-96",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_get_dot:Nnw",
              "title": "Hàm lõi expl3: \\__fastcalc_user_get_dot:Nnw",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastcalc-user.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_get_dot:Nnw #1#2#3.#4\\q_stop\n  {\n    \\tl_clear:N \\l__fastcalc_calcget_into_tl\n    \\tl_if_blank:nF {#2} { \\keys_set:nn { fastcalc / calcget } {#2} }\n    \\__fastcalc_user_fetch:n {#3}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_field:n {#4}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_get_dot:Nnw",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_get_dot:Nnw",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_get\\_dot:Nnw}",
              "exampleCaption": "Định nghĩa tại src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-int-fastcalc-json-encode-nn-97",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_json_encode:NN",
              "title": "Hàm lõi expl3: \\fastcalc_json_encode:NN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-json-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_json_encode:NN #1#2\n  {\n    \\group_begin:\n      \\tl_clear:N \\l__fastcalc_oj_acc_tl\n      \\tl_clear:N \\l__fastcalc_oj_sep_tl\n      \\prop_map_inline:Nn #1 { \\__fastcalc_oj_field:nn {##1} {##2} }\n      \\tl_gset:Ne \\g__fastcalc_oj_ret_tl { \\c_left_brace_str \\exp_not:V \\l__fastcalc_oj_acc_tl \\c_right_brace_str }\n    \\group_end:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_json_encode:NN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_json_encode:NN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_json\\_encode:NN}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-json-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-json-write-nn-98",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_json_write:Nn",
              "title": "Hàm lõi expl3: \\fastcalc_json_write:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-json-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_json_write:Nn #1#2\n  {\n    \\fastcalc_json_encode:NN #1 \\l__fastcalc_oj_out_tl\n    \\iow_open:Nn \\g__fastcalc_oj_iow {#2}\n    \\iow_now:NV \\g__fastcalc_oj_iow \\l__fastcalc_oj_out_tl\n    \\iow_close:N \\g__fastcalc_oj_iow\n  }\n\\cs_generate_variant:Nn \\iow_now:Nn { NV }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_json_write:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_json_write:Nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_json\\_write:Nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-json-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-projection-build-nnn-99",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_projection_build:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_projection_build:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-projection-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_projection_build:Nnn #1#2#3\n  {\n    \\seq_gclear:N \\g_fastcalc_proj_ellipse_seq\n    \\seq_gclear:N \\g_fastcalc_proj_outline_seq\n    \\fp_set:Nn \\l__fastcalc_pj_ca_fp { cosd ( #2 ) }\n    \\fp_set:Nn \\l__fastcalc_pj_sa_fp { sind ( #2 ) }\n    \\fp_set:Nn \\l__fastcalc_pj_s_fp {#3}\n    \\int_set:Nn \\l__fastcalc_pj_n_int { 36 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_projection_build:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_projection_build:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_projection\\_build:Nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-projection-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-std-norm-theme-nn-102",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_std_norm_theme:nN",
              "title": "Hàm lõi expl3: \\__fastcalc_std_norm_theme:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_std_norm_theme:nN #1#2\n  {\n    \\tl_set:Ne #2 { \\str_lowercase:f { \\tl_trim_spaces:n {#1} } }\n    \\prop_if_in:NVF \\g__fastcalc_themes_prop #2\n      {\n        \\str_set:NV \\l_tmpb_str #2 \\str_replace_all:Nnn \\l_tmpb_str { _ } { - } \\tl_set:Ne #2 { \\str_use:N \\l_tmpb_str }\n        \\str_case:Vn #2\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_std_norm_theme:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_std_norm_theme:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_std\\_norm\\_theme:nN}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-themes.code.tex"
            },
            {
              "id": "func-compute-int-fastcalc-th-norm-slot-n-103",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_th_norm_slot:n",
              "title": "Hàm lõi expl3: \\__fastcalc_th_norm_slot:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastcalc_th_norm_slot:n #1\n  {\n    \\str_case:nnF {#1}\n      {\n        { curve-primary }   { primary }\n        { curve~primary }   { primary }\n        { curve-secondary } { secondary }\n        { curve~secondary } { secondary }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_th_norm_slot:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_th_norm_slot:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_th\\_norm\\_slot:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-themes.code.tex"
            },
            {
              "id": "func-compute-int-fastcalc-set-theme-n-104",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_set_theme:n",
              "title": "Hàm lõi expl3: \\fastcalc_set_theme:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_set_theme:n #1\n  {\n    \\__fastcalc_std_norm_theme:nN {#1} \\l_tmpa_tl\n    \\prop_if_in:NVTF \\g__fastcalc_themes_prop \\l_tmpa_tl\n      { \\tl_set_eq:NN \\l__fastcalc_cur_theme_tl \\l_tmpa_tl \\tikzset { fc~theme/.expand~once = \\l_tmpa_tl } \\tl_if_exist:NT \\g__fastcalc_tkz_theme_tl { \\tl_gset_eq:NN \\g__fastcalc_tkz_theme_tl \\l_tmpa_tl } }\n      {\n        \\msg_warning:nnn { fastcalc } { unknown-theme } {#1}\n        \\tl_set:Nn \\l__fastcalc_cur_theme_tl { sgk-vietnam }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_set_theme:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_set_theme:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_set\\_theme:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-themes.code.tex"
            },
            {
              "id": "func-compute-int-fastcalc-define-theme-with-base-nnn-106",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_define_theme_with_base:nnn",
              "title": "Hàm lõi expl3: \\fastcalc_define_theme_with_base:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_define_theme_with_base:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\tl_clear:N \\l_tmpb_tl }\n      { \\__fastcalc_std_norm_theme:nN {#2} \\l_tmpb_tl }\n    \\__fastcalc_th_load_slot_or_default:Nnn \\l__fastcalc_th_canvas_tl { canvas }    { fill=white, draw=black!25, line~width=0.4pt }\n    \\__fastcalc_th_load_slot_or_default:Nnn \\l__fastcalc_th_grid_tl   { grid }      { dashed, gray!30, line~width=0.35pt }\n    \\__fastcalc_th_load_slot_or_default:Nnn \\l__fastcalc_th_axis_tl   { axis }      { ->, >=Stealth, line~width=0.75pt, black!85 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_define_theme_with_base:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_define_theme_with_base:nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_define\\_theme\\_with\\_base:nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-themes.code.tex"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-coordinates-nn-107",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_coordinates:nN",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_coordinates:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_coordinates:nN #1#2\n  {\n    \\tl_clear:N \\l__fastcalc_tk_pts_tl\n    \\bool_set_false:N \\l__fastcalc_tk_odd_bool\n    \\tl_map_function:nN {#1} \\__fastcalc_tk_pair:n\n    \\tl_set_eq:NN #2 \\l__fastcalc_tk_pts_tl\n  }\n\\cs_generate_variant:Nn \\fastcalc_record_get:nnN { VnN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_coordinates:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_coordinates:nN",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_coordinates:nN}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-curves-nn-108",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_curves:Nn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_curves:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_curves:Nn #1#2\n  {\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#2}\n    \\fastcalc_payload_map_records:Nnn #1 { curves } { \\__fastcalc_tk_curve:n {##1} }\n  }\n\n% ---- RegionPayload: filled sub-regions ----------------------------------------------\n\\cs_new_protected:Npn \\__fastcalc_tk_region:n #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_curves:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_curves:Nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_curves:Nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-region-nn-109",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_region:Nn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_region:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_region:Nn #1#2\n  {\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#2}\n    \\fastcalc_payload_map_records:Nnn #1 { regions } { \\__fastcalc_tk_region:n {##1} }\n  }\n\n% ---- RiemannPayload: rectangles / trapezoids ----------------------------------------\n\\cs_new_protected:Npn \\__fastcalc_tk_cell:n #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_region:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_region:Nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_region:Nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-riemann-nn-110",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_riemann:Nn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_riemann:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_riemann:Nn #1#2\n  {\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#2}\n    \\fastcalc_payload_map_records:Nnn #1 { cells } { \\__fastcalc_tk_cell:n {##1} }\n  }\n\n% ---- ODEPayload: Euler polyline and slope-field segments ----------------------------\n\\cs_new_protected:Npn \\__fastcalc_tk_euler:n #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_riemann:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_riemann:Nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_riemann:Nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-ode-nnn-111",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_ode:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_ode:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_ode:Nnn #1#2#3\n  {\n    \\tl_clear:N \\l__fastcalc_tk_pts_tl\n    \\fastcalc_payload_map_records:Nnn #1 { euler } { \\__fastcalc_tk_euler:n {##1} }\n    \\tl_if_empty:NF \\l__fastcalc_tk_pts_tl\n      { \\draw [ #2 ] plot ~ coordinates ~ { \\l__fastcalc_tk_pts_tl } ; }\n    \\fp_set:Nn \\l__fastcalc_tk_len_fp { 0.1 }\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#3}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_ode:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_ode:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_ode:Nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-special-points-nn-112",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_special_points:Nn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_special_points:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_special_points:Nn #1#2\n  {\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#2}\n    \\fastcalc_payload_map_records:Nnn #1 { zeros } { \\__fastcalc_tk_zero:n {##1} }\n    \\fastcalc_payload_map_records:Nnn #1 { extrema } { \\__fastcalc_tk_point:n {##1} }\n    \\fastcalc_payload_map_records:Nnn #1 { inflections } { \\__fastcalc_tk_point:n {##1} }\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_special_points:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_special_points:Nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_special\\_points:Nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-asymptotes-nnn-114",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_asymptotes:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_asymptotes:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_asymptotes:Nnn #1#2#3\n  {\n    \\__fastcalc_tk_set_bounds:n {#2}\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#3}\n    \\fastcalc_payload_map_records:Nnn #1 { vertical }   { \\__fastcalc_tk_asym_v:n {##1} }\n    \\fastcalc_payload_map_records:Nnn #1 { horizontal } { \\__fastcalc_tk_asym_h:n {##1} }\n    \\fastcalc_payload_map_records:Nnn #1 { oblique }    { \\__fastcalc_tk_asym_o:n {##1} }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_asymptotes:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_asymptotes:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_asymptotes:Nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-tangents-nnn-115",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_tangents:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_tangents:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_tangents:Nnn #1#2#3\n  {\n    \\__fastcalc_tk_set_bounds:n {#2}\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#3}\n    \\fastcalc_payload_map_records:Nnn #1 { tangents } { \\__fastcalc_tk_tangent:n {##1} }\n  }\n\n% ---- LabelPoints: automatic anchor selection for SpecialPointsPayload -------",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_tangents:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_tangents:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_tangents:Nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-label-points-nnn-116",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_label_points:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_label_points:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_label_points:Nnn #1#2#3\n  {\n    \\__fastcalc_tk_set_bounds:n {#2}\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#3}\n    \\bool_if:NT \\l__fastcalc_tk_extrema_bool\n      { \\fastcalc_payload_map_records:Nnn #1 { extrema } { \\__fastcalc_tk_lbl_extremum:n {##1} } }\n    \\bool_if:NT \\l__fastcalc_tk_zeros_bool\n      { \\fastcalc_payload_map_records:Nnn #1 { zeros } { \\__fastcalc_tk_lbl_zero:n {##1} } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_label_points:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_label_points:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_label\\_points:Nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-plot-n-118",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_plot:n",
              "title": "Hàm lõi expl3: \\fastcalc_plot:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_plot:n #1\n  {\n    \\fastcalc_vp_reset:\n    \\tl_clear:N \\l__fastcalc_pl_func_tl\n    \\tl_set:Nn  \\l__fastcalc_pl_range_tl   { -5 , 5 }\n    \\tl_set:Nn  \\l__fastcalc_pl_samples_tl { 80 }\n    \\tl_set:Nn  \\l__fastcalc_pl_yclip_tl   { 6 }\n    \\tl_clear:N \\l__fastcalc_pl_curves_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_plot:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_plot:n",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_plot:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tk-draw-ep-nnn-119",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_tk_draw_ep:nnn",
              "title": "Hàm lõi expl3: \\__fastcalc_tk_draw_ep:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_tk_draw_ep:nnn #1#2#3\n  {\n    % #1 = closed|open, #2 = x, #3 = y\n    \\tl_set:Ne \\l__fastcalc_tk_xl_tl { \\__fastcalc_tk_mapx:n {#2} }\n    \\tl_set:Ne \\l__fastcalc_tk_yl_tl { \\__fastcalc_tk_mapy:n {#3} }\n    \\str_if_eq:nnTF {#1} { closed }\n      {\n        \\exp_args:NNV \\__fastcalc_tk_dr:Nn \\fill \\l__fastcalc_tk_opts_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_tk_draw_ep:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_tk_draw_ep:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_tk\\_draw\\_ep:nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-endpoints-nnn-120",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_endpoints:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_endpoints:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_endpoints:Nnn #1#2#3\n  {\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#3}\n    \\fastcalc_payload_map_records:Nnn #1 { curves } { \\__fastcalc_tk_ep_curve:n {##1} }\n  }\n\\NewDocumentCommand \\CalcDrawEndpoints { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_endpoints:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_endpoints:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_endpoints:Nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tk-proj-one-n-121",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_tk_proj_one:n",
              "title": "Hàm lõi expl3: \\__fastcalc_tk_proj_one:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_tk_proj_one:n #1\n  {\n    \\tl_set:Nn \\l__fastcalc_tk_rec_tl {#1}\n    \\__fastcalc_tk_getnum:VnN \\l__fastcalc_tk_rec_tl { x_val } \\l__fastcalc_tk_a_tl\n    \\__fastcalc_tk_getnum:VnN \\l__fastcalc_tk_rec_tl { y_val } \\l__fastcalc_tk_b_tl\n    \\tl_set:Ne \\l__fastcalc_tk_xl_tl { \\__fastcalc_tk_mapx:n { \\l__fastcalc_tk_a_tl } }\n    \\tl_set:Ne \\l__fastcalc_tk_yl_tl { \\__fastcalc_tk_mapy:n { \\l__fastcalc_tk_b_tl } }\n    \\tl_set:Ne \\l__fastcalc_tk_xr_tl { \\__fastcalc_tk_mapx:n { 0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_tk_proj_one:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_tk_proj_one:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_tk\\_proj\\_one:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-projections-nnn-122",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_projections:Nnn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_projections:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_projections:Nnn #1#2#3\n  {\n    \\tl_set:Nn \\l__fastcalc_tk_opts_tl {#3}\n    \\fastcalc_payload_map_records:Nnn #1 { extrema } { \\__fastcalc_tk_proj_one:n {##1} }\n  }\n\\NewDocumentCommand \\CalcDrawProjections { m O{} m }\n  {\n    \\__fastcalc_user_fetch:n {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_projections:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_projections:Nnn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_projections:Nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tikz-legend-nn-123",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tikz_legend:nn",
              "title": "Hàm lõi expl3: \\fastcalc_tikz_legend:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tikz_legend:nn #1#2\n  {\n    % #1 = pos (true | north east | north west | south east | south west), #2 = clist of labels\n    \\tl_set:Nn \\l__fastcalc_tk_xl_tl { \\fp_to_decimal:n { \\l__fastcalc_vp_w_fp - 0.2 } }\n    \\tl_set:Nn \\l__fastcalc_tk_yl_tl { \\fp_to_decimal:n { \\l__fastcalc_vp_h_fp - 0.2 } }\n    \\tl_set:Nn \\l__fastcalc_tk_anchor_tl { north~east }\n    \\str_case:nnF {#1}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tikz_legend:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tikz_legend:nn",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tikz\\_legend:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tkztab-build-n-125",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_tkztab_build:N",
              "title": "Hàm lõi expl3: \\fastcalc_tkztab_build:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tkztab-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_tkztab_build:N #1\n  {\n    \\seq_clear:N \\l__fastcalc_tkz_nodes_seq\n    \\seq_clear:N \\l__fastcalc_tkz_ints_seq\n    \\fastcalc_payload_map_records:Nnn #1 { nodes } { \\__fastcalc_tkz_collect_node:n {##1} }\n    \\fastcalc_payload_map_records:Nnn #1 { intervals } { \\__fastcalc_tkz_collect_int:n {##1} }\n    \\int_set:Nn \\l__fastcalc_tkz_n_int { \\seq_count:N \\l__fastcalc_tkz_nodes_seq }\n    \\tl_gclear:N \\g_fastcalc_tkz_x_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_tkztab_build:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_tkztab_build:N",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_tkztab\\_build:N}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tkztab-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tkz-resolve-payload-n-126",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_tkz_resolve_payload:n",
              "title": "Hàm lõi expl3: \\__fastcalc_tkz_resolve_payload:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tkztab-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_tkz_resolve_payload:n #1\n  {\n    \\bool_set_false:N \\l__fastcalc_user_ok_bool\n    \\tl_if_in:nnTF {#1} { = }\n      {\n        \\prop_clear:N \\l__fastcalc_user_cur_prop\n        \\__fastcalc_user_keys:n {#1}\n        \\exp_args:NV \\fastcalc_get_variation_table:nN",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_tkz_resolve_payload:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_tkz_resolve_payload:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_tkz\\_resolve\\_payload:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tkztab-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-user-tkztab-nn-127",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_user_tkztab:nn",
              "title": "Hàm lõi expl3: \\__fastcalc_user_tkztab:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tkztab-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_user_tkztab:nn #1#2\n  {\n    \\__fastcalc_tkz_resolve_payload:n {#2}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\fastcalc_tkztab_build:N \\l__fastcalc_user_cur_prop\n        \\begin{tikzpicture}\n          \\__fastcalc_tkz_init:nV {#1} \\g_fastcalc_tkz_x_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_user_tkztab:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_user_tkztab:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_user\\_tkztab:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tkztab-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tkz-set-theme-n-128",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_tkz_set_theme:n",
              "title": "Hàm lõi expl3: \\__fastcalc_tkz_set_theme:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tkztab-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_tkz_set_theme:n #1\n  {\n    \\cs_if_exist:NTF \\__fastcalc_std_norm_theme:nN\n      { \\__fastcalc_std_norm_theme:nN {#1} \\l_tmpa_tl \\tl_gset_eq:NN \\g__fastcalc_tkz_theme_tl \\l_tmpa_tl }\n      { \\tl_gset:Ne \\g__fastcalc_tkz_theme_tl { \\str_lowercase:f { \\tl_trim_spaces:n {#1} } } }\n  }\n\n\\tl_new:N \\l__fastcalc_tkz_sign_lbl_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_tkz_set_theme:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_tkz_set_theme:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_tkz\\_set\\_theme:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tkztab-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-tkz-sign-init-nv-130",
              "groupId": "func-compute-internal-expl3",
              "name": "\\__fastcalc_tkz_sign_init:nV",
              "title": "Hàm lõi expl3: \\__fastcalc_tkz_sign_init:nV",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-tkztab-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastcalc_tkz_sign_init:nV #1#2\n  {\n    \\tl_set:Nn \\l__fastcalc_tkz_sign_lbl_tl { $f'(x)$ }\n    \\tl_if_blank:nF {#1} { \\keys_set:nn { fastcalc / tkz_sign } {#1} }\n    \\use:e\n      {\n        \\exp_not:N \\tkzTabInit\n          [ lgt = 1.6 , espcl = 1.6 ]",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastcalc_tkz_sign_init:nV",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastcalc_tkz_sign_init:nV",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastcalc\\_tkz\\_sign\\_init:nV}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-tkztab-driver.sty"
            },
            {
              "id": "func-compute-int-fastcalc-vp-reset-132",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_vp_reset:",
              "title": "Hàm lõi expl3: \\fastcalc_vp_reset:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-viewport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_vp_reset:\n  {\n    \\fp_set:Nn \\l__fastcalc_vp_w_fp { 8 }\n    \\fp_set:Nn \\l__fastcalc_vp_h_fp { 6 }\n    \\fp_set:Nn \\l__fastcalc_vp_xmin_fp { -5 }\n    \\fp_set:Nn \\l__fastcalc_vp_xmax_fp { 5 }\n    \\fp_set:Nn \\l__fastcalc_vp_ymin_fp { -5 }\n    \\fp_set:Nn \\l__fastcalc_vp_ymax_fp { 5 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_vp_reset:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_vp_reset:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_vp\\_reset:}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-viewport.code.tex"
            },
            {
              "id": "func-compute-int-fastcalc-vp-scan-curve-n-133",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_vp_scan_curve:N",
              "title": "Hàm lõi expl3: \\fastcalc_vp_scan_curve:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-viewport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_vp_scan_curve:N #1\n  {\n    \\bool_set_false:N \\l__fastcalc_vp_has_data_bool\n    \\fastcalc_payload_map_records:Nnn #1 { curves } { \\__fastcalc_vp_scan_curve:n {##1} }\n  }\n\\cs_new_protected:Npn \\fastcalc_vp_scan_curve_keep:N #1\n  { \\fastcalc_payload_map_records:Nnn #1 { curves } { \\__fastcalc_vp_scan_curve:n {##1} } }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_vp_scan_curve:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_vp_scan_curve:N",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_vp\\_scan\\_curve:N}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-viewport.code.tex"
            },
            {
              "id": "func-compute-int-fastcalc-vp-finalize-134",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_vp_finalize:",
              "title": "Hàm lõi expl3: \\fastcalc_vp_finalize:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-viewport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_vp_finalize:\n  {\n    % Determine raw bounds from data or defaults\n    \\bool_if:NTF \\l__fastcalc_vp_has_data_bool\n      {\n        \\fp_set_eq:NN \\l__fastcalc_vp_rxmin_fp \\l__fastcalc_vp_dxmin_fp\n        \\fp_set_eq:NN \\l__fastcalc_vp_rxmax_fp \\l__fastcalc_vp_dxmax_fp\n        \\fp_set_eq:NN \\l__fastcalc_vp_rymin_fp \\l__fastcalc_vp_dymin_fp",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_vp_finalize:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_vp_finalize:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_vp\\_finalize:}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-viewport.code.tex"
            },
            {
              "id": "func-compute-int-fastcalc-vp-draw-axes-135",
              "groupId": "func-compute-internal-expl3",
              "name": "\\fastcalc_vp_draw_axes:",
              "title": "Hàm lõi expl3: \\fastcalc_vp_draw_axes:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastcalc-viewport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastcalc_vp_draw_axes:\n  {\n    \\tl_set:Ne \\l__fastcalc_vp_tx_tl { \\fp_to_decimal:n { \\l__fastcalc_vp_w_fp } }\n    \\tl_set:Ne \\l__fastcalc_vp_lbl_tl { \\fp_to_decimal:n { \\l__fastcalc_vp_h_fp } }\n    % 1. Grid lines\n    \\bool_if:NT \\l__fastcalc_vp_grid_bool\n      {\n        \\seq_map_inline:Nn \\l__fastcalc_vp_xticks_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastcalc_vp_draw_axes:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastcalc_vp_draw_axes:",
              "previewLatex": "\\texttt{\\textbackslash fastcalc\\_vp\\_draw\\_axes:}",
              "exampleCaption": "Định nghĩa tại drivers/fastcalc-viewport.code.tex"
            }
          ]
        },
        {
          "id": "func-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fastcalc.sty.",
          "commands": [
            {
              "id": "func-compute-key-fastcalc-conic-0",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / conic",
              "title": "Không gian khóa l3keys: fastcalc / conic",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / conic trong src/fastcalc-analysis-conic.sty.",
              "definition": "\\keys_define:nn { fastcalc / conic }\n  {\n    name   .tl_set:N = \\l__fastcalc_cn_name_tl ,\n    type   .tl_set:N = \\l__fastcalc_cn_type_tl ,\n    a      .tl_set:N = \\l__fastcalc_cn_a_tl ,\n    b      .tl_set:N = \\l__fastcalc_cn_b_tl ,\n    p      .tl_set:N = \\l__fastcalc_cn_p_tl ,\n    center .clist_set:N = \\l__fastcalc_cn_center_clist ,\n    axis   .tl_set:N = \\l__fastcalc_cn_axis_tl ,\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / conic } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / conic } { }",
              "previewLatex": "\\texttt{fastcalc / conic}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-analysis-conic.sty"
            },
            {
              "id": "func-compute-key-fastcalc-paramcond-1",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / paramcond",
              "title": "Không gian khóa l3keys: fastcalc / paramcond",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / paramcond trong src/fastcalc-analysis-paramcond.sty.",
              "definition": "\\keys_define:nn { fastcalc / paramcond }\n  {\n    direction .tl_set:N   = \\l__fastcalc_pc_dir_tl ,\n    on        .clist_set:N = \\l__fastcalc_pc_on_clist ,\n    count     .tl_set:N   = \\l__fastcalc_pc_count_tl ,\n    relation  .tl_set:N   = \\l__fastcalc_pc_relation_tl ,\n    shape     .tl_set:N   = \\l__fastcalc_pc_shape_tl ,\n    value     .tl_set:N   = \\l__fastcalc_pc_value_tl ,\n  }\n\\bool_new:N  \\g__fastcalc_pc_done_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / paramcond } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / paramcond } { }",
              "previewLatex": "\\texttt{fastcalc / paramcond}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-analysis-paramcond.sty"
            },
            {
              "id": "func-compute-key-fastcalc-get-2",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / get",
              "title": "Không gian khóa l3keys: fastcalc / get",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / get trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc / get }\n  {\n    func           .tl_set:N = \\l__fastcalc_api_func_tl ,\n    first          .tl_set:N = \\l__fastcalc_api_func_tl ,\n    second         .tl_set:N = \\l__fastcalc_api_second_tl ,\n    with           .tl_set:N = \\l__fastcalc_api_with_tl ,\n    range          .clist_set:N = \\l__fastcalc_api_range_clist ,\n    domain-crop    .clist_set:N = \\l__fastcalc_api_range_clist ,\n    domain_crop    .meta:n = { domain-crop = {#1} } ,\n    rhs            .clist_set:N = \\l__fastcalc_api_rhs_clist ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / get } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / get } { }",
              "previewLatex": "\\texttt{fastcalc / get}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-newobj-19",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / newobj",
              "title": "Không gian khóa l3keys: fastcalc / newobj",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / newobj trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc / newobj }\n  {\n    name  .tl_set:N = \\l__fastcalc_api_name_tl ,\n    of    .tl_set:N = \\l__fastcalc_api_of_tl ,\n    op    .tl_set:N = \\l__fastcalc_api_op_tl ,\n    outer .tl_set:N = \\l__fastcalc_api_outer_tl ,\n    inner .tl_set:N = \\l__fastcalc_api_inner_tl ,\n  }\n\\cs_new_protected:Npn \\__fastcalc_api_newobj_keys:n #1\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / newobj } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / newobj } { }",
              "previewLatex": "\\texttt{fastcalc / newobj}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-shape-28",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / shape",
              "title": "Không gian khóa l3keys: fastcalc / shape",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / shape trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc / shape }\n  {\n    name     .tl_set:N = \\l__fastcalc_api_sname_tl ,\n    knots    .tl_set:N = \\l__fastcalc_api_sknots_tl ,\n    vertices .tl_set:N = \\l__fastcalc_api_sverts_tl ,\n    of       .tl_set:N = \\l__fastcalc_api_sof_tl ,\n    x0       .tl_set:N = \\l__fastcalc_api_sx_tl ,\n    y0       .tl_set:N = \\l__fastcalc_api_sy_tl ,\n  }\n\\cs_new_protected:Npn \\__fastcalc_api_shape_keys:n #1",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / shape } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / shape } { }",
              "previewLatex": "\\texttt{fastcalc / shape}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-pw-32",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / pw",
              "title": "Không gian khóa l3keys: fastcalc / pw",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / pw trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc / pw }\n  {\n    name     .tl_set:N = \\l__fastcalc_api_pw_name_tl ,\n    func     .tl_set:N = \\l__fastcalc_api_pw_name_tl ,\n    branches .tl_set:N = \\l__fastcalc_api_pw_br_tl ,\n    cond     .tl_set:N = \\l__fastcalc_api_pw_cond_tl ,\n    expr     .tl_set:N = \\l__fastcalc_api_pw_expr_tl ,\n  }\n\n\\cs_new_protected:Npn \\fastcalc_piecewise_new_kv:n #1",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / pw } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / pw } { }",
              "previewLatex": "\\texttt{fastcalc / pw}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-38",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc",
              "title": "Không gian khóa l3keys: fastcalc",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc }\n  {\n    locale .code:n = { \\fastcalc_set_locale:n {#1} } ,\n  }\n\n\\seq_new:N \\g__fastcalc_setup_stack_seq\n\\cs_new_protected:Npn \\fastcalc_setup_push:\n  {\n    \\seq_gpush:Ne \\g__fastcalc_setup_stack_seq\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc } { }",
              "previewLatex": "\\texttt{fastcalc}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-w2-41",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / w2",
              "title": "Không gian khóa l3keys: fastcalc / w2",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / w2 trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc / w2 }\n  {\n    func  .tl_set:N = \\l__fastcalc_api_func_tl ,\n    at    .tl_set:N = \\l__fastcalc_api_lim_at_tl ,\n    dir   .tl_set:N = \\l__fastcalc_api_lim_dir_tl ,\n    f1    .tl_set:N = \\l__fastcalc_api_ci_fa_tl ,\n    f2    .tl_set:N = \\l__fastcalc_api_ci_fb_tl ,\n    range .code:n   = { \\__fastcalc_api_range:n {#1} } ,\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / w2 } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / w2 } { }",
              "previewLatex": "\\texttt{fastcalc / w2}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-wiii-45",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / wiii",
              "title": "Không gian khóa l3keys: fastcalc / wiii",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / wiii trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc / wiii }\n  {\n    name        .tl_set:N = \\l__fastcalc_api_wiii_name_tl ,\n    func        .tl_set:N = \\l__fastcalc_api_func_tl ,\n    rhs         .tl_set:N = \\l__fastcalc_api_func_tl ,\n    x           .tl_set:N = \\l__fastcalc_api_wiii_x_tl ,\n    y           .tl_set:N = \\l__fastcalc_api_wiii_y_tl ,\n    r           .tl_set:N = \\l__fastcalc_api_wiii_r_tl ,\n    t-range     .code:n   = { \\__fastcalc_api_range:n {#1} } ,\n    t_range     .meta:n   = { t-range = {#1} } ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / wiii } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / wiii } { }",
              "previewLatex": "\\texttt{fastcalc / wiii}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-wiv-53",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / wiv",
              "title": "Không gian khóa l3keys: fastcalc / wiv",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / wiv trong src/fastcalc-api.sty.",
              "definition": "\\keys_define:nn { fastcalc / wiv }\n  {\n    name  .tl_set:N = \\l__fastcalc_api_wiii_name_tl ,\n    eq    .tl_set:N = \\l__fastcalc_api_wiv_eq_tl ,\n    func  .tl_set:N = \\l__fastcalc_api_func_tl ,\n    upper .tl_set:N = \\l__fastcalc_api_wiv_up_tl ,\n    lower .tl_set:N = \\l__fastcalc_api_wiv_lo_tl ,\n    from  .tl_set:N = \\l__fastcalc_api_a_tl ,\n    to    .tl_set:N = \\l__fastcalc_api_b_tl ,\n    range .code:n   = { \\__fastcalc_api_range:n {#1} } ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / wiv } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / wiv } { }",
              "previewLatex": "\\texttt{fastcalc / wiv}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-api.sty"
            },
            {
              "id": "func-compute-key-fastcalc-function-69",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / function",
              "title": "Không gian khóa l3keys: fastcalc / function",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / function trong src/fastcalc-store.sty.",
              "definition": "\\keys_define:nn { fastcalc / function }\n  {\n    name   .tl_set:N = \\l__fastcalc_new_name_tl ,\n    expr   .tl_set:N = \\l__fastcalc_new_expr_tl ,\n    var    .tl_set:N = \\l__fastcalc_new_var_tl ,\n    params .clist_set:N = \\l__fastcalc_new_params_clist ,\n    domain .tl_set:N = \\l__fastcalc_new_domain_tl ,\n  }\n\\cs_new_protected:Npn \\__fastcalc_store_ensure_containers:n #1\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / function } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / function } { }",
              "previewLatex": "\\texttt{fastcalc / function}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-key-fastcalc-pw-branch-76",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / pw_branch",
              "title": "Không gian khóa l3keys: fastcalc / pw_branch",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / pw_branch trong src/fastcalc-store.sty.",
              "definition": "\\keys_define:nn { fastcalc / pw_branch }\n  {\n    cond .tl_set:N = \\l__fastcalc_pw_cond_tl,\n    expr .tl_set:N = \\l__fastcalc_pw_expr_tl,\n  }\n\n\\cs_new_protected:Npn \\__fastcalc_pw_parse_side:nnn #1#2#3\n  {\n    % #1 = token list before/after x, #2 = left|right, #3 = display\n    \\tl_set:Ne \\l_tmpa_tl {#1}",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / pw_branch } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / pw_branch } { }",
              "previewLatex": "\\texttt{fastcalc / pw\\_branch}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-store.sty"
            },
            {
              "id": "func-compute-key-fastcalc-fmt-89",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / fmt",
              "title": "Không gian khóa l3keys: fastcalc / fmt",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / fmt trong src/fastcalc-user.sty.",
              "definition": "\\keys_define:nn { fastcalc / fmt }\n  {\n    digits .int_set:N = \\l__fastcalc_usr_digits_int ,\n    locale .tl_set:N  = \\l__fastcalc_usr_loc_tl ,\n  }\n\\NewDocumentCommand \\CalcFormatNumber { O{} m }\n  {\n    \\int_set:Nn \\l__fastcalc_usr_digits_int { 2 }\n    \\tl_set_eq:NN \\l__fastcalc_usr_loc_tl \\g_fastcalc_locale_tl\n    \\tl_if_blank:nF {#1} { \\keys_set:nn { fastcalc / fmt } {#1} }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / fmt } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / fmt } { }",
              "previewLatex": "\\texttt{fastcalc / fmt}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-key-fastcalc-exptbl-91",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / exptbl",
              "title": "Không gian khóa l3keys: fastcalc / exptbl",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / exptbl trong src/fastcalc-user.sty.",
              "definition": "\\keys_define:nn { fastcalc / exptbl }\n  {\n    cols    .clist_set:N = \\l__fastcalc_usr_cols_clist ,\n    headers .tl_set:N    = \\l__fastcalc_usr_hdr_tl ,\n  }\n\\NewDocumentCommand \\CalcExportTable { m m O{} }\n  {\n    \\clist_set:Nn \\l__fastcalc_usr_cols_clist { x_display , y_display }\n    \\tl_clear:N \\l__fastcalc_usr_hdr_tl\n    \\tl_if_blank:nF {#3} { \\keys_set:nn { fastcalc / exptbl } {#3} }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / exptbl } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / exptbl } { }",
              "previewLatex": "\\texttt{fastcalc / exptbl}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-key-fastcalc-calcget-95",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / calcget",
              "title": "Không gian khóa l3keys: fastcalc / calcget",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / calcget trong src/fastcalc-user.sty.",
              "definition": "\\keys_define:nn { fastcalc / calcget }\n  { into .tl_set:N = \\l__fastcalc_calcget_into_tl }\n\\cs_new_protected:Npn \\__fastcalc_user_get_dot:Nnw #1#2#3.#4\\q_stop\n  {\n    \\tl_clear:N \\l__fastcalc_calcget_into_tl\n    \\tl_if_blank:nF {#2} { \\keys_set:nn { fastcalc / calcget } {#2} }\n    \\__fastcalc_user_fetch:n {#3}\n    \\bool_if:NT \\l__fastcalc_user_ok_bool\n      {\n        \\__fastcalc_user_field:n {#4}",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / calcget } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / calcget } { }",
              "previewLatex": "\\texttt{fastcalc / calcget}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastcalc-user.sty"
            },
            {
              "id": "func-compute-key-fastcalc-solid3d-100",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / solid3d",
              "title": "Không gian khóa l3keys: fastcalc / solid3d",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / solid3d trong drivers/fastcalc-projection-driver.sty.",
              "definition": "\\keys_define:nn { fastcalc / solid3d }\n  {\n    azimuth   .tl_set:N = \\l__fastcalc_pj_ang_tl ,\n    angle     .tl_set:N = \\l__fastcalc_pj_ang_tl ,\n    elevation .tl_set:N = \\l__fastcalc_pj_dep_tl ,\n    depth     .tl_set:N = \\l__fastcalc_pj_dep_tl ,\n    scale     .tl_set:N = \\l__fastcalc_pj_scl_tl ,\n    color     .tl_set:N = \\l__fastcalc_pj_col_tl ,\n  }\n\\cs_new_protected:Npn \\__fastcalc_pj_flat_pair:n #1",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / solid3d } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / solid3d } { }",
              "previewLatex": "\\texttt{fastcalc / solid3d}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-projection-driver.sty"
            },
            {
              "id": "func-compute-key-fastcalc-surface-101",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / surface",
              "title": "Không gian khóa l3keys: fastcalc / surface",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / surface trong drivers/fastcalc-projection-driver.sty.",
              "definition": "\\keys_define:nn { fastcalc / surface }\n  {\n    expr   .tl_set:N  = \\l__fastcalc_sf_expr_tl ,\n    xmin   .fp_set:N  = \\l__fastcalc_sf_xa_fp ,\n    xmax   .fp_set:N  = \\l__fastcalc_sf_xb_fp ,\n    ymin   .fp_set:N  = \\l__fastcalc_sf_ya_fp ,\n    ymax   .fp_set:N  = \\l__fastcalc_sf_yb_fp ,\n    grid   .int_set:N = \\l__fastcalc_sf_n_int ,\n    color  .tl_set:N  = \\l__fastcalc_sf_col_tl ,\n    scale  .tl_set:N  = \\l__fastcalc_sf_scl_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / surface } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / surface } { }",
              "previewLatex": "\\texttt{fastcalc / surface}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-projection-driver.sty"
            },
            {
              "id": "func-compute-key-fastcalc-theme-def-105",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / theme_def",
              "title": "Không gian khóa l3keys: fastcalc / theme_def",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / theme_def trong drivers/fastcalc-themes.code.tex.",
              "definition": "\\keys_define:nn { fastcalc / theme_def }\n  {\n    canvas          .tl_set:N   = \\l__fastcalc_th_canvas_tl,\n    grid            .tl_set:N   = \\l__fastcalc_th_grid_tl,\n    axis            .tl_set:N   = \\l__fastcalc_th_axis_tl,\n    axes            .tl_set:N   = \\l__fastcalc_th_axis_tl,\n    primary         .tl_set:N   = \\l__fastcalc_th_prim_tl,\n    curve~primary   .tl_set:N   = \\l__fastcalc_th_prim_tl,\n    curve-primary   .tl_set:N   = \\l__fastcalc_th_prim_tl,\n    secondary       .tl_set:N   = \\l__fastcalc_th_sec_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / theme_def } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / theme_def } { }",
              "previewLatex": "\\texttt{fastcalc / theme\\_def}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-themes.code.tex"
            },
            {
              "id": "func-compute-key-fastcalc-tikz-113",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / tikz",
              "title": "Không gian khóa l3keys: fastcalc / tikz",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / tikz trong drivers/fastcalc-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastcalc / tikz }\n  {\n    xmin        .fp_set:N   = \\l__fastcalc_tk_xmin_fp,\n    xmax        .fp_set:N   = \\l__fastcalc_tk_xmax_fp,\n    ymin        .fp_set:N   = \\l__fastcalc_tk_ymin_fp,\n    ymax        .fp_set:N   = \\l__fastcalc_tk_ymax_fp,\n    dot         .bool_set:N = \\l__fastcalc_tk_dot_bool,\n    extrema     .bool_set:N = \\l__fastcalc_tk_extrema_bool,\n    zeros       .bool_set:N = \\l__fastcalc_tk_zeros_bool,\n    inflections .bool_set:N = \\l__fastcalc_tk_inflections_bool,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / tikz } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / tikz } { }",
              "previewLatex": "\\texttt{fastcalc / tikz}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-key-fastcalc-plot-117",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / plot",
              "title": "Không gian khóa l3keys: fastcalc / plot",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / plot trong drivers/fastcalc-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastcalc / plot }\n  {\n    func        .tl_set:N   = \\l__fastcalc_pl_func_tl,\n    parametric  .tl_set:N   = \\l__fastcalc_pl_func_tl,\n    polar       .tl_set:N   = \\l__fastcalc_pl_func_tl,\n    implicit    .tl_set:N   = \\l__fastcalc_pl_func_tl,\n    range       .tl_set:N   = \\l__fastcalc_pl_range_tl,\n    samples     .tl_set:N   = \\l__fastcalc_pl_samples_tl,\n    y-clip      .tl_set:N   = \\l__fastcalc_pl_yclip_tl,\n    y_clip      .meta:n   = { y-clip = {#1} },",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / plot } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / plot } { }",
              "previewLatex": "\\texttt{fastcalc / plot}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-key-fastcalc-subplots-124",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / subplots",
              "title": "Không gian khóa l3keys: fastcalc / subplots",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / subplots trong drivers/fastcalc-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastcalc / subplots }\n  {\n    cols .int_set:N = \\l__fastcalc_sp_cols_int ,\n  }\n\\NewDocumentCommand \\CalcDrawSubplots { O{} +m }\n  {\n    \\int_set:Nn \\l__fastcalc_sp_cols_int { 2 }\n    \\tl_if_blank:nF {#1} { \\keys_set:nn { fastcalc / subplots } {#1} }\n    \\int_zero:N \\l__fastcalc_sp_idx_int\n    \\par\\noindent",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / subplots } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / subplots } { }",
              "previewLatex": "\\texttt{fastcalc / subplots}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-tikz-driver.sty"
            },
            {
              "id": "func-compute-key-fastcalc-tkz-sign-129",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / tkz_sign",
              "title": "Không gian khóa l3keys: fastcalc / tkz_sign",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / tkz_sign trong drivers/fastcalc-tkztab-driver.sty.",
              "definition": "\\keys_define:nn { fastcalc / tkz_sign }\n  {\n    row-label .tl_set:N = \\l__fastcalc_tkz_sign_lbl_tl ,\n    row_label .meta:n = { row-label = {#1} } ,\n  }\n\\cs_new_protected:Npn \\__fastcalc_tkz_sign_init:nV #1#2\n  {\n    \\tl_set:Nn \\l__fastcalc_tkz_sign_lbl_tl { $f'(x)$ }\n    \\tl_if_blank:nF {#1} { \\keys_set:nn { fastcalc / tkz_sign } {#1} }\n    \\use:e",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / tkz_sign } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / tkz_sign } { }",
              "previewLatex": "\\texttt{fastcalc / tkz\\_sign}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-tkztab-driver.sty"
            },
            {
              "id": "func-compute-key-fastcalc-viewport-131",
              "groupId": "func-compute-internal-keys",
              "name": "fastcalc / viewport",
              "title": "Không gian khóa l3keys: fastcalc / viewport",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastcalc / viewport trong drivers/fastcalc-viewport.code.tex.",
              "definition": "\\keys_define:nn { fastcalc / viewport }\n  {\n    width      .code:n       =\n      {\n        \\str_if_eq:eeTF { \\tl_trim_spaces:n {#1} } { auto }\n          { \\bool_set_false:N \\l__fastcalc_vp_has_w_bool }\n          { \\bool_set_true:N \\l__fastcalc_vp_has_w_bool \\__fastcalc_vp_dim_to_cm:nN {#1} \\l__fastcalc_vp_w_fp }\n      },\n    height     .code:n       =\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastcalc / viewport } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastcalc / viewport } { }",
              "previewLatex": "\\texttt{fastcalc / viewport}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastcalc-viewport.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
