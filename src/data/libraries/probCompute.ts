import type { LatexLibrary } from '../../types/latex';

export const probComputeLibrary: LatexLibrary = {
  "id": "prob-compute",
  "name": "ProbCompute · Xác suất & Tổ hợp",
  "packageTag": "fastprob.sty",
  "description": "Tổ hợp đếm, nhị thức Newton, biến cố xác suất, sơ đồ cây Bayes, phân phối xác suất và xuất bảng/cây TikZ.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 49 lệnh công khai của ProbCompute (fastprob.sty).",
      "groups": [
        {
          "id": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probversion-16",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbVersion",
              "title": "ProbVersion (src/fastprob-msg.code.tex)",
              "summary": "Trả về chuỗi phiên bản gói hiện tại (2.0.0)",
              "definition": "\\NewExpandableDocumentCommand \\ProbVersion { } { 2.0.0 }\n\\NewExpandableDocumentCommand \\ProbVersionDate { } { 2026-11-20 }\n\n\\tl_new:N   \\g__fp_on_error_tl\n\\tl_gset:Nn \\g__fp_on_error_tl { error }\n\\tl_new:N   \\g__fp_locale_tl\n\\tl_gset:Nn \\g__fp_locale_tl { vi }\n\\bool_new:N \\g__fp_strict_bool\n\\seq_new:N  \\g__fp_setup_stack_seq\n\\tl_new:N   \\l__fp_setup_tmp_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbVersion."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{fastprob}: \\textbf{\\ProbVersion}",
              "previewLatex": "\\texttt{\\textbackslash ProbVersion}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-cmd-probversiondate-17",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbVersionDate",
              "title": "ProbVersionDate (src/fastprob-msg.code.tex)",
              "summary": "Trả về ngày phát hành phiên bản gói (2026-11-20)",
              "definition": "\\NewExpandableDocumentCommand \\ProbVersionDate { } { 2026-11-20 }\n\n\\tl_new:N   \\g__fp_on_error_tl\n\\tl_gset:Nn \\g__fp_on_error_tl { error }\n\\tl_new:N   \\g__fp_locale_tl\n\\tl_gset:Nn \\g__fp_locale_tl { vi }\n\\bool_new:N \\g__fp_strict_bool\n\\seq_new:N  \\g__fp_setup_stack_seq\n\\tl_new:N   \\l__fp_setup_tmp_tl\n\\seq_new:N  \\l__fp_reqver_req_seq",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbVersionDate."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{fastprob}: \\textbf{\\ProbVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash ProbVersionDate}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-cmd-probrequireversion-18",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbRequireVersion",
              "title": "ProbRequireVersion (src/fastprob-msg.code.tex)",
              "summary": "Kiểm tra phiên bản tối thiểu yêu cầu (version-too-old)",
              "definition": "\\NewDocumentCommand \\ProbRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__fp_reqver_req_seq { . } {#1}\n    \\tl_set:Ne \\l__fp_reqver_tmp_tl { \\ProbVersion }\n    \\seq_set_split:NnV \\l__fp_reqver_cur_seq { . } \\l__fp_reqver_tmp_tl\n    \\int_compare:nNnT\n      { \\__fp_rv_number:N \\l__fp_reqver_req_seq }\n      > { \\__fp_rv_number:N \\l__fp_reqver_cur_seq }\n      { \\__fp_error:nnn { fastprob } { version-too-old } { required~#1,~loaded~\\ProbVersion } }\n  }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_rv_number:N",
                  "targetId": "prob-compute-int-fp-rv-number-n-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_error:nnn",
                  "targetId": "prob-compute-int-fp-error-nnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbRequireVersion{2.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{2.0.0}: đạt (hiện tại \\textbf{\\ProbVersion}).",
              "previewLatex": "\\texttt{\\textbackslash ProbRequireVersion}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-cmd-probsetup-19",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbSetup",
              "title": "ProbSetup (src/fastprob-msg.code.tex)",
              "summary": "Cấu hình tập trung (on-error, locale, strict)",
              "definition": "\\NewDocumentCommand \\ProbSetup { m }\n  { \\keys_set:nn { fastprob / setup } {#1} }\n\n\\NewDocumentCommand \\ProbSetupPush { }\n  {\n    \\seq_gpush:Nx \\g__fp_setup_stack_seq\n      {\n        on-error = \\g__fp_on_error_tl ,\n        locale   = \\g__fp_locale_tl ,\n        strict   = \\bool_if:NTF \\g__fp_strict_bool { true } { false }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbSetup."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbSetup{on-error=warning, locale=vi, strict=true}\n\\ProbCount{c1}[op=comb, n=5, k=2]\nSố tổ hợp: \\(C_5^2 = \\ProbVal{c1.value}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbSetup}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-cmd-probsetuppush-20",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbSetupPush",
              "title": "ProbSetupPush (src/fastprob-msg.code.tex)",
              "summary": "Lưu snapshot cấu hình \\ProbSetup vào ngăn xếp",
              "definition": "\\NewDocumentCommand \\ProbSetupPush { }\n  {\n    \\seq_gpush:Nx \\g__fp_setup_stack_seq\n      {\n        on-error = \\g__fp_on_error_tl ,\n        locale   = \\g__fp_locale_tl ,\n        strict   = \\bool_if:NTF \\g__fp_strict_bool { true } { false }\n      }\n  }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbSetupPush",
                "parameters": []
              },
              "exampleCode": "\\ProbSetupPush\n\\ProbSetup{on-error=silent, locale=en}\n\\ProbSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{ProbSetup}.",
              "previewLatex": "\\texttt{\\textbackslash ProbSetupPush}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-cmd-probsetuppop-21",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbSetupPop",
              "title": "ProbSetupPop (src/fastprob-msg.code.tex)",
              "summary": "Khôi phục cấu hình \\ProbSetup từ đỉnh ngăn xếp",
              "definition": "\\NewDocumentCommand \\ProbSetupPop { }\n  {\n    \\seq_gpop:NNT \\g__fp_setup_stack_seq \\l__fp_setup_tmp_tl\n      { \\keys_set:nV { fastprob / setup } \\l__fp_setup_tmp_tl }\n  }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbSetupPop."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbSetupPop",
                "parameters": []
              },
              "exampleCode": "\\ProbSetupPush\n\\ProbSetup{locale=en}\n\\ProbSetupPop\nNgăn xếp cấu hình \\texttt{ProbSetup} đã được khôi phục.",
              "previewLatex": "\\texttt{\\textbackslash ProbSetupPop}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-cmd-probclearworkspace-25",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbClearWorkspace",
              "title": "ProbClearWorkspace (src/fastprob-store.code.tex)",
              "summary": "Xóa toàn bộ đối tượng đã đăng ký trong workspace hiện tại",
              "definition": "\\NewDocumentCommand \\ProbClearWorkspace { }\n  {\n    \\seq_map_inline:Nn \\g__fastprob_scope_ids_seq\n      {\n        \\prop_if_exist:cT { g__fastprob_obj_##1_prop } { \\prop_gclear:c { g__fastprob_obj_##1_prop } }\n        \\prop_if_exist:cT { g__fastprob_cache_##1_prop } { \\prop_gclear:c { g__fastprob_cache_##1_prop } }\n      }\n    \\prop_gclear:N \\g__fastprob_reg_kind_prop\n    \\seq_gclear:N \\g__fastprob_scope_ids_seq\n    \\seq_gclear:N \\g__fastprob_scope_marks_seq",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbClearWorkspace."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\ProbCount{c1}[op=comb, n=5, k=2]\n\\ProbClearWorkspace\nĐã xóa toàn bộ workspace xác suất (truy vấn sau xóa: \\texttt{\\ProbVal{c1.value}}).",
              "previewLatex": "\\texttt{\\textbackslash ProbClearWorkspace}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-store.code.tex"
            },
            {
              "id": "prob-compute-cmd-probscopebegin-26",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbScopeBegin",
              "title": "ProbScopeBegin (src/fastprob-store.code.tex)",
              "summary": "Đánh dấu mốc bắt đầu phạm vi đối tượng cục bộ",
              "definition": "\\NewDocumentCommand \\ProbScopeBegin { }\n  {\n    \\seq_gpush:Nx \\g__fastprob_scope_marks_seq\n      { \\int_eval:n { \\seq_count:N \\g__fastprob_scope_ids_seq } }\n  }\n\n\\NewDocumentCommand \\ProbScopeEnd { }\n  {\n    \\seq_gpop:NNT \\g__fastprob_scope_marks_seq \\l__fastprob_scope_mark_tl\n      {",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbScopeBegin."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\ProbScopeBegin\n\\ProbCount{ctmp}[op=comb, n=4, k=2]\nTrong phạm vi: \\(C_4^2 = \\ProbVal{ctmp.value}\\)\n\\ProbScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash ProbScopeBegin}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-store.code.tex"
            },
            {
              "id": "prob-compute-cmd-probscopeend-27",
              "groupId": "prob-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\ProbScopeEnd",
              "title": "ProbScopeEnd (src/fastprob-store.code.tex)",
              "summary": "Thu hồi các đối tượng tạo từ \\ProbScopeBegin (và hỗ trợ môi trường ProbScope)",
              "definition": "\\NewDocumentCommand \\ProbScopeEnd { }\n  {\n    \\seq_gpop:NNT \\g__fastprob_scope_marks_seq \\l__fastprob_scope_mark_tl\n      {\n        \\int_while_do:nNnn\n          { \\seq_count:N \\g__fastprob_scope_ids_seq } > { \\l__fastprob_scope_mark_tl }\n          {\n            \\seq_gpop_right:NNT \\g__fastprob_scope_ids_seq \\l__fastprob_scope_id_tl\n              { \\__fastprob_store_delete:V \\l__fastprob_scope_id_tl }\n          }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbScopeEnd."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\ProbScopeBegin\n\\ProbCount{ctmp}[op=comb, n=4, k=2]\n\\ProbScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash ProbScopeEnd}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-store.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-2-to-hop-xac-suat-co-dien-nhi-thuc-newton",
          "name": "2. Tổ hợp, Xác suất Cổ điển & Nhị thức Newton",
          "description": "Nhóm lệnh 2. Tổ hợp, Xác suất Cổ điển & Nhị thức Newton thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probcount-4",
              "groupId": "prob-compute-grp-2-to-hop-xac-suat-co-dien-nhi-thuc-newton",
              "name": "\\ProbCount",
              "title": "ProbCount (src/fastprob-comb.code.tex)",
              "summary": "Giai thừa, chỉnh hợp, tổ hợp, lặp, hoán vị lặp, mất thứ tự, Stirling loại 2, Catalan",
              "definition": "\\NewDocumentCommand\\ProbCount{m O{}}\n {\n  \\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{count}{}{#2}{op,n,k,parts,sep,print}{\\__fp_count:n}}\n   {\\__fp_solver:nnnnn{count}{#1}{#2}{op,n,k,parts,sep,print}{\\__fp_count:n}}\n }\n\\cs_new_protected:Npn \\__fp_count:n #1\n {\n  \\__fp_required:nN{op}\\l__fp_op_tl\n  \\__fp_nat_option:nnN{n}{200}\\l__fp_n_int",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbCount."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_count:n",
                  "targetId": "prob-compute-int-fp-count-n-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_required:nN",
                  "targetId": "prob-compute-int-fp-required-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_nat_option:nnN",
                  "targetId": "prob-compute-int-fp-nat-option-nnn-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbCount{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbCount{c1}[op=comb, n=52, k=5]\nSố cách chọn 5 lá từ 52 lá: \\(\\ProbVal{c1.value}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbCount}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-comb.code.tex"
            },
            {
              "id": "prob-compute-cmd-probclassical-5",
              "groupId": "prob-compute-grp-2-to-hop-xac-suat-co-dien-nhi-thuc-newton",
              "name": "\\ProbClassical",
              "title": "ProbClassical (src/fastprob-comb.code.tex)",
              "summary": "Xác suất cổ điển $P(A) = n(A)/n(\\Omega)$ và biến cố đối",
              "definition": "\\NewDocumentCommand\\ProbClassical{m O{}}\n {\n  \\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{classical}{}{#2}{favorable,omega,complement}{\\__fp_classical:n}}\n   {\\__fp_solver:nnnnn{classical}{#1}{#2}{favorable,omega,complement}{\\__fp_classical:n}}\n }\n\\cs_new_protected:Npn \\__fp_classical:n #1\n {\n  \\__fp_required:nN{favorable}\\l__fp_formula_tl\n  \\__fp_required:nN{omega}\\l__fp_value_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbClassical."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_classical:n",
                  "targetId": "prob-compute-int-fp-classical-n-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_required:nN",
                  "targetId": "prob-compute-int-fp-required-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbClassical{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbClassical{cl}[favorable={C(6,2)*C(4,1)+C(6,3)}, omega={C(10,3)}]\nXác suất: \\(P = \\ProbPrint{cl.prob}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbClassical}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-comb.code.tex"
            },
            {
              "id": "prob-compute-cmd-probnewton-22",
              "groupId": "prob-compute-grp-2-to-hop-xac-suat-co-dien-nhi-thuc-newton",
              "name": "\\ProbNewton",
              "title": "ProbNewton (src/fastprob-newton.code.tex)",
              "summary": "Khai triển nhị thức Newton $(a + b)^n$, số hạng tổng quát, hệ số theo lũy thừa, hệ số lớn nhất",
              "definition": "\\NewDocumentCommand\\ProbNewton{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{newton}{}{#2}{expr,var,find-power,find-max-coeff,order}{\\__fp_newton:n}}\n   {\\__fp_solver:nnnnn{newton}{#1}{#2}{expr,var,find-power,find-max-coeff,order}{\\__fp_newton:n}}}\n\n\\tl_new:N\\l__fp_newton_expr_tl\n\\tl_new:N\\l__fp_newton_var_tl\n\\tl_new:N\\l__fp_newton_target_tl\n\\tl_new:N\\l__fp_newton_order_tl\n\\tl_new:N\\l__fp_newton_expansion_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbNewton."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_newton:n",
                  "targetId": "prob-compute-int-fp-newton-n-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbNewton{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbNewton{nw}[expr={(2*x-3/x^2)^6}, find-power=0, find-max-coeff=true]\nTổng số hạng: \\(\\ProbVal{nw.term_count}\\), hệ số lớn nhất: \\(\\ProbVal{nw.max_coeff}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbNewton}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-newton.code.tex"
            },
            {
              "id": "prob-compute-cmd-proburn-30",
              "groupId": "prob-compute-grp-2-to-hop-xac-suat-co-dien-nhi-thuc-newton",
              "name": "\\ProbUrn",
              "title": "ProbUrn (src/fastprob-urn.code.tex)",
              "summary": "Bài toán hộp bi (hoàn lại / không hoàn lại, có / không thứ tự)",
              "definition": "\\NewDocumentCommand\\ProbUrn{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{urn}{}{#2}{items,draw,replace,ordered,event}{\\__fp_urn:n}}\n   {\\__fp_solver:nnnnn{urn}{#1}{#2}{items,draw,replace,ordered,event}{\\__fp_urn:n}}}\n\n\\prop_new:N\\l__fp_items_prop\n\\prop_new:N\\l__fp_urn_suffix_prop\n\\seq_new:N\\l__fp_colors_seq\n\\tl_new:N\\l__fp_weight_tl\n\\tl_new:N\\l__fp_urn_result_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbUrn."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_urn:n",
                  "targetId": "prob-compute-int-fp-urn-n-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbUrn{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbUrn{urn}[items={red:6, blue:4}, draw=3, event={red>=2}]\nXác suất lấy được ít nhất 2 bi đỏ: \\(P = \\ProbPrint{urn.prob}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbUrn}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-urn.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-3-bien-co-bao-ham-loai-tru-khong-gian-mau",
          "name": "3. Biến cố, Bao hàm–Loại trừ & Không gian mẫu",
          "description": "Nhóm lệnh 3. Biến cố, Bao hàm–Loại trừ & Không gian mẫu thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probevents-13",
              "groupId": "prob-compute-grp-3-bien-co-bao-ham-loai-tru-khong-gian-mau",
              "name": "\\ProbEvents",
              "title": "ProbEvents (src/fastprob-events.code.tex)",
              "summary": "Hệ 2–3 biến cố, xác suất hợp/giao/điều kiện, kiểm tra độc lập & xung khắc",
              "definition": "\\NewDocumentCommand\\ProbEvents{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{events}{}{#2}{count,p-a,p-b,p-c,p-ab,p-ac,p-bc,p-abc,p-union,p-a-union-b,p-a-given-b,p-b-given-a,independent,mutually-exclusive,labels}{\\__fp_events:n}}\n   {\\__fp_solver:nnnnn{events}{#1}{#2}{count,p-a,p-b,p-c,p-ab,p-ac,p-bc,p-abc,p-union,p-a-union-b,p-a-given-b,p-b-given-a,independent,mutually-exclusive,labels}{\\__fp_events:n}}}\n\\NewDocumentCommand\\ProbEventQuery{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{event-query}{}{#2}{expr,given,into}{\\__fp_event_query:n}}\n   {\\__fp_solver:nnnnn{event-query}{#1}{#2}{expr,given,into}{\\__fp_event_query:n}}}\n\n\\prop_new:N\\l__fp_ev_input_prop",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbEvents."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_events:n",
                  "targetId": "prob-compute-int-fp-events-n-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_event_query:n",
                  "targetId": "prob-compute-int-fp-event-query-n-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbEvents{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbEvents{ev}[p-a=.6, p-b=.5, p-ab=.3]\nXác suất hợp: \\(P(A\\cup B) = \\ProbPrint{ev.p_union}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbEvents}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-events.code.tex"
            },
            {
              "id": "prob-compute-cmd-probeventquery-14",
              "groupId": "prob-compute-grp-3-bien-co-bao-ham-loai-tru-khong-gian-mau",
              "name": "\\ProbEventQuery",
              "title": "ProbEventQuery (src/fastprob-events.code.tex)",
              "summary": "Truy vấn biểu thức biến cố và xác suất có điều kiện từ đối tượng \\ProbEvents",
              "definition": "\\NewDocumentCommand\\ProbEventQuery{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{event-query}{}{#2}{expr,given,into}{\\__fp_event_query:n}}\n   {\\__fp_solver:nnnnn{event-query}{#1}{#2}{expr,given,into}{\\__fp_event_query:n}}}\n\n\\prop_new:N\\l__fp_ev_input_prop\n\\prop_new:N\\l__fp_matrix_prop\n\\prop_new:N\\l__fp_ev_atoms_prop\n\\int_new:N\\l__fp_ev_count_int\n\\int_new:N\\l__fp_ev_size_int",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbEventQuery."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_event_query:n",
                  "targetId": "prob-compute-int-fp-event-query-n-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbEventQuery{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbEvents{ev}[p-a=.6, p-b=.5, p-ab=.3]\n\\ProbEventQuery{ev}[expr={A and not B}, given={A or B}, into=q]\nXác suất có điều kiện: \\(P = \\ProbPrint{q.prob}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbEventQuery}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-events.code.tex"
            },
            {
              "id": "prob-compute-cmd-probincexc-15",
              "groupId": "prob-compute-grp-3-bien-co-bao-ham-loai-tru-khong-gian-mau",
              "name": "\\ProbIncExc",
              "title": "ProbIncExc (src/fastprob-incexc.code.tex)",
              "summary": "Nguyên lý bao hàm–loại trừ cho nhiều tập hợp",
              "definition": "\\NewDocumentCommand\\ProbIncExc{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{inc-exc}{}{#2}{sets,universe}{\\__fp_ie:n}}\n   {\\__fp_solver:nnnnn{inc-exc}{#1}{#2}{sets,universe}{\\__fp_ie:n}}}\n\n\\prop_new:N\\l__fp_ie_sets_prop\n\\prop_new:N\\l__fp_ie_count_prop\n\\prop_new:N\\l__fp_ie_exact_prop\n\\seq_new:N\\l__fp_ie_names_seq\n\\tl_new:N\\l__fp_ie_union_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbIncExc."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_ie:n",
                  "targetId": "prob-compute-int-fp-ie-n-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbIncExc{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbIncExc{ie}[sets={A:40,B:35,A&B:12}, universe=100]\nSố phần tử thuộc \\(A\\cup B\\): \\(\\ProbVal{ie.union}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbIncExc}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-incexc.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-4-cay-xac-suat-bang-cheo-cong-thuc-bayes",
          "name": "4. Cây Xác suất, Bảng Chéo & Công thức Bayes",
          "description": "Nhóm lệnh 4. Cây Xác suất, Bảng Chéo & Công thức Bayes thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probtable-6",
              "groupId": "prob-compute-grp-4-cay-xac-suat-bang-cheo-cong-thuc-bayes",
              "name": "\\ProbTable",
              "title": "ProbTable (src/fastprob-contingency.code.tex)",
              "summary": "Bảng thống kê chéo $r \\times c$ từ số đếm (counts) hoặc xác suất (probs)",
              "definition": "\\NewDocumentCommand\\ProbTable{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{table}{}{#2}{counts,probs,rows,cols,row-labels,col-labels}{\\__fp_table:n}}\n   {\\__fp_solver:nnnnn{table}{#1}{#2}{counts,probs,rows,cols,row-labels,col-labels}{\\__fp_table:n}}}\n\\NewDocumentCommand\\ProbTableToTree{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{table-to-tree}{}{#2}{order,into}{\\__fp_table_tree:n}}\n   {\\__fp_solver:nnnnn{table-to-tree}{#1}{#2}{order,into}{\\__fp_table_tree:n}}}\n\n\\clist_new:N\\l__fp_table_rows_clist",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbTable."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_table:n",
                  "targetId": "prob-compute-int-fp-table-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_table_tree:n",
                  "targetId": "prob-compute-int-fp-table-tree-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTable{tb}[counts={{38,2},{12,148}}, rows={A,nA}, cols={B,nB}, row-labels={{D},{H}}, col-labels={{P},{N}}]\nTổng mẫu: \\(\\ProbVal{tb.total}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbTable}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-contingency.code.tex"
            },
            {
              "id": "prob-compute-cmd-probtabletotree-7",
              "groupId": "prob-compute-grp-4-cay-xac-suat-bang-cheo-cong-thuc-bayes",
              "name": "\\ProbTableToTree",
              "title": "ProbTableToTree (src/fastprob-contingency.code.tex)",
              "summary": "Chuyển đổi bảng chéo sang đối tượng cây xác suất theo thứ tự tầng",
              "definition": "\\NewDocumentCommand\\ProbTableToTree{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{table-to-tree}{}{#2}{order,into}{\\__fp_table_tree:n}}\n   {\\__fp_solver:nnnnn{table-to-tree}{#1}{#2}{order,into}{\\__fp_table_tree:n}}}\n\n\\clist_new:N\\l__fp_table_rows_clist\n\\clist_new:N\\l__fp_table_cols_clist\n\\clist_new:N\\l__fp_table_rl_clist\n\\clist_new:N\\l__fp_table_cl_clist\n\\clist_new:N\\l__fp_table_data_clist",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbTableToTree."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_table_tree:n",
                  "targetId": "prob-compute-int-fp-table-tree-n-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbTableToTree{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTable{tb}[counts={{38,2},{12,148}}, rows={A,nA}, cols={B,nB}, row-labels={{D},{H}}, col-labels={{P},{N}}]\n\\ProbTableToTree{tb}[into=fromtab]\nTổng số phần tử trên cây: \\(\\ProbVal{fromtab.total}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbTableToTree}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-contingency.code.tex"
            },
            {
              "id": "prob-compute-cmd-probbayes-8",
              "groupId": "prob-compute-grp-4-cay-xac-suat-bang-cheo-cong-thuc-bayes",
              "name": "\\ProbBayes",
              "title": "ProbBayes (src/fastprob-contingency.code.tex)",
              "summary": "Tính xác suất hậu nghiệm Bayes & nghịch đảo bảng/cây",
              "definition": "\\NewDocumentCommand\\ProbBayes{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{bayes}{}{#2}{hypothesis,evidence,invert-into,into}{\\__fp_bayes_source:n}}\n   {\\__fp_solver:nnnnn{bayes}{#1}{#2}{hypothesis,evidence,invert-into,into}{\\__fp_bayes_source:n}}}\n\n\n\\cs_new_protected:Npn \\__fp_table_build_tree:n #1\n {\n    \\tl_clear:N\\l__fp_tree_root_tl\n    \\tl_clear:N\\l__fp_tree_spec_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbBayes."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_bayes_source:n",
                  "targetId": "prob-compute-int-fp-bayes-source-n-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_table_build_tree:n",
                  "targetId": "prob-compute-int-fp-table-build-tree-n-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbBayes{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]\n\\ProbTotalProb{T}[event=B,into=tot]\n\\ProbBayes{T}[hypothesis=A1,evidence=B,into=bs]\n\\ProbExplainBayes{bs}",
              "previewLatex": "\\texttt{\\textbackslash ProbBayes}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-contingency.code.tex"
            },
            {
              "id": "prob-compute-cmd-probtree-28",
              "groupId": "prob-compute-grp-4-cay-xac-suat-bang-cheo-cong-thuc-bayes",
              "name": "\\ProbTree",
              "title": "ProbTree (src/fastprob-tree.code.tex)",
              "summary": "Khai báo sơ đồ cây xác suất đa tầng (hỗ trợ auto tính phần bù)",
              "definition": "\\NewDocumentCommand\\ProbTree{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{tree}{}{#2}{branches,labels,root-label}{\\__fp_tree_build:n}}\n   {\\__fp_solver:nnnnn{tree}{#1}{#2}{branches,labels,root-label}{\\__fp_tree_build:n}}}\n\\NewDocumentCommand\\ProbTotalProb{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{total-prob}{}{#2}{event,into}{\\__fp_totalprob:n}}\n   {\\__fp_solver:nnnnn{total-prob}{#1}{#2}{event,into}{\\__fp_totalprob:n}}}\n\\tl_new:N\\l__fp_tree_spec_tl\n\\tl_new:N\\l__fp_tree_labels_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbTree."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_tree_build:n",
                  "targetId": "prob-compute-int-fp-tree-build-n-41",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_totalprob:n",
                  "targetId": "prob-compute-int-fp-totalprob-n-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbTree{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]\n\\ProbTotalProb{T}[event=B, into=tot]\nXác suất toàn phần \\(P(B) = \\ProbPrint{tot.prob}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbTree}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-tree.code.tex"
            },
            {
              "id": "prob-compute-cmd-probtotalprob-29",
              "groupId": "prob-compute-grp-4-cay-xac-suat-bang-cheo-cong-thuc-bayes",
              "name": "\\ProbTotalProb",
              "title": "ProbTotalProb (src/fastprob-tree.code.tex)",
              "summary": "Tính xác suất toàn phần $P(B)$ từ cây \\ProbTree",
              "definition": "\\NewDocumentCommand\\ProbTotalProb{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{total-prob}{}{#2}{event,into}{\\__fp_totalprob:n}}\n   {\\__fp_solver:nnnnn{total-prob}{#1}{#2}{event,into}{\\__fp_totalprob:n}}}\n\\tl_new:N\\l__fp_tree_spec_tl\n\\tl_new:N\\l__fp_tree_labels_tl\n\\tl_new:N\\l__fp_tree_root_tl\n\\tl_new:N\\l__fp_tree_paths_tl\n\\tl_new:N\\l__fp_tree_heads_tl\n\\tl_new:N\\l__fp_tree_matches_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbTotalProb."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_totalprob:n",
                  "targetId": "prob-compute-int-fp-totalprob-n-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbTotalProb{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]\n\\ProbTotalProb{T}[event=B, into=tot]\n\\(P(B) = \\ProbPrint{tot.prob}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbTotalProb}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-tree.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-5-bien-ngau-nhien-phan-bo-xac-suat",
          "name": "5. Biến Ngẫu nhiên & Phân bố Xác suất",
          "description": "Nhóm lệnh 5. Biến Ngẫu nhiên & Phân bố Xác suất thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probbinomial-9",
              "groupId": "prob-compute-grp-5-bien-ngau-nhien-phan-bo-xac-suat",
              "name": "\\ProbBinomial",
              "title": "ProbBinomial (src/fastprob-distributions.code.tex)",
              "summary": "Phân bố nhị thức $B(n, p)$",
              "definition": "\\NewDocumentCommand\\ProbBinomial{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{binomial}{}{#2}{n,p,var}{\\__fp_binomial:n}}\n  {\\__fp_solver:nnnnn{binomial}{#1}{#2}{n,p,var}{\\__fp_binomial:n}}}\n\\NewDocumentCommand\\ProbHypergeom{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{hypergeom}{}{#2}{pop,success,draw,var}{\\__fp_hypergeom:n}}\n  {\\__fp_solver:nnnnn{hypergeom}{#1}{#2}{pop,success,draw,var}{\\__fp_hypergeom:n}}}\n\\NewDocumentCommand\\ProbGeometric{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{geometric}{}{#2}{p,max-k,var}{\\__fp_geometric:n}}\n  {\\__fp_solver:nnnnn{geometric}{#1}{#2}{p,max-k,var}{\\__fp_geometric:n}}}\n\\NewDocumentCommand\\ProbPoisson{m O{}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbBinomial."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_binomial:n",
                  "targetId": "prob-compute-int-fp-binomial-n-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_hypergeom:n",
                  "targetId": "prob-compute-int-fp-hypergeom-n-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_geometric:n",
                  "targetId": "prob-compute-int-fp-geometric-n-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbBinomial{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbBinomial{X}[n=4, p=1/2]\nPhân bố nhị thức \\(B(4, 1/2)\\): \\(E(X) = \\ProbPrint{X.mean}\\), \\(V(X) = \\ProbPrint{X.var}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbBinomial}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-cmd-probhypergeom-10",
              "groupId": "prob-compute-grp-5-bien-ngau-nhien-phan-bo-xac-suat",
              "name": "\\ProbHypergeom",
              "title": "ProbHypergeom (src/fastprob-distributions.code.tex)",
              "summary": "Phân bố siêu bội $H(N, K, n)$",
              "definition": "\\NewDocumentCommand\\ProbHypergeom{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{hypergeom}{}{#2}{pop,success,draw,var}{\\__fp_hypergeom:n}}\n  {\\__fp_solver:nnnnn{hypergeom}{#1}{#2}{pop,success,draw,var}{\\__fp_hypergeom:n}}}\n\\NewDocumentCommand\\ProbGeometric{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{geometric}{}{#2}{p,max-k,var}{\\__fp_geometric:n}}\n  {\\__fp_solver:nnnnn{geometric}{#1}{#2}{p,max-k,var}{\\__fp_geometric:n}}}\n\\NewDocumentCommand\\ProbPoisson{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{poisson}{}{#2}{lambda,max-k,precision,var}{\\__fp_poisson:n}}\n  {\\__fp_solver:nnnnn{poisson}{#1}{#2}{lambda,max-k,precision,var}{\\__fp_poisson:n}}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbHypergeom."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_hypergeom:n",
                  "targetId": "prob-compute-int-fp-hypergeom-n-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_geometric:n",
                  "targetId": "prob-compute-int-fp-geometric-n-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_poisson:n",
                  "targetId": "prob-compute-int-fp-poisson-n-19",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbHypergeom{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbHypergeom{hyp}[pop=10, success=4, draw=3]\nKỳ vọng siêu bội: \\(E(X) = \\ProbPrint{hyp.mean}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbHypergeom}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-cmd-probgeometric-11",
              "groupId": "prob-compute-grp-5-bien-ngau-nhien-phan-bo-xac-suat",
              "name": "\\ProbGeometric",
              "title": "ProbGeometric (src/fastprob-distributions.code.tex)",
              "summary": "Phân bố hình học $G(p)$ (cắt ngưỡng max-k)",
              "definition": "\\NewDocumentCommand\\ProbGeometric{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{geometric}{}{#2}{p,max-k,var}{\\__fp_geometric:n}}\n  {\\__fp_solver:nnnnn{geometric}{#1}{#2}{p,max-k,var}{\\__fp_geometric:n}}}\n\\NewDocumentCommand\\ProbPoisson{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{poisson}{}{#2}{lambda,max-k,precision,var}{\\__fp_poisson:n}}\n  {\\__fp_solver:nnnnn{poisson}{#1}{#2}{lambda,max-k,precision,var}{\\__fp_poisson:n}}}\n\n\\int_new:N\\l__fp_rv_n_int\n\\int_new:N\\l__fp_rv_k_int\n\\int_new:N\\l__fp_rv_pop_int",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbGeometric."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_geometric:n",
                  "targetId": "prob-compute-int-fp-geometric-n-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_poisson:n",
                  "targetId": "prob-compute-int-fp-poisson-n-19",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbGeometric{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbGeometric{geo}[p=1/2, max-k=5]\nXác suất tích lũy \\(P(X \\le 3) = \\ProbPrint{geo.cdf.3}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbGeometric}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-cmd-probpoisson-12",
              "groupId": "prob-compute-grp-5-bien-ngau-nhien-phan-bo-xac-suat",
              "name": "\\ProbPoisson",
              "title": "ProbPoisson (src/fastprob-distributions.code.tex)",
              "summary": "Phân bố Poisson $\\text{Pois}(\\lambda)$ (cắt ngưỡng max-k, độ chính xác precision)",
              "definition": "\\NewDocumentCommand\\ProbPoisson{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{poisson}{}{#2}{lambda,max-k,precision,var}{\\__fp_poisson:n}}\n  {\\__fp_solver:nnnnn{poisson}{#1}{#2}{lambda,max-k,precision,var}{\\__fp_poisson:n}}}\n\n\\int_new:N\\l__fp_rv_n_int\n\\int_new:N\\l__fp_rv_k_int\n\\int_new:N\\l__fp_rv_pop_int\n\\int_new:N\\l__fp_rv_precision_int\n\\tl_new:N\\l__fp_rv_p_tl\n\\tl_new:N\\l__fp_rv_q_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbPoisson."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_poisson:n",
                  "targetId": "prob-compute-int-fp-poisson-n-19",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbPoisson{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbPoisson{poi}[lambda=2, max-k=20]\nKỳ vọng Poisson: \\(E(X) = \\ProbPrint{poi.mean}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbPoisson}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-cmd-probrvtransform-23",
              "groupId": "prob-compute-grp-5-bien-ngau-nhien-phan-bo-xac-suat",
              "name": "\\ProbRVTransform",
              "title": "ProbRVTransform (src/fastprob-rv-transform.code.tex)",
              "summary": "Biến đổi tuyến tính $aX+b$, tổng 2 biến ngẫu nhiên độc lập, cận Markov & Chebyshev",
              "definition": "\\NewDocumentCommand\\ProbRVTransform{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{rv-transform}{}{#2}{linear,sum,markov-a,chebyshev-k,var,into}{\\__fp_rv_transform:n}}\n  {\\__fp_solver:nnnnn{rv-transform}{#1}{#2}{linear,sum,markov-a,chebyshev-k,var,into}{\\__fp_rv_transform:n}}}\n\n\\tl_new:N\\l__fp_transform_into_tl\n\\tl_new:N\\l__fp_transform_arg_tl\n\\tl_new:N\\l__fp_transform_op_tl\n\\tl_new:N\\l__fp_transform_a_tl\n\\tl_new:N\\l__fp_transform_b_tl\n\\tl_new:N\\l__fp_transform_x_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbRVTransform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_rv_transform:n",
                  "targetId": "prob-compute-int-fp-rv-transform-n-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbRVTransform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbRV{rv}[dist={1/1/4, 2/1/2, 3/auto}]\n\\ProbRVTransform{rv}[linear={-2,3}, into=lin]\nKỳ vọng biến đổi \\(E(-2X+3) = \\ProbPrint{lin.mean}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbRVTransform}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-rv-transform.code.tex"
            },
            {
              "id": "prob-compute-cmd-probrv-24",
              "groupId": "prob-compute-grp-5-bien-ngau-nhien-phan-bo-xac-suat",
              "name": "\\ProbRV",
              "title": "ProbRV (src/fastprob-rv.code.tex)",
              "summary": "Khai báo biến ngẫu nhiên rời rạc hữu hạn (tính $E(X), E(X^2), V(X), \\sigma(X)$, mode, median)",
              "definition": "\\NewDocumentCommand\\ProbRV{m O{}}\n {\\IfNoValueTF{#1}{\\__fp_solver:nnnnn{rv}{}{#2}{var,dist}{\\__fp_rv:n}}\n  {\\__fp_solver:nnnnn{rv}{#1}{#2}{var,dist}{\\__fp_rv:n}}}\n\\cs_new_protected:Npn \\__fp_rv:n #1\n {\n  \\__fp_rv_reset:n{X}\n  \\__fp_required:nN{dist}\\l_tmpa_tl\n  \\tl_clear:N\\l__fp_rv_auto_tl\n  \\tl_set:Nn\\l__fp_rv_sum_tl{{0}{1}}\n  \\exp_args:NV\\clist_map_inline:nn\\l_tmpa_tl{\\__fp_rv_read:w ##1/\\q_mark\\q_stop}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbRV."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_rv:n",
                  "targetId": "prob-compute-int-fp-rv-n-31",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_rv_reset:n",
                  "targetId": "prob-compute-int-fp-rv-reset-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_required:nN",
                  "targetId": "prob-compute-int-fp-required-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_rv_read:w",
                  "targetId": "prob-compute-int-fp-rv-read-w-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbRV{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbRV{rv}[dist={1/1/4, 2/1/2, 3/auto}]\nKỳ vọng \\(E(X) = \\ProbPrint{rv.mean}\\), phương sai \\(V(X) = \\ProbPrint{rv.var}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbRV}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-rv.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-6-truy-xuat-gia-tri-bien",
          "name": "6. Truy xuất Giá trị & Biến",
          "description": "Nhóm lệnh 6. Truy xuất Giá trị & Biến thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probval-0",
              "groupId": "prob-compute-grp-6-truy-xuat-gia-tri-bien",
              "name": "\\ProbVal",
              "title": "ProbVal (src/fastprob-access.code.tex)",
              "summary": "Truy xuất dot-notation (\\ProbVal, \\ProbGet, \\ProbPrint)",
              "definition": "\\NewExpandableDocumentCommand\\ProbVal{m}\n {\\str_if_eq:nnTF{#1}{[}{\\__fp_value_option:w}{\\__fp_value:n{#1}}}\n\\cs_new:Npn \\__fp_value_option:w #1]\n {\\__fp_value_option_aux:w #1=\\q_stop}\n\\cs_new:Npn \\__fp_value_option_aux:w #1=#2\\q_stop\n {\\str_if_eq:eeTF{\\tl_trim_spaces:n{#1}}{id}\n   {\\__fp_value_option_path:w #2\\q_stop}{na}}\n\\cs_new:Npn \\__fp_value_option_path:w #1=#2\\q_stop\n {\\exp_args:Ne\\__fp_value:n{\\tl_trim_spaces:n{#1}}}\n\\cs_new:Npn \\__fp_value:n #1 {\\__fp_value:w #1.\\q_stop}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_value_option:w",
                  "targetId": "prob-compute-int-fp-value-option-w-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_value:n",
                  "targetId": "prob-compute-int-fp-value-n-3",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_value_option_aux:w",
                  "targetId": "prob-compute-int-fp-value-option-aux-w-1",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_value_option_path:w",
                  "targetId": "prob-compute-int-fp-value-option-path-w-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_value:w",
                  "targetId": "prob-compute-int-fp-value-w-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbCount{c1}[op=comb, n=5, k=2]\nGiá trị thô: \\(C_5^2 = \\ProbVal{c1.value}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbVal}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-cmd-probvalstrict-1",
              "groupId": "prob-compute-grp-6-truy-xuat-gia-tri-bien",
              "name": "\\ProbValStrict",
              "title": "ProbValStrict (src/fastprob-access.code.tex)",
              "summary": "Đọc . có kiểm tra tồn tại theo cấu hình on-error",
              "definition": "\\NewDocumentCommand \\ProbValStrict { m }\n {\n  \\tl_if_in:nnTF {#1} { . }\n   {\n    \\exp_args:Ne \\__fp_access_val_strict_check:n { #1 }\n   }\n   {\n    \\__fp_raise:nnn { fastprob } { unknown-id } {#1}\n    na\n   }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_access_val_strict_check:n",
                  "targetId": "prob-compute-int-fp-access-val-strict-check-n-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_raise:nnn",
                  "targetId": "prob-compute-int-fp-raise-nnn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbCount{c1}[op=comb, n=5, k=2]\nGiá trị kiểm tra chặt: \\(C_5^2 = \\ProbValStrict{c1.value}\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbValStrict}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-cmd-probget-2",
              "groupId": "prob-compute-grp-6-truy-xuat-gia-tri-bien",
              "name": "\\ProbGet",
              "title": "ProbGet (src/fastprob-access.code.tex)",
              "summary": "Truy xuất dot-notation (\\ProbVal, \\ProbGet, \\ProbPrint)",
              "definition": "\\NewDocumentCommand\\ProbGet{m O{}}\n {\n  \\group_begin:\\__fp_access_init:\\keys_set:nn{fastprob/access}{#2}\n  \\IfNoValueF{#1}{\\tl_set:Nn\\l__fp_access_path_tl{#1}}\n  \\exp_args:NV\\__fp_access_fetch:nN\\l__fp_access_path_tl\\l__fp_access_value_tl\n  \\bool_if:nTF{\\__fp_stage_ok_p:}\n   {\\__fp_access_assign:N\\l__fp_access_value_tl}\n   {\\group_end:}\n }\n\\NewDocumentCommand\\ProbPrint{m O{}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_access_init:",
                  "targetId": "prob-compute-int-fp-access-init-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_access_fetch:nN",
                  "targetId": "prob-compute-int-fp-access-fetch-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_access_assign:N",
                  "targetId": "prob-compute-int-fp-access-assign-n-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbClassical{cl}[favorable=3, omega=8]\n\\ProbGet{cl.prob}[into=\\MyProb]\nLưu vào macro: \\(\\MyProb\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbGet}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-cmd-probprint-3",
              "groupId": "prob-compute-grp-6-truy-xuat-gia-tri-bien",
              "name": "\\ProbPrint",
              "title": "ProbPrint (src/fastprob-access.code.tex)",
              "summary": "Truy xuất dot-notation (\\ProbVal, \\ProbGet, \\ProbPrint)",
              "definition": "\\NewDocumentCommand\\ProbPrint{m O{}}\n {\n  \\__fp_print:nn{#1}{#2}\n }\n\\cs_new_protected:Npn\\__fp_print:nn #1#2\n {\n  \\group_begin:\\__fp_access_init:\\keys_set:nn{fastprob/access}{#2}\n  \\tl_if_blank:nF{#1}{\\tl_set:Nn\\l__fp_access_path_tl{#1}}\n  \\exp_args:NV\\__fp_access_fetch:nN\\l__fp_access_path_tl\\l__fp_access_value_tl\n  \\bool_if:nT{\\__fp_stage_ok_p:}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_access_init:",
                  "targetId": "prob-compute-int-fp-access-init-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_access_fetch:nN",
                  "targetId": "prob-compute-int-fp-access-fetch-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbPrint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbClassical{cl}[favorable=3, omega=8]\nĐịnh dạng phân số: \\(\\ProbPrint{cl.prob}\\), thập phân: \\(\\ProbPrint{cl.prob}[fmt=dec, decimals=3]\\).",
              "previewLatex": "\\texttt{\\textbackslash ProbPrint}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại src/fastprob-access.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
          "name": "7. Bảng biểu, Lời giải & Đề thi THPT 2025+",
          "description": "Nhóm lệnh 7. Bảng biểu, Lời giải & Đề thi THPT 2025+ thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probbuildtruefalse-31",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbBuildTrueFalse",
              "title": "ProbBuildTrueFalse (drivers/fastprob-exam.code.tex)",
              "summary": "Sinh bộ dữ liệu 4 mệnh đề Đúng/Sai từ kết quả bài toán đã giải",
              "definition": "\\NewDocumentCommand\\ProbBuildTrueFalse{m O{}}\n {\\IfNoValueTF{#1}\n   {\\__fp_solver:nnnnn{true-false}{}{#2}{result,seed,into}{\\__fp_exam_build:n}}\n   {\\__fp_solver:nnnnn{true-false}{#1}{#2}{result,seed,into}{\\__fp_exam_build:n}}}\n\\cs_new_protected:Npn\\__fp_exam_build:n #1\n {\n  \\tl_set:Nn\\l__fp_exam_source_tl{#1}\n  \\__fp_required:nN{into}\\l__fp_exam_into_tl\n  \\__fp_option:nnN{result}{}\\l__fp_exam_result_tl\n  \\__fp_option:nnN{seed}{0}\\l_tmpa_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbBuildTrueFalse."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_solver:nnnnn",
                  "targetId": "prob-compute-int-fp-solver-nnnnn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_required:nN",
                  "targetId": "prob-compute-int-fp-required-nn-35",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_option:nnN",
                  "targetId": "prob-compute-int-fp-option-nnn-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbBuildTrueFalse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbBinomial{X}[n=4, p=1/2]\n\\ProbBuildTrueFalse{X}[seed=42,into=tf1]\nĐã sinh \\(\\ProbVal{tf1.item_count}\\) mệnh đề Đúng/Sai.",
              "previewLatex": "\\texttt{\\textbackslash ProbBuildTrueFalse}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-exam.code.tex"
            },
            {
              "id": "prob-compute-cmd-probformatshortanswer-32",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbFormatShortAnswer",
              "title": "ProbFormatShortAnswer (drivers/fastprob-exam.code.tex)",
              "summary": "Chuẩn hóa kết quả số cho ô trả lời ngắn (tối đa 4 ký tự, dấu ,/.)",
              "definition": "\\NewDocumentCommand\\ProbFormatShortAnswer{m O{}}\n {\n  \\group_begin:\\__fp_access_init:\n  \\tl_clear:N\\l__fp_short_input_tl\n  \\tl_set:Nn\\l__fp_access_decimals_tl{auto}\n  \\keys_set:nn{fastprob/short}{#2}\n  \\IfNoValueF{#1}\n   {\n    \\tl_if_empty:NF\\l__fp_short_input_tl\n     {\\__fp_error:nnn{fastprob}{dual-target-conflict}{value}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbFormatShortAnswer."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_access_init:",
                  "targetId": "prob-compute-int-fp-access-init-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_error:nnn",
                  "targetId": "prob-compute-int-fp-error-nnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbFormatShortAnswer{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbClassical{cl}[favorable=3, omega=8]\n\\ProbFormatShortAnswer{cl.prob}[decimals=2, into=\\Short]\nĐáp án phiếu tô: \\textbf{\\Short}",
              "previewLatex": "\\texttt{\\textbackslash ProbFormatShortAnswer}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-exam.code.tex"
            },
            {
              "id": "prob-compute-cmd-probprintnewton-33",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbPrintNewton",
              "title": "ProbPrintNewton (drivers/fastprob-table-driver.code.tex)",
              "summary": "In khai triển Newton, số hạng tổng quát & lời giải tìm hệ số",
              "definition": "\\NewDocumentCommand\\ProbPrintNewton{m O{}}\n {\n  \\__fp_view_begin:nn{expansion}{#2}\n  \\__fp_access_validate_kind:nn{#1}{newton}\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\str_case:VnF\\l__fp_view_mode_tl\n     {\n      {expansion}{\\__fp_view_print:n{#1.expansion}}\n      {find-term}{\\__fp_view_newton:n{#1}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbPrintNewton."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbPrintNewton{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbNewton{nw}[expr={(x+2)^4}]\n\\ProbPrintNewton{nw}",
              "previewLatex": "\\texttt{\\textbackslash ProbPrintNewton}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-table-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probprinttreetable-34",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbPrintTreeTable",
              "title": "ProbPrintTreeTable (drivers/fastprob-table-driver.code.tex)",
              "summary": "In bảng liệt kê nhánh, xác suất lá & công thức từ \\ProbTree",
              "definition": "\\NewDocumentCommand\\ProbPrintTreeTable{m O{}}\n {\n  \\__fp_view_begin:nn{}{#2}\n  \\__fp_access_validate_kind:nn{#1}{tree}\n  \\tl_clear:N\\l__fp_view_third_tl\n  \\tl_if_empty:NF\\l__fp_view_highlight_tl\n   {\n    \\exp_args:NV\\__fp_access_validate_kind:nn\\l__fp_view_highlight_tl{total-prob,bayes}\n    \\tl_set:Nx\\l__fp_view_third_tl\n      {\\__fp_value:n{\\l__fp_view_highlight_tl.matching_leaves}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbPrintTreeTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_value:n",
                  "targetId": "prob-compute-int-fp-value-n-3",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbPrintTreeTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]\n\\ProbBayes{T}[hypothesis=A1,evidence=B,into=bs]\n\\ProbPrintTreeTable{T}[highlight=bs]",
              "previewLatex": "\\texttt{\\textbackslash ProbPrintTreeTable}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-table-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probexplainbayes-35",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbExplainBayes",
              "title": "ProbExplainBayes (drivers/fastprob-table-driver.code.tex)",
              "summary": "Trình bày lời giải chi tiết công thức xác suất toàn phần / Bayes",
              "definition": "\\NewDocumentCommand\\ProbExplainBayes{m O{}}\n {\n  \\__fp_view_begin:nn{}{#2}\n  \\__fp_access_validate_kind:nn{#1}{total-prob,bayes}\n  \\bool_if:nT{\\__fp_stage_ok_p:}{\\__fp_view_bayes:n{#1}}\n  \\group_end:\n }\n\\cs_new_protected:Npn\\__fp_view_bayes:n #1\n {\n  \\str_if_eq:VnT\\l__fp_view_style_tl{textbook}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbExplainBayes."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbExplainBayes{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]\n\\ProbTotalProb{T}[event=B, into=tot]\n\\ProbExplainBayes{tot}",
              "previewLatex": "\\texttt{\\textbackslash ProbExplainBayes}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-table-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probprinttable-36",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbPrintTable",
              "title": "ProbPrintTable (drivers/fastprob-table-driver.code.tex)",
              "summary": "In bảng thống kê chéo $r \\times c$ kèm tổng hàng/cột",
              "definition": "\\NewDocumentCommand\\ProbPrintTable{m O{}}\n {\n  \\__fp_view_begin:nn{count}{#2}\n  \\__fp_access_validate_kind:nn{#1}{table}\n  \\str_case:VnF\\l__fp_view_mode_tl\n   {{count}{}{prob}{}{percent}{\\tl_set:Nn\\l__fp_view_fmt_tl{percent}}}\n   {\\__fp_domain:n{mode}}\n  \\bool_if:nT{\\__fp_stage_ok_p:}{\\__fp_view_table:n{#1}}\n  \\group_end:\n }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbPrintTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_domain:n",
                  "targetId": "prob-compute-int-fp-domain-n-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbPrintTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTable{tb}[counts={{38,2},{12,148}}, rows={A,nA}, cols={B,nB}, row-labels={{D},{H}}, col-labels={{P},{N}}]\n\\ProbPrintTable{tb}[mode=percent, highlight=A.B]",
              "previewLatex": "\\texttt{\\textbackslash ProbPrintTable}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-table-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probprintrvtable-37",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbPrintRVTable",
              "title": "ProbPrintRVTable (drivers/fastprob-table-driver.code.tex)",
              "summary": "In bảng phân bố xác suất, CDF & các đặc trưng $E(X), V(X), \\sigma(X)$",
              "definition": "\\NewDocumentCommand\\ProbPrintRVTable{m O{}}\n {\n  \\__fp_view_begin:nn{}{#2}\n  \\__fp_access_validate_kind:nn{#1}{rv,binomial,hypergeom,geometric,poisson}\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\clist_set:Ne\\l__fp_view_cols_clist{\\__fp_value:n{#1.support}}\n    \\str_if_eq:VnTF\\l__fp_view_orientation_tl{vertical}\n     {\\__fp_view_rv_vertical:n{#1}}{\\__fp_view_rv_blocks:n{#1}}\n    \\bool_if:NT\\l__fp_view_moments_bool{\\__fp_view_rv_moments:n{#1}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbPrintRVTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_value:n",
                  "targetId": "prob-compute-int-fp-value-n-3",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbPrintRVTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbRV{rv}[dist={1/1/4, 2/1/2, 3/auto}]\n\\ProbPrintRVTable{rv}[show-cdf=true]",
              "previewLatex": "\\texttt{\\textbackslash ProbPrintRVTable}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-table-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probprinttruefalseitems-38",
              "groupId": "prob-compute-grp-7-bang-bieu-loi-giai-de-thi-thpt-2025",
              "name": "\\ProbPrintTrueFalseItems",
              "title": "ProbPrintTrueFalseItems (drivers/fastprob-table-driver.code.tex)",
              "summary": "Xuất danh sách 4 ý Đúng/Sai từ \\ProbBuildTrueFalse",
              "definition": "\\NewDocumentCommand\\ProbPrintTrueFalseItems{m O{}}\n {\n  \\group_begin:\n  \\tl_set:Nn\\l__fp_view_layout_tl{1col}\n  \\bool_set_false:N\\l__fp_view_levels_bool\n  \\__fp_view_begin:nn{student}{#2}\n  \\__fp_access_validate_kind:nn{#1}{true-false}\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\str_case:VnF\\l__fp_view_mode_tl",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbPrintTrueFalseItems."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbPrintTrueFalseItems{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbBinomial{X}[n=4, p=1/2]\n\\ProbBuildTrueFalse{X}[seed=42,into=tf1]\n\\ProbPrintTrueFalseItems{tf1}[mode=student,show-levels=true,layout=2col]",
              "previewLatex": "\\texttt{\\textbackslash ProbPrintTrueFalseItems}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-table-driver.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-8-ve-tikz-so-do-cay-bieu-do-ven-khong-gian-mau",
          "name": "8. Vẽ TikZ — Sơ đồ Cây, Biểu đồ Ven & Không gian mẫu",
          "description": "Nhóm lệnh 8. Vẽ TikZ — Sơ đồ Cây, Biểu đồ Ven & Không gian mẫu thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probdrawtree-39",
              "groupId": "prob-compute-grp-8-ve-tikz-so-do-cay-bieu-do-ven-khong-gian-mau",
              "name": "\\ProbDrawTree",
              "title": "ProbDrawTree (drivers/fastprob-tikz-driver.code.tex)",
              "summary": "Vẽ sơ đồ cây xác suất bằng TikZ",
              "definition": "\\NewDocumentCommand\\ProbDrawTree{m O{}}\n {\n  \\group_begin:\n  \\__fp_tikz_tree_options:n{#2}\n  \\__fp_source:nn{#1}{tree}\n  \\bool_set_false:N\\l__fp_tikz_export_bool\n  \\__fp_tikz_tree_prefix:\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\\__fp_tikz_tree_prepare:n{#1}\\__fp_tikz_tree_render:n{#1}}\n  \\group_end:",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbDrawTree."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_source:nn",
                  "targetId": "prob-compute-int-fp-source-nn-38",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_tikz_tree_prefix:",
                  "targetId": "prob-compute-int-fp-tikz-tree-prefix-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_tikz_tree_render:n",
                  "targetId": "prob-compute-int-fp-tikz-tree-render-n-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbDrawTree{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]\n\\ProbDrawTree{T}[show-joint=false]",
              "previewLatex": "\\texttt{\\textbackslash ProbDrawTree}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probdrawvenn-40",
              "groupId": "prob-compute-grp-8-ve-tikz-so-do-cay-bieu-do-ven-khong-gian-mau",
              "name": "\\ProbDrawVenn",
              "title": "ProbDrawVenn (drivers/fastprob-tikz-driver.code.tex)",
              "summary": "Vẽ biểu đồ Ven 2–3 tập hợp",
              "definition": "\\NewDocumentCommand\\ProbDrawVenn{m O{}}\n {\n  \\group_begin:\n  \\__fp_tikz_venn_options:n{#2}\n  \\__fp_source:nn{#1}{events}\n  \\bool_set_false:N\\l__fp_tikz_export_bool\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\\__fp_tikz_venn_prepare:n{#1}\\__fp_tikz_render:n{\\__fp_tikz_venn:n{#1}}}\n  \\group_end:\n }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbDrawVenn."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_source:nn",
                  "targetId": "prob-compute-int-fp-source-nn-38",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbDrawVenn{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbEvents{ev}[p-a=.6, p-b=.5, p-ab=.3]\n\\ProbDrawVenn{ev}[width=40mm,show-probs=true]",
              "previewLatex": "\\texttt{\\textbackslash ProbDrawVenn}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probdrawsamplespace-43",
              "groupId": "prob-compute-grp-8-ve-tikz-so-do-cay-bieu-do-ven-khong-gian-mau",
              "name": "\\ProbDrawSampleSpace",
              "title": "ProbDrawSampleSpace (drivers/fastprob-tikz-driver.code.tex)",
              "summary": "Vẽ lưới không gian mẫu $m \\times n$ (ví dụ tung 2 xúc xắc)",
              "definition": "\\NewDocumentCommand\\ProbDrawSampleSpace{O{}}\n {\n  \\group_begin:\n  \\__fp_tikz_resolve:nn\n   {x=1..6,y=1..6,x-label=\\ensuremath{x},y-label=\\ensuremath{y},\n    cell-size=7mm,cell-content=pair,show-count=false}{#1}\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\exp_args:Ne\\__fp_tikz_sample_axis:nN{\\__fp_tikz_opt:n{x}}\\l__fp_tikz_sample_x_seq\n    \\exp_args:Ne\\__fp_tikz_sample_axis:nN{\\__fp_tikz_opt:n{y}}\\l__fp_tikz_sample_y_seq",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbDrawSampleSpace."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbDrawSampleSpace",
                "parameters": []
              },
              "exampleCode": "\\ProbDrawSampleSpace[x={1,4}, y={1,4}, event={x+y>=5}, show-count=true]",
              "previewLatex": "\\texttt{\\textbackslash ProbDrawSampleSpace}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probdrawpascal-44",
              "groupId": "prob-compute-grp-8-ve-tikz-so-do-cay-bieu-do-ven-khong-gian-mau",
              "name": "\\ProbDrawPascal",
              "title": "ProbDrawPascal (drivers/fastprob-tikz-driver.code.tex)",
              "summary": "Vẽ tam giác Pascal (hỗ trợ tô sáng hàng / hockey-stick)",
              "definition": "\\NewDocumentCommand\\ProbDrawPascal{O{}}\n {\n  \\group_begin:\n  \\__fp_tikz_resolve:nn{rows=6,mode=value,cell-size=9mm}{#1}\n  \\tl_set:Nx\\l_tmpa_tl{\\__fp_tikz_opt:n{rows}}\n  \\__fp_nat:VnN\\l_tmpa_tl{10}\\l__fp_tikz_pascal_rows_int\n  \\str_case_e:nnF{\\__fp_tikz_opt:n{mode}}{{value}{}{symbol}{}}\n   {\\__fp_tikz_error:n{mode}}\n  \\int_set:Nn\\l__fp_tikz_pascal_row_int{-1}\n  \\tl_set:Nx\\l_tmpa_tl{\\__fp_tikz_opt:n{highlight-row}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbDrawPascal."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbDrawPascal",
                "parameters": []
              },
              "exampleCode": "\\ProbDrawPascal[mode=symbol, cell-size=5mm, highlight-row=4]",
              "previewLatex": "\\texttt{\\textbackslash ProbDrawPascal}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-driver.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-9-ve-tikz-phan-bo-pmf-cdf-xuat-toa-do",
          "name": "9. Vẽ TikZ — Phân bố PMF, CDF & Xuất Tọa độ",
          "description": "Nhóm lệnh 9. Vẽ TikZ — Phân bố PMF, CDF & Xuất Tọa độ thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probdrawdistribution-41",
              "groupId": "prob-compute-grp-9-ve-tikz-phan-bo-pmf-cdf-xuat-toa-do",
              "name": "\\ProbDrawDistribution",
              "title": "ProbDrawDistribution (drivers/fastprob-tikz-driver.code.tex)",
              "summary": "Vẽ biểu đồ cột hàm khối lượng xác suất (PMF)",
              "definition": "\\NewDocumentCommand\\ProbDrawDistribution{m O{}}\n {\\__fp_tikz_chart_run:nnn{#1}{#2}{false}}\n\\NewDocumentCommand\\ProbDrawCDF{m O{}}\n {\\__fp_tikz_chart_run:nnn{#1}{#2}{true}}\n\\cs_new_protected:Npn\\__fp_tikz_chart_run:nnn #1#2#3\n {\n  \\group_begin:\n  \\__fp_tikz_chart_options:nn{#2}{#3}\n  \\__fp_access_validate_kind:nn{#1}{rv,binomial,hypergeom,geometric,poisson}\n  \\bool_set:Nn\\l__fp_tikz_cdf_bool{\\str_if_eq_p:nn{#3}{true}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbDrawDistribution."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbDrawDistribution{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbBinomial{X}[n=4, p=1/2]\n\\ProbDrawDistribution{X}[show-mean=true]",
              "previewLatex": "\\texttt{\\textbackslash ProbDrawDistribution}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probdrawcdf-42",
              "groupId": "prob-compute-grp-9-ve-tikz-phan-bo-pmf-cdf-xuat-toa-do",
              "name": "\\ProbDrawCDF",
              "title": "ProbDrawCDF (drivers/fastprob-tikz-driver.code.tex)",
              "summary": "Vẽ đồ thị hàm phân phối tích lũy (CDF) bậc thang",
              "definition": "\\NewDocumentCommand\\ProbDrawCDF{m O{}}\n {\\__fp_tikz_chart_run:nnn{#1}{#2}{true}}\n\\cs_new_protected:Npn\\__fp_tikz_chart_run:nnn #1#2#3\n {\n  \\group_begin:\n  \\__fp_tikz_chart_options:nn{#2}{#3}\n  \\__fp_access_validate_kind:nn{#1}{rv,binomial,hypergeom,geometric,poisson}\n  \\bool_set:Nn\\l__fp_tikz_cdf_bool{\\str_if_eq_p:nn{#3}{true}}\n  \\tl_set:Nx\\l__fp_tikz_prefix_tl{\\__fp_tikz_opt:n{prefix}}\n  \\bool_set_false:N\\l__fp_tikz_export_bool",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbDrawCDF."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbDrawCDF{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbBinomial{X}[n=4, p=1/2]\n\\ProbDrawCDF{X}[width=55mm]",
              "previewLatex": "\\texttt{\\textbackslash ProbDrawCDF}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-driver.code.tex"
            },
            {
              "id": "prob-compute-cmd-probexportcoords-45",
              "groupId": "prob-compute-grp-9-ve-tikz-phan-bo-pmf-cdf-xuat-toa-do",
              "name": "\\ProbExportCoords",
              "title": "ProbExportCoords (drivers/fastprob-tikz-driver.code.tex)",
              "summary": "Xuất tọa độ nút/đỉnh của sơ đồ ra macro PGF/TikZ",
              "definition": "\\NewDocumentCommand\\ProbExportCoords{m O{}}\n {\n  \\group_begin:\n  \\__fastprob_stage_begin:\n  \\int_compare:nNnTF\\g__fastprob_tikz_depth_int>{0}\n   {\n    \\str_case_e:nnF{\\__fp_value:n{#1.kind}}\n     {\n      {tree}{\\__fp_tikz_tree_options:n{#2,context=embedded}\n        \\__fp_tikz_export:nn{#1}{tree}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbExportCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastprob_stage_begin:",
                  "targetId": "prob-compute-int-fastprob-stage-begin-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_value:n",
                  "targetId": "prob-compute-int-fp-value-n-3",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbExportCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTree{T}[branches={A1/.6,A2/.4}, labels={A1/B/.2,A1/nB/.8,A2/B/.5,A2/nB/.5}]\n\\begin{tikzpicture}\n  \\ProbExportCoords{T}[show-joint=false, prefix=p-]\n  \\node[above] at (p-root) {Gốc};\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash ProbExportCoords}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-driver.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-grp-10-he-thong-theme",
          "name": "10. Hệ thống Theme",
          "description": "Nhóm lệnh 10. Hệ thống Theme thuộc gói fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-cmd-probdefinetheme-46",
              "groupId": "prob-compute-grp-10-he-thong-theme",
              "name": "\\ProbDefineTheme",
              "title": "ProbDefineTheme (drivers/fastprob-tikz-theme.code.tex)",
              "summary": "Đăng ký theme màu sắc & bề mặt tùy chỉnh ({ m O{sgk-vietnam} m })",
              "definition": "\\NewDocumentCommand\\ProbDefineTheme{m O{sgk-vietnam} m}\n {\\__ProbDefineTheme_impl:nnn{#1}{#2}{#3}}\n\\NewExpandableDocumentCommand\\ProbThemeStyle{m}\n {\n  \\prop_if_in:NnTF\\l__fp_tikz_defaults_prop{#1}\n   {\\prop_item:Nn\\l__fp_tikz_defaults_prop{#1}}\n   {\\prop_if_in:NnTF\\l__fp_tikz_resolved_prop{#1}\n     {\\prop_item:Nn\\l__fp_tikz_resolved_prop{#1}}\n     {\\str_if_eq:nnTF{#1}{theme}{\\g__fp_std_global_theme_tl}{}}}\n }",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbDefineTheme{my-prob}[sgk-vietnam]{axis-color=black}\n\\ProbTheme{my-prob}\n\\ProbBinomial{X}[n=4, p=1/2]\n\\ProbDrawDistribution{X}",
              "previewLatex": "\\texttt{\\textbackslash ProbDefineTheme}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-theme.code.tex"
            },
            {
              "id": "prob-compute-cmd-probthemestyle-47",
              "groupId": "prob-compute-grp-10-he-thong-theme",
              "name": "\\ProbThemeStyle",
              "title": "ProbThemeStyle (drivers/fastprob-tikz-theme.code.tex)",
              "summary": "Đọc thuần mở rộng style/giá trị đang hiệu lực của theme",
              "definition": "\\NewExpandableDocumentCommand\\ProbThemeStyle{m}\n {\n  \\prop_if_in:NnTF\\l__fp_tikz_defaults_prop{#1}\n   {\\prop_item:Nn\\l__fp_tikz_defaults_prop{#1}}\n   {\\prop_if_in:NnTF\\l__fp_tikz_resolved_prop{#1}\n     {\\prop_item:Nn\\l__fp_tikz_resolved_prop{#1}}\n     {\\str_if_eq:nnTF{#1}{theme}{\\g__fp_std_global_theme_tl}{}}}\n }\n\\NewDocumentCommand\\ProbTheme{s m}\n {",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\ProbThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\ProbTheme{sgk-vietnam}\nTheme hiện hành: \\texttt{\\ProbThemeStyle{theme}}",
              "previewLatex": "\\texttt{\\textbackslash ProbThemeStyle}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-theme.code.tex"
            },
            {
              "id": "prob-compute-cmd-probtheme-48",
              "groupId": "prob-compute-grp-10-he-thong-theme",
              "name": "\\ProbTheme",
              "title": "ProbTheme (drivers/fastprob-tikz-theme.code.tex)",
              "summary": "Kích hoạt theme đồ họa (strict=true)",
              "definition": "\\NewDocumentCommand\\ProbTheme{s m}\n {\n  \\__fastprob_stage_begin:\n  \\__fp_std_norm_theme:nN{#2}\\l_tmpa_tl\n  \\prop_if_in:NVF\\g__fp_tikz_styles_prop\\l_tmpa_tl{\\exp_args:NV\\__fp_tikz_validate_preset:n\\l_tmpa_tl}\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\str_if_eq:VnT\\l_tmpa_tl{cornell-pastel}{\\__fp_cornell_style:}\\str_if_eq:VnT\\l_tmpa_tl{class-sync}{\\__fp_cornell_style:}\n    \\IfBooleanTF{#1}\n     {\\use:e{\\exp_not:N\\__fp_tikz_set:n{theme=\\l_tmpa_tl,strict=true}}\\tl_gset:Ne\\g__fp_std_global_theme_tl{\\l_tmpa_tl}}",
              "packages": [
                {
                  "name": "fastprob",
                  "purpose": "Gói chính cung cấp lệnh \\ProbTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastprob_stage_begin:",
                  "targetId": "prob-compute-int-fastprob-stage-begin-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fp_stage_ok_p:",
                  "targetId": "prob-compute-int-fp-stage-ok-p-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\ProbTheme*{<id/arg>}",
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
              "exampleCode": "\\ProbTheme{sgk-vietnam}\n\\ProbBinomial{X}[n=4, p=1/2]\n\\ProbDrawDistribution{X}[show-mean=true]",
              "previewLatex": "\\texttt{\\textbackslash ProbTheme}\\;(\\text{gói }\\texttt{fastprob.sty})",
              "exampleCaption": "Khai báo tại drivers/fastprob-tikz-theme.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của ProbCompute.",
      "groups": [
        {
          "id": "prob-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong ProbCompute/src/ và ProbCompute/drivers/.",
          "commands": [
            {
              "id": "prob-compute-int-fp-value-option-w-0",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_value_option:w",
              "title": "Hàm lõi expl3: \\__fp_value_option:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fp_value_option:w #1]\n {\\__fp_value_option_aux:w #1=\\q_stop}\n\\cs_new:Npn \\__fp_value_option_aux:w #1=#2\\q_stop\n {\\str_if_eq:eeTF{\\tl_trim_spaces:n{#1}}{id}\n   {\\__fp_value_option_path:w #2\\q_stop}{na}}\n\\cs_new:Npn \\__fp_value_option_path:w #1=#2\\q_stop\n {\\exp_args:Ne\\__fp_value:n{\\tl_trim_spaces:n{#1}}}\n\\cs_new:Npn \\__fp_value:n #1 {\\__fp_value:w #1.\\q_stop}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_value_option:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_value_option:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_value\\_option:w}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-value-option-aux-w-1",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_value_option_aux:w",
              "title": "Hàm lõi expl3: \\__fp_value_option_aux:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fp_value_option_aux:w #1=#2\\q_stop\n {\\str_if_eq:eeTF{\\tl_trim_spaces:n{#1}}{id}\n   {\\__fp_value_option_path:w #2\\q_stop}{na}}\n\\cs_new:Npn \\__fp_value_option_path:w #1=#2\\q_stop\n {\\exp_args:Ne\\__fp_value:n{\\tl_trim_spaces:n{#1}}}\n\\cs_new:Npn \\__fp_value:n #1 {\\__fp_value:w #1.\\q_stop}\n\\cs_new:Npn \\__fp_value:w #1.#2\\q_stop\n {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_value_option_aux:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_value_option_aux:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_value\\_option\\_aux:w}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-value-option-path-w-2",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_value_option_path:w",
              "title": "Hàm lõi expl3: \\__fp_value_option_path:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fp_value_option_path:w #1=#2\\q_stop\n {\\exp_args:Ne\\__fp_value:n{\\tl_trim_spaces:n{#1}}}\n\\cs_new:Npn \\__fp_value:n #1 {\\__fp_value:w #1.\\q_stop}\n\\cs_new:Npn \\__fp_value:w #1.#2\\q_stop\n {\n  \\tl_if_empty:nTF{#2}{na}\n   {\\prop_if_exist:cTF{g__fastprob_obj_#1_prop}\n     {\\__fp_value_prop:nn{#1}{#2}}{na}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_value_option_path:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_value_option_path:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_value\\_option\\_path:w}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-value-n-3",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_value:n",
              "title": "Hàm lõi expl3: \\__fp_value:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fp_value:n #1 {\\__fp_value:w #1.\\q_stop}\n\\cs_new:Npn \\__fp_value:w #1.#2\\q_stop\n {\n  \\tl_if_empty:nTF{#2}{na}\n   {\\prop_if_exist:cTF{g__fastprob_obj_#1_prop}\n     {\\__fp_value_prop:nn{#1}{#2}}{na}}\n }\n\\cs_new:Npn \\__fp_value_prop:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_value:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_value:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_value:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-value-w-4",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_value:w",
              "title": "Hàm lõi expl3: \\__fp_value:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fp_value:w #1.#2\\q_stop\n {\n  \\tl_if_empty:nTF{#2}{na}\n   {\\prop_if_exist:cTF{g__fastprob_obj_#1_prop}\n     {\\__fp_value_prop:nn{#1}{#2}}{na}}\n }\n\\cs_new:Npn \\__fp_value_prop:nn #1#2\n {\\exp_args:Nne\\__fp_value_prop_aux:nn{#1}{\\tl_range:nnn{#2}{1}{-2}}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_value:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_value:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_value:w}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-access-val-strict-check-n-5",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_access_val_strict_check:n",
              "title": "Hàm lõi expl3: \\__fp_access_val_strict_check:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_access_val_strict_check:n #1\n { \\__fp_access_val_strict_split:w #1 \\q_stop }\n\\cs_new_protected:Npn \\__fp_access_val_strict_split:w #1 . #2 \\q_stop\n {\n  \\tl_set:Ne \\l_tmpa_tl { \\tl_trim_spaces:n {#1} }\n  \\tl_set:Ne \\l_tmpb_tl { \\tl_trim_spaces:n {#2} }\n  \\prop_if_exist:cTF { g__fastprob_obj_\\l_tmpa_tl _prop }\n   {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_access_val_strict_check:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_access_val_strict_check:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_access\\_val\\_strict\\_check:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-access-init-7",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_access_init:",
              "title": "Hàm lõi expl3: \\__fp_access_init:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_access_init:\n {\n  \\__fastprob_stage_begin:\n  \\tl_clear:N\\l__fp_access_into_tl\n  \\tl_clear:N\\l__fp_access_path_tl\n  \\tl_clear:N\\l__fp_access_surdtl\n  \\tl_set:Nn\\l__fp_access_fmt_tl{auto}\n  \\tl_set:Nn\\l__fp_access_mark_tl{comma}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_access_init:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_access_init:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_access\\_init:}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-access-fetch-nn-8",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_access_fetch:nN",
              "title": "Hàm lõi expl3: \\__fp_access_fetch:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_access_fetch:nN #1#2\n {\\__fp_access_fetch:w #1.\\q_stop#2}\n\\cs_new_protected:Npn \\__fp_access_fetch:w #1.#2\\q_stop#3\n {\n  \\exp_args:Nne\\__fp_access_fetch:nnN{#1}{\\tl_range:nnn{#2}{1}{-2}}#3\n }\n\\cs_new_protected:Npn \\__fp_access_fetch:nnN #1#2#3\n {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_access_fetch:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_access_fetch:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_access\\_fetch:nN}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-access-assign-n-9",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_access_assign:N",
              "title": "Hàm lõi expl3: \\__fp_access_assign:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-access.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_access_assign:N #1\n {\n  \\exp_args:NV\\tl_if_single_token:nTF\\l__fp_access_into_tl\n   {\\exp_args:NV\\__fp_access_assign_aux:NN\\l__fp_access_into_tl#1}\n   {\\__fp_error:nnn{fastprob}{invalid-expression}{into}\\group_end:}\n }\n\\cs_new_protected:Npn \\__fp_access_assign_aux:NN #1#2\n {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_access_assign:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_access_assign:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_access\\_assign:N}",
              "exampleCaption": "Định nghĩa tại src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-int-fp-count-n-10",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_count:n",
              "title": "Hàm lõi expl3: \\__fp_count:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-comb.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_count:n #1\n {\n  \\__fp_required:nN{op}\\l__fp_op_tl\n  \\__fp_nat_option:nnN{n}{200}\\l__fp_n_int\n  \\str_case:Vn\\l__fp_op_tl\n   {{perm}{\\__fp_nat_option:nnN{k}{200}\\l__fp_kcount_int}\n    {comb}{\\__fp_nat_option:nnN{k}{200}\\l__fp_kcount_int}\n    {comb-rep}{\\__fp_nat_option:nnN{k}{200}\\l__fp_kcount_int}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_count:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_count:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_count:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-comb.code.tex"
            },
            {
              "id": "prob-compute-int-fp-classical-n-11",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_classical:n",
              "title": "Hàm lõi expl3: \\__fp_classical:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-comb.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_classical:n #1\n {\n  \\__fp_required:nN{favorable}\\l__fp_formula_tl\n  \\__fp_required:nN{omega}\\l__fp_value_tl\n  \\__fp_bool_option:nnN{complement}{false}\\l__fp_print_bool\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\exp_args:NV\\__fastprob_eval_comb_expr:nN\\l__fp_formula_tl\\l__fp_num_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_classical:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_classical:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_classical:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-comb.code.tex"
            },
            {
              "id": "prob-compute-int-fp-table-n-12",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_table:n",
              "title": "Hàm lõi expl3: \\__fp_table:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-contingency.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_table:n #1\n {\n  \\__fp_option:nnN{counts}{}\\l_tmpa_tl\n  \\__fp_option:nnN{probs}{}\\l_tmpb_tl\n  \\bool_set_false:N\\l__fp_table_count_bool\n  \\tl_if_empty:NTF\\l_tmpa_tl\n   {\\tl_if_empty:NT\\l_tmpb_tl{\\__fp_domain:n{counts/probs}}}\n   {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_table:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_table:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_table:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-contingency.code.tex"
            },
            {
              "id": "prob-compute-int-fp-table-tree-n-13",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_table_tree:n",
              "title": "Hàm lõi expl3: \\__fp_table_tree:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-contingency.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_table_tree:n #1\n {\n  \\__fp_source:nn{#1}{table}\n  \\__fp_required:nN{into}\\l__fp_tree_into_tl\n  \\__fp_option:nnN{order}{row-first}\\l_tmpa_tl\n  \\str_case:VnF\\l_tmpa_tl\n   {{row-first}{\\bool_set_false:N\\l__fp_table_swap_bool}\n    {col-first}{\\bool_set_true:N\\l__fp_table_swap_bool}}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_table_tree:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_table_tree:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_table\\_tree:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-contingency.code.tex"
            },
            {
              "id": "prob-compute-int-fp-table-build-tree-n-14",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_table_build_tree:n",
              "title": "Hàm lõi expl3: \\__fp_table_build_tree:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-contingency.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_table_build_tree:n #1\n {\n    \\tl_clear:N\\l__fp_tree_root_tl\n    \\tl_clear:N\\l__fp_tree_spec_tl\n    \\tl_clear:N\\l__fp_tree_labels_tl\n    \\__fastprob_store_get:nnN{#1}{rows}\\l__fp_table_first_tl\n    \\__fastprob_store_get:nnN{#1}{cols}\\l__fp_table_second_tl\n    \\bool_if:NT\\l__fp_table_swap_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_table_build_tree:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_table_build_tree:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_table\\_build\\_tree:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-contingency.code.tex"
            },
            {
              "id": "prob-compute-int-fp-bayes-source-n-15",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_bayes_source:n",
              "title": "Hàm lõi expl3: \\__fp_bayes_source:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-contingency.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_bayes_source:n #1\n {\n  \\str_case_e:nnF{\\prop_item:Nn\\g__fastprob_reg_kind_prop{#1}}\n   {\n    {tree}{\\__fp_bayes:n{#1}}\n    {table}\n     {\n      \\__fastprob_store_get:nnN{#1}{rows}\\l_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_bayes_source:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_bayes_source:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_bayes\\_source:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-contingency.code.tex"
            },
            {
              "id": "prob-compute-int-fp-binomial-n-16",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_binomial:n",
              "title": "Hàm lõi expl3: \\__fp_binomial:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-distributions.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_binomial:n #1\n {\n  \\__fp_rv_reset:n{X}\n  \\__fp_nat_option:nnN{n}{200}\\l__fp_rv_n_int\n  \\int_compare:nNnT\\l__fp_rv_n_int<{1}{\\__fp_domain:n{n}}\n  \\__fp_rv_probability:\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_binomial:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_binomial:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_binomial:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-int-fp-hypergeom-n-17",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_hypergeom:n",
              "title": "Hàm lõi expl3: \\__fp_hypergeom:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-distributions.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_hypergeom:n #1\n {\n  \\__fp_rv_reset:n{X}\n  \\__fp_nat_option:nnN{pop}{99999}\\l__fp_rv_pop_int\n  \\__fp_nat_option:nnN{success}{\\l__fp_rv_pop_int}\\l__fp_rv_k_int\n  \\__fp_nat_option:nnN{draw}{\\l__fp_rv_pop_int}\\l__fp_rv_n_int\n  \\int_compare:nNnT\\l__fp_rv_n_int<{1}{\\__fp_domain:n{draw}}\n  \\bool_if:nT{\\__fp_stage_ok_p:}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_hypergeom:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_hypergeom:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_hypergeom:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-int-fp-geometric-n-18",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_geometric:n",
              "title": "Hàm lõi expl3: \\__fp_geometric:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-distributions.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_geometric:n #1\n {\n  \\__fp_rv_reset:n{X}\n  \\__fp_rv_probability:\n  \\__fp_rv_max:n{10}\n  \\bool_if:nT{\\str_if_eq_p:Vn\\l__fp_rv_p_tl{{0}{1}} || \\int_compare_p:n{\\l__fp_rv_n_int<1}}\n   {\\__fp_domain:n{p/max-k}}\n  \\bool_if:nT{\\__fp_stage_ok_p:}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_geometric:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_geometric:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_geometric:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-int-fp-poisson-n-19",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_poisson:n",
              "title": "Hàm lõi expl3: \\__fp_poisson:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-distributions.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_poisson:n #1\n {\n  \\__fp_rv_reset:n{X}\n  \\__fp_required:nN{lambda}\\l_tmpa_tl\n  \\exp_args:NV\\__fp_rat_parse:nN\\l_tmpa_tl\\l__fp_rv_p_tl\n  \\__fp_rv_max:n{12}\n  \\__fp_option:nnN{precision}{6}\\l_tmpa_tl\n  \\__fp_nat:VnN\\l_tmpa_tl{16}\\l__fp_rv_precision_int",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_poisson:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_poisson:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_poisson:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-distributions.code.tex"
            },
            {
              "id": "prob-compute-int-fp-events-n-20",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_events:n",
              "title": "Hàm lõi expl3: \\__fp_events:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-events.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_events:n #1\n {\n  \\__fp_option:nnN{count}{2}\\l_tmpa_tl\n  \\__fp_nat:VnN\\l_tmpa_tl{3}\\l__fp_ev_count_int\n  \\int_compare:nNnT\\l__fp_ev_count_int<{2}{\\__fp_ev_error:n{count}}\n  \\__fp_bool_option:nnN{independent}{false}\\l__fp_ev_ind_bool\n  \\__fp_bool_option:nnN{mutually-exclusive}{false}\\l__fp_ev_excl_bool\n  \\bool_if:nT{\\__fp_stage_ok_p:}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_events:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_events:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_events:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-events.code.tex"
            },
            {
              "id": "prob-compute-int-fp-event-query-n-21",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_event_query:n",
              "title": "Hàm lõi expl3: \\__fp_event_query:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-events.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_event_query:n #1\n {\n  \\__fp_source:nn{#1}{events}\n  \\__fp_required:nN{expr}\\l__fp_ast_tl\n  \\__fp_option:nnN{given}{}\\l__fp_ev_given_tl\n  \\__fp_required:nN{into}\\l__fp_ev_into_tl\n  \\__fp_stage:nV{formula}\\l__fp_ast_tl\n  \\bool_if:nT{\\__fp_stage_ok_p:}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_event_query:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_event_query:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_event\\_query:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-events.code.tex"
            },
            {
              "id": "prob-compute-int-fp-ie-n-22",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_ie:n",
              "title": "Hàm lõi expl3: \\__fp_ie:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-incexc.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_ie:n #1\n {\n  \\__fp_required:nN{sets}\\l__fp_formula_tl\n  \\__fp_option:nnN{universe}{}\\l__fp_den_tl\n  \\prop_clear:N\\l__fp_ie_sets_prop\n  \\prop_clear:N\\l__fp_ie_count_prop\n  \\prop_clear:N\\l__fp_ie_exact_prop\n  \\seq_clear:N\\l__fp_ie_names_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_ie:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_ie:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_ie:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-incexc.code.tex"
            },
            {
              "id": "prob-compute-int-fp-error-nnn-23",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_error:nnn",
              "title": "Hàm lõi expl3: \\__fp_error:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-msg.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_error:nnn #1#2#3\n {\\int_gincr:N\\g__fp_error_serial_int\\msg_error:nnn{#1}{#2}{#3}}\n\n% Version, RequireVersion & Global Setup (\\ProbVersion, \\ProbSetup*)\n\\NewExpandableDocumentCommand \\ProbVersion { } { 2.0.0 }\n\\NewExpandableDocumentCommand \\ProbVersionDate { } { 2026-11-20 }\n\n\\tl_new:N   \\g__fp_on_error_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_error:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_error:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_error:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-int-fp-raise-nnn-24",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_raise:nnn",
              "title": "Hàm lõi expl3: \\__fp_raise:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-msg.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_raise:nnn #1#2#3\n  {\n    \\str_case:VnF \\g__fp_on_error_tl\n      {\n        { error }   { \\__fp_error:nnn {#1} {#2} {#3} }\n        { warning } { \\msg_warning:nnn {#1} {#2} {#3} }\n        { silent }  { }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_raise:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_raise:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_raise:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-int-fp-rv-number-n-25",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_rv_number:N",
              "title": "Hàm lõi expl3: \\__fp_rv_number:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-msg.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fp_rv_number:N #1\n  {\n    \\int_eval:n\n      {\n        \\__fp_rv_item:Nn #1 { 1 } * 1000000\n        + \\__fp_rv_item:Nn #1 { 2 } * 1000\n        + \\__fp_rv_item:Nn #1 { 3 }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_rv_number:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_rv_number:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_rv\\_number:N}",
              "exampleCaption": "Định nghĩa tại src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-int-fp-newton-n-27",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_newton:n",
              "title": "Hàm lõi expl3: \\__fp_newton:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-newton.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_newton:n #1\n {\n  \\__fp_required:nN{expr}\\l__fp_newton_expr_tl\n  \\__fp_option:nnN{var}{x}\\l__fp_newton_var_tl\n  \\__fp_option:nnN{order}{desc}\\l__fp_newton_order_tl\n  \\__fp_option:nnN{find-power}{}\\l__fp_newton_target_tl\n  \\__fp_bool_option:nnN{find-max-coeff}{false}\\l__fp_newton_max_bool\n  \\tl_if_empty:NF\\l__fp_newton_target_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_newton:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_newton:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_newton:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-newton.code.tex"
            },
            {
              "id": "prob-compute-int-fp-rv-transform-n-29",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_rv_transform:n",
              "title": "Hàm lõi expl3: \\__fp_rv_transform:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-rv-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_rv_transform:n #1\n {\n  \\__fp_required:nN{into}\\l__fp_transform_into_tl\n  \\tl_clear:N\\l__fp_transform_op_tl\n  \\clist_map_inline:nn{linear,sum,markov-a,chebyshev-k}\n   {\n    \\prop_get:NnNT\\l__fastprob_dispatch_keys_prop{##1}\\l_tmpa_tl\n     {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_rv_transform:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_rv_transform:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_rv\\_transform:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-rv-transform.code.tex"
            },
            {
              "id": "prob-compute-int-fp-rv-reset-n-30",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_rv_reset:n",
              "title": "Hàm lõi expl3: \\__fp_rv_reset:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-rv.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_rv_reset:n #1\n {\n  \\prop_clear:N\\l__fp_rv_pmf_prop\n  \\__fp_option:nnN{var}{#1}\\l__fp_rv_var_tl\n  \\__fp_stage:nV{variable}\\l__fp_rv_var_tl\n }\n\\cs_new_protected:Npn \\__fp_rv_put:nn #1#2\n {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_rv_reset:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_rv_reset:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_rv\\_reset:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-rv.code.tex"
            },
            {
              "id": "prob-compute-int-fp-rv-n-31",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_rv:n",
              "title": "Hàm lõi expl3: \\__fp_rv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-rv.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_rv:n #1\n {\n  \\__fp_rv_reset:n{X}\n  \\__fp_required:nN{dist}\\l_tmpa_tl\n  \\tl_clear:N\\l__fp_rv_auto_tl\n  \\tl_set:Nn\\l__fp_rv_sum_tl{{0}{1}}\n  \\exp_args:NV\\clist_map_inline:nn\\l_tmpa_tl{\\__fp_rv_read:w ##1/\\q_mark\\q_stop}\n  \\bool_if:nT{\\__fp_stage_ok_p:}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_rv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_rv:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_rv:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-rv.code.tex"
            },
            {
              "id": "prob-compute-int-fp-rv-read-w-32",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_rv_read:w",
              "title": "Hàm lõi expl3: \\__fp_rv_read:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-rv.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_rv_read:w #1/#2\\q_mark\\q_stop\n {\n  \\tl_if_blank:nTF{#2}{\\__fp_domain:n{#1}}\n   {\\__fp_rv_read_pair:w #2\\q_stop{#1}}\n }\n\\cs_new_protected:Npn \\__fp_rv_read_pair:w #1/\\q_stop #2\n {\n  \\__fp_rat_parse:nN{#2}\\l__fp_rv_x_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_rv_read:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_rv_read:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_rv\\_read:w}",
              "exampleCaption": "Định nghĩa tại src/fastprob-rv.code.tex"
            },
            {
              "id": "prob-compute-int-fp-solver-nnnnn-33",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_solver:nnnnn",
              "title": "Hàm lõi expl3: \\__fp_solver:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-solver.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_solver:nnnnn #1#2#3#4#5\n {\n  \\__fastprob_dispatch:nnnn{#1}{#2}{#3}\n   {\\__fp_solver_run:nnn{#4}{#5}}\n }\n\\cs_new_protected:Npn \\__fp_solver_run:nnn #1#2#3\n {\n  \\__fastprob_stage_begin:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_solver:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_solver:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_solver:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/fastprob-solver.code.tex"
            },
            {
              "id": "prob-compute-int-fp-option-nnn-34",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_option:nnN",
              "title": "Hàm lõi expl3: \\__fp_option:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-solver.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_option:nnN #1#2#3\n {\\prop_get:NnNF\\l__fastprob_dispatch_keys_prop{#1}#3{\\tl_set:Nn#3{#2}}}\n\\cs_new_protected:Npn \\__fp_required:nN #1#2\n {\n  \\__fp_option:nnN{#1}{}#2\n  \\tl_if_blank:VT#2{\\__fp_error:nnn{fastprob}{missing-required-key}{#1}}\n }\n\\cs_new_protected:Npn \\__fp_stage:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_option:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_option:nnN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_option:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastprob-solver.code.tex"
            },
            {
              "id": "prob-compute-int-fp-required-nn-35",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_required:nN",
              "title": "Hàm lõi expl3: \\__fp_required:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-solver.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_required:nN #1#2\n {\n  \\__fp_option:nnN{#1}{}#2\n  \\tl_if_blank:VT#2{\\__fp_error:nnn{fastprob}{missing-required-key}{#1}}\n }\n\\cs_new_protected:Npn \\__fp_stage:nn #1#2\n {\\prop_put:Nnn\\l__fastprob_stage_prop{#1}{#2}}\n\\cs_generate_variant:Nn \\__fp_stage:nn {nV,ne,en,eV,ee}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_required:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_required:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_required:nN}",
              "exampleCaption": "Định nghĩa tại src/fastprob-solver.code.tex"
            },
            {
              "id": "prob-compute-int-fp-domain-n-36",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_domain:n",
              "title": "Hàm lõi expl3: \\__fp_domain:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-solver.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_domain:n #1\n {\\__fp_error:nnn{fastprob}{invalid-comb-domain}{#1}}\n\\cs_new_protected:Npn \\__fp_nat:nnN #1#2#3\n {\n  \\regex_match:nnTF{\\A\\d{1,5}\\Z}{#1}\n   {\\int_compare:nNnTF{#1}>{#2}{\\__fp_domain:n{#1}}{\\int_set:Nn#3{#1}}}\n   {\\__fp_domain:n{#1}}\n }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_domain:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_domain:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_domain:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-solver.code.tex"
            },
            {
              "id": "prob-compute-int-fp-nat-option-nnn-37",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_nat_option:nnN",
              "title": "Hàm lõi expl3: \\__fp_nat_option:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-solver.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_nat_option:nnN #1#2#3\n {\n  \\__fp_required:nN{#1}\\l_tmpa_tl\n  \\__fp_nat:VnN\\l_tmpa_tl{#2}#3\n }\n\\cs_new_protected:Npn \\__fp_bool_option:nnN #1#2#3\n {\n  \\__fp_option:nnN{#1}{#2}\\l_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_nat_option:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_nat_option:nnN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_nat\\_option:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastprob-solver.code.tex"
            },
            {
              "id": "prob-compute-int-fp-source-nn-38",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_source:nn",
              "title": "Hàm lõi expl3: \\__fp_source:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-solver.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_source:nn #1#2\n {\n  \\str_if_eq:eeF{\\prop_item:Nn\\g__fastprob_reg_kind_prop{#1}}{#2}\n   {\\__fp_error:nnn{fastprob}{unknown-id}{#1}}\n }\n\n\\cs_new_protected:Npn \\__fp_concrete_prob:nN #1#2\n {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_source:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_source:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_source:nn}",
              "exampleCaption": "Định nghĩa tại src/fastprob-solver.code.tex"
            },
            {
              "id": "prob-compute-int-fp-stage-ok-p-39",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_stage_ok_p:",
              "title": "Hàm lõi expl3: \\__fp_stage_ok_p:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fp_stage_ok_p:\n {\\bool_lazy_and_p:nn\n  {!\\l__fastprob_stage_failed_bool}\n  {\\int_compare_p:n{\\l__fp_stage_serial_int=\\g__fp_error_serial_int}}}\n\\cs_new_protected:Npn \\__fastprob_stage_begin:\n {\\prop_clear:N\\l__fastprob_stage_prop\n  \\int_set_eq:NN\\l__fp_stage_serial_int\\g__fp_error_serial_int\n  \\bool_set_false:N\\l__fastprob_stage_failed_bool}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_stage_ok_p:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_stage_ok_p:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_stage\\_ok\\_p:}",
              "exampleCaption": "Định nghĩa tại src/fastprob-store.code.tex"
            },
            {
              "id": "prob-compute-int-fastprob-stage-begin-40",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fastprob_stage_begin:",
              "title": "Hàm lõi expl3: \\__fastprob_stage_begin:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-store.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastprob_stage_begin:\n {\\prop_clear:N\\l__fastprob_stage_prop\n  \\int_set_eq:NN\\l__fp_stage_serial_int\\g__fp_error_serial_int\n  \\bool_set_false:N\\l__fastprob_stage_failed_bool}\n\\cs_new_protected:Npn \\__fastprob_stage_fail:\n {\\bool_set_true:N\\l__fastprob_stage_failed_bool}\n\\cs_new_protected:Npn \\__fastprob_store_commit:nn #1#2\n {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastprob_stage_begin:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastprob_stage_begin:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastprob\\_stage\\_begin:}",
              "exampleCaption": "Định nghĩa tại src/fastprob-store.code.tex"
            },
            {
              "id": "prob-compute-int-fp-tree-build-n-41",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_tree_build:n",
              "title": "Hàm lõi expl3: \\__fp_tree_build:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-tree.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_tree_build:n #1\n {\n  \\__fp_required:nN{branches}\\l__fp_tree_spec_tl\n  \\__fp_option:nnN{labels}{}\\l__fp_tree_labels_tl\n  \\__fp_option:nnN{root-label}{}\\l__fp_tree_root_tl\n  \\__fp_tree_stage:\n  \\__fastprob_store_commit:nn{#1}{tree}\n }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_tree_build:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_tree_build:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_tree\\_build:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-tree.code.tex"
            },
            {
              "id": "prob-compute-int-fp-totalprob-n-42",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_totalprob:n",
              "title": "Hàm lõi expl3: \\__fp_totalprob:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-tree.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_totalprob:n #1\n {\n  \\__fp_source:nn{#1}{tree}\n  \\__fp_required:nN{event}\\l__fp_tree_event_tl\n  \\__fp_required:nN{into}\\l__fp_tree_into_tl\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\__fp_tree_collect:n{#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_totalprob:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_totalprob:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_totalprob:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-tree.code.tex"
            },
            {
              "id": "prob-compute-int-fp-urn-n-43",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_urn:n",
              "title": "Hàm lõi expl3: \\__fp_urn:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastprob-urn.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_urn:n #1\n {\n  \\__fp_required:nN{items}\\l__fp_formula_tl\n  \\__fp_nat_option:nnN{draw}{200}\\l__fp_draw_int\n  \\__fp_bool_option:nnN{replace}{false}\\l__fp_replace_bool\n  \\bool_if:NTF\\l__fp_replace_bool\n   {\\__fp_bool_option:nnN{ordered}{true}\\l__fp_ordered_bool}\n   {\\__fp_bool_option:nnN{ordered}{false}\\l__fp_ordered_bool}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_urn:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_urn:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_urn:n}",
              "exampleCaption": "Định nghĩa tại src/fastprob-urn.code.tex"
            },
            {
              "id": "prob-compute-int-fp-tikz-tree-prefix-46",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_tikz_tree_prefix:",
              "title": "Hàm lõi expl3: \\__fp_tikz_tree_prefix:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastprob-tikz-tree.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_tikz_tree_prefix:\n {\n  \\tl_set:Nx\\l__fp_tree_requested_tl{\\__fp_tikz_opt:n{prefix}}\n  \\tl_set_eq:NN\\l__fp_tikz_prefix_tl\\l__fp_tree_requested_tl\n  \\tl_if_blank:VT\\l__fp_tikz_prefix_tl\n   {\n    \\int_gincr:N\\g__fp_tree_instance_int\n    \\str_if_eq:eeTF{\\__fp_tikz_opt:n{layout}}{legacy}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_tikz_tree_prefix:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_tikz_tree_prefix:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_tikz\\_tree\\_prefix:}",
              "exampleCaption": "Định nghĩa tại drivers/fastprob-tikz-tree.code.tex"
            },
            {
              "id": "prob-compute-int-fp-tikz-tree-render-n-47",
              "groupId": "prob-compute-internal-expl3",
              "name": "\\__fp_tikz_tree_render:n",
              "title": "Hàm lõi expl3: \\__fp_tikz_tree_render:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastprob-tikz-tree.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fp_tikz_tree_render:n #1\n {\n  \\bool_if:nT{\\__fp_stage_ok_p:}\n   {\n    \\str_if_eq:eeTF{\\__fp_tikz_opt:n{layout}}{legacy}\n     {\\__fp_tikz_render:n{\\__fp_tikz_tree_legacy:n{#1}}}\n     {\n      \\__fp_tikz_setup:",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fp_tikz_tree_render:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fp_tikz_tree_render:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fp\\_tikz\\_tree\\_render:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastprob-tikz-tree.code.tex"
            }
          ]
        },
        {
          "id": "prob-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fastprob.sty.",
          "commands": [
            {
              "id": "prob-compute-key-fastprob-access-6",
              "groupId": "prob-compute-internal-keys",
              "name": "fastprob/access",
              "title": "Không gian khóa l3keys: fastprob/access",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastprob/access trong src/fastprob-access.code.tex.",
              "definition": "\\keys_define:nn{fastprob/access}\n {\n  unknown .code:n=\\__fp_error:nnn{fastprob}{unknown-key}{\\l_keys_key_str},\n  into .tl_set:N=\\l__fp_access_into_tl,\n  id .tl_set:N=\\l__fp_access_path_tl,\n  fmt .code:n=\\__fp_access_format_key:n{#1},\n  decimal-mark .code:n=\\__fp_access_mark:n{#1},\n  decimals .tl_set:N=\\l__fp_access_decimals_tl\n }\n\\cs_new_protected:Npn \\__fp_access_init:",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastprob/access } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastprob/access } { }",
              "previewLatex": "\\texttt{fastprob/access}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastprob-access.code.tex"
            },
            {
              "id": "prob-compute-key-fastprob-setup-26",
              "groupId": "prob-compute-internal-keys",
              "name": "fastprob / setup",
              "title": "Không gian khóa l3keys: fastprob / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastprob / setup trong src/fastprob-msg.code.tex.",
              "definition": "\\keys_define:nn { fastprob / setup }\n  {\n    on-error .choices:nn = { error, warning, silent }\n      { \\tl_gset:Ne \\g__fp_on_error_tl { \\l_keys_choice_tl } },\n    locale .choices:nn = { vi, en }\n      { \\tl_gset:Ne \\g__fp_locale_tl { \\l_keys_choice_tl } },\n    strict .bool_gset:N = \\g__fp_strict_bool,\n    strict .default:n = true,\n    unknown .code:n = { \\__fp_error:nnn { fastprob } { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastprob / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastprob / setup } { }",
              "previewLatex": "\\texttt{fastprob / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastprob-msg.code.tex"
            },
            {
              "id": "prob-compute-key-fastprob-dispatch-28",
              "groupId": "prob-compute-internal-keys",
              "name": "fastprob/dispatch",
              "title": "Không gian khóa l3keys: fastprob/dispatch",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastprob/dispatch trong src/fastprob-parser.code.tex.",
              "definition": "\\keys_define:nn {fastprob/dispatch}\n {\n  id .code:n = \\__fp_key_pair:nn{id}{#1},\n  id .value_required:n = true,\n  unknown .code:n =\n   \\prop_put:NVn\\l__fastprob_dispatch_keys_prop\\l_keys_key_str{#1}\n }\n\\cs_new_protected:Npn \\__fp_key_pair:nn #1#2\n {\n  \\str_if_eq:nnTF{#1}{id}",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastprob/dispatch } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastprob/dispatch } { }",
              "previewLatex": "\\texttt{fastprob/dispatch}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastprob-parser.code.tex"
            },
            {
              "id": "prob-compute-key-fastprob-short-44",
              "groupId": "prob-compute-internal-keys",
              "name": "fastprob/short",
              "title": "Không gian khóa l3keys: fastprob/short",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastprob/short trong drivers/fastprob-exam.code.tex.",
              "definition": "\\keys_define:nn{fastprob/short}\n {\n  value .tl_set:N=\\l__fp_short_input_tl,\n  into .tl_set:N=\\l__fp_access_into_tl,\n  decimals .tl_set:N=\\l__fp_access_decimals_tl,\n  unknown .code:n=\\__fp_error:nnn{fastprob}{unknown-key}{\\l_keys_key_str},\n  decimal-mark .code:n=\\__fp_access_mark:n{#1}\n }\n\\NewDocumentCommand\\ProbFormatShortAnswer{m O{}}\n {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastprob/short } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastprob/short } { }",
              "previewLatex": "\\texttt{fastprob/short}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastprob-exam.code.tex"
            },
            {
              "id": "prob-compute-key-fastprob-view-45",
              "groupId": "prob-compute-internal-keys",
              "name": "fastprob/view",
              "title": "Không gian khóa l3keys: fastprob/view",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastprob/view trong drivers/fastprob-table-driver.code.tex.",
              "definition": "\\keys_define:nn{fastprob/view}\n {\n  mode .tl_set:N=\\l__fp_view_mode_tl,\n  style .choices:nn={textbook,compact}{\\tl_set_eq:NN\\l__fp_view_style_tl\\l_keys_choice_tl},\n  fmt .choices:nn={auto,frac,dec}{\\tl_set_eq:NN\\l__fp_view_fmt_tl\\l_keys_choice_tl},\n  highlight .tl_set:N=\\l__fp_view_highlight_tl,\n  orientation .choices:nn={horizontal,vertical}{\\tl_set_eq:NN\\l__fp_view_orientation_tl\\l_keys_choice_tl},\n  show-general-term .bool_set:N=\\l__fp_view_formula_bool,\n  show-formula .bool_set:N=\\l__fp_view_formula_bool,\n  show-total-step .bool_set:N=\\l__fp_view_totals_bool,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastprob/view } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastprob/view } { }",
              "previewLatex": "\\texttt{fastprob/view}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastprob-table-driver.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
