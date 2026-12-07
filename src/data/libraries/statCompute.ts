import type { LatexLibrary } from '../../types/latex';

export const statComputeLibrary: LatexLibrary = {
  "id": "stat-compute",
  "name": "StatCompute · Thống kê & Dữ liệu",
  "packageTag": "faststats.sty",
  "description": "Mẫu số liệu rời rạc/ghép nhóm, tứ phân vị, phương sai, hồi quy tuyến tính, kiểm định giả thuyết và biểu đồ thống kê.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 206 lệnh công khai của StatCompute (faststats.sty).",
      "groups": [
        {
          "id": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statversion-0",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatVersion",
              "title": "StatVersion (src/faststats-kernel.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewExpandableDocumentCommand \\StatVersion { } { 1.0.0 }\n\\NewExpandableDocumentCommand \\StatVersionDate { } { 2026-11-28 }\n\n\\cs_new:Npn \\__faststats_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__faststats_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_ver_code:w",
                  "targetId": "stat-compute-int-faststats-ver-code-w-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_require_version:n",
                  "targetId": "stat-compute-int-faststats-require-version-n-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{faststats}: \\textbf{\\StatVersion}",
              "previewLatex": "\\texttt{\\textbackslash StatVersion}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-cmd-statversiondate-1",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatVersionDate",
              "title": "StatVersionDate (src/faststats-kernel.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewExpandableDocumentCommand \\StatVersionDate { } { 2026-11-28 }\n\n\\cs_new:Npn \\__faststats_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__faststats_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatVersionDate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_ver_code:w",
                  "targetId": "stat-compute-int-faststats-ver-code-w-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_require_version:n",
                  "targetId": "stat-compute-int-faststats-require-version-n-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{faststats}: \\textbf{\\StatVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash StatVersionDate}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-cmd-statrequireversion-2",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatRequireVersion",
              "title": "StatRequireVersion (src/faststats-kernel.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewDocumentCommand \\StatRequireVersion { m }\n  { \\__faststats_require_version:n { #1 } }\n\n\\NewDocumentCommand \\StatSetup { m }\n  { \\keys_set:nn { faststats / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__faststats_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__faststats_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__faststats_locale_tl { #2 }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_require_version:n",
                  "targetId": "stat-compute-int-faststats-require-version-n-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_setup_restore:nnn",
                  "targetId": "stat-compute-int-faststats-setup-restore-nnn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatRequireVersion{1.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{1.0.0}: đạt (hiện tại \\textbf{\\StatVersion}).",
              "previewLatex": "\\texttt{\\textbackslash StatRequireVersion}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsetup-3",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatSetup",
              "title": "StatSetup (src/faststats-kernel.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewDocumentCommand \\StatSetup { m }\n  { \\keys_set:nn { faststats / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__faststats_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__faststats_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__faststats_locale_tl { #2 }\n    \\tl_gset:Nn \\g__faststats_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__faststats_setup_restore_pack:n #1",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSetup."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_setup_restore:nnn",
                  "targetId": "stat-compute-int-faststats-setup-restore-nnn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_setup_restore_pack:n",
                  "targetId": "stat-compute-int-faststats-setup-restore-pack-n-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatSetup{on-error=warning, locale=vi, backend=l3fp}\n\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTrung bình: \\(\\bar{x} = \\StatMean{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatSetup}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsetuppush-4",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatSetupPush",
              "title": "StatSetupPush (src/faststats-kernel.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewDocumentCommand \\StatSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__faststats_setup_stack_seq\n      {\n        { \\exp_not:V \\g__faststats_on_error_tl }\n        { \\exp_not:V \\g__faststats_locale_tl }\n        { \\exp_not:V \\g__faststats_backend_tl }\n      }\n  }\n\\NewDocumentCommand \\StatSetupPop { }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatSetupPush",
                "parameters": []
              },
              "exampleCode": "\\StatSetupPush\n\\StatSetup{on-error=silent, locale=en}\n\\StatSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{StatSetup}.",
              "previewLatex": "\\texttt{\\textbackslash StatSetupPush}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsetuppop-5",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatSetupPop",
              "title": "StatSetupPop (src/faststats-kernel.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewDocumentCommand \\StatSetupPop { }\n  {\n    \\seq_gpop_right:NNT \\g__faststats_setup_stack_seq \\l_tmpa_tl\n      { \\__faststats_setup_restore_pack:V \\l_tmpa_tl }\n  }\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSetupPop."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatSetupPop",
                "parameters": []
              },
              "exampleCode": "\\StatSetupPush\n\\StatSetup{locale=en}\n\\StatSetupPop\nNgăn xếp cấu hình \\texttt{StatSetup} đã được khôi phục.",
              "previewLatex": "\\texttt{\\textbackslash StatSetupPop}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-cmd-statclearworkspace-57",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatClearWorkspace",
              "title": "StatClearWorkspace (src/faststats-m1-lifecycle.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewDocumentCommand \\StatClearWorkspace { }\n  {\n    \\faststats_reset_all:n { keep_defaults }\n    \\seq_gclear:N \\g__faststats_scope_marks_seq\n  }\n\n\\NewDocumentCommand \\StatScopeBegin { }\n  {\n    \\seq_gput_right:Nx \\g__faststats_scope_marks_seq\n      { \\int_eval:n { \\seq_count:N \\g__faststats_registry_seq } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatClearWorkspace."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_reset_all:n",
                  "targetId": "stat-compute-int-faststats-reset-all-n-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatClearWorkspace\nĐã xóa toàn bộ workspace thống kê (số dataset: \\StatCountDatasets).",
              "previewLatex": "\\texttt{\\textbackslash StatClearWorkspace}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statscopebegin-58",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatScopeBegin",
              "title": "StatScopeBegin (src/faststats-m1-lifecycle.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewDocumentCommand \\StatScopeBegin { }\n  {\n    \\seq_gput_right:Nx \\g__faststats_scope_marks_seq\n      { \\int_eval:n { \\seq_count:N \\g__faststats_registry_seq } }\n  }\n\n\\NewDocumentCommand \\StatScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__faststats_scope_marks_seq \\l_tmpa_tl\n      {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatScopeBegin."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\StatScopeBegin\n\\StatCreateRaw{id=tmp_s, values={2,4,6}}\nTrong phạm vi: \\(\\bar{x} = \\StatMean{tmp_s}\\)\n\\StatScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash StatScopeBegin}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statscopeend-59",
              "groupId": "stat-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\StatScopeEnd",
              "title": "StatScopeEnd (src/faststats-m1-lifecycle.code.tex)",
              "summary": "0. Cấu hình, Phiên bản & Phạm vi (9 lệnh + 1 env)",
              "definition": "\\NewDocumentCommand \\StatScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__faststats_scope_marks_seq \\l_tmpa_tl\n      {\n        \\int_while_do:nNnn\n          { \\seq_count:N \\g__faststats_registry_seq } > { \\l_tmpa_tl }\n          {\n            \\seq_gpop_right:NNT \\g__faststats_registry_seq \\l_tmpb_tl\n              {\n                \\__faststats_free_dataset:V \\l_tmpb_tl",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatScopeEnd."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\StatScopeBegin\n\\StatCreateRaw{id=tmp_s, values={2,4,6}}\n\\StatScopeEnd\nĐã giải phóng dataset tạm trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash StatScopeEnd}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
          "name": "2. Khởi tạo Dữ liệu Rời rạc & Định danh",
          "description": "Nhóm lệnh 2. Khởi tạo Dữ liệu Rời rạc & Định danh thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statcreateraw-6",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRaw",
              "title": "StatCreateRaw (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateRaw { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\tl_if_empty:NT \\l__faststats_values_tl\n      { \\tl_set_eq:NN \\l__faststats_values_tl \\l__faststats_data_tl }\n    \\faststats_create_raw:VV \\l__faststats_id_tl \\l__faststats_values_tl\n  }\n\n% --- 2. \\StatCreateRawUnsorted ---\n\\cs_new_protected:Npn \\faststats_create_raw_unsorted:nn #1#2",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRaw."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_raw_unsorted:nn",
                  "targetId": "stat-compute-int-faststats-create-raw-unsorted-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRaw{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nSố phần tử: \\(n = \\StatN{toan10}\\), trung bình: \\(\\StatMean{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRaw}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterawunsorted-7",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRawUnsorted",
              "title": "StatCreateRawUnsorted (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateRawUnsorted { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\tl_if_empty:NT \\l__faststats_values_tl\n      { \\tl_set_eq:NN \\l__faststats_values_tl \\l__faststats_data_tl }\n    \\faststats_create_raw_unsorted:VV \\l__faststats_id_tl \\l__faststats_values_tl\n  }\n\n% --- 3. \\StatCreateRawRepeat ---\n\\cs_new_protected:Npn \\faststats_create_raw_repeat:nn #1#2",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRawUnsorted."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_raw_repeat:nn",
                  "targetId": "stat-compute-int-faststats-create-raw-repeat-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRawUnsorted{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRawUnsorted{id=z2, values={3,1,2}}\nSố phần tử: \\(n = \\StatN{z2}\\), giá trị đầu: \\(\\StatValAt{id=z2, index=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRawUnsorted}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterawrepeat-8",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRawRepeat",
              "title": "StatCreateRawRepeat (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateRawRepeat { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\tl_if_empty:NT \\l__faststats_data_tl\n      {\n        \\bool_if:nT { ! \\tl_if_empty_p:N \\l__faststats_a_tl && ! \\tl_if_empty_p:N \\l__faststats_n_tl }\n          { \\tl_set:Nx \\l__faststats_data_tl { \\l__faststats_n_tl * \\l__faststats_a_tl } }\n      }\n    \\faststats_create_raw_repeat:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRawRepeat."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRawRepeat{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRawRepeat{id=rep, data={6, 3*8, 2*7, 9, 10, 2}}\nSố phần tử: \\(n = \\StatN{rep}\\), trung bình: \\(\\StatMean{rep}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRawRepeat}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterepeat-9",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRepeat",
              "title": "StatCreateRepeat (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewCommandCopy \\StatCreateRepeat \\StatCreateRawRepeat\n\n% Tham chiếu định nghĩa gốc (src/faststats-m1-discrete.code.tex):\n\\NewDocumentCommand \\StatCreateRawRepeat { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\tl_if_empty:NT \\l__faststats_data_tl\n      {\n        \\bool_if:nT { ! \\tl_if_empty_p:N \\l__faststats_a_tl && ! \\tl_if_empty_p:N \\l__faststats_n_tl }\n          { \\tl_set:Nx \\l__faststats_data_tl { \\l__faststats_n_tl * \\l__faststats_a_tl } }\n      }\n    \\faststats_create_raw_repeat:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRepeat."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRepeat{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRepeat{id=rep_kv, a=5, n=4}\nSố phần tử: \\(n = \\StatN{rep_kv}\\), trung bình: \\(\\StatMean{rep_kv}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRepeat}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterawrange-10",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRawRange",
              "title": "StatCreateRawRange (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateRawRange { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_raw_range:VVVV \\l__faststats_id_tl \\l__faststats_a_tl \\l__faststats_b_tl \\l__faststats_step_tl\n  }\n\\NewCommandCopy \\StatCreateRange \\StatCreateRawRange\n\n% --- 5. \\StatCreateRawMatrix ---\n\\cs_new_protected:Npn \\faststats_create_raw_matrix:nn #1#2\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRawRange."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_raw_matrix:nn",
                  "targetId": "stat-compute-int-faststats-create-raw-matrix-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRawRange{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRawRange{id=z4, a=1, b=5, step=2}\nSố phần tử: \\(n = \\StatN{z4}\\), trung bình: \\(\\StatMean{z4}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRawRange}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterange-11",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRange",
              "title": "StatCreateRange (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewCommandCopy \\StatCreateRange \\StatCreateRawRange\n\n% Tham chiếu định nghĩa gốc (src/faststats-m1-discrete.code.tex):\n\\NewDocumentCommand \\StatCreateRawRange { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_raw_range:VVVV \\l__faststats_id_tl \\l__faststats_a_tl \\l__faststats_b_tl \\l__faststats_step_tl\n  }\n\\NewCommandCopy \\StatCreateRange \\StatCreateRawRange\n\n% --- 5. \\StatCreateRawMatrix ---\n\\cs_new_protected:Npn \\faststats_create_raw_matrix:nn #1#2\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRange."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_raw_matrix:nn",
                  "targetId": "stat-compute-int-faststats-create-raw-matrix-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRange{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRange{id=rng_a, a=2, b=10, step=2}\nSố phần tử: \\(n = \\StatN{rng_a}\\), trung bình: \\(\\StatMean{rng_a}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRange}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterawmatrix-12",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRawMatrix",
              "title": "StatCreateRawMatrix (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateRawMatrix { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_raw_matrix:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 1B: NẠP BẢNG TẦN SỐ RỜI RẠC (4 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRawMatrix."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRawMatrix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRawMatrix{id=mat, data={1, 2; 3, 4; 5}}\nSố phần tử: \\(n = \\StatN{mat}\\), trung bình: \\(\\StatMean{mat}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRawMatrix}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatefreq-13",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateFreq",
              "title": "StatCreateFreq (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateFreq { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_freq:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 7. \\StatCreateFreqLists ---\n\\cs_new_protected:Npn \\faststats_create_freq_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateFreq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_freq_lists:nnn",
                  "targetId": "stat-compute-int-faststats-create-freq-lists-nnn-19",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateFreq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateFreq{id=fr, data={{1/2}/4, {3/2}/6}}\nCỡ mẫu: \\(n = \\StatN{fr}\\), trung bình: \\(\\StatMean{fr}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateFreq}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatefreqlists-14",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateFreqLists",
              "title": "StatCreateFreqLists (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateFreqLists { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_freq_lists:VVV \\l__faststats_id_tl \\l__faststats_values_tl \\l__faststats_weights_tl\n  }\n\n% --- 8. \\StatCreateFreqTable ---\n\\cs_new_protected:Npn \\faststats_create_freq_table:nn #1#2\n  {\n    \\seq_set_split:Nnn \\l__faststats_tmpa_seq { ; } {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateFreqLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_freq_table:nn",
                  "targetId": "stat-compute-int-faststats-create-freq-table-nn-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateFreqLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateFreqLists{id=z7, values={1,2}, weights={2,3}}\nCỡ mẫu: \\(n = \\StatN{z7}\\), trung bình: \\(\\StatMean{z7}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateFreqLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatefreqtable-15",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateFreqTable",
              "title": "StatCreateFreqTable (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateFreqTable { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_freq_table:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 9. \\StatCreateFreqFromTally ---\n\\cs_new_protected:Npn \\faststats_create_freq_from_tally:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateFreqTable."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_freq_from_tally:nn",
                  "targetId": "stat-compute-int-faststats-create-freq-from-tally-nn-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateFreqTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateFreqTable{id=z8, data={1,2; 2,3}}\nCỡ mẫu: \\(n = \\StatN{z8}\\), trung bình: \\(\\StatMean{z8}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateFreqTable}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatefreqfromtally-16",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateFreqFromTally",
              "title": "StatCreateFreqFromTally (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateFreqFromTally { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_freq_from_tally:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\\NewCommandCopy \\StatCreateTally \\StatCreateFreqFromTally\n\n% ============================================================================\n% PHÂN NHÓM 1C: NẠP TỪ TẦN SỐ TƯƠNG ĐỐI & TÍCH LŨY (4 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateFreqFromTally."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateFreqFromTally{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateFreqFromTally{id=tally, data={38/|||, 39/|||||, 40/||}}\nCỡ mẫu: \\(n = \\StatN{tally}\\), mốt: \\(\\StatMode{tally}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateFreqFromTally}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatetally-17",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateTally",
              "title": "StatCreateTally (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewCommandCopy \\StatCreateTally \\StatCreateFreqFromTally\n\n% Tham chiếu định nghĩa gốc (src/faststats-m1-discrete.code.tex):\n\\NewDocumentCommand \\StatCreateFreqFromTally { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_freq_from_tally:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\\NewCommandCopy \\StatCreateTally \\StatCreateFreqFromTally\n\n% ============================================================================\n% PHÂN NHÓM 1C: NẠP TỪ TẦN SỐ TƯƠNG ĐỐI & TÍCH LŨY (4 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateTally."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateTally{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateTally{id=tly_a, data={7/|||, 8/|||||}}\nCỡ mẫu: \\(n = \\StatN{tly_a}\\), mốt: \\(\\StatMode{tly_a}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateTally}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterelfreq-18",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRelFreq",
              "title": "StatCreateRelFreq (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateRelFreq { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_rel_freq:VVV \\l__faststats_id_tl \\l__faststats_n_tl \\l__faststats_data_tl\n  }\n\n% --- 11. \\StatCreateRelFreqLists ---\n\\cs_new_protected:Npn \\faststats_create_rel_freq_lists:nnnn #1#2#3#4\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#3}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRelFreq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_rel_freq_lists:nnnn",
                  "targetId": "stat-compute-int-faststats-create-rel-freq-lists-nnnn-23",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRelFreq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRelFreq{id=rel, n=200, data={1/15\\%, 2/35\\%, 3/30\\%, 4/20\\%}}\nTần số tại mục 2: \\(\\StatFreqAt{id=rel, index=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRelFreq}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreaterelfreqlists-19",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateRelFreqLists",
              "title": "StatCreateRelFreqLists (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateRelFreqLists { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_rel_freq_lists:VVVV \\l__faststats_id_tl \\l__faststats_n_tl \\l__faststats_values_tl \\l__faststats_relweights_tl\n  }\n\n% --- 12. \\StatCreateCumFreq ---\n\\cs_new_protected:Npn \\faststats_create_cum_freq:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRelFreqLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_cum_freq:nn",
                  "targetId": "stat-compute-int-faststats-create-cum-freq-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRelFreqLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRelFreqLists{id=z11, n=10, values={1,2}, rel_weights={0.4,0.6}}\nCỡ mẫu: \\(n = \\StatN{z11}\\), trung bình: \\(\\StatMean{z11}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRelFreqLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatecumfreq-20",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateCumFreq",
              "title": "StatCreateCumFreq (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateCumFreq { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_cum_freq:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 13. \\StatCreateCumRelFreq ---\n\\cs_new_protected:Npn \\faststats_create_cum_rel_freq:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateCumFreq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_cum_rel_freq:nnn",
                  "targetId": "stat-compute-int-faststats-create-cum-rel-freq-nnn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateCumFreq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateCumFreq{id=cf, data={1/30, 2/100, 3/160, 4/200}}\nCỡ mẫu: \\(n = \\StatN{cf}\\), trung bình: \\(\\StatMean{cf}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateCumFreq}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatecumrelfreq-21",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateCumRelFreq",
              "title": "StatCreateCumRelFreq (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateCumRelFreq { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_cum_rel_freq:VVV \\l__faststats_id_tl \\l__faststats_n_tl \\l__faststats_data_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 1D: NẠP DỮ LIỆU PHÂN LOẠI / ĐỊNH TÍNH (3 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateCumRelFreq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateCumRelFreq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateCumRelFreq{id=z13, n=10, data={1/40\\%, 2/100\\%}}\nCỡ mẫu: \\(n = \\StatN{z13}\\), trung bình: \\(\\StatMean{z13}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateCumRelFreq}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatecategorical-22",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateCategorical",
              "title": "StatCreateCategorical (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateCategorical { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_categorical:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 15. \\StatCreateCategoricalLists ---\n\\cs_new_protected:Npn \\faststats_create_categorical_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateCategorical."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_categorical_lists:nnn",
                  "targetId": "stat-compute-int-faststats-create-categorical-lists-nnn-27",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateCategorical{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateCategorical{id=hoc_luc, data={Gioi/12, Kha/20, TB/8}}\nTổng số học sinh: \\(n = \\StatN{hoc_luc}\\), mốt: \\StatMode{hoc_luc}.",
              "previewLatex": "\\texttt{\\textbackslash StatCreateCategorical}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatecategoricallists-23",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateCategoricalLists",
              "title": "StatCreateCategoricalLists (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateCategoricalLists { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_categorical_lists:VVV \\l__faststats_id_tl \\l__faststats_labels_tl \\l__faststats_weights_tl\n  }\n\n% --- 16. \\StatCreateCategoricalRaw ---\n\\cs_new_protected:Npn \\faststats_create_categorical_raw:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateCategoricalLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_categorical_raw:nnn",
                  "targetId": "stat-compute-int-faststats-create-categorical-raw-nnn-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateCategoricalLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateCategoricalLists{id=z15, labels={A,B}, weights={2,3}}\nNhãn đầu: \\StatLabelAt{id=z15, index=1}, cỡ mẫu: \\(\\StatN{z15}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateCategoricalLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatecategoricalraw-24",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateCategoricalRaw",
              "title": "StatCreateCategoricalRaw (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewDocumentCommand \\StatCreateCategoricalRaw { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_categorical_raw:VVV \\l__faststats_id_tl \\l__faststats_items_tl \\l__faststats_sort_tl\n  }\n\\NewCommandCopy \\StatCreateVote \\StatCreateCategoricalRaw\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateCategoricalRaw."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateCategoricalRaw{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateCategoricalRaw{id=vote, items={B, A, C, A, B, A, D}, sort=freq_desc}\nỨng viên dẫn đầu: \\StatLabelAt{id=vote, index=1} (\\(\\StatFreqAt{id=vote, index=1}\\) phiếu).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateCategoricalRaw}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatevote-25",
              "groupId": "stat-compute-grp-2-khoi-tao-du-lieu-roi-rac-dinh-danh",
              "name": "\\StatCreateVote",
              "title": "StatCreateVote (src/faststats-m1-discrete.code.tex)",
              "summary": "M1.1 Rời rạc & Định danh (17 lệnh + 4 alias)",
              "definition": "\\NewCommandCopy \\StatCreateVote \\StatCreateCategoricalRaw\n\n% Tham chiếu định nghĩa gốc (src/faststats-m1-discrete.code.tex):\n\\NewDocumentCommand \\StatCreateCategoricalRaw { m }\n  {\n    \\__faststats_parse_discrete_kv:n {#1}\n    \\faststats_create_categorical_raw:VVV \\l__faststats_id_tl \\l__faststats_items_tl \\l__faststats_sort_tl\n  }\n\\NewCommandCopy \\StatCreateVote \\StatCreateCategoricalRaw\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateVote."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_discrete_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-discrete-kv-n-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateVote{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateVote{id=vote_a, items={B, A, A, C, A, B}, sort=alpha}\nNhãn đầu: \\StatLabelAt{id=vote_a, index=1}, cỡ mẫu: \\(\\StatN{vote_a}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateVote}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-discrete.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
          "name": "3. Khởi tạo Dữ liệu Ghép nhóm",
          "description": "Nhóm lệnh 3. Khởi tạo Dữ liệu Ghép nhóm thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statcreategrouped-26",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGrouped",
              "title": "StatCreateGrouped (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGrouped { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 2. \\StatCreateGroupedLists ---\n\\cs_new_protected:Npn \\faststats_create_grouped_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGrouped."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_lists:nnn",
                  "targetId": "stat-compute-int-faststats-create-grouped-lists-nnn-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGrouped{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nSố nhóm: \\(\\StatGroupCount{diem_thi}\\), trung bình: \\(\\StatMean{diem_thi}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGrouped}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedlists-27",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedLists",
              "title": "StatCreateGroupedLists (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedLists { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_lists:VVV \\l__faststats_id_tl \\l__faststats_intervals_tl \\l__faststats_weights_tl\n  }\n\n% --- 3. \\StatCreateGroupedTable ---\n\\cs_new_protected:Npn \\faststats_create_grouped_table:nn #1#2\n  {\n    \\regex_extract_once:nnNTF",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_table:nn",
                  "targetId": "stat-compute-int-faststats-create-grouped-table-nn-33",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedLists{id=g_lists, intervals={[5;6), [6;7), [7;8), [8;9), [9;10)}, weights={5, 12, 18, 10, 5}}\nTrung bình: \\(\\StatMean{g_lists}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedtable-28",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedTable",
              "title": "StatCreateGroupedTable (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedTable { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_table:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n\\cs_new:Npn \\__faststats_use_i_of_pair:n #1 { \\use_i:nn #1 }\n\\cs_generate_variant:Nn \\__faststats_use_i_of_pair:n { e }\n\n% --- 4. \\StatCreateGroupedMidpoints ---",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedTable."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_use_i_of_pair:n",
                  "targetId": "stat-compute-int-faststats-use-i-of-pair-n-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedTable{id=g_table, data={[5;6), [6;7), [7;8); 5, 12, 18}}\nTrung bình: \\(\\StatMean{g_table}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedTable}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedmidpoints-29",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedMidpoints",
              "title": "StatCreateGroupedMidpoints (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedMidpoints { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_midpoints:VVV \\l__faststats_id_tl \\l__faststats_data_tl \\l__faststats_width_tl\n  }\n\n% --- 5. \\StatCreateGroupedMidpointsLists ---\n\\cs_new_protected:Npn \\faststats_create_grouped_midpoints_lists:nnnn #1#2#3#4\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedMidpoints."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_midpoints_lists:nnnn",
                  "targetId": "stat-compute-int-faststats-create-grouped-midpoints-lists-nnnn-36",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedMidpoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedMidpoints{id=g_mid, data={5.5/5, 6.5/12, 7.5/18}, width=1}\nTrung bình: \\(\\StatMean{g_mid}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedMidpoints}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedmidpointslists-30",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedMidpointsLists",
              "title": "StatCreateGroupedMidpointsLists (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedMidpointsLists { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_midpoints_lists:VVVV\n      \\l__faststats_id_tl \\l__faststats_midpoints_tl \\l__faststats_weights_tl \\l__faststats_width_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 2B: KHỞI TẠO THEO MỐC RANH GIỚI & BƯỚC NHẢY (3 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedMidpointsLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedMidpointsLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedMidpointsLists{id=g_mid_lists, midpoints={5.5, 6.5, 7.5}, weights={5, 12, 18}}\nTrung bình: \\(\\StatMean{g_mid_lists}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedMidpointsLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupeduniform-31",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedUniform",
              "title": "StatCreateGroupedUniform (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedUniform { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_uniform:VVVVn\n      \\l__faststats_id_tl \\l__faststats_start_tl \\l__faststats_width_tl \\l__faststats_weights_tl { }\n  }\n\n% --- 7. \\StatCreateGroupedBounds ---\n\\cs_new_protected:Npn \\faststats_create_grouped_bounds:nnnn #1#2#3#4\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedUniform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_bounds:nnnn",
                  "targetId": "stat-compute-int-faststats-create-grouped-bounds-nnnn-38",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedUniform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedUniform{id=g_uniform, start=5, width=1, weights={5, 12, 18, 10, 5}}\nTrung bình: \\(\\StatMean{g_uniform}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedUniform}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedbounds-32",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedBounds",
              "title": "StatCreateGroupedBounds (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedBounds { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_bounds:VVVn\n      \\l__faststats_id_tl \\l__faststats_bounds_tl \\l__faststats_weights_tl { }\n  }\n\n% --- 8. \\StatCreateGroupedFromDiscreteBins ---\n\\cs_new_protected:Npn \\faststats_create_grouped_from_discrete_bins:nn #1#2\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedBounds."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_from_discrete_bins:nn",
                  "targetId": "stat-compute-int-faststats-create-grouped-from-discrete-bins-nn-39",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedBounds{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedBounds{id=g_bounds, bounds={5, 6, 7, 8, 9, 10}, weights={5, 12, 18, 10, 5}}\nTrung bình: \\(\\StatMean{g_bounds}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedBounds}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedfromdiscretebins-33",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedFromDiscreteBins",
              "title": "StatCreateGroupedFromDiscreteBins (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedFromDiscreteBins { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_from_discrete_bins:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 2C: TẦN SỐ TƯƠNG ĐỐI, TÍCH LŨY & MẬT ĐỘ (5 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedFromDiscreteBins."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedFromDiscreteBins{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedFromDiscreteBins{id=g_from_disc, data={1-5/4, 6-10/10, 11-15/6}}\nCỡ mẫu: \\(\\StatN{g_from_disc}\\), trung bình: \\(\\StatMean{g_from_disc}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedFromDiscreteBins}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedrelfreq-34",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedRelFreq",
              "title": "StatCreateGroupedRelFreq (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedRelFreq { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_rel_freq:VVV \\l__faststats_id_tl \\l__faststats_n_tl \\l__faststats_data_tl\n  }\n\n% --- 10. \\StatCreateGroupedRelFreqLists ---\n\\cs_new_protected:Npn \\faststats_create_grouped_rel_freq_lists:nnnn #1#2#3#4\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#3}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedRelFreq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_rel_freq_lists:nnnn",
                  "targetId": "stat-compute-int-faststats-create-grouped-rel-freq-lists-nnnn-41",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedRelFreq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedRelFreq{id=g_rel, n=50, data={[5;6)/10\\%, [6;7)/24\\%, [7;8)/36\\%, [8;9)/20\\%, [9;10)/10\\%}}\nTrung bình: \\(\\StatMean{g_rel}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedRelFreq}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedrelfreqlists-35",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedRelFreqLists",
              "title": "StatCreateGroupedRelFreqLists (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedRelFreqLists { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_rel_freq_lists:VVVV\n      \\l__faststats_id_tl \\l__faststats_n_tl \\l__faststats_intervals_tl \\l__faststats_relweights_tl\n  }\n\n% --- 11. \\StatCreateGroupedCumFreq ---\n\\cs_new_protected:Npn \\faststats_create_grouped_cum_freq:nn #1#2\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedRelFreqLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_cum_freq:nn",
                  "targetId": "stat-compute-int-faststats-create-grouped-cum-freq-nn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedRelFreqLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedRelFreqLists{id=g_rel_lists, intervals={[5;6), [6;7), [7;8)}, rel_weights={0.2, 0.5, 0.3}, n=50}\nTrung bình: \\(\\StatMean{g_rel_lists}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedRelFreqLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedcumfreq-36",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedCumFreq",
              "title": "StatCreateGroupedCumFreq (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedCumFreq { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_cum_freq:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 12. \\StatCreateGroupedCumFreqUpper ---\n\\cs_new_protected:Npn \\faststats_create_grouped_cum_freq_upper:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedCumFreq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_cum_freq_upper:nnn",
                  "targetId": "stat-compute-int-faststats-create-grouped-cum-freq-upper-nnn-43",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedCumFreq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedCumFreq{id=g_cum, data={[5;6)/5, [6;7)/17, [7;8)/35, [8;9)/45, [9;10)/50}}\nTrung bình: \\(\\StatMean{g_cum}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedCumFreq}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupedcumfrequpper-37",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedCumFreqUpper",
              "title": "StatCreateGroupedCumFreqUpper (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedCumFreqUpper { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_cum_freq_upper:VVV \\l__faststats_id_tl \\l__faststats_start_tl \\l__faststats_data_tl\n  }\n\n% --- 13. \\StatCreateGroupedDensity ---\n\\cs_new_protected:Npn \\faststats_create_grouped_density:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedCumFreqUpper."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_grouped_density:nn",
                  "targetId": "stat-compute-int-faststats-create-grouped-density-nn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedCumFreqUpper{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedCumFreqUpper{id=g_cum_up, start=5, data={6/5, 7/17, 8/35, 9/45, 10/50}}\nTrung bình: \\(\\StatMean{g_cum_up}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedCumFreqUpper}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategroupeddensity-38",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatCreateGroupedDensity",
              "title": "StatCreateGroupedDensity (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGroupedDensity { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_create_grouped_density:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 2D: TỰ ĐỘNG PHÂN NHÓM TỪ DỮ LIỆU RỜI RẠC (2 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGroupedDensity."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGroupedDensity{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedDensity{id=g_dens, data={[0;10)/2, [10;30)/3, [30;40)/2}}\nCỡ mẫu: \\(\\StatN{g_dens}\\), trung bình: \\(\\StatMean{g_dens}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGroupedDensity}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgroupraw-39",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatGroupRaw",
              "title": "StatGroupRaw (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatGroupRaw { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_group_raw:VVn \\l__faststats_new_id_tl \\l__faststats_src_id_tl { }\n  }\n\n% --- 15. \\StatGroupQuantiles ---\n\\cs_new_protected:Npn \\faststats_group_quantiles:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGroupRaw."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_group_quantiles:nnn",
                  "targetId": "stat-compute-int-faststats-group-quantiles-nnn-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGroupRaw{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatGroupRaw{new_id=g_from_raw, src_id=toan10, bins=3}\nSố nhóm: \\(\\StatGroupCount{g_from_raw}\\), trung bình: \\(\\StatMean{g_from_raw}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatGroupRaw}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgroupquantiles-40",
              "groupId": "stat-compute-grp-3-khoi-tao-du-lieu-ghep-nhom",
              "name": "\\StatGroupQuantiles",
              "title": "StatGroupQuantiles (src/faststats-m1-grouped.code.tex)",
              "summary": "M1.2 Ghép nhóm (15 lệnh)",
              "definition": "\\NewDocumentCommand \\StatGroupQuantiles { m }\n  {\n    \\__faststats_parse_grouped_kv:n {#1}\n    \\faststats_group_quantiles:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_q_tl\n  }\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGroupQuantiles."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_grouped_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-grouped-kv-n-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGroupQuantiles{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatGroupQuantiles{new_id=g_from_q, src_id=toan10, q=3}\nSố nhóm: \\(\\StatGroupCount{g_from_q}\\), trung bình: \\(\\StatMean{g_from_q}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatGroupQuantiles}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-grouped.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
          "name": "4. Biến Ngẫu nhiên, Chuỗi Thời gian & Đa chiều",
          "description": "Nhóm lệnh 4. Biến Ngẫu nhiên, Chuỗi Thời gian & Đa chiều thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statcreaterv-79",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateRV",
              "title": "StatCreateRV (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateRV { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_rv:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 2. \\StatCreateRVLists ---\n\\cs_new_protected:Npn \\faststats_create_rv_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_pm_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRV."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_rv_lists:nnn",
                  "targetId": "stat-compute-int-faststats-create-rv-lists-nnn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRV{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\nKỳ vọng: \\(E(X) = \\StatExpected{rv_x}\\), phương sai: \\(V(X) = \\StatVariance{rv_x}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRV}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatervlists-80",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateRVLists",
              "title": "StatCreateRVLists (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateRVLists { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_rv_lists:VVV \\l__faststats_id_tl \\l__faststats_values_tl \\l__faststats_probs_tl\n  }\n\n% --- 3. \\StatCreateRVTable ---\n\\cs_new_protected:Npn \\faststats_create_rv_table:nn #1#2\n  {\n    \\seq_set_split:Nnn \\l__faststats_tmpa_seq { ; } {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRVLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_rv_table:nn",
                  "targetId": "stat-compute-int-faststats-create-rv-table-nn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRVLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVLists{id=rv_l, values={0, 1, 2}, probs={0.2, 0.5, 0.3}}\nKỳ vọng: \\(E(X) = \\StatExpected{rv_l}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRVLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatervtable-81",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateRVTable",
              "title": "StatCreateRVTable (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateRVTable { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_rv_table:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 4. \\StatCreateRVAutoLast ---\n\\cs_new_protected:Npn \\faststats_create_rv_auto_last:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRVTable."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_rv_auto_last:nn",
                  "targetId": "stat-compute-int-faststats-create-rv-auto-last-nn-90",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRVTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVTable{id=rv_t, data={0, 1, 2; 0.2, 0.5, 0.3}}\nKỳ vọng: \\(E(X) = \\StatExpected{rv_t}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRVTable}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatervautolast-82",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateRVAutoLast",
              "title": "StatCreateRVAutoLast (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateRVAutoLast { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_rv_auto_last:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 5. \\StatCreateRVCumDist ---\n\\cs_new_protected:Npn \\faststats_create_rv_cum_dist:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRVAutoLast."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_rv_cum_dist:nn",
                  "targetId": "stat-compute-int-faststats-create-rv-cum-dist-nn-91",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRVAutoLast{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVAutoLast{id=rv_auto, data={0/0.15, 1/0.3, 2/0.3, 3/?}}\nKỳ vọng: \\(E(X) = \\StatExpected{rv_auto}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRVAutoLast}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatervcumdist-83",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateRVCumDist",
              "title": "StatCreateRVCumDist (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateRVCumDist { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_rv_cum_dist:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 3B: PHÂN PHỐI XÁC SUẤT LÝ THUYẾT KINH ĐIỂN (5 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateRVCumDist."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateRVCumDist{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVCumDist{id=rv_cdf, data={1/0.2, 2/0.7, 3/1.0}}\nKỳ vọng: \\(E(X) = \\StatExpected{rv_cdf}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateRVCumDist}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatebinomial-84",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateBinomial",
              "title": "StatCreateBinomial (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateBinomial { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_binomial:VVV \\l__faststats_id_tl \\l__faststats_n_tl \\l__faststats_p_tl\n  }\n\n% --- 7. \\StatCreateBernoulli ---\n\\cs_new_protected:Npn \\faststats_create_bernoulli:nn #1#2\n  {\n    \\__faststats_eval_fp:nN {#2} \\l__faststats_tmpa_fp",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateBinomial."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_bernoulli:nn",
                  "targetId": "stat-compute-int-faststats-create-bernoulli-nn-92",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_eval_fp:nN",
                  "targetId": "stat-compute-int-faststats-eval-fp-nn-209",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateBinomial{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBinomial{id=binom, n=5, p=0.8}\nKỳ vọng nhị thức: \\(E(X) = \\StatExpected{binom}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateBinomial}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatebernoulli-85",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateBernoulli",
              "title": "StatCreateBernoulli (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateBernoulli { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_bernoulli:VV \\l__faststats_id_tl \\l__faststats_p_tl\n  }\n\n% --- 8. \\StatCreateHypergeometric ---\n\\cs_new_protected:Npn \\faststats_create_hypergeometric:nnnn #1#2#3#4\n  {\n    \\int_set:Nn \\l__faststats_tmpa_int { \\fp_to_int:n {#2} } % N",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateBernoulli."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_hypergeometric:nnnn",
                  "targetId": "stat-compute-int-faststats-create-hypergeometric-nnnn-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateBernoulli{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBernoulli{id=bern, p=0.3}\nKỳ vọng Bernoulli: \\(E(X) = \\StatExpected{bern}\\), phương sai: \\(\\StatVariance{bern}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateBernoulli}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatehypergeometric-86",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateHypergeometric",
              "title": "StatCreateHypergeometric (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateHypergeometric { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_hypergeometric:VVVV\n      \\l__faststats_id_tl \\l__faststats_N_cap_tl \\l__faststats_K_cap_tl \\l__faststats_n_tl\n  }\n\n% --- 9. \\StatCreateDiscreteUniform ---\n\\cs_new_protected:Npn \\faststats_create_discrete_uniform:nnnn #1#2#3#4\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateHypergeometric."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_discrete_uniform:nnnn",
                  "targetId": "stat-compute-int-faststats-create-discrete-uniform-nnnn-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateHypergeometric{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateHypergeometric{id=hyper, N=10, K=4, n=3}\nKỳ vọng siêu bội: \\(E(X) = \\StatExpected{hyper}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateHypergeometric}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatediscreteuniform-87",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateDiscreteUniform",
              "title": "StatCreateDiscreteUniform (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateDiscreteUniform { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_discrete_uniform:VVVV\n      \\l__faststats_id_tl \\l__faststats_a_tl \\l__faststats_b_tl \\l__faststats_step_tl\n  }\n\n% --- 10. \\StatCreateGeometricTruncated ---\n\\cs_new_protected:Npn \\faststats_create_geometric_truncated:nnnn #1#2#3#4\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateDiscreteUniform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_geometric_truncated:nnnn",
                  "targetId": "stat-compute-int-faststats-create-geometric-truncated-nnnn-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateDiscreteUniform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateDiscreteUniform{id=dunif, a=1, b=6, step=1}\nKỳ vọng đều rời rạc: \\(E(X) = \\StatExpected{dunif}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateDiscreteUniform}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreategeometrictruncated-88",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateGeometricTruncated",
              "title": "StatCreateGeometricTruncated (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateGeometricTruncated { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_geometric_truncated:VVVV\n      \\l__faststats_id_tl \\l__faststats_p_tl \\l__faststats_max_trials_tl \\l__faststats_overflow_mode_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 3C: CHUỖI THỜI GIAN & ĐA CHUỖI (3 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateGeometricTruncated."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateGeometricTruncated{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGeometricTruncated{id=geom_abs, p=0.5, max_trials=4, overflow_mode=absorb}\nKỳ vọng: \\(E(X) = \\StatExpected{geom_abs}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateGeometricTruncated}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreateseries-89",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateSeries",
              "title": "StatCreateSeries (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateSeries { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_series:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 12. \\StatCreateSeriesLists ---\n\\cs_new_protected:Npn \\faststats_create_series_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_pm_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateSeries."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_series_lists:nnn",
                  "targetId": "stat-compute-int-faststats-create-series-lists-nnn-96",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateSeries{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateSeries{id=dt, data={2022/100, 2023/120, 2024/144}}\nCAGR: \\(\\StatCAGR{dt}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateSeries}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreateserieslists-90",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateSeriesLists",
              "title": "StatCreateSeriesLists (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateSeriesLists { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_series_lists:VVV \\l__faststats_id_tl \\l__faststats_labels_tl \\l__faststats_values_tl\n  }\n\n% --- 13. \\StatCreateMultiSeries ---\n\\tl_new:N \\l__faststats_ms_id_tl\n\\int_new:N \\l__faststats_ms_k_int\n\\clist_new:N \\l__faststats_ms_names_clist",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateSeriesLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateSeriesLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateSeriesLists{id=ser_l, labels={2022, 2023, 2024}, values={100, 120, 144}}\nCAGR: \\(\\StatCAGR{ser_l}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateSeriesLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatemultiseries-91",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateMultiSeries",
              "title": "StatCreateMultiSeries (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateMultiSeries { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_multi_series:VVV \\l__faststats_id_tl \\l__faststats_labels_tl \\l__faststats_series_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 3D: DỮ LIỆU HAI CHIỀU, TƯƠNG QUAN & BẢNG CHÉO (4 CONSTRUCTORS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateMultiSeries."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateMultiSeries{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateMultiSeries{id=ms1, labels={2022, 2023, 2024}, series={A={10, 20, 30}, B={5, 15, 25}}}\nSố chuỗi: \\(\\StatGroupCount{ms1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateMultiSeries}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatebivariate-92",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateBivariate",
              "title": "StatCreateBivariate (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateBivariate { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_bivariate:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 15. \\StatCreateBivariateLists ---\n\\cs_new_protected:Npn \\faststats_create_bivariate_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_pm_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateBivariate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_bivariate_lists:nnn",
                  "targetId": "stat-compute-int-faststats-create-bivariate-lists-nnn-97",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateBivariate{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nHệ số tương quan: \\(r = \\StatPearsonR{reg}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateBivariate}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatebivariatelists-93",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateBivariateLists",
              "title": "StatCreateBivariateLists (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateBivariateLists { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_bivariate_lists:VVV \\l__faststats_id_tl \\l__faststats_x_tl \\l__faststats_y_tl\n  }\n\n% --- 16. \\StatCreateBivariateWeighted ---\n\\cs_new_protected:Npn \\faststats_create_bivariate_weighted:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateBivariateLists."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_bivariate_weighted:nn",
                  "targetId": "stat-compute-int-faststats-create-bivariate-weighted-nn-98",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateBivariateLists{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariateLists{id=biv_l, x={1, 2, 3, 4}, y={2, 4, 5, 7}}\nHệ số tương quan: \\(r = \\StatPearsonR{biv_l}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateBivariateLists}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatebivariateweighted-94",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateBivariateWeighted",
              "title": "StatCreateBivariateWeighted (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateBivariateWeighted { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_bivariate_weighted:VV \\l__faststats_id_tl \\l__faststats_data_tl\n  }\n\n% --- 17. \\StatCreateContingency ---\n\\cs_new_protected:Npn \\faststats_create_contingency:nnnn #1#2#3#4\n  {\n    \\bool_if:nTF { \\tl_if_blank_p:n {#2} || \\tl_if_blank_p:n {#3} || \\tl_if_blank_p:n {#4} }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateBivariateWeighted."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_create_contingency:nnnn",
                  "targetId": "stat-compute-int-faststats-create-contingency-nnnn-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateBivariateWeighted{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariateWeighted{id=biv_w, data={1/2/2, 2/4/3, 3/5/1}}\nHệ số góc: \\(\\StatRegSlope{biv_w}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateBivariateWeighted}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcreatecontingency-95",
              "groupId": "stat-compute-grp-4-bien-ngau-nhien-chuoi-thoi-gian-da-chieu",
              "name": "\\StatCreateContingency",
              "title": "StatCreateContingency (src/faststats-m1-probmult.code.tex)",
              "summary": "M1.3 BNN, Chuỗi & Đa chiều (17 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCreateContingency { m }\n  {\n    \\__faststats_parse_probmult_kv:n {#1}\n    \\faststats_create_contingency:VVVV\n      \\l__faststats_id_tl \\l__faststats_rows_tl \\l__faststats_cols_tl \\l__faststats_data_tl\n  }\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCreateContingency."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_probmult_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-probmult-kv-n-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCreateContingency{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\nChi-bình phương: \\(\\chi^2 = \\StatChiSquare{ct}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCreateContingency}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-probmult.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
          "name": "5. Biến đổi, Lọc, Gộp & Đại số Dữ liệu",
          "description": "Nhóm lệnh 5. Biến đổi, Lọc, Gộp & Đại số Dữ liệu thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-stattransformlinear-96",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatTransformLinear",
              "title": "StatTransformLinear (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatTransformLinear { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_transform_linear:VVVV\n      \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_a_tl \\l__faststats_b_tl\n  }\n\n% --- 2. \\StatStandardize ---\n\\cs_new_protected:Npn \\faststats_standardize:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatTransformLinear."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_standardize:nnn",
                  "targetId": "stat-compute-int-faststats-standardize-nnn-102",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatTransformLinear{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatTransformLinear{new_id=g_lin, src_id=toan10, a=2, b=1}\nTrung bình mới: \\(\\StatMean{g_lin}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatTransformLinear}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statstandardize-97",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatStandardize",
              "title": "StatStandardize (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatStandardize { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_standardize:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_mode_tl\n  }\n\n% --- 3. \\StatCenter ---\n\\cs_new_protected:Npn \\faststats_center:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatStandardize."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_center:nn",
                  "targetId": "stat-compute-int-faststats-center-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatStandardize{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatStandardize{new_id=g_z, src_id=toan10, mode=pop}\nĐộ lệch chuẩn sau chuẩn hóa: \\(\\StatSDPop{g_z}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatStandardize}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcenter-98",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatCenter",
              "title": "StatCenter (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatCenter { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_center:VV \\l__faststats_new_id_tl \\l__faststats_src_id_tl\n  }\n\n% --- 4. \\StatScaleMinMax ---\n\\cs_new_protected:Npn \\faststats_scale_minmax:nnnn #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCenter."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_scale_minmax:nnnn",
                  "targetId": "stat-compute-int-faststats-scale-minmax-nnnn-104",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCenter{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCenter{new_id=g_c, src_id=toan10}\nTrung bình sau quy tâm: \\(\\StatMean{g_c}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCenter}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statscaleminmax-99",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatScaleMinMax",
              "title": "StatScaleMinMax (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatScaleMinMax { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_scale_minmax:VVVV\n      \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_min_tl \\l__faststats_max_tl\n  }\n\n% --- 5. \\StatTransformMap ---\n\\cs_new_protected:Npn \\faststats_transform_map:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatScaleMinMax."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_transform_map:nnn",
                  "targetId": "stat-compute-int-faststats-transform-map-nnn-105",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatScaleMinMax{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatScaleMinMax{new_id=g_mm, src_id=toan10, min=0, max=10}\nMin = \\(\\StatMin{g_mm}\\), Max = \\(\\StatMax{g_mm}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatScaleMinMax}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-stattransformmap-100",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatTransformMap",
              "title": "StatTransformMap (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatTransformMap { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_transform_map:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_expr_tl\n  }\n\n% --- 6. \\StatNormalizeWeights ---\n\\cs_new_protected:Npn \\faststats_normalize_weights:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatTransformMap."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_normalize_weights:nnn",
                  "targetId": "stat-compute-int-faststats-normalize-weights-nnn-106",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatTransformMap{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\n\\StatTransformMap{new_id=rv_sq, src_id=rv_x, expr={x^2}}\nKỳ vọng \\(E(X^2) = \\StatExpected{rv_sq}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatTransformMap}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statnormalizeweights-101",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatNormalizeWeights",
              "title": "StatNormalizeWeights (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatNormalizeWeights { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_normalize_weights:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_target_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 4B: LỌC, LOẠI BỎ NGOẠI LỆ & CẮT LÁT (5 OPERATIONS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatNormalizeWeights."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatNormalizeWeights{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatNormalizeWeights{new_id=norm_t, src_id=toan10, target=100}\nTổng trọng số chuẩn hóa: \\(\\StatN{norm_t}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatNormalizeWeights}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statfilter-102",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatFilter",
              "title": "StatFilter (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatFilter { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_filter:VVVe \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_where_tl\n      { \\bool_if:NTF \\l__faststats_normalize_bool { true } { false } }\n  }\n\n% --- 8. \\StatTrimOutliers ---\n\\cs_new_protected:Npn \\faststats_trim_outliers:nnnn #1#2#3#4\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatFilter."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_trim_outliers:nnnn",
                  "targetId": "stat-compute-int-faststats-trim-outliers-nnnn-107",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatFilter{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatFilter{new_id=toan10_hi, src_id=toan10, where={val >= 8}}\nSố phần tử \\(\\ge 8\\): \\(\\StatN{toan10_hi}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatFilter}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-stattrimoutliers-103",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatTrimOutliers",
              "title": "StatTrimOutliers (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatTrimOutliers { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_trim_outliers:VVVV\n      \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_method_tl \\l__faststats_threshold_tl\n  }\n\n% --- 9. \\StatTrimPercent ---\n\\cs_new_protected:Npn \\faststats_trim_percent:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatTrimOutliers."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_trim_percent:nnn",
                  "targetId": "stat-compute-int-faststats-trim-percent-nnn-108",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatTrimOutliers{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatTrimOutliers{new_id=toan10_clean, src_id=toan10, method=iqr, threshold=1.5}\nCỡ mẫu sau lọc: \\(\\StatN{toan10_clean}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatTrimOutliers}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-stattrimpercent-104",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatTrimPercent",
              "title": "StatTrimPercent (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatTrimPercent { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_trim_percent:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_alpha_tl\n  }\n\n% --- 10. \\StatSlice ---\n\\cs_new_protected:Npn \\faststats_slice:nnnnnn #1#2#3#4#5#6\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatTrimPercent."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_slice:nnnnnn",
                  "targetId": "stat-compute-int-faststats-slice-nnnnnn-109",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatTrimPercent{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatTrimPercent{new_id=toan10_tp, src_id=toan10, alpha=0.2}\nCỡ mẫu sau cắt: \\(\\StatN{toan10_tp}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatTrimPercent}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statslice-105",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatSlice",
              "title": "StatSlice (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatSlice { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_slice:VVVVVe\n      \\l__faststats_new_id_tl \\l__faststats_src_id_tl\n      \\l__faststats_start_tl \\l__faststats_end_tl \\l__faststats_mode_tl\n      { \\bool_if:NTF \\l__faststats_normalize_bool { true } { false } }\n  }\n\n% --- 11. \\StatTopK ---",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSlice."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSlice{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\n\\StatSlice{new_id=rv_slice, src_id=rv_x, start=0, end=1, mode=value, normalize=true}\nKỳ vọng trên lát cắt: \\(\\StatExpected{rv_slice}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatSlice}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-stattopk-106",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatTopK",
              "title": "StatTopK (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatTopK { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_top_k:VVVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_k_tl \\l__faststats_mode_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 4C: TỔ HỢP, NỐI & PHÉP TOÁN TẬP HỢP NHIỀU DATASET (5 OPERATIONS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatTopK."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatTopK{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatTopK{new_id=top2, src_id=toan10, k=2, mode=most_freq}\nSố nhóm top-2: \\(\\StatGroupCount{top2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatTopK}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmerge-107",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatMerge",
              "title": "StatMerge (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMerge { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_merge:VV \\l__faststats_new_id_tl \\l__faststats_ids_tl\n  }\n\n% --- 13. \\StatAppend ---\n\\cs_new_protected:Npn \\faststats_append:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMerge."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_append:nn",
                  "targetId": "stat-compute-int-faststats-append-nn-110",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMerge{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateRaw{id=lopB, values={6, 7, 8, 9}}\n\\StatMerge{new_id=khoi10, ids={toan10, lopB}}\nTổng cỡ mẫu gộp: \\(\\StatN{khoi10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatMerge}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statappend-108",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatAppend",
              "title": "StatAppend (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatAppend { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_append:VV \\l__faststats_id_tl \\l__faststats_items_tl\n  }\n\n% --- 14. \\StatConcatSeries ---\n\\cs_new_protected:Npn \\faststats_concat_series:nn #1#2\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tr_c_seq {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatAppend."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_concat_series:nn",
                  "targetId": "stat-compute-int-faststats-concat-series-nn-111",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatAppend{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatAppend{id=toan10, items={8, 9}}\nCỡ mẫu sau thêm: \\(\\StatN{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatAppend}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statconcatseries-109",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatConcatSeries",
              "title": "StatConcatSeries (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatConcatSeries { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_concat_series:VV \\l__faststats_new_id_tl \\l__faststats_ids_tl\n  }\n\n% --- 15. \\StatZipBivariate ---\n\\cs_new_protected:Npn \\__faststats_extract_1d_list:nN #1#2\n  {\n    \\seq_clear:N #2",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatConcatSeries."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatConcatSeries{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateSeries{id=s1, data={2021/10, 2022/20}}\n\\StatCreateSeries{id=s2, data={2023/30, 2024/40}}\n\\StatConcatSeries{new_id=s_all, ids={s1, s2}}\nSố mốc thời gian: \\(\\StatN{s_all}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatConcatSeries}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statzipbivariate-110",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatZipBivariate",
              "title": "StatZipBivariate (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatZipBivariate { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_zip_bivariate:VVV \\l__faststats_new_id_tl \\l__faststats_x_id_tl \\l__faststats_y_id_tl\n  }\n\n% --- 16. \\StatConvolutionRV ---\n\\cs_new_protected:Npn \\faststats_convolution_rv:nnn #1#2#3\n  {\n    \\bool_if:nT { \\__faststats_assert_exists:nTF {#2} { \\c_true_bool } { \\c_false_bool } && \\__faststats_assert_exists:nTF {#3} { \\c_true_bool } { \\c_false_bool } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatZipBivariate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_convolution_rv:nnn",
                  "targetId": "stat-compute-int-faststats-convolution-rv-nnn-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatZipBivariate{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateSeries{id=s1, data={1/10, 2/20}}\n\\StatCreateSeries{id=s2, data={1/30, 2/40}}\n\\StatZipBivariate{new_id=s_biv, x_id=s1, y_id=s2}\nTương quan: \\(\\StatPearsonR{s_biv}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatZipBivariate}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statconvolutionrv-111",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatConvolutionRV",
              "title": "StatConvolutionRV (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatConvolutionRV { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_convolution_rv:VVV \\l__faststats_new_id_tl \\l__faststats_id_one_tl \\l__faststats_id_two_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 4D: CHUYỂN ĐỔI CẤU TRÚC & MỨC ĐỘ CHI TIẾT (4 OPERATIONS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatConvolutionRV."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatConvolutionRV{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\n\\StatConvolutionRV{new_id=rv_sum, id1=rv_x, id2=rv_x}\nKỳ vọng tổng: \\(\\StatExpected{rv_sum}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatConvolutionRV}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statrebin-112",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatRebin",
              "title": "StatRebin (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatRebin { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_rebin:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_spec_tl\n  }\n\n% --- 18. \\StatDiscretize ---\n\\cs_new_protected:Npn \\faststats_discretize:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatRebin."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_discretize:nnn",
                  "targetId": "stat-compute-int-faststats-discretize-nnn-113",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatRebin{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGroupedBounds{id=d6, bounds={1,2,3,4,5,6,7}, weights={2,3,4,5,3,1}}\n\\StatRebin{new_id=d3, src_id=d6, spec={2, 2, 2}}\nSố nhóm mới: \\(\\StatGroupCount{d3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatRebin}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdiscretize-113",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatDiscretize",
              "title": "StatDiscretize (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatDiscretize { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_discretize:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_precision_tl\n  }\n\n% --- 19. \\StatExpandToRaw ---\n\\cs_new_protected:Npn \\faststats_expand_to_raw:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDiscretize."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_expand_to_raw:nn",
                  "targetId": "stat-compute-int-faststats-expand-to-raw-nn-114",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDiscretize{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatDiscretize{new_id=diem_disc, src_id=diem_thi, precision=1}\nTrung bình sau rời rạc hóa: \\(\\StatMean{diem_disc}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatDiscretize}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexpandtoraw-114",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatExpandToRaw",
              "title": "StatExpandToRaw (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatExpandToRaw { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_expand_to_raw:VV \\l__faststats_new_id_tl \\l__faststats_src_id_tl\n  }\n\n% --- 20. \\StatSort ---\n\\cs_new_protected:Npn \\faststats_sort:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExpandToRaw."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_sort:nnn",
                  "targetId": "stat-compute-int-faststats-sort-nnn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExpandToRaw{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateFreqLists{id=fr1, values={5, 7, 9}, weights={2, 3, 1}}\n\\StatExpandToRaw{new_id=raw1, src_id=fr1}\nCỡ mẫu thô: \\(\\StatN{raw1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExpandToRaw}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsort-115",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatSort",
              "title": "StatSort (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatSort { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_sort:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_by_tl\n  }\n\n% ============================================================================\n% PHÂN NHÓM 4E: TRÍCH XUẤT CHIỀU & CHIẾU DỮ LIỆU ĐA BIẾN (4 OPERATIONS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSort."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSort{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatSort{new_id=toan10_sorted, src_id=toan10, by=val_desc}\nGiá trị lớn nhất sau sắp xếp: \\(\\StatValAt{id=toan10_sorted, index=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatSort}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statextractaxis-116",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatExtractAxis",
              "title": "StatExtractAxis (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatExtractAxis { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_extract_axis:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_axis_tl\n  }\n\n% --- 22. \\StatExtractSeries ---\n\\cs_new_protected:Npn \\faststats_extract_series:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExtractAxis."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_extract_series:nnn",
                  "targetId": "stat-compute-int-faststats-extract-series-nnn-116",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExtractAxis{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\n\\StatExtractAxis{new_id=reg_y, src_id=reg, axis=y}\nTrung bình trục \\(y\\): \\(\\StatMean{reg_y}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExtractAxis}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statextractseries-117",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatExtractSeries",
              "title": "StatExtractSeries (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatExtractSeries { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_extract_series:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_series_tl\n  }\n\n% --- 23. \\StatMarginalize ---\n\\cs_new_protected:Npn \\faststats_marginalize:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExtractSeries."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_marginalize:nnn",
                  "targetId": "stat-compute-int-faststats-marginalize-nnn-117",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExtractSeries{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateMultiSeries{id=ms1, labels={2022, 2023, 2024}, series={A={10, 20, 30}, B={5, 15, 25}}}\n\\StatExtractSeries{new_id=ms_a, src_id=ms1, series=A}\nCỡ mẫu chuỗi A: \\(\\StatN{ms_a}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExtractSeries}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmarginalize-118",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatMarginalize",
              "title": "StatMarginalize (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMarginalize { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_marginalize:VVV \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_dim_tl\n  }\n\n% --- 24. \\StatConditionalSlice ---\n\\cs_new_protected:Npn \\faststats_conditional_slice:nnnnn #1#2#3#4#5\n  {\n    \\__faststats_assert_exists:nTF {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMarginalize."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_conditional_slice:nnnnn",
                  "targetId": "stat-compute-int-faststats-conditional-slice-nnnnn-118",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMarginalize{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\n\\StatMarginalize{new_id=m_row, src_id=ct, dim=row}\nTổng biên hàng: \\(\\StatN{m_row}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatMarginalize}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-cmd-statconditionalslice-119",
              "groupId": "stat-compute-grp-5-bien-doi-loc-gop-dai-so-du-lieu",
              "name": "\\StatConditionalSlice",
              "title": "StatConditionalSlice (src/faststats-m1-transform.code.tex)",
              "summary": "M1.4 Biến đổi & Đại số (24 lệnh)",
              "definition": "\\NewDocumentCommand \\StatConditionalSlice { m }\n  {\n    \\__faststats_parse_transform_kv:n {#1}\n    \\faststats_conditional_slice:VVVVe\n      \\l__faststats_new_id_tl \\l__faststats_src_id_tl \\l__faststats_dim_tl \\l__faststats_at_tl\n      { \\bool_if:NTF \\l__faststats_normalize_bool { true } { false } }\n  }\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatConditionalSlice."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_transform_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-transform-kv-n-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatConditionalSlice{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\n\\StatConditionalSlice{new_id=cond_nam, src_id=ct, dim=row, at=Nam, normalize=true}\nSố phần tử lát cắt: \\(\\StatGroupCount{cond_nam}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatConditionalSlice}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-transform.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
          "name": "6. Vòng đời Dataset, Siêu dữ liệu & Kiểm định",
          "description": "Nhóm lệnh 6. Vòng đời Dataset, Siêu dữ liệu & Kiểm định thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statinitempty-41",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatInitEmpty",
              "title": "StatInitEmpty (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatInitEmpty { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_set:Nn \\l__faststats_type_tl { raw }\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / init_empty } \\l__faststats_tmpa_tl\n    \\faststats_init_empty:VV \\l__faststats_id_tl \\l__faststats_type_tl\n  }\n\\cs_generate_variant:Nn \\faststats_init_empty:nn { VV }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatInitEmpty."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_init_empty:nn",
                  "targetId": "stat-compute-int-faststats-init-empty-nn-48",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatInitEmpty{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatInitEmpty{id=d1, type=raw}\nLoại dataset \\texttt{d1}: \\texttt{\\StatGetType{d1}}.",
              "previewLatex": "\\texttt{\\textbackslash StatInitEmpty}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsetmeta-42",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatSetMeta",
              "title": "StatSetMeta (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatSetMeta { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\prop_clear:N \\l__faststats_meta_updates_prop\n    \\bool_set_false:N \\l__faststats_need_rebuild_bool\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / meta } \\l__faststats_tmpa_tl\n    \\tl_if_empty:NTF \\l__faststats_id_tl\n      { \\msg_error:nnnn { faststats } { missing-required-key } { id } { StatSetMeta } }\n      {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSetMeta."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSetMeta{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatSetMeta{id=toan10, round=2, unit={diem}, title={Diem Toan}}\nĐơn vị: \\texttt{\\StatGetMeta{id=toan10, key=unit}}.",
              "previewLatex": "\\texttt{\\textbackslash StatSetMeta}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statconfig-43",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatConfig",
              "title": "StatConfig (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewCommandCopy \\StatConfig \\StatSetMeta\n\n% Tham chiếu định nghĩa gốc (src/faststats-m1-lifecycle.code.tex):\n\\NewDocumentCommand \\StatSetMeta { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\prop_clear:N \\l__faststats_meta_updates_prop\n    \\bool_set_false:N \\l__faststats_need_rebuild_bool\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / meta } \\l__faststats_tmpa_tl\n    \\tl_if_empty:NTF \\l__faststats_id_tl\n      { \\msg_error:nnnn { faststats } { missing-required-key } { id } { StatSetMeta } }\n      {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatConfig."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatConfig{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatConfig{id=toan10, round=2}\nĐộ chính xác làm tròn: \\(\\StatGetMeta{id=toan10, key=round}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatConfig}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsetdefaultmeta-44",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatSetDefaultMeta",
              "title": "StatSetDefaultMeta (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatSetDefaultMeta { m }\n  {\n    \\faststats_set_default_meta:n {#1}\n  }\n\n% --- 3. \\StatGetMeta (★ EXPANDABLE) ---\n\\cs_new:Npn \\faststats_get_meta:nnn #1#2#3\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSetDefaultMeta."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_set_default_meta:n",
                  "targetId": "stat-compute-int-faststats-set-default-meta-n-50",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_meta:nnn",
                  "targetId": "stat-compute-int-faststats-get-meta-nnn-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSetDefaultMeta{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatSetDefaultMeta{round=3, quantile_method=inclusive}\n\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTrung bình (làm tròn 3): \\(\\StatMean{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatSetDefaultMeta}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgetmeta-45",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatGetMeta",
              "title": "StatGetMeta (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatGetMeta { m }\n  {\n    \\__faststats_get_meta_kv:eee\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { key } { } }\n      { \\__faststats_kv_extract:nnn {#1} { fallback } { } }\n  }\n\\cs_new:Npn \\__faststats_get_meta_kv:nnn #1#2#3\n  { \\faststats_get_meta:nnn {#1} {#2} {#3} }\n\\cs_generate_variant:Nn \\__faststats_get_meta_kv:nnn { eee }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGetMeta."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_get_meta_kv:nnn",
                  "targetId": "stat-compute-int-faststats-get-meta-kv-nnn-53",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_meta:nnn",
                  "targetId": "stat-compute-int-faststats-get-meta-nnn-51",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGetMeta{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatSetMeta{id=toan10, title={Khao sat}}\nTiêu đề: \\texttt{\\StatGetMeta{id=toan10, key=title}}.",
              "previewLatex": "\\texttt{\\textbackslash StatGetMeta}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-stathasmetatf-46",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatHasMetaTF",
              "title": "StatHasMetaTF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatHasMetaTF { m m m }\n  {\n    \\__faststats_has_meta_kv:eeTF\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { key } { } }\n      {#2} {#3}\n  }\n\\NewExpandableDocumentCommand \\StatHasMetaT { m m }\n  { \\StatHasMetaTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatHasMetaF { m m }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatHasMetaTF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatHasMetaTF{<id/arg>}{<arg2>}{<arg3>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatSetMeta{id=toan10, title={Khao sat}}\nCó tiêu đề: \\textbf{\\StatHasMetaTF{id=toan10, key=title}{Có}{Không}}.",
              "previewLatex": "\\texttt{\\textbackslash StatHasMetaTF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-stathasmetat-47",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatHasMetaT",
              "title": "StatHasMetaT (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Lệnh công khai thuộc src/faststats-m1-lifecycle.code.tex (faststats.sty).",
              "definition": "\\NewExpandableDocumentCommand \\StatHasMetaT { m m }\n  { \\StatHasMetaTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatHasMetaF { m m }\n  { \\StatHasMetaTF {#1} { } {#2} }\n\n% --- 5. \\StatRemoveMeta ---\n\\keys_define:nn { faststats / remove_meta }\n  {\n    id   .tl_set:N    = \\l__faststats_id_tl,\n    keys .clist_set:N = \\l__faststats_keys_clist",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatHasMetaT."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatHasMetaT{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatSetMeta{id=toan10, title={Khao sat}}\n\\StatHasMetaT{id=toan10, key=title}{Có tiêu đề \\texttt{title}.}",
              "previewLatex": "\\texttt{\\textbackslash StatHasMetaT}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-stathasmetaf-48",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatHasMetaF",
              "title": "StatHasMetaF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Kiểm tra khóa meta tồn tại",
              "definition": "\\NewExpandableDocumentCommand \\StatHasMetaF { m m }\n  { \\StatHasMetaTF {#1} { } {#2} }\n\n% --- 5. \\StatRemoveMeta ---\n\\keys_define:nn { faststats / remove_meta }\n  {\n    id   .tl_set:N    = \\l__faststats_id_tl,\n    keys .clist_set:N = \\l__faststats_keys_clist\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatHasMetaF."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatHasMetaF{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatHasMetaF{id=toan10, key=missing_key}{Chưa có khóa \\texttt{missing\\_key}.}",
              "previewLatex": "\\texttt{\\textbackslash StatHasMetaF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statremovemeta-49",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatRemoveMeta",
              "title": "StatRemoveMeta (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatRemoveMeta { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\clist_clear:N \\l__faststats_keys_clist\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / remove_meta } \\l__faststats_tmpa_tl\n    \\tl_if_empty:NTF \\l__faststats_id_tl\n      { \\msg_error:nnnn { faststats } { missing-required-key } { id } { StatRemoveMeta } }\n      { \\faststats_remove_meta:VV \\l__faststats_id_tl \\l__faststats_keys_clist }\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatRemoveMeta."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatRemoveMeta{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatSetMeta{id=toan10, unit={cm}}\n\\StatRemoveMeta{id=toan10, keys={unit}}\nCòn \\texttt{unit}: \\textbf{\\StatHasMetaTF{id=toan10, key=unit}{Có}{Không}}.",
              "previewLatex": "\\texttt{\\textbackslash StatRemoveMeta}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcopymeta-50",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatCopyMeta",
              "title": "StatCopyMeta (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatCopyMeta { m }\n  {\n    \\tl_clear:N \\l__faststats_target_id_tl\n    \\tl_clear:N \\l__faststats_src_id_tl\n    \\clist_clear:N \\l__faststats_keys_clist\n    \\keys_set:nn { faststats / copy_meta } {#1}\n    \\faststats_copy_meta:VVV \\l__faststats_target_id_tl \\l__faststats_src_id_tl \\l__faststats_keys_clist\n  }\n\\cs_generate_variant:Nn \\faststats_copy_meta:nnn { VVV }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCopyMeta."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_copy_meta:nnn",
                  "targetId": "stat-compute-int-faststats-copy-meta-nnn-58",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCopyMeta{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateRaw{id=lopB, values={6, 7, 8, 9}}\n\\StatSetMeta{id=toan10, unit={diem}}\n\\StatCopyMeta{target_id=lopB, src_id=toan10, keys={unit}}\nĐơn vị của \\texttt{lopB}: \\texttt{\\StatGetMeta{id=lopB, key=unit}}.",
              "previewLatex": "\\texttt{\\textbackslash StatCopyMeta}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statclone-51",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatClone",
              "title": "StatClone (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatClone { m }\n  {\n    \\tl_clear:N \\l__faststats_new_id_tl\n    \\tl_clear:N \\l__faststats_src_id_tl\n    \\keys_set:nn { faststats / clone } {#1}\n    \\faststats_clone:VV \\l__faststats_new_id_tl \\l__faststats_src_id_tl\n  }\n\\cs_generate_variant:Nn \\faststats_clone:nn { VV }\n\n% --- 8. \\StatRename ---",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatClone."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_clone:nn",
                  "targetId": "stat-compute-int-faststats-clone-nn-60",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatClone{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatClone{new_id=d_copy, src_id=toan10}\nTrung bình bản sao: \\(\\StatMean{d_copy}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatClone}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statrename-52",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatRename",
              "title": "StatRename (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatRename { m }\n  {\n    \\tl_clear:N \\l__faststats_old_id_tl\n    \\tl_clear:N \\l__faststats_new_id_tl\n    \\bool_set_false:N \\l__faststats_force_bool\n    \\keys_set:nn { faststats / rename } {#1}\n    \\bool_if:NTF \\l__faststats_force_bool\n      { \\faststats_rename:VVn \\l__faststats_old_id_tl \\l__faststats_new_id_tl { true } }\n      { \\faststats_rename:VVn \\l__faststats_old_id_tl \\l__faststats_new_id_tl { false } }\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatRename."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatRename{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatRename{old_id=toan10, new_id=toan10_new}\nTrung bình sau đổi tên: \\(\\StatMean{toan10_new}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatRename}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdelete-53",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatDelete",
              "title": "StatDelete (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatDelete { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / delete } \\l__faststats_tmpa_tl\n    \\faststats_delete:V \\l__faststats_id_tl\n  }\n\\cs_generate_variant:Nn \\faststats_delete:n { V }\n\n% --- 10. \\StatDeleteMany ---",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDelete."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_delete:n",
                  "targetId": "stat-compute-int-faststats-delete-n-64",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDelete{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatDelete{id=toan10}\nSố dataset còn lại: \\(\\StatCountDatasets\\).",
              "previewLatex": "\\texttt{\\textbackslash StatDelete}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdeletemany-54",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatDeleteMany",
              "title": "StatDeleteMany (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatDeleteMany { m }\n  {\n    \\clist_clear:N \\l__faststats_ids_clist\n    \\keys_set:nn { faststats / delete_many } {#1}\n    \\faststats_delete_many:V \\l__faststats_ids_clist\n  }\n\\cs_generate_variant:Nn \\faststats_delete_many:n { V }\n\n% --- 11. \\StatPurgePrefix ---\n\\keys_define:nn { faststats / purge_prefix }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDeleteMany."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_delete_many:n",
                  "targetId": "stat-compute-int-faststats-delete-many-n-66",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDeleteMany{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateRaw{id=lopB, values={6, 7, 8, 9}}\n\\StatDeleteMany{ids={toan10, lopB}}\nSố dataset còn lại: \\(\\StatCountDatasets\\).",
              "previewLatex": "\\texttt{\\textbackslash StatDeleteMany}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statpurgeprefix-55",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatPurgePrefix",
              "title": "StatPurgePrefix (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatPurgePrefix { m }\n  {\n    \\tl_clear:N \\l__faststats_prefix_tl\n    \\tl_set:Nn \\l__faststats_tmpb_tl {#1}\n    \\tl_if_in:NnTF \\l__faststats_tmpb_tl { = }\n      { \\keys_set:nn { faststats / purge_prefix } {#1} }\n      { \\tl_set:Nn \\l__faststats_prefix_tl {#1} }\n    \\faststats_purge_prefix:V \\l__faststats_prefix_tl\n  }\n\\cs_generate_variant:Nn \\faststats_purge_prefix:n { V }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPurgePrefix."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_purge_prefix:n",
                  "targetId": "stat-compute-int-faststats-purge-prefix-n-68",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPurgePrefix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=tmp_1, values={1,2}}\n\\StatCreateRaw{id=tmp_2, values={3,4}}\n\\StatPurgePrefix{prefix=tmp_}\nSố dataset còn lại: \\(\\StatCountDatasets\\).",
              "previewLatex": "\\texttt{\\textbackslash StatPurgePrefix}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statresetall-56",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatResetAll",
              "title": "StatResetAll (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatResetAll { O{} }\n  {\n    \\tl_set:Nn \\l__faststats_mode_tl { keep_defaults }\n    \\tl_if_empty:nF {#1}\n      { \\keys_set:nn { faststats / reset_all } {#1} }\n    \\faststats_reset_all:V \\l__faststats_mode_tl\n  }\n\\cs_generate_variant:Nn \\faststats_reset_all:n { V }\n\n% --- Group 1: Workspace & Scope Management ---",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatResetAll."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_reset_all:n",
                  "targetId": "stat-compute-int-faststats-reset-all-n-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatResetAll",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatResetAll[mode=full]\nĐã đặt lại toàn bộ dữ liệu (còn \\(\\StatCountDatasets\\) dataset).",
              "previewLatex": "\\texttt{\\textbackslash StatResetAll}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statifexisttf-60",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIfExistTF",
              "title": "StatIfExistTF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatIfExistTF { m m m }\n  {\n    \\__faststats_if_exist_kv:eTF\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      {#2} {#3}\n  }\n\\NewExpandableDocumentCommand \\StatIfExistT { m m }\n  { \\StatIfExistTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatIfExistF { m m }\n  { \\StatIfExistTF {#1} { } {#2} }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIfExistTF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIfExistTF{<id/arg>}{<arg2>}{<arg3>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTồn tại \\texttt{toan10}: \\textbf{\\StatIfExistTF{toan10}{Có}{Không}}.",
              "previewLatex": "\\texttt{\\textbackslash StatIfExistTF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statifexistt-61",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIfExistT",
              "title": "StatIfExistT (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Lệnh công khai thuộc src/faststats-m1-lifecycle.code.tex (faststats.sty).",
              "definition": "\\NewExpandableDocumentCommand \\StatIfExistT { m m }\n  { \\StatIfExistTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatIfExistF { m m }\n  { \\StatIfExistTF {#1} { } {#2} }\n\n% --- 14. \\StatGetType ---\n\\cs_new:Npn \\faststats_get_type:n #1\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      { \\tl_use:c { g__faststats_#1_type_tl } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIfExistT."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_type:n",
                  "targetId": "stat-compute-int-faststats-get-type-n-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIfExistT{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatIfExistT{toan10}{Dataset \\texttt{toan10} đang tồn tại.}",
              "previewLatex": "\\texttt{\\textbackslash StatIfExistT}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statifexistf-62",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIfExistF",
              "title": "StatIfExistF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Kiểm tra dataset tồn tại",
              "definition": "\\NewExpandableDocumentCommand \\StatIfExistF { m m }\n  { \\StatIfExistTF {#1} { } {#2} }\n\n% --- 14. \\StatGetType ---\n\\cs_new:Npn \\faststats_get_type:n #1\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      { \\tl_use:c { g__faststats_#1_type_tl } }\n      { }\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIfExistF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_type:n",
                  "targetId": "stat-compute-int-faststats-get-type-n-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIfExistF{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatIfExistF{missing_ds}{Dataset \\texttt{missing\\_ds} chưa được tạo.}",
              "previewLatex": "\\texttt{\\textbackslash StatIfExistF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgettype-63",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatGetType",
              "title": "StatGetType (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatGetType { m }\n  {\n    \\__faststats_get_type_kv:e { \\__faststats_kv_extract:nnn {#1} { id } { } }\n  }\n\n% --- 15. \\StatIfTypeTF ---\n\\prg_new_conditional:Npnn \\faststats_if_type:nn #1#2 { p , T , F , TF }\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGetType."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_if_type:nn",
                  "targetId": "stat-compute-int-faststats-if-type-nn-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGetType{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nKiểu dataset: \\texttt{\\StatGetType{diem_thi}}.",
              "previewLatex": "\\texttt{\\textbackslash StatGetType}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statiftypetf-64",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIfTypeTF",
              "title": "StatIfTypeTF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatIfTypeTF { m m m }\n  {\n    \\__faststats_if_type_kv:eeTF\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { types } { } }\n      {#2} {#3}\n  }\n\\NewExpandableDocumentCommand \\StatIfTypeT { m m }\n  { \\StatIfTypeTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatIfTypeF { m m }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIfTypeTF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIfTypeTF{<id/arg>}{<arg2>}{<arg3>}",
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
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nLà dữ liệu ghép nhóm: \\textbf{\\StatIfTypeTF{id=diem_thi, types={grouped}}{Đúng}{Sai}}.",
              "previewLatex": "\\texttt{\\textbackslash StatIfTypeTF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statiftypet-65",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIfTypeT",
              "title": "StatIfTypeT (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Lệnh công khai thuộc src/faststats-m1-lifecycle.code.tex (faststats.sty).",
              "definition": "\\NewExpandableDocumentCommand \\StatIfTypeT { m m }\n  { \\StatIfTypeTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatIfTypeF { m m }\n  { \\StatIfTypeTF {#1} { } {#2} }\n\n% --- 16. \\StatListDatasets & \\StatCountDatasets ---\n\\cs_new:Npn \\faststats_list_datasets:\n  { \\seq_use:Nn \\g__faststats_registry_seq { ,~ } }\n\n\\cs_new_protected:Npn \\faststats_list_datasets:N #1",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIfTypeT."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_list_datasets:",
                  "targetId": "stat-compute-int-faststats-list-datasets-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_list_datasets:N",
                  "targetId": "stat-compute-int-faststats-list-datasets-n-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIfTypeT{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatIfTypeT{id=diem_thi, types={grouped}}{\\texttt{diem\\_thi} thuộc loại \\texttt{grouped}.}",
              "previewLatex": "\\texttt{\\textbackslash StatIfTypeT}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statiftypef-66",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIfTypeF",
              "title": "StatIfTypeF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Kiểm tra kiểu dữ liệu",
              "definition": "\\NewExpandableDocumentCommand \\StatIfTypeF { m m }\n  { \\StatIfTypeTF {#1} { } {#2} }\n\n% --- 16. \\StatListDatasets & \\StatCountDatasets ---\n\\cs_new:Npn \\faststats_list_datasets:\n  { \\seq_use:Nn \\g__faststats_registry_seq { ,~ } }\n\n\\cs_new_protected:Npn \\faststats_list_datasets:N #1\n  { \\tl_set:Nx #1 { \\faststats_list_datasets: } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIfTypeF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_list_datasets:",
                  "targetId": "stat-compute-int-faststats-list-datasets-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_list_datasets:N",
                  "targetId": "stat-compute-int-faststats-list-datasets-n-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIfTypeF{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatIfTypeF{id=toan10, types={grouped}}{\\texttt{toan10} không phải loại \\texttt{grouped}.}",
              "previewLatex": "\\texttt{\\textbackslash StatIfTypeF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statlistdatasets-67",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatListDatasets",
              "title": "StatListDatasets (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatListDatasets { }\n  { \\faststats_list_datasets: }\n\n\\NewExpandableDocumentCommand \\StatCountDatasets { }\n  { \\faststats_count_datasets: }\n\n% ============================================================================\n% PHÂN NHÓM 5D: KIỂM ĐỊNH TOÀN VẸN DỮ LIỆU & NGỮ NGHĨA TOÁN HỌC (4 APIs)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatListDatasets."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_list_datasets:",
                  "targetId": "stat-compute-int-faststats-list-datasets-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_count_datasets:",
                  "targetId": "stat-compute-int-faststats-count-datasets-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatListDatasets",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateRaw{id=lopB, values={6, 7, 8, 9}}\nDanh sách dataset: \\texttt{\\StatListDatasets}.",
              "previewLatex": "\\texttt{\\textbackslash StatListDatasets}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcountdatasets-68",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatCountDatasets",
              "title": "StatCountDatasets (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatCountDatasets { }\n  { \\faststats_count_datasets: }\n\n% ============================================================================\n% PHÂN NHÓM 5D: KIỂM ĐỊNH TOÀN VẸN DỮ LIỆU & NGỮ NGHĨA TOÁN HỌC (4 APIs)\n% ============================================================================\n\n% --- 17. \\StatValidate ---\n\\keys_define:nn { faststats / validate }\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCountDatasets."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_count_datasets:",
                  "targetId": "stat-compute-int-faststats-count-datasets-76",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCountDatasets",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateRaw{id=lopB, values={6, 7, 8, 9}}\nTổng số dataset: \\(\\StatCountDatasets\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCountDatasets}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statvalidate-69",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatValidate",
              "title": "StatValidate (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatValidate { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_set:Nn \\l__faststats_mode_tl { strict }\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / validate } \\l__faststats_tmpa_tl\n    \\faststats_validate:VV \\l__faststats_id_tl \\l__faststats_mode_tl\n  }\n\\cs_generate_variant:Nn \\faststats_validate:nn { VV }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatValidate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_validate:nn",
                  "targetId": "stat-compute-int-faststats-validate-nn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatValidate{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatValidate{id=toan10, mode=strict}\nHợp lệ: \\textbf{\\StatIsValidTF{toan10}{Đạt}{Lỗi}}.",
              "previewLatex": "\\texttt{\\textbackslash StatValidate}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statisvalidtf-70",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIsValidTF",
              "title": "StatIsValidTF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatIsValidTF { m m m }\n  {\n    \\__faststats_is_valid_kv:eTF\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      {#2} {#3}\n  }\n\\NewExpandableDocumentCommand \\StatIsValidT { m m }\n  { \\StatIsValidTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatIsValidF { m m }\n  { \\StatIsValidTF {#1} { } {#2} }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIsValidTF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIsValidTF{<id/arg>}{<arg2>}{<arg3>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nKiểm tra hợp lệ: \\textbf{\\StatIsValidTF{toan10}{Đạt}{Lỗi}}.",
              "previewLatex": "\\texttt{\\textbackslash StatIsValidTF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statisvalidt-71",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIsValidT",
              "title": "StatIsValidT (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Lệnh công khai thuộc src/faststats-m1-lifecycle.code.tex (faststats.sty).",
              "definition": "\\NewExpandableDocumentCommand \\StatIsValidT { m m }\n  { \\StatIsValidTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatIsValidF { m m }\n  { \\StatIsValidTF {#1} { } {#2} }\n\n% --- 19. \\StatAssertCompatibleTF (★ EXPANDABLE) ---\n\\prg_new_conditional:Npnn \\faststats_assert_compatible:nnn #1#2#3 { p , T , F , TF }\n  {\n    \\bool_if:nTF\n      {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIsValidT."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_assert_compatible:nnn",
                  "targetId": "stat-compute-int-faststats-assert-compatible-nnn-79",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIsValidT{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatIsValidT{toan10}{Dataset \\texttt{toan10} hợp lệ.}",
              "previewLatex": "\\texttt{\\textbackslash StatIsValidT}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statisvalidf-72",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatIsValidF",
              "title": "StatIsValidF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Kiểm tra hợp lệ / tương thích phép toán (merge, zip, conv, bivariate)",
              "definition": "\\NewExpandableDocumentCommand \\StatIsValidF { m m }\n  { \\StatIsValidTF {#1} { } {#2} }\n\n% --- 19. \\StatAssertCompatibleTF (★ EXPANDABLE) ---\n\\prg_new_conditional:Npnn \\faststats_assert_compatible:nnn #1#2#3 { p , T , F , TF }\n  {\n    \\bool_if:nTF\n      {\n        \\prop_if_in_p:Nn \\g__faststats_registry_prop {#1}\n        && \\prop_if_in_p:Nn \\g__faststats_registry_prop {#2}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatIsValidF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_assert_compatible:nnn",
                  "targetId": "stat-compute-int-faststats-assert-compatible-nnn-79",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatIsValidF{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatIsValidF{missing_ds}{Dataset \\texttt{missing\\_ds} không hợp lệ.}",
              "previewLatex": "\\texttt{\\textbackslash StatIsValidF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statassertcompatibletf-73",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatAssertCompatibleTF",
              "title": "StatAssertCompatibleTF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewExpandableDocumentCommand \\StatAssertCompatibleTF { m m m }\n  {\n    \\__faststats_assert_compatible_kv:eeeTF\n      { \\__faststats_kv_extract:nnn {#1} { id1 } { } }\n      { \\__faststats_kv_extract:nnn {#1} { id2 } { } }\n      { \\__faststats_kv_extract:nnn {#1} { op } { } }\n      {#2} {#3}\n  }\n\\NewExpandableDocumentCommand \\StatAssertCompatibleT { m m }\n  { \\StatAssertCompatibleTF {#1} {#2} { } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatAssertCompatibleTF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatAssertCompatibleTF{<id/arg>}{<arg2>}{<arg3>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateRaw{id=lopB, values={6, 7, 8, 9}}\nTương thích gộp: \\textbf{\\StatAssertCompatibleTF{id1=toan10, id2=lopB, op=merge}{Có}{Không}}.",
              "previewLatex": "\\texttt{\\textbackslash StatAssertCompatibleTF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statassertcompatiblet-74",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatAssertCompatibleT",
              "title": "StatAssertCompatibleT (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Lệnh công khai thuộc src/faststats-m1-lifecycle.code.tex (faststats.sty).",
              "definition": "\\NewExpandableDocumentCommand \\StatAssertCompatibleT { m m }\n  { \\StatAssertCompatibleTF {#1} {#2} { } }\n\\NewExpandableDocumentCommand \\StatAssertCompatibleF { m m }\n  { \\StatAssertCompatibleTF {#1} { } {#2} }\n\n% --- 20. \\StatRebuildCache ---\n\\keys_define:nn { faststats / rebuild }\n  {\n    id .tl_set:N = \\l__faststats_id_tl\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatAssertCompatibleT."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatAssertCompatibleT{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateRaw{id=lopB, values={6, 7, 8, 9}}\n\\StatAssertCompatibleT{id1=toan10, id2=lopB, op=merge}{Hai dataset tương thích phép gộp.}",
              "previewLatex": "\\texttt{\\textbackslash StatAssertCompatibleT}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statassertcompatiblef-75",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatAssertCompatibleF",
              "title": "StatAssertCompatibleF (src/faststats-m1-lifecycle.code.tex)",
              "summary": "Kiểm tra hợp lệ / tương thích phép toán (merge, zip, conv, bivariate)",
              "definition": "\\NewExpandableDocumentCommand \\StatAssertCompatibleF { m m }\n  { \\StatAssertCompatibleTF {#1} { } {#2} }\n\n% --- 20. \\StatRebuildCache ---\n\\keys_define:nn { faststats / rebuild }\n  {\n    id .tl_set:N = \\l__faststats_id_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_rebuild_cache:n #1",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatAssertCompatibleF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_rebuild_cache:n",
                  "targetId": "stat-compute-int-faststats-rebuild-cache-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatAssertCompatibleF{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatAssertCompatibleF{id1=toan10, id2=diem_thi, op=merge}{Hai dataset khác loại nên không gộp trực tiếp.}",
              "previewLatex": "\\texttt{\\textbackslash StatAssertCompatibleF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statrebuildcache-76",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatRebuildCache",
              "title": "StatRebuildCache (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatRebuildCache { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / rebuild } \\l__faststats_tmpa_tl\n    \\faststats_rebuild_cache:V \\l__faststats_id_tl\n  }\n\\cs_generate_variant:Nn \\faststats_rebuild_cache:n { V }\n\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatRebuildCache."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_rebuild_cache:n",
                  "targetId": "stat-compute-int-faststats-rebuild-cache-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatRebuildCache{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatRebuildCache{toan10}\nĐã dựng lại cache; trung bình: \\(\\StatMean{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatRebuildCache}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdebugdump-77",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatDebugDump",
              "title": "StatDebugDump (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatDebugDump { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_set:Nn \\l__faststats_mode_tl { log }\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / debug_dump } \\l__faststats_tmpa_tl\n    \\faststats_debug_dump:VV \\l__faststats_id_tl \\l__faststats_mode_tl\n  }\n\\cs_generate_variant:Nn \\faststats_debug_dump:nn { VV }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDebugDump."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_debug_dump:nn",
                  "targetId": "stat-compute-int-faststats-debug-dump-nn-83",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDebugDump{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatDebugDump{id=toan10, mode=log}\nĐã ghi thông tin debug của \\texttt{toan10} vào log.",
              "previewLatex": "\\texttt{\\textbackslash StatDebugDump}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-cmd-statserialize-78",
              "groupId": "stat-compute-grp-6-vong-doi-dataset-sieu-du-lieu-kiem-dinh",
              "name": "\\StatSerialize",
              "title": "StatSerialize (src/faststats-m1-lifecycle.code.tex)",
              "summary": "M1.5 Vòng đời & Registry (15 + 1 alias + 7 nhóm kiểm định)",
              "definition": "\\NewDocumentCommand \\StatSerialize { m }\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / serialize } \\l__faststats_tmpa_tl\n    \\faststats_serialize:V \\l__faststats_id_tl\n  }\n\\cs_generate_variant:Nn \\faststats_serialize:n { V }\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSerialize."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_normalize_kv_shorthand:nN",
                  "targetId": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_serialize:n",
                  "targetId": "stat-compute-int-faststats-serialize-n-85",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSerialize{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nChuỗi tuần tự hóa: \\texttt{\\StatSerialize{toan10}}.",
              "previewLatex": "\\texttt{\\textbackslash StatSerialize}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m1-lifecycle.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
          "name": "7. Thống kê Mô tả, Xác suất & Hồi quy",
          "description": "Nhóm lệnh 7. Thống kê Mô tả, Xác suất & Hồi quy thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statgroupcount-120",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatGroupCount",
              "title": "StatGroupCount (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatGroupCount { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_get_group_count:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n% 3. \\StatValAt\n\\cs_new:Npn \\faststats_get_val_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_values_fp_seq } {#2} } }\n\\cs_new_protected:Npn \\faststats_get_val_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_val_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatValAt { m }\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGroupCount."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_group_count:n",
                  "targetId": "stat-compute-int-faststats-get-group-count-n-122",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_val_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-val-at-nnn-123",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_val_at:nnnN",
                  "targetId": "stat-compute-int-faststats-get-val-at-nnnn-124",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGroupCount{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nSố nhóm: \\(\\StatGroupCount{diem_thi}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatGroupCount}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statvalat-121",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatValAt",
              "title": "StatValAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatValAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_val_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 4. \\StatLabelAt\n\\cs_new:Npn \\faststats_get_label_at:nn #1#2",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatValAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_val_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-val-at-nnn-123",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_label_at:nn",
                  "targetId": "stat-compute-int-faststats-get-label-at-nn-125",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatValAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nGiá trị tại chỉ số 1: \\(\\StatValAt{id=toan10, index=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatValAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statlabelat-122",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatLabelAt",
              "title": "StatLabelAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatLabelAt { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_label_at:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n  }\n\n% 5. \\StatFreqAt\n\\cs_new:Npn \\faststats_get_freq_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2} } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatLabelAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_label_at:nn",
                  "targetId": "stat-compute-int-faststats-get-label-at-nn-125",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_freq_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-freq-at-nnn-126",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatLabelAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateCategorical{id=hoc_luc, data={Gioi/12, Kha/20, TB/8}}\nNhãn tại vị trí 1: \\StatLabelAt{id=hoc_luc, index=1}.",
              "previewLatex": "\\texttt{\\textbackslash StatLabelAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statfreqat-123",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatFreqAt",
              "title": "StatFreqAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatFreqAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_freq_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 6. \\StatRelFreqAt\n\\cs_new:Npn \\faststats_get_rel_freq_at:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatFreqAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_freq_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-freq-at-nnn-126",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_rel_freq_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-rel-freq-at-nnn-127",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatFreqAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nTần số nhóm 3: \\(\\StatFreqAt{id=diem_thi, index=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatFreqAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statrelfreqat-124",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatRelFreqAt",
              "title": "StatRelFreqAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatRelFreqAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_rel_freq_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 7. \\StatPercentAt\n\\cs_new:Npn \\faststats_get_percent_at:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatRelFreqAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_rel_freq_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-rel-freq-at-nnn-127",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_percent_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-percent-at-nnn-128",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatRelFreqAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nTần suất nhóm 3: \\(\\StatRelFreqAt{id=diem_thi, index=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatRelFreqAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statpercentat-125",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatPercentAt",
              "title": "StatPercentAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatPercentAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_percent_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 8. \\StatCumFreqAt\n\\cs_new:Npn \\faststats_get_cum_freq_at:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPercentAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_percent_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-percent-at-nnn-128",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_cum_freq_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-cum-freq-at-nnn-129",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPercentAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nPhần trăm nhóm 3: \\(\\StatPercentAt{id=diem_thi, index=3}\\%\\).",
              "previewLatex": "\\texttt{\\textbackslash StatPercentAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcumfreqat-126",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatCumFreqAt",
              "title": "StatCumFreqAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatCumFreqAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_cum_freq_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 9. \\StatFreqOf (hỗ trợ cả grouped)\n\\cs_new:Npn \\__faststats_grouped_freq_of_loop:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCumFreqAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_cum_freq_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-cum-freq-at-nnn-129",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_grouped_freq_of_loop:nnn",
                  "targetId": "stat-compute-int-faststats-grouped-freq-of-loop-nnn-130",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCumFreqAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nTần số tích lũy nhóm 3: \\(\\StatCumFreqAt{id=diem_thi, index=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCumFreqAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statfreqof-127",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatFreqOf",
              "title": "StatFreqOf (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatFreqOf { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_freq_of:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 10. \\StatCumFreqOf (hỗ trợ cả grouped)\n\\cs_new:Npn \\__faststats_grouped_cum_freq_of_loop:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatFreqOf."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_freq_of:nnn",
                  "targetId": "stat-compute-int-faststats-get-freq-of-nnn-131",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_grouped_cum_freq_of_loop:nnn",
                  "targetId": "stat-compute-int-faststats-grouped-cum-freq-of-loop-nnn-132",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatFreqOf{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nTần số tại \\(x=7.5\\): \\(\\StatFreqOf{id=diem_thi, x=7.5}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatFreqOf}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcumfreqof-128",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatCumFreqOf",
              "title": "StatCumFreqOf (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatCumFreqOf { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_cum_freq_of:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 11. Getters chuyên biệt Mẫu Ghép nhóm: \\StatLowerAt, \\StatUpperAt, \\StatBinWidthAt, \\StatDensityAt\n\\cs_new:Npn \\faststats_get_lower_at:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCumFreqOf."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_cum_freq_of:nnn",
                  "targetId": "stat-compute-int-faststats-get-cum-freq-of-nnn-133",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_lower_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-lower-at-nnn-134",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCumFreqOf{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nTần số tích lũy tại \\(x=7.5\\): \\(\\StatCumFreqOf{id=diem_thi, x=7.5}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCumFreqOf}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statlowerat-129",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatLowerAt",
              "title": "StatLowerAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatLowerAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_lower_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_upper_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_upper_fp_seq } {#2} } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatLowerAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_lower_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-lower-at-nnn-134",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_upper_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-upper-at-nnn-135",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatLowerAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nCận dưới nhóm 3: \\(\\StatLowerAt{id=diem_thi, index=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatLowerAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statupperat-130",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatUpperAt",
              "title": "StatUpperAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatUpperAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_upper_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_bin_width_at:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatUpperAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_upper_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-upper-at-nnn-135",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_bin_width_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-bin-width-at-nnn-136",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatUpperAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nCận trên nhóm 3: \\(\\StatUpperAt{id=diem_thi, index=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatUpperAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statbinwidthat-131",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatBinWidthAt",
              "title": "StatBinWidthAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatBinWidthAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_bin_width_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_density_at:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatBinWidthAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_bin_width_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-bin-width-at-nnn-136",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_density_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-density-at-nnn-137",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatBinWidthAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nĐộ rộng nhóm 3: \\(\\StatBinWidthAt{id=diem_thi, index=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatBinWidthAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdensityat-132",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatDensityAt",
              "title": "StatDensityAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.1 Kích thước & Phần tử (14 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatDensityAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_density_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% ============================================================================\n% B. NHÓM 2: XU THẾ TRUNG TÂM (7 GETTERS)",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDensityAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_density_at:nnn",
                  "targetId": "stat-compute-int-faststats-get-density-at-nnn-137",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDensityAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nMật độ tần số nhóm 3: \\(\\StatDensityAt{id=diem_thi, index=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatDensityAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-stattrimmedmean-133",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatTrimmedMean",
              "title": "StatTrimmedMean (src/faststats-m2-getters.code.tex)",
              "summary": "M2.2 Xu hướng Trung tâm & Vị trí (12 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatTrimmedMean { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_trimmed_mean:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { alpha } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 17. \\StatMode\n\\cs_new:Npn \\faststats_get_mode:nn #1#2",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatTrimmedMean."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_trimmed_mean:nnn",
                  "targetId": "stat-compute-int-faststats-get-trimmed-mean-nnn-138",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_mode:nn",
                  "targetId": "stat-compute-int-faststats-get-mode-nn-139",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatTrimmedMean{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTrung bình cắt 12\\%: \\(\\StatTrimmedMean{id=toan10, alpha=0.12}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatTrimmedMean}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmode-134",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatMode",
              "title": "StatMode (src/faststats-m2-getters.code.tex)",
              "summary": "M2.2 Xu hướng Trung tâm & Vị trí (12 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatMode { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_mode:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 18. \\StatModalClass\n\\cs_new:Npn \\faststats_get_modal_class:n #1\n  { \\prop_item:cn { g__faststats_#1_metrics_prop } { modal_class } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMode."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_mode:nn",
                  "targetId": "stat-compute-int-faststats-get-mode-nn-139",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_modal_class:n",
                  "targetId": "stat-compute-int-faststats-get-modal-class-n-140",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMode{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nMốt mẫu ghép nhóm: \\(M_o = \\StatMode{diem_thi}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatMode}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmodalclass-135",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatModalClass",
              "title": "StatModalClass (src/faststats-m2-getters.code.tex)",
              "summary": "M2.2 Xu hướng Trung tâm & Vị trí (12 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatModalClass { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_get_modal_class:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n% ============================================================================\n% C. NHÓM 3: PHÂN VỊ, NGOẠI LỆ & HÌNH DẠNG PHÂN PHỐI (15 GETTERS)\n% ============================================================================\n\n% 19. \\StatQuartile\n\\cs_new:Npn \\faststats_get_quartile:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatModalClass."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_modal_class:n",
                  "targetId": "stat-compute-int-faststats-get-modal-class-n-140",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_quartile:nnn",
                  "targetId": "stat-compute-int-faststats-get-quartile-nnn-141",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatModalClass{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nNhóm chứa mốt: \\(\\StatModalClass{diem_thi}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatModalClass}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statquartile-136",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatQuartile",
              "title": "StatQuartile (src/faststats-m2-getters.code.tex)",
              "summary": "M2.2 Xu hướng Trung tâm & Vị trí (12 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatQuartile { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_quartile:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { r } { 2 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 20 & 21. \\StatPercentile & \\StatDecile\n\\cs_new:Npn \\faststats_get_percentile:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatQuartile."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_quartile:nnn",
                  "targetId": "stat-compute-int-faststats-get-quartile-nnn-141",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_percentile:nnn",
                  "targetId": "stat-compute-int-faststats-get-percentile-nnn-142",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatQuartile{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTứ phân vị: \\(Q_1 = \\StatQuartile{id=toan10, r=1}\\), \\(Q_3 = \\StatQuartile{id=toan10, r=3}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatQuartile}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statpercentile-137",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatPercentile",
              "title": "StatPercentile (src/faststats-m2-getters.code.tex)",
              "summary": "M2.2 Xu hướng Trung tâm & Vị trí (12 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatPercentile { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_percentile:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { p } { 50 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_decile:nnn #1#2#3\n  { \\faststats_get_percentile:nnn {#1} { (#2) * 10 } {#3} }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPercentile."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_percentile:nnn",
                  "targetId": "stat-compute-int-faststats-get-percentile-nnn-142",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_decile:nnn",
                  "targetId": "stat-compute-int-faststats-get-decile-nnn-143",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPercentile{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nBách phân vị 90: \\(P_{90} = \\StatPercentile{id=toan10, p=90}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatPercentile}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdecile-138",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatDecile",
              "title": "StatDecile (src/faststats-m2-getters.code.tex)",
              "summary": "M2.2 Xu hướng Trung tâm & Vị trí (12 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatDecile { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_decile:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { d } { 5 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 22-28. Min, Max, Range, IQR, QuartileCoeff, LowerFence, UpperFence\n\\__faststats_define_prop_getter:Nnn \\StatMin           { min }            { min }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDecile."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_decile:nnn",
                  "targetId": "stat-compute-int-faststats-get-decile-nnn-143",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_define_prop_getter:Nnn",
                  "targetId": "stat-compute-int-faststats-define-prop-getter-nnn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDecile{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nThập phân vị 5: \\(D_5 = \\StatDecile{id=toan10, k=5}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatDecile}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statoutlierbounds-139",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatOutlierBounds",
              "title": "StatOutlierBounds (src/faststats-m2-getters.code.tex)",
              "summary": "M2.3 Phân tán, Ngoại lai & Hình dạng (22 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatOutlierBounds { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_outlier_bounds:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 30. \\StatOutliers\n\\cs_new:Npn \\faststats_get_outliers:nn #1#2\n  { \\__faststats_format_clist_fp:nnn {#1} {#2} { \\prop_item:cn { g__faststats_#1_metrics_prop } { outliers } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatOutlierBounds."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_outlier_bounds:nn",
                  "targetId": "stat-compute-int-faststats-get-outlier-bounds-nn-144",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_outliers:nn",
                  "targetId": "stat-compute-int-faststats-get-outliers-nn-145",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_clist_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-clist-fp-nnn-120",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatOutlierBounds{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nKhoảng không ngoại lai: \\(\\StatOutlierBounds{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatOutlierBounds}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statoutliers-140",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatOutliers",
              "title": "StatOutliers (src/faststats-m2-getters.code.tex)",
              "summary": "M2.3 Phân tán, Ngoại lai & Hình dạng (22 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatOutliers { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_outliers:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 31. \\StatOutlierCount\n\\cs_new:Npn \\faststats_get_outlier_count:n #1\n  { \\prop_item:cn { g__faststats_#1_metrics_prop } { outlier_count } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatOutliers."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_outliers:nn",
                  "targetId": "stat-compute-int-faststats-get-outliers-nn-145",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_outlier_count:n",
                  "targetId": "stat-compute-int-faststats-get-outlier-count-n-146",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatOutliers{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nGiá trị ngoại lai: \\(\\StatOutliers{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatOutliers}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statoutliercount-141",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatOutlierCount",
              "title": "StatOutlierCount (src/faststats-m2-getters.code.tex)",
              "summary": "M2.3 Phân tán, Ngoại lai & Hình dạng (22 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatOutlierCount { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_get_outlier_count:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n% 32 & 33. Skewness & Kurtosis\n\\__faststats_define_prop_getter:Nnn \\StatSkewness { skewness } { skewness }\n\\__faststats_define_prop_getter:Nnn \\StatKurtosis { kurtosis } { kurtosis }\n\n% ============================================================================\n% D. NHÓM 4: MỨC ĐỘ PHÂN TÁN & SAI SỐ (10 GETTERS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatOutlierCount."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_outlier_count:n",
                  "targetId": "stat-compute-int-faststats-get-outlier-count-n-146",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_define_prop_getter:Nnn",
                  "targetId": "stat-compute-int-faststats-define-prop-getter-nnn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatOutlierCount{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nSố giá trị ngoại lai: \\(\\StatOutlierCount{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatOutlierCount}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcv-142",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatCV",
              "title": "StatCV (src/faststats-m2-getters.code.tex)",
              "summary": "M2.3 Phân tán, Ngoại lai & Hình dạng (22 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatCV { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_cv:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { mode } { sample } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% ============================================================================\n% E. NHÓM 7: TRUY XUẤT NGUYÊN BẢN, TRUY XUẤT LÔ & BIỂU THỨC THẾ SỐ (4 GETTERS)",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCV."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_cv:nnn",
                  "targetId": "stat-compute-int-faststats-get-cv-nnn-147",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCV{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nHệ số biến thiên: \\(CV = \\StatCV{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCV}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgetraw-143",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatGetRaw",
              "title": "StatGetRaw (src/faststats-m2-getters.code.tex)",
              "summary": "M2.2 Xu hướng Trung tâm & Vị trí (12 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatGetRaw { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_raw:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { key } { } }\n  }\n\n% 38b. \\StatGetMetrics\n\\cs_generate_variant:Nn \\prop_item:Nn { ce }\n\\cs_new:Npn \\__faststats_get_metrics_loop:nnnw #1#2#3#4,#5\\q_stop",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGetRaw."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_raw:nn",
                  "targetId": "stat-compute-int-faststats-get-raw-nn-148",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_get_metrics_loop:nnnw",
                  "targetId": "stat-compute-int-faststats-get-metrics-loop-nnnw-149",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGetRaw{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTrung bình thô (không làm tròn): \\(\\StatGetRaw{id=toan10, key=mean}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatGetRaw}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgetmetrics-144",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatGetMetrics",
              "title": "StatGetMetrics (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatGetMetrics { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_metrics:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { keys } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% 38c. \\StatExprMean, \\StatExprVarPop, \\StatExprMedian, \\StatExprQuartile\n\\cs_new:Npn \\__faststats_wrap_neg:n #1",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGetMetrics."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_metrics:nnn",
                  "targetId": "stat-compute-int-faststats-get-metrics-nnn-150",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_wrap_neg:n",
                  "targetId": "stat-compute-int-faststats-wrap-neg-n-151",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGetMetrics{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nChuỗi chỉ số tổng hợp: \\texttt{\\StatGetMetrics{id=toan10, keys={mean, sd_sample}, round=2}}.",
              "previewLatex": "\\texttt{\\textbackslash StatGetMetrics}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexprmean-145",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatExprMean",
              "title": "StatExprMean (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExprMean { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_expr_mean:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n\\cs_new:Npn \\__faststats_expr_var_loop:nn #1#2\n  {\n    \\int_compare:nNnTF {#2} > { \\seq_count:c { g__faststats_#1_values_fp_seq } }\n      { }\n      {\n        \\int_compare:nNnTF {#2} = { 1 } { } { ~+~ }\n        \\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2} *",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExprMean."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_expr_mean:n",
                  "targetId": "stat-compute-int-faststats-expr-mean-n-152",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_expr_var_loop:nn",
                  "targetId": "stat-compute-int-faststats-expr-var-loop-nn-153",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExprMean{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nBiểu thức trung bình: \\(\\StatExprMean{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExprMean}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexprvarpop-146",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatExprVarPop",
              "title": "StatExprVarPop (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExprVarPop { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_expr_var_pop:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n\\cs_new:Npn \\__faststats_sym_bin_cf_prev:nn #1#2\n  {\n    \\int_compare:nNnTF {#2} > { 1 }\n      { \\seq_item:cn { g__faststats_#1_cum_weights_fp_seq } { \\int_eval:n { #2 - 1 } } }\n      { 0 }\n  }\n\\cs_new:Npn \\__faststats_sym_bin_w_prev:nn #1#2",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExprVarPop."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_expr_var_pop:n",
                  "targetId": "stat-compute-int-faststats-expr-var-pop-n-154",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_sym_bin_cf_prev:nn",
                  "targetId": "stat-compute-int-faststats-sym-bin-cf-prev-nn-155",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_sym_bin_w_prev:nn",
                  "targetId": "stat-compute-int-faststats-sym-bin-w-prev-nn-156",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExprVarPop{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nBiểu thức phương sai tổng thể: \\(\\StatExprVarPop{toan10}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExprVarPop}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexprmedian-147",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatExprMedian",
              "title": "StatExprMedian (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExprMedian { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_expr_median:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n\\cs_new:Npn \\faststats_expr_quartile:nn #1#2\n  {\n    \\str_if_eq:eeTF { \\prop_item:cn { g__faststats_#1_meta_prop } { type } } { grouped }\n      {\n        \\str_case:nnF {#2}\n          {\n            { 1 } { \\__faststats_expr_quantile_grouped:nne {#1} { 0.25 } { \\prop_item:cn { g__faststats_#1_metrics_prop } { q1_bin_idx } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExprMedian."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_expr_median:n",
                  "targetId": "stat-compute-int-faststats-expr-median-n-157",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_expr_quartile:nn",
                  "targetId": "stat-compute-int-faststats-expr-quartile-nn-158",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExprMedian{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nBiểu thức trung vị: \\(\\StatExprMedian{id=diem_thi}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExprMedian}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexprquartile-148",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatExprQuartile",
              "title": "StatExprQuartile (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExprQuartile { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_expr_quartile:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { r } { \\__faststats_kv_extract:nnn {#1} { q } { 2 } } }\n  }\n\n% 39. \\StatExportSymbolicSteps (100% expandable)\n\\cs_new:Npn \\__faststats_sym_mean_loop:nnnn #1#2#3#4\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExprQuartile."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_expr_quartile:nn",
                  "targetId": "stat-compute-int-faststats-expr-quartile-nn-158",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_sym_mean_loop:nnnn",
                  "targetId": "stat-compute-int-faststats-sym-mean-loop-nnnn-159",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExprQuartile{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nBiểu thức tứ phân vị \\(Q_1\\): \\(\\StatExprQuartile{id=diem_thi, q=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExprQuartile}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportsymbolicsteps-149",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatExportSymbolicSteps",
              "title": "StatExportSymbolicSteps (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportSymbolicSteps { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_export_symbolic_steps:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { key } { } }\n      { \\__faststats_kv_extract:nnn {#1} { format } { raw } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportSymbolicSteps."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_symbolic_steps:nnnn",
                  "targetId": "stat-compute-int-faststats-export-symbolic-steps-nnnn-160",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportSymbolicSteps{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nCác bước giải trung bình: \\(\\StatExportSymbolicSteps{id=diem_thi, key=mean, format=raw}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExportSymbolicSteps}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statprobeq-150",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatProbEq",
              "title": "StatProbEq (src/faststats-m2-getters.code.tex)",
              "summary": "M2.4 Xác suất BNN rv (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatProbEq { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_eq:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_prob_le:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { le } {#2} { 0 } { 1 } { 0 } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatProbEq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_prob_eq:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-eq-nnn-162",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_prob_le:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-le-nnn-163",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_prob_loop:nnnnnn",
                  "targetId": "stat-compute-int-faststats-prob-loop-nnnnnn-161",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatProbEq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVAutoLast{id=rv_auto, data={0/0.15, 1/0.3, 2/0.3, 3/?}}\n\\(P(X = 2) = \\StatProbEq{id=rv_auto, x=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatProbEq}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statproble-151",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatProbLe",
              "title": "StatProbLe (src/faststats-m2-getters.code.tex)",
              "summary": "M2.4 Xác suất BNN rv (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatProbLe { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_le:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_prob_lt:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { lt } {#2} { 0 } { 1 } { 0 } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatProbLe."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_prob_le:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-le-nnn-163",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_prob_lt:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-lt-nnn-164",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_prob_loop:nnnnnn",
                  "targetId": "stat-compute-int-faststats-prob-loop-nnnnnn-161",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatProbLe{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVAutoLast{id=rv_auto, data={0/0.15, 1/0.3, 2/0.3, 3/?}}\n\\(P(X \\le 1) = \\StatProbLe{id=rv_auto, x=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatProbLe}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statproblt-152",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatProbLt",
              "title": "StatProbLt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.4 Xác suất BNN rv (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatProbLt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_lt:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_prob_ge:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { ge } {#2} { 0 } { 1 } { 0 } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatProbLt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_prob_lt:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-lt-nnn-164",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_prob_ge:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-ge-nnn-165",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_prob_loop:nnnnnn",
                  "targetId": "stat-compute-int-faststats-prob-loop-nnnnnn-161",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatProbLt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVAutoLast{id=rv_auto, data={0/0.15, 1/0.3, 2/0.3, 3/?}}\n\\(P(X < 2) = \\StatProbLt{id=rv_auto, x=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatProbLt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statprobge-153",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatProbGe",
              "title": "StatProbGe (src/faststats-m2-getters.code.tex)",
              "summary": "M2.4 Xác suất BNN rv (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatProbGe { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_ge:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_prob_gt:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { gt } {#2} { 0 } { 1 } { 0 } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatProbGe."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_prob_ge:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-ge-nnn-165",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_prob_gt:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-gt-nnn-166",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_prob_loop:nnnnnn",
                  "targetId": "stat-compute-int-faststats-prob-loop-nnnnnn-161",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatProbGe{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVAutoLast{id=rv_auto, data={0/0.15, 1/0.3, 2/0.3, 3/?}}\n\\(P(X \\ge 2) = \\StatProbGe{id=rv_auto, x=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatProbGe}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statprobgt-154",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatProbGt",
              "title": "StatProbGt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.4 Xác suất BNN rv (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatProbGt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_gt:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_prob_between:nnnn #1#2#3#4\n  { \\__faststats_format_fp:nnn {#1} {#4} { \\__faststats_prob_loop:nnnnnn {#1} { between } {#2} {#3} { 1 } { 0 } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatProbGt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_prob_gt:nnn",
                  "targetId": "stat-compute-int-faststats-get-prob-gt-nnn-166",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_prob_between:nnnn",
                  "targetId": "stat-compute-int-faststats-get-prob-between-nnnn-167",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_prob_loop:nnnnnn",
                  "targetId": "stat-compute-int-faststats-prob-loop-nnnnnn-161",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatProbGt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVAutoLast{id=rv_auto, data={0/0.15, 1/0.3, 2/0.3, 3/?}}\n\\(P(X > 1) = \\StatProbGt{id=rv_auto, x=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatProbGt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statprobbetween-155",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatProbBetween",
              "title": "StatProbBetween (src/faststats-m2-getters.code.tex)",
              "summary": "M2.4 Xác suất BNN rv (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatProbBetween { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_get_prob_between:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { a } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { b } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatProbBetween."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_prob_between:nnnn",
                  "targetId": "stat-compute-int-faststats-get-prob-between-nnnn-167",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatProbBetween{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRVAutoLast{id=rv_auto, data={0/0.15, 1/0.3, 2/0.3, 3/?}}\n\\(P(1 \\le X \\le 2) = \\StatProbBetween{id=rv_auto, a=1, b=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatProbBetween}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statvarx-156",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatVarX",
              "title": "StatVarX (src/faststats-m2-getters.code.tex)",
              "summary": "M2.5 Tương quan & Hồi quy (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatVarX { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_var_x:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { mode } { sample } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_var_y:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatVarX."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_var_x:nnn",
                  "targetId": "stat-compute-int-faststats-get-var-x-nnn-168",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_var_y:nnn",
                  "targetId": "stat-compute-int-faststats-get-var-y-nnn-169",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatVarX{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nPhương sai mẫu của \\(X\\): \\(\\StatVarX{reg}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatVarX}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statvary-157",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatVarY",
              "title": "StatVarY (src/faststats-m2-getters.code.tex)",
              "summary": "M2.5 Tương quan & Hồi quy (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatVarY { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_var_y:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { mode } { sample } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_sd_x:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatVarY."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_var_y:nnn",
                  "targetId": "stat-compute-int-faststats-get-var-y-nnn-169",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_sd_x:nnn",
                  "targetId": "stat-compute-int-faststats-get-sd-x-nnn-170",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatVarY{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nPhương sai mẫu của \\(Y\\): \\(\\StatVarY{reg}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatVarY}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsdx-158",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatSDX",
              "title": "StatSDX (src/faststats-m2-getters.code.tex)",
              "summary": "M2.5 Tương quan & Hồi quy (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatSDX { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_sd_x:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { mode } { sample } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_sd_y:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSDX."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_sd_x:nnn",
                  "targetId": "stat-compute-int-faststats-get-sd-x-nnn-170",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_sd_y:nnn",
                  "targetId": "stat-compute-int-faststats-get-sd-y-nnn-171",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSDX{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nĐộ lệch chuẩn tổng thể của \\(X\\): \\(\\StatSDX{id=reg, mode=pop}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatSDX}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statsdy-159",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatSDY",
              "title": "StatSDY (src/faststats-m2-getters.code.tex)",
              "summary": "M2.5 Tương quan & Hồi quy (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatSDY { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_sd_y:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { mode } { sample } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_var_x:nn #1#2\n  { \\faststats_get_var_x:nnn {#1} { sample } {#2} }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatSDY."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_sd_y:nnn",
                  "targetId": "stat-compute-int-faststats-get-sd-y-nnn-171",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_var_x:nn",
                  "targetId": "stat-compute-int-faststats-get-var-x-nn-172",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_var_x:nnn",
                  "targetId": "stat-compute-int-faststats-get-var-x-nnn-168",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatSDY{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nĐộ lệch chuẩn tổng thể của \\(Y\\): \\(\\StatSDY{id=reg, mode=pop}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatSDY}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statpredicty-160",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatPredictY",
              "title": "StatPredictY (src/faststats-m2-getters.code.tex)",
              "summary": "M2.5 Tương quan & Hồi quy (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatPredictY { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_predict_y:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { 0 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 6B. Bảng chéo 2 chiều (6 Getters) ---\n\\cs_new:Npn \\faststats_get_row_total:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPredictY."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_predict_y:nnn",
                  "targetId": "stat-compute-int-faststats-get-predict-y-nnn-173",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_row_total:nnn",
                  "targetId": "stat-compute-int-faststats-get-row-total-nnn-174",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPredictY{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nDự báo tại \\(x=6\\): \\(\\hat{y}(6) = \\StatPredictY{id=reg, x=6}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatPredictY}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statrowtotal-161",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatRowTotal",
              "title": "StatRowTotal (src/faststats-m2-getters.code.tex)",
              "summary": "M2.6 Bảng chéo & Chuỗi Thời gian (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatRowTotal { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_row_total:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { row } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_col_total:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\prop_item:cn { g__faststats_#1_metrics_prop } { col_total_#2 } } }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatRowTotal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_row_total:nnn",
                  "targetId": "stat-compute-int-faststats-get-row-total-nnn-174",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_col_total:nnn",
                  "targetId": "stat-compute-int-faststats-get-col-total-nnn-175",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_format_fp:nnn",
                  "targetId": "stat-compute-int-faststats-format-fp-nnn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatRowTotal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\nTổng hàng 1: \\(\\StatRowTotal{id=ct, row=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatRowTotal}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcoltotal-162",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatColTotal",
              "title": "StatColTotal (src/faststats-m2-getters.code.tex)",
              "summary": "M2.6 Bảng chéo & Chuỗi Thời gian (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatColTotal { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_col_total:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { col } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_cell_at:nnnn #1#2#3#4\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatColTotal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_col_total:nnn",
                  "targetId": "stat-compute-int-faststats-get-col-total-nnn-175",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_cell_at:nnnn",
                  "targetId": "stat-compute-int-faststats-get-cell-at-nnnn-176",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatColTotal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\nTổng cột 1: \\(\\StatColTotal{id=ct, col=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatColTotal}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statcellat-163",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatCellAt",
              "title": "StatCellAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.6 Bảng chéo & Chuỗi Thời gian (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatCellAt { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_get_cell_at:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { row } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { col } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_expected_cell_at:nnnn #1#2#3#4",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatCellAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_cell_at:nnnn",
                  "targetId": "stat-compute-int-faststats-get-cell-at-nnnn-176",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_expected_cell_at:nnnn",
                  "targetId": "stat-compute-int-faststats-get-expected-cell-at-nnnn-177",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatCellAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\nÔ (2,2): \\(\\StatCellAt{id=ct, row=2, col=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatCellAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexpectedcellat-164",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatExpectedCellAt",
              "title": "StatExpectedCellAt (src/faststats-m2-getters.code.tex)",
              "summary": "M2.6 Bảng chéo & Chuỗi Thời gian (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExpectedCellAt { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_get_expected_cell_at:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { row } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { col } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\__faststats_define_prop_getter:Nnn \\StatChiSquare { chi_square } { chi_square }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExpectedCellAt."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_expected_cell_at:nnnn",
                  "targetId": "stat-compute-int-faststats-get-expected-cell-at-nnnn-177",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_define_prop_getter:Nnn",
                  "targetId": "stat-compute-int-faststats-define-prop-getter-nnn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExpectedCellAt{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\nKỳ vọng ô (1,1): \\(\\StatExpectedCellAt{id=ct, row=1, col=1}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatExpectedCellAt}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgrowthabs-165",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatGrowthAbs",
              "title": "StatGrowthAbs (src/faststats-m2-getters.code.tex)",
              "summary": "M2.6 Bảng chéo & Chuỗi Thời gian (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatGrowthAbs { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_get_growth_abs:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { from } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { to } { 2 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\cs_new:Npn \\faststats_get_growth_rate:nnnn #1#2#3#4",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGrowthAbs."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_growth_abs:nnnn",
                  "targetId": "stat-compute-int-faststats-get-growth-abs-nnnn-178",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_get_growth_rate:nnnn",
                  "targetId": "stat-compute-int-faststats-get-growth-rate-nnnn-179",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGrowthAbs{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateSeries{id=dt, data={2022/100, 2023/120, 2024/144}}\nTăng trưởng tuyệt đối (kỳ 1\\(\\to\\)2): \\(\\StatGrowthAbs{id=dt, from=1, to=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatGrowthAbs}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statgrowthrate-166",
              "groupId": "stat-compute-grp-7-thong-ke-mo-ta-xac-suat-hoi-quy",
              "name": "\\StatGrowthRate",
              "title": "StatGrowthRate (src/faststats-m2-getters.code.tex)",
              "summary": "M2.6 Bảng chéo & Chuỗi Thời gian (9 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatGrowthRate { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_get_growth_rate:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { from } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { to } { 2 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\__faststats_define_prop_getter:Nnn \\StatCAGR { cagr } { cagr }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGrowthRate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_get_growth_rate:nnnn",
                  "targetId": "stat-compute-int-faststats-get-growth-rate-nnnn-179",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_define_prop_getter:Nnn",
                  "targetId": "stat-compute-int-faststats-define-prop-getter-nnn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGrowthRate{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateSeries{id=dt, data={2022/100, 2023/120, 2024/144}}\nTốc độ tăng trưởng (kỳ 1\\(\\to\\)2): \\(\\StatGrowthRate{id=dt, from=1, to=2}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatGrowthRate}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
          "name": "8. Truy xuất Giá trị, Bộ lặp & Xuất IR",
          "description": "Nhóm lệnh 8. Truy xuất Giá trị, Bộ lặp & Xuất IR thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statval-167",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatVal",
              "title": "StatVal (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatVal { m }\n  { \\__faststats_val_dot_split:w #1.__fs_nodot__\\q_stop }\n\n\\cs_new_protected:Npn \\__faststats_val_strict_dot:w #1.#2\\q_stop\n  {\n    \\tl_set:Nx \\l__faststats_id_tl { \\tl_trim_spaces:n {#1} }\n    \\tl_set:Nx \\l__faststats_key_tl { \\tl_trim_spaces:n {#2} }\n    \\prop_if_in:NVTF \\g__faststats_registry_prop \\l__faststats_id_tl\n      { \\__faststats_val_strict_get:VV \\l__faststats_id_tl \\l__faststats_key_tl }\n      {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_val_dot_split:w",
                  "targetId": "stat-compute-int-faststats-val-dot-split-w-180",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_val_strict_dot:w",
                  "targetId": "stat-compute-int-faststats-val-strict-dot-w-181",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTruy xuất thô expandable: \\(\\bar{x} = \\StatVal{toan10.mean}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatVal}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statvalstrict-168",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatValStrict",
              "title": "StatValStrict (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewDocumentCommand \\StatValStrict { m }\n  {\n    \\tl_if_in:nnTF {#1} { . }\n      { \\__faststats_val_strict_dot:w #1\\q_stop }\n      {\n        \\faststats_raise_msg:nnn { missing-field } { } { #1 }\n        na\n      }\n  }\n\\cs_new:Npn \\__faststats_print_dot:nw #1#2.#3\\q_stop",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_val_strict_dot:w",
                  "targetId": "stat-compute-int-faststats-val-strict-dot-w-181",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_raise_msg:nnn",
                  "targetId": "stat-compute-int-faststats-raise-msg-nnn-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_print_dot:nw",
                  "targetId": "stat-compute-int-faststats-print-dot-nw-182",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTruy xuất chặt chẽ: \\(\\bar{x} = \\StatValStrict{toan10.mean}\\).",
              "previewLatex": "\\texttt{\\textbackslash StatValStrict}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statprint-169",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatPrint",
              "title": "StatPrint (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewDocumentCommand \\StatPrint { O{} m O{} }\n  {\n    \\tl_if_in:nnT {#2} { . }\n      {\n        \\tl_if_blank:nTF {#3}\n          {\n            \\exp_args:Ne \\__faststats_print_dot:nw\n              { \\__faststats_kv_extract:nnn {#1} { round } { } }\n              #2\\q_stop\n          }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_print_dot:nw",
                  "targetId": "stat-compute-int-faststats-print-dot-nw-182",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPrint",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nIn làm tròn 2 chữ số: \\(\\StatPrint{toan10.sd_sample}[round=2]\\).",
              "previewLatex": "\\texttt{\\textbackslash StatPrint}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statget-170",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatGet",
              "title": "StatGet (src/faststats-m2-getters.code.tex)",
              "summary": "M2.7 Lô, Biểu thức, Symbolic & Access (10 lệnh)",
              "definition": "\\NewDocumentCommand \\StatGet { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      {\n        \\peek_meaning:NTF \\c_group_begin_token\n          { \\__faststats_get_legacy:nnn {#1} {#2} }\n          { \\__faststats_get_into_exec:nnn {#2} {#1} { } }\n      }\n      { \\__faststats_get_into_exec:nnn {#2} {#3} { } }\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_get_legacy:nnn",
                  "targetId": "stat-compute-int-faststats-get-legacy-nnn-185",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_get_into_exec:nnn",
                  "targetId": "stat-compute-int-faststats-get-into-exec-nnn-184",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatGet",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\n\\StatGet{toan10.mean}[into=\\MyMean, round=2]\nGiá trị lưu vào macro: \\(\\MyMean\\).",
              "previewLatex": "\\texttt{\\textbackslash StatGet}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmaprows-171",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatMapRows",
              "title": "StatMapRows (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.8 Bộ lặp Cấu trúc (4 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMapRows { m +m }\n  {\n    \\__faststats_parse_map_kv:n {#1}\n    \\faststats_map_rows:VVn \\l__faststats_id_tl \\l__faststats_map_round_tl {#2}\n  }\n\n% --- 2. \\StatMapCells ---\n\\cs_new_protected:Npn \\__faststats_append_cell_call:Nnnnnnnn #1#2#3#4#5#6#7#8\n  { \\tl_put_right:Nx #1 { \\exp_not:o { \\__faststats_map_cells_cb:nnnnnnn {#2}{#3}{#4}{#5}{#6}{#7}{#8} } } }\n\\cs_generate_variant:Nn \\__faststats_append_cell_call:Nnnnnnnn { Neeeeeee }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMapRows."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_map_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-map-kv-n-187",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_append_cell_call:Nnnnnnnn",
                  "targetId": "stat-compute-int-faststats-append-cell-call-nnnnnnnn-188",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMapRows{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\begin{tabular}{cccc}\\hline\nNhóm & Cận dưới & Cận trên & Tần số \\\\\\hline\n\\StatMapRows{id=diem_thi, round=2}{#1 & #2 & #3 & #4 \\\\\\hline}\n\\end{tabular}",
              "previewLatex": "\\texttt{\\textbackslash StatMapRows}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmapcells-172",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatMapCells",
              "title": "StatMapCells (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.8 Bộ lặp Cấu trúc (4 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMapCells { m +m }\n  {\n    \\__faststats_parse_map_kv:n {#1}\n    \\faststats_map_cells:VVn \\l__faststats_id_tl \\l__faststats_map_round_tl {#2}\n  }\n\n% --- 3. \\StatMapMultiSeries ---\n\\cs_new_protected:Npn \\__faststats_append_ms_call:Nnnnn #1#2#3#4#5\n  { \\tl_put_right:Nx #1 { \\exp_not:o { \\__faststats_map_ms_cb:nnnn {#2}{#3}{#4}{#5} } } }\n\\cs_generate_variant:Nn \\__faststats_append_ms_call:Nnnnn { Neeee }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMapCells."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_map_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-map-kv-n-187",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_append_ms_call:Nnnnn",
                  "targetId": "stat-compute-int-faststats-append-ms-call-nnnnn-189",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMapCells{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\n\\begin{tabular}{cccc}\\hline\nHàng & Cột & Thực tế & Kỳ vọng \\\\\\hline\n\\StatMapCells{id=ct, round=2}{#3 & #4 & #5 & #6 \\\\\\hline}\n\\end{tabular}",
              "previewLatex": "\\texttt{\\textbackslash StatMapCells}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmapmultiseries-173",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatMapMultiSeries",
              "title": "StatMapMultiSeries (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.8 Bộ lặp Cấu trúc (4 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMapMultiSeries { m +m }\n  {\n    \\__faststats_parse_map_kv:n {#1}\n    \\faststats_map_multiseries:VVn \\l__faststats_id_tl \\l__faststats_map_round_tl {#2}\n  }\n\n% --- 4. \\StatMapBivariate ---\n\\cs_new_protected:Npn \\__faststats_append_biv_call:Nnnnnnn #1#2#3#4#5#6#7\n  { \\tl_put_right:Nx #1 { \\exp_not:o { \\__faststats_map_biv_cb:nnnnnn {#2}{#3}{#4}{#5}{#6}{#7} } } }\n\\cs_generate_variant:Nn \\__faststats_append_biv_call:Nnnnnnn { Neeeeee }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMapMultiSeries."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_map_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-map-kv-n-187",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_append_biv_call:Nnnnnnn",
                  "targetId": "stat-compute-int-faststats-append-biv-call-nnnnnnn-190",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMapMultiSeries{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateMultiSeries{id=ms1, labels={2022, 2023}, series={A={10, 20}, B={5, 15}}}\n\\StatMapMultiSeries{id=ms1}{[#1:#2:#3] }",
              "previewLatex": "\\texttt{\\textbackslash StatMapMultiSeries}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmapbivariate-174",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatMapBivariate",
              "title": "StatMapBivariate (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.8 Bộ lặp Cấu trúc (4 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMapBivariate { m +m }\n  {\n    \\__faststats_parse_map_kv:n {#1}\n    \\faststats_map_bivariate:VVn \\l__faststats_id_tl \\l__faststats_map_round_tl {#2}\n  }\n\n% ============================================================================\n% PHÂN NHÓM 2.3B: XUẤT TỌA ĐỘ & ĐƯỜNG CONG BIỂU ĐỒ (5 EXPANDABLE EXPORTS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMapBivariate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__faststats_parse_map_kv:n",
                  "targetId": "stat-compute-int-faststats-parse-map-kv-n-187",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMapBivariate{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\n\\StatMapBivariate{id=reg, round=2}{(#2,#3) }",
              "previewLatex": "\\texttt{\\textbackslash StatMapBivariate}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportcoords-175",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportCoords",
              "title": "StatExportCoords (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportCoords { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_export_coords:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { y } { freq } }\n      { \\__faststats_kv_extract:nnn {#1} { x } { value } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 6. \\StatExportHistRects ---",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportCoords."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_coords:nnnn",
                  "targetId": "stat-compute-int-faststats-export-coords-nnnn-191",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nTọa độ xuất: \\texttt{\\StatExportCoords{id=diem_thi, y=freq, x=value}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportCoords}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexporthistrects-176",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportHistRects",
              "title": "StatExportHistRects (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportHistRects { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_export_hist_rects:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { y } { freq } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 7. \\StatExportOgiveCoords ---\n\\cs_new:Npn \\__faststats_ogive_metric:n #1",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportHistRects."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_hist_rects:nnn",
                  "targetId": "stat-compute-int-faststats-export-hist-rects-nnn-192",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_ogive_metric:n",
                  "targetId": "stat-compute-int-faststats-ogive-metric-n-193",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportHistRects{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nHình chữ nhật histogram: \\texttt{\\StatExportHistRects{id=diem_thi, y=freq}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportHistRects}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportogivecoords-177",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportOgiveCoords",
              "title": "StatExportOgiveCoords (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportOgiveCoords { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_export_ogive_coords:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { y } { freq } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 8. \\StatExportFreqPolygon ---\n\\cs_new:Npn \\__faststats_export_polygon_aux:nnnnn #1#2#3#4#5",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportOgiveCoords."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_ogive_coords:nnn",
                  "targetId": "stat-compute-int-faststats-export-ogive-coords-nnn-194",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_export_polygon_aux:nnnnn",
                  "targetId": "stat-compute-int-faststats-export-polygon-aux-nnnnn-195",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportOgiveCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nTọa độ ogive: \\texttt{\\StatExportOgiveCoords{id=diem_thi, y=freq}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportOgiveCoords}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportfreqpolygon-178",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportFreqPolygon",
              "title": "StatExportFreqPolygon (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportFreqPolygon { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_export_freq_polygon:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { y } { freq } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n      { \\__faststats_kv_extract:nnn {#1} { anchor } { bounds } }\n  }\n\n% --- 9. \\StatExportStepCDF ---",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportFreqPolygon."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_freq_polygon:nnnn",
                  "targetId": "stat-compute-int-faststats-export-freq-polygon-nnnn-196",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportFreqPolygon{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nĐa giác tần số: \\texttt{\\StatExportFreqPolygon{id=diem_thi, y=freq}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportFreqPolygon}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportstepcdf-179",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportStepCDF",
              "title": "StatExportStepCDF (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportStepCDF { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_export_step_cdf:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% ============================================================================\n% PHÂN NHÓM 2.3C: XUẤT DỮ LIỆU BIỂU ĐỒ CHUYÊN BIỆT (4 EXPANDABLE EXPORTS)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportStepCDF."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_step_cdf:nn",
                  "targetId": "stat-compute-int-faststats-export-step-cdf-nn-197",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportStepCDF{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\nTọa độ bậc thang CDF: \\texttt{\\StatExportStepCDF{id=rv_x}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportStepCDF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportboxsummary-180",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportBoxSummary",
              "title": "StatExportBoxSummary (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportBoxSummary { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_export_box_summary:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { mode } { tukey } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 11. \\StatExportPieAngles ---\n\\cs_new:Npn \\__faststats_pie_loop:nnnnn #1#2#3#4#5",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportBoxSummary."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_box_summary:nnn",
                  "targetId": "stat-compute-int-faststats-export-box-summary-nnn-198",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_pie_loop:nnnnn",
                  "targetId": "stat-compute-int-faststats-pie-loop-nnnnn-199",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportBoxSummary{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRaw{id=toan10, values={7, 8, 6, 8, 9, 7, 10, 8, 2}}\nTóm tắt hộp Tukey: \\texttt{\\StatExportBoxSummary{id=toan10, mode=tukey}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportBoxSummary}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportpieangles-181",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportPieAngles",
              "title": "StatExportPieAngles (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportPieAngles { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_export_pie_angles:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { start } { 90 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 12. \\StatExportScatterCoords ---\n\\cs_new:Npn \\__faststats_scatter_loop:nnnn #1#2#3#4",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportPieAngles."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_pie_angles:nnn",
                  "targetId": "stat-compute-int-faststats-export-pie-angles-nnn-200",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_scatter_loop:nnnn",
                  "targetId": "stat-compute-int-faststats-scatter-loop-nnnn-201",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportPieAngles{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateCategorical{id=hoc_luc, data={Gioi/12, Kha/20, TB/8}}\nGóc biểu đồ tròn: \\texttt{\\StatExportPieAngles{id=hoc_luc, start=0}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportPieAngles}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportscattercoords-182",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportScatterCoords",
              "title": "StatExportScatterCoords (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportScatterCoords { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_export_scatter_coords:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 13. \\StatExportRegressionSegment ---\n\\cs_new:Npn \\__faststats_biv_minmax_x:nnnnn #1#2#3#4#5\n  {",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportScatterCoords."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_scatter_coords:nn",
                  "targetId": "stat-compute-int-faststats-export-scatter-coords-nn-202",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_biv_minmax_x:nnnnn",
                  "targetId": "stat-compute-int-faststats-biv-minmax-x-nnnnn-203",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportScatterCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nTọa độ tán xạ: \\texttt{\\StatExportScatterCoords{id=reg}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportScatterCoords}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportregressionsegment-183",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportRegressionSegment",
              "title": "StatExportRegressionSegment (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportRegressionSegment { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_export_regression_segment:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { xmin } { } }\n      { \\__faststats_kv_extract:nnn {#1} { xmax } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportRegressionSegment."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_regression_segment:nnnn",
                  "targetId": "stat-compute-int-faststats-export-regression-segment-nnnn-204",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportRegressionSegment{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\nĐoạn hồi quy: \\texttt{\\StatExportRegressionSegment{id=reg, round=2}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportRegressionSegment}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportdelimited-184",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportDelimited",
              "title": "StatExportDelimited (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportDelimited { m }\n  {\n    \\__faststats_exp_call_v:Neeeee \\faststats_export_delimited:nnnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { col_sep } { ,~ } }\n      { \\__faststats_kv_extract:nnn {#1} { row_sep } { ;~ } }\n      { \\__faststats_kv_extract:nnn {#1} { fields } { label, value, weight } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportDelimited."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_delimited:nnnnn",
                  "targetId": "stat-compute-int-faststats-export-delimited-nnnnn-205",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportDelimited{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\nXuất phân tách: \\texttt{\\StatExportDelimited{id=rv_x, col_sep={|}, row_sep={;}, fields={index, value, weight}}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportDelimited}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportcontingencymatrix-185",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportContingencyMatrix",
              "title": "StatExportContingencyMatrix (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportContingencyMatrix { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_export_contingency_matrix:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { include_margins } { false } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% ============================================================================\n% PHÂN NHÓM 2.3E: CẦU NỐI TÍCH HỢP LIÊN MODULE (2 EXPANDABLE EXPORTS)",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportContingencyMatrix."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_contingency_matrix:nnn",
                  "targetId": "stat-compute-int-faststats-export-contingency-matrix-nnn-206",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportContingencyMatrix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateContingency{id=ct, rows={Nam, Nu}, cols={Dat, Truot}, data={18, 2 ; 12, 8}}\nMa trận bảng chéo: \\texttt{\\StatExportContingencyMatrix{id=ct, include_margins=true}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportContingencyMatrix}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexporttickspecs-186",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportTickSpecs",
              "title": "StatExportTickSpecs (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportTickSpecs { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_export_tick_specs:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { mode } { } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n% --- 18. \\StatExportForPlotEngine ---\n\\cs_new:Npn \\faststats_export_for_plot_engine:nnn #1#2#3",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportTickSpecs."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_tick_specs:nnn",
                  "targetId": "stat-compute-int-faststats-export-tick-specs-nnn-207",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\faststats_export_for_plot_engine:nnn",
                  "targetId": "stat-compute-int-faststats-export-for-plot-engine-nnn-208",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportTickSpecs{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nMốc chia trục: \\texttt{\\StatExportTickSpecs{id=diem_thi, mode=bounds}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportTickSpecs}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-cmd-statexportforplotengine-187",
              "groupId": "stat-compute-grp-8-truy-xuat-gia-tri-bo-lap-xuat-ir",
              "name": "\\StatExportForPlotEngine",
              "title": "StatExportForPlotEngine (src/faststats-m2-irexport.code.tex)",
              "summary": "M2.9 Xuất IR Trung gian (13 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatExportForPlotEngine { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_export_for_plot_engine:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { kind } { histogram } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n  }\n\n\\endinput",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatExportForPlotEngine."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\faststats_export_for_plot_engine:nnn",
                  "targetId": "stat-compute-int-faststats-export-for-plot-engine-nnn-208",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_kv_extract:nnn",
                  "targetId": "stat-compute-int-faststats-kv-extract-nnn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatExportForPlotEngine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\nGói dữ liệu vẽ: \\texttt{\\StatExportForPlotEngine{id=diem_thi, kind=histogram, round=2}}.",
              "previewLatex": "\\texttt{\\textbackslash StatExportForPlotEngine}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại src/faststats-m2-irexport.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
          "name": "9. Vẽ Biểu đồ Thống kê (fastplots)",
          "description": "Nhóm lệnh 9. Vẽ Biểu đồ Thống kê (fastplots) thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-statplothistogram-188",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatPlotHistogram",
              "title": "StatPlotHistogram (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatPlotHistogram { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_histogram:nn {#1} {#2} }\n      { \\fastplots_plot_histogram:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 2. \\StatPlotOgive[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPlotHistogram."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_histogram:nn",
                  "targetId": "stat-compute-int-fastplots-plot-histogram-nn-213",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPlotHistogram",
                "parameters": []
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatPlotHistogram[theme=modern_flat, y=freq, width=7cm, height=4cm, xlabel={Điểm}, ylabel={Tần số}]{diem_thi}",
              "previewLatex": "\\texttt{\\textbackslash StatPlotHistogram}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statplotogive-189",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatPlotOgive",
              "title": "StatPlotOgive (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatPlotOgive { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_ogive:nn {#1} {#2} }\n      { \\fastplots_plot_ogive:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 3. \\StatPlotPie[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPlotOgive."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_ogive:nn",
                  "targetId": "stat-compute-int-fastplots-plot-ogive-nn-214",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPlotOgive",
                "parameters": []
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatPlotOgive[theme=modern_flat, show quartiles=true, width=7cm, height=4cm, xlabel={Điểm}, ylabel={Tần số tích lũy}]{diem_thi}",
              "previewLatex": "\\texttt{\\textbackslash StatPlotOgive}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statplotpie-190",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatPlotPie",
              "title": "StatPlotPie (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatPlotPie { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_pie:nn {#1} {#2} }\n      { \\fastplots_plot_pie:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 4. \\StatPlotScatter[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPlotPie."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_pie:nn",
                  "targetId": "stat-compute-int-fastplots-plot-pie-nn-215",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPlotPie",
                "parameters": []
              },
              "exampleCode": "\\StatCreateCategorical{id=hoc_luc, data={Gioi/12, Kha/20, TB/8}}\n\\StatPlotPie[theme=cornell_pastel, donut=0.45, label mode=auto, legend=right, radius=1.8cm]{hoc_luc}",
              "previewLatex": "\\texttt{\\textbackslash StatPlotPie}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statplotscatter-191",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatPlotScatter",
              "title": "StatPlotScatter (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatPlotScatter { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_scatter:nn {#1} {#2} }\n      { \\fastplots_plot_scatter:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 5. \\StatPlotStepCDF[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPlotScatter."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_scatter:nn",
                  "targetId": "stat-compute-int-fastplots-plot-scatter-nn-216",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPlotScatter",
                "parameters": []
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\n\\StatPlotScatter[theme=academic_serif, regression=true, show eq=true, width=7cm, height=4cm, xlabel={\\(x\\)}, ylabel={\\(y\\)}]{reg}",
              "previewLatex": "\\texttt{\\textbackslash StatPlotScatter}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statplotstepcdf-192",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatPlotStepCDF",
              "title": "StatPlotStepCDF (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatPlotStepCDF { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_step_cdf:nn {#1} {#2} }\n      { \\fastplots_plot_step_cdf:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 6. NHÓM LỆNH CẦU NỐI CẤP THẤP (ESCAPE HATCHES — ZERO BOILERPLATE)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPlotStepCDF."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_step_cdf:nn",
                  "targetId": "stat-compute-int-fastplots-plot-step-cdf-nn-217",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPlotStepCDF",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\n\\StatPlotStepCDF[theme=academic_serif, show jumps=true, show values=true, width=7cm, height=4cm, xlabel={\\(x\\)}, ylabel={\\(F(x)\\)}]{rv_x}",
              "previewLatex": "\\texttt{\\textbackslash StatPlotStepCDF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statplotcoords-193",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatPlotCoords",
              "title": "StatPlotCoords (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatPlotCoords { O{} m O{} }\n  {\n    \\tl_set:Nx \\l__fastplots_ir_tl {#2}\n    \\tl_if_blank:nTF {#3}\n      { \\__fastplots_draw_plot_coords:nn { #1 } { \\l__fastplots_ir_tl } }\n      { \\__fastplots_draw_plot_coords:nn { #3 } { \\l__fastplots_ir_tl } }\n  }\n\n% 6b. \\StatMapHistRects{id=..., y=..., round=...}{body}\n\\keys_define:nn { fastplots / map }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatPlotCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastplots_draw_plot_coords:nn",
                  "targetId": "stat-compute-int-fastplots-draw-plot-coords-nn-212",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatPlotCoords",
                "parameters": []
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\begin{tikzpicture}\n  \\StatPlotCoords[stat line]{ \\StatExportOgiveCoords{id=diem_thi, y=freq} }\n  \\node[above] at (5,0) {Ogive};\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash StatPlotCoords}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmaphistrects-194",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatMapHistRects",
              "title": "StatMapHistRects (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMapHistRects { m +m }\n  {\n    \\__fastplots_parse_map_kv:n {#1}\n    \\__fastplots_map_hist_rects:VVVn\n      \\l__fastplots_map_id_tl \\l__fastplots_map_y_tl \\l__fastplots_map_round_tl {#2}\n  }\n\n\\cs_new_protected:Npn \\__fastplots_map_pie_slices:nnnn #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#1}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMapHistRects."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastplots_parse_map_kv:n",
                  "targetId": "stat-compute-int-fastplots-parse-map-kv-n-219",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastplots_map_pie_slices:nnnn",
                  "targetId": "stat-compute-int-fastplots-map-pie-slices-nnnn-220",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMapHistRects{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\begin{tikzpicture}[scale=0.5]\n  \\StatMapHistRects{id=diem_thi, y=freq}{ \\path[draw=black, fill=blue!20] (#2,0) rectangle (#3,#4); \\node[above] at ({(#2+#3)/2},#4) {#4}; }\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash StatMapHistRects}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmappieslices-195",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatMapPieSlices",
              "title": "StatMapPieSlices (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMapPieSlices { m +m }\n  {\n    \\__fastplots_parse_map_kv:n {#1}\n    \\__fastplots_map_pie_slices:VVVn\n      \\l__fastplots_map_id_tl \\l__fastplots_map_start_tl \\l__fastplots_map_round_tl {#2}\n  }\n\n\\cs_new_protected:Npn \\__fastplots_map_step_cdf:nnnn #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#1}",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMapPieSlices."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastplots_parse_map_kv:n",
                  "targetId": "stat-compute-int-fastplots-parse-map-kv-n-219",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastplots_map_step_cdf:nnnn",
                  "targetId": "stat-compute-int-fastplots-map-step-cdf-nnnn-221",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__faststats_assert_exists:nTF",
                  "targetId": "stat-compute-int-faststats-assert-exists-ntf-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMapPieSlices{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateCategorical{id=hoc_luc, data={Gioi/12, Kha/20, TB/8}}\n\\begin{tikzpicture}\n  \\StatMapPieSlices{id=hoc_luc, start=0}{ \\fill[draw=white, fill=blue!30] (0,0) -- (#2:1.5) arc (#2:#3:1.5) -- cycle; \\node at ({(#2+#3)/2}:1.0) {#1}; }\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash StatMapPieSlices}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statmapstepcdf-196",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatMapStepCDF",
              "title": "StatMapStepCDF (drivers/fastplots-charts.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatMapStepCDF { m +m }\n  {\n    \\__fastplots_parse_map_kv:n {#1}\n    \\__fastplots_map_step_cdf:VVVn\n      \\l__fastplots_map_id_tl \\l__fastplots_map_xmin_tl \\l__fastplots_map_xmax_tl {#2}\n  }\n\n% --- Canonical Option A aliases (design-013 N1) ---\n\\NewCommandCopy \\StatDrawHistogram \\StatPlotHistogram\n\\NewCommandCopy \\StatDrawOgive \\StatPlotOgive",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatMapStepCDF."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastplots_parse_map_kv:n",
                  "targetId": "stat-compute-int-fastplots-parse-map-kv-n-219",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatMapStepCDF{<id/arg>}{<arg2>}",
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
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\n\\begin{tikzpicture}\n  \\StatMapStepCDF{id=rv_x}{ \\draw[thick, blue] (#1,#3) -- (#2,#3); \\fill (#1,#3) circle (1.5pt) node[above] {#3}; }\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash StatMapStepCDF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdrawhistogram-197",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatDrawHistogram",
              "title": "StatDrawHistogram (drivers/fastplots-charts.code.tex)",
              "summary": "Vẽ biểu đồ",
              "definition": "\\NewCommandCopy \\StatDrawHistogram \\StatPlotHistogram\n\n% Tham chiếu định nghĩa gốc (drivers/fastplots-charts.code.tex):\n\\NewDocumentCommand \\StatPlotHistogram { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_histogram:nn {#1} {#2} }\n      { \\fastplots_plot_histogram:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 2. \\StatPlotOgive[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDrawHistogram."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_histogram:nn",
                  "targetId": "stat-compute-int-fastplots-plot-histogram-nn-213",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDrawHistogram",
                "parameters": []
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatDrawHistogram[theme=modern_flat, y=freq, width=7cm, height=4cm, xlabel={Điểm}, ylabel={Tần số}]{diem_thi}",
              "previewLatex": "\\texttt{\\textbackslash StatDrawHistogram}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdrawogive-198",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatDrawOgive",
              "title": "StatDrawOgive (drivers/fastplots-charts.code.tex)",
              "summary": "Vẽ biểu đồ",
              "definition": "\\NewCommandCopy \\StatDrawOgive \\StatPlotOgive\n\n% Tham chiếu định nghĩa gốc (drivers/fastplots-charts.code.tex):\n\\NewDocumentCommand \\StatPlotOgive { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_ogive:nn {#1} {#2} }\n      { \\fastplots_plot_ogive:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 3. \\StatPlotPie[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDrawOgive."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_ogive:nn",
                  "targetId": "stat-compute-int-fastplots-plot-ogive-nn-214",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDrawOgive",
                "parameters": []
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatDrawOgive[theme=modern_flat, show quartiles=true, width=7cm, height=4cm, xlabel={Điểm}, ylabel={Tần số tích lũy}]{diem_thi}",
              "previewLatex": "\\texttt{\\textbackslash StatDrawOgive}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdrawpie-199",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatDrawPie",
              "title": "StatDrawPie (drivers/fastplots-charts.code.tex)",
              "summary": "Vẽ biểu đồ",
              "definition": "\\NewCommandCopy \\StatDrawPie \\StatPlotPie\n\n% Tham chiếu định nghĩa gốc (drivers/fastplots-charts.code.tex):\n\\NewDocumentCommand \\StatPlotPie { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_pie:nn {#1} {#2} }\n      { \\fastplots_plot_pie:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 4. \\StatPlotScatter[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDrawPie."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_pie:nn",
                  "targetId": "stat-compute-int-fastplots-plot-pie-nn-215",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDrawPie",
                "parameters": []
              },
              "exampleCode": "\\StatCreateCategorical{id=hoc_luc, data={Gioi/12, Kha/20, TB/8}}\n\\StatDrawPie[theme=cornell_pastel, donut=0.45, label mode=auto, legend=right, radius=1.8cm]{hoc_luc}",
              "previewLatex": "\\texttt{\\textbackslash StatDrawPie}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdrawscatter-200",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatDrawScatter",
              "title": "StatDrawScatter (drivers/fastplots-charts.code.tex)",
              "summary": "Vẽ biểu đồ",
              "definition": "\\NewCommandCopy \\StatDrawScatter \\StatPlotScatter\n\n% Tham chiếu định nghĩa gốc (drivers/fastplots-charts.code.tex):\n\\NewDocumentCommand \\StatPlotScatter { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_scatter:nn {#1} {#2} }\n      { \\fastplots_plot_scatter:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 5. \\StatPlotStepCDF[<options>]{<id>}\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDrawScatter."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_scatter:nn",
                  "targetId": "stat-compute-int-fastplots-plot-scatter-nn-216",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDrawScatter",
                "parameters": []
              },
              "exampleCode": "\\StatCreateBivariate{id=reg, data={1/2, 2/4, 3/5, 4/4, 5/5}}\n\\StatDrawScatter[theme=academic_serif, regression=true, show eq=true, width=7cm, height=4cm, xlabel={\\(x\\)}, ylabel={\\(y\\)}]{reg}",
              "previewLatex": "\\texttt{\\textbackslash StatDrawScatter}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdrawstepcdf-201",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatDrawStepCDF",
              "title": "StatDrawStepCDF (drivers/fastplots-charts.code.tex)",
              "summary": "Vẽ biểu đồ",
              "definition": "\\NewCommandCopy \\StatDrawStepCDF \\StatPlotStepCDF\n\n% Tham chiếu định nghĩa gốc (drivers/fastplots-charts.code.tex):\n\\NewDocumentCommand \\StatPlotStepCDF { O{} m O{} }\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\fastplots_plot_step_cdf:nn {#1} {#2} }\n      { \\fastplots_plot_step_cdf:nn {#3} {#2} }\n  }\n\n% ============================================================================\n% 6. NHÓM LỆNH CẦU NỐI CẤP THẤP (ESCAPE HATCHES — ZERO BOILERPLATE)\n% ============================================================================",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDrawStepCDF."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_plot_step_cdf:nn",
                  "targetId": "stat-compute-int-fastplots-plot-step-cdf-nn-217",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDrawStepCDF",
                "parameters": []
              },
              "exampleCode": "\\StatCreateRV{id=rv_x, data={-1/0.2, 0/0.5, 1/0.3}}\n\\StatDrawStepCDF[theme=academic_serif, show jumps=true, show values=true, width=7cm, height=4cm, xlabel={\\(x\\)}, ylabel={\\(F(x)\\)}]{rv_x}",
              "previewLatex": "\\texttt{\\textbackslash StatDrawStepCDF}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdrawcoords-202",
              "groupId": "stat-compute-grp-9-ve-bieu-do-thong-ke-fastplots",
              "name": "\\StatDrawCoords",
              "title": "StatDrawCoords (drivers/fastplots-charts.code.tex)",
              "summary": "Vẽ biểu đồ",
              "definition": "\\NewCommandCopy \\StatDrawCoords \\StatPlotCoords\n\n% Tham chiếu định nghĩa gốc (drivers/fastplots-charts.code.tex):\n\\NewDocumentCommand \\StatPlotCoords { O{} m O{} }\n  {\n    \\tl_set:Nx \\l__fastplots_ir_tl {#2}\n    \\tl_if_blank:nTF {#3}\n      { \\__fastplots_draw_plot_coords:nn { #1 } { \\l__fastplots_ir_tl } }\n      { \\__fastplots_draw_plot_coords:nn { #3 } { \\l__fastplots_ir_tl } }\n  }\n\n% 6b. \\StatMapHistRects{id=..., y=..., round=...}{body}\n\\keys_define:nn { fastplots / map }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDrawCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastplots_draw_plot_coords:nn",
                  "targetId": "stat-compute-int-fastplots-draw-plot-coords-nn-212",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDrawCoords",
                "parameters": []
              },
              "exampleCode": "\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\begin{tikzpicture}\n  \\StatDrawCoords[stat line]{ \\StatExportOgiveCoords{id=diem_thi, y=freq} }\n  \\node[above] at (5,0) {Ogive};\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash StatDrawCoords}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-charts.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-grp-10-he-thong-theme",
          "name": "10. Hệ thống Theme",
          "description": "Nhóm lệnh 10. Hệ thống Theme thuộc gói faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-cmd-stattheme-203",
              "groupId": "stat-compute-grp-10-he-thong-theme",
              "name": "\\StatTheme",
              "title": "StatTheme (drivers/fastplots-themes.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\__fastplots_std_norm_theme:nN {#2} \\l_tmpa_tl\n        \\exp_args:NV \\fastplots_set_theme:n \\l_tmpa_tl\n      }\n      { \\fastplots_set_theme:n {#2} }\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastplots_std_norm_theme:nN",
                  "targetId": "stat-compute-int-fastplots-std-norm-theme-nn-222",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastplots_set_theme:n",
                  "targetId": "stat-compute-int-fastplots-set-theme-n-223",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatTheme*{<id/arg>}",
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
              "exampleCode": "\\StatTheme{sgk-vietnam}\n\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatDrawHistogram[y=freq, width=7cm, height=4cm]{diem_thi}",
              "previewLatex": "\\texttt{\\textbackslash StatTheme}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-themes.code.tex"
            },
            {
              "id": "stat-compute-cmd-statdefinetheme-204",
              "groupId": "stat-compute-grp-10-he-thong-theme",
              "name": "\\StatDefineTheme",
              "title": "StatDefineTheme (drivers/fastplots-themes.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewDocumentCommand \\StatDefineTheme { m O{sgk-vietnam} m }\n  {\n    \\fastplots_define_theme:nn {#1} {#3}\n    \\__fastplots_std_norm_theme:nN {#2} \\l_tmpb_tl\n    \\prop_gput:Nxx \\g__fastplots_themes_prop { #1.base } { \\l_tmpb_tl }\n  }\n\n\\NewExpandableDocumentCommand \\StatThemeStyle { m }\n  {\n    \\str_case:nnF { #1 }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastplots_define_theme:nn",
                  "targetId": "stat-compute-int-fastplots-define-theme-nn-225",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastplots_std_norm_theme:nN",
                  "targetId": "stat-compute-int-fastplots-std-norm-theme-nn-222",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\StatDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatDefineTheme{my-stat}[sgk-vietnam]{canvas-bg=white}\n\\StatTheme{my-stat}\n\\StatCreateGrouped{id=diem_thi, data={[5;6)/5, [6;7)/12, [7;8)/18, [8;9)/10, [9;10)/5}}\n\\StatDrawHistogram[y=freq, width=7cm, height=4cm]{diem_thi}",
              "previewLatex": "\\texttt{\\textbackslash StatDefineTheme}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-themes.code.tex"
            },
            {
              "id": "stat-compute-cmd-statthemestyle-205",
              "groupId": "stat-compute-grp-10-he-thong-theme",
              "name": "\\StatThemeStyle",
              "title": "StatThemeStyle (drivers/fastplots-themes.code.tex)",
              "summary": "Đồ họa fastplots.sty (11 lệnh)",
              "definition": "\\NewExpandableDocumentCommand \\StatThemeStyle { m }\n  {\n    \\str_case:nnF { #1 }\n      {\n        { theme } { \\tl_to_str:V \\g__fastplots_current_theme_tl }\n        { bg }    { \\tl_to_str:V \\g__fastplots_canvas_bg_tl }\n      }\n      { }\n  }",
              "packages": [
                {
                  "name": "faststats",
                  "purpose": "Gói chính cung cấp lệnh \\StatThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\StatThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\StatTheme{sgk-vietnam}\nTheme hiện hành: \\texttt{\\StatThemeStyle{theme}}, nền: \\texttt{\\StatThemeStyle{bg}}",
              "previewLatex": "\\texttt{\\textbackslash StatThemeStyle}\\;(\\text{gói }\\texttt{faststats.sty})",
              "exampleCaption": "Khai báo tại drivers/fastplots-themes.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của StatCompute.",
      "groups": [
        {
          "id": "stat-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong StatCompute/src/ và StatCompute/drivers/.",
          "commands": [
            {
              "id": "stat-compute-int-faststats-assert-exists-ntf-0",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_assert_exists:nTF",
              "title": "Hàm lõi expl3: \\__faststats_assert_exists:nTF",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-kernel.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_assert_exists:nTF #1#2#3\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      { #2 }\n      {\n        \\msg_error:nnn { faststats } { dataset-not-found } {#1}\n        #3\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_assert_exists:nTF",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_assert_exists:nTF",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_assert\\_exists:nTF}",
              "exampleCaption": "Định nghĩa tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-raise-msg-nn-1",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_raise_msg:nn",
              "title": "Hàm lõi expl3: \\faststats_raise_msg:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-kernel.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_raise_msg:nn #1#2\n  {\n    \\str_case:VnF \\g__faststats_on_error_tl\n      {\n        { silent }  { }\n        { warning } { \\msg_warning:nnn { faststats } { #1 } { #2 } }\n      }\n      { \\msg_error:nnn { faststats } { #1 } { #2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_raise_msg:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_raise_msg:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_raise\\_msg:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-raise-msg-nnn-2",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_raise_msg:nnn",
              "title": "Hàm lõi expl3: \\faststats_raise_msg:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-kernel.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_raise_msg:nnn #1#2#3\n  {\n    \\str_case:VnF \\g__faststats_on_error_tl\n      {\n        { silent }  { }\n        { warning } { \\msg_warning:nnnn { faststats } { #1 } { #2 } { #3 } }\n      }\n      { \\msg_error:nnnn { faststats } { #1 } { #2 } { #3 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_raise_msg:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_raise_msg:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_raise\\_msg:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-ver-code-w-4",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_ver_code:w",
              "title": "Hàm lõi expl3: \\__faststats_ver_code:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-kernel.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__faststats_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_ver_code:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_ver_code:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_ver\\_code:w}",
              "exampleCaption": "Định nghĩa tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-require-version-n-5",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_require_version:n",
              "title": "Hàm lõi expl3: \\__faststats_require_version:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-kernel.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 1 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0.0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_require_version:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_require_version:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_require\\_version:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-setup-restore-nnn-6",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_setup_restore:nnn",
              "title": "Hàm lõi expl3: \\__faststats_setup_restore:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-kernel.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__faststats_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__faststats_locale_tl { #2 }\n    \\tl_gset:Nn \\g__faststats_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__faststats_setup_restore_pack:n #1\n  { \\__faststats_setup_restore:nnn #1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_setup_restore:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_setup_restore:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_setup\\_restore:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-setup-restore-pack-n-7",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_setup_restore_pack:n",
              "title": "Hàm lõi expl3: \\__faststats_setup_restore_pack:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-kernel.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_setup_restore_pack:n #1\n  { \\__faststats_setup_restore:nnn #1 }\n\\cs_generate_variant:Nn \\__faststats_setup_restore_pack:n { V }\n\n\\NewDocumentCommand \\StatSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__faststats_setup_stack_seq\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_setup_restore_pack:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_setup_restore_pack:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_setup\\_restore\\_pack:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-kv-extract-nnn-8",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_kv_extract:nnn",
              "title": "Hàm lõi expl3: \\__faststats_kv_extract:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-keyval.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_kv_extract:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#1}\n      { #3 }\n      { \\__faststats_kv_comma_loop:nnw {#2} {#3} #1,\\q_nil\\q_stop }\n  }\n\n% --- 2. Bộ chuẩn hóa Shorthand cho Lệnh Non-Expandable ---",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_kv_extract:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_kv_extract:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_kv\\_extract:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-keyval.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-normalize-kv-shorthand-nn-9",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_normalize_kv_shorthand:nN",
              "title": "Hàm lõi expl3: \\__faststats_normalize_kv_shorthand:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-keyval.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_normalize_kv_shorthand:nN #1#2\n  {\n    \\tl_clear:N #2\n    \\clist_set:Nn \\l__faststats_tmpa_clist {#1}\n    \\clist_pop:NNTF \\l__faststats_tmpa_clist \\l__faststats_tmpb_tl\n      {\n        \\tl_if_in:NnTF \\l__faststats_tmpb_tl { = }\n          { \\tl_set:Nn #2 {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_normalize_kv_shorthand:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_normalize_kv_shorthand:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_normalize\\_kv\\_shorthand:nN}",
              "exampleCaption": "Định nghĩa tại src/faststats-keyval.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-parse-discrete-kv-n-12",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_parse_discrete_kv:n",
              "title": "Hàm lõi expl3: \\__faststats_parse_discrete_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_parse_discrete_kv:n #1\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_clear:N \\l__faststats_values_tl\n    \\tl_clear:N \\l__faststats_weights_tl\n    \\tl_clear:N \\l__faststats_relweights_tl\n    \\tl_clear:N \\l__faststats_labels_tl\n    \\tl_clear:N \\l__faststats_items_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_parse_discrete_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_parse_discrete_kv:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_parse\\_discrete\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-raw-nn-13",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_raw:nn",
              "title": "Hàm lõi expl3: \\faststats_create_raw:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_raw:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { raw }\n        \\prop_gput:cnn { g__faststats_#1_meta_prop } { sorted } { true }\n        \\seq_clear:N \\l__faststats_in_val_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_raw:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_raw:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_raw:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-raw-unsorted-nn-14",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_raw_unsorted:nn",
              "title": "Hàm lõi expl3: \\faststats_create_raw_unsorted:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_raw_unsorted:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { raw }\n        \\prop_gput:cnn { g__faststats_#1_meta_prop } { sorted } { false }\n        \\clist_map_inline:nn {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_raw_unsorted:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_raw_unsorted:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_raw\\_unsorted:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-raw-repeat-nn-15",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_raw_repeat:nn",
              "title": "Hàm lõi expl3: \\faststats_create_raw_repeat:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_raw_repeat:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { raw }\n        \\prop_gput:cnn { g__faststats_#1_meta_prop } { sorted } { true }\n        \\seq_clear:N \\l__faststats_in_val_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_raw_repeat:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_raw_repeat:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_raw\\_repeat:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-raw-range-nnnn-16",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_raw_range:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_raw_range:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_raw_range:nnnn #1#2#3#4\n  {\n    \\__faststats_eval_fp:nN {#2} \\l__faststats_tmpa_fp\n    \\__faststats_eval_fp:nN {#3} \\l__faststats_tmpb_fp\n    \\tl_if_blank:nTF {#4}\n      { \\fp_set:Nn \\l__faststats_curr_wt_fp { 1 } }\n      { \\__faststats_eval_fp:nN {#4} \\l__faststats_curr_wt_fp }\n    \\bool_if:nTF",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_raw_range:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_raw_range:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_raw\\_range:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-raw-matrix-nn-17",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_raw_matrix:nn",
              "title": "Hàm lõi expl3: \\faststats_create_raw_matrix:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_raw_matrix:nn #1#2\n  {\n    \\tl_set:Nn \\l__faststats_tmpc_tl {#2}\n    \\tl_replace_all:Nnn \\l__faststats_tmpc_tl { ; } { , }\n    \\faststats_create_raw:nV {#1} \\l__faststats_tmpc_tl\n  }\n\\cs_generate_variant:Nn \\faststats_create_raw:nn { nV }\n\\cs_generate_variant:Nn \\faststats_create_raw_matrix:nn { VV }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_raw_matrix:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_raw_matrix:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_raw\\_matrix:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-freq-nn-18",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_freq:nn",
              "title": "Hàm lõi expl3: \\faststats_create_freq:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_freq:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { freq }\n        \\prop_gput:cnn { g__faststats_#1_meta_prop } { sorted } { true }\n        \\seq_clear:N \\l__faststats_in_val_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_freq:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_freq:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_freq:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-freq-lists-nnn-19",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_freq_lists:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_freq_lists:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_freq_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_tmpb_seq {#3}\n    \\bool_if:nTF { \\seq_if_empty_p:N \\l__faststats_tmpa_seq || \\seq_if_empty_p:N \\l__faststats_tmpb_seq }\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { \\seq_count:N \\l__faststats_tmpb_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_freq_lists:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_freq_lists:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_freq\\_lists:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-freq-table-nn-20",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_freq_table:nn",
              "title": "Hàm lõi expl3: \\faststats_create_freq_table:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_freq_table:nn #1#2\n  {\n    \\seq_set_split:Nnn \\l__faststats_tmpa_seq { ; } {#2}\n    \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { 2 }\n      {\n        \\faststats_create_freq_lists:nxx {#1}\n          { \\seq_item:Nn \\l__faststats_tmpa_seq { 1 } }\n          { \\seq_item:Nn \\l__faststats_tmpa_seq { 2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_freq_table:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_freq_table:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_freq\\_table:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-freq-from-tally-nn-21",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_freq_from_tally:nn",
              "title": "Hàm lõi expl3: \\faststats_create_freq_from_tally:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_freq_from_tally:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { freq }\n        \\prop_gput:cnn { g__faststats_#1_meta_prop } { sorted } { true }\n        \\seq_clear:N \\l__faststats_in_val_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_freq_from_tally:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_freq_from_tally:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_freq\\_from\\_tally:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-rel-freq-nnn-22",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_rel_freq:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_rel_freq:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_rel_freq:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\tl_if_blank:nTF {#2}\n          { \\fp_set:Nn \\l__faststats_curr_val_fp { 1 } \\bool_set_true:N \\l__faststats_tmpa_bool }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_rel_freq:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_rel_freq:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_rel\\_freq:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-rel-freq-lists-nnnn-23",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_rel_freq_lists:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_rel_freq_lists:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_rel_freq_lists:nnnn #1#2#3#4\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#3}\n    \\seq_set_from_clist:Nn \\l__faststats_tmpb_seq {#4}\n    \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { \\seq_count:N \\l__faststats_tmpb_seq }\n      {\n        \\clist_clear:N \\l__faststats_tmpa_clist\n        \\int_step_inline:nn { \\seq_count:N \\l__faststats_tmpa_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_rel_freq_lists:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_rel_freq_lists:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_rel\\_freq\\_lists:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-cum-freq-nn-24",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_cum_freq:nn",
              "title": "Hàm lõi expl3: \\faststats_create_cum_freq:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_cum_freq:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\seq_clear:N \\l__faststats_tmpb_seq\n        \\clist_map_inline:nn {#2}\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_cum_freq:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_cum_freq:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_cum\\_freq:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-cum-rel-freq-nnn-25",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_cum_rel_freq:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_cum_rel_freq:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_cum_rel_freq:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\tl_if_blank:nTF {#2}\n          { \\fp_set:Nn \\l__faststats_curr_val_fp { 1 } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_cum_rel_freq:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_cum_rel_freq:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_cum\\_rel\\_freq:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-categorical-nn-26",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_categorical:nn",
              "title": "Hàm lõi expl3: \\faststats_create_categorical:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_categorical:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { categorical }\n        \\prop_clear:N \\l__faststats_cat_counts_prop\n        \\seq_clear:N \\l__faststats_cat_order_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_categorical:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_categorical:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_categorical:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-categorical-lists-nnn-27",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_categorical_lists:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_categorical_lists:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_categorical_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_tmpb_seq {#3}\n    \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { \\seq_count:N \\l__faststats_tmpb_seq }\n      {\n        \\clist_clear:N \\l__faststats_tmpa_clist\n        \\int_step_inline:nn { \\seq_count:N \\l__faststats_tmpa_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_categorical_lists:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_categorical_lists:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_categorical\\_lists:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-categorical-raw-nnn-28",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_categorical_raw:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_categorical_raw:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-discrete.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_categorical_raw:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\tl_if_blank:nTF {#3}\n          { \\tl_set:Nn \\l__faststats_tmpc_tl { first } }\n          { \\tl_set:Nn \\l__faststats_tmpc_tl {#3} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_categorical_raw:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_categorical_raw:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_categorical\\_raw:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-parse-grouped-kv-n-30",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_parse_grouped_kv:n",
              "title": "Hàm lõi expl3: \\__faststats_parse_grouped_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_parse_grouped_kv:n #1\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_clear:N \\l__faststats_new_id_tl\n    \\tl_clear:N \\l__faststats_src_id_tl\n    \\tl_clear:N \\l__faststats_data_tl\n    \\tl_clear:N \\l__faststats_intervals_tl\n    \\tl_clear:N \\l__faststats_midpoints_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_parse_grouped_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_parse_grouped_kv:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_parse\\_grouped\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-nn-31",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped:nn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { grouped }\n        \\seq_clear:N \\l__faststats_bins_seq\n        \\clist_map_inline:nn {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-lists-nnn-32",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_lists:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_lists:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_tmpb_seq {#3}\n    \\bool_if:nTF { \\seq_if_empty_p:N \\l__faststats_tmpa_seq || \\seq_if_empty_p:N \\l__faststats_tmpb_seq }\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { \\seq_count:N \\l__faststats_tmpb_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_lists:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_lists:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_lists:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-table-nn-33",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_table:nn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_table:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_table:nn #1#2\n  {\n    \\regex_extract_once:nnNTF\n      { \\A \\s* ( .*? (?: \\] | \\) ) ) \\s* ; \\s* (.*) \\Z }\n      {#2}\n      \\l__faststats_match_seq\n      {\n        \\faststats_create_grouped_lists:nxx {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_table:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_table:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_table:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-use-i-of-pair-n-34",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_use_i_of_pair:n",
              "title": "Hàm lõi expl3: \\__faststats_use_i_of_pair:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_use_i_of_pair:n #1 { \\use_i:nn #1 }\n\\cs_generate_variant:Nn \\__faststats_use_i_of_pair:n { e }\n\n% --- 4. \\StatCreateGroupedMidpoints ---\n\\cs_new_protected:Npn \\faststats_create_grouped_midpoints:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_use_i_of_pair:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_use_i_of_pair:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_use\\_i\\_of\\_pair:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-midpoints-nnn-35",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_midpoints:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_midpoints:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_midpoints:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\seq_clear:N \\l__faststats_tmpb_seq\n        \\clist_map_inline:nn {#2}\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_midpoints:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_midpoints:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_midpoints:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-midpoints-lists-nnnn-36",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_midpoints_lists:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_midpoints_lists:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_midpoints_lists:nnnn #1#2#3#4\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_tmpb_seq {#3}\n    \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { \\seq_count:N \\l__faststats_tmpb_seq }\n      {\n        \\clist_clear:N \\l__faststats_tmpa_clist\n        \\int_step_inline:nn { \\seq_count:N \\l__faststats_tmpa_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_midpoints_lists:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_midpoints_lists:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_midpoints\\_lists:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-uniform-nnnnn-37",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_uniform:nnnnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_uniform:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_uniform:nnnnn #1#2#3#4#5\n  {\n    \\tl_if_blank:nTF {#4}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\tl_if_blank:nF {#5} { \\keys_set:nn { faststats / create_grouped } {#5} }\n        \\__faststats_eval_fp:nN {#2} \\l__faststats_tmpa_fp\n        \\__faststats_eval_fp:nN {#3} \\l__faststats_tmpb_fp",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_uniform:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_uniform:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_uniform:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-bounds-nnnn-38",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_bounds:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_bounds:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_bounds:nnnn #1#2#3#4\n  {\n    \\tl_if_blank:nF {#4} { \\keys_set:nn { faststats / create_grouped } {#4} }\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_tmpb_seq {#3}\n    \\int_set:Nn \\l__faststats_tmpa_int { \\seq_count:N \\l__faststats_tmpb_seq }\n    \\bool_if:nTF\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_bounds:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_bounds:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_bounds:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-from-discrete-bins-nn-39",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_from_discrete_bins:nn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_from_discrete_bins:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_from_discrete_bins:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { grouped }\n        \\seq_clear:N \\l__faststats_bins_seq\n        \\clist_map_inline:nn {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_from_discrete_bins:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_from_discrete_bins:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_from\\_discrete\\_bins:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-rel-freq-nnn-40",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_rel_freq:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_rel_freq:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_rel_freq:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\tl_if_blank:nTF {#2}\n          { \\fp_set:Nn \\l__faststats_curr_val_fp { 1 } \\bool_set_true:N \\l__faststats_tmpa_bool }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_rel_freq:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_rel_freq:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_rel\\_freq:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-rel-freq-lists-nnnn-41",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_rel_freq_lists:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_rel_freq_lists:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_rel_freq_lists:nnnn #1#2#3#4\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tmpa_seq {#3}\n    \\seq_set_from_clist:Nn \\l__faststats_tmpb_seq {#4}\n    \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { \\seq_count:N \\l__faststats_tmpb_seq }\n      {\n        \\clist_clear:N \\l__faststats_tmpa_clist\n        \\int_step_inline:nn { \\seq_count:N \\l__faststats_tmpa_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_rel_freq_lists:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_rel_freq_lists:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_rel\\_freq\\_lists:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-cum-freq-nn-42",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_cum_freq:nn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_cum_freq:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_cum_freq:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\seq_clear:N \\l__faststats_tmpb_seq\n        \\clist_map_inline:nn {#2}\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_cum_freq:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_cum_freq:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_cum\\_freq:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-cum-freq-upper-nnn-43",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_cum_freq_upper:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_cum_freq_upper:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_cum_freq_upper:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_eval_fp:nN {#2} \\l__faststats_lower_fp\n        \\__faststats_init_dataset:nn {#1} { grouped }\n        \\seq_clear:N \\l__faststats_bins_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_cum_freq_upper:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_cum_freq_upper:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_cum\\_freq\\_upper:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-grouped-density-nn-44",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_grouped_density:nn",
              "title": "Hàm lõi expl3: \\faststats_create_grouped_density:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_grouped_density:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { grouped }\n        \\seq_clear:N \\l__faststats_bins_seq\n        \\clist_map_inline:nn {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_grouped_density:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_grouped_density:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_grouped\\_density:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-group-raw-nnn-45",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_group_raw:nnn",
              "title": "Hàm lõi expl3: \\faststats_group_raw:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_group_raw:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\bool_if:nTF\n          { \\str_if_eq_p:Vn \\l__faststats_type_tl { raw } || \\str_if_eq_p:Vn \\l__faststats_type_tl { freq } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_group_raw:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_group_raw:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_group\\_raw:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-group-quantiles-nnn-46",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_group_quantiles:nnn",
              "title": "Hàm lõi expl3: \\faststats_group_quantiles:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-grouped.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_group_quantiles:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\bool_if:nTF\n          { \\str_if_eq_p:Vn \\l__faststats_type_tl { raw } || \\str_if_eq_p:Vn \\l__faststats_type_tl { freq } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_group_quantiles:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_group_quantiles:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_group\\_quantiles:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-init-empty-nn-48",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_init_empty:nn",
              "title": "Hàm lõi expl3: \\faststats_init_empty:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_init_empty:nn #1#2\n  {\n    \\tl_if_empty:nTF {#1}\n      { \\msg_error:nnn { faststats } { empty-input } { InitEmpty } }\n      {\n        \\tl_if_empty:nTF {#2}\n          { \\__faststats_init_dataset:nn {#1} { raw } }\n          { \\__faststats_init_dataset:nn {#1} {#2} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_init_empty:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_init_empty:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_init\\_empty:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-set-meta-nn-49",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_set_meta:nn",
              "title": "Hàm lõi expl3: \\faststats_set_meta:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_set_meta:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\prop_clear:N \\l__faststats_meta_updates_prop\n        \\bool_set_false:N \\l__faststats_need_rebuild_bool\n        \\keys_set:nn { faststats / meta } {#2}\n        \\prop_map_inline:Nn \\l__faststats_meta_updates_prop",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_set_meta:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_set_meta:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_set\\_meta:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-set-default-meta-n-50",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_set_default_meta:n",
              "title": "Hàm lõi expl3: \\faststats_set_default_meta:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_set_default_meta:n #1\n  {\n    \\prop_clear:N \\l__faststats_meta_updates_prop\n    \\keys_set:nn { faststats / meta } {#1}\n    \\prop_map_inline:Nn \\l__faststats_meta_updates_prop\n      {\n        \\prop_gput:Nnn \\g__faststats_default_meta_prop {##1} {##2}\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_set_default_meta:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_set_default_meta:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_set\\_default\\_meta:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-meta-nnn-51",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_meta:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_meta:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_meta:nnn #1#2#3\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      {\n        \\prop_if_in:cnTF { g__faststats_#1_meta_prop } {#2}\n          { \\prop_item:cn { g__faststats_#1_meta_prop } {#2} }\n          {\n            \\prop_if_in:NnTF \\g__faststats_default_meta_prop {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_meta:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_meta:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_meta:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-meta-nnnn-52",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_meta:nnnN",
              "title": "Hàm lõi expl3: \\faststats_get_meta:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_get_meta:nnnN #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\tl_set:Nx #4 { \\faststats_get_meta:nnn {#1} {#2} {#3} }\n      }\n      { \\tl_set:Nn #4 {#3} }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_meta:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_meta:nnnN",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_meta:nnnN}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-meta-kv-nnn-53",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_get_meta_kv:nnn",
              "title": "Hàm lõi expl3: \\__faststats_get_meta_kv:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_get_meta_kv:nnn #1#2#3\n  { \\faststats_get_meta:nnn {#1} {#2} {#3} }\n\\cs_generate_variant:Nn \\__faststats_get_meta_kv:nnn { eee }\n\n% --- 4. \\StatHasMetaTF (★ EXPANDABLE) ---\n\\prg_new_conditional:Npnn \\faststats_has_meta:nn #1#2 { p , T , F , TF }\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_get_meta_kv:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_get_meta_kv:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_get\\_meta\\_kv:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-has-meta-nn-54",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_has_meta:nn",
              "title": "Hàm lõi expl3: \\faststats_has_meta:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\faststats_has_meta:nn #1#2 { p , T , F , TF }\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      {\n        \\prop_if_in:cnTF { g__faststats_#1_meta_prop } {#2}\n          { \\prg_return_true: }\n          { \\prg_return_false: }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_has_meta:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_has_meta:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_has\\_meta:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-remove-meta-nn-56",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_remove_meta:nn",
              "title": "Hàm lõi expl3: \\faststats_remove_meta:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_remove_meta:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\bool_set_false:N \\l__faststats_need_rebuild_bool\n        \\clist_map_inline:nn {#2}\n          {\n            \\prop_gremove:cn { g__faststats_#1_meta_prop } {##1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_remove_meta:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_remove_meta:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_remove\\_meta:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-copy-meta-nnn-58",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_copy_meta:nnn",
              "title": "Hàm lõi expl3: \\faststats_copy_meta:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_copy_meta:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\__faststats_assert_exists:nTF {#1}\n          {\n            \\clist_if_empty:nTF {#3}\n              {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_copy_meta:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_copy_meta:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_copy\\_meta:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-clone-nn-60",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_clone:nn",
              "title": "Hàm lõi expl3: \\faststats_clone:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_clone:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\str_if_eq:nnF {#1} {#2}\n          {\n            \\__faststats_init_dataset:nx {#1} { \\tl_use:c { g__faststats_#2_type_tl } }\n            \\seq_gset_eq:cc { g__faststats_#1_labels_seq }      { g__faststats_#2_labels_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_clone:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_clone:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_clone:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-rename-nnn-62",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_rename:nnn",
              "title": "Hàm lõi expl3: \\faststats_rename:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_rename:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\str_if_eq:nnF {#1} {#2}\n          {\n            \\bool_set_false:N \\l__faststats_tmpa_bool\n            \\prop_if_in:NnT \\g__faststats_registry_prop {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_rename:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_rename:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_rename:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-delete-n-64",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_delete:n",
              "title": "Hàm lõi expl3: \\faststats_delete:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_delete:n #1\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      { \\__faststats_free_dataset:n {#1} }\n      { \\msg_warning:nnn { faststats } { dataset-not-found } {#1} }\n  }\n\n\\NewDocumentCommand \\StatDelete { m }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_delete:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_delete:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_delete:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-delete-many-n-66",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_delete_many:n",
              "title": "Hàm lõi expl3: \\faststats_delete_many:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_delete_many:n #1\n  {\n    \\clist_map_inline:nn {#1}\n      { \\faststats_delete:n {##1} }\n  }\n\n\\NewDocumentCommand \\StatDeleteMany { m }\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_delete_many:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_delete_many:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_delete\\_many:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-purge-prefix-n-68",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_purge_prefix:n",
              "title": "Hàm lõi expl3: \\faststats_purge_prefix:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_purge_prefix:n #1\n  {\n    \\tl_if_empty:nTF {#1}\n      { \\msg_error:nnn { faststats } { empty-input } { PurgePrefix } }\n      {\n        \\int_set:Nn \\l__faststats_tmpa_int { \\str_count:n {#1} }\n        \\seq_set_eq:NN \\l__faststats_tmpa_seq \\g__faststats_registry_seq\n        \\seq_map_inline:Nn \\l__faststats_tmpa_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_purge_prefix:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_purge_prefix:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_purge\\_prefix:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-reset-all-n-70",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_reset_all:n",
              "title": "Hàm lõi expl3: \\faststats_reset_all:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_reset_all:n #1\n  {\n    \\tl_if_empty:nTF {#1}\n      { \\tl_set:Nn \\l__faststats_tmpa_tl { keep_defaults } }\n      { \\tl_set:Nn \\l__faststats_tmpa_tl {#1} }\n    \\str_case:VnF \\l__faststats_tmpa_tl\n      {\n        { keep_defaults } { }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_reset_all:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_reset_all:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_reset\\_all:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-if-exist-n-71",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_if_exist:n",
              "title": "Hàm lõi expl3: \\faststats_if_exist:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\faststats_if_exist:n #1 { p , T , F , TF }\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      { \\prg_return_true: }\n      { \\prg_return_false: }\n  }\n\n\\cs_new:Npn \\__faststats_if_exist_kv:nTF #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_if_exist:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_if_exist:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_if\\_exist:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-type-n-72",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_type:n",
              "title": "Hàm lõi expl3: \\faststats_get_type:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_type:n #1\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      { \\tl_use:c { g__faststats_#1_type_tl } }\n      { }\n  }\n\n\\cs_new_protected:Npn \\faststats_get_type:nN #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_type:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_type:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_type:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-if-type-nn-73",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_if_type:nn",
              "title": "Hàm lõi expl3: \\faststats_if_type:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\faststats_if_type:nn #1#2 { p , T , F , TF }\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      {\n        \\__faststats_clist_contains:nnTF {#2} { \\tl_use:c { g__faststats_#1_type_tl } }\n          { \\prg_return_true: }\n          { \\prg_return_false: }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_if_type:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_if_type:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_if\\_type:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-list-datasets-74",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_list_datasets:",
              "title": "Hàm lõi expl3: \\faststats_list_datasets:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_list_datasets:\n  { \\seq_use:Nn \\g__faststats_registry_seq { ,~ } }\n\n\\cs_new_protected:Npn \\faststats_list_datasets:N #1\n  { \\tl_set:Nx #1 { \\faststats_list_datasets: } }\n\n\\cs_new:Npn \\faststats_count_datasets:\n  { \\seq_count:N \\g__faststats_registry_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_list_datasets:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_list_datasets:",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_list\\_datasets:}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-list-datasets-n-75",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_list_datasets:N",
              "title": "Hàm lõi expl3: \\faststats_list_datasets:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_list_datasets:N #1\n  { \\tl_set:Nx #1 { \\faststats_list_datasets: } }\n\n\\cs_new:Npn \\faststats_count_datasets:\n  { \\seq_count:N \\g__faststats_registry_seq }\n\n\\cs_new_protected:Npn \\faststats_count_datasets:N #1\n  { \\int_set:Nn #1 { \\seq_count:N \\g__faststats_registry_seq } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_list_datasets:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_list_datasets:N",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_list\\_datasets:N}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-count-datasets-76",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_count_datasets:",
              "title": "Hàm lõi expl3: \\faststats_count_datasets:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_count_datasets:\n  { \\seq_count:N \\g__faststats_registry_seq }\n\n\\cs_new_protected:Npn \\faststats_count_datasets:N #1\n  { \\int_set:Nn #1 { \\seq_count:N \\g__faststats_registry_seq } }\n\n\\NewExpandableDocumentCommand \\StatListDatasets { }\n  { \\faststats_list_datasets: }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_count_datasets:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_count_datasets:",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_count\\_datasets:}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-validate-nn-78",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_validate:nn",
              "title": "Hàm lõi expl3: \\faststats_validate:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_validate:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\tl_if_empty:nTF {#2}\n          { \\tl_set:Nn \\l__faststats_tmpa_tl { strict } }\n          { \\tl_set:Nn \\l__faststats_tmpa_tl {#2} }\n        \\bool_set_true:N \\l__faststats_valid_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_validate:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_validate:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_validate:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-assert-compatible-nnn-79",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_assert_compatible:nnn",
              "title": "Hàm lõi expl3: \\faststats_assert_compatible:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\faststats_assert_compatible:nnn #1#2#3 { p , T , F , TF }\n  {\n    \\bool_if:nTF\n      {\n        \\prop_if_in_p:Nn \\g__faststats_registry_prop {#1}\n        && \\prop_if_in_p:Nn \\g__faststats_registry_prop {#2}\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_assert_compatible:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_assert_compatible:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_assert\\_compatible:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-rebuild-cache-n-81",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_rebuild_cache:n",
              "title": "Hàm lõi expl3: \\faststats_rebuild_cache:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_rebuild_cache:n #1\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\prop_gclear:c { g__faststats_#1_metrics_prop }\n        \\seq_if_empty:cTF { g__faststats_#1_weights_fp_seq }\n          {\n            \\prop_gput:cnn { g__faststats_#1_meta_prop } { n_total } { 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_rebuild_cache:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_rebuild_cache:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_rebuild\\_cache:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-debug-dump-nn-83",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_debug_dump:nn",
              "title": "Hàm lõi expl3: \\faststats_debug_dump:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_debug_dump:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\tl_if_empty:nTF {#2}\n          { \\tl_set:Nn \\l__faststats_tmpa_tl { log } }\n          { \\tl_set:Nn \\l__faststats_tmpa_tl {#2} }\n        \\str_case:VnF \\l__faststats_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_debug_dump:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_debug_dump:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_debug\\_dump:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-serialize-n-85",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_serialize:n",
              "title": "Hàm lõi expl3: \\faststats_serialize:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-lifecycle.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_serialize:n #1\n  {\n    \\faststats_serialize:nN {#1} \\l__faststats_tmpa_tl\n    \\tl_use:N \\l__faststats_tmpa_tl\n  }\n\n\\NewDocumentCommand \\StatSerialize { m }\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_serialize:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_serialize:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_serialize:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-parse-probmult-kv-n-87",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_parse_probmult_kv:n",
              "title": "Hàm lõi expl3: \\__faststats_parse_probmult_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_parse_probmult_kv:n #1\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_clear:N \\l__faststats_data_tl\n    \\tl_clear:N \\l__faststats_values_tl\n    \\tl_clear:N \\l__faststats_probs_tl\n    \\tl_clear:N \\l__faststats_labels_tl\n    \\tl_clear:N \\l__faststats_series_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_parse_probmult_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_parse_probmult_kv:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_parse\\_probmult\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-rv-lists-nnn-88",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_rv_lists:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_rv_lists:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_rv_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_pm_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_pm_w_seq {#3}\n    \\bool_if:nTF { \\seq_if_empty_p:N \\l__faststats_pm_seq || \\seq_if_empty_p:N \\l__faststats_pm_w_seq }\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\int_compare:nNnTF { \\seq_count:N \\l__faststats_pm_seq } = { \\seq_count:N \\l__faststats_pm_w_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_rv_lists:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_rv_lists:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_rv\\_lists:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-rv-table-nn-89",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_rv_table:nn",
              "title": "Hàm lõi expl3: \\faststats_create_rv_table:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_rv_table:nn #1#2\n  {\n    \\seq_set_split:Nnn \\l__faststats_tmpa_seq { ; } {#2}\n    \\int_compare:nNnTF { \\seq_count:N \\l__faststats_tmpa_seq } = { 2 }\n      {\n        \\faststats_create_rv_lists:nxx {#1}\n          { \\seq_item:Nn \\l__faststats_tmpa_seq { 1 } }\n          { \\seq_item:Nn \\l__faststats_tmpa_seq { 2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_rv_table:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_rv_table:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_rv\\_table:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-rv-auto-last-nn-90",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_rv_auto_last:nn",
              "title": "Hàm lõi expl3: \\faststats_create_rv_auto_last:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_rv_auto_last:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { rv }\n        \\seq_clear:N \\l__faststats_pm_seq\n        \\seq_clear:N \\l__faststats_pm_w_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_rv_auto_last:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_rv_auto_last:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_rv\\_auto\\_last:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-rv-cum-dist-nn-91",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_rv_cum_dist:nn",
              "title": "Hàm lõi expl3: \\faststats_create_rv_cum_dist:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_rv_cum_dist:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { rv }\n        \\seq_clear:N \\l__faststats_pm_seq\n        \\clist_map_inline:nn {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_rv_cum_dist:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_rv_cum_dist:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_rv\\_cum\\_dist:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-bernoulli-nn-92",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_bernoulli:nn",
              "title": "Hàm lõi expl3: \\faststats_create_bernoulli:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_bernoulli:nn #1#2\n  {\n    \\__faststats_eval_fp:nN {#2} \\l__faststats_tmpa_fp\n    \\bool_if:nTF\n      { \\fp_compare_p:n { \\l__faststats_tmpa_fp < 0 } || \\fp_compare_p:n { \\l__faststats_tmpa_fp > 1 } }\n      { \\msg_error:nnnx { faststats } { invalid-probability } {#1} { \\fp_use:N \\l__faststats_tmpa_fp } }\n      {\n        \\faststats_create_binomial:nnn {#1} { 1 } {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_bernoulli:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_bernoulli:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_bernoulli:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-hypergeometric-nnnn-93",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_hypergeometric:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_hypergeometric:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_hypergeometric:nnnn #1#2#3#4\n  {\n    \\int_set:Nn \\l__faststats_tmpa_int { \\fp_to_int:n {#2} } % N\n    \\int_set:Nn \\l__faststats_tmpb_int { \\fp_to_int:n {#3} } % K\n    \\int_set:Nn \\l__faststats_tmpc_int { \\fp_to_int:n {#4} } % n\n    \\bool_if:nTF\n      {\n        \\int_compare_p:n { \\l__faststats_tmpa_int < 1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_hypergeometric:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_hypergeometric:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_hypergeometric:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-discrete-uniform-nnnn-94",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_discrete_uniform:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_discrete_uniform:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_discrete_uniform:nnnn #1#2#3#4\n  {\n    \\__faststats_eval_fp:nN {#2} \\l__faststats_tmpa_fp\n    \\__faststats_eval_fp:nN {#3} \\l__faststats_tmpb_fp\n    \\tl_if_blank:nTF {#4}\n      { \\fp_set:Nn \\l__faststats_curr_val_fp { 1 } }\n      { \\__faststats_eval_fp:nN {#4} \\l__faststats_curr_val_fp }\n    \\bool_if:nTF",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_discrete_uniform:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_discrete_uniform:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_discrete\\_uniform:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-geometric-truncated-nnnn-95",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_geometric_truncated:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_geometric_truncated:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_geometric_truncated:nnnn #1#2#3#4\n  {\n    \\__faststats_eval_fp:nN {#2} \\l__faststats_tmpa_fp\n    \\int_set:Nn \\l__faststats_tmpa_int { \\fp_to_int:n {#3} }\n    \\tl_set:Nn \\l__faststats_tmpa_tl {#4}\n    \\tl_if_empty:NT \\l__faststats_tmpa_tl { \\tl_set:Nn \\l__faststats_tmpa_tl { absorb } }\n    \\bool_if:nTF\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_geometric_truncated:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_geometric_truncated:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_geometric\\_truncated:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-series-lists-nnn-96",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_series_lists:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_series_lists:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_series_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_pm_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_pm_w_seq {#3}\n    \\bool_if:nTF { \\seq_if_empty_p:N \\l__faststats_pm_seq || \\seq_if_empty_p:N \\l__faststats_pm_w_seq }\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\int_compare:nNnTF { \\seq_count:N \\l__faststats_pm_seq } = { \\seq_count:N \\l__faststats_pm_w_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_series_lists:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_series_lists:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_series\\_lists:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-bivariate-lists-nnn-97",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_bivariate_lists:nnn",
              "title": "Hàm lõi expl3: \\faststats_create_bivariate_lists:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_bivariate_lists:nnn #1#2#3\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_pm_seq {#2}\n    \\seq_set_from_clist:Nn \\l__faststats_pm_y_seq {#3}\n    \\int_compare:nNnTF { \\seq_count:N \\l__faststats_pm_seq } = { \\seq_count:N \\l__faststats_pm_y_seq }\n      {\n        \\int_compare:nNnTF { \\seq_count:N \\l__faststats_pm_seq } < { 2 }\n          { \\msg_error:nnn { faststats } { insufficient-points } {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_bivariate_lists:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_bivariate_lists:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_bivariate\\_lists:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-bivariate-weighted-nn-98",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_bivariate_weighted:nn",
              "title": "Hàm lõi expl3: \\faststats_create_bivariate_weighted:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_bivariate_weighted:nn #1#2\n  {\n    \\tl_if_blank:nTF {#2}\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { bivariate }\n        \\seq_gclear:c { g__faststats_#1_values_fp_seq }\n        \\seq_gclear:c { g__faststats_#1_y_values_fp_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_bivariate_weighted:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_bivariate_weighted:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_bivariate\\_weighted:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-create-contingency-nnnn-99",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_create_contingency:nnnn",
              "title": "Hàm lõi expl3: \\faststats_create_contingency:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-probmult.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_create_contingency:nnnn #1#2#3#4\n  {\n    \\bool_if:nTF { \\tl_if_blank_p:n {#2} || \\tl_if_blank_p:n {#3} || \\tl_if_blank_p:n {#4} }\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\__faststats_init_dataset:nn {#1} { contingency }\n        \\seq_gset_from_clist:cn { g__faststats_#1_row_labels_seq } {#2}\n        \\seq_gset_from_clist:cn { g__faststats_#1_col_labels_seq } {#3}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_create_contingency:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_create_contingency:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_create\\_contingency:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-parse-transform-kv-n-101",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_parse_transform_kv:n",
              "title": "Hàm lõi expl3: \\__faststats_parse_transform_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_parse_transform_kv:n #1\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_clear:N \\l__faststats_new_id_tl\n    \\tl_clear:N \\l__faststats_src_id_tl\n    \\tl_clear:N \\l__faststats_id_one_tl\n    \\tl_clear:N \\l__faststats_id_two_tl\n    \\tl_clear:N \\l__faststats_x_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_parse_transform_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_parse_transform_kv:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_parse\\_transform\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-standardize-nnn-102",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_standardize:nnn",
              "title": "Hàm lõi expl3: \\faststats_standardize:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_standardize:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\str_case:VnF \\l__faststats_type_tl\n          {\n            { raw }     { }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_standardize:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_standardize:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_standardize:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-center-nn-103",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_center:nn",
              "title": "Hàm lõi expl3: \\faststats_center:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_center:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\str_case:VnF \\l__faststats_type_tl\n          {\n            { raw }     { }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_center:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_center:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_center:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-scale-minmax-nnnn-104",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_scale_minmax:nnnn",
              "title": "Hàm lõi expl3: \\faststats_scale_minmax:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_scale_minmax:nnnn #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\str_case:VnF \\l__faststats_type_tl\n          {\n            { raw }     { }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_scale_minmax:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_scale_minmax:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_scale\\_minmax:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-transform-map-nnn-105",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_transform_map:nnn",
              "title": "Hàm lõi expl3: \\faststats_transform_map:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_transform_map:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\bool_if:nTF\n          {\n            \\str_if_eq_p:Vn \\l__faststats_type_tl { raw }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_transform_map:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_transform_map:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_transform\\_map:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-normalize-weights-nnn-106",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_normalize_weights:nnn",
              "title": "Hàm lõi expl3: \\faststats_normalize_weights:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_normalize_weights:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\str_case:VnF \\l__faststats_type_tl\n          {\n            { multiseries } { \\msg_error:nnnx { faststats } { incompatible-type } {#2} { NormalizeWeights } { multiseries } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_normalize_weights:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_normalize_weights:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_normalize\\_weights:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-trim-outliers-nnnn-107",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_trim_outliers:nnnn",
              "title": "Hàm lõi expl3: \\faststats_trim_outliers:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_trim_outliers:nnnn #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\bool_if:nTF\n          {\n            \\str_if_eq_p:Vn \\l__faststats_type_tl { raw }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_trim_outliers:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_trim_outliers:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_trim\\_outliers:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-trim-percent-nnn-108",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_trim_percent:nnn",
              "title": "Hàm lõi expl3: \\faststats_trim_percent:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_trim_percent:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\bool_if:nTF\n          { \\str_if_eq_p:Vn \\l__faststats_type_tl { raw } || \\str_if_eq_p:Vn \\l__faststats_type_tl { freq } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_trim_percent:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_trim_percent:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_trim\\_percent:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-slice-nnnnnn-109",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_slice:nnnnnn",
              "title": "Hàm lõi expl3: \\faststats_slice:nnnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_slice:nnnnnn #1#2#3#4#5#6\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\str_if_eq:VnTF \\l__faststats_type_tl { contingency }\n          { \\msg_error:nnnx { faststats } { incompatible-type } {#2} { Slice } { contingency } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_slice:nnnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_slice:nnnnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_slice:nnnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-append-nn-110",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_append:nn",
              "title": "Hàm lõi expl3: \\faststats_append:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_append:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\tl_if_blank:nTF {#2}\n          { \\msg_error:nnn { faststats } { empty-input } {#1} }\n          {\n            \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_append:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_append:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_append:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-concat-series-nn-111",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_concat_series:nn",
              "title": "Hàm lõi expl3: \\faststats_concat_series:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_concat_series:nn #1#2\n  {\n    \\seq_set_from_clist:Nn \\l__faststats_tr_c_seq {#2}\n    \\seq_if_empty:NTF \\l__faststats_tr_c_seq\n      { \\msg_error:nnn { faststats } { empty-input } {#1} }\n      {\n        \\bool_set_true:N \\l__faststats_tmpa_bool\n        \\seq_map_inline:Nn \\l__faststats_tr_c_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_concat_series:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_concat_series:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_concat\\_series:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-convolution-rv-nnn-112",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_convolution_rv:nnn",
              "title": "Hàm lõi expl3: \\faststats_convolution_rv:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_convolution_rv:nnn #1#2#3\n  {\n    \\bool_if:nT { \\__faststats_assert_exists:nTF {#2} { \\c_true_bool } { \\c_false_bool } && \\__faststats_assert_exists:nTF {#3} { \\c_true_bool } { \\c_false_bool } }\n      {\n        \\bool_if:nTF\n          {\n            \\str_if_eq_p:ee { \\faststats_get_type:n {#2} } { rv }\n            && \\str_if_eq_p:ee { \\faststats_get_type:n {#3} } { rv }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_convolution_rv:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_convolution_rv:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_convolution\\_rv:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-discretize-nnn-113",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_discretize:nnn",
              "title": "Hàm lõi expl3: \\faststats_discretize:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_discretize:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\bool_if:nTF\n          {\n            \\str_if_eq_p:Vn \\l__faststats_type_tl { grouped }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_discretize:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_discretize:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_discretize:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-expand-to-raw-nn-114",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_expand_to_raw:nn",
              "title": "Hàm lõi expl3: \\faststats_expand_to_raw:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_expand_to_raw:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\bool_if:nTF\n          { \\str_if_eq_p:Vn \\l__faststats_type_tl { freq } || \\str_if_eq_p:Vn \\l__faststats_type_tl { raw } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_expand_to_raw:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_expand_to_raw:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_expand\\_to\\_raw:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-sort-nnn-115",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_sort:nnn",
              "title": "Hàm lõi expl3: \\faststats_sort:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_sort:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\tl_set:Nx \\l__faststats_type_tl { \\faststats_get_type:n {#2} }\n        \\str_case:VnF \\l__faststats_type_tl\n          {\n            { grouped }     { \\msg_error:nnnx { faststats } { incompatible-type } {#2} { Sort } { grouped } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_sort:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_sort:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_sort:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-extract-series-nnn-116",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_extract_series:nnn",
              "title": "Hàm lõi expl3: \\faststats_extract_series:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_extract_series:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\str_if_eq:eeTF { \\faststats_get_type:n {#2} } { multiseries }\n          {\n            \\prop_get:cnNTF { g__faststats_#2_series_prop } {#3} \\l__faststats_tr_a_tl\n              {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_extract_series:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_extract_series:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_extract\\_series:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-marginalize-nnn-117",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_marginalize:nnn",
              "title": "Hàm lõi expl3: \\faststats_marginalize:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_marginalize:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\str_if_eq:eeTF { \\faststats_get_type:n {#2} } { contingency }\n          {\n            \\str_case:nnF {#3}\n              {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_marginalize:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_marginalize:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_marginalize:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-conditional-slice-nnnnn-118",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_conditional_slice:nnnnn",
              "title": "Hàm lõi expl3: \\faststats_conditional_slice:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m1-transform.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_conditional_slice:nnnnn #1#2#3#4#5\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\str_if_eq:eeTF { \\faststats_get_type:n {#2} } { contingency }\n          {\n            \\bool_if:nTF { \\str_if_eq_p:nn {#3} { row } || \\str_if_eq_p:nn {#3} { col } }\n              {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_conditional_slice:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_conditional_slice:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_conditional\\_slice:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-format-fp-nnn-119",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_format_fp:nnn",
              "title": "Hàm lõi expl3: \\__faststats_format_fp:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_format_fp:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { }\n      {\n        \\str_if_eq:nnTF {#3} { NaN }\n          { NaN }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_format_fp:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_format_fp:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_format\\_fp:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-format-clist-fp-nnn-120",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_format_clist_fp:nnn",
              "title": "Hàm lõi expl3: \\__faststats_format_clist_fp:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_format_clist_fp:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#3}\n      { }\n      { \\__faststats_format_clist_loop:nnnw {#1} {#2} { } #3,\\q_nil\\q_stop }\n  }\n\\cs_new:Npn \\__faststats_format_clist_loop:nnnw #1#2#3#4,#5\\q_stop\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_format_clist_fp:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_format_clist_fp:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_format\\_clist\\_fp:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-define-prop-getter-nnn-121",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_define_prop_getter:Nnn",
              "title": "Hàm lõi expl3: \\__faststats_define_prop_getter:Nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_define_prop_getter:Nnn #1#2#3\n  {\n    % #1 = Document macro (\\StatMean), #2 = expl3 name (mean), #3 = prop key (mean)\n    \\cs_new:cpn { faststats_get_#2:nn } ##1##2\n      {\n        \\__faststats_format_fp:nnn {##1} {##2}\n          { \\prop_item:cn { g__faststats_##1_metrics_prop } {#3} }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_define_prop_getter:Nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_define_prop_getter:Nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_define\\_prop\\_getter:Nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-group-count-n-122",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_group_count:n",
              "title": "Hàm lõi expl3: \\faststats_get_group_count:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_group_count:n #1\n  { \\seq_count:c { g__faststats_#1_values_fp_seq } }\n\\cs_new_protected:Npn \\faststats_get_group_count:nN #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      { \\int_set:Nn #2 { \\seq_count:c { g__faststats_#1_values_fp_seq } } }\n      { \\int_zero:N #2 }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_group_count:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_group_count:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_group\\_count:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-val-at-nnn-123",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_val_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_val_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_val_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_values_fp_seq } {#2} } }\n\\cs_new_protected:Npn \\faststats_get_val_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_val_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatValAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_val_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_val_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_val_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_val\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-val-at-nnnn-124",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_val_at:nnnN",
              "title": "Hàm lõi expl3: \\faststats_get_val_at:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\faststats_get_val_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_val_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatValAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_val_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }\n      { \\__faststats_kv_extract:nnn {#1} { index } { 1 } }\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_val_at:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_val_at:nnnN",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_val\\_at:nnnN}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-label-at-nn-125",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_label_at:nn",
              "title": "Hàm lõi expl3: \\faststats_get_label_at:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_label_at:nn #1#2\n  { \\seq_item:cn { g__faststats_#1_labels_seq } {#2} }\n\\cs_new_protected:Npn \\faststats_get_label_at:nnN #1#2#3\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #3 { \\faststats_get_label_at:nn {#1} {#2} } } { \\tl_clear:N #3 } }\n\\NewExpandableDocumentCommand \\StatLabelAt { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_label_at:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_label_at:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_label_at:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_label\\_at:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-freq-at-nnn-126",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_freq_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_freq_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_freq_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2} } }\n\\cs_new_protected:Npn \\faststats_get_freq_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_freq_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatFreqAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_freq_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_freq_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_freq_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_freq\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-rel-freq-at-nnn-127",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_rel_freq_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_rel_freq_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_rel_freq_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_rel_weights_fp_seq } {#2} } }\n\\cs_new_protected:Npn \\faststats_get_rel_freq_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_rel_freq_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatRelFreqAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_rel_freq_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_rel_freq_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_rel_freq_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_rel\\_freq\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-percent-at-nnn-128",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_percent_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_percent_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_percent_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { 100 * (\\seq_item:cn { g__faststats_#1_rel_weights_fp_seq } {#2}) } }\n\\cs_new_protected:Npn \\faststats_get_percent_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_percent_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatPercentAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_percent_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_percent_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_percent_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_percent\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-cum-freq-at-nnn-129",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_cum_freq_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_cum_freq_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_cum_freq_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_cum_weights_fp_seq } {#2} } }\n\\cs_new_protected:Npn \\faststats_get_cum_freq_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_cum_freq_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatCumFreqAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_cum_freq_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_cum_freq_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_cum_freq_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_cum\\_freq\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-grouped-freq-of-loop-nnn-130",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_grouped_freq_of_loop:nnn",
              "title": "Hàm lõi expl3: \\__faststats_grouped_freq_of_loop:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_grouped_freq_of_loop:nnn #1#2#3\n  {\n    \\int_compare:nNnTF {#3} > { \\seq_count:c { g__faststats_#1_lower_fp_seq } }\n      { 0 }\n      {\n        \\bool_if:nTF\n          {\n            \\fp_compare_p:n { (#2) > \\seq_item:cn { g__faststats_#1_lower_fp_seq } {#3} - 1e-12 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_grouped_freq_of_loop:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_grouped_freq_of_loop:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_grouped\\_freq\\_of\\_loop:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-freq-of-nnn-131",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_freq_of:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_freq_of:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_freq_of:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:eeTF { \\faststats_get_type:n {#1} } { grouped }\n          { \\__faststats_grouped_freq_of_loop:nnn {#1} {#2} { 1 } }\n          { \\__faststats_freq_of_loop:nnnn {#1} {#2} { 1 } { 0 } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_freq_of:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_freq_of:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_freq\\_of:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-grouped-cum-freq-of-loop-nnn-132",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_grouped_cum_freq_of_loop:nnn",
              "title": "Hàm lõi expl3: \\__faststats_grouped_cum_freq_of_loop:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_grouped_cum_freq_of_loop:nnn #1#2#3\n  {\n    \\int_compare:nNnTF {#3} > { \\seq_count:c { g__faststats_#1_lower_fp_seq } }\n      { \\seq_item:cn { g__faststats_#1_cum_weights_fp_seq } { \\seq_count:c { g__faststats_#1_lower_fp_seq } } }\n      {\n        \\fp_compare:nNnTF { (#2) } < { \\seq_item:cn { g__faststats_#1_lower_fp_seq } {#3} - 1e-12 }\n          {\n            \\int_compare:nNnTF {#3} = { 1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_grouped_cum_freq_of_loop:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_grouped_cum_freq_of_loop:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_grouped\\_cum\\_freq\\_of\\_loop:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-cum-freq-of-nnn-133",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_cum_freq_of:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_cum_freq_of:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_cum_freq_of:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:eeTF { \\faststats_get_type:n {#1} } { grouped }\n          { \\__faststats_grouped_cum_freq_of_loop:nnn {#1} {#2} { 1 } }\n          { \\__faststats_cum_freq_of_loop:nnnn {#1} {#2} { 1 } { 0 } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_cum_freq_of:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_cum_freq_of:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_cum\\_freq\\_of:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-lower-at-nnn-134",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_lower_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_lower_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_lower_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_lower_fp_seq } {#2} } }\n\\cs_new_protected:Npn \\faststats_get_lower_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_lower_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatLowerAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_lower_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_lower_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_lower_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_lower\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-upper-at-nnn-135",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_upper_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_upper_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_upper_at:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_upper_fp_seq } {#2} } }\n\\cs_new_protected:Npn \\faststats_get_upper_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_upper_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatUpperAt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_upper_at:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_upper_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_upper_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_upper\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-bin-width-at-nnn-136",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_bin_width_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_bin_width_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_bin_width_at:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      { \\seq_item:cn { g__faststats_#1_upper_fp_seq } {#2} - \\seq_item:cn { g__faststats_#1_lower_fp_seq } {#2} }\n  }\n\\cs_new_protected:Npn \\faststats_get_bin_width_at:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_bin_width_at:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatBinWidthAt { m }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_bin_width_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_bin_width_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_bin\\_width\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-density-at-nnn-137",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_density_at:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_density_at:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_density_at:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        (\\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2}) /\n        (\\seq_item:cn { g__faststats_#1_upper_fp_seq } {#2} - \\seq_item:cn { g__faststats_#1_lower_fp_seq } {#2})\n      }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_density_at:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_density_at:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_density\\_at:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-trimmed-mean-nnn-138",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_trimmed_mean:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_trimmed_mean:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_trimmed_mean:nnn #1#2#3\n  {\n    \\bool_if:nTF\n      {\n        \\fp_compare_p:n { (#2) < 0 }\n        || \\fp_compare_p:n { (#2) >= 0.5 }\n        || \\fp_compare_p:n { \\prop_item:cn { g__faststats_#1_metrics_prop } { n } - 2 * floor((#2) * \\prop_item:cn { g__faststats_#1_metrics_prop } { n }) <= 0 }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_trimmed_mean:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_trimmed_mean:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_trimmed\\_mean:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-mode-nn-139",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_mode:nn",
              "title": "Hàm lõi expl3: \\faststats_get_mode:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_mode:nn #1#2\n  {\n    \\str_if_eq:eeTF { \\tl_use:c { g__faststats_#1_type_tl } } { categorical }\n      { \\prop_item:cn { g__faststats_#1_metrics_prop } { mode } }\n      { \\__faststats_format_clist_fp:nnn {#1} {#2} { \\prop_item:cn { g__faststats_#1_metrics_prop } { mode } } }\n  }\n\\cs_new_protected:Npn \\faststats_get_mode:nnN #1#2#3\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #3 { \\faststats_get_mode:nn {#1} {#2} } } { \\tl_clear:N #3 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_mode:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_mode:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_mode:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-modal-class-n-140",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_modal_class:n",
              "title": "Hàm lõi expl3: \\faststats_get_modal_class:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_modal_class:n #1\n  { \\prop_item:cn { g__faststats_#1_metrics_prop } { modal_class } }\n\\cs_new_protected:Npn \\faststats_get_modal_class:nN #1#2\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #2 { \\faststats_get_modal_class:n {#1} } } { \\tl_clear:N #2 } }\n\\NewExpandableDocumentCommand \\StatModalClass { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_get_modal_class:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n% ============================================================================",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_modal_class:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_modal_class:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_modal\\_class:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-quartile-nnn-141",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_quartile:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_quartile:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_quartile:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\int_case:nnF {#2}\n          {\n            { 1 } { \\prop_item:cn { g__faststats_#1_metrics_prop } { q1 } }\n            { 2 } { \\prop_item:cn { g__faststats_#1_metrics_prop } { median } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_quartile:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_quartile:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_quartile:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-percentile-nnn-142",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_percentile:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_percentile:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_percentile:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:eeTF { \\faststats_get_type:n {#1} } { grouped }\n          { \\__faststats_grouped_percentile_exp:nn {#1} {#2} }\n          {\n            \\str_if_eq:eeTF { \\faststats_get_meta:nnn {#1} { quantile_method } { legacy } } { exclusive }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_percentile:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_percentile:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_percentile:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-decile-nnn-143",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_decile:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_decile:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_decile:nnn #1#2#3\n  { \\faststats_get_percentile:nnn {#1} { (#2) * 10 } {#3} }\n\\cs_new_protected:Npn \\faststats_get_decile:nnnN #1#2#3#4\n  { \\faststats_get_percentile:nnnN {#1} { (#2) * 10 } {#3} #4 }\n\\NewExpandableDocumentCommand \\StatDecile { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_decile:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_decile:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_decile:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_decile:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-outlier-bounds-nn-144",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_outlier_bounds:nn",
              "title": "Hàm lõi expl3: \\faststats_get_outlier_bounds:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_outlier_bounds:nn #1#2\n  { \\faststats_get_lower_at_fence_pair:nn {#1} {#2} }\n\\cs_new:Npn \\faststats_get_lower_at_fence_pair:nn #1#2\n  {\n    \\faststats_get_lower_fence:nn {#1} {#2},~\n    \\faststats_get_upper_fence:nn {#1} {#2}\n  }\n\\cs_new_protected:Npn \\faststats_get_outlier_bounds:nnN #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_outlier_bounds:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_outlier_bounds:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_outlier\\_bounds:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-outliers-nn-145",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_outliers:nn",
              "title": "Hàm lõi expl3: \\faststats_get_outliers:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_outliers:nn #1#2\n  { \\__faststats_format_clist_fp:nnn {#1} {#2} { \\prop_item:cn { g__faststats_#1_metrics_prop } { outliers } } }\n\\cs_new_protected:Npn \\faststats_get_outliers:nnN #1#2#3\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #3 { \\faststats_get_outliers:nn {#1} {#2} } } { \\tl_clear:N #3 } }\n\\NewExpandableDocumentCommand \\StatOutliers { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_outliers:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_outliers:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_outliers:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_outliers:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-outlier-count-n-146",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_outlier_count:n",
              "title": "Hàm lõi expl3: \\faststats_get_outlier_count:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_outlier_count:n #1\n  { \\prop_item:cn { g__faststats_#1_metrics_prop } { outlier_count } }\n\\cs_new_protected:Npn \\faststats_get_outlier_count:nN #1#2\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #2 { \\faststats_get_outlier_count:n {#1} } } { \\tl_clear:N #2 } }\n\\NewExpandableDocumentCommand \\StatOutlierCount { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_get_outlier_count:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n% 32 & 33. Skewness & Kurtosis",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_outlier_count:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_outlier_count:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_outlier\\_count:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-cv-nnn-147",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_cv:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_cv:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_cv:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:nnTF {#2} { pop }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { cv_pop } }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { cv_sample } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_cv:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_cv:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_cv:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-raw-nn-148",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_raw:nn",
              "title": "Hàm lõi expl3: \\faststats_get_raw:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_raw:nn #1#2\n  { \\prop_item:cn { g__faststats_#1_metrics_prop } {#2} }\n\\cs_new_protected:Npn \\faststats_get_raw:nnN #1#2#3\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #3 { \\faststats_get_raw:nn {#1} {#2} } } { \\tl_clear:N #3 } }\n\\NewExpandableDocumentCommand \\StatGetRaw { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_get_raw:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_raw:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_raw:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_raw:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-metrics-loop-nnnw-149",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_get_metrics_loop:nnnw",
              "title": "Hàm lõi expl3: \\__faststats_get_metrics_loop:nnnw",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_get_metrics_loop:nnnw #1#2#3#4,#5\\q_stop\n  {\n    \\str_if_eq:nnTF {#5} { \\q_nil }\n      {\n        \\tl_if_blank:nTF {#3}\n          { \\__faststats_format_fp:nnn {#1} {#2} { \\prop_item:ce { g__faststats_#1_metrics_prop } { \\tl_trim_spaces:n {#4} } } }\n          { #3,~\\__faststats_format_fp:nnn {#1} {#2} { \\prop_item:ce { g__faststats_#1_metrics_prop } { \\tl_trim_spaces:n {#4} } } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_get_metrics_loop:nnnw",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_get_metrics_loop:nnnw",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_get\\_metrics\\_loop:nnnw}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-metrics-nnn-150",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_metrics:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_metrics:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_metrics:nnn #1#2#3\n  {\n    \\tl_if_blank:nTF {#2}\n      { }\n      { \\__faststats_get_metrics_loop:nnnw {#1} {#3} { } #2,\\q_nil\\q_stop }\n  }\n\\NewExpandableDocumentCommand \\StatGetMetrics { m }\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_metrics:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_metrics:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_metrics:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-wrap-neg-n-151",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_wrap_neg:n",
              "title": "Hàm lõi expl3: \\__faststats_wrap_neg:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_wrap_neg:n #1\n  {\n    \\fp_compare:nNnTF {#1} < { 0 } { (#1) } { #1 }\n  }\n\\cs_new:Npn \\__faststats_fmt_wrap_neg:nnn #1#2#3\n  {\n    \\exp_args:Ne \\__faststats_wrap_neg:n { \\__faststats_format_fp:nnn {#1} {#2} {#3} }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_wrap_neg:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_wrap_neg:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_wrap\\_neg:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-expr-mean-n-152",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_expr_mean:n",
              "title": "Hàm lõi expl3: \\faststats_expr_mean:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_expr_mean:n #1\n  {\n    (\\__faststats_expr_mean_loop:nn {#1} { 1 }) / \\prop_item:cn { g__faststats_#1_metrics_prop } { n }\n  }\n\\NewExpandableDocumentCommand \\StatExprMean { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_expr_mean:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n\\cs_new:Npn \\__faststats_expr_var_loop:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_expr_mean:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_expr_mean:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_expr\\_mean:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-expr-var-loop-nn-153",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_expr_var_loop:nn",
              "title": "Hàm lõi expl3: \\__faststats_expr_var_loop:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_expr_var_loop:nn #1#2\n  {\n    \\int_compare:nNnTF {#2} > { \\seq_count:c { g__faststats_#1_values_fp_seq } }\n      { }\n      {\n        \\int_compare:nNnTF {#2} = { 1 } { } { ~+~ }\n        \\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2} *\n        (\\seq_item:cn { g__faststats_#1_values_fp_seq } {#2} - \\__faststats_wrap_neg:n { \\prop_item:cn { g__faststats_#1_metrics_prop } { mean } })^2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_expr_var_loop:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_expr_var_loop:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_expr\\_var\\_loop:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-expr-var-pop-n-154",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_expr_var_pop:n",
              "title": "Hàm lõi expl3: \\faststats_expr_var_pop:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_expr_var_pop:n #1\n  {\n    (\\__faststats_expr_var_loop:nn {#1} { 1 }) / \\prop_item:cn { g__faststats_#1_metrics_prop } { n }\n  }\n\\NewExpandableDocumentCommand \\StatExprVarPop { m }\n  { \\__faststats_exp_call_i:Ne \\faststats_expr_var_pop:n { \\__faststats_kv_extract:nnn {#1} { id } { } } }\n\n\\cs_new:Npn \\__faststats_sym_bin_cf_prev:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_expr_var_pop:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_expr_var_pop:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_expr\\_var\\_pop:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-sym-bin-cf-prev-nn-155",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_sym_bin_cf_prev:nn",
              "title": "Hàm lõi expl3: \\__faststats_sym_bin_cf_prev:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_sym_bin_cf_prev:nn #1#2\n  {\n    \\int_compare:nNnTF {#2} > { 1 }\n      { \\seq_item:cn { g__faststats_#1_cum_weights_fp_seq } { \\int_eval:n { #2 - 1 } } }\n      { 0 }\n  }\n\\cs_new:Npn \\__faststats_sym_bin_w_prev:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_sym_bin_cf_prev:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_sym_bin_cf_prev:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_sym\\_bin\\_cf\\_prev:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-sym-bin-w-prev-nn-156",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_sym_bin_w_prev:nn",
              "title": "Hàm lõi expl3: \\__faststats_sym_bin_w_prev:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_sym_bin_w_prev:nn #1#2\n  {\n    \\int_compare:nNnTF {#2} > { 1 }\n      { \\seq_item:cn { g__faststats_#1_weights_fp_seq } { \\int_eval:n { #2 - 1 } } }\n      { 0 }\n  }\n\\cs_new:Npn \\__faststats_sym_bin_w_next:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_sym_bin_w_prev:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_sym_bin_w_prev:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_sym\\_bin\\_w\\_prev:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-expr-median-n-157",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_expr_median:n",
              "title": "Hàm lõi expl3: \\faststats_expr_median:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_expr_median:n #1\n  {\n    \\str_if_eq:eeTF { \\prop_item:cn { g__faststats_#1_meta_prop } { type } } { grouped }\n      {\n        \\__faststats_expr_quantile_grouped:nne {#1} { 0.5 }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { median_bin_idx } }\n      }\n      { \\prop_item:cn { g__faststats_#1_metrics_prop } { median } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_expr_median:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_expr_median:n",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_expr\\_median:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-expr-quartile-nn-158",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_expr_quartile:nn",
              "title": "Hàm lõi expl3: \\faststats_expr_quartile:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_expr_quartile:nn #1#2\n  {\n    \\str_if_eq:eeTF { \\prop_item:cn { g__faststats_#1_meta_prop } { type } } { grouped }\n      {\n        \\str_case:nnF {#2}\n          {\n            { 1 } { \\__faststats_expr_quantile_grouped:nne {#1} { 0.25 } { \\prop_item:cn { g__faststats_#1_metrics_prop } { q1_bin_idx } } }\n            { 2 } { \\__faststats_expr_quantile_grouped:nne {#1} { 0.5 } { \\prop_item:cn { g__faststats_#1_metrics_prop } { median_bin_idx } } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_expr_quartile:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_expr_quartile:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_expr\\_quartile:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-sym-mean-loop-nnnn-159",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_sym_mean_loop:nnnn",
              "title": "Hàm lõi expl3: \\__faststats_sym_mean_loop:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_sym_mean_loop:nnnn #1#2#3#4\n  {\n    % #1=id, #2=idx, #3=round, #4=format (raw|latex)\n    \\int_compare:nNnTF {#2} > { \\seq_count:c { g__faststats_#1_values_fp_seq } }\n      { }\n      {\n        \\int_compare:nNnTF {#2} = { 1 } { } { ~+~ }\n        \\__faststats_format_fp:nnn {#1} {#3} { \\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_sym_mean_loop:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_sym_mean_loop:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_sym\\_mean\\_loop:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-symbolic-steps-nnnn-160",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_symbolic_steps:nnnn",
              "title": "Hàm lõi expl3: \\faststats_export_symbolic_steps:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_symbolic_steps:nnnn #1#2#3#4\n  {\n    % #1=id, #2=key, #3=format (raw|latex), #4=round\n    \\str_case:nnF {#2}\n      {\n        { mean }\n          {\n            \\str_if_eq:nnTF {#3} { latex }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_symbolic_steps:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_symbolic_steps:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_symbolic\\_steps:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-prob-loop-nnnnnn-161",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_prob_loop:nnnnnn",
              "title": "Hàm lõi expl3: \\__faststats_prob_loop:nnnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_prob_loop:nnnnnn #1#2#3#4#5#6\n  {\n    \\int_compare:nNnTF {#5} > { \\seq_count:c { g__faststats_#1_values_fp_seq } }\n      { #6 }\n      {\n        \\bool_if:nTF\n          { \\__faststats_prob_match:nnnne {#1} {#2} {#3} {#4} { \\seq_item:cn { g__faststats_#1_values_fp_seq } {#5} } }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_prob_loop:nnnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_prob_loop:nnnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_prob\\_loop:nnnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-prob-eq-nnn-162",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_prob_eq:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_prob_eq:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_prob_eq:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { eq } {#2} { 0 } { 1 } { 0 } } }\n\\cs_new_protected:Npn \\faststats_get_prob_eq:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_prob_eq:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatProbEq { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_eq:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_prob_eq:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_prob_eq:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_prob\\_eq:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-prob-le-nnn-163",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_prob_le:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_prob_le:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_prob_le:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { le } {#2} { 0 } { 1 } { 0 } } }\n\\cs_new_protected:Npn \\faststats_get_prob_le:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_prob_le:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatProbLe { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_le:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_prob_le:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_prob_le:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_prob\\_le:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-prob-lt-nnn-164",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_prob_lt:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_prob_lt:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_prob_lt:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { lt } {#2} { 0 } { 1 } { 0 } } }\n\\cs_new_protected:Npn \\faststats_get_prob_lt:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_prob_lt:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatProbLt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_lt:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_prob_lt:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_prob_lt:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_prob\\_lt:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-prob-ge-nnn-165",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_prob_ge:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_prob_ge:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_prob_ge:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { ge } {#2} { 0 } { 1 } { 0 } } }\n\\cs_new_protected:Npn \\faststats_get_prob_ge:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_prob_ge:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatProbGe { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_ge:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_prob_ge:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_prob_ge:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_prob\\_ge:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-prob-gt-nnn-166",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_prob_gt:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_prob_gt:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_prob_gt:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\__faststats_prob_loop:nnnnnn {#1} { gt } {#2} { 0 } { 1 } { 0 } } }\n\\cs_new_protected:Npn \\faststats_get_prob_gt:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_prob_gt:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatProbGt { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_prob_gt:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_prob_gt:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_prob_gt:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_prob\\_gt:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-prob-between-nnnn-167",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_prob_between:nnnn",
              "title": "Hàm lõi expl3: \\faststats_get_prob_between:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_prob_between:nnnn #1#2#3#4\n  { \\__faststats_format_fp:nnn {#1} {#4} { \\__faststats_prob_loop:nnnnnn {#1} { between } {#2} {#3} { 1 } { 0 } } }\n\\cs_new_protected:Npn \\faststats_get_prob_between:nnnnN #1#2#3#4#5\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #5 { \\faststats_get_prob_between:nnnn {#1} {#2} {#3} {#4} } } { \\tl_clear:N #5 } }\n\\NewExpandableDocumentCommand \\StatProbBetween { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_get_prob_between:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_prob_between:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_prob_between:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_prob\\_between:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-var-x-nnn-168",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_var_x:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_var_x:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_var_x:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:nnTF {#2} { pop }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { var_x_pop } }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { var_x } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_var_x:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_var_x:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_var\\_x:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-var-y-nnn-169",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_var_y:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_var_y:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_var_y:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:nnTF {#2} { pop }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { var_y_pop } }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { var_y } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_var_y:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_var_y:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_var\\_y:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-sd-x-nnn-170",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_sd_x:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_sd_x:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_sd_x:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:nnTF {#2} { pop }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { sd_x_pop } }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { sd_x } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_sd_x:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_sd_x:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_sd\\_x:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-sd-y-nnn-171",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_sd_y:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_sd_y:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_sd_y:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:nnTF {#2} { pop }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { sd_y_pop } }\n          { \\prop_item:cn { g__faststats_#1_metrics_prop } { sd_y } }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_sd_y:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_sd_y:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_sd\\_y:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-var-x-nn-172",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_var_x:nn",
              "title": "Hàm lõi expl3: \\faststats_get_var_x:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_var_x:nn #1#2\n  { \\faststats_get_var_x:nnn {#1} { sample } {#2} }\n\\cs_new_protected:Npn \\faststats_get_var_x:nnN #1#2#3\n  { \\faststats_get_var_x:nnnN {#1} { sample } {#2} #3 }\n\n\\cs_new:Npn \\faststats_get_var_y:nn #1#2\n  { \\faststats_get_var_y:nnn {#1} { sample } {#2} }\n\\cs_new_protected:Npn \\faststats_get_var_y:nnN #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_var_x:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_var_x:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_var\\_x:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-predict-y-nnn-173",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_predict_y:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_predict_y:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_predict_y:nnn #1#2#3\n  {\n    \\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\fp_eval:n\n          {\n            (\\prop_item:cn { g__faststats_#1_metrics_prop } { reg_slope }) * (#2)\n            + (\\prop_item:cn { g__faststats_#1_metrics_prop } { reg_intercept })",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_predict_y:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_predict_y:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_predict\\_y:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-row-total-nnn-174",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_row_total:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_row_total:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_row_total:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\prop_item:cn { g__faststats_#1_metrics_prop } { row_total_#2 } } }\n\\cs_new_protected:Npn \\faststats_get_row_total:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_row_total:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatRowTotal { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_row_total:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_row_total:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_row_total:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_row\\_total:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-col-total-nnn-175",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_col_total:nnn",
              "title": "Hàm lõi expl3: \\faststats_get_col_total:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_col_total:nnn #1#2#3\n  { \\__faststats_format_fp:nnn {#1} {#3} { \\prop_item:cn { g__faststats_#1_metrics_prop } { col_total_#2 } } }\n\\cs_new_protected:Npn \\faststats_get_col_total:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_get_col_total:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }\n\\NewExpandableDocumentCommand \\StatColTotal { m }\n  {\n    \\__faststats_exp_call_iii:Neee \\faststats_get_col_total:nnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_col_total:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_col_total:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_col\\_total:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-cell-at-nnnn-176",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_cell_at:nnnn",
              "title": "Hàm lõi expl3: \\faststats_get_cell_at:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_cell_at:nnnn #1#2#3#4\n  {\n    \\__faststats_format_fp:nnn {#1} {#4}\n      {\n        \\seq_item:cn { g__faststats_#1_matrix_fp_seq }\n          { \\int_eval:n { (#2 - 1) * \\prop_item:cn { g__faststats_#1_meta_prop } { cols } + #3 } }\n      }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_cell_at:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_cell_at:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_cell\\_at:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-expected-cell-at-nnnn-177",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_expected_cell_at:nnnn",
              "title": "Hàm lõi expl3: \\faststats_get_expected_cell_at:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_expected_cell_at:nnnn #1#2#3#4\n  { \\__faststats_format_fp:nnn {#1} {#4} { \\prop_item:cn { g__faststats_#1_metrics_prop } { expected_#2_#3 } } }\n\\cs_new_protected:Npn \\faststats_get_expected_cell_at:nnnnN #1#2#3#4#5\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #5 { \\faststats_get_expected_cell_at:nnnn {#1} {#2} {#3} {#4} } } { \\tl_clear:N #5 } }\n\\NewExpandableDocumentCommand \\StatExpectedCellAt { m }\n  {\n    \\__faststats_exp_call_iiii:Neeee \\faststats_get_expected_cell_at:nnnn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_expected_cell_at:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_expected_cell_at:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_expected\\_cell\\_at:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-growth-abs-nnnn-178",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_growth_abs:nnnn",
              "title": "Hàm lõi expl3: \\faststats_get_growth_abs:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_growth_abs:nnnn #1#2#3#4\n  {\n    \\__faststats_format_fp:nnn {#1} {#4}\n      {\n        \\fp_eval:n\n          {\n            \\seq_item:cn { g__faststats_#1_weights_fp_seq } {#3}\n            - \\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_growth_abs:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_growth_abs:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_growth\\_abs:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-growth-rate-nnnn-179",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_get_growth_rate:nnnn",
              "title": "Hàm lõi expl3: \\faststats_get_growth_rate:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_get_growth_rate:nnnn #1#2#3#4\n  {\n    \\fp_compare:nNnTF { abs(\\seq_item:cn { g__faststats_#1_weights_fp_seq } {#2}) } < { 1e-15 }\n      { NaN }\n      {\n        \\__faststats_format_fp:nnn {#1} {#4}\n          {\n            \\fp_eval:n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_get_growth_rate:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_get_growth_rate:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_get\\_growth\\_rate:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-val-dot-split-w-180",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_val_dot_split:w",
              "title": "Hàm lõi expl3: \\__faststats_val_dot_split:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_val_dot_split:w #1.#2\\q_stop\n  {\n    \\str_if_eq:nnF {#2} { __fs_nodot__ }\n      { \\__faststats_val_dot_strip:w #2\\q_stop {#1} }\n  }\n\\NewExpandableDocumentCommand \\StatVal { m }\n  { \\__faststats_val_dot_split:w #1.__fs_nodot__\\q_stop }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_val_dot_split:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_val_dot_split:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_val\\_dot\\_split:w}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-val-strict-dot-w-181",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_val_strict_dot:w",
              "title": "Hàm lõi expl3: \\__faststats_val_strict_dot:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_val_strict_dot:w #1.#2\\q_stop\n  {\n    \\tl_set:Nx \\l__faststats_id_tl { \\tl_trim_spaces:n {#1} }\n    \\tl_set:Nx \\l__faststats_key_tl { \\tl_trim_spaces:n {#2} }\n    \\prop_if_in:NVTF \\g__faststats_registry_prop \\l__faststats_id_tl\n      { \\__faststats_val_strict_get:VV \\l__faststats_id_tl \\l__faststats_key_tl }\n      {\n        \\faststats_raise_msg:nn { missing-dataset } { \\l__faststats_id_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_val_strict_dot:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_val_strict_dot:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_val\\_strict\\_dot:w}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-print-dot-nw-182",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_print_dot:nw",
              "title": "Hàm lõi expl3: \\__faststats_print_dot:nw",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_print_dot:nw #1#2.#3\\q_stop\n  {\n    \\__faststats_assert_exists:nTF {#2}\n      {\n        \\__faststats_format_fp:nnn {#2} {#1}\n          { \\prop_item:ce { g__faststats_ #2 _metrics_prop } { \\tl_trim_spaces:n {#3} } }\n      }\n      { }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_print_dot:nw",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_print_dot:nw",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_print\\_dot:nw}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-into-exec-nnn-184",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_get_into_exec:nnn",
              "title": "Hàm lõi expl3: \\__faststats_get_into_exec:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_get_into_exec:nnn #1#2#3\n  {\n    \\tl_clear:N \\l__faststats_get_into_tl\n    \\tl_clear:N \\l__faststats_get_round_tl\n    \\tl_if_blank:nF {#2} { \\keys_set:nn { faststats / get } {#2} }\n    \\tl_if_blank:VF \\l__faststats_get_into_tl\n      {\n        \\use:e",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_get_into_exec:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_get_into_exec:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_get\\_into\\_exec:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-get-legacy-nnn-185",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_get_legacy:nnn",
              "title": "Hàm lõi expl3: \\__faststats_get_legacy:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-getters.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_get_legacy:nnn #1#2#3\n  {\n    \\exp_args:Ne \\__faststats_get_dot_exec:nnN\n      { \\__faststats_kv_extract:nnn {#1} { round } { } }\n      {#2}\n      #3\n  }\n\\NewDocumentCommand \\StatGet { O{} m O{} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_get_legacy:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_get_legacy:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_get\\_legacy:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-parse-map-kv-n-187",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_parse_map_kv:n",
              "title": "Hàm lõi expl3: \\__faststats_parse_map_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_parse_map_kv:n #1\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_clear:N \\l__faststats_map_round_tl\n    \\__faststats_normalize_kv_shorthand:nN {#1} \\l__faststats_tmpa_tl\n    \\keys_set:nV { faststats / map } \\l__faststats_tmpa_tl\n  }\n\\cs_generate_variant:Nn \\keys_set:nn { nV }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_parse_map_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_parse_map_kv:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_parse\\_map\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-append-cell-call-nnnnnnnn-188",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_append_cell_call:Nnnnnnnn",
              "title": "Hàm lõi expl3: \\__faststats_append_cell_call:Nnnnnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_append_cell_call:Nnnnnnnn #1#2#3#4#5#6#7#8\n  { \\tl_put_right:Nx #1 { \\exp_not:o { \\__faststats_map_cells_cb:nnnnnnn {#2}{#3}{#4}{#5}{#6}{#7}{#8} } } }\n\\cs_generate_variant:Nn \\__faststats_append_cell_call:Nnnnnnnn { Neeeeeee }\n\n\\cs_new_protected:Npn \\faststats_map_cells:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_append_cell_call:Nnnnnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_append_cell_call:Nnnnnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_append\\_cell\\_call:Nnnnnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-append-ms-call-nnnnn-189",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_append_ms_call:Nnnnn",
              "title": "Hàm lõi expl3: \\__faststats_append_ms_call:Nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_append_ms_call:Nnnnn #1#2#3#4#5\n  { \\tl_put_right:Nx #1 { \\exp_not:o { \\__faststats_map_ms_cb:nnnn {#2}{#3}{#4}{#5} } } }\n\\cs_generate_variant:Nn \\__faststats_append_ms_call:Nnnnn { Neeee }\n\n\\cs_new_protected:Npn \\faststats_map_multiseries:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_append_ms_call:Nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_append_ms_call:Nnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_append\\_ms\\_call:Nnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-append-biv-call-nnnnnnn-190",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_append_biv_call:Nnnnnnn",
              "title": "Hàm lõi expl3: \\__faststats_append_biv_call:Nnnnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_append_biv_call:Nnnnnnn #1#2#3#4#5#6#7\n  { \\tl_put_right:Nx #1 { \\exp_not:o { \\__faststats_map_biv_cb:nnnnnn {#2}{#3}{#4}{#5}{#6}{#7} } } }\n\\cs_generate_variant:Nn \\__faststats_append_biv_call:Nnnnnnn { Neeeeee }\n\n\\cs_new_protected:Npn \\faststats_map_bivariate:nnn #1#2#3\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_append_biv_call:Nnnnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_append_biv_call:Nnnnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_append\\_biv\\_call:Nnnnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-coords-nnnn-191",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_coords:nnnn",
              "title": "Hàm lõi expl3: \\faststats_export_coords:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_coords:nnnn #1#2#3#4\n  {\n    \\__faststats_export_coords_loop:nnnnee {#1}\n      { \\tl_if_blank:nTF {#2} { freq } { #2 } }\n      { \\tl_if_blank:nTF {#3} { value } { #3 } }\n      {#4} { 1 } { \\faststats_get_group_count:n {#1} }\n  }\n\\cs_new_protected:Npn \\faststats_export_coords:nnnnN #1#2#3#4#5",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_coords:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_coords:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_coords:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-hist-rects-nnn-192",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_hist_rects:nnn",
              "title": "Hàm lõi expl3: \\faststats_export_hist_rects:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_hist_rects:nnn #1#2#3\n  {\n    \\__faststats_export_hist_loop:nnnee {#1}\n      { \\tl_if_blank:nTF {#2} { freq } { #2 } }\n      {#3} { 1 } { \\faststats_get_group_count:n {#1} }\n  }\n\\cs_new_protected:Npn \\faststats_export_hist_rects:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_export_hist_rects:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_hist_rects:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_hist_rects:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_hist\\_rects:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-ogive-metric-n-193",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_ogive_metric:n",
              "title": "Hàm lõi expl3: \\__faststats_ogive_metric:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_ogive_metric:n #1\n  {\n    \\str_case:nnF {#1}\n      {\n        { freq }    { cum }\n        { rel }     { cum_rel }\n        { percent } { cum_percent }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_ogive_metric:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_ogive_metric:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_ogive\\_metric:n}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-ogive-coords-nnn-194",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_ogive_coords:nnn",
              "title": "Hàm lõi expl3: \\faststats_export_ogive_coords:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_ogive_coords:nnn #1#2#3\n  {\n    (\\faststats_get_lower_at:nnn {#1} { 1 } {#3},~0)\n    \\__faststats_export_ogive_loop:neeee {#1}\n      { \\__faststats_ogive_metric:n { \\tl_if_blank:nTF {#2} { freq } { #2 } } }\n      {#3} { 1 } { \\faststats_get_group_count:n {#1} }\n  }\n\\cs_new_protected:Npn \\faststats_export_ogive_coords:nnnN #1#2#3#4",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_ogive_coords:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_ogive_coords:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_ogive\\_coords:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-polygon-aux-nnnnn-195",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_export_polygon_aux:nnnnn",
              "title": "Hàm lõi expl3: \\__faststats_export_polygon_aux:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_export_polygon_aux:nnnnn #1#2#3#4#5\n  {\n    (\\__faststats_format_fp:nnn {#1} {#3}\n      {\n        \\str_if_eq:nnTF {#5} { outer }\n          { (\\seq_item:cn { g__faststats_#1_lower_fp_seq } { 1 }) - (\\seq_item:cn { g__faststats_#1_upper_fp_seq } { 1 } - \\seq_item:cn { g__faststats_#1_lower_fp_seq } { 1 }) / 2 }\n          { (\\seq_item:cn { g__faststats_#1_values_fp_seq } { 1 }) - (\\seq_item:cn { g__faststats_#1_upper_fp_seq } { 1 } - \\seq_item:cn { g__faststats_#1_lower_fp_seq } { 1 }) / 2 }\n      },~0)",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_export_polygon_aux:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_export_polygon_aux:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_export\\_polygon\\_aux:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-freq-polygon-nnnn-196",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_freq_polygon:nnnn",
              "title": "Hàm lõi expl3: \\faststats_export_freq_polygon:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_freq_polygon:nnnn #1#2#3#4\n  {\n    \\__faststats_export_polygon_aux:nnnee {#1}\n      { \\tl_if_blank:nTF {#2} { freq } { #2 } }\n      {#3}\n      { \\faststats_get_group_count:n {#1} }\n      { \\tl_if_blank:nTF {#4} { bounds } { #4 } }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_freq_polygon:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_freq_polygon:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_freq\\_polygon:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-step-cdf-nn-197",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_step_cdf:nn",
              "title": "Hàm lõi expl3: \\faststats_export_step_cdf:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_step_cdf:nn #1#2\n  {\n    -inf/\\faststats_get_val_at:nnn {#1} { 1 } {#2}/0\n    \\__faststats_export_step_cdf_loop:nnee {#1} {#2} { 1 } { \\faststats_get_group_count:n {#1} }\n    ,~\\faststats_get_val_at:nnn {#1} { \\faststats_get_group_count:n {#1} } {#2}/+inf/1\n  }\n\\cs_new_protected:Npn \\faststats_export_step_cdf:nnN #1#2#3\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #3 { \\faststats_export_step_cdf:nn {#1} {#2} } } { \\tl_clear:N #3 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_step_cdf:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_step_cdf:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_step\\_cdf:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-box-summary-nnn-198",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_box_summary:nnn",
              "title": "Hàm lõi expl3: \\faststats_export_box_summary:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_box_summary:nnn #1#2#3\n  {\n    \\bool_if:nTF\n      {\n        \\str_if_eq_p:ee { \\faststats_get_type:n {#1} } { grouped }\n        || \\str_if_eq_p:nn {#2} { minmax }\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_box_summary:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_box_summary:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_box\\_summary:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-pie-loop-nnnnn-199",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_pie_loop:nnnnn",
              "title": "Hàm lõi expl3: \\__faststats_pie_loop:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_pie_loop:nnnnn #1#2#3#4#5\n  {\n    % #1=id, #2=start_angle, #3=round, #4=i, #5=k\n    \\int_compare:nNnTF {#4} > {#5}\n      { }\n      {\n        \\int_compare:nNnTF {#4} = { 1 } { } { ,~ }\n        \\__faststats_format_fp:nnn {#1} {#3}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_pie_loop:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_pie_loop:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_pie\\_loop:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-pie-angles-nnn-200",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_pie_angles:nnn",
              "title": "Hàm lõi expl3: \\faststats_export_pie_angles:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_pie_angles:nnn #1#2#3\n  {\n    \\__faststats_pie_loop:nnnee {#1}\n      { \\tl_if_blank:nTF {#2} { 90 } { #2 } }\n      {#3} { 1 } { \\faststats_get_group_count:n {#1} }\n  }\n\\cs_new_protected:Npn \\faststats_export_pie_angles:nnnN #1#2#3#4\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #4 { \\faststats_export_pie_angles:nnn {#1} {#2} {#3} } } { \\tl_clear:N #4 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_pie_angles:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_pie_angles:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_pie\\_angles:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-scatter-loop-nnnn-201",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_scatter_loop:nnnn",
              "title": "Hàm lõi expl3: \\__faststats_scatter_loop:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_scatter_loop:nnnn #1#2#3#4\n  {\n    \\int_compare:nNnTF {#3} > {#4}\n      { }\n      {\n        \\int_compare:nNnTF {#3} = { 1 } { } { ~ }\n        (\\__faststats_format_fp:nnn {#1} {#2} { \\seq_item:cn { g__faststats_#1_values_fp_seq } {#3} },~\n         \\__faststats_format_fp:nnn {#1} {#2} { \\seq_item:cn { g__faststats_#1_y_values_fp_seq } {#3} })",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_scatter_loop:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_scatter_loop:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_scatter\\_loop:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-scatter-coords-nn-202",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_scatter_coords:nn",
              "title": "Hàm lõi expl3: \\faststats_export_scatter_coords:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_scatter_coords:nn #1#2\n  { \\__faststats_scatter_loop:nnee {#1} {#2} { 1 } { \\seq_count:c { g__faststats_#1_values_fp_seq } } }\n\\cs_new_protected:Npn \\faststats_export_scatter_coords:nnN #1#2#3\n  { \\__faststats_assert_exists:nTF {#1} { \\tl_set:Nx #3 { \\faststats_export_scatter_coords:nn {#1} {#2} } } { \\tl_clear:N #3 } }\n\\NewExpandableDocumentCommand \\StatExportScatterCoords { m }\n  {\n    \\__faststats_exp_call_ii:Nee \\faststats_export_scatter_coords:nn\n      { \\__faststats_kv_extract:nnn {#1} { id } { } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_scatter_coords:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_scatter_coords:nn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_scatter\\_coords:nn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-biv-minmax-x-nnnnn-203",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_biv_minmax_x:nnnnn",
              "title": "Hàm lõi expl3: \\__faststats_biv_minmax_x:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__faststats_biv_minmax_x:nnnnn #1#2#3#4#5\n  {\n    % #1=id, #2=mode (min|max), #3=idx, #4=k, #5=acc\n    \\int_compare:nNnTF {#3} > {#4}\n      { #5 }\n      {\n        \\__faststats_biv_minmax_x:nnnen {#1} {#2} { \\int_eval:n { #3 + 1 } } {#4}\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_biv_minmax_x:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_biv_minmax_x:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_biv\\_minmax\\_x:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-regression-segment-nnnn-204",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_regression_segment:nnnn",
              "title": "Hàm lõi expl3: \\faststats_export_regression_segment:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_regression_segment:nnnn #1#2#3#4\n  {\n    \\__faststats_reg_seg_aux:neen {#1}\n      {\n        \\tl_if_blank:nTF {#2}\n          {\n            \\__faststats_biv_minmax_x:nnnee {#1} { min } { 2 }\n              { \\seq_count:c { g__faststats_#1_values_fp_seq } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_regression_segment:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_regression_segment:nnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_regression\\_segment:nnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-delimited-nnnnn-205",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_delimited:nnnnn",
              "title": "Hàm lõi expl3: \\faststats_export_delimited:nnnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_delimited:nnnnn #1#2#3#4#5\n  {\n    \\__faststats_delim_rows_loop:neeeeee {#1}\n      { \\tl_if_blank:nTF {#2} { ,~ } { #2 } }\n      { \\tl_if_blank:nTF {#3} { ;~ } { #3 } }\n      { \\tl_if_blank:nTF {#4} { label, value, weight } { #4 } }\n      {#5} { 1 } { \\faststats_get_group_count:n {#1} }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_delimited:nnnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_delimited:nnnnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_delimited:nnnnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-contingency-matrix-nnn-206",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_contingency_matrix:nnn",
              "title": "Hàm lõi expl3: \\faststats_export_contingency_matrix:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_contingency_matrix:nnn #1#2#3\n  {\n    \\__faststats_ct_rows_loop:nnneee {#1} {#2} {#3} { 1 }\n      { \\prop_item:cn { g__faststats_#1_meta_prop } { rows } }\n      { \\prop_item:cn { g__faststats_#1_meta_prop } { cols } }\n    \\str_if_eq:nnT {#2} { true }\n      {\n        ;~\\__faststats_ct_col_totals_loop:nnnn {#1} { 1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_contingency_matrix:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_contingency_matrix:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_contingency\\_matrix:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-tick-specs-nnn-207",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_tick_specs:nnn",
              "title": "Hàm lõi expl3: \\faststats_export_tick_specs:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_tick_specs:nnn #1#2#3\n  {\n    \\str_case:enF { \\tl_if_blank:nTF {#2} { \\__faststats_default_tick_mode:n {#1} } { #2 } }\n      {\n        { bounds }\n          { \\__faststats_ticks_bounds_loop:nnee {#1} {#3} { 1 } { \\int_eval:n { \\faststats_get_group_count:n {#1} + 1 } } }\n        { centers }\n          { \\__faststats_ticks_values_loop:nnee {#1} {#3} { 1 } { \\faststats_get_group_count:n {#1} } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_tick_specs:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_tick_specs:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_tick\\_specs:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-export-for-plot-engine-nnn-208",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\faststats_export_for_plot_engine:nnn",
              "title": "Hàm lõi expl3: \\faststats_export_for_plot_engine:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-m2-irexport.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\faststats_export_for_plot_engine:nnn #1#2#3\n  {\n    \\str_case:nnF {#2}\n      {\n        { histogram }\n          {\n            xmin=\\faststats_get_min:nn {#1} {#3},~\n            xmax=\\faststats_get_max:nn {#1} {#3},~",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\faststats_export_for_plot_engine:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\faststats_export_for_plot_engine:nnn",
              "previewLatex": "\\texttt{\\textbackslash faststats\\_export\\_for\\_plot\\_engine:nnn}",
              "exampleCaption": "Định nghĩa tại src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-int-faststats-eval-fp-nn-209",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__faststats_eval_fp:nN",
              "title": "Hàm lõi expl3: \\__faststats_eval_fp:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/faststats-math.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__faststats_eval_fp:nN #1#2\n  {\n    \\tl_set:Nn \\l__faststats_tmpa_tl {#1}\n    \\tl_trim_spaces:N \\l__faststats_tmpa_tl\n    \\tl_if_empty:NTF \\l__faststats_tmpa_tl\n      {\n        \\msg_error:nnn { faststats } { empty-input } { eval_fp }\n        \\fp_zero:N #2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__faststats_eval_fp:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__faststats_eval_fp:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_faststats\\_eval\\_fp:nN}",
              "exampleCaption": "Định nghĩa tại src/faststats-math.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-draw-plot-coords-nn-212",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__fastplots_draw_plot_coords:nn",
              "title": "Hàm lõi expl3: \\__fastplots_draw_plot_coords:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastplots_draw_plot_coords:nn #1#2\n  { \\use:x { \\exp_not:N \\draw [#1] plot~coordinates~{ #2 }; } }\n\n% --- Helper kiểm tra dataset hợp lệ ---\n\\cs_new_protected:Npn \\__fastplots_validate_dataset:nnnN #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastplots_draw_plot_coords:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastplots_draw_plot_coords:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastplots\\_draw\\_plot\\_coords:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-plot-histogram-nn-213",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\fastplots_plot_histogram:nn",
              "title": "Hàm lõi expl3: \\fastplots_plot_histogram:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastplots_plot_histogram:nn #1#2\n  {\n    \\__fastplots_validate_dataset:nnnN {#2} { StatPlotHistogram } { grouped, freq } \\l__fastplots_hist_type_tl\n    \\tl_if_blank:VF \\l__fastplots_hist_type_tl\n      {\n        \\group_begin:\n        \\__fastplots_reset_chart_opts:\n        \\keys_set:nn { fastplots / chart } {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastplots_plot_histogram:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastplots_plot_histogram:nn",
              "previewLatex": "\\texttt{\\textbackslash fastplots\\_plot\\_histogram:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-plot-ogive-nn-214",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\fastplots_plot_ogive:nn",
              "title": "Hàm lõi expl3: \\fastplots_plot_ogive:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastplots_plot_ogive:nn #1#2\n  {\n    \\__fastplots_validate_dataset:nnnN {#2} { StatPlotOgive } { grouped } \\l_tmpa_tl\n    \\tl_if_blank:VF \\l_tmpa_tl\n      {\n        \\group_begin:\n        \\__fastplots_reset_chart_opts:\n        \\keys_set:nn { fastplots / chart } {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastplots_plot_ogive:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastplots_plot_ogive:nn",
              "previewLatex": "\\texttt{\\textbackslash fastplots\\_plot\\_ogive:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-plot-pie-nn-215",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\fastplots_plot_pie:nn",
              "title": "Hàm lõi expl3: \\fastplots_plot_pie:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastplots_plot_pie:nn #1#2\n  {\n    \\__fastplots_validate_dataset:nnnN {#2} { StatPlotPie } { categorical, freq, rv } \\l_tmpa_tl\n    \\tl_if_blank:VF \\l_tmpa_tl\n      {\n        \\group_begin:\n        \\__fastplots_reset_chart_opts:\n        \\keys_set:nn { fastplots / chart } {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastplots_plot_pie:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastplots_plot_pie:nn",
              "previewLatex": "\\texttt{\\textbackslash fastplots\\_plot\\_pie:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-plot-scatter-nn-216",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\fastplots_plot_scatter:nn",
              "title": "Hàm lõi expl3: \\fastplots_plot_scatter:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastplots_plot_scatter:nn #1#2\n  {\n    \\__fastplots_validate_dataset:nnnN {#2} { StatPlotScatter } { bivariate } \\l_tmpa_tl\n    \\tl_if_blank:VF \\l_tmpa_tl\n      {\n        \\group_begin:\n        \\__fastplots_reset_chart_opts:\n        \\keys_set:nn { fastplots / chart } {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastplots_plot_scatter:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastplots_plot_scatter:nn",
              "previewLatex": "\\texttt{\\textbackslash fastplots\\_plot\\_scatter:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-plot-step-cdf-nn-217",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\fastplots_plot_step_cdf:nn",
              "title": "Hàm lõi expl3: \\fastplots_plot_step_cdf:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastplots_plot_step_cdf:nn #1#2\n  {\n    \\__fastplots_validate_dataset:nnnN {#2} { StatPlotStepCDF } { rv, freq, raw } \\l_tmpa_tl\n    \\tl_if_blank:VF \\l_tmpa_tl\n      {\n        \\group_begin:\n        \\__fastplots_reset_chart_opts:\n        \\fp_set:Nn \\l__fastplots_ypad_fp { 0.08 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastplots_plot_step_cdf:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastplots_plot_step_cdf:nn",
              "previewLatex": "\\texttt{\\textbackslash fastplots\\_plot\\_step\\_cdf:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-parse-map-kv-n-219",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__fastplots_parse_map_kv:n",
              "title": "Hàm lõi expl3: \\__fastplots_parse_map_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastplots_parse_map_kv:n #1\n  {\n    \\tl_clear:N \\l__fastplots_map_id_tl\n    \\tl_set:Nn \\l__fastplots_map_y_tl { freq }\n    \\tl_clear:N \\l__fastplots_map_round_tl\n    \\tl_set:Nn \\l__fastplots_map_start_tl { 90 }\n    \\tl_set:Nn \\l__fastplots_map_xmin_tl { -1 }\n    \\tl_set:Nn \\l__fastplots_map_xmax_tl { 10 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastplots_parse_map_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastplots_parse_map_kv:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastplots\\_parse\\_map\\_kv:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-map-pie-slices-nnnn-220",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__fastplots_map_pie_slices:nnnn",
              "title": "Hàm lõi expl3: \\__fastplots_map_pie_slices:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastplots_map_pie_slices:nnnn #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\cs_set:Npn \\__fastplots_map_vi_cb:nnnnnn ##1##2##3##4##5##6 {#4}\n        \\tl_clear:N \\l__fastplots_map_out_tl\n        \\fp_set:Nn \\l__fastplots_tmpa_fp {#2}\n        \\fp_set:Nn \\l__fastplots_tmpc_fp { \\prop_item:cn { g__faststats_#1_meta_prop } { n_total } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastplots_map_pie_slices:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastplots_map_pie_slices:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastplots\\_map\\_pie\\_slices:nnnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-map-step-cdf-nnnn-221",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__fastplots_map_step_cdf:nnnn",
              "title": "Hàm lõi expl3: \\__fastplots_map_step_cdf:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-charts.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastplots_map_step_cdf:nnnn #1#2#3#4\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\cs_set:Npn \\__fastplots_map_iv_cb:nnnn ##1##2##3##4 {#4}\n        \\tl_clear:N \\l__fastplots_map_out_tl\n        \\int_set:Nn \\l_tmpa_int { \\faststats_get_group_count:n {#1} }\n        \\fp_set:Nn \\l__fastplots_tmpc_fp { \\prop_item:cn { g__faststats_#1_meta_prop } { n_total } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastplots_map_step_cdf:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastplots_map_step_cdf:nnnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastplots\\_map\\_step\\_cdf:nnnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-std-norm-theme-nn-222",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\__fastplots_std_norm_theme:nN",
              "title": "Hàm lõi expl3: \\__fastplots_std_norm_theme:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastplots_std_norm_theme:nN #1#2\n  {\n    \\tl_set:Ne #2 { \\str_lowercase:f { \\tl_trim_spaces:n {#1} } }\n    \\prop_if_in:NVF \\g__fastplots_themes_prop #2\n      {\n        \\str_set:NV \\l_tmpb_str #2 \\str_replace_all:Nnn \\l_tmpb_str { _ } { - } \\tl_set:Ne #2 { \\str_use:N \\l_tmpb_str }\n        \\str_case:Vn #2\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastplots_std_norm_theme:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastplots_std_norm_theme:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastplots\\_std\\_norm\\_theme:nN}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-themes.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-set-theme-n-223",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\fastplots_set_theme:n",
              "title": "Hàm lõi expl3: \\fastplots_set_theme:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastplots_set_theme:n #1\n  {\n    \\__fastplots_std_norm_theme:nN {#1} \\l_tmpa_tl\n    \\prop_if_in:NVTF \\g__fastplots_themes_prop \\l_tmpa_tl\n      { \\tikzset { stat~theme/.expand~once = \\l_tmpa_tl } }\n      {\n        \\msg_warning:nnn { fastplots } { unknown-theme } {#1}\n        \\tikzset { stat~theme = modern_flat }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastplots_set_theme:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastplots_set_theme:n",
              "previewLatex": "\\texttt{\\textbackslash fastplots\\_set\\_theme:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-themes.code.tex"
            },
            {
              "id": "stat-compute-int-fastplots-define-theme-nn-225",
              "groupId": "stat-compute-internal-expl3",
              "name": "\\fastplots_define_theme:nn",
              "title": "Hàm lõi expl3: \\fastplots_define_theme:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastplots-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastplots_define_theme:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastplots_th_canvas_tl { fill=white, draw=black!20 }\n    \\tl_set:Nn \\l__fastplots_th_canvas_bg_tl { white }\n    \\tl_set:Nn \\l__fastplots_th_palette_tl { fpflatindigo, fpflatteal, fpflatamber }\n    \\tl_set:Nn \\l__fastplots_th_bar_tl { draw=black!75, line~width=0.5pt }\n    \\tl_set:Nn \\l__fastplots_th_line_tl { line~width=1.3pt, fpflatrose }\n    \\tl_set:Nn \\l__fastplots_th_grid_tl { dashed, gray!30 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastplots_define_theme:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastplots_define_theme:nn",
              "previewLatex": "\\texttt{\\textbackslash fastplots\\_define\\_theme:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastplots-themes.code.tex"
            }
          ]
        },
        {
          "id": "stat-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong faststats.sty.",
          "commands": [
            {
              "id": "stat-compute-key-faststats-setup-3",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / setup",
              "title": "Không gian khóa l3keys: faststats / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / setup trong src/faststats-kernel.code.tex.",
              "definition": "\\keys_define:nn { faststats / setup }\n  {\n    on-error .choices:nn = { error, warning, silent }\n      { \\tl_gset:NV \\g__faststats_on_error_tl \\l_keys_choice_tl },\n    locale .tl_gset:N = \\g__faststats_locale_tl,\n    backend .choices:nn = { l3fp, exact }\n      { \\tl_gset:NV \\g__faststats_backend_tl \\l_keys_choice_tl },\n    unknown .code:n = { }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / setup } { }",
              "previewLatex": "\\texttt{faststats / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-kernel.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-meta-10",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / meta",
              "title": "Không gian khóa l3keys: faststats / meta",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / meta trong src/faststats-keyval.code.tex.",
              "definition": "\\keys_define:nn { faststats / meta }\n  {\n    id .tl_set:N = \\l__faststats_id_tl,\n\n    % 11 Khóa mô tả (Descriptive Metadata)\n    title       .code:n = { \\__faststats_meta_store_descriptive:nn { title } {#1} },\n    subtitle    .code:n = { \\__faststats_meta_store_descriptive:nn { subtitle } {#1} },\n    unit        .code:n = { \\__faststats_meta_store_descriptive:nn { unit } {#1} },\n    x-label     .code:n = { \\__faststats_meta_store_descriptive:nn { x_label } {#1} },\n    x_label     .meta:n = { x-label = {#1} },",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / meta } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / meta } { }",
              "previewLatex": "\\texttt{faststats / meta}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-keyval.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-create-discrete-11",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / create_discrete",
              "title": "Không gian khóa l3keys: faststats / create_discrete",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / create_discrete trong src/faststats-m1-discrete.code.tex.",
              "definition": "\\keys_define:nn { faststats / create_discrete }\n  {\n    id          .tl_set:N = \\l__faststats_id_tl,\n    values      .tl_set:N = \\l__faststats_values_tl,\n    weights     .tl_set:N = \\l__faststats_weights_tl,\n    rel-weights .tl_set:N = \\l__faststats_relweights_tl,\n    rel_weights .meta:n   = { rel-weights = {#1} },\n    labels      .tl_set:N = \\l__faststats_labels_tl,\n    items       .tl_set:N = \\l__faststats_items_tl,\n    data        .tl_set:N = \\l__faststats_data_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / create_discrete } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / create_discrete } { }",
              "previewLatex": "\\texttt{faststats / create\\_discrete}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-discrete.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-create-grouped-29",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / create_grouped",
              "title": "Không gian khóa l3keys: faststats / create_grouped",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / create_grouped trong src/faststats-m1-grouped.code.tex.",
              "definition": "\\keys_define:nn { faststats / create_grouped }\n  {\n    id           .tl_set:N   = \\l__faststats_id_tl,\n    new-id       .tl_set:N   = \\l__faststats_new_id_tl,\n    new_id       .meta:n     = { new-id = {#1} },\n    src-id       .tl_set:N   = \\l__faststats_src_id_tl,\n    src_id       .meta:n     = { src-id = {#1} },\n    data         .tl_set:N   = \\l__faststats_data_tl,\n    intervals    .tl_set:N   = \\l__faststats_intervals_tl,\n    midpoints    .tl_set:N   = \\l__faststats_midpoints_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / create_grouped } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / create_grouped } { }",
              "previewLatex": "\\texttt{faststats / create\\_grouped}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-grouped.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-init-empty-47",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / init_empty",
              "title": "Không gian khóa l3keys: faststats / init_empty",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / init_empty trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / init_empty }\n  {\n    id   .tl_set:N = \\l__faststats_id_tl,\n    type .tl_set:N = \\l__faststats_type_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_init_empty:nn #1#2\n  {\n    \\tl_if_empty:nTF {#1}\n      { \\msg_error:nnn { faststats } { empty-input } { InitEmpty } }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / init_empty } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / init_empty } { }",
              "previewLatex": "\\texttt{faststats / init\\_empty}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-remove-meta-55",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / remove_meta",
              "title": "Không gian khóa l3keys: faststats / remove_meta",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / remove_meta trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / remove_meta }\n  {\n    id   .tl_set:N    = \\l__faststats_id_tl,\n    keys .clist_set:N = \\l__faststats_keys_clist\n  }\n\n\\cs_new_protected:Npn \\faststats_remove_meta:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / remove_meta } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / remove_meta } { }",
              "previewLatex": "\\texttt{faststats / remove\\_meta}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-copy-meta-57",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / copy_meta",
              "title": "Không gian khóa l3keys: faststats / copy_meta",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / copy_meta trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / copy_meta }\n  {\n    target-id .tl_set:N    = \\l__faststats_target_id_tl,\n    target_id .meta:n      = { target-id = {#1} },\n    src-id    .tl_set:N    = \\l__faststats_src_id_tl,\n    src_id    .meta:n      = { src-id = {#1} },\n    keys      .clist_set:N = \\l__faststats_keys_clist\n  }\n\n\\cs_new_protected:Npn \\faststats_copy_meta:nnn #1#2#3",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / copy_meta } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / copy_meta } { }",
              "previewLatex": "\\texttt{faststats / copy\\_meta}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-clone-59",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / clone",
              "title": "Không gian khóa l3keys: faststats / clone",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / clone trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / clone }\n  {\n    new-id .tl_set:N = \\l__faststats_new_id_tl,\n    new_id .meta:n   = { new-id = {#1} },\n    src-id .tl_set:N = \\l__faststats_src_id_tl,\n    src_id .meta:n   = { src-id = {#1} }\n  }\n\n\\cs_new_protected:Npn \\faststats_clone:nn #1#2\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / clone } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / clone } { }",
              "previewLatex": "\\texttt{faststats / clone}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-rename-61",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / rename",
              "title": "Không gian khóa l3keys: faststats / rename",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / rename trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / rename }\n  {\n    old-id .tl_set:N   = \\l__faststats_old_id_tl,\n    old_id .meta:n     = { old-id = {#1} },\n    new-id .tl_set:N   = \\l__faststats_new_id_tl,\n    new_id .meta:n     = { new-id = {#1} },\n    force  .bool_set:N = \\l__faststats_force_bool,\n    force  .default:n  = true\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / rename } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / rename } { }",
              "previewLatex": "\\texttt{faststats / rename}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-delete-63",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / delete",
              "title": "Không gian khóa l3keys: faststats / delete",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / delete trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / delete }\n  {\n    id .tl_set:N = \\l__faststats_id_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_delete:n #1\n  {\n    \\prop_if_in:NnTF \\g__faststats_registry_prop {#1}\n      { \\__faststats_free_dataset:n {#1} }\n      { \\msg_warning:nnn { faststats } { dataset-not-found } {#1} }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / delete } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / delete } { }",
              "previewLatex": "\\texttt{faststats / delete}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-delete-many-65",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / delete_many",
              "title": "Không gian khóa l3keys: faststats / delete_many",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / delete_many trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / delete_many }\n  {\n    ids .clist_set:N = \\l__faststats_ids_clist\n  }\n\n\\cs_new_protected:Npn \\faststats_delete_many:n #1\n  {\n    \\clist_map_inline:nn {#1}\n      { \\faststats_delete:n {##1} }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / delete_many } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / delete_many } { }",
              "previewLatex": "\\texttt{faststats / delete\\_many}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-purge-prefix-67",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / purge_prefix",
              "title": "Không gian khóa l3keys: faststats / purge_prefix",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / purge_prefix trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / purge_prefix }\n  {\n    prefix .tl_set:N = \\l__faststats_prefix_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_purge_prefix:n #1\n  {\n    \\tl_if_empty:nTF {#1}\n      { \\msg_error:nnn { faststats } { empty-input } { PurgePrefix } }\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / purge_prefix } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / purge_prefix } { }",
              "previewLatex": "\\texttt{faststats / purge\\_prefix}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-reset-all-69",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / reset_all",
              "title": "Không gian khóa l3keys: faststats / reset_all",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / reset_all trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / reset_all }\n  {\n    mode .tl_set:N = \\l__faststats_mode_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_reset_all:n #1\n  {\n    \\tl_if_empty:nTF {#1}\n      { \\tl_set:Nn \\l__faststats_tmpa_tl { keep_defaults } }\n      { \\tl_set:Nn \\l__faststats_tmpa_tl {#1} }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / reset_all } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / reset_all } { }",
              "previewLatex": "\\texttt{faststats / reset\\_all}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-validate-77",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / validate",
              "title": "Không gian khóa l3keys: faststats / validate",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / validate trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / validate }\n  {\n    id   .tl_set:N = \\l__faststats_id_tl,\n    mode .tl_set:N = \\l__faststats_mode_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_validate:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / validate } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / validate } { }",
              "previewLatex": "\\texttt{faststats / validate}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-rebuild-80",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / rebuild",
              "title": "Không gian khóa l3keys: faststats / rebuild",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / rebuild trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / rebuild }\n  {\n    id .tl_set:N = \\l__faststats_id_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_rebuild_cache:n #1\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\prop_gclear:c { g__faststats_#1_metrics_prop }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / rebuild } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / rebuild } { }",
              "previewLatex": "\\texttt{faststats / rebuild}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-debug-dump-82",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / debug_dump",
              "title": "Không gian khóa l3keys: faststats / debug_dump",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / debug_dump trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / debug_dump }\n  {\n    id   .tl_set:N = \\l__faststats_id_tl,\n    mode .tl_set:N = \\l__faststats_mode_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_debug_dump:nn #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / debug_dump } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / debug_dump } { }",
              "previewLatex": "\\texttt{faststats / debug\\_dump}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-serialize-84",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / serialize",
              "title": "Không gian khóa l3keys: faststats / serialize",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / serialize trong src/faststats-m1-lifecycle.code.tex.",
              "definition": "\\keys_define:nn { faststats / serialize }\n  {\n    id .tl_set:N = \\l__faststats_id_tl\n  }\n\n\\cs_new_protected:Npn \\faststats_serialize:nN #1#2\n  {\n    \\__faststats_assert_exists:nTF {#1}\n      {\n        \\tl_set:Nx #2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / serialize } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / serialize } { }",
              "previewLatex": "\\texttt{faststats / serialize}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-lifecycle.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-create-probmult-86",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / create_probmult",
              "title": "Không gian khóa l3keys: faststats / create_probmult",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / create_probmult trong src/faststats-m1-probmult.code.tex.",
              "definition": "\\keys_define:nn { faststats / create_probmult }\n  {\n    id            .tl_set:N = \\l__faststats_id_tl,\n    data          .tl_set:N = \\l__faststats_data_tl,\n    values        .tl_set:N = \\l__faststats_values_tl,\n    probs         .tl_set:N = \\l__faststats_probs_tl,\n    labels        .tl_set:N = \\l__faststats_labels_tl,\n    series        .tl_set:N = \\l__faststats_series_tl,\n    x             .tl_set:N = \\l__faststats_x_tl,\n    y             .tl_set:N = \\l__faststats_y_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / create_probmult } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / create_probmult } { }",
              "previewLatex": "\\texttt{faststats / create\\_probmult}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-probmult.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-transform-100",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / transform",
              "title": "Không gian khóa l3keys: faststats / transform",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / transform trong src/faststats-m1-transform.code.tex.",
              "definition": "\\keys_define:nn { faststats / transform }\n  {\n    id        .tl_set:N   = \\l__faststats_id_tl,\n    new-id    .tl_set:N   = \\l__faststats_new_id_tl,\n    new_id    .meta:n     = { new-id = {#1} },\n    src-id    .tl_set:N   = \\l__faststats_src_id_tl,\n    src_id    .meta:n     = { src-id = {#1} },\n    id1       .tl_set:N   = \\l__faststats_id_one_tl,\n    id2       .tl_set:N   = \\l__faststats_id_two_tl,\n    x-id      .tl_set:N   = \\l__faststats_x_id_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / transform } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / transform } { }",
              "previewLatex": "\\texttt{faststats / transform}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m1-transform.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-get-183",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / get",
              "title": "Không gian khóa l3keys: faststats / get",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / get trong src/faststats-m2-getters.code.tex.",
              "definition": "\\keys_define:nn { faststats / get }\n  {\n    into  .tl_set:N = \\l__faststats_get_into_tl,\n    round .tl_set:N = \\l__faststats_get_round_tl,\n    unknown .code:n = { }\n  }\n\\cs_new_protected:Npn \\__faststats_get_into_exec:nnn #1#2#3\n  {\n    \\tl_clear:N \\l__faststats_get_into_tl\n    \\tl_clear:N \\l__faststats_get_round_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / get } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / get } { }",
              "previewLatex": "\\texttt{faststats / get}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m2-getters.code.tex"
            },
            {
              "id": "stat-compute-key-faststats-map-186",
              "groupId": "stat-compute-internal-keys",
              "name": "faststats / map",
              "title": "Không gian khóa l3keys: faststats / map",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module faststats / map trong src/faststats-m2-irexport.code.tex.",
              "definition": "\\keys_define:nn { faststats / map }\n  {\n    id    .tl_set:N = \\l__faststats_id_tl,\n    round .tl_set:N = \\l__faststats_map_round_tl\n  }\n\n\\cs_new_protected:Npn \\__faststats_parse_map_kv:n #1\n  {\n    \\tl_clear:N \\l__faststats_id_tl\n    \\tl_clear:N \\l__faststats_map_round_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { faststats / map } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { faststats / map } { }",
              "previewLatex": "\\texttt{faststats / map}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/faststats-m2-irexport.code.tex"
            },
            {
              "id": "stat-compute-key-fastplots-axis-210",
              "groupId": "stat-compute-internal-keys",
              "name": "fastplots / axis",
              "title": "Không gian khóa l3keys: fastplots / axis",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastplots / axis trong drivers/fastplots-autoscale.code.tex.",
              "definition": "\\keys_define:nn { fastplots / axis }\n  {\n    width      .code:n = { \\__fastplots_dim_to_cm:nN {#1} \\l__fastplots_width_cm_fp },\n    height     .code:n = { \\__fastplots_dim_to_cm:nN {#1} \\l__fastplots_height_cm_fp },\n    xmin       .code:n = { \\bool_set_true:N \\l__fastplots_has_xmin_bool \\fp_set:Nn \\l__fastplots_user_xmin_fp {#1} },\n    xmax       .code:n = { \\bool_set_true:N \\l__fastplots_has_xmax_bool \\fp_set:Nn \\l__fastplots_user_xmax_fp {#1} },\n    ymin       .code:n = { \\bool_set_true:N \\l__fastplots_has_ymin_bool \\fp_set:Nn \\l__fastplots_user_ymin_fp {#1} },\n    ymax       .code:n = { \\bool_set_true:N \\l__fastplots_has_ymax_bool \\fp_set:Nn \\l__fastplots_user_ymax_fp {#1} },\n    xticks     .int_set:N = \\l__fastplots_xticks_target_int,\n    yticks     .int_set:N = \\l__fastplots_yticks_target_int,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastplots / axis } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastplots / axis } { }",
              "previewLatex": "\\texttt{fastplots / axis}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastplots-autoscale.code.tex"
            },
            {
              "id": "stat-compute-key-fastplots-chart-211",
              "groupId": "stat-compute-internal-keys",
              "name": "fastplots / chart",
              "title": "Không gian khóa l3keys: fastplots / chart",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastplots / chart trong drivers/fastplots-charts.code.tex.",
              "definition": "\\keys_define:nn { fastplots / chart }\n  {\n    theme          .tl_set:N   = \\l__fastplots_chart_theme_tl,\n    y              .tl_set:N   = \\l__fastplots_y_mode_tl,\n    show~values    .bool_set:N = \\l__fastplots_show_values_bool,\n    show-values    .bool_set:N = \\l__fastplots_show_values_bool,\n    polygon        .bool_set:N = \\l__fastplots_polygon_bool,\n    show~quartiles .bool_set:N = \\l__fastplots_show_quartiles_bool,\n    show-quartiles .bool_set:N = \\l__fastplots_show_quartiles_bool,\n    show~points    .bool_set:N = \\l__fastplots_show_points_bool,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastplots / chart } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastplots / chart } { }",
              "previewLatex": "\\texttt{fastplots / chart}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-key-fastplots-map-218",
              "groupId": "stat-compute-internal-keys",
              "name": "fastplots / map",
              "title": "Không gian khóa l3keys: fastplots / map",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastplots / map trong drivers/fastplots-charts.code.tex.",
              "definition": "\\keys_define:nn { fastplots / map }\n  {\n    id    .tl_set:N = \\l__fastplots_map_id_tl,\n    y     .tl_set:N = \\l__fastplots_map_y_tl,\n    round .tl_set:N = \\l__fastplots_map_round_tl,\n    start .tl_set:N = \\l__fastplots_map_start_tl,\n    xmin  .tl_set:N = \\l__fastplots_map_xmin_tl,\n    xmax  .tl_set:N = \\l__fastplots_map_xmax_tl\n  }\n\\cs_new_protected:Npn \\__fastplots_parse_map_kv:n #1",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastplots / map } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastplots / map } { }",
              "previewLatex": "\\texttt{fastplots / map}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastplots-charts.code.tex"
            },
            {
              "id": "stat-compute-key-fastplots-theme-def-224",
              "groupId": "stat-compute-internal-keys",
              "name": "fastplots / theme_def",
              "title": "Không gian khóa l3keys: fastplots / theme_def",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastplots / theme_def trong drivers/fastplots-themes.code.tex.",
              "definition": "\\keys_define:nn { fastplots / theme_def }\n  {\n    canvas     .tl_set:N = \\l__fastplots_th_canvas_tl,\n    canvas~bg  .tl_set:N = \\l__fastplots_th_canvas_bg_tl,\n    canvas-bg  .tl_set:N = \\l__fastplots_th_canvas_bg_tl,\n    palette    .tl_set:N = \\l__fastplots_th_palette_tl,\n    bar~style  .tl_set:N = \\l__fastplots_th_bar_tl,\n    bar-style  .tl_set:N = \\l__fastplots_th_bar_tl,\n    line~style .tl_set:N = \\l__fastplots_th_line_tl,\n    line-style .tl_set:N = \\l__fastplots_th_line_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastplots / theme_def } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastplots / theme_def } { }",
              "previewLatex": "\\texttt{fastplots / theme\\_def}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastplots-themes.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
