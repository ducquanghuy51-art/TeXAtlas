import type { LatexLibrary } from '../../types/latex';

export const seqComputeLibrary: LatexLibrary = {
  "id": "seq-compute",
  "name": "SeqCompute · Dãy số & Tài chính",
  "packageTag": "fastseq.sty",
  "description": "Cấp số cộng, cấp số nhân, hệ thức truy hồi, giới hạn dãy số, phân số liên tục và bài toán lãi suất – trả góp.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 62 lệnh công khai của SeqCompute (fastseq.sty).",
      "groups": [
        {
          "id": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-seqversion-20",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqVersion",
              "title": "SeqVersion (src/fastseq-kernel.sty)",
              "summary": "Trả về chuỗi phiên bản gói hiện tại (3.0.0).",
              "definition": "\\NewExpandableDocumentCommand \\SeqVersion { } { 3.0.0 }\n\\NewExpandableDocumentCommand \\SeqVersionDate { } { 2026-11-22 }\n\n\\cs_new:Npn \\__fastseq_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fastseq_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_ver_code:w",
                  "targetId": "seq-compute-int-fastseq-ver-code-w-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastseq_require_version:n",
                  "targetId": "seq-compute-int-fastseq-require-version-n-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{fastseq}: \\textbf{\\SeqVersion}",
              "previewLatex": "\\texttt{\\textbackslash SeqVersion}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-cmd-seqversiondate-21",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqVersionDate",
              "title": "SeqVersionDate (src/fastseq-kernel.sty)",
              "summary": "Trả về ngày phát hành phiên bản gói (2026-11-22).",
              "definition": "\\NewExpandableDocumentCommand \\SeqVersionDate { } { 2026-11-22 }\n\n\\cs_new:Npn \\__fastseq_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fastseq_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqVersionDate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_ver_code:w",
                  "targetId": "seq-compute-int-fastseq-ver-code-w-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastseq_require_version:n",
                  "targetId": "seq-compute-int-fastseq-require-version-n-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{fastseq}: \\textbf{\\SeqVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash SeqVersionDate}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-cmd-seqrequireversion-22",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqRequireVersion",
              "title": "SeqRequireVersion (src/fastseq-kernel.sty)",
              "summary": "Kiểm tra phiên bản tối thiểu, phát lỗi version-too-old nếu cũ hơn.",
              "definition": "\\NewDocumentCommand \\SeqRequireVersion { m }\n  { \\__fastseq_require_version:n { #1 } }\n\n\\NewDocumentCommand \\SeqSetup { m }\n  { \\keys_set:nn { fastseq / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__fastseq_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fastseq_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fastseq_locale_tl { #2 }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_require_version:n",
                  "targetId": "seq-compute-int-fastseq-require-version-n-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastseq_setup_restore:nnn",
                  "targetId": "seq-compute-int-fastseq-setup-restore-nnn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\SeqVersion}).",
              "previewLatex": "\\texttt{\\textbackslash SeqRequireVersion}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-cmd-seqsetup-23",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqSetup",
              "title": "SeqSetup (src/fastseq-kernel.sty)",
              "summary": "Thiết lập cấu hình toàn cục (on-error, locale, backend).",
              "definition": "\\NewDocumentCommand \\SeqSetup { m }\n  { \\keys_set:nn { fastseq / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__fastseq_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fastseq_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fastseq_locale_tl { #2 }\n    \\tl_gset:Nn \\g__fastseq_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__fastseq_setup_restore_pack:n #1",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqSetup."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_setup_restore:nnn",
                  "targetId": "seq-compute-int-fastseq-setup-restore-nnn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastseq_setup_restore_pack:n",
                  "targetId": "seq-compute-int-fastseq-setup-restore-pack-n-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqSetup{on-error=warning, locale=vi, backend=exact}\n\\SeqAP{ap1}[u1=1, d=3]\nSố hạng thứ 5: \\(u_5 = \\SeqPrint{ap1.term.5}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqSetup}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-cmd-seqsetuppush-24",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqSetupPush",
              "title": "SeqSetupPush (src/fastseq-kernel.sty)",
              "summary": "Lưu trạng thái cấu hình \\SeqSetup hiện tại lên ngăn xếp.",
              "definition": "\\NewDocumentCommand \\SeqSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__fastseq_setup_stack_seq\n      {\n        { \\exp_not:V \\g__fastseq_on_error_tl }\n        { \\exp_not:V \\g__fastseq_locale_tl }\n        { \\exp_not:V \\g__fastseq_backend_tl }\n      }\n  }\n\\NewDocumentCommand \\SeqSetupPop { }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SeqSetupPush",
                "parameters": []
              },
              "exampleCode": "\\SeqSetupPush\n\\SeqSetup{on-error=silent, locale=en}\n\\SeqSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{SeqSetup}.",
              "previewLatex": "\\texttt{\\textbackslash SeqSetupPush}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-cmd-seqsetuppop-25",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqSetupPop",
              "title": "SeqSetupPop (src/fastseq-kernel.sty)",
              "summary": "Khôi phục trạng thái cấu hình \\SeqSetup từ đỉnh ngăn xếp.",
              "definition": "\\NewDocumentCommand \\SeqSetupPop { }\n  {\n    \\seq_gpop_right:NNT \\g__fastseq_setup_stack_seq \\l_tmpa_tl\n      { \\__fastseq_setup_restore_pack:V \\l_tmpa_tl }\n  }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqSetupPop."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SeqSetupPop",
                "parameters": []
              },
              "exampleCode": "\\SeqSetupPush\n\\SeqSetup{locale=en}\n\\SeqSetupPop\nNgăn xếp cấu hình \\texttt{SeqSetup} đã được khôi phục.",
              "previewLatex": "\\texttt{\\textbackslash SeqSetupPop}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-cmd-seqclearworkspace-32",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqClearWorkspace",
              "title": "SeqClearWorkspace (src/fastseq-store.sty)",
              "summary": "Xóa toàn bộ đối tượng đã đăng ký trong phiên làm việc hiện tại.",
              "definition": "\\NewDocumentCommand \\SeqClearWorkspace { }\n  {\n    \\seq_map_inline:Nn \\g__fastseq_scope_ids_seq\n      { \\__fastseq_store_drop_id:n { ##1 } }\n    \\prop_gclear:N \\g__fastseq_registry_prop\n    \\seq_gclear:N \\g__fastseq_scope_ids_seq\n    \\seq_gclear:N \\g__fastseq_scope_marks_seq\n  }\n\n\\NewDocumentCommand \\SeqScopeBegin { }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqClearWorkspace."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_store_drop_id:n",
                  "targetId": "seq-compute-int-fastseq-store-drop-id-n-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\SeqAP{ap1}[u1=1, d=3]\n\\SeqClearWorkspace\nĐã xóa toàn bộ workspace dãy số (truy vấn sau xóa: \\texttt{\\SeqVal{ap1.u1}}).",
              "previewLatex": "\\texttt{\\textbackslash SeqClearWorkspace}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-store.sty"
            },
            {
              "id": "seq-compute-cmd-seqscopebegin-33",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqScopeBegin",
              "title": "SeqScopeBegin (src/fastseq-store.sty)",
              "summary": "Mở phạm vi đối tượng cục bộ (đánh dấu số lượng đối tượng hiện có).",
              "definition": "\\NewDocumentCommand \\SeqScopeBegin { }\n  {\n    \\seq_gput_right:Nx \\g__fastseq_scope_marks_seq\n      { \\int_eval:n { \\seq_count:N \\g__fastseq_scope_ids_seq } }\n  }\n\n\\NewDocumentCommand \\SeqScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__fastseq_scope_marks_seq \\l_tmpa_tl\n      {",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqScopeBegin."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SeqScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\SeqScopeBegin\n\\SeqAP{aptmp}[u1=2, d=5]\nTrong phạm vi: \\(u_1 = \\SeqPrint{aptmp.u1}\\)\n\\SeqScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash SeqScopeBegin}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-store.sty"
            },
            {
              "id": "seq-compute-cmd-seqscopeend-34",
              "groupId": "seq-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SeqScopeEnd",
              "title": "SeqScopeEnd (src/fastseq-store.sty)",
              "summary": "Đóng phạm vi và dọn các đối tượng được tạo kể từ \\SeqScopeBegin.",
              "definition": "\\NewDocumentCommand \\SeqScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__fastseq_scope_marks_seq \\l_tmpa_tl\n      {\n        \\int_while_do:nNnn\n          { \\seq_count:N \\g__fastseq_scope_ids_seq } > { \\l_tmpa_tl }\n          {\n            \\seq_gpop_right:NNT \\g__fastseq_scope_ids_seq \\l_tmpb_tl\n              { \\__fastseq_store_drop_id:V \\l_tmpb_tl }\n          }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqScopeEnd."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SeqScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\SeqScopeBegin\n\\SeqAP{aptmp}[u1=2, d=5]\n\\SeqScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash SeqScopeEnd}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-store.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
          "name": "2. Cấp số, Dãy số, Truy hồi & Quy nạp",
          "description": "Nhóm lệnh 2. Cấp số, Dãy số, Truy hồi & Quy nạp thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-seqdiff-4",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqDiff",
              "title": "SeqDiff (src/fastseq-diff.sty)",
              "summary": "Lập bảng sai phân hữu hạn $\\Delta^k u_i$ và nội suy đa thức Newton.",
              "definition": "\\NewDocumentCommand \\SeqDiff { m O{} }\n  { \\fastseq_diff_run:nn { #1 } { #2 } }\n\n% =============================================================================\n% 2. \\SeqTransform\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_tr_src_tl\n\\tl_new:N \\l__fastseq_tr_op_tl\n\\int_new:N \\l__fastseq_tr_shift_int",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqDiff."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_diff_run:nn",
                  "targetId": "seq-compute-int-fastseq-diff-run-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqDiff{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqDiff{sq}[terms={1, 4, 9, 16, 25}, max-order=3]\nBậc sai phân: \\(\\SeqVal{sq.order}\\), công thức: \\(\\SeqPrint{sq.formula}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqDiff}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-diff.sty"
            },
            {
              "id": "seq-compute-cmd-seqtransform-5",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqTransform",
              "title": "SeqTransform (src/fastseq-diff.sty)",
              "summary": "Tạo dãy mới bằng phép biến đổi (even, odd, shift, add, mul, map).",
              "definition": "\\NewDocumentCommand \\SeqTransform { m O{} }\n  { \\fastseq_transform_run:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqTransform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_transform_run:nn",
                  "targetId": "seq-compute-int-fastseq-transform-run-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqTransform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]\n\\SeqTransform{dayA}[op=even, into=dayChan]\nSố hạng thứ 3 của dãy chẵn: \\(\\SeqPrint{dayChan.term.3}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqTransform}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-diff.sty"
            },
            {
              "id": "seq-compute-cmd-seqformula-18",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqFormula",
              "title": "SeqFormula (src/fastseq-general.sty)",
              "summary": "Khởi tạo dãy số từ công thức tổng quát $u_n = f(n)$ và phân tích đơn điệu/bị chặn.",
              "definition": "\\NewDocumentCommand \\SeqFormula { m O{} }\n  { \\fastseq_formula_new:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFormula."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_formula_new:nn",
                  "targetId": "seq-compute-int-fastseq-formula-new-nn-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFormula{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]\nSố hạng \\(u_5 = \\SeqPrint{dayA.term.5}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqFormula}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-general.sty"
            },
            {
              "id": "seq-compute-cmd-seqinduction-19",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqInduction",
              "title": "SeqInduction (src/fastseq-induction.sty)",
              "summary": "Kiểm chứng chứng minh quy nạp (sum, div, ineq, strong).",
              "definition": "\\NewDocumentCommand \\SeqInduction { m O{} }\n  { \\fastseq_induction_new:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqInduction."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_induction_new:nn",
                  "targetId": "seq-compute-int-fastseq-induction-new-nn-29",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqInduction{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqInduction{ind1}[type=sum, var=k, lhs={k^2}, rhs={n*(n+1)*(2*n+1)/6}, base=1]\n\\SeqPrintInduction{ind1}",
              "previewLatex": "\\texttt{\\textbackslash SeqInduction}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-induction.sty"
            },
            {
              "id": "seq-compute-cmd-seqap-27",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqAP",
              "title": "SeqAP (src/fastseq-prog.sty)",
              "summary": "Khởi tạo cấp số cộng từ (u1,d), given hoặc insert/between.",
              "definition": "\\NewDocumentCommand \\SeqAP { m O{} }\n  { \\fastseq_ap_new:nn { #1 } { #2 } }\n\n% =============================================================================\n% 2. \\SeqGP\n% =============================================================================\n\n\\fastseq_register_id_key:n { gp }\n\\keys_define:nn { fastseq / gp }\n  {",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqAP."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_ap_new:nn",
                  "targetId": "seq-compute-int-fastseq-ap-new-nn-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastseq_register_id_key:n",
                  "targetId": "seq-compute-int-fastseq-register-id-key-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqAP{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqAP{csc1}[given={u_3 = 7, u_8 = 22}]\nCấp số cộng: \\(u_1 = \\SeqPrint{csc1.u1}\\), công sai \\(d = \\SeqPrint{csc1.d}\\), \\(u_{10} = \\SeqPrint{csc1.term.10}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqAP}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-cmd-seqgp-28",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqGP",
              "title": "SeqGP (src/fastseq-prog.sty)",
              "summary": "Khởi tạo cấp số nhân, xử lý sign, infinite_sum, bouncing_distance.",
              "definition": "\\NewDocumentCommand \\SeqGP { m O{} }\n  { \\fastseq_gp_new:nn { #1 } { #2 } }\n\n% =============================================================================\n% 3. \\SeqCheck (Numeric AP/GP Check & Parametric m Solver <= degree 2)\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_chk_type_tl\n\\tl_new:N \\l__fastseq_chk_terms_tl\n\\tl_new:N \\l__fastseq_chk_param_tl",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqGP."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_gp_new:nn",
                  "targetId": "seq-compute-int-fastseq-gp-new-nn-86",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqGP{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqGP{Bong}[u1=10, q=3/5]\nTổng quãng đường nảy vô hạn: \\(S = \\SeqPrint{Bong.bouncing_distance}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqGP}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-cmd-seqcheck-29",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqCheck",
              "title": "SeqCheck (src/fastseq-prog.sty)",
              "summary": "Kiểm tra dãy là CSC/CSN hoặc giải phương trình tìm tham số m.",
              "definition": "\\NewDocumentCommand \\SeqCheck { m O{} }\n  { \\fastseq_check_run:nn { #1 } { #2 } }\n\n% =============================================================================\n% 4. \\SeqRepeatDecimal\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_rd_val_tl\n\\fastseq_register_id_key:n { repeat-decimal }\n\\keys_define:nn { fastseq / repeat-decimal }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqCheck."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_check_run:nn",
                  "targetId": "seq-compute-int-fastseq-check-run-nn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastseq_register_id_key:n",
                  "targetId": "seq-compute-int-fastseq-register-id-key-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqCheck{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqCheck{timM}[type=ap, param=m, terms={m-1, 2*m+1, m^2+3}]\nNghiệm tham số \\(m\\): \\(\\SeqPrint{timM.solutions}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqCheck}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-cmd-seqrepeatdecimal-30",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqRepeatDecimal",
              "title": "SeqRepeatDecimal (src/fastseq-prog.sty)",
              "summary": "Đổi số thập phân vô hạn tuần hoàn sang phân số tối giản BigRat.",
              "definition": "\\NewDocumentCommand \\SeqRepeatDecimal { m O{} }\n  { \\fastseq_repeat_decimal:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqRepeatDecimal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_repeat_decimal:nn",
                  "targetId": "seq-compute-int-fastseq-repeat-decimal-nn-90",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqRepeatDecimal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqRepeatDecimal{rd1}[value={-2,1(45)}]\nPhân số tối giản: \\(\\SeqPrint{rd1.fraction}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqRepeatDecimal}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-cmd-seqrecurrence-31",
              "groupId": "seq-compute-grp-2-cap-so-day-so-truy-hoi-quy-nap",
              "name": "\\SeqRecurrence",
              "title": "SeqRecurrence (src/fastseq-recurrence.sty)",
              "summary": "Khởi tạo dãy truy hồi tuyến tính/phi tuyến, tìm nghiệm đặc trưng & công thức kín.",
              "definition": "\\NewDocumentCommand \\SeqRecurrence { m O{} }\n  { \\fastseq_recurrence_new:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqRecurrence."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_recurrence_new:nn",
                  "targetId": "seq-compute-int-fastseq-recurrence-new-nn-92",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqRecurrence{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqRecurrence{rec1}[init={2}, expr={(1/2)*u_n + 3}]\nĐiểm bất động: \\(\\SeqPrint{rec1.fixed_point}\\), số hạng \\(u_4 = \\SeqPrint{rec1.term.4}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqRecurrence}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-recurrence.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-3-tong-chi-so-gioi-han-day-so",
          "name": "3. Tổng, Chỉ số & Giới hạn Dãy số",
          "description": "Nhóm lệnh 3. Tổng, Chỉ số & Giới hạn Dãy số thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-seqlimit-26",
              "groupId": "seq-compute-grp-3-tong-chi-so-gioi-han-day-so",
              "name": "\\SeqLimit",
              "title": "SeqLimit (src/fastseq-limit.sty)",
              "summary": "Tính giới hạn 6 dạng THPT và tìm mốc hội tụ $N_0(\\varepsilon)$.",
              "definition": "\\NewDocumentCommand \\SeqLimit { m O{} }\n  { \\fastseq_limit_analyze:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqLimit."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_limit_analyze:nn",
                  "targetId": "seq-compute-int-fastseq-limit-analyze-nn-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqLimit{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqLimit{}[expr={sqrt(n^2 + 4*n) - n}, var=n, into=limCan]\nGiới hạn: \\(L = \\SeqPrint{limCan.limit}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqLimit}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-limit.sty"
            },
            {
              "id": "seq-compute-cmd-seqfindindex-35",
              "groupId": "seq-compute-grp-3-tong-chi-so-gioi-han-day-so",
              "name": "\\SeqFindIndex",
              "title": "SeqFindIndex (src/fastseq-sum.sty)",
              "summary": "Giải ngược tìm chỉ số n nhỏ nhất thỏa điều kiện u_n hoặc S_n.",
              "definition": "\\NewDocumentCommand \\SeqFindIndex { m O{} }\n  { \\fastseq_find_index:nn { #1 } { #2 } }\n\n% =============================================================================\n% 2. \\SeqSum\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_sum_id_tl\n\\tl_new:N \\l__fastseq_sum_of_tl\n\\tl_new:N \\l__fastseq_sum_expr_tl",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFindIndex."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_find_index:nn",
                  "targetId": "seq-compute-int-fastseq-find-index-nn-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFindIndex{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqAP{ap1}[u1=1, d=3]\n\\SeqFindIndex{ap1}[cond={S_n >= 100}, into=idx1]\nChỉ số nhỏ nhất: \\(n = \\SeqVal{idx1.n}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqFindIndex}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-sum.sty"
            },
            {
              "id": "seq-compute-cmd-seqsum-36",
              "groupId": "seq-compute-grp-3-tong-chi-so-gioi-han-day-so",
              "name": "\\SeqSum",
              "title": "SeqSum (src/fastseq-sum.sty)",
              "summary": "Tính tổng hữu hạn chính xác BigRat (Faulhaber, telescoping, CSC$\\times$CSN).",
              "definition": "\\NewDocumentCommand \\SeqSum { m O{} }\n  { \\fastseq_sum_run:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqSum."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_sum_run:nn",
                  "targetId": "seq-compute-int-fastseq-sum-run-nn-97",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqSum{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqSum{tele}[var=k, expr={1/(k*(k+1))}, from=1, to=99, closed-form=true]\nTổng \\(S = \\SeqPrint{tele.value}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqSum}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-sum.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
          "name": "4. Toán Tài chính (Lãi, Tiết kiệm & Vay trả nợ)",
          "description": "Nhóm lệnh 4. Toán Tài chính (Lãi, Tiết kiệm & Vay trả nợ) thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-finsimple-6",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\FinSimple",
              "title": "FinSimple (src/fastseq-finance.sty)",
              "summary": "Tính lãi đơn $A = P(1+rt)$ và giải ngược $P, r, t$.",
              "definition": "\\NewDocumentCommand \\FinSimple { m O{} }\n  { \\fastseq_fin_simple:nn { #1 } { #2 } }\n\n% =============================================================================\n% 2. \\FinCompound\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-compound }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinSimple."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_simple:nn",
                  "targetId": "seq-compute-int-fastseq-fin-simple-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinSimple{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinSimple{fs1}[principal=100000000, rate=6\\%, years=3]\nTổng tiền cuối kỳ: \\(\\SeqPrint{fs1.final_amount}[fmt=money]\\) đồng.",
              "previewLatex": "\\texttt{\\textbackslash FinSimple}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-fincompound-7",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\FinCompound",
              "title": "FinCompound (src/fastseq-finance.sty)",
              "summary": "Tính lãi kép rời rạc/liên tục ($Pe^{rt}$), EAR, sức mua lạm phát & giải ngược.",
              "definition": "\\NewDocumentCommand \\FinCompound { m O{} }\n  { \\fastseq_fin_compound:nn { #1 } { #2 } }\n\n% =============================================================================\n% 3. \\FinSavings\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-savings }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinCompound."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_compound:nn",
                  "targetId": "seq-compute-int-fastseq-fin-compound-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinCompound{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]\nCuối kỳ: \\(\\SeqPrint{tk1.final_amount}[fmt=money]\\), giá trị thực: \\(\\SeqPrint{tk1.real_value}[fmt=money]\\).",
              "previewLatex": "\\texttt{\\textbackslash FinCompound}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-finsavings-8",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\FinSavings",
              "title": "FinSavings (src/fastseq-finance.sty)",
              "summary": "Giải gửi tiết kiệm định kỳ đầu/cuối kỳ và giải ngược mức gửi/số tháng.",
              "definition": "\\NewDocumentCommand \\FinSavings { m O{} }\n  { \\fastseq_fin_savings:nn { #1 } { #2 } }\n\n% =============================================================================\n% 4. \\FinLoan\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-loan }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinSavings."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_savings:nn",
                  "targetId": "seq-compute-int-fastseq-fin-savings-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinSavings{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinSavings{sav1}[deposit=5000000, rate=0.5\\%, rate-unit=monthly, target=100000000, timing=begin]\nSố kỳ cần gửi: \\(\\SeqVal{sav1.periods}\\) tháng.",
              "previewLatex": "\\texttt{\\textbackslash FinSavings}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-finloan-9",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\FinLoan",
              "title": "FinLoan (src/fastseq-finance.sty)",
              "summary": "Lập lịch trả nợ vay (equal-payment / equal-principal), kỳ cuối $B_N=0$.",
              "definition": "\\NewDocumentCommand \\FinLoan { m O{} }\n  { \\fastseq_fin_loan:nn { #1 } { #2 } }\n\n% =============================================================================\n% 5. \\FinAnnuity\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-annuity }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinLoan."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_loan:nn",
                  "targetId": "seq-compute-int-fastseq-fin-loan-nn-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinLoan{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\nKhoản trả hàng tháng: \\(\\SeqPrint{vayDeu.payment}[fmt=money]\\), dư nợ cuối kỳ 6: \\(\\SeqPrint{vayDeu.row.6.end}[fmt=money]\\).",
              "previewLatex": "\\texttt{\\textbackslash FinLoan}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-finannuity-10",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\FinAnnuity",
              "title": "FinAnnuity (src/fastseq-finance.sty)",
              "summary": "Tính quỹ rút tiền định kỳ, số kỳ tối đa cạn quỹ & hiện giá NPV.",
              "definition": "\\NewDocumentCommand \\FinAnnuity { m O{} }\n  { \\fastseq_fin_annuity:nn { #1 } { #2 } }\n\n% =============================================================================\n% 6. \\FinCompare\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-compare }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinAnnuity."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_annuity:nn",
                  "targetId": "seq-compute-int-fastseq-fin-annuity-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinAnnuity{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinAnnuity{quy1}[principal=500000000, rate=0.6\\%, rate-unit=monthly, withdraw=6000000]\nSố kỳ rút tối đa: \\(\\SeqVal{quy1.periods}\\) tháng.",
              "previewLatex": "\\texttt{\\textbackslash FinAnnuity}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-fincompare-11",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\FinCompare",
              "title": "FinCompare (src/fastseq-finance.sty)",
              "summary": "Đối chiếu chênh lệch tổng lãi, số dư cuối kỳ & phương án tối ưu giữa 2 gói.",
              "definition": "\\NewDocumentCommand \\FinCompare { m O{} }\n  { \\fastseq_fin_compare:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SeqFinSimple \\FinSimple\n\\NewCommandCopy \\SeqFinCompound \\FinCompound\n\\NewCommandCopy \\SeqFinSavings \\FinSavings\n\\NewCommandCopy \\SeqFinLoan \\FinLoan\n\\NewCommandCopy \\SeqFinAnnuity \\FinAnnuity\n\\NewCommandCopy \\SeqFinCompare \\FinCompare",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinCompare."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_compare:nn",
                  "targetId": "seq-compute-int-fastseq-fin-compare-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinCompare{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\FinLoan{vayGoc}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-principal]\n\\FinCompare{ssVay}[first=vayDeu, second=vayGoc, labels={Trả đều, Gốc đều}]\n\\FinExplainPlan{ssVay}",
              "previewLatex": "\\texttt{\\textbackslash FinCompare}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-seqfinsimple-12",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\SeqFinSimple",
              "title": "SeqFinSimple (src/fastseq-finance.sty)",
              "summary": "Lệnh công khai thuộc src/fastseq-finance.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinSimple \\FinSimple\n\n% Tham chiếu định nghĩa gốc (src/fastseq-finance.sty):\n\\NewDocumentCommand \\FinSimple { m O{} }\n  { \\fastseq_fin_simple:nn { #1 } { #2 } }\n\n% =============================================================================\n% 2. \\FinCompound\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-compound }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinSimple."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_simple:nn",
                  "targetId": "seq-compute-int-fastseq-fin-simple-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinSimple{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFinSimple{fs1}[principal=100000000, rate=6\\%, years=3]\nTổng tiền cuối kỳ: \\(\\SeqPrint{fs1.final_amount}[fmt=money]\\) đồng.",
              "previewLatex": "\\texttt{\\textbackslash SeqFinSimple}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-seqfincompound-13",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\SeqFinCompound",
              "title": "SeqFinCompound (src/fastseq-finance.sty)",
              "summary": "Lệnh công khai thuộc src/fastseq-finance.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinCompound \\FinCompound\n\n% Tham chiếu định nghĩa gốc (src/fastseq-finance.sty):\n\\NewDocumentCommand \\FinCompound { m O{} }\n  { \\fastseq_fin_compound:nn { #1 } { #2 } }\n\n% =============================================================================\n% 3. \\FinSavings\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-savings }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinCompound."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_compound:nn",
                  "targetId": "seq-compute-int-fastseq-fin-compound-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinCompound{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]\nCuối kỳ: \\(\\SeqPrint{tk1.final_amount}[fmt=money]\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqFinCompound}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-seqfinsavings-14",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\SeqFinSavings",
              "title": "SeqFinSavings (src/fastseq-finance.sty)",
              "summary": "Lệnh công khai thuộc src/fastseq-finance.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinSavings \\FinSavings\n\n% Tham chiếu định nghĩa gốc (src/fastseq-finance.sty):\n\\NewDocumentCommand \\FinSavings { m O{} }\n  { \\fastseq_fin_savings:nn { #1 } { #2 } }\n\n% =============================================================================\n% 4. \\FinLoan\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-loan }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinSavings."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_savings:nn",
                  "targetId": "seq-compute-int-fastseq-fin-savings-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinSavings{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFinSavings{sav1}[deposit=5000000, rate=0.5\\%, rate-unit=monthly, target=100000000, timing=begin]\nSố kỳ cần gửi: \\(\\SeqVal{sav1.periods}\\) tháng.",
              "previewLatex": "\\texttt{\\textbackslash SeqFinSavings}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-seqfinloan-15",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\SeqFinLoan",
              "title": "SeqFinLoan (src/fastseq-finance.sty)",
              "summary": "Lệnh công khai thuộc src/fastseq-finance.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinLoan \\FinLoan\n\n% Tham chiếu định nghĩa gốc (src/fastseq-finance.sty):\n\\NewDocumentCommand \\FinLoan { m O{} }\n  { \\fastseq_fin_loan:nn { #1 } { #2 } }\n\n% =============================================================================\n% 5. \\FinAnnuity\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-annuity }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinLoan."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_loan:nn",
                  "targetId": "seq-compute-int-fastseq-fin-loan-nn-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinLoan{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\nKhoản trả: \\(\\SeqPrint{vayDeu.payment}[fmt=money]\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqFinLoan}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-seqfinannuity-16",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\SeqFinAnnuity",
              "title": "SeqFinAnnuity (src/fastseq-finance.sty)",
              "summary": "Lệnh công khai thuộc src/fastseq-finance.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinAnnuity \\FinAnnuity\n\n% Tham chiếu định nghĩa gốc (src/fastseq-finance.sty):\n\\NewDocumentCommand \\FinAnnuity { m O{} }\n  { \\fastseq_fin_annuity:nn { #1 } { #2 } }\n\n% =============================================================================\n% 6. \\FinCompare\n% =============================================================================\n\n\\keys_define:nn { fastseq / fin-compare }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinAnnuity."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_annuity:nn",
                  "targetId": "seq-compute-int-fastseq-fin-annuity-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinAnnuity{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFinAnnuity{quy1}[principal=500000000, rate=0.6\\%, rate-unit=monthly, withdraw=6000000]\nSố kỳ rút tối đa: \\(\\SeqVal{quy1.periods}\\) tháng.",
              "previewLatex": "\\texttt{\\textbackslash SeqFinAnnuity}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-cmd-seqfincompare-17",
              "groupId": "seq-compute-grp-4-toan-tai-chinh-lai-tiet-kiem-vay-tra-no",
              "name": "\\SeqFinCompare",
              "title": "SeqFinCompare (src/fastseq-finance.sty)",
              "summary": "Lệnh công khai thuộc src/fastseq-finance.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinCompare \\FinCompare\n\n% Tham chiếu định nghĩa gốc (src/fastseq-finance.sty):\n\\NewDocumentCommand \\FinCompare { m O{} }\n  { \\fastseq_fin_compare:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SeqFinSimple \\FinSimple\n\\NewCommandCopy \\SeqFinCompound \\FinCompound\n\\NewCommandCopy \\SeqFinSavings \\FinSavings\n\\NewCommandCopy \\SeqFinLoan \\FinLoan\n\\NewCommandCopy \\SeqFinAnnuity \\FinAnnuity\n\\NewCommandCopy \\SeqFinCompare \\FinCompare",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinCompare."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_compare:nn",
                  "targetId": "seq-compute-int-fastseq-fin-compare-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinCompare{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\FinLoan{vayGoc}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-principal]\n\\SeqFinCompare{ssVay}[first=vayDeu, second=vayGoc, labels={Trả đều, Gốc đều}]\n\\SeqFinExplainPlan{ssVay}",
              "previewLatex": "\\texttt{\\textbackslash SeqFinCompare}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-finance.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-5-truy-xuat-gia-tri-payload",
          "name": "5. Truy xuất Giá trị & Payload",
          "description": "Nhóm lệnh 5. Truy xuất Giá trị & Payload thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-seqval-0",
              "groupId": "seq-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SeqVal",
              "title": "SeqVal (src/fastseq-access.sty)",
              "summary": "Trả thô giá trị thuộc tính $O(1)$ mở rộng hoàn toàn (không kích hoạt Lazy Cache).",
              "definition": "\\NewExpandableDocumentCommand \\SeqVal { m }\n  { \\__fastseq_split_dot_raw:n { #1 } }\n\n\\cs_new_protected:Npn \\__fastseq_val_strict_get:nn #1#2\n  {\n    \\prop_get:cnNTF { g__fastseq_obj_#1_prop } { #2 } \\l__fastseq_acc_raw_tl\n      { \\tl_use:N \\l__fastseq_acc_raw_tl }\n      {\n        \\fastseq_raise_msg:nnn { missing-field } { #1 } { #2 }\n        na",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_split_dot_raw:n",
                  "targetId": "seq-compute-int-fastseq-split-dot-raw-n-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastseq_val_strict_get:nn",
                  "targetId": "seq-compute-int-fastseq-val-strict-get-nn-1",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastseq_raise_msg:nnn",
                  "targetId": "seq-compute-int-fastseq-raise-msg-nnn-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqAP{ap1}[u1=1, d=3]\nGiá trị thô \\(u_1 = \\SeqVal{ap1.u1}\\), công sai \\(d = \\SeqVal{ap1.d}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqVal}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-cmd-seqvalstrict-1",
              "groupId": "seq-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SeqValStrict",
              "title": "SeqValStrict (src/fastseq-access.sty)",
              "summary": "Truy xuất thuộc tính (kích hoạt Lazy Cache) và phát lỗi l3msg nếu thiếu id hoặc trường.",
              "definition": "\\NewDocumentCommand \\SeqValStrict { m }\n  {\n    \\fastseq_split_dot_notation:nNN { #1 } \\l__fastseq_acc_obj_tl \\l__fastseq_acc_prop_tl\n    \\prop_get:NVNTF \\g__fastseq_registry_prop \\l__fastseq_acc_obj_tl \\l_tmpa_tl\n      {\n        \\fastseq_store_ensure_prop:VV \\l__fastseq_acc_obj_tl \\l__fastseq_acc_prop_tl\n        \\__fastseq_val_strict_get:VV \\l__fastseq_acc_obj_tl \\l__fastseq_acc_prop_tl\n      }\n      {\n        \\fastseq_raise_msg:nn { unknown-id } { \\l__fastseq_acc_obj_tl }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_split_dot_notation:nNN",
                  "targetId": "seq-compute-int-fastseq-split-dot-notation-nnn-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastseq_raise_msg:nn",
                  "targetId": "seq-compute-int-fastseq-raise-msg-nn-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqAP{ap1}[u1=1, d=3]\nTruy xuất chặt chẽ: \\(u_4 = \\SeqValStrict{ap1.term.4}\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqValStrict}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-cmd-seqprint-2",
              "groupId": "seq-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SeqPrint",
              "title": "SeqPrint (src/fastseq-access.sty)",
              "summary": "Kích hoạt Lazy Cache và in giá trị theo định dạng frac/dec/surd/money/percent.",
              "definition": "\\NewDocumentCommand \\SeqPrint { m O{} }\n  {\n    \\__fastseq_print_init:\n    \\tl_if_blank:nF { #2 } { \\keys_set:nn { fastseq / print } { #2 } }\n    \\tl_if_empty:NTF \\l__fastseq_print_id_tl\n      { \\tl_set:Nn \\l__fastseq_print_id_tl { #1 } }\n      { \\fastseq_raise_error:nnn { conflicting-id } { #1 } { \\l__fastseq_print_id_tl } }\n    \\fastseq_print_value:n { }\n  }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_print_init:",
                  "targetId": "seq-compute-int-fastseq-print-init-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastseq_raise_error:nnn",
                  "targetId": "seq-compute-int-fastseq-raise-error-nnn-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastseq_print_value:n",
                  "targetId": "seq-compute-int-fastseq-print-value-n-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqPrint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]\nĐịnh dạng tiền tệ: \\(\\SeqPrint{tk1.final_amount}[fmt=money]\\) đồng.",
              "previewLatex": "\\texttt{\\textbackslash SeqPrint}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-cmd-seqget-3",
              "groupId": "seq-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SeqGet",
              "title": "SeqGet (src/fastseq-access.sty)",
              "summary": "Kích hoạt Lazy Cache và gán giá trị thô cục bộ vào \\macro (chặn 15 macro bảo vệ).",
              "definition": "\\NewDocumentCommand \\SeqGet { m O{} }\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_get_id_tl\n    \\tl_clear:N \\l__fastseq_get_into_tl\n    \\tl_if_blank:nF { #2 } { \\keys_set:nn { fastseq / get } { #2 } }\n    \\tl_if_empty:NTF \\l__fastseq_get_id_tl\n      { \\tl_set:Nn \\l__fastseq_get_id_tl { #1 } }\n      { \\fastseq_raise_error:nnn { conflicting-id } { #1 } { \\l__fastseq_get_id_tl } }\n    \\__fastseq_get_exec:",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_error_clear:",
                  "targetId": "seq-compute-int-fastseq-error-clear-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastseq_raise_error:nnn",
                  "targetId": "seq-compute-int-fastseq-raise-error-nnn-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastseq_get_exec:",
                  "targetId": "seq-compute-int-fastseq-get-exec-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqAP{ap1}[u1=1, d=3]\n\\SeqGet{ap1.term.5}[into=\\ketqua]\nGiá trị lưu vào macro: \\(\\ketqua\\).",
              "previewLatex": "\\texttt{\\textbackslash SeqGet}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại src/fastseq-access.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
          "name": "6. Bảng biểu, Lời giải & Đề thi THPT",
          "description": "Nhóm lệnh 6. Bảng biểu, Lời giải & Đề thi THPT thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-seqbuildtruefalse-37",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqBuildTrueFalse",
              "title": "SeqBuildTrueFalse (drivers/fastseq-exam.sty)",
              "summary": "Sinh bộ 4 mệnh đề Đúng/Sai THPT 2025+ (NB/TH/VD/VDC) theo seed.",
              "definition": "\\NewDocumentCommand \\SeqBuildTrueFalse { m O{} }\n  { \\fastseq_build_true_false:nn { #1 } { #2 } }\n\n% =============================================================================\n% 2. \\SeqPrintTrueFalseItems\n% =============================================================================\n\n\\keys_define:nn { fastseq / print-tf }\n  {\n    mode .tl_set:N = \\l__fastseq_ex_mode_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqBuildTrueFalse."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_build_true_false:nn",
                  "targetId": "seq-compute-int-fastseq-build-true-false-nn-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqBuildTrueFalse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\SeqBuildTrueFalse{vayDeu}[seed=2026, into=tfFin]\n\\SeqPrintTrueFalseItems{tfFin}[mode=student, layout=1col]",
              "previewLatex": "\\texttt{\\textbackslash SeqBuildTrueFalse}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-cmd-seqprinttruefalseitems-38",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqPrintTrueFalseItems",
              "title": "SeqPrintTrueFalseItems (drivers/fastseq-exam.sty)",
              "summary": "In 4 mệnh đề theo chế độ student / key / solution, 1col / 2col.",
              "definition": "\\NewDocumentCommand \\SeqPrintTrueFalseItems { m O{} }\n  { \\fastseq_print_true_false_items:nn { #1 } { #2 } }\n\n% =============================================================================\n% 3. \\SeqFormatShortAnswer\n% =============================================================================\n\n\\keys_define:nn { fastseq / short-answer }\n  {\n    unit-scale .tl_set:N = \\l__fastseq_ex_scale_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqPrintTrueFalseItems."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_print_true_false_items:nn",
                  "targetId": "seq-compute-int-fastseq-print-true-false-items-nn-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqPrintTrueFalseItems{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\SeqBuildTrueFalse{vayDeu}[seed=2026, into=tfFin]\n\\SeqPrintTrueFalseItems{tfFin}[mode=key, layout=1col]",
              "previewLatex": "\\texttt{\\textbackslash SeqPrintTrueFalseItems}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-cmd-seqformatshortanswer-39",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqFormatShortAnswer",
              "title": "SeqFormatShortAnswer (drivers/fastseq-exam.sty)",
              "summary": "Làm tròn Half-Away-From-Zero, kiểm tra $\\le 4$ ký tự cho phần III THPT.",
              "definition": "\\NewDocumentCommand \\SeqFormatShortAnswer { m O{} }\n  { \\fastseq_format_short_answer:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFormatShortAnswer."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_format_short_answer:nn",
                  "targetId": "seq-compute-int-fastseq-format-short-answer-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFormatShortAnswer{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]\nĐáp án điền số (triệu đồng): \\textbf{\\SeqFormatShortAnswer{tk1.final_amount}[unit-scale=1e6, decimals=0]}",
              "previewLatex": "\\texttt{\\textbackslash SeqFormatShortAnswer}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-cmd-seqprinttermstable-40",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqPrintTermsTable",
              "title": "SeqPrintTermsTable (drivers/fastseq-table-driver.sty)",
              "summary": "In bảng số hạng ngang/dọc (tự tách $>10$ cột) hoặc tam giác sai phân.",
              "definition": "\\NewDocumentCommand \\SeqPrintTermsTable { m O{} }\n  { \\fastseq_print_terms_table:nn { #1 } { #2 } }\n\n% =============================================================================\n% 2. \\SeqExplainProgression\n% =============================================================================\n\n\\keys_define:nn { fastseq / explain-progression }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqPrintTermsTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_print_terms_table:nn",
                  "targetId": "seq-compute-int-fastseq-print-terms-table-nn-105",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqPrintTermsTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqAP{ap1}[u1=1, d=3]\n\\SeqPrintTermsTable{ap1}[from=1, to=6, show-sum=true]",
              "previewLatex": "\\texttt{\\textbackslash SeqPrintTermsTable}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqexplainprogression-41",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqExplainProgression",
              "title": "SeqExplainProgression (drivers/fastseq-table-driver.sty)",
              "summary": "Sinh lời giải tự luận tiếng Việt chuẩn SGK cho cấp số & chỉ số.",
              "definition": "\\NewDocumentCommand \\SeqExplainProgression { m O{} }\n  { \\fastseq_explain_progression:nn { #1 } { #2 } }\n\n% =============================================================================\n% 3. \\SeqExplainLimit\n% =============================================================================\n\n\\keys_define:nn { fastseq / explain-limit }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqExplainProgression."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_explain_progression:nn",
                  "targetId": "seq-compute-int-fastseq-explain-progression-nn-107",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqExplainProgression{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqAP{ap1}[u1=1, d=3]\n\\SeqExplainProgression{ap1}",
              "previewLatex": "\\texttt{\\textbackslash SeqExplainProgression}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqexplainlimit-42",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqExplainLimit",
              "title": "SeqExplainLimit (drivers/fastseq-table-driver.sty)",
              "summary": "Sinh lời giải giới hạn theo 6 dạng THPT kèm đơn điệu & mốc $N_0(\\varepsilon)$.",
              "definition": "\\NewDocumentCommand \\SeqExplainLimit { m O{} }\n  { \\fastseq_explain_limit:nn { #1 } { #2 } }\n\n% =============================================================================\n% 4. \\SeqPrintInduction\n% =============================================================================\n\n\\keys_define:nn { fastseq / print-induction }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqExplainLimit."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_explain_limit:nn",
                  "targetId": "seq-compute-int-fastseq-explain-limit-nn-109",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqExplainLimit{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]\n\\SeqLimit{dayA}[epsilon=0.4, into=limA]\n\\SeqExplainLimit{limA}[style=textbook]",
              "previewLatex": "\\texttt{\\textbackslash SeqExplainLimit}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqprintinduction-43",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqPrintInduction",
              "title": "SeqPrintInduction (drivers/fastseq-table-driver.sty)",
              "summary": "Xuất khung chứng minh quy nạp 3 bước Chuyên đề 10.1.",
              "definition": "\\NewDocumentCommand \\SeqPrintInduction { m O{} }\n  { \\fastseq_print_induction:nn { #1 } { #2 } }\n\n% =============================================================================\n% 5. \\FinPrintSchedule\n% =============================================================================\n\n\\keys_define:nn { fastseq / print-schedule }\n  {\n    rows .tl_set:N = \\l__fastseq_tbl_rows_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqPrintInduction."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_print_induction:nn",
                  "targetId": "seq-compute-int-fastseq-print-induction-nn-111",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqPrintInduction{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqInduction{ind1}[type=sum, var=k, lhs={k^2}, rhs={n*(n+1)*(2*n+1)/6}, base=1]\n\\SeqPrintInduction{ind1}",
              "previewLatex": "\\texttt{\\textbackslash SeqPrintInduction}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-cmd-finprintschedule-44",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\FinPrintSchedule",
              "title": "FinPrintSchedule (drivers/fastseq-table-driver.sty)",
              "summary": "In bảng lịch trả nợ 6 cột, hỗ trợ head-tail:h,t và longtable.",
              "definition": "\\NewDocumentCommand \\FinPrintSchedule { m O{} }\n  { \\fastseq_fin_print_schedule:nn { #1 } { #2 } }\n\n% =============================================================================\n% 6. \\FinExplainPlan\n% =============================================================================\n\n\\keys_define:nn { fastseq / explain-plan }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinPrintSchedule."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_print_schedule:nn",
                  "targetId": "seq-compute-int-fastseq-fin-print-schedule-nn-113",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinPrintSchedule{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\FinPrintSchedule{vayDeu}[rows={head-tail:3,2}, unit-scale=1e6]",
              "previewLatex": "\\texttt{\\textbackslash FinPrintSchedule}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-cmd-finexplainplan-45",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\FinExplainPlan",
              "title": "FinExplainPlan (drivers/fastseq-table-driver.sty)",
              "summary": "Sinh đoạn phân tích tài chính & so sánh phương án tiếng Việt.",
              "definition": "\\NewDocumentCommand \\FinExplainPlan { m O{} }\n  { \\fastseq_fin_explain_plan:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SeqFinPrintSchedule \\FinPrintSchedule\n\\NewCommandCopy \\SeqFinExplainPlan \\FinExplainPlan",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinExplainPlan."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_explain_plan:nn",
                  "targetId": "seq-compute-int-fastseq-fin-explain-plan-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinExplainPlan{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]\n\\FinExplainPlan{tk1}",
              "previewLatex": "\\texttt{\\textbackslash FinExplainPlan}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqfinprintschedule-46",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqFinPrintSchedule",
              "title": "SeqFinPrintSchedule (drivers/fastseq-table-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastseq-table-driver.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinPrintSchedule \\FinPrintSchedule\n\n% Tham chiếu định nghĩa gốc (drivers/fastseq-table-driver.sty):\n\\NewDocumentCommand \\FinPrintSchedule { m O{} }\n  { \\fastseq_fin_print_schedule:nn { #1 } { #2 } }\n\n% =============================================================================\n% 6. \\FinExplainPlan\n% =============================================================================\n\n\\keys_define:nn { fastseq / explain-plan }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinPrintSchedule."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_print_schedule:nn",
                  "targetId": "seq-compute-int-fastseq-fin-print-schedule-nn-113",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinPrintSchedule{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\SeqFinPrintSchedule{vayDeu}[rows={head-tail:3,2}, unit-scale=1e6]",
              "previewLatex": "\\texttt{\\textbackslash SeqFinPrintSchedule}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqfinexplainplan-47",
              "groupId": "seq-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SeqFinExplainPlan",
              "title": "SeqFinExplainPlan (drivers/fastseq-table-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastseq-table-driver.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinExplainPlan \\FinExplainPlan\n\n% Tham chiếu định nghĩa gốc (drivers/fastseq-table-driver.sty):\n\\NewDocumentCommand \\FinExplainPlan { m O{} }\n  { \\fastseq_fin_explain_plan:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SeqFinPrintSchedule \\FinPrintSchedule\n\\NewCommandCopy \\SeqFinExplainPlan \\FinExplainPlan",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinExplainPlan."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_explain_plan:nn",
                  "targetId": "seq-compute-int-fastseq-fin-explain-plan-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinExplainPlan{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinCompound{tk1}[principal=100000000, rate=6\\%, years=5, inflation=3\\%]\n\\SeqFinExplainPlan{tk1}",
              "previewLatex": "\\texttt{\\textbackslash SeqFinExplainPlan}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-table-driver.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-7-ve-tikz-day-so-xuat-toa-do",
          "name": "7. Vẽ TikZ — Dãy số & Xuất Tọa độ",
          "description": "Nhóm lệnh 7. Vẽ TikZ — Dãy số & Xuất Tọa độ thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-seqdrawplot-48",
              "groupId": "seq-compute-grp-7-ve-tikz-day-so-xuat-toa-do",
              "name": "\\SeqDrawPlot",
              "title": "SeqDrawPlot (drivers/fastseq-tikz-driver.sty)",
              "summary": "Vẽ đồ thị rời rạc $(n, u_n)$, đường $y=L$, băng $\\varepsilon$, hỗ trợ step=beamer.",
              "definition": "\\NewDocumentCommand \\SeqDrawPlot { m O{} }\n  { \\fastseq_tikz_plot:nn { #1 } { #2 } }\n\n% =============================================================================\n% 4. \\SeqDrawCobweb\n% =============================================================================\n\n\\int_new:N \\l__fastseq_tz_steps_int\n\\tl_new:N \\l__fastseq_tz_range_tl\n\\bool_new:N \\l__fastseq_tz_arrows_bool",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqDrawPlot."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_tikz_plot:nn",
                  "targetId": "seq-compute-int-fastseq-tikz-plot-nn-117",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqDrawPlot{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]\n\\SeqLimit{dayA}[epsilon=0.4, into=limA]\n\\SeqDrawPlot{dayA}[theme=modern-color, count=10, limit=limA, show-epsilon-band=true, width=6.5cm, height=3.8cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqDrawPlot}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqdrawcobweb-49",
              "groupId": "seq-compute-grp-7-ve-tikz-day-so-xuat-toa-do",
              "name": "\\SeqDrawCobweb",
              "title": "SeqDrawCobweb (drivers/fastseq-tikz-driver.sty)",
              "summary": "Vẽ biểu đồ mạng nhện $y=x$, $y=f(x)$ (80 điểm mẫu) & điểm bất động.",
              "definition": "\\NewDocumentCommand \\SeqDrawCobweb { m O{} }\n  { \\fastseq_tikz_cobweb:nn { #1 } { #2 } }\n\n% =============================================================================\n% 5. \\SeqDrawPartialSums\n% =============================================================================\n\n\\bool_new:N \\l__fastseq_tz_inf_line_bool\n\\bool_new:N \\l__fastseq_tz_show_vals_bool",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqDrawCobweb."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_tikz_cobweb:nn",
                  "targetId": "seq-compute-int-fastseq-tikz-cobweb-nn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqDrawCobweb{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqRecurrence{rec1}[init={2}, expr={(1/2)*u_n + 3}]\n\\SeqDrawCobweb{rec1}[steps=5, range={0, 7}, width=5.5cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqDrawCobweb}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqdrawpartialsums-50",
              "groupId": "seq-compute-grp-7-ve-tikz-day-so-xuat-toa-do",
              "name": "\\SeqDrawPartialSums",
              "title": "SeqDrawPartialSums (drivers/fastseq-tikz-driver.sty)",
              "summary": "Vẽ biểu đồ cột tổng riêng phần $S_n$ và đường tiệm cận $S_\\infty$.",
              "definition": "\\NewDocumentCommand \\SeqDrawPartialSums { m O{} }\n  { \\fastseq_tikz_partial_sums:nn { #1 } { #2 } }\n\n% =============================================================================\n% 6. \\SeqDrawGeometric\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_tz_geom_mode_tl\n\\bool_new:N \\l__fastseq_tz_labels_bool",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqDrawPartialSums."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_tikz_partial_sums:nn",
                  "targetId": "seq-compute-int-fastseq-tikz-partial-sums-nn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqDrawPartialSums{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqGP{gp1}[u1=4, q=1/2]\n\\SeqDrawPartialSums{gp1}[count=6, show-infinite-line=true, width=6cm, height=3.8cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqDrawPartialSums}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqdrawgeometric-51",
              "groupId": "seq-compute-grp-7-ve-tikz-day-so-xuat-toa-do",
              "name": "\\SeqDrawGeometric",
              "title": "SeqDrawGeometric (drivers/fastseq-tikz-driver.sty)",
              "summary": "Vẽ mô hình hình học CSN (bouncing-ball, nested-square, nested-triangle).",
              "definition": "\\NewDocumentCommand \\SeqDrawGeometric { m O{} }\n  { \\fastseq_tikz_geometric:nn { #1 } { #2 } }\n\n% =============================================================================\n% 7. \\FinDrawCashFlow\n% =============================================================================\n\n\\int_new:N \\l__fastseq_tz_maxper_int\n\\tl_new:N \\l__fastseq_tz_unitlbl_tl\n\\tl_new:N \\l__fastseq_tz_scale_tl",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqDrawGeometric."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_tikz_geometric:nn",
                  "targetId": "seq-compute-int-fastseq-tikz-geometric-nn-123",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqDrawGeometric{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqGP{gp1}[u1=4, q=1/2]\n\\SeqDrawGeometric{gp1}[mode=bouncing-ball, steps=4, width=6cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqDrawGeometric}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqexportcoords-55",
              "groupId": "seq-compute-grp-7-ve-tikz-day-so-xuat-toa-do",
              "name": "\\SeqExportCoords",
              "title": "SeqExportCoords (drivers/fastseq-tikz-driver.sty)",
              "summary": "Xuất tọa độ đã co giãn thành \\coordinate ( ) trong tikzpicture.",
              "definition": "\\NewDocumentCommand \\SeqExportCoords { m O{} }\n  { \\fastseq_tikz_export_coords:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SeqFinDrawCashFlow \\FinDrawCashFlow\n\\NewCommandCopy \\SeqFinDrawBreakdown \\FinDrawBreakdown\n\\NewCommandCopy \\SeqFinDrawCompare \\FinDrawCompare\n\n% --- Canonical Option A aliases (design-013 N1) ---",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqExportCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_tikz_export_coords:nn",
                  "targetId": "seq-compute-int-fastseq-tikz-export-coords-nn-131",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqExportCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]\n\\begin{tikzpicture}\n  \\SeqExportCoords{dayA}[prefix=pt, count=4, width=5cm, height=3cm]\n  \\fill (pt1) circle (1.5pt) node[above] {\\(u_1\\)};\n  \\fill (pt4) circle (1.5pt) node[above] {\\(u_4\\)};\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash SeqExportCoords}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-8-ve-tikz-toan-tai-chinh",
          "name": "8. Vẽ TikZ — Toán Tài chính",
          "description": "Nhóm lệnh 8. Vẽ TikZ — Toán Tài chính thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-findrawcashflow-52",
              "groupId": "seq-compute-grp-8-ve-tikz-toan-tai-chinh",
              "name": "\\FinDrawCashFlow",
              "title": "FinDrawCashFlow (drivers/fastseq-tikz-driver.sty)",
              "summary": "Vẽ trục thời gian dòng tiền kỳ $0 \\dots N$.",
              "definition": "\\NewDocumentCommand \\FinDrawCashFlow { m O{} }\n  { \\fastseq_fin_tikz_cashflow:nn { #1 } { #2 } }\n\n% =============================================================================\n% 8. \\FinDrawBreakdown\n% =============================================================================\n\n\\bool_new:N \\l__fastseq_tz_bal_line_bool\n\n\\keys_define:nn { fastseq / tikz-breakdown }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinDrawCashFlow."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_tikz_cashflow:nn",
                  "targetId": "seq-compute-int-fastseq-fin-tikz-cashflow-nn-125",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinDrawCashFlow{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\FinDrawCashFlow{vayDeu}[unit-scale=1e6, width=6.5cm]",
              "previewLatex": "\\texttt{\\textbackslash FinDrawCashFlow}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-findrawbreakdown-53",
              "groupId": "seq-compute-grp-8-ve-tikz-toan-tai-chinh",
              "name": "\\FinDrawBreakdown",
              "title": "FinDrawBreakdown (drivers/fastseq-tikz-driver.sty)",
              "summary": "Vẽ cột chồng Gốc + Lãi (hỗ trợ pattern đen trắng) kèm đường dư nợ.",
              "definition": "\\NewDocumentCommand \\FinDrawBreakdown { m O{} }\n  { \\fastseq_fin_tikz_breakdown:nn { #1 } { #2 } }\n\n% =============================================================================\n% 9. \\FinDrawCompare\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_tz_metric_tl\n\n\\keys_define:nn { fastseq / tikz-compare }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinDrawBreakdown."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_tikz_breakdown:nn",
                  "targetId": "seq-compute-int-fastseq-fin-tikz-breakdown-nn-127",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinDrawBreakdown{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\FinDrawBreakdown{vayDeu}[theme=exam-bw, unit-scale=1e6, show-balance-line=true, width=6.5cm]",
              "previewLatex": "\\texttt{\\textbackslash FinDrawBreakdown}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-findrawcompare-54",
              "groupId": "seq-compute-grp-8-ve-tikz-toan-tai-chinh",
              "name": "\\FinDrawCompare",
              "title": "FinDrawCompare (drivers/fastseq-tikz-driver.sty)",
              "summary": "Vẽ biểu đồ cột đối chiếu 2 phương án tài chính.",
              "definition": "\\NewDocumentCommand \\FinDrawCompare { m O{} }\n  { \\fastseq_fin_tikz_compare:nn { #1 } { #2 } }\n\n% =============================================================================\n% 10. \\SeqExportCoords\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_tz_prefix_tl\n\n\\keys_define:nn { fastseq / tikz-export }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\FinDrawCompare."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_tikz_compare:nn",
                  "targetId": "seq-compute-int-fastseq-fin-tikz-compare-nn-129",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\FinDrawCompare{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\FinLoan{vayGoc}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-principal]\n\\FinCompare{ssVay}[first=vayDeu, second=vayGoc, labels={Trả đều, Gốc đều}]\n\\FinDrawCompare{ssVay}[unit-scale=1e6, width=6.5cm]",
              "previewLatex": "\\texttt{\\textbackslash FinDrawCompare}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqfindrawcashflow-56",
              "groupId": "seq-compute-grp-8-ve-tikz-toan-tai-chinh",
              "name": "\\SeqFinDrawCashFlow",
              "title": "SeqFinDrawCashFlow (drivers/fastseq-tikz-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastseq-tikz-driver.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinDrawCashFlow \\FinDrawCashFlow\n\n% Tham chiếu định nghĩa gốc (drivers/fastseq-tikz-driver.sty):\n\\NewDocumentCommand \\FinDrawCashFlow { m O{} }\n  { \\fastseq_fin_tikz_cashflow:nn { #1 } { #2 } }\n\n% =============================================================================\n% 8. \\FinDrawBreakdown\n% =============================================================================\n\n\\bool_new:N \\l__fastseq_tz_bal_line_bool\n\n\\keys_define:nn { fastseq / tikz-breakdown }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinDrawCashFlow."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_tikz_cashflow:nn",
                  "targetId": "seq-compute-int-fastseq-fin-tikz-cashflow-nn-125",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinDrawCashFlow{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\SeqFinDrawCashFlow{vayDeu}[unit-scale=1e6, width=6.5cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqFinDrawCashFlow}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqfindrawbreakdown-57",
              "groupId": "seq-compute-grp-8-ve-tikz-toan-tai-chinh",
              "name": "\\SeqFinDrawBreakdown",
              "title": "SeqFinDrawBreakdown (drivers/fastseq-tikz-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastseq-tikz-driver.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinDrawBreakdown \\FinDrawBreakdown\n\n% Tham chiếu định nghĩa gốc (drivers/fastseq-tikz-driver.sty):\n\\NewDocumentCommand \\FinDrawBreakdown { m O{} }\n  { \\fastseq_fin_tikz_breakdown:nn { #1 } { #2 } }\n\n% =============================================================================\n% 9. \\FinDrawCompare\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_tz_metric_tl\n\n\\keys_define:nn { fastseq / tikz-compare }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinDrawBreakdown."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_tikz_breakdown:nn",
                  "targetId": "seq-compute-int-fastseq-fin-tikz-breakdown-nn-127",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinDrawBreakdown{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\SeqFinDrawBreakdown{vayDeu}[theme=exam-bw, unit-scale=1e6, show-balance-line=true, width=6.5cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqFinDrawBreakdown}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-cmd-seqfindrawcompare-58",
              "groupId": "seq-compute-grp-8-ve-tikz-toan-tai-chinh",
              "name": "\\SeqFinDrawCompare",
              "title": "SeqFinDrawCompare (drivers/fastseq-tikz-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastseq-tikz-driver.sty (fastseq.sty).",
              "definition": "\\NewCommandCopy \\SeqFinDrawCompare \\FinDrawCompare\n\n% Tham chiếu định nghĩa gốc (drivers/fastseq-tikz-driver.sty):\n\\NewDocumentCommand \\FinDrawCompare { m O{} }\n  { \\fastseq_fin_tikz_compare:nn { #1 } { #2 } }\n\n% =============================================================================\n% 10. \\SeqExportCoords\n% =============================================================================\n\n\\tl_new:N \\l__fastseq_tz_prefix_tl\n\n\\keys_define:nn { fastseq / tikz-export }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqFinDrawCompare."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastseq_fin_tikz_compare:nn",
                  "targetId": "seq-compute-int-fastseq-fin-tikz-compare-nn-129",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqFinDrawCompare{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\FinLoan{vayDeu}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-payment]\n\\FinLoan{vayGoc}[principal=120000000, rate=0.75\\%, rate-unit=monthly, months=6, method=equal-principal]\n\\FinCompare{ssVay}[first=vayDeu, second=vayGoc, labels={Trả đều, Gốc đều}]\n\\SeqFinDrawCompare{ssVay}[unit-scale=1e6, width=6.5cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqFinDrawCompare}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "seq-compute-grp-9-he-thong-theme",
          "name": "9. Hệ thống Theme",
          "description": "Nhóm lệnh 9. Hệ thống Theme thuộc gói fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-cmd-seqdefinetheme-59",
              "groupId": "seq-compute-grp-9-he-thong-theme",
              "name": "\\SeqDefineTheme",
              "title": "SeqDefineTheme (drivers/fastseq-tikz-themes.code.tex)",
              "summary": "Định nghĩa theme mới kế thừa (mặc định sgk-vietnam) và ghi đè .",
              "definition": "\\NewDocumentCommand \\SeqDefineTheme { m O{sgk-vietnam} m }\n  { \\prop_gput:Nnn \\g__fastseq_tz_styles_prop { #1 } { preset={#2}, #3 } }\n\n\\NewDocumentCommand \\SeqTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\tl_gset:Nn \\g__fastseq_std_global_theme_tl {#2}\n        \\__fastseq_tz_apply_preset:n {#2}\n      }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_tz_apply_preset:n",
                  "targetId": "seq-compute-int-fastseq-tz-apply-preset-n-132",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqDefineTheme{my-seq}[sgk-vietnam]{bg=white}\n\\SeqTheme{my-seq}\n\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]\n\\SeqLimit{dayA}[epsilon=0.4, into=limA]\n\\SeqDrawPlot{dayA}[count=8, limit=limA, width=6cm, height=3.5cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqDefineTheme}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-themes.code.tex"
            },
            {
              "id": "seq-compute-cmd-seqtheme-60",
              "groupId": "seq-compute-grp-9-he-thong-theme",
              "name": "\\SeqTheme",
              "title": "SeqTheme (drivers/fastseq-tikz-themes.code.tex)",
              "summary": "Áp dụng theme cục bộ (\\SeqTheme) hoặc toàn cục (\\SeqTheme*).",
              "definition": "\\NewDocumentCommand \\SeqTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\tl_gset:Nn \\g__fastseq_std_global_theme_tl {#2}\n        \\__fastseq_tz_apply_preset:n {#2}\n      }\n      { \\__fastseq_tz_set:n { theme=#2 } }\n  }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastseq_tz_apply_preset:n",
                  "targetId": "seq-compute-int-fastseq-tz-apply-preset-n-132",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastseq_tz_set:n",
                  "targetId": "seq-compute-int-fastseq-tz-set-n-134",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SeqTheme*{<id/arg>}",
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
              "exampleCode": "\\SeqTheme{sgk-vietnam}\n\\SeqFormula{dayA}[var=n, expr={(3*n - 2)/(n + 1)}]\n\\SeqLimit{dayA}[epsilon=0.4, into=limA]\n\\SeqDrawPlot{dayA}[count=8, limit=limA, width=6cm, height=3.5cm]",
              "previewLatex": "\\texttt{\\textbackslash SeqTheme}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-themes.code.tex"
            },
            {
              "id": "seq-compute-cmd-seqthemestyle-61",
              "groupId": "seq-compute-grp-9-he-thong-theme",
              "name": "\\SeqThemeStyle",
              "title": "SeqThemeStyle (drivers/fastseq-tikz-themes.code.tex)",
              "summary": "Truy xuất giá trị tham số style hiện hành (bg, fg, primary, line-width...).",
              "definition": "\\NewExpandableDocumentCommand \\SeqThemeStyle { m }\n  {\n    \\str_case:nnF { #1 }\n      {\n        { theme }       { \\l__fastseq_tz_theme_tl }\n        { bg }          { \\l__fastseq_tz_bg_tl }\n        { fg }          { \\l__fastseq_tz_fg_tl }\n        { primary }     { \\l__fastseq_tz_primary_tl }\n        { secondary }   { \\l__fastseq_tz_secondary_tl }\n        { accent }      { \\l__fastseq_tz_accent_tl }",
              "packages": [
                {
                  "name": "fastseq",
                  "purpose": "Gói chính cung cấp lệnh \\SeqThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SeqThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SeqTheme{sgk-vietnam}\nTheme hiện hành: \\texttt{\\SeqThemeStyle{theme}}, màu chính: \\texttt{\\SeqThemeStyle{primary}}",
              "previewLatex": "\\texttt{\\textbackslash SeqThemeStyle}\\;(\\text{gói }\\texttt{fastseq.sty})",
              "exampleCaption": "Khai báo tại drivers/fastseq-tikz-themes.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của SeqCompute.",
      "groups": [
        {
          "id": "seq-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong SeqCompute/src/ và SeqCompute/drivers/.",
          "commands": [
            {
              "id": "seq-compute-int-fastseq-split-dot-raw-n-0",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_split_dot_raw:n",
              "title": "Hàm lõi expl3: \\__fastseq_split_dot_raw:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastseq_split_dot_raw:n #1\n  {\n    \\__fastseq_split_dot_check:w #1 . __fsq_mark__ \\__fastseq_stop:\n  }\n\n\\cs_new:Npn \\__fastseq_split_dot_check:w #1 . #2 \\__fastseq_stop:\n  {\n    \\str_if_eq:nnTF { #2 } { __fsq_mark__ }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_split_dot_raw:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_split_dot_raw:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_split\\_dot\\_raw:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-int-fastseq-val-strict-get-nn-1",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_val_strict_get:nn",
              "title": "Hàm lõi expl3: \\__fastseq_val_strict_get:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_val_strict_get:nn #1#2\n  {\n    \\prop_get:cnNTF { g__fastseq_obj_#1_prop } { #2 } \\l__fastseq_acc_raw_tl\n      { \\tl_use:N \\l__fastseq_acc_raw_tl }\n      {\n        \\fastseq_raise_msg:nnn { missing-field } { #1 } { #2 }\n        na\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_val_strict_get:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_val_strict_get:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_val\\_strict\\_get:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-int-fastseq-split-dot-notation-nnn-2",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_split_dot_notation:nNN",
              "title": "Hàm lõi expl3: \\fastseq_split_dot_notation:nNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_split_dot_notation:nNN #1#2#3\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\str_if_in:VnTF \\l_tmpa_tl { . }\n      {\n        \\exp_after:wN \\__fastseq_split_dot_prot:w \\l_tmpa_tl \\q_stop #2 #3\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_split_dot_notation:nNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_split_dot_notation:nNN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_split\\_dot\\_notation:nNN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-int-fastseq-print-value-n-4",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_print_value:n",
              "title": "Hàm lõi expl3: \\fastseq_print_value:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_print_value:n #1\n  {\n    \\fastseq_split_dot_notation:VNN \\l__fastseq_print_id_tl \\l__fastseq_acc_obj_tl \\l__fastseq_acc_prop_tl\n    \\fastseq_error_clear:\n    \\bool_if:nTF\n      { \\tl_if_empty_p:N \\l__fastseq_acc_obj_tl || \\tl_if_empty_p:N \\l__fastseq_acc_prop_tl }\n      {\n        \\fastseq_raise_error:nn { missing-id } { SeqPrint }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_print_value:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_print_value:n",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_print\\_value:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-int-fastseq-print-init-5",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_print_init:",
              "title": "Hàm lõi expl3: \\__fastseq_print_init:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_print_init:\n  {\n    \\tl_clear:N \\l__fastseq_print_id_tl\n    \\tl_set:Nn \\l__fastseq_print_fmt_tl { auto }\n    \\int_set:Nn \\l__fastseq_print_dec_int { 2 }\n    \\bool_set_false:N \\l__fastseq_print_dec_set_bool\n    \\tl_set:Nn \\l__fastseq_print_mark_tl { comma }\n    \\tl_set:Nn \\l__fastseq_print_scale_tl { 1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_print_init:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_print_init:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_print\\_init:}",
              "exampleCaption": "Định nghĩa tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-int-fastseq-get-exec-7",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_get_exec:",
              "title": "Hàm lõi expl3: \\__fastseq_get_exec:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_get_exec:\n  {\n    \\bool_if:NF \\g_fastseq_error_bool\n      {\n        \\tl_if_empty:NTF \\l__fastseq_get_id_tl\n          { \\fastseq_raise_error:nn { missing-id } { SeqGet } }\n          {\n            \\tl_if_empty:NTF \\l__fastseq_get_into_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_get_exec:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_get_exec:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_get\\_exec:}",
              "exampleCaption": "Định nghĩa tại src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-int-fastseq-diff-run-nn-9",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_diff_run:nn",
              "title": "Hàm lõi expl3: \\fastseq_diff_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-diff.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_diff_run:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_diff_terms_tl\n    \\tl_clear:N \\l__fastseq_diff_of_tl\n    \\int_set:Nn \\l__fastseq_diff_count_int { 6 }\n    \\int_set:Nn \\l__fastseq_diff_maxorder_int { 3 }\n    \\int_set:Nn \\l__fastseq_diff_start_int { 1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_diff_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_diff_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_diff\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-diff.sty"
            },
            {
              "id": "seq-compute-int-fastseq-transform-lazy-nn-11",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_transform_lazy:nn",
              "title": "Hàm lõi expl3: \\fastseq_transform_lazy:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-diff.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_transform_lazy:nn #1#2\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\fastseq_store_get_raw:nn { #1 } { op } }\n    \\tl_set:Nx \\l__fastseq_tr_b_tl { \\fastseq_store_get_raw:nn { #1 } { first } }\n    \\tl_set:Nx \\l__fastseq_tr_c_tl { \\fastseq_store_get_raw:nn { #1 } { second } }\n    \\tl_set:Nx \\l__fastseq_tr_d_tl { \\fastseq_store_get_raw:nn { #1 } { shift_by } }\n    \\regex_extract_once:nnNTF { \\A term\\.([0-9]+) \\Z } { #2 } \\l_tmpa_seq\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_transform_lazy:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_transform_lazy:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_transform\\_lazy:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-diff.sty"
            },
            {
              "id": "seq-compute-int-fastseq-transform-run-nn-12",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_transform_run:nn",
              "title": "Hàm lõi expl3: \\fastseq_transform_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-diff.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_transform_run:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_tr_op_tl\n    \\int_set:Nn \\l__fastseq_tr_shift_int { 1 }\n    \\tl_clear:N \\l__fastseq_tr_first_tl\n    \\tl_clear:N \\l__fastseq_tr_second_tl\n    \\tl_clear:N \\l__fastseq_tr_expr_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_transform_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_transform_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_transform\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-diff.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-simple-nn-14",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_simple:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_simple:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-finance.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_simple:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\__fastseq_fin_init_defaults:n { yearly }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { fin-simple } \\l__fastseq_fin_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool\n      {\n        \\fastseq_store_begin:nn { \\l__fastseq_fin_id_tl } { fin-simple }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_simple:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_simple:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_simple:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-compound-nn-16",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_compound:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_compound:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-finance.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_compound:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\__fastseq_fin_init_defaults:n { yearly }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { fin-compound } \\l__fastseq_fin_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool\n      {\n        \\fastseq_store_begin:nn { \\l__fastseq_fin_id_tl } { fin-compound }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_compound:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_compound:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_compound:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-savings-nn-18",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_savings:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_savings:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-finance.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_savings:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\__fastseq_fin_init_defaults:n { monthly }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { fin-savings } \\l__fastseq_fin_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool\n      {\n        \\fastseq_store_begin:nn { \\l__fastseq_fin_id_tl } { fin-savings }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_savings:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_savings:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_savings:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-loan-nn-20",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_loan:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_loan:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-finance.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_loan:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\__fastseq_fin_init_defaults:n { monthly }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { fin-loan } \\l__fastseq_fin_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool\n      {\n        \\fastseq_store_begin:nn { \\l__fastseq_fin_id_tl } { fin-loan }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_loan:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_loan:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_loan:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-annuity-nn-22",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_annuity:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_annuity:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-finance.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_annuity:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\__fastseq_fin_init_defaults:n { monthly }\n    \\tl_set:Nn \\l__fastseq_fin_timing_tl { end }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { fin-annuity } \\l__fastseq_fin_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_annuity:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_annuity:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_annuity:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-compare-nn-24",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_compare:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_compare:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-finance.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_compare:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_fin_first_tl\n    \\tl_clear:N \\l__fastseq_fin_second_tl\n    \\tl_clear:N \\l__fastseq_fin_labels_tl\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { fin-compare } \\l__fastseq_fin_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_compare:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_compare:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_compare:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-int-fastseq-formula-lazy-nn-26",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_formula_lazy:nn",
              "title": "Hàm lõi expl3: \\fastseq_formula_lazy:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-general.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_formula_lazy:nn #1#2\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\fastseq_store_get_raw:nn { #1 } { ast } }\n    \\tl_set:Nx \\l_tmpb_tl { \\fastseq_store_get_raw:nn { #1 } { use_fp } }\n    \\tl_set:Nx \\l_tmpc_tl { \\fastseq_store_get_raw:nn { #1 } { start_index } }\n    \\regex_extract_once:nnNTF { \\A term\\.([0-9]+) \\Z } { #2 } \\l_tmpa_seq\n      {\n        \\str_if_eq:VnTF \\l_tmpb_tl { true }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_formula_lazy:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_formula_lazy:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_formula\\_lazy:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-general.sty"
            },
            {
              "id": "seq-compute-int-fastseq-formula-new-nn-27",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_formula_new:nn",
              "title": "Hàm lõi expl3: \\fastseq_formula_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-general.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_formula_new:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_gen_expr_tl\n    \\tl_set:Nn \\l__fastseq_gen_var_tl { n }\n    \\int_set:Nn \\l__fastseq_gen_start_int { 1 }\n    \\tl_set:Nn \\l__fastseq_gen_name_tl { u }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { formula } \\l__fastseq_gen_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_formula_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_formula_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_formula\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-general.sty"
            },
            {
              "id": "seq-compute-int-fastseq-induction-new-nn-29",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_induction_new:nn",
              "title": "Hàm lõi expl3: \\fastseq_induction_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-induction.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_induction_new:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_ind_type_tl { sum }\n    \\int_set:Nn \\l__fastseq_ind_base_int { 1 }\n    \\tl_set:Nn \\l__fastseq_ind_var_tl { k }\n    \\tl_clear:N \\l__fastseq_ind_lhs_tl\n    \\tl_clear:N \\l__fastseq_ind_rhs_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_induction_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_induction_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_induction\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-induction.sty"
            },
            {
              "id": "seq-compute-int-fastseq-error-clear-30",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_error_clear:",
              "title": "Hàm lõi expl3: \\fastseq_error_clear:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_error_clear:\n  {\n    \\bool_gset_false:N \\g_fastseq_error_bool\n  }\n\n\\cs_new_protected:Npn \\fastseq_raise_error:nn #1#2\n  {\n    \\bool_gset_true:N \\g_fastseq_error_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_error_clear:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_error_clear:",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_error\\_clear:}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-raise-error-nn-31",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_raise_error:nn",
              "title": "Hàm lõi expl3: \\fastseq_raise_error:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_raise_error:nn #1#2\n  {\n    \\bool_gset_true:N \\g_fastseq_error_bool\n    \\msg_error:nnn { fastseq } { #1 } { #2 }\n  }\n\\cs_generate_variant:Nn \\fastseq_raise_error:nn { nV, nx }\n\n\\cs_new_protected:Npn \\fastseq_raise_error:nnn #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_raise_error:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_raise_error:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_raise\\_error:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-raise-error-nnn-32",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_raise_error:nnn",
              "title": "Hàm lõi expl3: \\fastseq_raise_error:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_raise_error:nnn #1#2#3\n  {\n    \\bool_gset_true:N \\g_fastseq_error_bool\n    \\msg_error:nnnn { fastseq } { #1 } { #2 } { #3 }\n  }\n\n\\msg_new:nnn { fastseq } { conflicting-id }\n  { Conflicting~object~ID~between~braced~argument~'#1'~and~'id=#2'. }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_raise_error:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_raise_error:nnn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_raise\\_error:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-prng-seed-n-33",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_prng_seed:n",
              "title": "Hàm lõi expl3: \\fastseq_prng_seed:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_prng_seed:n #1\n  {\n    \\int_set:Nn \\l__fastseq_k_tmpa_int { \\int_abs:n { #1 } }\n    \\int_compare:nNnTF { \\l__fastseq_k_tmpa_int } = { 0 }\n      { \\int_gset:Nn \\g__fastseq_prng_state_int { 1 } }\n      {\n        \\int_gset:Nn \\g__fastseq_prng_state_int\n          { \\fp_to_int:n { \\l__fastseq_k_tmpa_int - trunc(\\l__fastseq_k_tmpa_int / 2147483647) * 2147483647 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_prng_seed:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_prng_seed:n",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_prng\\_seed:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-prng-next-n-34",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_prng_next:N",
              "title": "Hàm lõi expl3: \\fastseq_prng_next:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_prng_next:N #1\n  {\n    \\int_gset:Nn \\g__fastseq_prng_state_int\n      {\n        \\fp_to_int:n\n          {\n            48271 * \\g__fastseq_prng_state_int\n            - trunc((48271 * \\g__fastseq_prng_state_int) / 2147483647) * 2147483647",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_prng_next:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_prng_next:N",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_prng\\_next:N}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-prng-range-nnn-35",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_prng_range:nnN",
              "title": "Hàm lõi expl3: \\fastseq_prng_range:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_prng_range:nnN #1#2#3\n  {\n    \\fastseq_prng_next:N \\l__fastseq_k_tmpa_int\n    \\int_set:Nn #3\n      { #1 + \\int_mod:nn { \\l__fastseq_k_tmpa_int } { #2 - #1 + 1 } }\n  }\n\n% =============================================================================",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_prng_range:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_prng_range:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_prng\\_range:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-from-str-nn-36",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_from_str:nN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_from_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_from_str:nN #1#2\n  {\n    \\tl_set:Nx \\l__fastseq_bi_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\tl_set:Nn \\l__fastseq_bi_sa_tl { + }\n    \\str_if_eq:enTF { \\str_head:N \\l__fastseq_bi_tmpa_tl } { - }\n      {\n        \\tl_set:Nn \\l__fastseq_bi_sa_tl { - }\n        \\tl_set:Nx \\l__fastseq_bi_tmpa_tl { \\tl_tail:N \\l__fastseq_bi_tmpa_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_from_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_from_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_from\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-to-str-nn-37",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_to_str:nN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_to_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_to_str:nN #1#2\n  {\n    \\exp_after:wN \\__fastseq_bi_to_str_aux:nnN #1 #2\n  }\n\\cs_new_protected:Npn \\__fastseq_bi_to_str_aux:nnN #1#2#3\n  {\n    \\clist_set:Nn \\l__fastseq_k_tmpa_clist { #2 }\n    \\clist_pop:NN \\l__fastseq_k_tmpa_clist \\l__fastseq_k_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_to_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_to_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_to\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-is-zero-n-38",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_is_zero:n",
              "title": "Hàm lõi expl3: \\fastseq_bigint_is_zero:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\fastseq_bigint_is_zero:n #1 { p, T, F, TF }\n  {\n    \\str_if_eq:enTF { #1 } { {+}{0} }\n      { \\prg_return_true: }\n      { \\prg_return_false: }\n  }\n\n\\cs_new:Npn \\__fastseq_bi_is_neg_aux:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_is_zero:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_is_zero:n",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_is\\_zero:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-is-neg-n-39",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_is_neg:n",
              "title": "Hàm lõi expl3: \\fastseq_bigint_is_neg:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\fastseq_bigint_is_neg:n #1 { p, T, F, TF }\n  {\n    \\exp_after:wN \\__fastseq_bi_is_neg_aux:nn #1\n  }\n\n\\cs_new_protected:Npn \\fastseq_bigint_neg:nN #1#2\n  {\n    \\fastseq_bigint_is_zero:nTF { #1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_is_neg:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_is_neg:n",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_is\\_neg:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-neg-nn-40",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_neg:nN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_neg:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_neg:nN #1#2\n  {\n    \\fastseq_bigint_is_zero:nTF { #1 }\n      { \\tl_set:Nn #2 { {+}{0} } }\n      { \\exp_after:wN \\__fastseq_bi_neg_aux:nnN #1 #2 }\n  }\n\\cs_new_protected:Npn \\__fastseq_bi_neg_aux:nnN #1#2#3\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_neg:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_neg:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_neg:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-abs-nn-41",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_abs:nN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_abs:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_abs:nN #1#2\n  {\n    \\exp_after:wN \\__fastseq_bi_abs_aux:nnN #1 #2\n  }\n\\cs_new_protected:Npn \\__fastseq_bi_abs_aux:nnN #1#2#3\n  {\n    \\tl_set:Nn #3 { {+}{#2} }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_abs:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_abs:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_abs:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-cmp-nnn-42",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_cmp:nnN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_cmp:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_cmp:nnN #1#2#3\n  {\n    \\__fastseq_bi_unpack:nNN { #1 } \\l__fastseq_bi_sa_tl \\l__fastseq_bi_a_seq\n    \\__fastseq_bi_unpack:nNN { #2 } \\l__fastseq_bi_sb_tl \\l__fastseq_bi_b_seq\n    \\str_if_eq:VVTF \\l__fastseq_bi_sa_tl \\l__fastseq_bi_sb_tl\n      {\n        \\__fastseq_bi_cmp_abs_seq:NNN \\l__fastseq_bi_a_seq \\l__fastseq_bi_b_seq #3\n        \\str_if_eq:VnT \\l__fastseq_bi_sa_tl { - }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_cmp:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_cmp:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_cmp:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-add-nnn-43",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_add:nnN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_add:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_add:nnN #1#2#3\n  {\n    \\__fastseq_bi_unpack:nNN { #1 } \\l__fastseq_bi_sa_tl \\l__fastseq_bi_a_seq\n    \\__fastseq_bi_unpack:nNN { #2 } \\l__fastseq_bi_sb_tl \\l__fastseq_bi_b_seq\n    \\str_if_eq:VVTF \\l__fastseq_bi_sa_tl \\l__fastseq_bi_sb_tl\n      {\n        \\__fastseq_bi_add_abs_seq:NNN \\l__fastseq_bi_a_seq \\l__fastseq_bi_b_seq \\l__fastseq_bi_res_seq\n        \\__fastseq_bi_pack:nNN { \\l__fastseq_bi_sa_tl } \\l__fastseq_bi_res_seq #3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_add:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_add:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_add:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-sub-nnn-44",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_sub:nnN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_sub:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_sub:nnN #1#2#3\n  {\n    \\fastseq_bigint_neg:nN { #2 } \\l__fastseq_bi_tmpb_tl\n    \\fastseq_bigint_add:nVN { #1 } \\l__fastseq_bi_tmpb_tl #3\n  }\n\\cs_generate_variant:Nn \\fastseq_bigint_sub:nnN { VnN, nVN, VVN }\n\n% Schoolbook multiplication with inner-loop carry propagation",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_sub:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_sub:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_sub:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-mul-nnn-45",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_mul:nnN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_mul:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_mul:nnN #1#2#3\n  {\n    \\bool_if:nTF\n      { \\fastseq_bigint_is_zero_p:n { #1 } || \\fastseq_bigint_is_zero_p:n { #2 } }\n      { \\tl_set:Nn #3 { {+}{0} } }\n      {\n        \\__fastseq_bi_unpack:nNN { #1 } \\l__fastseq_bi_sa_tl \\l__fastseq_bi_a_seq\n        \\__fastseq_bi_unpack:nNN { #2 } \\l__fastseq_bi_sb_tl \\l__fastseq_bi_b_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_mul:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_mul:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_mul:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-divmod-nnnn-46",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_divmod:nnNN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_divmod:nnNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_divmod:nnNN #1#2#3#4\n  {\n    \\fastseq_bigint_is_zero:nTF { #2 }\n      {\n        \\fastseq_raise_error:nn { division-by-zero } { bigint_divmod }\n        \\tl_set:Nn #3 { {+}{0} }\n        \\tl_set:Nn #4 { {+}{0} }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_divmod:nnNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_divmod:nnNN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_divmod:nnNN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-gcd-nnn-47",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_gcd:nnN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_gcd:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_gcd:nnN #1#2#3\n  {\n    \\fastseq_bigint_abs:nN { #1 } \\l__fastseq_gcd_a_tl\n    \\fastseq_bigint_abs:nN { #2 } \\l__fastseq_gcd_b_tl\n    \\bool_until_do:nn { \\fastseq_bigint_is_zero_p:n { \\l__fastseq_gcd_b_tl } }\n      {\n        \\fastseq_bigint_divmod:VVNN \\l__fastseq_gcd_a_tl \\l__fastseq_gcd_b_tl \\l__fastseq_gcd_q_tl \\l__fastseq_gcd_r_tl\n        \\tl_set_eq:NN \\l__fastseq_gcd_a_tl \\l__fastseq_gcd_b_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_gcd:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_gcd:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_gcd:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-pow-nnn-48",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_pow:nnN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_pow:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_pow:nnN #1#2#3\n  {\n    \\int_set:Nn \\l__fastseq_pow_exp_int { #2 }\n    \\int_compare:nNnTF { \\l__fastseq_pow_exp_int } < { 0 }\n      {\n        \\fastseq_raise_error:nn { invalid-number-format } { negative~bigint~exponent~#2 }\n        \\tl_set:Nn #3 { {+}{0} }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_pow:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_pow:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_pow:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-factorial-nn-49",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_factorial:nN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_factorial:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_factorial:nN #1#2\n  {\n    \\int_compare:nNnTF { #1 } < { 0 }\n      {\n        \\fastseq_raise_error:nn { invalid-number-format } { negative~factorial~#1 }\n        \\tl_set:Nn #2 { {+}{0} }\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_factorial:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_factorial:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_factorial:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-isqrt-nnn-50",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_isqrt:nNN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_isqrt:nNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_isqrt:nNN #1#2#3\n  {\n    \\fastseq_bigint_is_neg:nTF { #1 }\n      {\n        \\fastseq_raise_error:nn { invalid-number-format } { sqrt~of~negative~bigint }\n        \\tl_set:Nn #2 { {+}{0} }\n        \\bool_set_false:N #3\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_isqrt:nNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_isqrt:nNN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_isqrt:nNN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-bigint-to-fp-nn-51",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_bigint_to_fp:nN",
              "title": "Hàm lõi expl3: \\fastseq_bigint_to_fp:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_bigint_to_fp:nN #1#2\n  {\n    \\fastseq_bigint_to_str:nN { #1 } \\l__fastseq_bi_tmpa_tl\n    \\fp_set:Nn #2 { \\l__fastseq_bi_tmpa_tl }\n  }\n\\cs_generate_variant:Nn \\fastseq_bigint_to_fp:nN { VN }\n\n% =============================================================================",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_bigint_to_fp:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_bigint_to_fp:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_bigint\\_to\\_fp:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-from-bigint-nnn-52",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_from_bigint:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_from_bigint:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_from_bigint:nnN #1#2#3\n  {\n    \\fastseq_bigint_is_zero:nTF { #2 }\n      {\n        \\fastseq_raise_error:nn { division-by-zero } { rat_from_bigint }\n        \\tl_set_eq:NN #3 \\c_fastseq_rat_zero_tl\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_from_bigint:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_from_bigint:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_from\\_bigint:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-from-str-nn-53",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_from_str:nN",
              "title": "Hàm lõi expl3: \\fastseq_rat_from_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_from_str:nN #1#2\n  {\n    \\tl_set:Nx \\l__fastseq_rparse_tl { \\tl_trim_spaces:n { #1 } }\n    \\tl_if_empty:NTF \\l__fastseq_rparse_tl\n      {\n        \\fastseq_raise_error:nn { invalid-number-format } { #1 }\n        \\tl_set_eq:NN #2 \\c_fastseq_rat_zero_tl\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_from_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_from_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_from\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-to-str-nn-54",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_to_str:nN",
              "title": "Hàm lõi expl3: \\fastseq_rat_to_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_to_str:nN #1#2\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl\n    \\fastseq_bigint_to_str:VN \\l__fastseq_rat_p_tl \\l__fastseq_bi_tmpa_tl\n    \\str_if_eq:VnTF \\l__fastseq_rat_q_tl { {+}{1} }\n      { \\tl_set_eq:NN #2 \\l__fastseq_bi_tmpa_tl }\n      {\n        \\fastseq_bigint_to_str:VN \\l__fastseq_rat_q_tl \\l__fastseq_bi_tmpb_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_to_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_to_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_to\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-to-tex-nn-55",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_to_tex:nN",
              "title": "Hàm lõi expl3: \\fastseq_rat_to_tex:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_to_tex:nN #1#2\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl\n    \\str_if_eq:VnTF \\l__fastseq_rat_q_tl { {+}{1} }\n      {\n        \\fastseq_bigint_to_str:VN \\l__fastseq_rat_p_tl #2\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_to_tex:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_to_tex:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_to\\_tex:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-to-fp-nn-56",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_to_fp:nN",
              "title": "Hàm lõi expl3: \\fastseq_rat_to_fp:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_to_fp:nN #1#2\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl\n    \\fastseq_bigint_to_fp:VN \\l__fastseq_rat_p_tl \\l__fastseq_rat_fp_p_fp\n    \\fastseq_bigint_to_fp:VN \\l__fastseq_rat_q_tl \\l__fastseq_rat_fp_q_fp\n    \\fp_set:Nn #2 { \\l__fastseq_rat_fp_p_fp / \\l__fastseq_rat_fp_q_fp }\n  }\n\\cs_generate_variant:Nn \\fastseq_rat_to_fp:nN { VN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_to_fp:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_to_fp:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_to\\_fp:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-is-zero-n-57",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_is_zero:n",
              "title": "Hàm lõi expl3: \\fastseq_rat_is_zero:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\fastseq_rat_is_zero:n #1 { p, T, F, TF }\n  {\n    \\exp_after:wN \\__fastseq_rat_is_zero_aux:nn #1\n  }\n\\cs_new:Npn \\__fastseq_rat_is_zero_aux:nn #1#2\n  {\n    \\fastseq_bigint_is_zero:nTF { #1 }\n      { \\prg_return_true: }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_is_zero:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_is_zero:n",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_is\\_zero:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-is-int-n-58",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_is_int:n",
              "title": "Hàm lõi expl3: \\fastseq_rat_is_int:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\fastseq_rat_is_int:n #1 { p, T, F, TF }\n  {\n    \\exp_after:wN \\__fastseq_rat_is_int_aux:nn #1\n  }\n\\cs_new:Npn \\__fastseq_rat_is_int_aux:nn #1#2\n  {\n    \\str_if_eq:nnTF { #2 } { {+}{1} }\n      { \\prg_return_true: }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_is_int:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_is_int:n",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_is\\_int:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-neg-nn-59",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_neg:nN",
              "title": "Hàm lõi expl3: \\fastseq_rat_neg:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_neg:nN #1#2\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl\n    \\fastseq_bigint_neg:nN { \\l__fastseq_rat_p_tl } \\l__fastseq_rat_p_tl\n    \\tl_set:Nx #2 { {\\exp_not:V \\l__fastseq_rat_p_tl}{\\exp_not:V \\l__fastseq_rat_q_tl} }\n  }\n\\cs_generate_variant:Nn \\fastseq_rat_neg:nN { VN }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_neg:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_neg:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_neg:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-abs-nn-60",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_abs:nN",
              "title": "Hàm lõi expl3: \\fastseq_rat_abs:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_abs:nN #1#2\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl\n    \\fastseq_bigint_abs:nN { \\l__fastseq_rat_p_tl } \\l__fastseq_rat_p_tl\n    \\tl_set:Nx #2 { {\\exp_not:V \\l__fastseq_rat_p_tl}{\\exp_not:V \\l__fastseq_rat_q_tl} }\n  }\n\\cs_generate_variant:Nn \\fastseq_rat_abs:nN { VN }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_abs:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_abs:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_abs:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-add-nnn-61",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_add:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_add:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_add:nnN #1#2#3\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_pa_tl \\l__fastseq_rat_qa_tl\n    \\__fastseq_rat_unpack:nNN { #2 } \\l__fastseq_rat_pb_tl \\l__fastseq_rat_qb_tl\n    \\fastseq_bigint_gcd:VVN \\l__fastseq_rat_qa_tl \\l__fastseq_rat_qb_tl \\l__fastseq_rat_g_tl\n    \\fastseq_bigint_divmod:VVNN \\l__fastseq_rat_qa_tl \\l__fastseq_rat_g_tl \\l__fastseq_rat_ga_tl \\l__fastseq_rat_rem_tl\n    \\fastseq_bigint_divmod:VVNN \\l__fastseq_rat_qb_tl \\l__fastseq_rat_g_tl \\l__fastseq_rat_gb_tl \\l__fastseq_rat_rem_tl\n    \\fastseq_bigint_mul:VVN \\l__fastseq_rat_pa_tl \\l__fastseq_rat_gb_tl \\l__fastseq_rat_tmp_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_add:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_add:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_add:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-sub-nnn-62",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_sub:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_sub:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_sub:nnN #1#2#3\n  {\n    \\fastseq_rat_neg:nN { #2 } \\l__fastseq_rat_tmp_tl\n    \\fastseq_rat_add:nVN { #1 } \\l__fastseq_rat_tmp_tl #3\n  }\n\\cs_generate_variant:Nn \\fastseq_rat_sub:nnN { VnN, nVN, VVN }\n\n\\cs_new_protected:Npn \\fastseq_rat_mul:nnN #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_sub:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_sub:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_sub:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-mul-nnn-63",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_mul:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_mul:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_mul:nnN #1#2#3\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_pa_tl \\l__fastseq_rat_qa_tl\n    \\__fastseq_rat_unpack:nNN { #2 } \\l__fastseq_rat_pb_tl \\l__fastseq_rat_qb_tl\n    \\fastseq_bigint_gcd:VVN \\l__fastseq_rat_pa_tl \\l__fastseq_rat_qb_tl \\l__fastseq_rat_ga_tl\n    \\fastseq_bigint_gcd:VVN \\l__fastseq_rat_pb_tl \\l__fastseq_rat_qa_tl \\l__fastseq_rat_gb_tl\n    \\fastseq_bigint_divmod:VVNN \\l__fastseq_rat_pa_tl \\l__fastseq_rat_ga_tl \\l__fastseq_rat_pa_tl \\l__fastseq_rat_rem_tl\n    \\fastseq_bigint_divmod:VVNN \\l__fastseq_rat_qb_tl \\l__fastseq_rat_ga_tl \\l__fastseq_rat_qb_tl \\l__fastseq_rat_rem_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_mul:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_mul:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_mul:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-div-nnn-64",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_div:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_div:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_div:nnN #1#2#3\n  {\n    \\fastseq_rat_is_zero:nTF { #2 }\n      {\n        \\fastseq_raise_error:nn { division-by-zero } { rat_div }\n        \\tl_set_eq:NN #3 \\c_fastseq_rat_zero_tl\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_div:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_div:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_div:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-cmp-nnn-65",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_cmp:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_cmp:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_cmp:nnN #1#2#3\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_pa_tl \\l__fastseq_rat_qa_tl\n    \\__fastseq_rat_unpack:nNN { #2 } \\l__fastseq_rat_pb_tl \\l__fastseq_rat_qb_tl\n    \\fastseq_bigint_mul:VVN \\l__fastseq_rat_pa_tl \\l__fastseq_rat_qb_tl \\l__fastseq_rat_p_tl\n    \\fastseq_bigint_mul:VVN \\l__fastseq_rat_pb_tl \\l__fastseq_rat_qa_tl \\l__fastseq_rat_q_tl\n    \\fastseq_bigint_cmp:VVN \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl #3\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_cmp:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_cmp:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_cmp:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-pow-nnn-66",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_pow:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_pow:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_pow:nnN #1#2#3\n  {\n    \\int_set:Nn \\l__fastseq_rpow_exp_int { #2 }\n    \\int_compare:nNnTF { \\l__fastseq_rpow_exp_int } = { 0 }\n      { \\tl_set_eq:NN #3 \\c_fastseq_rat_one_tl }\n      {\n        \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl\n        \\int_compare:nNnT { \\l__fastseq_rpow_exp_int } < { 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_pow:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_pow:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_pow:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-rat-round-nnn-67",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_rat_round:nnN",
              "title": "Hàm lõi expl3: \\fastseq_rat_round:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_rat_round:nnN #1#2#3\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_rat_p_tl \\l__fastseq_rat_q_tl\n    \\fastseq_bigint_is_neg:nTF { \\l__fastseq_rat_p_tl }\n      {\n        \\bool_set_true:N \\l__fastseq_rnd_neg_bool\n        \\fastseq_bigint_abs:nN { \\l__fastseq_rat_p_tl } \\l__fastseq_rat_p_tl\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_rat_round:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_rat_round:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_rat\\_round:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-int-squarefree-nnn-68",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_int_squarefree:nNN",
              "title": "Hàm lõi expl3: \\fastseq_int_squarefree:nNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_int_squarefree:nNN #1#2#3\n  {\n    \\fastseq_bigint_abs:nN { #1 } \\l__fastseq_sf_n_tl\n    \\fastseq_bigint_is_zero:nTF { \\l__fastseq_sf_n_tl }\n      {\n        \\tl_set:Nn #2 { {+}{0} }\n        \\tl_set:Nn #3 { {+}{1} }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_int_squarefree:nNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_int_squarefree:nNN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_int\\_squarefree:nNN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-surd-simplify-nnn-69",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_surd_simplify:nnN",
              "title": "Hàm lõi expl3: \\fastseq_surd_simplify:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_surd_simplify:nnN #1#2#3\n  {\n    \\fastseq_rat_is_zero:nTF { #1 }\n      { \\tl_set:Nn #3 { {{+}{0}}{{+}{1}}{ {+}{1} } } }\n      {\n        \\fastseq_int_squarefree:nNN { #2 } \\l__fastseq_surd_sq_tl \\l__fastseq_surd_sf_tl\n        \\fastseq_rat_from_bigint:VnN \\l__fastseq_surd_sq_tl { {+}{1} } \\l__fastseq_rat_tmp_tl\n        \\fastseq_rat_mul:nVN { #1 } \\l__fastseq_rat_tmp_tl \\l__fastseq_surd_c_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_surd_simplify:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_surd_simplify:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_surd\\_simplify:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-surd-to-tex-nn-70",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_surd_to_tex:nN",
              "title": "Hàm lõi expl3: \\fastseq_surd_to_tex:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_surd_to_tex:nN #1#2\n  {\n    \\__fastseq_rat_unpack:nNN { #1 } \\l__fastseq_surd_c_tl \\l__fastseq_surd_d_tl\n    \\str_if_eq:VnTF \\l__fastseq_surd_d_tl { {+}{1} }\n      {\n        \\fastseq_rat_to_tex:VN \\l__fastseq_surd_c_tl #2\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_surd_to_tex:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_surd_to_tex:nN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_surd\\_to\\_tex:nN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-quadrad-new-nnnn-71",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_quadrad_new:nnnN",
              "title": "Hàm lõi expl3: \\fastseq_quadrad_new:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_quadrad_new:nnnN #1#2#3#4\n  {\n    \\tl_set:Nn \\l__fastseq_qr_a_tl { #1 }\n    \\tl_set:Nn \\l__fastseq_qr_b_tl { #2 }\n    \\fastseq_int_squarefree:nNN { #3 } \\l__fastseq_surd_sq_tl \\l__fastseq_qr_d_tl\n    \\fastseq_rat_from_bigint:VnN \\l__fastseq_surd_sq_tl { {+}{1} } \\l__fastseq_rat_tmp_tl\n    \\fastseq_rat_mul:VVN \\l__fastseq_qr_b_tl \\l__fastseq_rat_tmp_tl \\l__fastseq_qr_b_tl\n    \\str_if_eq:VnT \\l__fastseq_qr_d_tl { {+}{1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_quadrad_new:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_quadrad_new:nnnN",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_quadrad\\_new:nnnN}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-raise-msg-nn-72",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_raise_msg:nn",
              "title": "Hàm lõi expl3: \\fastseq_raise_msg:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_raise_msg:nn #1#2\n  {\n    \\str_case:VnF \\g__fastseq_on_error_tl\n      {\n        { silent }  { }\n        { warning } { \\msg_warning:nnn { fastseq } { #1 } { #2 } }\n      }\n      { \\fastseq_raise_error:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_raise_msg:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_raise_msg:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_raise\\_msg:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-raise-msg-nnn-73",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_raise_msg:nnn",
              "title": "Hàm lõi expl3: \\fastseq_raise_msg:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_raise_msg:nnn #1#2#3\n  {\n    \\str_case:VnF \\g__fastseq_on_error_tl\n      {\n        { silent }  { }\n        { warning } { \\msg_warning:nnnn { fastseq } { #1 } { #2 } { #3 } }\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_raise_msg:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_raise_msg:nnn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_raise\\_msg:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-ver-code-w-75",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_ver_code:w",
              "title": "Hàm lõi expl3: \\__fastseq_ver_code:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastseq_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fastseq_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_ver_code:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_ver_code:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_ver\\_code:w}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-require-version-n-76",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_require_version:n",
              "title": "Hàm lõi expl3: \\__fastseq_require_version:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 1 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0.0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_require_version:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_require_version:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_require\\_version:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-setup-restore-nnn-77",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_setup_restore:nnn",
              "title": "Hàm lõi expl3: \\__fastseq_setup_restore:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fastseq_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fastseq_locale_tl { #2 }\n    \\tl_gset:Nn \\g__fastseq_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__fastseq_setup_restore_pack:n #1\n  { \\__fastseq_setup_restore:nnn #1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_setup_restore:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_setup_restore:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_setup\\_restore:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-setup-restore-pack-n-78",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_setup_restore_pack:n",
              "title": "Hàm lõi expl3: \\__fastseq_setup_restore_pack:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_setup_restore_pack:n #1\n  { \\__fastseq_setup_restore:nnn #1 }\n\\cs_generate_variant:Nn \\__fastseq_setup_restore_pack:n { V }\n\n\\NewDocumentCommand \\SeqSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__fastseq_setup_stack_seq\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_setup_restore_pack:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_setup_restore_pack:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_setup\\_restore\\_pack:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-int-fastseq-limit-analyze-nn-80",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_limit_analyze:nn",
              "title": "Hàm lõi expl3: \\fastseq_limit_analyze:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-limit.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_limit_analyze:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_lim_expr_tl\n    \\tl_set:Nn \\l__fastseq_lim_var_tl { n }\n    \\tl_clear:N \\l__fastseq_lim_eps_tl\n    \\tl_set:Nn \\l__fastseq_lim_method_tl { auto }\n    \\tl_clear:N \\l__fastseq_lim_into_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_limit_analyze:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_limit_analyze:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_limit\\_analyze:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-limit.sty"
            },
            {
              "id": "seq-compute-int-fastseq-register-id-key-n-81",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_register_id_key:n",
              "title": "Hàm lõi expl3: \\fastseq_register_id_key:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-parser.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_register_id_key:n #1\n  {\n    \\keys_define:nn { fastseq / #1 }\n      {\n        id .tl_set:N = \\l__fastseq_kv_id_tl,\n        unknown .code:n =\n          {\n            \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { #1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_register_id_key:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_register_id_key:n",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_register\\_id\\_key:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-parser.sty"
            },
            {
              "id": "seq-compute-int-fastseq-ap-new-nn-84",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_ap_new:nn",
              "title": "Hàm lõi expl3: \\fastseq_ap_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-prog.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_ap_new:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_prog_ua_tl\n    \\tl_clear:N \\l__fastseq_prog_d_tl\n    \\tl_clear:N \\l__fastseq_prog_given_tl\n    \\tl_clear:N \\l__fastseq_prog_insert_tl\n    \\tl_clear:N \\l__fastseq_prog_between_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_ap_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_ap_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_ap\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-int-fastseq-gp-new-nn-86",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_gp_new:nn",
              "title": "Hàm lõi expl3: \\fastseq_gp_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-prog.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_gp_new:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_prog_ua_tl\n    \\tl_clear:N \\l__fastseq_prog_q_tl\n    \\tl_clear:N \\l__fastseq_prog_given_tl\n    \\tl_clear:N \\l__fastseq_prog_insert_tl\n    \\tl_clear:N \\l__fastseq_prog_between_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_gp_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_gp_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_gp\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-int-fastseq-check-run-nn-88",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_check_run:nn",
              "title": "Hàm lõi expl3: \\fastseq_check_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-prog.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_check_run:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_chk_type_tl { auto }\n    \\tl_clear:N \\l__fastseq_chk_terms_tl\n    \\tl_clear:N \\l__fastseq_chk_param_tl\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { check } \\l__fastseq_prog_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_check_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_check_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_check\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-int-fastseq-repeat-decimal-nn-90",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_repeat_decimal:nn",
              "title": "Hàm lõi expl3: \\fastseq_repeat_decimal:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-prog.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_repeat_decimal:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_rd_val_tl\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { repeat-decimal } \\l__fastseq_prog_id_tl\n    \\bool_if:NF \\g_fastseq_error_bool\n      {\n        \\fastseq_store_begin:nn { \\l__fastseq_prog_id_tl } { repeat-decimal }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_repeat_decimal:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_repeat_decimal:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_repeat\\_decimal:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-int-fastseq-recurrence-new-nn-92",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_recurrence_new:nn",
              "title": "Hàm lõi expl3: \\fastseq_recurrence_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-recurrence.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_recurrence_new:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_rec_init_tl\n    \\tl_clear:N \\l__fastseq_rec_expr_tl\n    \\bool_set_true:N \\l__fastseq_rec_cf_bool\n    \\tl_set:Nn \\l__fastseq_rec_name_tl { u }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { recurrence } \\l__fastseq_rec_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_recurrence_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_recurrence_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_recurrence\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-recurrence.sty"
            },
            {
              "id": "seq-compute-int-fastseq-store-drop-id-n-93",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_store_drop_id:n",
              "title": "Hàm lõi expl3: \\__fastseq_store_drop_id:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_store_drop_id:n #1\n  {\n    \\prop_if_exist:cT { g__fastseq_obj_#1_prop }\n      { \\prop_gclear:c { g__fastseq_obj_#1_prop } }\n    \\prop_gremove:Nn \\g__fastseq_registry_prop { #1 }\n  }\n\\cs_generate_variant:Nn \\__fastseq_store_drop_id:n { V }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_store_drop_id:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_store_drop_id:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_store\\_drop\\_id:n}",
              "exampleCaption": "Định nghĩa tại src/fastseq-store.sty"
            },
            {
              "id": "seq-compute-int-fastseq-find-index-nn-95",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_find_index:nn",
              "title": "Hàm lõi expl3: \\fastseq_find_index:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-sum.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_find_index:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_fi_cond_tl\n    \\tl_clear:N \\l__fastseq_fi_into_tl\n    \\int_set:Nn \\l__fastseq_fi_maxn_int { 10000 }\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { find-index } \\l__fastseq_fi_src_tl\n    \\bool_if:NF \\g_fastseq_error_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_find_index:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_find_index:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_find\\_index:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-sum.sty"
            },
            {
              "id": "seq-compute-int-fastseq-sum-run-nn-97",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_sum_run:nn",
              "title": "Hàm lõi expl3: \\fastseq_sum_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastseq-sum.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_sum_run:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_sum_of_tl\n    \\tl_clear:N \\l__fastseq_sum_expr_tl\n    \\tl_set:Nn \\l__fastseq_sum_var_tl { k }\n    \\int_set:Nn \\l__fastseq_sum_from_int { 1 }\n    \\int_set:Nn \\l__fastseq_sum_to_int { 1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_sum_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_sum_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_sum\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastseq-sum.sty"
            },
            {
              "id": "seq-compute-int-fastseq-build-true-false-nn-99",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_build_true_false:nn",
              "title": "Hàm lõi expl3: \\fastseq_build_true_false:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_build_true_false:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\int_zero:N \\l__fastseq_ex_seed_int\n    \\tl_clear:N \\l__fastseq_ex_into_tl\n    \\keys_set:nn { fastseq / build-tf } { #2 }\n    \\tl_set:Nx \\l__fastseq_ex_kind_tl { \\fastseq_store_get_raw:nn { #1 } { kind } }\n    \\str_if_eq:VnTF \\l__fastseq_ex_kind_tl { na }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_build_true_false:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_build_true_false:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_build\\_true\\_false:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-int-fastseq-print-true-false-items-nn-101",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_print_true_false_items:nn",
              "title": "Hàm lõi expl3: \\fastseq_print_true_false_items:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_print_true_false_items:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_ex_mode_tl { student }\n    \\tl_set:Nn \\l__fastseq_ex_layout_tl { 1col }\n    \\bool_set_false:N \\l__fastseq_ex_levels_bool\n    \\keys_set:nn { fastseq / print-tf } { #2 }\n    \\tl_set:Nx \\l__fastseq_ex_kind_tl { \\fastseq_store_get_raw:nn { #1 } { kind } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_print_true_false_items:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_print_true_false_items:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_print\\_true\\_false\\_items:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-int-fastseq-format-short-answer-nn-103",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_format_short_answer:nn",
              "title": "Hàm lõi expl3: \\fastseq_format_short_answer:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_format_short_answer:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_ex_scale_tl { 1 }\n    \\tl_set:Nn \\l__fastseq_ex_dec_tl { auto }\n    \\tl_set:Nn \\l__fastseq_ex_mark_tl { comma }\n    \\bool_set_false:N \\l__fastseq_ex_has_macro_bool\n    \\keys_set:nn { fastseq / short-answer } { #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_format_short_answer:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_format_short_answer:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_format\\_short\\_answer:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-int-fastseq-print-terms-table-nn-105",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_print_terms_table:nn",
              "title": "Hàm lõi expl3: \\fastseq_print_terms_table:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_print_terms_table:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\int_set:Nn \\l__fastseq_tbl_from_int { 1 }\n    \\int_set:Nn \\l__fastseq_tbl_to_int { 8 }\n    \\bool_set_false:N \\l__fastseq_tbl_show_sum_bool\n    \\tl_set:Nn \\l__fastseq_tbl_orient_tl { horizontal }\n    \\tl_set:Nn \\l__fastseq_tbl_fmt_tl { auto }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_print_terms_table:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_print_terms_table:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_print\\_terms\\_table:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-explain-progression-nn-107",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_explain_progression:nn",
              "title": "Hàm lõi expl3: \\fastseq_explain_progression:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_explain_progression:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tbl_style_tl { textbook }\n    \\bool_set_true:N \\l__fastseq_tbl_show_sys_bool\n    \\keys_set:nn { fastseq / explain-progression } { #2 }\n    \\tl_set:Nx \\l__fastseq_tbl_kind_tl { \\fastseq_store_get_raw:nn { #1 } { kind } }\n    \\str_case:VnF \\l__fastseq_tbl_kind_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_explain_progression:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_explain_progression:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_explain\\_progression:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-explain-limit-nn-109",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_explain_limit:nn",
              "title": "Hàm lõi expl3: \\fastseq_explain_limit:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_explain_limit:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tbl_style_tl { textbook }\n    \\bool_set_true:N \\l__fastseq_tbl_show_mono_bool\n    \\tl_set:Nn \\l__fastseq_tbl_eps_mode_tl { auto }\n    \\keys_set:nn { fastseq / explain-limit } { #2 }\n    \\tl_set:Nx \\l__fastseq_tbl_kind_tl { \\fastseq_store_get_raw:nn { #1 } { kind } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_explain_limit:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_explain_limit:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_explain\\_limit:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-print-induction-nn-111",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_print_induction:nn",
              "title": "Hàm lõi expl3: \\fastseq_print_induction:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_print_induction:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tbl_style_tl { textbook }\n    \\keys_set:nn { fastseq / print-induction } { #2 }\n    \\tl_set:Nx \\l__fastseq_tbl_kind_tl { \\fastseq_store_get_raw:nn { #1 } { kind } }\n    \\str_if_eq:VnTF \\l__fastseq_tbl_kind_tl { induction }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_print_induction:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_print_induction:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_print\\_induction:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-print-schedule-nn-113",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_print_schedule:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_print_schedule:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_print_schedule:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tbl_rows_tl { all }\n    \\bool_set_true:N \\l__fastseq_tbl_show_tot_bool\n    \\tl_set:Nn \\l__fastseq_tbl_scale_tl { 1 }\n    \\bool_set_false:N \\l__fastseq_tbl_page_brk_bool\n    \\keys_set:nn { fastseq / print-schedule } { #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_print_schedule:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_print_schedule:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_print\\_schedule:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-explain-plan-nn-115",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_explain_plan:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_explain_plan:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_explain_plan:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tbl_style_tl { textbook }\n    \\bool_set_true:N \\l__fastseq_tbl_show_form_bool\n    \\tl_set:Nn \\l__fastseq_tbl_eps_mode_tl { auto }\n    \\keys_set:nn { fastseq / explain-plan } { #2 }\n    \\tl_set:Nx \\l__fastseq_tbl_kind_tl { \\fastseq_store_get_raw:nn { #1 } { kind } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_explain_plan:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_explain_plan:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_explain\\_plan:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-tikz-plot-nn-117",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_tikz_plot:nn",
              "title": "Hàm lõi expl3: \\fastseq_tikz_plot:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_tikz_plot:nn #1#2\n  {\n    \\group_begin:\n    \\fastseq_error_clear:\n    \\int_set:Nn \\l__fastseq_tz_count_int { 12 }\n    \\int_set:Nn \\l__fastseq_tz_from_int { 1 }\n    \\tl_clear:N \\l__fastseq_tz_lim_id_tl\n    \\tl_set:Nn \\l__fastseq_tz_show_lim_tl { auto }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_tikz_plot:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_tikz_plot:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_tikz\\_plot:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-tikz-cobweb-nn-119",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_tikz_cobweb:nn",
              "title": "Hàm lõi expl3: \\fastseq_tikz_cobweb:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_tikz_cobweb:nn #1#2\n  {\n    \\group_begin:\n    \\fastseq_error_clear:\n    \\int_set:Nn \\l__fastseq_tz_steps_int { 6 }\n    \\tl_set:Nn \\l__fastseq_tz_range_tl { 0, 7 }\n    \\bool_set_true:N \\l__fastseq_tz_arrows_bool\n    \\bool_set_true:N \\l__fastseq_tz_fixed_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_tikz_cobweb:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_tikz_cobweb:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_tikz\\_cobweb:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-tikz-partial-sums-nn-121",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_tikz_partial_sums:nn",
              "title": "Hàm lõi expl3: \\fastseq_tikz_partial_sums:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_tikz_partial_sums:nn #1#2\n  {\n    \\group_begin:\n    \\fastseq_error_clear:\n    \\int_set:Nn \\l__fastseq_tz_count_int { 8 }\n    \\bool_set_true:N \\l__fastseq_tz_inf_line_bool\n    \\bool_set_true:N \\l__fastseq_tz_show_vals_bool\n    \\keys_set:nn { fastseq / tikz-partial-sums } { #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_tikz_partial_sums:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_tikz_partial_sums:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_tikz\\_partial\\_sums:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-tikz-geometric-nn-123",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_tikz_geometric:nn",
              "title": "Hàm lõi expl3: \\fastseq_tikz_geometric:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_tikz_geometric:nn #1#2\n  {\n    \\group_begin:\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tz_geom_mode_tl { bouncing-ball }\n    \\int_set:Nn \\l__fastseq_tz_steps_int { 5 }\n    \\bool_set_true:N \\l__fastseq_tz_labels_bool\n    \\tl_set:Nn \\l__fastseq_tz_width_tl { 8cm }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_tikz_geometric:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_tikz_geometric:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_tikz\\_geometric:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-tikz-cashflow-nn-125",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_tikz_cashflow:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_tikz_cashflow:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_tikz_cashflow:nn #1#2\n  {\n    \\group_begin:\n    \\fastseq_error_clear:\n    \\int_set:Nn \\l__fastseq_tz_maxper_int { 6 }\n    \\tl_set:Nn \\l__fastseq_tz_scale_tl { 1e6 }\n    \\tl_set:Nn \\l__fastseq_tz_unitlbl_tl { tr.d }\n    \\tl_set:Nn \\l__fastseq_tz_width_tl { 9.5cm }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_tikz_cashflow:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_tikz_cashflow:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_tikz\\_cashflow:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-tikz-breakdown-nn-127",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_tikz_breakdown:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_tikz_breakdown:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_tikz_breakdown:nn #1#2\n  {\n    \\group_begin:\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tz_width_tl { 8.5cm }\n    \\tl_set:Nn \\l__fastseq_tz_height_tl { 5cm }\n    \\tl_set:Nn \\l__fastseq_tz_scale_tl { 1e6 }\n    \\bool_set_true:N \\l__fastseq_tz_bal_line_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_tikz_breakdown:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_tikz_breakdown:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_tikz\\_breakdown:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-fin-tikz-compare-nn-129",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_fin_tikz_compare:nn",
              "title": "Hàm lõi expl3: \\fastseq_fin_tikz_compare:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_fin_tikz_compare:nn #1#2\n  {\n    \\group_begin:\n    \\fastseq_error_clear:\n    \\tl_set:Nn \\l__fastseq_tz_metric_tl { payment }\n    \\tl_set:Nn \\l__fastseq_tz_width_tl { 8.5cm }\n    \\tl_set:Nn \\l__fastseq_tz_height_tl { 4.8cm }\n    \\keys_set:nn { fastseq / tikz-compare } { #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_fin_tikz_compare:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_fin_tikz_compare:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_fin\\_tikz\\_compare:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-tikz-export-coords-nn-131",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\fastseq_tikz_export_coords:nn",
              "title": "Hàm lõi expl3: \\fastseq_tikz_export_coords:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastseq_tikz_export_coords:nn #1#2\n  {\n    \\group_begin:\n    \\tl_clear:N \\l__fastseq_tz_prefix_tl\n    \\int_set:Nn \\l__fastseq_tz_count_int { 10 }\n    \\keys_set:nn { fastseq / tikz-export } { #2 }\n    \\__fastseq_tz_read_wh:\n    \\fp_set:Nn \\l__fastseq_tz_ymin_fp { 1e30 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastseq_tikz_export_coords:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastseq_tikz_export_coords:nn",
              "previewLatex": "\\texttt{\\textbackslash fastseq\\_tikz\\_export\\_coords:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-int-fastseq-tz-apply-preset-n-132",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_tz_apply_preset:n",
              "title": "Hàm lõi expl3: \\__fastseq_tz_apply_preset:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_tz_apply_preset:n #1\n  {\n    \\tl_set:Nn \\l__fastseq_tz_theme_tl { #1 }\n    \\bool_set_false:N \\l__fastseq_tz_dark_bool\n    \\bool_set_false:N \\l__fastseq_tz_bw_bool\n    \\bool_set_false:N \\l__fastseq_tz_sketch_bool\n    \\tl_set:Nn \\l__fastseq_tz_width_tl { 7.5cm }\n    \\tl_set:Nn \\l__fastseq_tz_height_tl { 4.6cm }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_tz_apply_preset:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_tz_apply_preset:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_tz\\_apply\\_preset:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-themes.code.tex"
            },
            {
              "id": "seq-compute-int-fastseq-tz-set-n-134",
              "groupId": "seq-compute-internal-expl3",
              "name": "\\__fastseq_tz_set:n",
              "title": "Hàm lõi expl3: \\__fastseq_tz_set:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastseq-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastseq_tz_set:n #1\n  { \\keys_set:nn { fastseq / tikz-set } { #1 } }\n\n\\cs_new_protected:Npn \\__fastseq_tz_define_style:nn #1#2\n  { \\prop_gput:Nnn \\g__fastseq_tz_styles_prop { #1 } { #2 } }\n\n% --- Canonical Theme API (design-013, design-015, design-016) ---\n\\NewDocumentCommand \\SeqDefineTheme { m O{sgk-vietnam} m }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastseq_tz_set:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastseq_tz_set:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastseq\\_tz\\_set:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastseq-tikz-themes.code.tex"
            }
          ]
        },
        {
          "id": "seq-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fastseq.sty.",
          "commands": [
            {
              "id": "seq-compute-key-fastseq-print-3",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / print",
              "title": "Không gian khóa l3keys: fastseq / print",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / print trong src/fastseq-access.sty.",
              "definition": "\\keys_define:nn { fastseq / print }\n  {\n    id .tl_set:N = \\l__fastseq_print_id_tl,\n    fmt .tl_set:N = \\l__fastseq_print_fmt_tl,\n    decimals .code:n =\n      {\n        \\int_set:Nn \\l__fastseq_print_dec_int { #1 }\n        \\bool_set_true:N \\l__fastseq_print_dec_set_bool\n      },\n    decimal-mark .tl_set:N = \\l__fastseq_print_mark_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / print } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / print } { }",
              "previewLatex": "\\texttt{fastseq / print}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-key-fastseq-get-6",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / get",
              "title": "Không gian khóa l3keys: fastseq / get",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / get trong src/fastseq-access.sty.",
              "definition": "\\keys_define:nn { fastseq / get }\n  {\n    id .tl_set:N = \\l__fastseq_get_id_tl,\n    into .tl_set:N = \\l__fastseq_get_into_tl,\n    unknown .code:n =\n      {\n        \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { SeqGet }\n      }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / get } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / get } { }",
              "previewLatex": "\\texttt{fastseq / get}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-access.sty"
            },
            {
              "id": "seq-compute-key-fastseq-diff-8",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / diff",
              "title": "Không gian khóa l3keys: fastseq / diff",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / diff trong src/fastseq-diff.sty.",
              "definition": "\\keys_define:nn { fastseq / diff }\n  {\n    terms .tl_set:N = \\l__fastseq_diff_terms_tl,\n    of .tl_set:N = \\l__fastseq_diff_of_tl,\n    count .int_set:N = \\l__fastseq_diff_count_int,\n    max-order .int_set:N = \\l__fastseq_diff_maxorder_int,\n    start-index .int_set:N = \\l__fastseq_diff_start_int,\n  }\n\n\\prop_new:N \\l__fastseq_diff_tbl_prop",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / diff } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / diff } { }",
              "previewLatex": "\\texttt{fastseq / diff}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-diff.sty"
            },
            {
              "id": "seq-compute-key-fastseq-transform-10",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / transform",
              "title": "Không gian khóa l3keys: fastseq / transform",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / transform trong src/fastseq-diff.sty.",
              "definition": "\\keys_define:nn { fastseq / transform }\n  {\n    op .tl_set:N = \\l__fastseq_tr_op_tl,\n    shift-by .int_set:N = \\l__fastseq_tr_shift_int,\n    first .tl_set:N = \\l__fastseq_tr_first_tl,\n    second .tl_set:N = \\l__fastseq_tr_second_tl,\n    expr .tl_set:N = \\l__fastseq_tr_expr_tl,\n    into .tl_set:N = \\l__fastseq_tr_into_tl,\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / transform } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / transform } { }",
              "previewLatex": "\\texttt{fastseq / transform}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-diff.sty"
            },
            {
              "id": "seq-compute-key-fastseq-fin-simple-13",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / fin-simple",
              "title": "Không gian khóa l3keys: fastseq / fin-simple",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / fin-simple trong src/fastseq-finance.sty.",
              "definition": "\\keys_define:nn { fastseq / fin-simple }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,\n    principal .tl_set:N = \\l__fastseq_fin_principal_tl,\n    rate .tl_set:N = \\l__fastseq_fin_rate_tl,\n    rate-unit .tl_set:N = \\l__fastseq_fin_rate_unit_tl,\n    years .tl_set:N = \\l__fastseq_fin_years_tl,\n    months .tl_set:N = \\l__fastseq_fin_months_tl,\n    periods .tl_set:N = \\l__fastseq_fin_periods_tl,\n    target .tl_set:N = \\l__fastseq_fin_target_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / fin-simple } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / fin-simple } { }",
              "previewLatex": "\\texttt{fastseq / fin-simple}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-key-fastseq-fin-compound-15",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / fin-compound",
              "title": "Không gian khóa l3keys: fastseq / fin-compound",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / fin-compound trong src/fastseq-finance.sty.",
              "definition": "\\keys_define:nn { fastseq / fin-compound }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,\n    principal .tl_set:N = \\l__fastseq_fin_principal_tl,\n    rate .tl_set:N = \\l__fastseq_fin_rate_tl,\n    rate-unit .tl_set:N = \\l__fastseq_fin_rate_unit_tl,\n    compounding .tl_set:N = \\l__fastseq_fin_comp_tl,\n    years .tl_set:N = \\l__fastseq_fin_years_tl,\n    months .tl_set:N = \\l__fastseq_fin_months_tl,\n    periods .tl_set:N = \\l__fastseq_fin_periods_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / fin-compound } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / fin-compound } { }",
              "previewLatex": "\\texttt{fastseq / fin-compound}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-key-fastseq-fin-savings-17",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / fin-savings",
              "title": "Không gian khóa l3keys: fastseq / fin-savings",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / fin-savings trong src/fastseq-finance.sty.",
              "definition": "\\keys_define:nn { fastseq / fin-savings }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,\n    deposit .tl_set:N = \\l__fastseq_fin_deposit_tl,\n    initial .tl_set:N = \\l__fastseq_fin_initial_tl,\n    rate .tl_set:N = \\l__fastseq_fin_rate_tl,\n    rate-unit .tl_set:N = \\l__fastseq_fin_rate_unit_tl,\n    months .tl_set:N = \\l__fastseq_fin_months_tl,\n    periods .tl_set:N = \\l__fastseq_fin_periods_tl,\n    timing .tl_set:N = \\l__fastseq_fin_timing_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / fin-savings } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / fin-savings } { }",
              "previewLatex": "\\texttt{fastseq / fin-savings}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-key-fastseq-fin-loan-19",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / fin-loan",
              "title": "Không gian khóa l3keys: fastseq / fin-loan",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / fin-loan trong src/fastseq-finance.sty.",
              "definition": "\\keys_define:nn { fastseq / fin-loan }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,\n    principal .tl_set:N = \\l__fastseq_fin_principal_tl,\n    rate .tl_set:N = \\l__fastseq_fin_rate_tl,\n    rate-unit .tl_set:N = \\l__fastseq_fin_rate_unit_tl,\n    months .tl_set:N = \\l__fastseq_fin_months_tl,\n    periods .tl_set:N = \\l__fastseq_fin_periods_tl,\n    payment .tl_set:N = \\l__fastseq_fin_payment_tl,\n    method .tl_set:N = \\l__fastseq_fin_method_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / fin-loan } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / fin-loan } { }",
              "previewLatex": "\\texttt{fastseq / fin-loan}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-key-fastseq-fin-annuity-21",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / fin-annuity",
              "title": "Không gian khóa l3keys: fastseq / fin-annuity",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / fin-annuity trong src/fastseq-finance.sty.",
              "definition": "\\keys_define:nn { fastseq / fin-annuity }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,\n    principal .tl_set:N = \\l__fastseq_fin_principal_tl,\n    rate .tl_set:N = \\l__fastseq_fin_rate_tl,\n    rate-unit .tl_set:N = \\l__fastseq_fin_rate_unit_tl,\n    withdraw .tl_set:N = \\l__fastseq_fin_withdraw_tl,\n    months .tl_set:N = \\l__fastseq_fin_months_tl,\n    periods .tl_set:N = \\l__fastseq_fin_periods_tl,\n    timing .tl_set:N = \\l__fastseq_fin_timing_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / fin-annuity } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / fin-annuity } { }",
              "previewLatex": "\\texttt{fastseq / fin-annuity}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-key-fastseq-fin-compare-23",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / fin-compare",
              "title": "Không gian khóa l3keys: fastseq / fin-compare",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / fin-compare trong src/fastseq-finance.sty.",
              "definition": "\\keys_define:nn { fastseq / fin-compare }\n  {\n    id .tl_set:N = \\l__fastseq_fin_id_tl,\n    first .tl_set:N = \\l__fastseq_fin_first_tl,\n    second .tl_set:N = \\l__fastseq_fin_second_tl,\n    labels .tl_set:N = \\l__fastseq_fin_labels_tl,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { FinCompare } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / fin-compare } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / fin-compare } { }",
              "previewLatex": "\\texttt{fastseq / fin-compare}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-finance.sty"
            },
            {
              "id": "seq-compute-key-fastseq-formula-25",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / formula",
              "title": "Không gian khóa l3keys: fastseq / formula",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / formula trong src/fastseq-general.sty.",
              "definition": "\\keys_define:nn { fastseq / formula }\n  {\n    expr .tl_set:N = \\l__fastseq_gen_expr_tl,\n    var .tl_set:N = \\l__fastseq_gen_var_tl,\n    start-index .int_set:N = \\l__fastseq_gen_start_int,\n    name .tl_set:N = \\l__fastseq_gen_name_tl,\n  }\n\n\\cs_new_protected:Npn \\__fastseq_formula_eval_at:nnnN #1#2#3#4\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / formula } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / formula } { }",
              "previewLatex": "\\texttt{fastseq / formula}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-general.sty"
            },
            {
              "id": "seq-compute-key-fastseq-induction-28",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / induction",
              "title": "Không gian khóa l3keys: fastseq / induction",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / induction trong src/fastseq-induction.sty.",
              "definition": "\\keys_define:nn { fastseq / induction }\n  {\n    type .tl_set:N = \\l__fastseq_ind_type_tl,\n    base .int_set:N = \\l__fastseq_ind_base_int,\n    var .tl_set:N = \\l__fastseq_ind_var_tl,\n    lhs .tl_set:N = \\l__fastseq_ind_lhs_tl,\n    rhs .tl_set:N = \\l__fastseq_ind_rhs_tl,\n    rel .tl_set:N = \\l__fastseq_ind_rel_tl,\n    expr .tl_set:N = \\l__fastseq_ind_expr_tl,\n    divisor .tl_set:N = \\l__fastseq_ind_div_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / induction } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / induction } { }",
              "previewLatex": "\\texttt{fastseq / induction}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-induction.sty"
            },
            {
              "id": "seq-compute-key-fastseq-setup-74",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / setup",
              "title": "Không gian khóa l3keys: fastseq / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / setup trong src/fastseq-kernel.sty.",
              "definition": "\\keys_define:nn { fastseq / setup }\n  {\n    on-error .choices:nn = { error, warning, silent }\n      { \\tl_gset:NV \\g__fastseq_on_error_tl \\l_keys_choice_tl },\n    locale .tl_gset:N = \\g__fastseq_locale_tl,\n    backend .choices:nn = { exact, fp }\n      { \\tl_gset:NV \\g__fastseq_backend_tl \\l_keys_choice_tl },\n    unknown .code:n = { }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / setup } { }",
              "previewLatex": "\\texttt{fastseq / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-kernel.sty"
            },
            {
              "id": "seq-compute-key-fastseq-limit-79",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / limit",
              "title": "Không gian khóa l3keys: fastseq / limit",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / limit trong src/fastseq-limit.sty.",
              "definition": "\\keys_define:nn { fastseq / limit }\n  {\n    expr .tl_set:N = \\l__fastseq_lim_expr_tl,\n    var .tl_set:N = \\l__fastseq_lim_var_tl,\n    epsilon .tl_set:N = \\l__fastseq_lim_eps_tl,\n    method .tl_set:N = \\l__fastseq_lim_method_tl,\n    into .tl_set:N = \\l__fastseq_lim_into_tl,\n  }\n\n\\tl_new:N \\l__fastseq_lim_val_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / limit } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / limit } { }",
              "previewLatex": "\\texttt{fastseq / limit}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-limit.sty"
            },
            {
              "id": "seq-compute-key-fastseq-1-82",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / #1",
              "title": "Không gian khóa l3keys: fastseq / #1",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / #1 trong src/fastseq-parser.sty.",
              "definition": "    \\keys_define:nn { fastseq / #1 }\n      {\n        id .tl_set:N = \\l__fastseq_kv_id_tl,\n        unknown .code:n =\n          {\n            \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { #1 }\n          }\n      }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / #1 } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / #1 } { }",
              "previewLatex": "\\texttt{fastseq / #1}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-parser.sty"
            },
            {
              "id": "seq-compute-key-fastseq-ap-83",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / ap",
              "title": "Không gian khóa l3keys: fastseq / ap",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / ap trong src/fastseq-prog.sty.",
              "definition": "\\keys_define:nn { fastseq / ap }\n  {\n    u1 .tl_set:N = \\l__fastseq_prog_ua_tl,\n    d .tl_set:N = \\l__fastseq_prog_d_tl,\n    given .tl_set:N = \\l__fastseq_prog_given_tl,\n    insert .tl_set:N = \\l__fastseq_prog_insert_tl,\n    between .tl_set:N = \\l__fastseq_prog_between_tl,\n    name .tl_set:N = \\l__fastseq_prog_name_tl,\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / ap } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / ap } { }",
              "previewLatex": "\\texttt{fastseq / ap}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-key-fastseq-gp-85",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / gp",
              "title": "Không gian khóa l3keys: fastseq / gp",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / gp trong src/fastseq-prog.sty.",
              "definition": "\\keys_define:nn { fastseq / gp }\n  {\n    u1 .tl_set:N = \\l__fastseq_prog_ua_tl,\n    q .tl_set:N = \\l__fastseq_prog_q_tl,\n    given .tl_set:N = \\l__fastseq_prog_given_tl,\n    insert .tl_set:N = \\l__fastseq_prog_insert_tl,\n    between .tl_set:N = \\l__fastseq_prog_between_tl,\n    sign .tl_set:N = \\l__fastseq_prog_sign_tl,\n    name .tl_set:N = \\l__fastseq_prog_name_tl,\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / gp } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / gp } { }",
              "previewLatex": "\\texttt{fastseq / gp}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-key-fastseq-check-87",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / check",
              "title": "Không gian khóa l3keys: fastseq / check",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / check trong src/fastseq-prog.sty.",
              "definition": "\\keys_define:nn { fastseq / check }\n  {\n    type .tl_set:N = \\l__fastseq_chk_type_tl,\n    terms .tl_set:N = \\l__fastseq_chk_terms_tl,\n    param .tl_set:N = \\l__fastseq_chk_param_tl,\n  }\n\n% Poly degree <= 2 evaluator: AST -> (c0, c1, c2) on BigRat\n\\tl_new:N \\l__fastseq_ptwo_cz_tl\n\\tl_new:N \\l__fastseq_ptwo_ca_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / check } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / check } { }",
              "previewLatex": "\\texttt{fastseq / check}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-key-fastseq-repeat-decimal-89",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / repeat-decimal",
              "title": "Không gian khóa l3keys: fastseq / repeat-decimal",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / repeat-decimal trong src/fastseq-prog.sty.",
              "definition": "\\keys_define:nn { fastseq / repeat-decimal }\n  {\n    value .tl_set:N = \\l__fastseq_rd_val_tl,\n  }\n\n\\cs_new_protected:Npn \\fastseq_repeat_decimal:nn #1#2\n  {\n    \\fastseq_error_clear:\n    \\tl_clear:N \\l__fastseq_rd_val_tl\n    \\fastseq_dispatch_target_keys:nnnN { #1 } { #2 } { repeat-decimal } \\l__fastseq_prog_id_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / repeat-decimal } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / repeat-decimal } { }",
              "previewLatex": "\\texttt{fastseq / repeat-decimal}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-prog.sty"
            },
            {
              "id": "seq-compute-key-fastseq-recurrence-91",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / recurrence",
              "title": "Không gian khóa l3keys: fastseq / recurrence",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / recurrence trong src/fastseq-recurrence.sty.",
              "definition": "\\keys_define:nn { fastseq / recurrence }\n  {\n    init .tl_set:N = \\l__fastseq_rec_init_tl,\n    expr .tl_set:N = \\l__fastseq_rec_expr_tl,\n    closed-form .bool_set:N = \\l__fastseq_rec_cf_bool,\n    name .tl_set:N = \\l__fastseq_rec_name_tl,\n  }\n\n% Evaluate AST substituting u_n -> cur_rat, u_{n+1} -> next_rat, n -> step_rat\n\\tl_new:N \\l__fastseq_rec_un_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / recurrence } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / recurrence } { }",
              "previewLatex": "\\texttt{fastseq / recurrence}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-recurrence.sty"
            },
            {
              "id": "seq-compute-key-fastseq-find-index-94",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / find-index",
              "title": "Không gian khóa l3keys: fastseq / find-index",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / find-index trong src/fastseq-sum.sty.",
              "definition": "\\keys_define:nn { fastseq / find-index }\n  {\n    cond .tl_set:N = \\l__fastseq_fi_cond_tl,\n    max-n .int_set:N = \\l__fastseq_fi_maxn_int,\n    into .tl_set:N = \\l__fastseq_fi_into_tl,\n  }\n\n\\cs_new_protected:Npn \\fastseq_find_index:nn #1#2\n  {\n    \\fastseq_error_clear:",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / find-index } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / find-index } { }",
              "previewLatex": "\\texttt{fastseq / find-index}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-sum.sty"
            },
            {
              "id": "seq-compute-key-fastseq-sum-96",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / sum",
              "title": "Không gian khóa l3keys: fastseq / sum",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / sum trong src/fastseq-sum.sty.",
              "definition": "\\keys_define:nn { fastseq / sum }\n  {\n    of .tl_set:N = \\l__fastseq_sum_of_tl,\n    expr .tl_set:N = \\l__fastseq_sum_expr_tl,\n    var .tl_set:N = \\l__fastseq_sum_var_tl,\n    from .int_set:N = \\l__fastseq_sum_from_int,\n    to .int_set:N = \\l__fastseq_sum_to_int,\n    closed-form .bool_set:N = \\l__fastseq_sum_cf_bool,\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / sum } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / sum } { }",
              "previewLatex": "\\texttt{fastseq / sum}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastseq-sum.sty"
            },
            {
              "id": "seq-compute-key-fastseq-build-tf-98",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / build-tf",
              "title": "Không gian khóa l3keys: fastseq / build-tf",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / build-tf trong drivers/fastseq-exam.sty.",
              "definition": "\\keys_define:nn { fastseq / build-tf }\n  {\n    seed .int_set:N = \\l__fastseq_ex_seed_int,\n    into .tl_set:N = \\l__fastseq_ex_into_tl,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { SeqBuildTrueFalse } }\n  }\n\n\\cs_new_protected:Npn \\__fastseq_ex_put_item:nnnnn #1#2#3#4#5\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / build-tf } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / build-tf } { }",
              "previewLatex": "\\texttt{fastseq / build-tf}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-key-fastseq-print-tf-100",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / print-tf",
              "title": "Không gian khóa l3keys: fastseq / print-tf",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / print-tf trong drivers/fastseq-exam.sty.",
              "definition": "\\keys_define:nn { fastseq / print-tf }\n  {\n    mode .tl_set:N = \\l__fastseq_ex_mode_tl,\n    layout .tl_set:N = \\l__fastseq_ex_layout_tl,\n    show-levels .bool_set:N = \\l__fastseq_ex_levels_bool,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { SeqPrintTrueFalseItems } }\n  }\n\n\\cs_new_protected:Npn \\__fastseq_ex_print_one_item:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / print-tf } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / print-tf } { }",
              "previewLatex": "\\texttt{fastseq / print-tf}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-key-fastseq-short-answer-102",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / short-answer",
              "title": "Không gian khóa l3keys: fastseq / short-answer",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / short-answer trong drivers/fastseq-exam.sty.",
              "definition": "\\keys_define:nn { fastseq / short-answer }\n  {\n    unit-scale .tl_set:N = \\l__fastseq_ex_scale_tl,\n    decimals .tl_set:N = \\l__fastseq_ex_dec_tl,\n    decimal-mark .tl_set:N = \\l__fastseq_ex_mark_tl,\n    into .code:n =\n      {\n        \\tl_set:Nn \\l__fastseq_ex_macro_tl { #1 }\n        \\bool_set_true:N \\l__fastseq_ex_has_macro_bool\n      },",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / short-answer } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / short-answer } { }",
              "previewLatex": "\\texttt{fastseq / short-answer}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-exam.sty"
            },
            {
              "id": "seq-compute-key-fastseq-print-terms-table-104",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / print-terms-table",
              "title": "Không gian khóa l3keys: fastseq / print-terms-table",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / print-terms-table trong drivers/fastseq-table-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / print-terms-table }\n  {\n    from .int_set:N = \\l__fastseq_tbl_from_int,\n    to .int_set:N = \\l__fastseq_tbl_to_int,\n    show-sum .bool_set:N = \\l__fastseq_tbl_show_sum_bool,\n    orientation .tl_set:N = \\l__fastseq_tbl_orient_tl,\n    fmt .tl_set:N = \\l__fastseq_tbl_fmt_tl,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { SeqPrintTermsTable } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / print-terms-table } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / print-terms-table } { }",
              "previewLatex": "\\texttt{fastseq / print-terms-table}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-explain-progression-106",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / explain-progression",
              "title": "Không gian khóa l3keys: fastseq / explain-progression",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / explain-progression trong drivers/fastseq-table-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / explain-progression }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,\n    show-system .bool_set:N = \\l__fastseq_tbl_show_sys_bool,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { SeqExplainProgression } }\n  }\n\n\\cs_new_protected:Npn \\fastseq_explain_progression:nn #1#2\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / explain-progression } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / explain-progression } { }",
              "previewLatex": "\\texttt{fastseq / explain-progression}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-explain-limit-108",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / explain-limit",
              "title": "Không gian khóa l3keys: fastseq / explain-limit",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / explain-limit trong drivers/fastseq-table-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / explain-limit }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,\n    show-monotone .bool_set:N = \\l__fastseq_tbl_show_mono_bool,\n    show-epsilon .tl_set:N = \\l__fastseq_tbl_eps_mode_tl,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { SeqExplainLimit } }\n  }\n\n\\cs_new_protected:Npn \\fastseq_explain_limit:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / explain-limit } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / explain-limit } { }",
              "previewLatex": "\\texttt{fastseq / explain-limit}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-print-induction-110",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / print-induction",
              "title": "Không gian khóa l3keys: fastseq / print-induction",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / print-induction trong drivers/fastseq-table-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / print-induction }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { SeqPrintInduction } }\n  }\n\n\\cs_new_protected:Npn \\fastseq_print_induction:nn #1#2\n  {\n    \\fastseq_error_clear:",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / print-induction } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / print-induction } { }",
              "previewLatex": "\\texttt{fastseq / print-induction}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-print-schedule-112",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / print-schedule",
              "title": "Không gian khóa l3keys: fastseq / print-schedule",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / print-schedule trong drivers/fastseq-table-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / print-schedule }\n  {\n    rows .tl_set:N = \\l__fastseq_tbl_rows_tl,\n    show-totals .bool_set:N = \\l__fastseq_tbl_show_tot_bool,\n    unit-scale .tl_set:N = \\l__fastseq_tbl_scale_tl,\n    page-breaks .bool_set:N = \\l__fastseq_tbl_page_brk_bool,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { FinPrintSchedule } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / print-schedule } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / print-schedule } { }",
              "previewLatex": "\\texttt{fastseq / print-schedule}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-explain-plan-114",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / explain-plan",
              "title": "Không gian khóa l3keys: fastseq / explain-plan",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / explain-plan trong drivers/fastseq-table-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / explain-plan }\n  {\n    style .tl_set:N = \\l__fastseq_tbl_style_tl,\n    show-formula .bool_set:N = \\l__fastseq_tbl_show_form_bool,\n    show-inflation .tl_set:N = \\l__fastseq_tbl_eps_mode_tl,\n    unknown .code:n =\n      { \\fastseq_raise_error:nnn { unknown-key } { \\l_keys_key_str } { FinExplainPlan } }\n  }\n\n\\cs_new_protected:Npn \\fastseq_fin_explain_plan:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / explain-plan } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / explain-plan } { }",
              "previewLatex": "\\texttt{fastseq / explain-plan}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-table-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-plot-116",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-plot",
              "title": "Không gian khóa l3keys: fastseq / tikz-plot",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-plot trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-plot }\n  {\n    count .int_set:N = \\l__fastseq_tz_count_int,\n    from .int_set:N = \\l__fastseq_tz_from_int,\n    limit .tl_set:N = \\l__fastseq_tz_lim_id_tl,\n    show-limit-line .tl_set:N = \\l__fastseq_tz_show_lim_tl,\n    show-epsilon-band .bool_set:N = \\l__fastseq_tz_show_band_bool,\n    connect-dots .bool_set:N = \\l__fastseq_tz_connect_bool,\n    step .tl_set:N = \\l__fastseq_tz_step_tl,\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-plot } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-plot } { }",
              "previewLatex": "\\texttt{fastseq / tikz-plot}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-cobweb-118",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-cobweb",
              "title": "Không gian khóa l3keys: fastseq / tikz-cobweb",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-cobweb trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-cobweb }\n  {\n    steps .int_set:N = \\l__fastseq_tz_steps_int,\n    range .tl_set:N = \\l__fastseq_tz_range_tl,\n    show-arrows .bool_set:N = \\l__fastseq_tz_arrows_bool,\n    show-fixed-point .bool_set:N = \\l__fastseq_tz_fixed_bool,\n    width .tl_set:N = \\l__fastseq_tz_width_tl,\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    bg .code:n = { \\tl_set:Nn \\l__fastseq_tz_bg_tl { #1 } \\__fastseq_tz_sync_halo: },\n    unknown .code:n = { }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-cobweb } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-cobweb } { }",
              "previewLatex": "\\texttt{fastseq / tikz-cobweb}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-partial-sums-120",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-partial-sums",
              "title": "Không gian khóa l3keys: fastseq / tikz-partial-sums",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-partial-sums trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-partial-sums }\n  {\n    count .int_set:N = \\l__fastseq_tz_count_int,\n    show-infinite-line .bool_set:N = \\l__fastseq_tz_inf_line_bool,\n    show-values .bool_set:N = \\l__fastseq_tz_show_vals_bool,\n    width .tl_set:N = \\l__fastseq_tz_width_tl,\n    height .tl_set:N = \\l__fastseq_tz_height_tl,\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    bg .code:n = { \\tl_set:Nn \\l__fastseq_tz_bg_tl { #1 } \\__fastseq_tz_sync_halo: },\n    unknown .code:n = { }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-partial-sums } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-partial-sums } { }",
              "previewLatex": "\\texttt{fastseq / tikz-partial-sums}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-geom-122",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-geom",
              "title": "Không gian khóa l3keys: fastseq / tikz-geom",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-geom trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-geom }\n  {\n    mode .tl_set:N = \\l__fastseq_tz_geom_mode_tl,\n    steps .int_set:N = \\l__fastseq_tz_steps_int,\n    show-labels .bool_set:N = \\l__fastseq_tz_labels_bool,\n    width .tl_set:N = \\l__fastseq_tz_width_tl,\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    bg .code:n = { \\tl_set:Nn \\l__fastseq_tz_bg_tl { #1 } \\__fastseq_tz_sync_halo: },\n    unknown .code:n = { }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-geom } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-geom } { }",
              "previewLatex": "\\texttt{fastseq / tikz-geom}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-cashflow-124",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-cashflow",
              "title": "Không gian khóa l3keys: fastseq / tikz-cashflow",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-cashflow trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-cashflow }\n  {\n    max-periods .int_set:N = \\l__fastseq_tz_maxper_int,\n    unit-scale .tl_set:N = \\l__fastseq_tz_scale_tl,\n    unit-label .tl_set:N = \\l__fastseq_tz_unitlbl_tl,\n    width .tl_set:N = \\l__fastseq_tz_width_tl,\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    bg .code:n = { \\tl_set:Nn \\l__fastseq_tz_bg_tl { #1 } \\__fastseq_tz_sync_halo: },\n    unknown .code:n = { }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-cashflow } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-cashflow } { }",
              "previewLatex": "\\texttt{fastseq / tikz-cashflow}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-breakdown-126",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-breakdown",
              "title": "Không gian khóa l3keys: fastseq / tikz-breakdown",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-breakdown trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-breakdown }\n  {\n    width .tl_set:N = \\l__fastseq_tz_width_tl,\n    height .tl_set:N = \\l__fastseq_tz_height_tl,\n    unit-scale .tl_set:N = \\l__fastseq_tz_scale_tl,\n    show-balance-line .bool_set:N = \\l__fastseq_tz_bal_line_bool,\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    bg .code:n = { \\tl_set:Nn \\l__fastseq_tz_bg_tl { #1 } \\__fastseq_tz_sync_halo: },\n    unknown .code:n = { }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-breakdown } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-breakdown } { }",
              "previewLatex": "\\texttt{fastseq / tikz-breakdown}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-compare-128",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-compare",
              "title": "Không gian khóa l3keys: fastseq / tikz-compare",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-compare trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-compare }\n  {\n    metric .tl_set:N = \\l__fastseq_tz_metric_tl,\n    width .tl_set:N = \\l__fastseq_tz_width_tl,\n    height .tl_set:N = \\l__fastseq_tz_height_tl,\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    bg .code:n = { \\tl_set:Nn \\l__fastseq_tz_bg_tl { #1 } \\__fastseq_tz_sync_halo: },\n    unknown .code:n = { }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-compare } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-compare } { }",
              "previewLatex": "\\texttt{fastseq / tikz-compare}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-export-130",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-export",
              "title": "Không gian khóa l3keys: fastseq / tikz-export",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-export trong drivers/fastseq-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastseq / tikz-export }\n  {\n    prefix .tl_set:N = \\l__fastseq_tz_prefix_tl,\n    count .int_set:N = \\l__fastseq_tz_count_int,\n    width .tl_set:N = \\l__fastseq_tz_width_tl,\n    height .tl_set:N = \\l__fastseq_tz_height_tl,\n    unknown .code:n = { }\n  }\n\n\\cs_new_protected:Npn \\fastseq_tikz_export_coords:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-export } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-export } { }",
              "previewLatex": "\\texttt{fastseq / tikz-export}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-driver.sty"
            },
            {
              "id": "seq-compute-key-fastseq-tikz-set-133",
              "groupId": "seq-compute-internal-keys",
              "name": "fastseq / tikz-set",
              "title": "Không gian khóa l3keys: fastseq / tikz-set",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastseq / tikz-set trong drivers/fastseq-tikz-themes.code.tex.",
              "definition": "\\keys_define:nn { fastseq / tikz-set }\n  {\n    theme .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    preset .code:n = { \\__fastseq_tz_apply_preset:n { #1 } },\n    bg .code:n = { \\tl_set:Nn \\l__fastseq_tz_bg_tl { #1 } \\__fastseq_tz_sync_halo: },\n    dark-theme .code:n =\n      {\n        \\str_if_eq:nnTF { #1 } { true }\n          { \\bool_set_true:N \\l__fastseq_tz_dark_bool }\n          { \\bool_set_false:N \\l__fastseq_tz_dark_bool }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastseq / tikz-set } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastseq / tikz-set } { }",
              "previewLatex": "\\texttt{fastseq / tikz-set}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastseq-tikz-themes.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
