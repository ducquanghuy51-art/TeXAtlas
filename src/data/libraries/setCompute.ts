import type { LatexLibrary } from '../../types/latex';

export const setComputeLibrary: LatexLibrary = {
  "id": "set-compute",
  "name": "SetCompute · Tập hợp & Logic",
  "packageTag": "fastset.sty",
  "description": "Phép toán tập số thực, giải bất phương trình, tập hữu hạn, bảng chân trị mệnh đề, bìa Karnaugh và biểu đồ Venn.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 60 lệnh công khai của SetCompute (fastset.sty).",
      "groups": [
        {
          "id": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-setversion-13",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetVersion",
              "title": "SetVersion (src/fastset-kernel.sty)",
              "summary": "Trả về chuỗi phiên bản gói hiện tại (3.0.0).",
              "definition": "\\NewExpandableDocumentCommand \\SetVersion { } { 3.0.0 }\n\\NewExpandableDocumentCommand \\SetVersionDate { } { 2026/11/22 }\n\n\\cs_new:Npn \\__fastset_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fastset_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_ver_code:w",
                  "targetId": "set-compute-int-fastset-ver-code-w-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_require_version:n",
                  "targetId": "set-compute-int-fastset-require-version-n-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{fastset}: \\textbf{\\SetVersion}",
              "previewLatex": "\\texttt{\\textbackslash SetVersion}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-cmd-setversiondate-14",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetVersionDate",
              "title": "SetVersionDate (src/fastset-kernel.sty)",
              "summary": "Trả về ngày phát hành phiên bản gói (2026/11/22).",
              "definition": "\\NewExpandableDocumentCommand \\SetVersionDate { } { 2026/11/22 }\n\n\\cs_new:Npn \\__fastset_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fastset_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetVersionDate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_ver_code:w",
                  "targetId": "set-compute-int-fastset-ver-code-w-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_require_version:n",
                  "targetId": "set-compute-int-fastset-require-version-n-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{fastset}: \\textbf{\\SetVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash SetVersionDate}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-cmd-setrequireversion-15",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetRequireVersion",
              "title": "SetRequireVersion (src/fastset-kernel.sty)",
              "summary": "Kiểm tra phiên bản tối thiểu, phát lỗi version-too-old nếu cũ hơn.",
              "definition": "\\NewDocumentCommand \\SetRequireVersion { m }\n  { \\__fastset_require_version:n { #1 } }\n\n\\NewDocumentCommand \\SetSetup { m }\n  { \\keys_set:nn { fastset / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__fastset_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fastset_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fastset_locale_tl { #2 }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_require_version:n",
                  "targetId": "set-compute-int-fastset-require-version-n-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_setup_restore:nnn",
                  "targetId": "set-compute-int-fastset-setup-restore-nnn-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\SetVersion}).",
              "previewLatex": "\\texttt{\\textbackslash SetRequireVersion}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-cmd-setsetup-16",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetSetup",
              "title": "SetSetup (src/fastset-kernel.sty)",
              "summary": "Thiết lập cấu hình toàn cục (on-error, locale, backend).",
              "definition": "\\NewDocumentCommand \\SetSetup { m }\n  { \\keys_set:nn { fastset / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__fastset_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fastset_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fastset_locale_tl { #2 }\n    \\tl_gset:Nn \\g__fastset_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__fastset_setup_restore_pack:n #1",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetSetup."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_setup_restore:nnn",
                  "targetId": "set-compute-int-fastset-setup-restore-nnn-74",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_setup_restore_pack:n",
                  "targetId": "set-compute-int-fastset-setup-restore-pack-n-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetSetup{on-error=warning, locale=vi, backend=exact}\n\\SetFinite{F1}[elements={1, 2, 3}]\nSố phần tử: \\(|F_1| = \\SetVal{F1.card}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetSetup}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-cmd-setsetuppush-17",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetSetupPush",
              "title": "SetSetupPush (src/fastset-kernel.sty)",
              "summary": "Lưu trạng thái cấu hình \\SetSetup hiện tại lên ngăn xếp.",
              "definition": "\\NewDocumentCommand \\SetSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__fastset_setup_stack_seq\n      {\n        { \\exp_not:V \\g__fastset_on_error_tl }\n        { \\exp_not:V \\g__fastset_locale_tl }\n        { \\exp_not:V \\g__fastset_backend_tl }\n      }\n  }\n\\NewDocumentCommand \\SetSetupPop { }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SetSetupPush",
                "parameters": []
              },
              "exampleCode": "\\SetSetupPush\n\\SetSetup{on-error=silent, locale=en}\n\\SetSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{SetSetup}.",
              "previewLatex": "\\texttt{\\textbackslash SetSetupPush}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-cmd-setsetuppop-18",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetSetupPop",
              "title": "SetSetupPop (src/fastset-kernel.sty)",
              "summary": "Khôi phục trạng thái cấu hình \\SetSetup từ đỉnh ngăn xếp.",
              "definition": "\\NewDocumentCommand \\SetSetupPop { }\n  {\n    \\seq_gpop_right:NNT \\g__fastset_setup_stack_seq \\l_tmpa_tl\n      { \\__fastset_setup_restore_pack:V \\l_tmpa_tl }\n  }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetSetupPop."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SetSetupPop",
                "parameters": []
              },
              "exampleCode": "\\SetSetupPush\n\\SetSetup{locale=en}\n\\SetSetupPop\nNgăn xếp cấu hình \\texttt{SetSetup} đã được khôi phục.",
              "previewLatex": "\\texttt{\\textbackslash SetSetupPop}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-cmd-setclearworkspace-32",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetClearWorkspace",
              "title": "SetClearWorkspace (src/fastset-store.sty)",
              "summary": "Xóa toàn bộ đối tượng đã đăng ký trong phiên làm việc hiện tại.",
              "definition": "\\NewDocumentCommand \\SetClearWorkspace { }\n  {\n    \\seq_map_inline:Nn \\g__fastset_scope_ids_seq\n      { \\__fastset_store_drop_id:n { ##1 } }\n    \\prop_gclear:N \\g__fastset_registry_prop\n    \\seq_gclear:N \\g__fastset_scope_ids_seq\n    \\seq_gclear:N \\g__fastset_scope_marks_seq\n  }\n\n\\NewDocumentCommand \\SetScopeBegin { }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetClearWorkspace."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_store_drop_id:n",
                  "targetId": "set-compute-int-fastset-store-drop-id-n-96",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\n\\SetClearWorkspace\nĐã xóa toàn bộ workspace tập hợp (truy vấn sau xóa: \\texttt{\\SetVal{F1.card}}).",
              "previewLatex": "\\texttt{\\textbackslash SetClearWorkspace}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-store.sty"
            },
            {
              "id": "set-compute-cmd-setscopebegin-33",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetScopeBegin",
              "title": "SetScopeBegin (src/fastset-store.sty)",
              "summary": "Mở phạm vi đối tượng cục bộ (đánh dấu số lượng đối tượng hiện có).",
              "definition": "\\NewDocumentCommand \\SetScopeBegin { }\n  {\n    \\seq_gput_right:Nx \\g__fastset_scope_marks_seq\n      { \\int_eval:n { \\seq_count:N \\g__fastset_scope_ids_seq } }\n  }\n\n\\NewDocumentCommand \\SetScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__fastset_scope_marks_seq \\l_tmpa_tl\n      {",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetScopeBegin."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SetScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\SetScopeBegin\n\\SetFinite{Ftmp}[elements={7, 8}]\nTrong phạm vi: \\(|F_{\\text{tmp}}| = \\SetVal{Ftmp.card}\\)\n\\SetScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash SetScopeBegin}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-store.sty"
            },
            {
              "id": "set-compute-cmd-setscopeend-34",
              "groupId": "set-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\SetScopeEnd",
              "title": "SetScopeEnd (src/fastset-store.sty)",
              "summary": "Đóng phạm vi và dọn các đối tượng được tạo kể từ \\SetScopeBegin.",
              "definition": "\\NewDocumentCommand \\SetScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__fastset_scope_marks_seq \\l_tmpa_tl\n      {\n        \\int_while_do:nNnn\n          { \\seq_count:N \\g__fastset_scope_ids_seq } > { \\l_tmpa_tl }\n          {\n            \\seq_gpop_right:NNT \\g__fastset_scope_ids_seq \\l_tmpb_tl\n              { \\__fastset_store_drop_id:V \\l_tmpb_tl }\n          }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetScopeEnd."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SetScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\SetScopeBegin\n\\SetFinite{Ftmp}[elements={7, 8}]\n\\SetScopeEnd\nĐã giải phóng các đối tượng tạm trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash SetScopeEnd}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-store.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-2-tap-so-thuc-bat-phuong-trinh-tham-so-m",
          "name": "2. Tập Số thực, Bất phương trình & Tham số m",
          "description": "Nhóm lệnh 2. Tập Số thực, Bất phương trình & Tham số m thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-setfromineq-10",
              "groupId": "set-compute-grp-2-tap-so-thuc-bat-phuong-trinh-tham-so-m",
              "name": "\\SetFromIneq",
              "title": "SetFromIneq (src/fastset-ineq.sty)",
              "summary": "Giải BPT bậc $\\le 2$, trị tuyệt đối, phân thức, hệ and/or.",
              "definition": "\\NewDocumentCommand \\SetFromIneq { m O{} }\n  { \\fastset_ineq_solve:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetFromIneq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_ineq_solve:nn",
                  "targetId": "set-compute-int-fastset-ineq-solve-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetFromIneq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFromIneq{Iq}[expr={2*x - 3 <= 5}]\nTập nghiệm BPT: \\(S = \\SetPrint{Iq}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetFromIneq}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-ineq.sty"
            },
            {
              "id": "set-compute-cmd-setparaminterval-25",
              "groupId": "set-compute-grp-2-tap-so-thuc-bat-phuong-trinh-tham-so-m",
              "name": "\\SetParamInterval",
              "title": "SetParamInterval (src/fastset-param.sty)",
              "summary": "Khai báo khoảng có đầu mút phụ thuộc tuyến tính theo $m$.",
              "definition": "\\NewDocumentCommand \\SetParamInterval { m O{} }\n  { \\fastset_param_new:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. \\SetParamCondition (7 forms)\n% ============================================================================\n\\keys_define:nn { fastset / paramcond }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl,\n    cond     .tl_set:N = \\l__fastset_pm_cond_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetParamInterval."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_param_new:nn",
                  "targetId": "set-compute-int-fastset-param-new-nn-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetParamInterval{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetParamInterval{Am}[param=m, expr={[m-1; m+3]}, require-nonempty=true]\nĐiều kiện khác rỗng: \\(\\SetPrint{Am}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetParamInterval}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-param.sty"
            },
            {
              "id": "set-compute-cmd-setparamcondition-26",
              "groupId": "set-compute-grp-2-tap-so-thuc-bat-phuong-trinh-tham-so-m",
              "name": "\\SetParamCondition",
              "title": "SetParamCondition (src/fastset-param.sty)",
              "summary": "Giải điều kiện tham số $m$ (\\cap = empty, \\subset, length=L, int-count=k, ...).",
              "definition": "\\NewDocumentCommand \\SetParamCondition { m O{} }\n  { \\fastset_param_solve:nn { #1 } { #2 } }\n\n% ============================================================================\n% int-count(A \\cap B) = k over bounded domain-m\n% ============================================================================\n\\int_new:N \\l__fastset_pm_k_int\n\\int_new:N \\l__fastset_pm_cmp_int\n\\int_new:N \\l__fastset_pm_zmin_int\n\\int_new:N \\l__fastset_pm_zmax_int",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetParamCondition."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_param_solve:nn",
                  "targetId": "set-compute-int-fastset-param-solve-nn-86",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetParamCondition{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{B}[expr={[0; 5]}]\n\\SetParamInterval{Am}[param=m, expr={[m-1; m+3]}, require-nonempty=true]\n\\SetParamCondition{P1}[cond={Am \\cap B != empty}, domain-m={[-5; 10]}]\nMiền giá trị tham số \\(m\\): \\(\\SetPrint{P1}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetParamCondition}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-param.sty"
            },
            {
              "id": "set-compute-cmd-setreal-29",
              "groupId": "set-compute-grp-2-tap-so-thuc-bat-phuong-trinh-tham-so-m",
              "name": "\\SetReal",
              "title": "SetReal (src/fastset-real.sty)",
              "summary": "Khai báo tập số thực từ hợp/hiệu/giao các khoảng.",
              "definition": "\\NewDocumentCommand \\SetReal { m O{} }\n  { \\fastset_real_new:nn { #1 } { #2 } }\n\n% --- \\SetEval ---\n\\tl_new:N \\l__fastset_eval_univ_tl\n\\keys_define:nn { fastset / eval }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl,\n    expr     .tl_set:N = \\l__fastset_real_expr_tl,\n    universe .tl_set:N = \\l__fastset_eval_univ_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetReal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_real_new:nn",
                  "targetId": "set-compute-int-fastset-real-new-nn-91",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetReal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\nBiểu diễn: \\(\\SetPrint{A}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetReal}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-real.sty"
            },
            {
              "id": "set-compute-cmd-seteval-30",
              "groupId": "set-compute-grp-2-tap-so-thuc-bat-phuong-trinh-tham-so-m",
              "name": "\\SetEval",
              "title": "SetEval (src/fastset-real.sty)",
              "summary": "Tính biểu thức tập hợp tổng quát (thực hoặc giao $\\mathbb{Z}/\\mathbb{N}$).",
              "definition": "\\NewDocumentCommand \\SetEval { m O{} }\n  { \\fastset_eval_run:nn { #1 } { #2 } }\n\n% --- \\SetRelation ---\n\\tl_new:N \\l__fastset_rel_type_tl\n\\tl_new:N \\l__fastset_rel_first_tl\n\\tl_new:N \\l__fastset_rel_second_tl\n\\keys_define:nn { fastset / relation }\n  {\n    id     .tl_set:N = \\l__fastset_key_id_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetEval."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_eval_run:nn",
                  "targetId": "set-compute-int-fastset-eval-run-nn-93",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetEval{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\n\\SetReal{B}[expr={[0; 5]}]\n\\SetEval{C}[expr={A \\cap B}]\nGiao hai tập: \\(A \\cap B = \\SetPrint{C}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetEval}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-real.sty"
            },
            {
              "id": "set-compute-cmd-setrelation-31",
              "groupId": "set-compute-grp-2-tap-so-thuc-bat-phuong-trinh-tham-so-m",
              "name": "\\SetRelation",
              "title": "SetRelation (src/fastset-real.sty)",
              "summary": "Kiểm tra quan hệ subset, equal, disjoint giữa 2 tập thực.",
              "definition": "\\NewDocumentCommand \\SetRelation { m O{} }\n  { \\fastset_relation_check:nn { #1 } { #2 } }\n\n% Pick a clean witness value from a non-empty normalized real interval seq #1 -> tl #2\n\\tl_new:N \\l__fastset_rl_wit_iv_tl\n\\tl_new:N \\l__fastset_rl_wit_l_tl\n\\tl_new:N \\l__fastset_rl_wit_r_tl\n\\tl_new:N \\l__fastset_rl_wit_ql_tl\n\\tl_new:N \\l__fastset_rl_wit_qr_tl\n\\int_new:N \\l__fastset_rl_wit_cmp_int",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetRelation."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_relation_check:nn",
                  "targetId": "set-compute-int-fastset-relation-check-nn-95",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetRelation{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\n\\SetReal{B}[expr={[0; 5]}]\n\\SetEval{C}[expr={A \\cap B}]\n\\SetRelation{Rel}[first=C, second=A, type=subset]\nKiểm tra \\(C \\subset A\\): \\textbf{\\SetVal{Rel.result}}.",
              "previewLatex": "\\texttt{\\textbackslash SetRelation}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-real.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-3-tap-huu-han-phep-dem-bieu-do-ven",
          "name": "3. Tập Hữu hạn, Phép đếm & Biểu đồ Ven",
          "description": "Nhóm lệnh 3. Tập Hữu hạn, Phép đếm & Biểu đồ Ven thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-setfinite-6",
              "groupId": "set-compute-grp-3-tap-huu-han-phep-dem-bieu-do-ven",
              "name": "\\SetFinite",
              "title": "SetFinite (src/fastset-finite.sty)",
              "summary": "Tạo tập hữu hạn bằng liệt kê phần tử hoặc Set-Builder.",
              "definition": "\\NewDocumentCommand \\SetFinite { m O{} }\n  { \\fastset_finite_new:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. Binomial Coefficient C(n, k) on BigInt & Subset Enumerator\n% ============================================================================\n\\tl_new:N \\l__fastset_fn_binom_tl\n\\int_new:N \\l__fastset_fn_r_int\n\n\\cs_new_protected:Npn \\fastset_bigint_binom:nnN #1#2#3",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetFinite."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_finite_new:nn",
                  "targetId": "set-compute-int-fastset-finite-new-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_bigint_binom:nnN",
                  "targetId": "set-compute-int-fastset-bigint-binom-nnn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetFinite{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\nSố phần tử: \\(|F_1| = \\SetVal{F1.card}\\), liệt kê: \\(\\SetPrintElements{F1}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetFinite}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-cmd-setpowerset-7",
              "groupId": "set-compute-grp-3-tap-huu-han-phep-dem-bieu-do-ven",
              "name": "\\SetPowerSet",
              "title": "SetPowerSet (src/fastset-finite.sty)",
              "summary": "Tính $\\mathcal{P}(A)$ bằng BigInt ($2^n$) và liệt kê có lọc.",
              "definition": "\\NewDocumentCommand \\SetPowerSet { m O{} }\n  { \\fastset_finite_powerset:nn { #1 } { #2 } }\n\n% --- \\SetBetween: A \\subset X \\subset B ---\n\\tl_new:N \\l__fastset_bt_low_tl\n\\tl_new:N \\l__fastset_bt_upp_tl\n\\tl_new:N \\l__fastset_bt_size_tl\n\\tl_new:N \\l__fastset_bt_slow_tl\n\\tl_new:N \\l__fastset_bt_supp_tl",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetPowerSet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_finite_powerset:nn",
                  "targetId": "set-compute-int-fastset-finite-powerset-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetPowerSet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F2}[elements={1, 2}]\n\\SetPowerSet{PF}[of=F2]\nSố tập con của \\(F_2\\): \\(|\\mathcal{P}(F_2)| = \\SetVal{PF.count}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetPowerSet}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-cmd-setbetween-8",
              "groupId": "set-compute-grp-3-tap-huu-han-phep-dem-bieu-do-ven",
              "name": "\\SetBetween",
              "title": "SetBetween (src/fastset-finite.sty)",
              "summary": "Đếm và liệt kê các tập $X$ thỏa $A \\subseteq X \\subseteq B$.",
              "definition": "\\NewDocumentCommand \\SetBetween { m O{} }\n  { \\fastset_finite_between:nn { #1 } { #2 } }\n\n% ============================================================================\n% 5. \\SetCartesian: A x B & Binary Relation Properties\n% ============================================================================\n\\tl_new:N \\l__fastset_ct_first_tl\n\\tl_new:N \\l__fastset_ct_second_tl\n\\tl_new:N \\l__fastset_ct_rel_tl\n\\bool_new:N \\l__fastset_ct_ref_bool",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetBetween."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_finite_between:nn",
                  "targetId": "set-compute-int-fastset-finite-between-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetBetween{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\n\\SetFinite{F2}[elements={1, 2, 3, 4}]\n\\SetBetween{Bw}[lower=F1, upper=F2]\n\\SetPrintBetween{Bw}",
              "previewLatex": "\\texttt{\\textbackslash SetBetween}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-cmd-setcartesian-9",
              "groupId": "set-compute-grp-3-tap-huu-han-phep-dem-bieu-do-ven",
              "name": "\\SetCartesian",
              "title": "SetCartesian (src/fastset-finite.sty)",
              "summary": "Tính tích Đề-các $A \\times B$ và 6 cờ tính chất quan hệ nhị phân.",
              "definition": "\\NewDocumentCommand \\SetCartesian { m O{} }\n  { \\fastset_finite_cartesian:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetCartesian."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_finite_cartesian:nn",
                  "targetId": "set-compute-int-fastset-finite-cartesian-nn-19",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetCartesian{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2}]\n\\SetFinite{F2}[elements={3, 4}]\n\\SetCartesian{Cart}[first=F1, second=F2]\nSố cặp tích Đề-các: \\(|F_1 \\times F_2| = \\SetVal{Cart.count}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetCartesian}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-cmd-setvenn-35",
              "groupId": "set-compute-grp-3-tap-huu-han-phep-dem-bieu-do-ven",
              "name": "\\SetVenn",
              "title": "SetVenn (src/fastset-venn.sty)",
              "summary": "Tính các miền nguyên tử Ven từ 2–3 tập hữu hạn cụ thể.",
              "definition": "\\NewDocumentCommand \\SetVenn { m O{} }\n  { \\__fastset_venn_build:nn { #1 } { #2 } }\n\n\\cs_new_protected:Npn \\__fastset_venn_build:nn #1#2\n  {\n    \\group_begin:\n    \\tl_clear:N \\l__fastset_venn_sets_tl\n    \\tl_clear:N \\l__fastset_venn_univ_tl\n    \\fastset_dispatch_target_keys:nnnN { venn } { #1 } { #2 } \\l__fastset_venn_target_tl\n    \\seq_set_from_clist:NV \\l__fastset_venn_sets_seq \\l__fastset_venn_sets_tl",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetVenn."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_venn_build:nn",
                  "targetId": "set-compute-int-fastset-venn-build-nn-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_dispatch_target_keys:nnnN",
                  "targetId": "set-compute-int-fastset-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetVenn{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\n\\SetFinite{F2}[elements={1, 2, 3, 4}]\n\\SetVenn{V1}[sets={F1, F2}]\nHợp hai tập: \\(|F_1 \\cup F_2| = \\SetVal{V1.union}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetVenn}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-venn.sty"
            },
            {
              "id": "set-compute-cmd-setvenncount-36",
              "groupId": "set-compute-grp-3-tap-huu-han-phep-dem-bieu-do-ven",
              "name": "\\SetVennCount",
              "title": "SetVennCount (src/fastset-venn.sty)",
              "summary": "Giải bài toán đếm Ven 2–3 tập hoặc cận cực trị Fréchet.",
              "definition": "\\NewDocumentCommand \\SetVennCount { m O{} }\n  { \\__fastset_venn_count_build:nn { #1 } { #2 } }\n\n\\cs_new_protected:Npn \\__fastset_venn_count_build:nn #1#2\n  {\n    \\group_begin:\n    \\tl_set:Nn \\l__fastset_venn_mode_tl { exact }\n    \\tl_clear:N \\l__fastset_venn_univ_tl\n    \\tl_clear:N \\l__fastset_venn_sets_tl\n    \\tl_clear:N \\l__fastset_venn_labels_tl",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetVennCount."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_venn_count_build:nn",
                  "targetId": "set-compute-int-fastset-venn-count-build-nn-100",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetVennCount{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetVennCount{VC}[mode=exact, universe=30, sets={A,B}, counts={A:15, B:12, A&B:5}]\nSố phần tử thuộc \\(A \\cup B\\): \\(\\SetVal{VC.union}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetVennCount}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-venn.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
          "name": "4. Logic Mệnh đề, Điều kiện, Lượng từ & Karnaugh",
          "description": "Nhóm lệnh 4. Logic Mệnh đề, Điều kiện, Lượng từ & Karnaugh thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-logiccondition-4",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\LogicCondition",
              "title": "LogicCondition (src/fastset-condition.sty)",
              "summary": "Xác định ĐK cần, ĐK đủ, ĐK cần và đủ kèm phản ví dụ.",
              "definition": "\\NewDocumentCommand \\LogicCondition { m O{} }\n  { \\fastset_logic_cond_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicCondition \\LogicCondition",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicCondition."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_cond_run:nn",
                  "targetId": "set-compute-int-fastset-logic-cond-run-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicCondition{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicCondition{Cd1}[p={x > 2}, q={x^2 > 4}, domain=R]\n\\LogicExplain{Cd1}",
              "previewLatex": "\\texttt{\\textbackslash LogicCondition}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-condition.sty"
            },
            {
              "id": "set-compute-cmd-setlogiccondition-5",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\SetLogicCondition",
              "title": "SetLogicCondition (src/fastset-condition.sty)",
              "summary": "Lệnh công khai thuộc src/fastset-condition.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicCondition \\LogicCondition\n\n% Tham chiếu định nghĩa gốc (src/fastset-condition.sty):\n\\NewDocumentCommand \\LogicCondition { m O{} }\n  { \\fastset_logic_cond_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicCondition \\LogicCondition",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicCondition."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_cond_run:nn",
                  "targetId": "set-compute-int-fastset-logic-cond-run-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicCondition{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetLogicCondition{Cd1}[p={x > 2}, q={x^2 > 4}, domain=R]\n\\SetLogicExplain{Cd1}",
              "previewLatex": "\\texttt{\\textbackslash SetLogicCondition}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-condition.sty"
            },
            {
              "id": "set-compute-cmd-logickarnaugh-11",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\LogicKarnaugh",
              "title": "LogicKarnaugh (src/fastset-karnaugh.sty)",
              "summary": "Rút gọn hàm Boole 2–4 biến bằng Quine–McCluskey.",
              "definition": "\\NewDocumentCommand \\LogicKarnaugh { m O{} }\n  { \\fastset_logic_karnaugh_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicKarnaugh \\LogicKarnaugh",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicKarnaugh."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_karnaugh_run:nn",
                  "targetId": "set-compute-int-fastset-logic-karnaugh-run-nn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicKarnaugh{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicKarnaugh{K1}[vars={A, B, C, D}, minterms={0, 2, 8, 10}]\nDạng SOP tối tiểu: \\(\\SetVal{K1.sop}\\).",
              "previewLatex": "\\texttt{\\textbackslash LogicKarnaugh}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-karnaugh.sty"
            },
            {
              "id": "set-compute-cmd-setlogickarnaugh-12",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\SetLogicKarnaugh",
              "title": "SetLogicKarnaugh (src/fastset-karnaugh.sty)",
              "summary": "Lệnh công khai thuộc src/fastset-karnaugh.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicKarnaugh \\LogicKarnaugh\n\n% Tham chiếu định nghĩa gốc (src/fastset-karnaugh.sty):\n\\NewDocumentCommand \\LogicKarnaugh { m O{} }\n  { \\fastset_logic_karnaugh_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicKarnaugh \\LogicKarnaugh",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicKarnaugh."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_karnaugh_run:nn",
                  "targetId": "set-compute-int-fastset-logic-karnaugh-run-nn-25",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicKarnaugh{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetLogicKarnaugh{K1}[vars={A, B, C, D}, minterms={0, 2, 8, 10}]\nDạng SOP tối tiểu: \\(\\SetVal{K1.sop}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetLogicKarnaugh}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-karnaugh.sty"
            },
            {
              "id": "set-compute-cmd-logicexpr-19",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\LogicExpr",
              "title": "LogicExpr (src/fastset-logic.sty)",
              "summary": "Lập bảng chân trị $2^n$ hàng, phân loại và sinh DNF/CNF.",
              "definition": "\\NewDocumentCommand \\LogicExpr { m O{} }\n  { \\fastset_logic_expr_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. \\LogicEquiv (mode = equiv | infer)\n% ============================================================================\n\\keys_define:nn { fastset / logicequiv }\n  {\n    id         .tl_set:N = \\l__fastset_key_id_tl,\n    lhs        .tl_set:N = \\l__fastset_lg_lhs_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicExpr."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_expr_run:nn",
                  "targetId": "set-compute-int-fastset-logic-expr-run-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicExpr{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicExpr{L1}[expr={p => q}, normal-forms=true]\nHằng đúng (tautology): \\textbf{\\SetVal{L1.tautology}}, DNF: \\(\\SetPrint{L1}\\).",
              "previewLatex": "\\texttt{\\textbackslash LogicExpr}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-cmd-logicequiv-20",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\LogicEquiv",
              "title": "LogicEquiv (src/fastset-logic.sty)",
              "summary": "Kiểm tra tương đương logic hoặc tính hợp lệ của suy diễn.",
              "definition": "\\NewDocumentCommand \\LogicEquiv { m O{} }\n  { \\fastset_logic_equiv_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 4. \\LogicTransform (negate | converse | inverse | contrapositive | demorgan)\n% ============================================================================\n\\cs_new_protected:Npn \\__fastset_lg_push_not:nN #1#2\n  {\n    \\group_begin:\n    \\tl_set:Nx \\l__fastset_lg_tmpa_tl { \\tl_item:nn {#1} { 1 } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicEquiv."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_equiv_run:nn",
                  "targetId": "set-compute-int-fastset-logic-equiv-run-nn-79",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_lg_push_not:nN",
                  "targetId": "set-compute-int-fastset-lg-push-not-nn-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicEquiv{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicEquiv{E1}[lhs={\\neg(p \\land q)}, rhs={\\neg p \\lor \\neg q}]\nTương đương logic (De Morgan): \\textbf{\\SetVal{E1.equiv}}.",
              "previewLatex": "\\texttt{\\textbackslash LogicEquiv}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-cmd-logictransform-21",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\LogicTransform",
              "title": "LogicTransform (src/fastset-logic.sty)",
              "summary": "Biến đổi AST (negate, converse, inverse, contrapositive, demorgan).",
              "definition": "\\NewDocumentCommand \\LogicTransform { m O{} }\n  { \\fastset_logic_transform_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicExpr \\LogicExpr\n\\NewCommandCopy \\SetLogicEquiv \\LogicEquiv\n\\NewCommandCopy \\SetLogicTransform \\LogicTransform",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicTransform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_transform_run:nn",
                  "targetId": "set-compute-int-fastset-logic-transform-run-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicTransform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicTransform{Tr1}[expr={p => q}, op=converse]\nMệnh đề đảo của \\(p \\Rightarrow q\\): \\(\\SetPrint{Tr1}\\).",
              "previewLatex": "\\texttt{\\textbackslash LogicTransform}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-cmd-setlogicexpr-22",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\SetLogicExpr",
              "title": "SetLogicExpr (src/fastset-logic.sty)",
              "summary": "Lệnh công khai thuộc src/fastset-logic.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicExpr \\LogicExpr\n\n% Tham chiếu định nghĩa gốc (src/fastset-logic.sty):\n\\NewDocumentCommand \\LogicExpr { m O{} }\n  { \\fastset_logic_expr_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. \\LogicEquiv (mode = equiv | infer)\n% ============================================================================\n\\keys_define:nn { fastset / logicequiv }\n  {\n    id         .tl_set:N = \\l__fastset_key_id_tl,\n    lhs        .tl_set:N = \\l__fastset_lg_lhs_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicExpr."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_expr_run:nn",
                  "targetId": "set-compute-int-fastset-logic-expr-run-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicExpr{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetLogicExpr{L1}[expr={p => q}, normal-forms=true]\nHằng đúng: \\textbf{\\SetVal{L1.tautology}}.",
              "previewLatex": "\\texttt{\\textbackslash SetLogicExpr}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-cmd-setlogicequiv-23",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\SetLogicEquiv",
              "title": "SetLogicEquiv (src/fastset-logic.sty)",
              "summary": "Lệnh công khai thuộc src/fastset-logic.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicEquiv \\LogicEquiv\n\n% Tham chiếu định nghĩa gốc (src/fastset-logic.sty):\n\\NewDocumentCommand \\LogicEquiv { m O{} }\n  { \\fastset_logic_equiv_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 4. \\LogicTransform (negate | converse | inverse | contrapositive | demorgan)\n% ============================================================================\n\\cs_new_protected:Npn \\__fastset_lg_push_not:nN #1#2\n  {\n    \\group_begin:\n    \\tl_set:Nx \\l__fastset_lg_tmpa_tl { \\tl_item:nn {#1} { 1 } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicEquiv."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_equiv_run:nn",
                  "targetId": "set-compute-int-fastset-logic-equiv-run-nn-79",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_lg_push_not:nN",
                  "targetId": "set-compute-int-fastset-lg-push-not-nn-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicEquiv{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetLogicEquiv{E1}[lhs={\\neg(p \\land q)}, rhs={\\neg p \\lor \\neg q}]\nTương đương logic: \\textbf{\\SetVal{E1.equiv}}.",
              "previewLatex": "\\texttt{\\textbackslash SetLogicEquiv}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-cmd-setlogictransform-24",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\SetLogicTransform",
              "title": "SetLogicTransform (src/fastset-logic.sty)",
              "summary": "Lệnh công khai thuộc src/fastset-logic.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicTransform \\LogicTransform\n\n% Tham chiếu định nghĩa gốc (src/fastset-logic.sty):\n\\NewDocumentCommand \\LogicTransform { m O{} }\n  { \\fastset_logic_transform_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicExpr \\LogicExpr\n\\NewCommandCopy \\SetLogicEquiv \\LogicEquiv\n\\NewCommandCopy \\SetLogicTransform \\LogicTransform",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicTransform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_transform_run:nn",
                  "targetId": "set-compute-int-fastset-logic-transform-run-nn-82",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicTransform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetLogicTransform{Tr1}[expr={p => q}, op=converse]\nMệnh đề đảo: \\(\\SetPrint{Tr1}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetLogicTransform}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-cmd-logicquantifier-27",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\LogicQuantifier",
              "title": "LogicQuantifier (src/fastset-quantifier.sty)",
              "summary": "Phủ định và kiểm chứng mệnh đề $\\forall, \\exists$ (kể cả trên $\\mathbb{R}$).",
              "definition": "\\NewDocumentCommand \\LogicQuantifier { m O{} }\n  { \\fastset_logic_quant_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicQuantifier \\LogicQuantifier",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicQuantifier."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_quant_run:nn",
                  "targetId": "set-compute-int-fastset-logic-quant-run-nn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicQuantifier{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicQuantifier{Q1}[quant=forall, var=x, domain=R, pred={x^2 + 1 > 0}]\nChân trị: \\textbf{\\SetVal{Q1.truth}}.",
              "previewLatex": "\\texttt{\\textbackslash LogicQuantifier}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-quantifier.sty"
            },
            {
              "id": "set-compute-cmd-setlogicquantifier-28",
              "groupId": "set-compute-grp-4-logic-menh-de-dieu-kien-luong-tu-karnaugh",
              "name": "\\SetLogicQuantifier",
              "title": "SetLogicQuantifier (src/fastset-quantifier.sty)",
              "summary": "Lệnh công khai thuộc src/fastset-quantifier.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicQuantifier \\LogicQuantifier\n\n% Tham chiếu định nghĩa gốc (src/fastset-quantifier.sty):\n\\NewDocumentCommand \\LogicQuantifier { m O{} }\n  { \\fastset_logic_quant_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicQuantifier \\LogicQuantifier",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicQuantifier."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_quant_run:nn",
                  "targetId": "set-compute-int-fastset-logic-quant-run-nn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicQuantifier{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetLogicQuantifier{Q1}[quant=forall, var=x, domain=R, pred={x^2 + 1 > 0}]\nChân trị: \\textbf{\\SetVal{Q1.truth}}.",
              "previewLatex": "\\texttt{\\textbackslash SetLogicQuantifier}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-quantifier.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-5-truy-xuat-gia-tri-payload",
          "name": "5. Truy xuất Giá trị & Payload",
          "description": "Nhóm lệnh 5. Truy xuất Giá trị & Payload thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-setval-0",
              "groupId": "set-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SetVal",
              "title": "SetVal (src/fastset-access.sty)",
              "summary": "Truy xuất giá trị trường Payload hoàn toàn expandable.",
              "definition": "\\NewExpandableDocumentCommand \\SetVal { m }\n  { \\fastset_query_value:n {#1} }\n\n\\cs_new_protected:Npn \\__fastset_val_strict_get:nn #1#2\n  {\n    \\prop_get:cnNTF { g__fastset_obj_#1_prop } { #2 } \\l__fastset_access_val_tl\n      { \\tl_use:N \\l__fastset_access_val_tl }\n      {\n        \\fastset_raise_msg:nnn { missing-field } { #1 } { #2 }\n        na",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_query_value:n",
                  "targetId": "set-compute-int-fastset-query-value-n-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_val_strict_get:nn",
                  "targetId": "set-compute-int-fastset-val-strict-get-nn-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_raise_msg:nnn",
                  "targetId": "set-compute-int-fastset-raise-msg-nnn-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\nTruy xuất thô expandable: \\(|F_1| = \\SetVal{F1.card}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetVal}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-cmd-setvalstrict-1",
              "groupId": "set-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SetValStrict",
              "title": "SetValStrict (src/fastset-access.sty)",
              "summary": "Truy xuất thuộc tính (làm ấm Lazy Cache) và phát lỗi l3msg nếu thiếu id hoặc trường.",
              "definition": "\\NewDocumentCommand \\SetValStrict { m }\n  {\n    \\__fastset_split_id_prop:nNN { #1 } \\l__fastset_access_id_tl \\l__fastset_access_prop_tl\n    \\fastset_store_exists:VTF \\l__fastset_access_id_tl\n      {\n        \\fastset_store_ensure_warm:V \\l__fastset_access_id_tl\n        \\__fastset_val_strict_get:VV \\l__fastset_access_id_tl \\l__fastset_access_prop_tl\n      }\n      {\n        \\fastset_raise_msg:nn { unknown-id } { \\l__fastset_access_id_tl }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_split_id_prop:nNN",
                  "targetId": "set-compute-int-fastset-split-id-prop-nnn-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_raise_msg:nn",
                  "targetId": "set-compute-int-fastset-raise-msg-nn-69",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\nTruy xuất chặt chẽ: \\(|F_1| = \\SetValStrict{F1.card}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetValStrict}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-cmd-setprint-2",
              "groupId": "set-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SetPrint",
              "title": "SetPrint (src/fastset-access.sty)",
              "summary": "In biểu diễn tex hoặc raw của đối tượng (dùng trong math mode cho tập hợp).",
              "definition": "\\NewDocumentCommand \\SetPrint { m O{} }\n  { \\fastset_access_print:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. \\SetGet (Warms Lazy Cache & Local Assignment with 15 Protected Macros)\n% ============================================================================\n\\clist_const:Nn \\c__fastset_protected_macros_clist\n  {\n    def, edef, gdef, xdef, let, box, begin, end, document, section,\n    SetVal, SetPrint, SetGet, SetReal, SetFormatShortAnswer",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_access_print:nn",
                  "targetId": "set-compute-int-fastset-access-print-nn-5",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetPrint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\nBiểu diễn LaTeX: \\(\\SetPrint{A}\\).",
              "previewLatex": "\\texttt{\\textbackslash SetPrint}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-cmd-setget-3",
              "groupId": "set-compute-grp-5-truy-xuat-gia-tri-payload",
              "name": "\\SetGet",
              "title": "SetGet (src/fastset-access.sty)",
              "summary": "Gán giá trị trường Payload vào macro đích an toàn.",
              "definition": "\\NewDocumentCommand \\SetGet { m O{} }\n  { \\fastset_access_get:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_access_get:nn",
                  "targetId": "set-compute-int-fastset-access-get-nn-7",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\n\\SetGet{A.tex}[into=\\AVal]\nGiá trị lưu vào macro: \\(\\AVal\\).",
              "previewLatex": "\\texttt{\\textbackslash SetGet}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại src/fastset-access.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
          "name": "6. Bảng biểu, Lời giải & Đề thi THPT",
          "description": "Nhóm lệnh 6. Bảng biểu, Lời giải & Đề thi THPT thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-setformatshortanswer-37",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetFormatShortAnswer",
              "title": "SetFormatShortAnswer (drivers/fastset-exam.sty)",
              "summary": "Làm tròn nửa ra xa $0$, chuẩn hóa -0 $\\to$ 0, chặn $\\le 4$ ký tự.",
              "definition": "\\NewDocumentCommand \\SetFormatShortAnswer { m O{} }\n  { \\fastset_format_short_answer_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. \\SetBuildTrueFalse & \\SetPrintTrueFalseItems\n%    Candidate bank: 4 levels (NB, TH, VD, VDC) x 3 topics (real, finite, logic)\n% ============================================================================\n\\cs_new_protected:Npn \\__fastset_ex_get_bank:nnN #1#2#3\n  {\n    \\seq_clear:N #3",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetFormatShortAnswer."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_format_short_answer_run:nn",
                  "targetId": "set-compute-int-fastset-format-short-answer-run-nn-102",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_ex_get_bank:nnN",
                  "targetId": "set-compute-int-fastset-ex-get-bank-nnn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetFormatShortAnswer{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFormatShortAnswer{5/2}[target=\\ShortAns, decimals=0]\nĐáp án điền số: \\textbf{\\ShortAns}",
              "previewLatex": "\\texttt{\\textbackslash SetFormatShortAnswer}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-cmd-setbuildtruefalse-38",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetBuildTrueFalse",
              "title": "SetBuildTrueFalse (drivers/fastset-exam.sty)",
              "summary": "Chọn tất định 4 câu Đúng/Sai (NB–TH–VD–VDC) theo seed.",
              "definition": "\\NewDocumentCommand \\SetBuildTrueFalse { m O{} }\n  { \\fastset_build_tf_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 4. \\SetPrintTrueFalseItems (mode=student|teacher, layout=1col|2col)\n% ============================================================================\n\\keys_define:nn { fastset / printtf }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    mode    .tl_set:N = \\l__fastset_ex_mode_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetBuildTrueFalse."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_build_tf_run:nn",
                  "targetId": "set-compute-int-fastset-build-tf-run-nn-105",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetBuildTrueFalse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetBuildTrueFalse{TF1}[topic=mixed, seed=1]\n\\SetPrintTrueFalseItems{TF1}[mode=student, layout=1col]",
              "previewLatex": "\\texttt{\\textbackslash SetBuildTrueFalse}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-cmd-setprinttruefalseitems-39",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetPrintTrueFalseItems",
              "title": "SetPrintTrueFalseItems (drivers/fastset-exam.sty)",
              "summary": "In đề Đúng/Sai chế độ student (ẩn đáp án) hoặc teacher (1col/2col).",
              "definition": "\\NewDocumentCommand \\SetPrintTrueFalseItems { m O{} }\n  { \\fastset_print_tf_run:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetPrintTrueFalseItems."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_print_tf_run:nn",
                  "targetId": "set-compute-int-fastset-print-tf-run-nn-107",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetPrintTrueFalseItems{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetBuildTrueFalse{TF1}[topic=mixed, seed=1]\n\\SetPrintTrueFalseItems{TF1}[mode=teacher, layout=1col]",
              "previewLatex": "\\texttt{\\textbackslash SetPrintTrueFalseItems}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-cmd-setprintsteps-40",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetPrintSteps",
              "title": "SetPrintSteps (drivers/fastset-table-driver.sty)",
              "summary": "Sinh lời giải tự luận từng bước chuẩn SGK tiếng Việt.",
              "definition": "\\NewDocumentCommand \\SetPrintSteps { m O{} }\n  { \\fastset_print_steps_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. \\SetPrintVennReport\n% ============================================================================\n\\keys_define:nn { fastset / printvenn }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetPrintSteps."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_print_steps_run:nn",
                  "targetId": "set-compute-int-fastset-print-steps-run-nn-109",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_error:nn",
                  "targetId": "set-compute-int-fastset-error-nn-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetPrintSteps{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\n\\SetPrintSteps{A}",
              "previewLatex": "\\texttt{\\textbackslash SetPrintSteps}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-cmd-setprintvennreport-41",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetPrintVennReport",
              "title": "SetPrintVennReport (drivers/fastset-table-driver.sty)",
              "summary": "Trình bày công thức cộng/Fréchet kèm bảng kê miền nguyên tử.",
              "definition": "\\NewDocumentCommand \\SetPrintVennReport { m O{} }\n  { \\fastset_print_venn_report_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 4. \\SetPrintElements & \\SetPrintBetween\n% ============================================================================\n\\keys_define:nn { fastset / printelems }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    sep     .tl_set:N = \\l__fastset_tb_sep_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetPrintVennReport."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_print_venn_report_run:nn",
                  "targetId": "set-compute-int-fastset-print-venn-report-run-nn-111",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetPrintVennReport{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetVennCount{VC}[mode=exact, universe=30, sets={A,B}, counts={A:15, B:12, A&B:5}]\n\\SetPrintVennReport{VC}",
              "previewLatex": "\\texttt{\\textbackslash SetPrintVennReport}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-cmd-setprintelements-42",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetPrintElements",
              "title": "SetPrintElements (drivers/fastset-table-driver.sty)",
              "summary": "In danh sách phần tử ngăn cách bằng dấu ; chuẩn Việt Nam.",
              "definition": "\\NewDocumentCommand \\SetPrintElements { m O{} }\n  { \\fastset_print_elements_run:nn { #1 } { #2 } }\n\n\\keys_define:nn { fastset / printbetween }\n  {\n    id        .tl_set:N  = \\l__fastset_key_id_tl,\n    max-items .int_set:N = \\l__fastset_tb_max_int,\n    unknown   .code:n    = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetPrintElements."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_print_elements_run:nn",
                  "targetId": "set-compute-int-fastset-print-elements-run-nn-113",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_error:nn",
                  "targetId": "set-compute-int-fastset-error-nn-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetPrintElements{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\nCác phần tử của \\(F_1\\): \\SetPrintElements{F1}",
              "previewLatex": "\\texttt{\\textbackslash SetPrintElements}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-cmd-setprintbetween-43",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetPrintBetween",
              "title": "SetPrintBetween (drivers/fastset-table-driver.sty)",
              "summary": "Trình bày đếm và liệt kê các tập $X$ thỏa $A \\subseteq X \\subseteq B$.",
              "definition": "\\NewDocumentCommand \\SetPrintBetween { m O{} }\n  { \\fastset_print_between_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 5. \\LogicPrintTruthTable\n% ============================================================================\n\\keys_define:nn { fastset / printtruthtable }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    labels  .tl_set:N = \\l__fastset_tb_style_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetPrintBetween."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_print_between_run:nn",
                  "targetId": "set-compute-int-fastset-print-between-run-nn-115",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetPrintBetween{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2, 3}]\n\\SetFinite{F2}[elements={1, 2, 3, 4}]\n\\SetBetween{Bw}[lower=F1, upper=F2]\n\\SetPrintBetween{Bw}",
              "previewLatex": "\\texttt{\\textbackslash SetPrintBetween}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-cmd-logicprinttruthtable-44",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\LogicPrintTruthTable",
              "title": "LogicPrintTruthTable (drivers/fastset-table-driver.sty)",
              "summary": "Dựng bảng chân trị tabular nhiều cột với ký hiệu Đ/S, T/F, 1/0.",
              "definition": "\\NewDocumentCommand \\LogicPrintTruthTable { m O{} }\n  { \\fastset_print_truth_table_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 6. \\LogicExplain\n% ============================================================================\n\\keys_define:nn { fastset / logicexplain }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicPrintTruthTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_print_truth_table_run:nn",
                  "targetId": "set-compute-int-fastset-print-truth-table-run-nn-117",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_error:nn",
                  "targetId": "set-compute-int-fastset-error-nn-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicPrintTruthTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicExpr{L1}[expr={p => q}, normal-forms=true]\n\\LogicPrintTruthTable{L1}[labels=ds]",
              "previewLatex": "\\texttt{\\textbackslash LogicPrintTruthTable}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-cmd-logicexplain-45",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\LogicExplain",
              "title": "LogicExplain (drivers/fastset-table-driver.sty)",
              "summary": "Xuất lập luận tự luận tiếng Việt cho các bài toán logic.",
              "definition": "\\NewDocumentCommand \\LogicExplain { m O{} }\n  { \\fastset_logic_explain_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicPrintTruthTable \\LogicPrintTruthTable\n\\NewCommandCopy \\SetLogicExplain \\LogicExplain",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicExplain."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_explain_run:nn",
                  "targetId": "set-compute-int-fastset-logic-explain-run-nn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicExplain{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicCondition{Cd1}[p={x > 2}, q={x^2 > 4}, domain=R]\n\\LogicExplain{Cd1}",
              "previewLatex": "\\texttt{\\textbackslash LogicExplain}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-cmd-setlogicprinttruthtable-46",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetLogicPrintTruthTable",
              "title": "SetLogicPrintTruthTable (drivers/fastset-table-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastset-table-driver.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicPrintTruthTable \\LogicPrintTruthTable\n\n% Tham chiếu định nghĩa gốc (drivers/fastset-table-driver.sty):\n\\NewDocumentCommand \\LogicPrintTruthTable { m O{} }\n  { \\fastset_print_truth_table_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 6. \\LogicExplain\n% ============================================================================\n\\keys_define:nn { fastset / logicexplain }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicPrintTruthTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_print_truth_table_run:nn",
                  "targetId": "set-compute-int-fastset-print-truth-table-run-nn-117",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_error:nn",
                  "targetId": "set-compute-int-fastset-error-nn-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicPrintTruthTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicExpr{L1}[expr={p => q}, normal-forms=true]\n\\SetLogicPrintTruthTable{L1}[labels=ds]",
              "previewLatex": "\\texttt{\\textbackslash SetLogicPrintTruthTable}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-cmd-setlogicexplain-47",
              "groupId": "set-compute-grp-6-bang-bieu-loi-giai-de-thi-thpt",
              "name": "\\SetLogicExplain",
              "title": "SetLogicExplain (drivers/fastset-table-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastset-table-driver.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicExplain \\LogicExplain\n\n% Tham chiếu định nghĩa gốc (drivers/fastset-table-driver.sty):\n\\NewDocumentCommand \\LogicExplain { m O{} }\n  { \\fastset_logic_explain_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicPrintTruthTable \\LogicPrintTruthTable\n\\NewCommandCopy \\SetLogicExplain \\LogicExplain",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicExplain."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_logic_explain_run:nn",
                  "targetId": "set-compute-int-fastset-logic-explain-run-nn-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicExplain{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicCondition{Cd1}[p={x > 2}, q={x^2 > 4}, domain=R]\n\\SetLogicExplain{Cd1}",
              "previewLatex": "\\texttt{\\textbackslash SetLogicExplain}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-table-driver.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-7-ve-tikz-truc-so-thuc-xuat-toa-do",
          "name": "7. Vẽ TikZ — Trục số thực & Xuất Tọa độ",
          "description": "Nhóm lệnh 7. Vẽ TikZ — Trục số thực & Xuất Tọa độ thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-setdrawnumberline-48",
              "groupId": "set-compute-grp-7-ve-tikz-truc-so-thuc-xuat-toa-do",
              "name": "\\SetDrawNumberLine",
              "title": "SetDrawNumberLine (drivers/fastset-tikz-driver.sty)",
              "summary": "Vẽ trục số thực Z-Order 5 lớp (rank/linear, ngoặc vn/dot, so le nhãn).",
              "definition": "\\NewDocumentCommand \\SetDrawNumberLine { m O{} }\n  { \\fastset_tikz_numline_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 3. \\SetDrawCompareLines (Shared Rank Scale + Beamer Step Fallback)\n% ============================================================================\n\\keys_define:nn { fastset / tikzcompare }\n  {\n    id            .tl_set:N = \\l__fastset_key_id_tl,\n    bracket-style .tl_set:N = \\l__fastset_tk_bstyle_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetDrawNumberLine."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_numline_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-numline-run-nn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetDrawNumberLine{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\n\\SetDrawNumberLine{A}[theme=sgk-vietnam]",
              "previewLatex": "\\texttt{\\textbackslash SetDrawNumberLine}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-cmd-setdrawcomparelines-49",
              "groupId": "set-compute-grp-7-ve-tikz-truc-so-thuc-xuat-toa-do",
              "name": "\\SetDrawCompareLines",
              "title": "SetDrawCompareLines (drivers/fastset-tikz-driver.sty)",
              "summary": "Vẽ so sánh nhiều trục số trên cùng thang rank (hỗ trợ fallback Beamer).",
              "definition": "\\NewDocumentCommand \\SetDrawCompareLines { m O{} }\n  { \\fastset_tikz_compare_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 4. \\SetDrawNumberHierarchy (N* \\subset N \\subset Z \\subset Q \\subset R)\n% ============================================================================\n\\keys_define:nn { fastset / tikzhier }\n  {\n    samples .tl_set:N = \\l__fastset_tk_samples_tl,\n    width   .fp_set:N = \\l__fastset_tk_w_fp,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetDrawCompareLines."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_compare_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-compare-run-nn-123",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetDrawCompareLines{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\n\\SetReal{B}[expr={[0; 5]}]\n\\SetDrawCompareLines{A, B}[step=beamer]",
              "previewLatex": "\\texttt{\\textbackslash SetDrawCompareLines}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-cmd-setdrawnumberhierarchy-50",
              "groupId": "set-compute-grp-7-ve-tikz-truc-so-thuc-xuat-toa-do",
              "name": "\\SetDrawNumberHierarchy",
              "title": "SetDrawNumberHierarchy (drivers/fastset-tikz-driver.sty)",
              "summary": "Vẽ 5 tập số lồng nhau $\\mathbb{N}^* \\subset \\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ và chấm điểm mẫu.",
              "definition": "\\NewDocumentCommand \\SetDrawNumberHierarchy { m O{} }\n  { \\fastset_tikz_hier_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 5. \\SetDrawVenn (2-set & 3-set with boolean shade expression)\n% ============================================================================\n\\keys_define:nn { fastset / tikzvenn }\n  {\n    id          .tl_set:N   = \\l__fastset_key_id_tl,\n    shade       .tl_set:N   = \\l__fastset_tk_shade_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetDrawNumberHierarchy."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_hier_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-hier-run-nn-125",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetDrawNumberHierarchy{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetDrawNumberHierarchy{}[samples={3, 0, -2, 1/2, sqrt(2)}]",
              "previewLatex": "\\texttt{\\textbackslash SetDrawNumberHierarchy}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-cmd-setexportcoords-55",
              "groupId": "set-compute-grp-7-ve-tikz-truc-so-thuc-xuat-toa-do",
              "name": "\\SetExportCoords",
              "title": "SetExportCoords (drivers/fastset-tikz-driver.sty)",
              "summary": "Xuất các \\coordinate TikZ tại đầu mút để người dùng chú thích thêm.",
              "definition": "\\NewDocumentCommand \\SetExportCoords { m O{} }\n  { \\fastset_tikz_export_run:nn { #1 } { #2 } }\n\n% --- Unified single-prefix aliases (design-012 P2) ---\n\\NewCommandCopy \\SetLogicDrawKarnaugh \\LogicDrawKarnaugh\n\n% --- Canonical Option A aliases (design-013 N1) ---",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetExportCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_export_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-export-run-nn-135",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetExportCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetReal{A}[expr={[-2; 3)}]\n\\begin{tikzpicture}\n  \\SetExportCoords{A}[prefix=a_]\n  \\node at (0,0) {Đã xuất tọa độ cho \\(A = [-2; 3)\\)};\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash SetExportCoords}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-8-ve-tikz-venn-hasse-de-cac-karnaugh",
          "name": "8. Vẽ TikZ — Venn, Hasse, Đề-các & Karnaugh",
          "description": "Nhóm lệnh 8. Vẽ TikZ — Venn, Hasse, Đề-các & Karnaugh thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-setdrawvenn-51",
              "groupId": "set-compute-grp-8-ve-tikz-venn-hasse-de-cac-karnaugh",
              "name": "\\SetDrawVenn",
              "title": "SetDrawVenn (drivers/fastset-tikz-driver.sty)",
              "summary": "Vẽ biểu đồ Ven 2–3 tập, tô miền logic shade và ghi số lượng có halo.",
              "definition": "\\NewDocumentCommand \\SetDrawVenn { m O{} }\n  { \\fastset_tikz_venn_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 6. \\SetDrawHasse & \\SetDrawCartesian\n% ============================================================================\n\\keys_define:nn { fastset / tikzhasse }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    xgap    .fp_set:N = \\l__fastset_tk_w_fp,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetDrawVenn."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_venn_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-venn-run-nn-127",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetDrawVenn{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetVennCount{VC}[mode=exact, universe=30, sets={A,B}, counts={A:15, B:12, A&B:5}]\n\\SetDrawVenn{VC}[show-counts=true]",
              "previewLatex": "\\texttt{\\textbackslash SetDrawVenn}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-cmd-setdrawhasse-52",
              "groupId": "set-compute-grp-8-ve-tikz-venn-hasse-de-cac-karnaugh",
              "name": "\\SetDrawHasse",
              "title": "SetDrawHasse (drivers/fastset-tikz-driver.sty)",
              "summary": "Vẽ biểu đồ Hasse phân cấp theo lực lượng tập con.",
              "definition": "\\NewDocumentCommand \\SetDrawHasse { m O{} }\n  { \\fastset_tikz_hasse_run:nn { #1 } { #2 } }\n\n\\keys_define:nn { fastset / tikzcart }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    step    .fp_set:N = \\l__fastset_tk_cell_fp,\n    theme   .tl_set:N = \\l__fastset_tk_theme_tl,\n    bg      .tl_set:N = \\l__fastset_tk_bg_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetDrawHasse."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_hasse_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-hasse-run-nn-129",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastset_error:nn",
                  "targetId": "set-compute-int-fastset-error-nn-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetDrawHasse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F2}[elements={1, 2}]\n\\SetPowerSet{PF}[of=F2]\n\\SetDrawHasse{PF}",
              "previewLatex": "\\texttt{\\textbackslash SetDrawHasse}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-cmd-setdrawcartesian-53",
              "groupId": "set-compute-grp-8-ve-tikz-venn-hasse-de-cac-karnaugh",
              "name": "\\SetDrawCartesian",
              "title": "SetDrawCartesian (drivers/fastset-tikz-driver.sty)",
              "summary": "Vẽ lưới tọa độ Đề-các $A \\times B$ và tô nổi các cặp thuộc relation.",
              "definition": "\\NewDocumentCommand \\SetDrawCartesian { m O{} }\n  { \\fastset_tikz_cart_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 7. \\LogicDrawKarnaugh (Gray code 2x2, 2x4, 4x4 + wrap-around & 4-corner)\n% ============================================================================\n\\keys_define:nn { fastset / tikzkmap }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    cell    .fp_set:N = \\l__fastset_tk_cell_fp,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetDrawCartesian."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_cart_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-cart-run-nn-131",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetDrawCartesian{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetFinite{F1}[elements={1, 2}]\n\\SetFinite{F2}[elements={3, 4}]\n\\SetCartesian{Cart}[first=F1, second=F2]\n\\SetDrawCartesian{Cart}",
              "previewLatex": "\\texttt{\\textbackslash SetDrawCartesian}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-cmd-logicdrawkarnaugh-54",
              "groupId": "set-compute-grp-8-ve-tikz-venn-hasse-de-cac-karnaugh",
              "name": "\\LogicDrawKarnaugh",
              "title": "LogicDrawKarnaugh (drivers/fastset-tikz-driver.sty)",
              "summary": "Vẽ bìa Karnaugh mã Gray và khung bo nhóm (kể cả nhóm cuốn 4 góc).",
              "definition": "\\NewDocumentCommand \\LogicDrawKarnaugh { m O{} }\n  { \\fastset_tikz_karnaugh_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 8. \\SetExportCoords\n% ============================================================================\n\\keys_define:nn { fastset / tikzexport }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    prefix  .tl_set:N = \\l__fastset_tk_prefix_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\LogicDrawKarnaugh."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_karnaugh_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-karnaugh-run-nn-133",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\LogicDrawKarnaugh{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicKarnaugh{K1}[vars={A, B, C, D}, minterms={0, 2, 8, 10}]\n\\LogicDrawKarnaugh{K1}",
              "previewLatex": "\\texttt{\\textbackslash LogicDrawKarnaugh}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-cmd-setlogicdrawkarnaugh-56",
              "groupId": "set-compute-grp-8-ve-tikz-venn-hasse-de-cac-karnaugh",
              "name": "\\SetLogicDrawKarnaugh",
              "title": "SetLogicDrawKarnaugh (drivers/fastset-tikz-driver.sty)",
              "summary": "Lệnh công khai thuộc drivers/fastset-tikz-driver.sty (fastset.sty).",
              "definition": "\\NewCommandCopy \\SetLogicDrawKarnaugh \\LogicDrawKarnaugh\n\n% Tham chiếu định nghĩa gốc (drivers/fastset-tikz-driver.sty):\n\\NewDocumentCommand \\LogicDrawKarnaugh { m O{} }\n  { \\fastset_tikz_karnaugh_run:nn { #1 } { #2 } }\n\n% ============================================================================\n% 8. \\SetExportCoords\n% ============================================================================\n\\keys_define:nn { fastset / tikzexport }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    prefix  .tl_set:N = \\l__fastset_tk_prefix_tl,",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetLogicDrawKarnaugh."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_karnaugh_run:nn",
                  "targetId": "set-compute-int-fastset-tikz-karnaugh-run-nn-133",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetLogicDrawKarnaugh{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\LogicKarnaugh{K1}[vars={A, B, C, D}, minterms={0, 2, 8, 10}]\n\\SetLogicDrawKarnaugh{K1}",
              "previewLatex": "\\texttt{\\textbackslash SetLogicDrawKarnaugh}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "set-compute-grp-9-he-thong-theme",
          "name": "9. Hệ thống Theme",
          "description": "Nhóm lệnh 9. Hệ thống Theme thuộc gói fastset.sty.",
          "commands": [
            {
              "id": "set-compute-cmd-settheme-57",
              "groupId": "set-compute-grp-9-he-thong-theme",
              "name": "\\SetTheme",
              "title": "SetTheme (drivers/fastset-tikz-themes.code.tex)",
              "summary": "Áp dụng theme cục bộ (\\SetTheme{...}) hoặc toàn cục (\\SetTheme*{...}).",
              "definition": "\\NewDocumentCommand \\SetTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\fastset_tikz_apply_preset:nn {#2} { }\n        \\tl_gset:Nn \\g__fastset_std_global_theme_tl {#2}\n      }\n      { \\__fastset_tikz_theme_use:n {#2} }\n  }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastset_tikz_apply_preset:nn",
                  "targetId": "set-compute-int-fastset-tikz-apply-preset-nn-136",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastset_tikz_theme_use:n",
                  "targetId": "set-compute-int-fastset-tikz-theme-use-n-139",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetTheme*{<id/arg>}",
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
              "exampleCode": "\\SetTheme{sgk-vietnam}\n\\SetReal{A}[expr={[-2; 3)}]\n\\SetDrawNumberLine{A}",
              "previewLatex": "\\texttt{\\textbackslash SetTheme}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-themes.code.tex"
            },
            {
              "id": "set-compute-cmd-setdefinetheme-58",
              "groupId": "set-compute-grp-9-he-thong-theme",
              "name": "\\SetDefineTheme",
              "title": "SetDefineTheme (drivers/fastset-tikz-themes.code.tex)",
              "summary": "Định nghĩa theme con kế thừa từ (\\SetDefineTheme{ }[ ]{ }).",
              "definition": "\\NewDocumentCommand \\SetDefineTheme { m O{sgk-vietnam} m }\n  { \\__fastset_tikz_theme_define:nn {#1} { parent={#2}, #3 } }\n\n\\NewExpandableDocumentCommand \\SetThemeStyle { m }\n  {\n    \\str_case:nnF { #1 }\n      {\n        { theme }     { \\l__fastset_th_cur_tl }\n        { bg }        { \\l__fastset_th_bg_tl }\n        { dark }      { \\bool_if:NTF \\l__fastset_th_dark_bool { true } { false } }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastset_tikz_theme_define:nn",
                  "targetId": "set-compute-int-fastset-tikz-theme-define-nn-138",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\SetDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetDefineTheme{my-set}[sgk-vietnam]{bg=white}\n\\SetTheme{my-set}\n\\SetReal{A}[expr={[-2; 3)}]\n\\SetDrawNumberLine{A}",
              "previewLatex": "\\texttt{\\textbackslash SetDefineTheme}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-themes.code.tex"
            },
            {
              "id": "set-compute-cmd-setthemestyle-59",
              "groupId": "set-compute-grp-9-he-thong-theme",
              "name": "\\SetThemeStyle",
              "title": "SetThemeStyle (drivers/fastset-tikz-themes.code.tex)",
              "summary": "Truy xuất giá trị tham số style hiện hành (theme, bg, dark, primary...).",
              "definition": "\\NewExpandableDocumentCommand \\SetThemeStyle { m }\n  {\n    \\str_case:nnF { #1 }\n      {\n        { theme }     { \\l__fastset_th_cur_tl }\n        { bg }        { \\l__fastset_th_bg_tl }\n        { dark }      { \\bool_if:NTF \\l__fastset_th_dark_bool { true } { false } }\n        { primary }   { fsPrimary }\n        { secondary } { fsSecondary }\n        { accent }    { fsAccent }",
              "packages": [
                {
                  "name": "fastset",
                  "purpose": "Gói chính cung cấp lệnh \\SetThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\SetThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\SetTheme{sgk-vietnam}\nTheme hiện hành: \\texttt{\\SetThemeStyle{theme}}, nền: \\texttt{\\SetThemeStyle{bg}}",
              "previewLatex": "\\texttt{\\textbackslash SetThemeStyle}\\;(\\text{gói }\\texttt{fastset.sty})",
              "exampleCaption": "Khai báo tại drivers/fastset-tikz-themes.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của SetCompute.",
      "groups": [
        {
          "id": "set-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong SetCompute/src/ và SetCompute/drivers/.",
          "commands": [
            {
              "id": "set-compute-int-fastset-query-value-n-0",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_query_value:n",
              "title": "Hàm lõi expl3: \\fastset_query_value:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastset_query_value:n #1\n  { \\__fastset_query_check_dot:nw {#1} #1.\\q_mark\\q_stop }\n\n\\cs_new:Npn \\__fastset_query_check_dot:nw #1#2.#3\\q_mark#4\\q_stop\n  {\n    \\tl_if_empty:nTF {#3}\n      { na }\n      { \\__fastset_query_split_dot:w #1\\q_stop }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_query_value:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_query_value:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_query\\_value:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-int-fastset-query-value-kv-n-1",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_query_value_kv:n",
              "title": "Hàm lõi expl3: \\fastset_query_value_kv:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastset_query_value_kv:n #1\n  { \\__fastset_query_check_eq:nw {#1} #1=\\q_mark\\q_stop }\n\n\\cs_new:Npn \\__fastset_query_check_eq:nw #1#2=#3\\q_mark#4\\q_stop\n  {\n    \\tl_if_empty:nTF {#3}\n      { na }\n      { \\__fastset_query_kv_split:w #1\\q_stop }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_query_value_kv:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_query_value_kv:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_query\\_value\\_kv:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-int-fastset-val-strict-get-nn-2",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_val_strict_get:nn",
              "title": "Hàm lõi expl3: \\__fastset_val_strict_get:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_val_strict_get:nn #1#2\n  {\n    \\prop_get:cnNTF { g__fastset_obj_#1_prop } { #2 } \\l__fastset_access_val_tl\n      { \\tl_use:N \\l__fastset_access_val_tl }\n      {\n        \\fastset_raise_msg:nnn { missing-field } { #1 } { #2 }\n        na\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_val_strict_get:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_val_strict_get:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_val\\_strict\\_get:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-int-fastset-split-id-prop-nnn-4",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_split_id_prop:nNN",
              "title": "Hàm lõi expl3: \\__fastset_split_id_prop:nNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_split_id_prop:nNN #1#2#3\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n {#1} }\n    \\tl_if_in:NnTF \\l_tmpa_tl { . }\n      {\n        \\regex_extract_once:nVN { \\A ([^.]+)\\.(.*) \\Z } \\l_tmpa_tl \\l_tmpa_seq\n        \\tl_set:Nx #2 { \\seq_item:Nn \\l_tmpa_seq { 2 } }\n        \\tl_set:Nx #2 { \\tl_trim_spaces:V #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_split_id_prop:nNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_split_id_prop:nNN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_split\\_id\\_prop:nNN}",
              "exampleCaption": "Định nghĩa tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-int-fastset-access-print-nn-5",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_access_print:nn",
              "title": "Hàm lõi expl3: \\fastset_access_print:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_access_print:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_print_fmt_tl { auto }\n    \\tl_set:Nn \\l__fastset_print_sep_tl { semicolon }\n    \\tl_clear:N \\l__fastset_key_id_tl\n    \\tl_if_blank:nF {#2}\n      { \\keys_set:nn { fastset / print } {#2} }\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_access_print:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_access_print:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_access\\_print:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-int-fastset-access-get-nn-7",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_access_get:nn",
              "title": "Hàm lõi expl3: \\fastset_access_get:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_access_get:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_key_id_tl\n    \\tl_clear:N \\l__fastset_get_into_tl\n    \\tl_if_blank:nF {#2}\n      { \\keys_set:nn { fastset / get } {#2} }\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n {#1} }\n    \\tl_set:Nx \\l_tmpb_tl { \\tl_trim_spaces:V \\l__fastset_key_id_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_access_get:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_access_get:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_access\\_get:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-access.sty"
            },
            {
              "id": "set-compute-int-fastset-logic-cond-run-nn-9",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_logic_cond_run:nn",
              "title": "Hàm lõi expl3: \\fastset_logic_cond_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-condition.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_logic_cond_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_cd_p_tl\n    \\tl_clear:N \\l__fastset_cd_q_tl\n    \\tl_set:Nn \\l__fastset_cd_var_tl { x }\n    \\tl_set:Nn \\l__fastset_cd_dom_tl { R }\n    \\tl_clear:N \\l__fastset_cd_label_tl\n    \\fastset_dispatch_target_keys:nnnN { logiccond } {#1} {#2} \\l__fastset_cd_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_logic_cond_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_logic_cond_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_logic\\_cond\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-condition.sty"
            },
            {
              "id": "set-compute-int-fastset-finite-commit-seq-nnn-10",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_finite_commit_seq:nNn",
              "title": "Hàm lõi expl3: \\fastset_finite_commit_seq:nNn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-finite.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_finite_commit_seq:nNn #1#2#3\n  {\n    \\int_set:Nn \\l__fastset_fn_cnt_int { \\seq_count:N #2 }\n    \\fastset_bigint_pow_two:nN { \\l__fastset_fn_cnt_int } \\l__fastset_fn_tmpa_tl\n    \\fastset_bigint_to_str:VN \\l__fastset_fn_tmpa_tl \\l__fastset_fn_tmpb_tl\n    % Check if numeric for min/max/sum\n    \\bool_set_true:N \\l__fastset_fn_ok_bool\n    \\int_zero:N \\l__fastset_fn_sum_int",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_finite_commit_seq:nNn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_finite_commit_seq:nNn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_finite\\_commit\\_seq:nNn}",
              "exampleCaption": "Định nghĩa tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-int-fastset-finite-new-nn-12",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_finite_new:nn",
              "title": "Hàm lõi expl3: \\fastset_finite_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-finite.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_finite_new:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_fn_elems_tl\n    \\tl_clear:N \\l__fastset_fn_rule_tl\n    \\tl_set:Nn \\l__fastset_fn_sort_tl { auto }\n    \\tl_clear:N \\l__fastset_fn_label_tl\n    \\fastset_dispatch_target_keys:nnnN { finite } {#1} {#2} \\l__fastset_fn_id_tl\n    \\tl_if_empty:NF \\l__fastset_fn_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_finite_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_finite_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_finite\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-binom-nnn-13",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_binom:nnN",
              "title": "Hàm lõi expl3: \\fastset_bigint_binom:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-finite.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_binom:nnN #1#2#3\n  {\n    \\int_set:Nn \\l_tmpa_int {#1}\n    \\int_set:Nn \\l_tmpb_int {#2}\n    \\bool_if:nTF\n      { \\int_compare_p:n { \\l_tmpb_int < 0 } || \\int_compare_p:n { \\l_tmpb_int > \\l_tmpa_int } }\n      { \\tl_set_eq:NN #3 \\c_fastset_bigint_zero_tl }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_binom:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_binom:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_binom:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-int-fastset-finite-powerset-nn-15",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_finite_powerset:nn",
              "title": "Hàm lõi expl3: \\fastset_finite_powerset:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-finite.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_finite_powerset:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_ps_of_tl\n    \\tl_set:Nn \\l__fastset_ps_size_tl { all }\n    \\tl_set:Nn \\l__fastset_ps_proper_tl { false }\n    \\tl_clear:N \\l__fastset_ps_inc_tl\n    \\tl_clear:N \\l__fastset_ps_exc_tl\n    \\fastset_dispatch_target_keys:nnnN { powerset } {#1} {#2} \\l__fastset_fn_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_finite_powerset:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_finite_powerset:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_finite\\_powerset:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-int-fastset-finite-between-nn-17",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_finite_between:nn",
              "title": "Hàm lõi expl3: \\fastset_finite_between:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-finite.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_finite_between:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_bt_low_tl\n    \\tl_clear:N \\l__fastset_bt_upp_tl\n    \\tl_set:Nn \\l__fastset_bt_size_tl { all }\n    \\tl_set:Nn \\l__fastset_bt_slow_tl { false }\n    \\tl_set:Nn \\l__fastset_bt_supp_tl { false }\n    \\fastset_dispatch_target_keys:nnnN { between } {#1} {#2} \\l__fastset_fn_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_finite_between:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_finite_between:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_finite\\_between:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-int-fastset-finite-cartesian-nn-19",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_finite_cartesian:nn",
              "title": "Hàm lõi expl3: \\fastset_finite_cartesian:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-finite.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_finite_cartesian:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_ct_first_tl\n    \\tl_clear:N \\l__fastset_ct_second_tl\n    \\tl_clear:N \\l__fastset_ct_rel_tl\n    \\fastset_dispatch_target_keys:nnnN { cartesian } {#1} {#2} \\l__fastset_fn_id_tl\n    \\tl_if_empty:NF \\l__fastset_fn_id_tl\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_finite_cartesian:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_finite_cartesian:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_finite\\_cartesian:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-finite.sty"
            },
            {
              "id": "set-compute-int-fastset-ineq-parse-poly-nnn-20",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ineq_parse_poly:nnN",
              "title": "Hàm lõi expl3: \\fastset_ineq_parse_poly:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-ineq.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_ineq_parse_poly:nnN #1#2#3\n  {\n    \\tl_set:Nx \\l__fastset_iq_tmpa_tl { \\tl_to_str:n {#2} }\n    \\regex_replace_all:nnN { \\s+ } { } \\l__fastset_iq_tmpa_tl\n    \\tl_set_eq:NN \\l__fastset_iq_a_tl \\c_fastset_rat_zero_tl\n    \\tl_set_eq:NN \\l__fastset_iq_b_tl \\c_fastset_rat_zero_tl\n    \\tl_set_eq:NN \\l__fastset_iq_c_tl \\c_fastset_rat_zero_tl\n    % Split on + and -",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ineq_parse_poly:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ineq_parse_poly:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ineq\\_parse\\_poly:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-ineq.sty"
            },
            {
              "id": "set-compute-int-fastset-ineq-solve-nn-22",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ineq_solve:nn",
              "title": "Hàm lõi expl3: \\fastset_ineq_solve:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-ineq.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_ineq_solve:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_iq_var_tl { x }\n    \\tl_clear:N \\l__fastset_iq_expr_tl\n    \\tl_set:Nn \\l__fastset_iq_domain_tl { R }\n    \\tl_clear:N \\l__fastset_iq_label_tl\n    \\fastset_dispatch_target_keys:nnnN { fromineq } {#1} {#2} \\l__fastset_iq_id_tl\n    \\tl_if_empty:NF \\l__fastset_iq_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ineq_solve:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ineq_solve:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ineq\\_solve:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-ineq.sty"
            },
            {
              "id": "set-compute-int-fastset-ineq-solve-to-seq-nnn-23",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ineq_solve_to_seq:nnN",
              "title": "Hàm lõi expl3: \\fastset_ineq_solve_to_seq:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-ineq.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_ineq_solve_to_seq:nnN #1#2#3\n  {\n    \\fastset_parse_ineq_expr:nnN {#1} {#2} \\l__fastset_iq_tmpa_tl\n    \\__fastset_iq_eval_ast:nVN {#1} \\l__fastset_iq_tmpa_tl \\l__fastset_iq_res_seq\n    \\fastset_real_normalize:NN \\l__fastset_iq_res_seq #3\n  }\n\\cs_generate_variant:Nn \\__fastset_iq_eval_ast:nnN { nVN }\n\\cs_generate_variant:Nn \\fastset_ineq_solve_to_seq:nnN { VVN }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ineq_solve_to_seq:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ineq_solve_to_seq:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ineq\\_solve\\_to\\_seq:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-ineq.sty"
            },
            {
              "id": "set-compute-int-fastset-logic-karnaugh-run-nn-25",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_logic_karnaugh_run:nn",
              "title": "Hàm lõi expl3: \\fastset_logic_karnaugh_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-karnaugh.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_logic_karnaugh_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_km_vars_tl\n    \\tl_clear:N \\l__fastset_km_mins_tl\n    \\tl_clear:N \\l__fastset_km_expr_tl\n    \\tl_clear:N \\l__fastset_km_label_tl\n    \\fastset_dispatch_target_keys:nnnN { logickarnaugh } {#1} {#2} \\l__fastset_km_id_tl\n    \\tl_if_empty:NF \\l__fastset_km_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_logic_karnaugh_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_logic_karnaugh_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_logic\\_karnaugh\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-karnaugh.sty"
            },
            {
              "id": "set-compute-int-fastset-tx-reset-error-26",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tx_reset_error:",
              "title": "Hàm lõi expl3: \\fastset_tx_reset_error:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tx_reset_error:\n  { \\bool_set_false:N \\l__fastset_tx_error_bool }\n\n\\cs_new_protected:Npn \\fastset_error:n #1\n  {\n    \\bool_set_true:N \\l__fastset_tx_error_bool\n    \\msg_error:nn { fastset } {#1}\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tx_reset_error:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tx_reset_error:",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tx\\_reset\\_error:}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-error-n-27",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_error:n",
              "title": "Hàm lõi expl3: \\fastset_error:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_error:n #1\n  {\n    \\bool_set_true:N \\l__fastset_tx_error_bool\n    \\msg_error:nn { fastset } {#1}\n  }\n\n\\cs_new_protected:Npn \\fastset_error:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_error:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_error:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_error:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-error-nn-28",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_error:nn",
              "title": "Hàm lõi expl3: \\fastset_error:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_error:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastset_tx_error_bool\n    \\msg_error:nnn { fastset } {#1} {#2}\n  }\n\n\\cs_new_protected:Npn \\fastset_error:nnn #1#2#3\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_error:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_error:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_error:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-error-nnn-29",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_error:nnn",
              "title": "Hàm lõi expl3: \\fastset_error:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_error:nnn #1#2#3\n  {\n    \\bool_set_true:N \\l__fastset_tx_error_bool\n    \\msg_error:nnnn { fastset } {#1} {#2} {#3}\n  }\n\n\\msg_new:nnn { fastset } { conflicting-id }\n  { Conflicting~object~ID~between~braced~argument~and~'id='~key:~'#1'. }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_error:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_error:nnn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_error:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-prng-seed-n-30",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_prng_seed:n",
              "title": "Hàm lõi expl3: \\fastset_prng_seed:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_prng_seed:n #1\n  {\n    \\int_set:Nn \\l__fastset_prng_a_int { \\int_abs:n {#1} }\n    \\int_set:Nn \\l__fastset_prng_a_int { \\int_mod:nn { \\l__fastset_prng_a_int } { 2147483646 } + 1 }\n    \\int_gset_eq:NN \\g__fastset_prng_state_int \\l__fastset_prng_a_int\n  }\n\n\\cs_new_protected:Npn \\fastset_prng_next:N #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_prng_seed:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_prng_seed:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_prng\\_seed:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-prng-next-n-31",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_prng_next:N",
              "title": "Hàm lõi expl3: \\fastset_prng_next:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_prng_next:N #1\n  {\n    % a = 48271, m = 2147483647, q = 44488, r = 3399\n    \\int_set:Nn \\l__fastset_prng_a_int { \\int_div_truncate:nn { \\g__fastset_prng_state_int } { 44488 } }\n    \\int_set:Nn \\l__fastset_prng_b_int\n      {\n        48271 * ( \\g__fastset_prng_state_int - \\l__fastset_prng_a_int * 44488 )\n        - \\l__fastset_prng_a_int * 3399",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_prng_next:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_prng_next:N",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_prng\\_next:N}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-prng-range-nn-32",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_prng_range:nN",
              "title": "Hàm lõi expl3: \\fastset_prng_range:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_prng_range:nN #1#2\n  {\n    \\fastset_prng_next:N \\l_tmpa_int\n    \\int_set:Nn #2 { \\int_mod:nn { \\l_tmpa_int - 1 } {#1} }\n  }\n\n% ============================================================================\n% 3. BigInt (Base 10^4 = 10000, representation: {<sign>}{<l0,l1,...>})",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_prng_range:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_prng_range:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_prng\\_range:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-from-int-nn-33",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_from_int:nN",
              "title": "Hàm lõi expl3: \\fastset_bigint_from_int:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_from_int:nN #1#2\n  {\n    \\int_set:Nn \\l_tmpa_int {#1}\n    \\int_compare:nNnTF { \\l_tmpa_int } = { 0 }\n      { \\tl_set_eq:NN #2 \\c_fastset_bigint_zero_tl }\n      {\n        \\int_set:Nn \\l__fastset_bi_sign_int { \\int_compare:nNnTF { \\l_tmpa_int } < { 0 } { -1 } { 1 } }\n        \\int_set:Nn \\l_tmpa_int { \\int_abs:n { \\l_tmpa_int } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_from_int:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_from_int:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_from\\_int:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-from-str-nn-34",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_from_str:nN",
              "title": "Hàm lõi expl3: \\fastset_bigint_from_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_from_str:nN #1#2\n  {\n    \\tl_set:Nx \\l__fastset_bi_tmpa_tl { \\tl_trim_spaces:n {#1} }\n    \\int_set:Nn \\l_tmpb_int { 1 }\n    \\tl_if_head_eq_charcode:VNT \\l__fastset_bi_tmpa_tl -\n      {\n        \\int_set:Nn \\l_tmpb_int { -1 }\n        \\tl_set:Nx \\l__fastset_bi_tmpa_tl { \\tl_tail:N \\l__fastset_bi_tmpa_tl }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_from_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_from_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_from\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-to-str-nn-35",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_to_str:nN",
              "title": "Hàm lõi expl3: \\fastset_bigint_to_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_to_str:nN #1#2\n  {\n    \\int_compare:nNnTF { \\__fastset_bi_sign:n {#1} } = { 0 }\n      { \\tl_set:Nn #2 { 0 } }\n      {\n        \\seq_set_from_clist:Nx \\l__fastset_bi_a_seq { \\__fastset_bi_limbs:n {#1} }\n        \\seq_reverse:N \\l__fastset_bi_a_seq\n        \\seq_pop_left:NN \\l__fastset_bi_a_seq \\l__fastset_bi_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_to_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_to_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_to\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-neg-nn-36",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_neg:nN",
              "title": "Hàm lõi expl3: \\fastset_bigint_neg:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_neg:nN #1#2\n  {\n    \\int_set:Nn \\l_tmpa_int { \\__fastset_bi_sign:n {#1} }\n    \\int_compare:nNnTF { \\l_tmpa_int } = { 0 }\n      { \\tl_set_eq:NN #2 \\c_fastset_bigint_zero_tl }\n      {\n        \\tl_set:Nx #2\n          { { \\int_eval:n { -\\l_tmpa_int } } { \\__fastset_bi_limbs:n {#1} } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_neg:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_neg:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_neg:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-cmp-nnn-37",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_cmp:nnN",
              "title": "Hàm lõi expl3: \\fastset_bigint_cmp:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_cmp:nnN #1#2#3\n  {\n    \\int_set:Nn \\l_tmpa_int { \\__fastset_bi_sign:n {#1} }\n    \\int_set:Nn \\l_tmpb_int { \\__fastset_bi_sign:n {#2} }\n    \\int_compare:nNnTF { \\l_tmpa_int } < { \\l_tmpb_int }\n      { \\int_set:Nn #3 { -1 } }\n      {\n        \\int_compare:nNnTF { \\l_tmpa_int } > { \\l_tmpb_int }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_cmp:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_cmp:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_cmp:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-add-nnn-38",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_add:nnN",
              "title": "Hàm lõi expl3: \\fastset_bigint_add:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_add:nnN #1#2#3\n  {\n    \\int_set:Nn \\l__fastset_bi_sa_int { \\__fastset_bi_sign:n {#1} }\n    \\int_set:Nn \\l__fastset_bi_sb_int { \\__fastset_bi_sign:n {#2} }\n    \\int_compare:nNnTF { \\l__fastset_bi_sa_int } = { 0 }\n      { \\tl_set:Nn #3 {#2} }\n      {\n        \\int_compare:nNnTF { \\l__fastset_bi_sb_int } = { 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_add:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_add:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_add:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-sub-nnn-39",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_sub:nnN",
              "title": "Hàm lõi expl3: \\fastset_bigint_sub:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_sub:nnN #1#2#3\n  {\n    \\fastset_bigint_neg:nN {#2} \\l__fastset_bi_tmpa_tl\n    \\fastset_bigint_add:nVN {#1} \\l__fastset_bi_tmpa_tl #3\n  }\n\n\\cs_generate_variant:Nn \\prop_get:NnN { NxN }\n\\cs_new_protected:Npn \\fastset_bigint_mul:nnN #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_sub:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_sub:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_sub:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-mul-nnn-40",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_mul:nnN",
              "title": "Hàm lõi expl3: \\fastset_bigint_mul:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_mul:nnN #1#2#3\n  {\n    \\int_set:Nn \\l_tmpa_int { \\__fastset_bi_sign:n {#1} * \\__fastset_bi_sign:n {#2} }\n    \\int_compare:nNnTF { \\l_tmpa_int } = { 0 }\n      { \\tl_set_eq:NN #3 \\c_fastset_bigint_zero_tl }\n      {\n        \\seq_set_from_clist:Nx \\l__fastset_bi_a_seq { \\__fastset_bi_limbs:n {#1} }\n        \\seq_set_from_clist:Nx \\l__fastset_bi_b_seq { \\__fastset_bi_limbs:n {#2} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_mul:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_mul:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_mul:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-mul-int-nnn-41",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_mul_int:nnN",
              "title": "Hàm lõi expl3: \\fastset_bigint_mul_int:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_mul_int:nnN #1#2#3\n  {\n    \\fastset_bigint_from_int:nN {#2} \\l__fastset_bi_tmpb_tl\n    \\fastset_bigint_mul:nVN {#1} \\l__fastset_bi_tmpb_tl #3\n  }\n\n\\cs_new_protected:Npn \\fastset_bigint_pow_two:nN #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_mul_int:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_mul_int:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_mul\\_int:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-pow-two-nn-42",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_pow_two:nN",
              "title": "Hàm lõi expl3: \\fastset_bigint_pow_two:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_pow_two:nN #1#2\n  {\n    \\tl_set_eq:NN #2 \\c_fastset_bigint_one_tl\n    \\int_step_inline:nnn { 1 } {#1}\n      { \\exp_args:NV \\fastset_bigint_mul_int:nnN #2 { 2 } #2 }\n  }\n\n% DivMod by small positive int (< 10^5): #1 / #2 -> q=#3, r=#4 (int)",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_pow_two:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_pow_two:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_pow\\_two:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-div-mod-int-nnnn-43",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_div_mod_int:nnNN",
              "title": "Hàm lõi expl3: \\fastset_bigint_div_mod_int:nnNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_div_mod_int:nnNN #1#2#3#4\n  {\n    \\int_compare:nNnTF {#2} = { 0 }\n      { \\fastset_error:nn { division-by-zero } { BigInt/int } }\n      {\n        \\int_set:Nn \\l_tmpa_int { \\__fastset_bi_sign:n {#1} }\n        \\int_compare:nNnTF { \\l_tmpa_int } = { 0 }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_div_mod_int:nnNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_div_mod_int:nnNN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_div\\_mod\\_int:nnNN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-div-mod-nnnn-44",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_div_mod:nnNN",
              "title": "Hàm lõi expl3: \\fastset_bigint_div_mod:nnNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_div_mod:nnNN #1#2#3#4\n  {\n    \\int_compare:nNnTF { \\__fastset_bi_sign:n {#2} } = { 0 }\n      { \\fastset_error:nn { division-by-zero } { BigInt/BigInt } }\n      {\n        \\int_compare:nNnTF { \\__fastset_bi_sign:n {#1} } = { 0 }\n          {\n            \\tl_set_eq:NN #3 \\c_fastset_bigint_zero_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_div_mod:nnNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_div_mod:nnNN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_div\\_mod:nnNN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-bigint-gcd-nnn-45",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_bigint_gcd:nnN",
              "title": "Hàm lõi expl3: \\fastset_bigint_gcd:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_bigint_gcd:nnN #1#2#3\n  {\n    \\tl_set:Nx \\l__fastset_gcd_a_tl\n      { \\int_compare:nNnTF { \\__fastset_bi_sign:n {#1} } = { 0 } { {0}{0} } { {1}{ \\__fastset_bi_limbs:n {#1} } } }\n    \\tl_set:Nx \\l__fastset_gcd_b_tl\n      { \\int_compare:nNnTF { \\__fastset_bi_sign:n {#2} } = { 0 } { {0}{0} } { {1}{ \\__fastset_bi_limbs:n {#2} } } }\n    \\bool_while_do:nn { \\int_compare_p:n { \\__fastset_bi_sign:V \\l__fastset_gcd_b_tl > 0 } }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_bigint_gcd:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_bigint_gcd:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_bigint\\_gcd:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-reduce-nnn-46",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_reduce:nnN",
              "title": "Hàm lõi expl3: \\fastset_rat_reduce:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_reduce:nnN #1#2#3\n  {\n    \\int_compare:nNnTF { \\__fastset_bi_sign:n {#2} } = { 0 }\n      {\n        \\fastset_error:nn { division-by-zero } { Rat }\n        \\tl_set_eq:NN #3 \\c_fastset_rat_zero_tl\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_reduce:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_reduce:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_reduce:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-from-int-nn-47",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_from_int:nN",
              "title": "Hàm lõi expl3: \\fastset_rat_from_int:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_from_int:nN #1#2\n  {\n    \\fastset_bigint_from_int:nN {#1} \\l__fastset_rat_num_tl\n    \\tl_set:Nx #2 { { \\l__fastset_rat_num_tl } { \\c_fastset_bigint_one_tl } }\n  }\n\n\\cs_new_protected:Npn \\fastset_rat_from_ints:nnN #1#2#3\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_from_int:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_from_int:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_from\\_int:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-from-ints-nnn-48",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_from_ints:nnN",
              "title": "Hàm lõi expl3: \\fastset_rat_from_ints:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_from_ints:nnN #1#2#3\n  {\n    \\fastset_bigint_from_int:nN {#1} \\l__fastset_rat_num_tl\n    \\fastset_bigint_from_int:nN {#2} \\l__fastset_rat_den_tl\n    \\fastset_rat_reduce:VVN \\l__fastset_rat_num_tl \\l__fastset_rat_den_tl #3\n  }\n\n\\cs_new_protected:Npn \\fastset_rat_from_str:nN #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_from_ints:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_from_ints:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_from\\_ints:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-from-str-nn-49",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_from_str:nN",
              "title": "Hàm lõi expl3: \\fastset_rat_from_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_from_str:nN #1#2\n  {\n    \\tl_set:Nx \\l__fastset_rat_tmpa_tl { \\tl_trim_spaces:n {#1} }\n    \\tl_if_in:NnTF \\l__fastset_rat_tmpa_tl { / }\n      {\n        \\seq_set_split:NnV \\l_tmpa_seq { / } \\l__fastset_rat_tmpa_tl\n        \\int_compare:nNnTF { \\seq_count:N \\l_tmpa_seq } = { 2 }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_from_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_from_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_from\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-neg-nn-50",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_neg:nN",
              "title": "Hàm lõi expl3: \\fastset_rat_neg:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_neg:nN #1#2\n  {\n    \\fastset_bigint_neg:xN { \\__fastset_rat_num:n {#1} } \\l__fastset_rat_num_tl\n    \\tl_set:Nx #2 { { \\l__fastset_rat_num_tl } { \\__fastset_rat_den:n {#1} } }\n  }\n\\cs_generate_variant:Nn \\fastset_rat_neg:nN { VN }\n\n\\cs_new_protected:Npn \\fastset_rat_add:nnN #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_neg:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_neg:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_neg:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-add-nnn-51",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_add:nnN",
              "title": "Hàm lõi expl3: \\fastset_rat_add:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_add:nnN #1#2#3\n  {\n    \\fastset_bigint_mul:xxN { \\__fastset_rat_num:n {#1} } { \\__fastset_rat_den:n {#2} } \\l__fastset_rat_tmpa_tl\n    \\fastset_bigint_mul:xxN { \\__fastset_rat_num:n {#2} } { \\__fastset_rat_den:n {#1} } \\l__fastset_rat_tmpb_tl\n    \\fastset_bigint_add:VVN \\l__fastset_rat_tmpa_tl \\l__fastset_rat_tmpb_tl \\l__fastset_rat_num_tl\n    \\fastset_bigint_mul:xxN { \\__fastset_rat_den:n {#1} } { \\__fastset_rat_den:n {#2} } \\l__fastset_rat_den_tl\n    \\fastset_rat_reduce:VVN \\l__fastset_rat_num_tl \\l__fastset_rat_den_tl #3\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_add:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_add:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_add:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-sub-nnn-52",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_sub:nnN",
              "title": "Hàm lõi expl3: \\fastset_rat_sub:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_sub:nnN #1#2#3\n  {\n    \\fastset_rat_neg:nN {#2} \\l__fastset_rat_sub_tl\n    \\fastset_rat_add:nVN {#1} \\l__fastset_rat_sub_tl #3\n  }\n\\cs_generate_variant:Nn \\fastset_rat_sub:nnN { VVN, xxN }\n\n\\cs_new_protected:Npn \\fastset_rat_mul:nnN #1#2#3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_sub:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_sub:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_sub:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-mul-nnn-53",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_mul:nnN",
              "title": "Hàm lõi expl3: \\fastset_rat_mul:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_mul:nnN #1#2#3\n  {\n    \\fastset_bigint_mul:xxN { \\__fastset_rat_num:n {#1} } { \\__fastset_rat_num:n {#2} } \\l__fastset_rat_num_tl\n    \\fastset_bigint_mul:xxN { \\__fastset_rat_den:n {#1} } { \\__fastset_rat_den:n {#2} } \\l__fastset_rat_den_tl\n    \\fastset_rat_reduce:VVN \\l__fastset_rat_num_tl \\l__fastset_rat_den_tl #3\n  }\n\\cs_generate_variant:Nn \\fastset_rat_mul:nnN { VVN, xxN }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_mul:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_mul:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_mul:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-div-nnn-54",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_div:nnN",
              "title": "Hàm lõi expl3: \\fastset_rat_div:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_div:nnN #1#2#3\n  {\n    \\int_compare:nNnTF { \\fastset_rat_sign:n {#2} } = { 0 }\n      {\n        \\fastset_error:nn { division-by-zero } { Rat/Rat }\n        \\tl_set_eq:NN #3 \\c_fastset_rat_zero_tl\n      }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_div:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_div:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_div:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-cmp-nnn-55",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_cmp:nnN",
              "title": "Hàm lõi expl3: \\fastset_rat_cmp:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_cmp:nnN #1#2#3\n  {\n    \\fastset_bigint_mul:xxN { \\__fastset_rat_num:n {#1} } { \\__fastset_rat_den:n {#2} } \\l__fastset_rat_tmpa_tl\n    \\fastset_bigint_mul:xxN { \\__fastset_rat_num:n {#2} } { \\__fastset_rat_den:n {#1} } \\l__fastset_rat_tmpb_tl\n    \\fastset_bigint_cmp:VVN \\l__fastset_rat_tmpa_tl \\l__fastset_rat_tmpb_tl #3\n  }\n\\cs_generate_variant:Nn \\fastset_rat_cmp:nnN { VVN }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_cmp:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_cmp:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_cmp:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-sign-n-56",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_sign:n",
              "title": "Hàm lõi expl3: \\fastset_rat_sign:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastset_rat_sign:n #1\n  { \\exp_args:Ne \\__fastset_bi_sign:n { \\__fastset_rat_num:n {#1} } }\n\\cs_generate_variant:Nn \\fastset_rat_sign:n { x }\n\n\\cs_new_protected:Npn \\fastset_rat_floor_int:nN #1#2\n  {\n    \\fastset_bigint_div_mod:xxNN\n      { \\__fastset_rat_num:n {#1} } { \\__fastset_rat_den:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_sign:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_sign:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_sign:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-floor-int-nn-57",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_floor_int:nN",
              "title": "Hàm lõi expl3: \\fastset_rat_floor_int:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_floor_int:nN #1#2\n  {\n    \\fastset_bigint_div_mod:xxNN\n      { \\__fastset_rat_num:n {#1} } { \\__fastset_rat_den:n {#1} }\n      \\l__fastset_rat_tmpa_tl \\l__fastset_rat_tmpb_tl\n    \\int_compare:nNnT { \\__fastset_bi_sign:V \\l__fastset_rat_tmpb_tl } < { 0 }\n      { \\fastset_bigint_sub:VVN \\l__fastset_rat_tmpa_tl \\c_fastset_bigint_one_tl \\l__fastset_rat_tmpa_tl }\n    \\fastset_bigint_to_str:VN \\l__fastset_rat_tmpa_tl \\l__fastset_rat_tmpb_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_floor_int:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_floor_int:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_floor\\_int:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-ceil-int-nn-58",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_ceil_int:nN",
              "title": "Hàm lõi expl3: \\fastset_rat_ceil_int:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_ceil_int:nN #1#2\n  {\n    \\fastset_bigint_div_mod:xxNN\n      { \\__fastset_rat_num:n {#1} } { \\__fastset_rat_den:n {#1} }\n      \\l__fastset_rat_tmpa_tl \\l__fastset_rat_tmpb_tl\n    \\int_compare:nNnT { \\__fastset_bi_sign:V \\l__fastset_rat_tmpb_tl } > { 0 }\n      { \\fastset_bigint_add:VVN \\l__fastset_rat_tmpa_tl \\c_fastset_bigint_one_tl \\l__fastset_rat_tmpa_tl }\n    \\fastset_bigint_to_str:VN \\l__fastset_rat_tmpa_tl \\l__fastset_rat_tmpb_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_ceil_int:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_ceil_int:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_ceil\\_int:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-rat-to-tex-nn-59",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_rat_to_tex:nN",
              "title": "Hàm lõi expl3: \\fastset_rat_to_tex:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_rat_to_tex:nN #1#2\n  {\n    \\fastset_bigint_to_str:xN { \\__fastset_rat_num:n {#1} } \\l__fastset_rat_tmpa_tl\n    \\tl_set:Nx \\l__fastset_rat_tmpb_tl { \\__fastset_rat_den:n {#1} }\n    \\tl_if_eq:NNTF \\l__fastset_rat_tmpb_tl \\c_fastset_bigint_one_tl\n      { \\tl_set_eq:NN #2 \\l__fastset_rat_tmpa_tl }\n      {\n        \\fastset_bigint_to_str:VN \\l__fastset_rat_tmpb_tl \\l__fastset_rat_tmpb_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_rat_to_tex:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_rat_to_tex:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_rat\\_to\\_tex:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-quadrad-make-nnnn-60",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_quadrad_make:nnnN",
              "title": "Hàm lõi expl3: \\fastset_quadrad_make:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_quadrad_make:nnnN #1#2#3#4\n  {\n    \\int_set:Nn \\l__fastset_qr_rad_int {#3}\n    \\tl_set:Nn \\l__fastset_qr_a_tl {#1}\n    \\tl_set:Nn \\l__fastset_qr_b_tl {#2}\n    \\bool_if:nTF\n      {\n        \\int_compare_p:n { \\l__fastset_qr_rad_int <= 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_quadrad_make:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_quadrad_make:nnnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_quadrad\\_make:nnnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-quadrad-cmp-nnn-61",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_quadrad_cmp:nnN",
              "title": "Hàm lõi expl3: \\fastset_quadrad_cmp:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_quadrad_cmp:nnN #1#2#3\n  {\n    \\fastset_rat_sub:xxN { \\__fastset_qr_a:n {#1} } { \\__fastset_qr_a:n {#2} } \\l__fastset_qr_da_tl\n    \\int_set:Nn \\l__fastset_qr_da_int { \\__fastset_qr_d:n {#1} }\n    \\int_set:Nn \\l__fastset_qr_db_int { \\__fastset_qr_d:n {#2} }\n    \\int_compare:nNnTF { \\l__fastset_qr_da_int } = { \\l__fastset_qr_db_int }\n      {\n        \\fastset_rat_sub:xxN { \\__fastset_qr_b:n {#1} } { \\__fastset_qr_b:n {#2} } \\l__fastset_qr_sa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_quadrad_cmp:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_quadrad_cmp:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_quadrad\\_cmp:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-quadrad-floor-int-nn-62",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_quadrad_floor_int:nN",
              "title": "Hàm lõi expl3: \\fastset_quadrad_floor_int:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_quadrad_floor_int:nN #1#2\n  {\n    \\int_compare:nNnTF { \\__fastset_qr_d:n {#1} } = { 0 }\n      { \\fastset_rat_floor_int:xN { \\__fastset_qr_a:n {#1} } #2 }\n      {\n        % Initial estimate via l3fp, then exact QuadRad verification\n        \\tl_set:Nx \\l__fastset_qr_sa_tl { \\__fastset_qr_a:n {#1} }\n        \\tl_set:Nx \\l__fastset_qr_sb_tl { \\__fastset_qr_b:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_quadrad_floor_int:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_quadrad_floor_int:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_quadrad\\_floor\\_int:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-quadrad-ceil-int-nn-63",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_quadrad_ceil_int:nN",
              "title": "Hàm lõi expl3: \\fastset_quadrad_ceil_int:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_quadrad_ceil_int:nN #1#2\n  {\n    \\int_compare:nNnTF { \\__fastset_qr_d:n {#1} } = { 0 }\n      { \\fastset_rat_ceil_int:xN { \\__fastset_qr_a:n {#1} } #2 }\n      {\n        \\fastset_quadrad_floor_int:nN {#1} #2\n        % Since d > 0 is square-free and b != 0, a + b\\sqrt{d} is irrational, so ceil = floor + 1\n        \\int_incr:N #2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_quadrad_ceil_int:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_quadrad_ceil_int:nN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_quadrad\\_ceil\\_int:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-ep-inf-n-64",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ep_inf:n",
              "title": "Hàm lõi expl3: \\fastset_ep_inf:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastset_ep_inf:n #1    { \\tl_item:nn {#1} { 1 } }\n\\cs_new:Npn \\fastset_ep_val:n #1    { \\tl_item:nn {#1} { 2 } }\n\\cs_new:Npn \\fastset_ep_tex:n #1    { \\tl_item:nn {#1} { 3 } }\n\\cs_new:Npn \\fastset_ep_closed:n #1 { \\tl_item:nn {#1} { 4 } }\n\n\\cs_new_protected:Npn \\fastset_ep_make:nnnnN #1#2#3#4#5\n  {\n    \\int_compare:nNnTF {#1} = { 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ep_inf:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ep_inf:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ep\\_inf:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-ep-val-n-65",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ep_val:n",
              "title": "Hàm lõi expl3: \\fastset_ep_val:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastset_ep_val:n #1    { \\tl_item:nn {#1} { 2 } }\n\\cs_new:Npn \\fastset_ep_tex:n #1    { \\tl_item:nn {#1} { 3 } }\n\\cs_new:Npn \\fastset_ep_closed:n #1 { \\tl_item:nn {#1} { 4 } }\n\n\\cs_new_protected:Npn \\fastset_ep_make:nnnnN #1#2#3#4#5\n  {\n    \\int_compare:nNnTF {#1} = { 0 }\n      { \\tl_set:Nx #5 { {0}{#2}{\\exp_not:n {#3}}{#4} } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ep_val:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ep_val:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ep\\_val:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-ep-tex-n-66",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ep_tex:n",
              "title": "Hàm lõi expl3: \\fastset_ep_tex:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastset_ep_tex:n #1    { \\tl_item:nn {#1} { 3 } }\n\\cs_new:Npn \\fastset_ep_closed:n #1 { \\tl_item:nn {#1} { 4 } }\n\n\\cs_new_protected:Npn \\fastset_ep_make:nnnnN #1#2#3#4#5\n  {\n    \\int_compare:nNnTF {#1} = { 0 }\n      { \\tl_set:Nx #5 { {0}{#2}{\\exp_not:n {#3}}{#4} } }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ep_tex:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ep_tex:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ep\\_tex:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-ep-closed-n-67",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ep_closed:n",
              "title": "Hàm lõi expl3: \\fastset_ep_closed:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastset_ep_closed:n #1 { \\tl_item:nn {#1} { 4 } }\n\n\\cs_new_protected:Npn \\fastset_ep_make:nnnnN #1#2#3#4#5\n  {\n    \\int_compare:nNnTF {#1} = { 0 }\n      { \\tl_set:Nx #5 { {0}{#2}{\\exp_not:n {#3}}{#4} } }\n      {\n        \\tl_set:Nx #5",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ep_closed:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ep_closed:n",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ep\\_closed:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-ep-make-nnnnn-68",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_ep_make:nnnnN",
              "title": "Hàm lõi expl3: \\fastset_ep_make:nnnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_ep_make:nnnnN #1#2#3#4#5\n  {\n    \\int_compare:nNnTF {#1} = { 0 }\n      { \\tl_set:Nx #5 { {0}{#2}{\\exp_not:n {#3}}{#4} } }\n      {\n        \\tl_set:Nx #5\n          {\n            { \\int_compare:nNnTF {#1} < { 0 } { -1 } { 1 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_ep_make:nnnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_ep_make:nnnnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_ep\\_make:nnnnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-raise-msg-nn-69",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_raise_msg:nn",
              "title": "Hàm lõi expl3: \\fastset_raise_msg:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_raise_msg:nn #1#2\n  {\n    \\str_case:VnF \\g__fastset_on_error_tl\n      {\n        { silent }  { }\n        { warning } { \\msg_warning:nnn { fastset } { #1 } { #2 } }\n      }\n      { \\fastset_error:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_raise_msg:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_raise_msg:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_raise\\_msg:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-raise-msg-nnn-70",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_raise_msg:nnn",
              "title": "Hàm lõi expl3: \\fastset_raise_msg:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_raise_msg:nnn #1#2#3\n  {\n    \\str_case:VnF \\g__fastset_on_error_tl\n      {\n        { silent }  { }\n        { warning } { \\msg_warning:nnnn { fastset } { #1 } { #2 } { #3 } }\n      }\n      { \\fastset_error:nnn { #1 } { #2 } { #3 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_raise_msg:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_raise_msg:nnn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_raise\\_msg:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-ver-code-w-72",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_ver_code:w",
              "title": "Hàm lõi expl3: \\__fastset_ver_code:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastset_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fastset_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_ver_code:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_ver_code:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_ver\\_code:w}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-require-version-n-73",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_require_version:n",
              "title": "Hàm lõi expl3: \\__fastset_require_version:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 1 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0.0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_require_version:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_require_version:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_require\\_version:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-setup-restore-nnn-74",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_setup_restore:nnn",
              "title": "Hàm lõi expl3: \\__fastset_setup_restore:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fastset_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fastset_locale_tl { #2 }\n    \\tl_gset:Nn \\g__fastset_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__fastset_setup_restore_pack:n #1\n  { \\__fastset_setup_restore:nnn #1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_setup_restore:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_setup_restore:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_setup\\_restore:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-setup-restore-pack-n-75",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_setup_restore_pack:n",
              "title": "Hàm lõi expl3: \\__fastset_setup_restore_pack:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_setup_restore_pack:n #1\n  { \\__fastset_setup_restore:nnn #1 }\n\\cs_generate_variant:Nn \\__fastset_setup_restore_pack:n { V }\n\n\\NewDocumentCommand \\SetSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__fastset_setup_stack_seq\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_setup_restore_pack:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_setup_restore_pack:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_setup\\_restore\\_pack:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-int-fastset-logic-expr-run-nn-77",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_logic_expr_run:nn",
              "title": "Hàm lõi expl3: \\fastset_logic_expr_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-logic.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_logic_expr_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_lg_expr_tl\n    \\tl_clear:N \\l__fastset_lg_vars_tl\n    \\bool_set_false:N \\l__fastset_lg_nf_bool\n    \\tl_clear:N \\l__fastset_lg_label_tl\n    \\fastset_dispatch_target_keys:nnnN { logicexpr } {#1} {#2} \\l__fastset_lg_id_tl\n    \\tl_if_empty:NF \\l__fastset_lg_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_logic_expr_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_logic_expr_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_logic\\_expr\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-int-fastset-logic-equiv-run-nn-79",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_logic_equiv_run:nn",
              "title": "Hàm lõi expl3: \\fastset_logic_equiv_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-logic.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_logic_equiv_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_lg_lhs_tl\n    \\tl_clear:N \\l__fastset_lg_rhs_tl\n    \\tl_set:Nn \\l__fastset_lg_mode_tl { equiv }\n    \\tl_clear:N \\l__fastset_lg_prem_tl\n    \\tl_clear:N \\l__fastset_lg_conc_tl\n    \\tl_clear:N \\l__fastset_lg_vars_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_logic_equiv_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_logic_equiv_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_logic\\_equiv\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-int-fastset-lg-push-not-nn-80",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_lg_push_not:nN",
              "title": "Hàm lõi expl3: \\__fastset_lg_push_not:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-logic.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_lg_push_not:nN #1#2\n  {\n    \\group_begin:\n    \\tl_set:Nx \\l__fastset_lg_tmpa_tl { \\tl_item:nn {#1} { 1 } }\n    \\str_case:Vn \\l__fastset_lg_tmpa_tl\n      {\n        { var }\n          { \\tl_set:Nx \\l__fastset_lg_tmpb_tl { {not}{#1} } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_lg_push_not:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_lg_push_not:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_lg\\_push\\_not:nN}",
              "exampleCaption": "Định nghĩa tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-int-fastset-logic-transform-run-nn-82",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_logic_transform_run:nn",
              "title": "Hàm lõi expl3: \\fastset_logic_transform_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-logic.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_logic_transform_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_lg_expr_tl\n    \\tl_set:Nn \\l__fastset_lg_op_tl { demorgan }\n    \\tl_clear:N \\l__fastset_lg_vars_tl\n    \\tl_clear:N \\l__fastset_lg_label_tl\n    \\fastset_dispatch_target_keys:nnnN { logictransform } {#1} {#2} \\l__fastset_lg_id_tl\n    \\tl_if_empty:NF \\l__fastset_lg_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_logic_transform_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_logic_transform_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_logic\\_transform\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-logic.sty"
            },
            {
              "id": "set-compute-int-fastset-param-new-nn-84",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_param_new:nn",
              "title": "Hàm lõi expl3: \\fastset_param_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-param.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_param_new:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_pm_param_tl { m }\n    \\tl_clear:N \\l__fastset_pm_expr_tl\n    \\tl_set:Nn \\l__fastset_pm_reqne_tl { true }\n    \\fastset_dispatch_target_keys:nnnN { paraminterval } {#1} {#2} \\l__fastset_pm_id_tl\n    \\tl_if_empty:NF \\l__fastset_pm_id_tl\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_param_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_param_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_param\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-param.sty"
            },
            {
              "id": "set-compute-int-fastset-param-solve-nn-86",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_param_solve:nn",
              "title": "Hàm lõi expl3: \\fastset_param_solve:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-param.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_param_solve:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_pm_cond_tl\n    \\tl_set:Nn \\l__fastset_pm_dom_tl { R }\n    \\fastset_dispatch_target_keys:nnnN { paramcond } {#1} {#2} \\l__fastset_pm_id_tl\n    \\tl_if_empty:NF \\l__fastset_pm_id_tl\n      {\n        \\fastset_parse_interval_expr:VN \\l__fastset_pm_dom_tl \\l__fastset_pm_seqa",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_param_solve:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_param_solve:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_param\\_solve:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-param.sty"
            },
            {
              "id": "set-compute-int-fastset-dispatch-target-keys-nnnn-87",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_dispatch_target_keys:nnnN",
              "title": "Hàm lõi expl3: \\fastset_dispatch_target_keys:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-parser.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_dispatch_target_keys:nnnN #1#2#3#4\n  {\n    \\tl_clear:N \\l__fastset_key_id_tl\n    \\tl_if_blank:nF {#3}\n      { \\keys_set:nn { fastset / #1 } {#3} }\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n {#2} }\n    \\tl_set:Nx \\l_tmpb_tl { \\tl_trim_spaces:V \\l__fastset_key_id_tl }\n    \\tl_if_empty:NTF \\l_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_dispatch_target_keys:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_dispatch_target_keys:nnnN",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_dispatch\\_target\\_keys:nnnN}",
              "exampleCaption": "Định nghĩa tại src/fastset-parser.sty"
            },
            {
              "id": "set-compute-int-fastset-logic-quant-run-nn-89",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_logic_quant_run:nn",
              "title": "Hàm lõi expl3: \\fastset_logic_quant_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-quantifier.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_logic_quant_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_qt_quant_tl { forall }\n    \\tl_set:Nn \\l__fastset_qt_var_tl { x }\n    \\tl_set:Nn \\l__fastset_qt_dom_tl { R }\n    \\tl_clear:N \\l__fastset_qt_pred_tl\n    \\tl_clear:N \\l__fastset_qt_label_tl\n    \\fastset_dispatch_target_keys:nnnN { logicquant } {#1} {#2} \\l__fastset_qt_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_logic_quant_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_logic_quant_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_logic\\_quant\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-quantifier.sty"
            },
            {
              "id": "set-compute-int-fastset-real-new-nn-91",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_real_new:nn",
              "title": "Hàm lõi expl3: \\fastset_real_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-real.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_real_new:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_real_expr_tl\n    \\tl_set:Nn \\l__fastset_real_sep_tl { semicolon }\n    \\tl_clear:N \\l__fastset_real_label_tl\n    \\fastset_dispatch_target_keys:nnnN { real } {#1} {#2} \\l__fastset_real_id_tl\n    \\tl_if_empty:NF \\l__fastset_real_id_tl\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_real_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_real_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_real\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-real.sty"
            },
            {
              "id": "set-compute-int-fastset-eval-run-nn-93",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_eval_run:nn",
              "title": "Hàm lõi expl3: \\fastset_eval_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-real.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_eval_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_real_expr_tl\n    \\tl_clear:N \\l__fastset_eval_univ_tl\n    \\tl_clear:N \\l__fastset_real_label_tl\n    \\tl_clear:N \\l__fastset_eval_domain_tl\n    \\fastset_dispatch_target_keys:nnnN { eval } {#1} {#2} \\l__fastset_real_id_tl\n    \\tl_if_empty:NF \\l__fastset_real_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_eval_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_eval_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_eval\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-real.sty"
            },
            {
              "id": "set-compute-int-fastset-relation-check-nn-95",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_relation_check:nn",
              "title": "Hàm lõi expl3: \\fastset_relation_check:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-real.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_relation_check:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_rel_type_tl { subset }\n    \\tl_clear:N \\l__fastset_rel_first_tl\n    \\tl_clear:N \\l__fastset_rel_second_tl\n    \\fastset_dispatch_target_keys:nnnN { relation } {#1} {#2} \\l__fastset_real_id_tl\n    \\tl_if_empty:NF \\l__fastset_real_id_tl\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_relation_check:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_relation_check:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_relation\\_check:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-real.sty"
            },
            {
              "id": "set-compute-int-fastset-store-drop-id-n-96",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_store_drop_id:n",
              "title": "Hàm lõi expl3: \\__fastset_store_drop_id:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_store_drop_id:n #1\n  {\n    \\prop_if_exist:cT { g__fastset_obj_#1_prop }\n      {\n        \\prop_map_inline:cn { g__fastset_obj_#1_prop }\n          {\n            \\cs_if_exist:cT { g__fastset_val_#1_##1_tl }\n              { \\tl_gset:cn { g__fastset_val_#1_##1_tl } { na } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_store_drop_id:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_store_drop_id:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_store\\_drop\\_id:n}",
              "exampleCaption": "Định nghĩa tại src/fastset-store.sty"
            },
            {
              "id": "set-compute-int-fastset-venn-build-nn-99",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_venn_build:nn",
              "title": "Hàm lõi expl3: \\__fastset_venn_build:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-venn.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_venn_build:nn #1#2\n  {\n    \\group_begin:\n    \\tl_clear:N \\l__fastset_venn_sets_tl\n    \\tl_clear:N \\l__fastset_venn_univ_tl\n    \\fastset_dispatch_target_keys:nnnN { venn } { #1 } { #2 } \\l__fastset_venn_target_tl\n    \\seq_set_from_clist:NV \\l__fastset_venn_sets_seq \\l__fastset_venn_sets_tl\n    \\int_set:Nn \\l__fastset_venn_n_int { \\seq_count:N \\l__fastset_venn_sets_seq }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_venn_build:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_venn_build:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_venn\\_build:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-venn.sty"
            },
            {
              "id": "set-compute-int-fastset-venn-count-build-nn-100",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_venn_count_build:nn",
              "title": "Hàm lõi expl3: \\__fastset_venn_count_build:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastset-venn.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_venn_count_build:nn #1#2\n  {\n    \\group_begin:\n    \\tl_set:Nn \\l__fastset_venn_mode_tl { exact }\n    \\tl_clear:N \\l__fastset_venn_univ_tl\n    \\tl_clear:N \\l__fastset_venn_sets_tl\n    \\tl_clear:N \\l__fastset_venn_labels_tl\n    \\tl_clear:N \\l__fastset_venn_counts_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_venn_count_build:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_venn_count_build:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_venn\\_count\\_build:nn}",
              "exampleCaption": "Định nghĩa tại src/fastset-venn.sty"
            },
            {
              "id": "set-compute-int-fastset-format-short-answer-run-nn-102",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_format_short_answer_run:nn",
              "title": "Hàm lõi expl3: \\fastset_format_short_answer_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_format_short_answer_run:nn #1#2\n  {\n    \\tl_set:Nx \\l__fastset_ex_val_tl { \\tl_trim_spaces:n {#1} }\n    \\tl_clear:N \\l__fastset_ex_target_tl\n    \\int_set:Nn \\l__fastset_ex_dec_int { 2 }\n    \\tl_set:Nn \\l__fastset_ex_sep_tl { , }\n    \\tl_if_empty:nF {#2}\n      { \\keys_set:nn { fastset / shortanswer } {#2} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_format_short_answer_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_format_short_answer_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_format\\_short\\_answer\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-int-fastset-ex-get-bank-nnn-103",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_ex_get_bank:nnN",
              "title": "Hàm lõi expl3: \\__fastset_ex_get_bank:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_ex_get_bank:nnN #1#2#3\n  {\n    \\seq_clear:N #3\n    \\str_case:nn {#1}\n      {\n        { real }\n          {\n            \\int_case:nn {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_ex_get_bank:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_ex_get_bank:nnN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_ex\\_get\\_bank:nnN}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-int-fastset-build-tf-run-nn-105",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_build_tf_run:nn",
              "title": "Hàm lõi expl3: \\fastset_build_tf_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_build_tf_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_ex_topic_tl { mixed }\n    \\int_set:Nn \\l__fastset_ex_seed_int { 1 }\n    \\tl_clear:N \\l__fastset_ex_tmpa_tl\n    \\fastset_dispatch_target_keys:nnnN { buildtf } {#1} {#2} \\l__fastset_ex_id_tl\n    \\tl_if_empty:NF \\l__fastset_ex_id_tl\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_build_tf_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_build_tf_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_build\\_tf\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-int-fastset-print-tf-run-nn-107",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_print_tf_run:nn",
              "title": "Hàm lõi expl3: \\fastset_print_tf_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_print_tf_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_ex_mode_tl { student }\n    \\tl_set:Nn \\l__fastset_ex_layout_tl { 1col }\n    \\fastset_dispatch_target_keys:nnnN { printtf } {#1} {#2} \\l__fastset_ex_id_tl\n    \\tl_if_empty:NF \\l__fastset_ex_id_tl\n      {\n        \\fastset_store_exists:VTF \\l__fastset_ex_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_print_tf_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_print_tf_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_print\\_tf\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-int-fastset-print-steps-run-nn-109",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_print_steps_run:nn",
              "title": "Hàm lõi expl3: \\fastset_print_steps_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_print_steps_run:nn #1#2\n  {\n    \\fastset_dispatch_target_keys:nnnN { printsteps } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl\n      {\n        \\__fastset_tb_require_id:VTF \\l__fastset_tb_id_tl\n          {\n            \\fastset_store_get:VnN \\l__fastset_tb_id_tl { kind } \\l__fastset_tb_kind_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_print_steps_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_print_steps_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_print\\_steps\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-print-venn-report-run-nn-111",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_print_venn_report_run:nn",
              "title": "Hàm lõi expl3: \\fastset_print_venn_report_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_print_venn_report_run:nn #1#2\n  {\n    \\fastset_dispatch_target_keys:nnnN { printvenn } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl\n      {\n        \\__fastset_tb_require_id:VTF \\l__fastset_tb_id_tl\n          {\n            \\fastset_store_get:VnN \\l__fastset_tb_id_tl { mode } \\l__fastset_tb_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_print_venn_report_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_print_venn_report_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_print\\_venn\\_report\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-print-elements-run-nn-113",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_print_elements_run:nn",
              "title": "Hàm lõi expl3: \\fastset_print_elements_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_print_elements_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_tb_sep_tl { ;~ }\n    \\fastset_dispatch_target_keys:nnnN { printelems } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl\n      {\n        \\__fastset_tb_require_id:VTF \\l__fastset_tb_id_tl\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_print_elements_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_print_elements_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_print\\_elements\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-print-between-run-nn-115",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_print_between_run:nn",
              "title": "Hàm lõi expl3: \\fastset_print_between_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_print_between_run:nn #1#2\n  {\n    \\int_set:Nn \\l__fastset_tb_max_int { 16 }\n    \\fastset_dispatch_target_keys:nnnN { printbetween } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl\n      {\n        \\__fastset_tb_require_id:VTF \\l__fastset_tb_id_tl\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_print_between_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_print_between_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_print\\_between\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-print-truth-table-run-nn-117",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_print_truth_table_run:nn",
              "title": "Hàm lõi expl3: \\fastset_print_truth_table_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_print_truth_table_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_tb_style_tl { ds }\n    \\fastset_dispatch_target_keys:nnnN { printtruthtable } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl\n      {\n        \\__fastset_tb_require_id:VTF \\l__fastset_tb_id_tl\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_print_truth_table_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_print_truth_table_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_print\\_truth\\_table\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-logic-explain-run-nn-119",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_logic_explain_run:nn",
              "title": "Hàm lõi expl3: \\fastset_logic_explain_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_logic_explain_run:nn #1#2\n  {\n    \\fastset_dispatch_target_keys:nnnN { logicexplain } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl\n      {\n        \\__fastset_tb_require_id:VTF \\l__fastset_tb_id_tl\n          {\n            \\fastset_store_get:VnN \\l__fastset_tb_id_tl { kind } \\l__fastset_tb_kind_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_logic_explain_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_logic_explain_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_logic\\_explain\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-numline-run-nn-121",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_numline_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_numline_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_numline_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_tk_scale_tl { rank }\n    \\tl_set:Nn \\l__fastset_tk_bstyle_tl { vn }\n    \\bool_set_true:N \\l__fastset_tk_stagger_bool\n    \\bool_set_true:N \\l__fastset_tk_discard_bool\n    \\fp_set:Nn \\l__fastset_tk_w_fp { 10 }\n    \\tl_clear:N \\l__fastset_tk_theme_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_numline_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_numline_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_numline\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-compare-run-nn-123",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_compare_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_compare_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_compare_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_tk_bstyle_tl { vn }\n    \\tl_set:Nn \\l__fastset_tk_step_tl { none }\n    \\fp_set:Nn \\l__fastset_tk_w_fp { 10 }\n    \\fp_set:Nn \\l__fastset_tk_gap_fp { 1.1 }\n    \\tl_clear:N \\l__fastset_tk_theme_tl\n    \\tl_clear:N \\l__fastset_tk_bg_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_compare_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_compare_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_compare\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-hier-run-nn-125",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_hier_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_hier_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_hier_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_tk_samples_tl { 3, 0, -2, 1/2, sqrt(2) }\n    \\fp_set:Nn \\l__fastset_tk_w_fp { 9 }\n    \\tl_clear:N \\l__fastset_tk_theme_tl\n    \\tl_clear:N \\l__fastset_tk_bg_tl\n    \\tl_if_empty:nF {#1} { \\tl_set:Nn \\l__fastset_tk_samples_tl {#1} }\n    \\tl_if_empty:nF {#2} { \\keys_set:nn { fastset / tikzhier } {#2} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_hier_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_hier_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_hier\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-venn-run-nn-127",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_venn_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_venn_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_venn_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_tk_shade_tl\n    \\bool_set_true:N \\l__fastset_tk_counts_bool\n    \\fp_set:Nn \\l__fastset_tk_rad_fp { 1.45 }\n    \\tl_clear:N \\l__fastset_tk_theme_tl\n    \\tl_clear:N \\l__fastset_tk_bg_tl\n    \\fastset_dispatch_target_keys:nnnN { tikzvenn } {#1} {#2} \\l__fastset_tk_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_venn_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_venn_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_venn\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-hasse-run-nn-129",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_hasse_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_hasse_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_hasse_run:nn #1#2\n  {\n    \\fp_set:Nn \\l__fastset_tk_w_fp { 1.6 }\n    \\fp_set:Nn \\l__fastset_tk_gap_fp { 1.1 }\n    \\tl_clear:N \\l__fastset_tk_theme_tl\n    \\tl_clear:N \\l__fastset_tk_bg_tl\n    \\fastset_dispatch_target_keys:nnnN { tikzhasse } {#1} {#2} \\l__fastset_tk_id_tl\n    \\tl_if_empty:NF \\l__fastset_tk_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_hasse_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_hasse_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_hasse\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-cart-run-nn-131",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_cart_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_cart_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_cart_run:nn #1#2\n  {\n    \\fp_set:Nn \\l__fastset_tk_cell_fp { 0.85 }\n    \\tl_clear:N \\l__fastset_tk_theme_tl\n    \\tl_clear:N \\l__fastset_tk_bg_tl\n    \\fastset_dispatch_target_keys:nnnN { tikzcart } {#1} {#2} \\l__fastset_tk_id_tl\n    \\tl_if_empty:NF \\l__fastset_tk_id_tl\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_cart_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_cart_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_cart\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-karnaugh-run-nn-133",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_karnaugh_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_karnaugh_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_karnaugh_run:nn #1#2\n  {\n    \\fp_set:Nn \\l__fastset_tk_cell_fp { 0.85 }\n    \\tl_clear:N \\l__fastset_tk_theme_tl\n    \\tl_clear:N \\l__fastset_tk_bg_tl\n    \\fastset_dispatch_target_keys:nnnN { tikzkmap } {#1} {#2} \\l__fastset_tk_id_tl\n    \\tl_if_empty:NF \\l__fastset_tk_id_tl\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_karnaugh_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_karnaugh_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_karnaugh\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-export-run-nn-135",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_export_run:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_export_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_export_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_tk_prefix_tl { fs_ }\n    \\fp_set:Nn \\l__fastset_tk_w_fp { 10 }\n    \\fastset_dispatch_target_keys:nnnN { tikzexport } {#1} {#2} \\l__fastset_tk_id_tl\n    \\tl_if_empty:NF \\l__fastset_tk_id_tl\n      {\n        \\fastset_store_exists:VTF \\l__fastset_tk_id_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_export_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_export_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_export\\_run:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-int-fastset-tikz-apply-preset-nn-136",
              "groupId": "set-compute-internal-expl3",
              "name": "\\fastset_tikz_apply_preset:nn",
              "title": "Hàm lõi expl3: \\fastset_tikz_apply_preset:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastset_tikz_apply_preset:nn #1#2\n  {\n    % #1 = theme name, #2 = explicit bg override (empty = use theme default)\n    \\tl_set:Nn \\l__fastset_th_cur_tl {#1}\n    \\bool_set_false:N \\l__fastset_th_dark_bool\n    \\tl_set:Nn \\l__fastset_th_bg_tl { white }\n    \\str_case:nnF {#1}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastset_tikz_apply_preset:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastset_tikz_apply_preset:nn",
              "previewLatex": "\\texttt{\\textbackslash fastset\\_tikz\\_apply\\_preset:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-themes.code.tex"
            },
            {
              "id": "set-compute-int-fastset-tikz-theme-define-nn-138",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_tikz_theme_define:nn",
              "title": "Hàm lõi expl3: \\__fastset_tikz_theme_define:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_tikz_theme_define:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_thd_name_tl {#1}\n    \\tl_set:Nn \\l__fastset_thd_parent_tl { sgk-vietnam }\n    \\tl_clear:N \\l__fastset_thd_bg_tl\n    \\tl_clear:N \\l__fastset_thd_dark_tl\n    \\tl_clear:N \\l__fastset_thd_pri_tl\n    \\tl_clear:N \\l__fastset_thd_sec_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_tikz_theme_define:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_tikz_theme_define:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_tikz\\_theme\\_define:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-themes.code.tex"
            },
            {
              "id": "set-compute-int-fastset-tikz-theme-use-n-139",
              "groupId": "set-compute-internal-expl3",
              "name": "\\__fastset_tikz_theme_use:n",
              "title": "Hàm lõi expl3: \\__fastset_tikz_theme_use:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastset-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastset_tikz_theme_use:n #1\n  {\n    \\tl_gset:Nn \\g__fastset_th_default_tl {#1}\n    \\fastset_tikz_apply_preset:nn {#1} { }\n  }\n\n% --- Canonical Theme API (design-013, design-015, design-016) ---\n\\NewDocumentCommand \\SetTheme { s m }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastset_tikz_theme_use:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastset_tikz_theme_use:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastset\\_tikz\\_theme\\_use:n}",
              "exampleCaption": "Định nghĩa tại drivers/fastset-tikz-themes.code.tex"
            }
          ]
        },
        {
          "id": "set-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fastset.sty.",
          "commands": [
            {
              "id": "set-compute-key-fastset-print-3",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / print",
              "title": "Không gian khóa l3keys: fastset / print",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / print trong src/fastset-access.sty.",
              "definition": "\\keys_define:nn { fastset / print }\n  {\n    id  .tl_set:N  = \\l__fastset_key_id_tl,\n    fmt .choices:nn = { auto, tex, interval, set, raw }\n      { \\tl_set_eq:NN \\l__fastset_print_fmt_tl \\l_keys_choice_tl },\n    fmt .initial:n = auto,\n    sep .choices:nn = { semicolon, comma }\n      { \\tl_set_eq:NN \\l__fastset_print_sep_tl \\l_keys_choice_tl },\n    sep .initial:n = semicolon,\n    unknown .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / print } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / print } { }",
              "previewLatex": "\\texttt{fastset / print}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-access.sty"
            },
            {
              "id": "set-compute-key-fastset-get-6",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / get",
              "title": "Không gian khóa l3keys: fastset / get",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / get trong src/fastset-access.sty.",
              "definition": "\\keys_define:nn { fastset / get }\n  {\n    id   .tl_set:N = \\l__fastset_key_id_tl,\n    into .tl_set:N = \\l__fastset_get_into_tl,\n    unknown .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_access_get:nn #1#2\n  {\n    \\tl_clear:N \\l__fastset_key_id_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / get } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / get } { }",
              "previewLatex": "\\texttt{fastset / get}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-access.sty"
            },
            {
              "id": "set-compute-key-fastset-logiccond-8",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / logiccond",
              "title": "Không gian khóa l3keys: fastset / logiccond",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / logiccond trong src/fastset-condition.sty.",
              "definition": "\\keys_define:nn { fastset / logiccond }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    p       .tl_set:N = \\l__fastset_cd_p_tl,\n    q       .tl_set:N = \\l__fastset_cd_q_tl,\n    var     .tl_set:N = \\l__fastset_cd_var_tl,\n    domain  .tl_set:N = \\l__fastset_cd_dom_tl,\n    label   .tl_set:N = \\l__fastset_cd_label_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / logiccond } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / logiccond } { }",
              "previewLatex": "\\texttt{fastset / logiccond}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-condition.sty"
            },
            {
              "id": "set-compute-key-fastset-finite-11",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / finite",
              "title": "Không gian khóa l3keys: fastset / finite",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / finite trong src/fastset-finite.sty.",
              "definition": "\\keys_define:nn { fastset / finite }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl,\n    elements .tl_set:N = \\l__fastset_fn_elems_tl,\n    rule     .tl_set:N = \\l__fastset_fn_rule_tl,\n    sort     .tl_set:N = \\l__fastset_fn_sort_tl,\n    label    .tl_set:N = \\l__fastset_fn_label_tl,\n    unknown  .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / finite } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / finite } { }",
              "previewLatex": "\\texttt{fastset / finite}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-finite.sty"
            },
            {
              "id": "set-compute-key-fastset-powerset-14",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / powerset",
              "title": "Không gian khóa l3keys: fastset / powerset",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / powerset trong src/fastset-finite.sty.",
              "definition": "\\keys_define:nn { fastset / powerset }\n  {\n    id          .tl_set:N = \\l__fastset_key_id_tl,\n    of          .tl_set:N = \\l__fastset_ps_of_tl,\n    size        .tl_set:N = \\l__fastset_ps_size_tl,\n    proper-only .tl_set:N = \\l__fastset_ps_proper_tl,\n    include     .tl_set:N = \\l__fastset_ps_inc_tl,\n    exclude     .tl_set:N = \\l__fastset_ps_exc_tl,\n    unknown     .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / powerset } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / powerset } { }",
              "previewLatex": "\\texttt{fastset / powerset}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-finite.sty"
            },
            {
              "id": "set-compute-key-fastset-between-16",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / between",
              "title": "Không gian khóa l3keys: fastset / between",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / between trong src/fastset-finite.sty.",
              "definition": "\\keys_define:nn { fastset / between }\n  {\n    id           .tl_set:N = \\l__fastset_key_id_tl,\n    lower        .tl_set:N = \\l__fastset_bt_low_tl,\n    upper        .tl_set:N = \\l__fastset_bt_upp_tl,\n    size         .tl_set:N = \\l__fastset_bt_size_tl,\n    strict-lower .tl_set:N = \\l__fastset_bt_slow_tl,\n    strict-upper .tl_set:N = \\l__fastset_bt_supp_tl,\n    unknown      .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / between } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / between } { }",
              "previewLatex": "\\texttt{fastset / between}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-finite.sty"
            },
            {
              "id": "set-compute-key-fastset-cartesian-18",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / cartesian",
              "title": "Không gian khóa l3keys: fastset / cartesian",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / cartesian trong src/fastset-finite.sty.",
              "definition": "\\keys_define:nn { fastset / cartesian }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl,\n    first    .tl_set:N = \\l__fastset_ct_first_tl,\n    second   .tl_set:N = \\l__fastset_ct_second_tl,\n    relation .tl_set:N = \\l__fastset_ct_rel_tl,\n    unknown  .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\__fastset_ct_test_pair:nnnN #1#2#3#4",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / cartesian } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / cartesian } { }",
              "previewLatex": "\\texttt{fastset / cartesian}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-finite.sty"
            },
            {
              "id": "set-compute-key-fastset-fromineq-21",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / fromineq",
              "title": "Không gian khóa l3keys: fastset / fromineq",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / fromineq trong src/fastset-ineq.sty.",
              "definition": "\\keys_define:nn { fastset / fromineq }\n  {\n    id     .tl_set:N = \\l__fastset_key_id_tl,\n    var    .tl_set:N = \\l__fastset_iq_var_tl,\n    expr   .tl_set:N = \\l__fastset_iq_expr_tl,\n    domain .tl_set:N = \\l__fastset_iq_domain_tl,\n    label  .tl_set:N = \\l__fastset_iq_label_tl,\n    unknown .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / fromineq } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / fromineq } { }",
              "previewLatex": "\\texttt{fastset / fromineq}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-ineq.sty"
            },
            {
              "id": "set-compute-key-fastset-logickarnaugh-24",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / logickarnaugh",
              "title": "Không gian khóa l3keys: fastset / logickarnaugh",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / logickarnaugh trong src/fastset-karnaugh.sty.",
              "definition": "\\keys_define:nn { fastset / logickarnaugh }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl,\n    vars     .tl_set:N = \\l__fastset_km_vars_tl,\n    minterms .tl_set:N = \\l__fastset_km_mins_tl,\n    expr     .tl_set:N = \\l__fastset_km_expr_tl,\n    label    .tl_set:N = \\l__fastset_km_label_tl,\n    unknown  .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / logickarnaugh } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / logickarnaugh } { }",
              "previewLatex": "\\texttt{fastset / logickarnaugh}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-karnaugh.sty"
            },
            {
              "id": "set-compute-key-fastset-setup-71",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / setup",
              "title": "Không gian khóa l3keys: fastset / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / setup trong src/fastset-kernel.sty.",
              "definition": "\\keys_define:nn { fastset / setup }\n  {\n    on-error .choices:nn = { error, warning, silent }\n      { \\tl_gset:NV \\g__fastset_on_error_tl \\l_keys_choice_tl },\n    locale .tl_gset:N = \\g__fastset_locale_tl,\n    backend .choices:nn = { exact, fp }\n      { \\tl_gset:NV \\g__fastset_backend_tl \\l_keys_choice_tl },\n    unknown .code:n = { }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / setup } { }",
              "previewLatex": "\\texttt{fastset / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-kernel.sty"
            },
            {
              "id": "set-compute-key-fastset-logicexpr-76",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / logicexpr",
              "title": "Không gian khóa l3keys: fastset / logicexpr",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / logicexpr trong src/fastset-logic.sty.",
              "definition": "\\keys_define:nn { fastset / logicexpr }\n  {\n    id           .tl_set:N   = \\l__fastset_key_id_tl,\n    expr         .tl_set:N   = \\l__fastset_lg_expr_tl,\n    vars         .tl_set:N   = \\l__fastset_lg_vars_tl,\n    normal-forms .bool_set:N = \\l__fastset_lg_nf_bool,\n    label        .tl_set:N   = \\l__fastset_lg_label_tl,\n    unknown      .code:n     = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / logicexpr } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / logicexpr } { }",
              "previewLatex": "\\texttt{fastset / logicexpr}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-logic.sty"
            },
            {
              "id": "set-compute-key-fastset-logicequiv-78",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / logicequiv",
              "title": "Không gian khóa l3keys: fastset / logicequiv",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / logicequiv trong src/fastset-logic.sty.",
              "definition": "\\keys_define:nn { fastset / logicequiv }\n  {\n    id         .tl_set:N = \\l__fastset_key_id_tl,\n    lhs        .tl_set:N = \\l__fastset_lg_lhs_tl,\n    rhs        .tl_set:N = \\l__fastset_lg_rhs_tl,\n    mode       .tl_set:N = \\l__fastset_lg_mode_tl,\n    premises   .tl_set:N = \\l__fastset_lg_prem_tl,\n    conclusion .tl_set:N = \\l__fastset_lg_conc_tl,\n    vars       .tl_set:N = \\l__fastset_lg_vars_tl,\n    label      .tl_set:N = \\l__fastset_lg_label_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / logicequiv } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / logicequiv } { }",
              "previewLatex": "\\texttt{fastset / logicequiv}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-logic.sty"
            },
            {
              "id": "set-compute-key-fastset-logictransform-81",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / logictransform",
              "title": "Không gian khóa l3keys: fastset / logictransform",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / logictransform trong src/fastset-logic.sty.",
              "definition": "\\keys_define:nn { fastset / logictransform }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    expr    .tl_set:N = \\l__fastset_lg_expr_tl,\n    op      .tl_set:N = \\l__fastset_lg_op_tl,\n    vars    .tl_set:N = \\l__fastset_lg_vars_tl,\n    label   .tl_set:N = \\l__fastset_lg_label_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / logictransform } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / logictransform } { }",
              "previewLatex": "\\texttt{fastset / logictransform}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-logic.sty"
            },
            {
              "id": "set-compute-key-fastset-paraminterval-83",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / paraminterval",
              "title": "Không gian khóa l3keys: fastset / paraminterval",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / paraminterval trong src/fastset-param.sty.",
              "definition": "\\keys_define:nn { fastset / paraminterval }\n  {\n    id               .tl_set:N = \\l__fastset_key_id_tl,\n    param            .tl_set:N = \\l__fastset_pm_param_tl,\n    expr             .tl_set:N = \\l__fastset_pm_expr_tl,\n    require-nonempty .tl_set:N = \\l__fastset_pm_reqne_tl,\n    unknown          .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\tl_new:N \\l__fastset_pm_lbr_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / paraminterval } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / paraminterval } { }",
              "previewLatex": "\\texttt{fastset / paraminterval}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-param.sty"
            },
            {
              "id": "set-compute-key-fastset-paramcond-85",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / paramcond",
              "title": "Không gian khóa l3keys: fastset / paramcond",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / paramcond trong src/fastset-param.sty.",
              "definition": "\\keys_define:nn { fastset / paramcond }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl,\n    cond     .tl_set:N = \\l__fastset_pm_cond_tl,\n    domain-m .tl_set:N = \\l__fastset_pm_dom_tl,\n    unknown  .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n% Load parametric endpoints (from param-interval or fixed real-set single interval)\n\\cs_new_protected:Npn \\__fastset_pm_load_pair:nNNN #1#2#3#4",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / paramcond } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / paramcond } { }",
              "previewLatex": "\\texttt{fastset / paramcond}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-param.sty"
            },
            {
              "id": "set-compute-key-fastset-logicquant-88",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / logicquant",
              "title": "Không gian khóa l3keys: fastset / logicquant",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / logicquant trong src/fastset-quantifier.sty.",
              "definition": "\\keys_define:nn { fastset / logicquant }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    quant   .tl_set:N = \\l__fastset_qt_quant_tl,\n    var     .tl_set:N = \\l__fastset_qt_var_tl,\n    domain  .tl_set:N = \\l__fastset_qt_dom_tl,\n    pred    .tl_set:N = \\l__fastset_qt_pred_tl,\n    label   .tl_set:N = \\l__fastset_qt_label_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / logicquant } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / logicquant } { }",
              "previewLatex": "\\texttt{fastset / logicquant}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-quantifier.sty"
            },
            {
              "id": "set-compute-key-fastset-real-90",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / real",
              "title": "Không gian khóa l3keys: fastset / real",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / real trong src/fastset-real.sty.",
              "definition": "\\keys_define:nn { fastset / real }\n  {\n    id    .tl_set:N = \\l__fastset_key_id_tl,\n    expr  .tl_set:N = \\l__fastset_real_expr_tl,\n    sep   .tl_set:N = \\l__fastset_real_sep_tl,\n    label .tl_set:N = \\l__fastset_real_label_tl,\n    unknown .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_real_new:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / real } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / real } { }",
              "previewLatex": "\\texttt{fastset / real}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-real.sty"
            },
            {
              "id": "set-compute-key-fastset-eval-92",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / eval",
              "title": "Không gian khóa l3keys: fastset / eval",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / eval trong src/fastset-real.sty.",
              "definition": "\\keys_define:nn { fastset / eval }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl,\n    expr     .tl_set:N = \\l__fastset_real_expr_tl,\n    universe .tl_set:N = \\l__fastset_eval_univ_tl,\n    label    .tl_set:N = \\l__fastset_real_label_tl,\n    unknown  .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n% Evaluate Set AST #1 -> seq #2 (or sets \\l__fastset_eval_domain_tl if Z/N/N* encountered)",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / eval } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / eval } { }",
              "previewLatex": "\\texttt{fastset / eval}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-real.sty"
            },
            {
              "id": "set-compute-key-fastset-relation-94",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / relation",
              "title": "Không gian khóa l3keys: fastset / relation",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / relation trong src/fastset-real.sty.",
              "definition": "\\keys_define:nn { fastset / relation }\n  {\n    id     .tl_set:N = \\l__fastset_key_id_tl,\n    type   .tl_set:N = \\l__fastset_rel_type_tl,\n    first  .tl_set:N = \\l__fastset_rel_first_tl,\n    second .tl_set:N = \\l__fastset_rel_second_tl,\n    unknown .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_relation_check:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / relation } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / relation } { }",
              "previewLatex": "\\texttt{fastset / relation}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-real.sty"
            },
            {
              "id": "set-compute-key-fastset-venn-97",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / venn",
              "title": "Không gian khóa l3keys: fastset / venn",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / venn trong src/fastset-venn.sty.",
              "definition": "\\keys_define:nn { fastset / venn }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl ,\n    sets     .tl_set:N = \\l__fastset_venn_sets_tl ,\n    sets     .initial:n = {} ,\n    universe .tl_set:N = \\l__fastset_venn_univ_tl ,\n    universe .initial:n = {} ,\n    unknown  .code:n = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } } ,\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / venn } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / venn } { }",
              "previewLatex": "\\texttt{fastset / venn}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-venn.sty"
            },
            {
              "id": "set-compute-key-fastset-venn-count-98",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / venn_count",
              "title": "Không gian khóa l3keys: fastset / venn_count",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / venn_count trong src/fastset-venn.sty.",
              "definition": "\\keys_define:nn { fastset / venn_count }\n  {\n    id       .tl_set:N = \\l__fastset_key_id_tl ,\n    mode     .tl_set:N = \\l__fastset_venn_mode_tl ,\n    mode     .initial:n = { exact } ,\n    universe .tl_set:N = \\l__fastset_venn_univ_tl ,\n    universe .initial:n = {} ,\n    sets     .tl_set:N = \\l__fastset_venn_sets_tl ,\n    sets     .initial:n = {} ,\n    labels   .tl_set:N = \\l__fastset_venn_labels_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / venn_count } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / venn_count } { }",
              "previewLatex": "\\texttt{fastset / venn\\_count}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastset-venn.sty"
            },
            {
              "id": "set-compute-key-fastset-shortanswer-101",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / shortanswer",
              "title": "Không gian khóa l3keys: fastset / shortanswer",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / shortanswer trong drivers/fastset-exam.sty.",
              "definition": "\\keys_define:nn { fastset / shortanswer }\n  {\n    id       .tl_set:N  = \\l__fastset_key_id_tl,\n    val      .tl_set:N  = \\l__fastset_ex_val_tl,\n    target   .tl_set:N  = \\l__fastset_ex_target_tl,\n    decimals .int_set:N = \\l__fastset_ex_dec_int,\n    sep      .tl_set:N  = \\l__fastset_ex_sep_tl,\n    unknown  .code:n    = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / shortanswer } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / shortanswer } { }",
              "previewLatex": "\\texttt{fastset / shortanswer}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-key-fastset-buildtf-104",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / buildtf",
              "title": "Không gian khóa l3keys: fastset / buildtf",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / buildtf trong drivers/fastset-exam.sty.",
              "definition": "\\keys_define:nn { fastset / buildtf }\n  {\n    id      .tl_set:N  = \\l__fastset_key_id_tl,\n    topic   .tl_set:N  = \\l__fastset_ex_topic_tl,\n    seed    .int_set:N = \\l__fastset_ex_seed_int,\n    label   .tl_set:N  = \\l__fastset_ex_tmpa_tl,\n    unknown .code:n    = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_build_tf_run:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / buildtf } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / buildtf } { }",
              "previewLatex": "\\texttt{fastset / buildtf}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-key-fastset-printtf-106",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / printtf",
              "title": "Không gian khóa l3keys: fastset / printtf",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / printtf trong drivers/fastset-exam.sty.",
              "definition": "\\keys_define:nn { fastset / printtf }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    mode    .tl_set:N = \\l__fastset_ex_mode_tl,\n    layout  .tl_set:N = \\l__fastset_ex_layout_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new:Npn \\__fastset_ex_letter:n #1\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / printtf } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / printtf } { }",
              "previewLatex": "\\texttt{fastset / printtf}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-exam.sty"
            },
            {
              "id": "set-compute-key-fastset-printsteps-108",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / printsteps",
              "title": "Không gian khóa l3keys: fastset / printsteps",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / printsteps trong drivers/fastset-table-driver.sty.",
              "definition": "\\keys_define:nn { fastset / printsteps }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_print_steps_run:nn #1#2\n  {\n    \\fastset_dispatch_target_keys:nnnN { printsteps } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / printsteps } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / printsteps } { }",
              "previewLatex": "\\texttt{fastset / printsteps}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-printvenn-110",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / printvenn",
              "title": "Không gian khóa l3keys: fastset / printvenn",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / printvenn trong drivers/fastset-table-driver.sty.",
              "definition": "\\keys_define:nn { fastset / printvenn }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_print_venn_report_run:nn #1#2\n  {\n    \\fastset_dispatch_target_keys:nnnN { printvenn } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / printvenn } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / printvenn } { }",
              "previewLatex": "\\texttt{fastset / printvenn}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-printelems-112",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / printelems",
              "title": "Không gian khóa l3keys: fastset / printelems",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / printelems trong drivers/fastset-table-driver.sty.",
              "definition": "\\keys_define:nn { fastset / printelems }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    sep     .tl_set:N = \\l__fastset_tb_sep_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_print_elements_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastset_tb_sep_tl { ;~ }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / printelems } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / printelems } { }",
              "previewLatex": "\\texttt{fastset / printelems}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-printbetween-114",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / printbetween",
              "title": "Không gian khóa l3keys: fastset / printbetween",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / printbetween trong drivers/fastset-table-driver.sty.",
              "definition": "\\keys_define:nn { fastset / printbetween }\n  {\n    id        .tl_set:N  = \\l__fastset_key_id_tl,\n    max-items .int_set:N = \\l__fastset_tb_max_int,\n    unknown   .code:n    = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_print_between_run:nn #1#2\n  {\n    \\int_set:Nn \\l__fastset_tb_max_int { 16 }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / printbetween } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / printbetween } { }",
              "previewLatex": "\\texttt{fastset / printbetween}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-printtruthtable-116",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / printtruthtable",
              "title": "Không gian khóa l3keys: fastset / printtruthtable",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / printtruthtable trong drivers/fastset-table-driver.sty.",
              "definition": "\\keys_define:nn { fastset / printtruthtable }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    labels  .tl_set:N = \\l__fastset_tb_style_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new:Npn \\__fastset_tb_truth_sym:n #1\n  {\n    \\str_if_eq:nnTF {#1} { 1 }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / printtruthtable } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / printtruthtable } { }",
              "previewLatex": "\\texttt{fastset / printtruthtable}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-logicexplain-118",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / logicexplain",
              "title": "Không gian khóa l3keys: fastset / logicexplain",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / logicexplain trong drivers/fastset-table-driver.sty.",
              "definition": "\\keys_define:nn { fastset / logicexplain }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_logic_explain_run:nn #1#2\n  {\n    \\fastset_dispatch_target_keys:nnnN { logicexplain } {#1} {#2} \\l__fastset_tb_id_tl\n    \\tl_if_empty:NF \\l__fastset_tb_id_tl",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / logicexplain } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / logicexplain } { }",
              "previewLatex": "\\texttt{fastset / logicexplain}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-table-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikznumline-120",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikznumline",
              "title": "Không gian khóa l3keys: fastset / tikznumline",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikznumline trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikznumline }\n  {\n    id             .tl_set:N   = \\l__fastset_key_id_tl,\n    scale-mode     .tl_set:N   = \\l__fastset_tk_scale_tl,\n    bracket-style  .tl_set:N   = \\l__fastset_tk_bstyle_tl,\n    stagger-labels .bool_set:N = \\l__fastset_tk_stagger_bool,\n    show-discard   .bool_set:N = \\l__fastset_tk_discard_bool,\n    width          .fp_set:N   = \\l__fastset_tk_w_fp,\n    theme          .tl_set:N   = \\l__fastset_tk_theme_tl,\n    bg             .tl_set:N   = \\l__fastset_tk_bg_tl,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikznumline } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikznumline } { }",
              "previewLatex": "\\texttt{fastset / tikznumline}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikzcompare-122",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikzcompare",
              "title": "Không gian khóa l3keys: fastset / tikzcompare",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikzcompare trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikzcompare }\n  {\n    id            .tl_set:N = \\l__fastset_key_id_tl,\n    bracket-style .tl_set:N = \\l__fastset_tk_bstyle_tl,\n    step          .tl_set:N = \\l__fastset_tk_step_tl,\n    width         .fp_set:N = \\l__fastset_tk_w_fp,\n    row-gap       .fp_set:N = \\l__fastset_tk_gap_fp,\n    theme         .tl_set:N = \\l__fastset_tk_theme_tl,\n    bg            .tl_set:N = \\l__fastset_tk_bg_tl,\n    unknown       .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikzcompare } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikzcompare } { }",
              "previewLatex": "\\texttt{fastset / tikzcompare}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikzhier-124",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikzhier",
              "title": "Không gian khóa l3keys: fastset / tikzhier",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikzhier trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikzhier }\n  {\n    samples .tl_set:N = \\l__fastset_tk_samples_tl,\n    width   .fp_set:N = \\l__fastset_tk_w_fp,\n    theme   .tl_set:N = \\l__fastset_tk_theme_tl,\n    bg      .tl_set:N = \\l__fastset_tk_bg_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\__fastset_tk_classify_num:nN #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikzhier } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikzhier } { }",
              "previewLatex": "\\texttt{fastset / tikzhier}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikzvenn-126",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikzvenn",
              "title": "Không gian khóa l3keys: fastset / tikzvenn",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikzvenn trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikzvenn }\n  {\n    id          .tl_set:N   = \\l__fastset_key_id_tl,\n    shade       .tl_set:N   = \\l__fastset_tk_shade_tl,\n    show-counts .bool_set:N = \\l__fastset_tk_counts_bool,\n    radius      .fp_set:N   = \\l__fastset_tk_rad_fp,\n    theme       .tl_set:N   = \\l__fastset_tk_theme_tl,\n    bg          .tl_set:N   = \\l__fastset_tk_bg_tl,\n    unknown     .code:n     = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikzvenn } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikzvenn } { }",
              "previewLatex": "\\texttt{fastset / tikzvenn}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikzhasse-128",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikzhasse",
              "title": "Không gian khóa l3keys: fastset / tikzhasse",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikzhasse trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikzhasse }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    xgap    .fp_set:N = \\l__fastset_tk_w_fp,\n    ygap    .fp_set:N = \\l__fastset_tk_gap_fp,\n    theme   .tl_set:N = \\l__fastset_tk_theme_tl,\n    bg      .tl_set:N = \\l__fastset_tk_bg_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikzhasse } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikzhasse } { }",
              "previewLatex": "\\texttt{fastset / tikzhasse}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikzcart-130",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikzcart",
              "title": "Không gian khóa l3keys: fastset / tikzcart",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikzcart trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikzcart }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    step    .fp_set:N = \\l__fastset_tk_cell_fp,\n    theme   .tl_set:N = \\l__fastset_tk_theme_tl,\n    bg      .tl_set:N = \\l__fastset_tk_bg_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_tikz_cart_run:nn #1#2",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikzcart } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikzcart } { }",
              "previewLatex": "\\texttt{fastset / tikzcart}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikzkmap-132",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikzkmap",
              "title": "Không gian khóa l3keys: fastset / tikzkmap",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikzkmap trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikzkmap }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    cell    .fp_set:N = \\l__fastset_tk_cell_fp,\n    theme   .tl_set:N = \\l__fastset_tk_theme_tl,\n    bg      .tl_set:N = \\l__fastset_tk_bg_tl,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n% Gray code order for 2 bits: 0->0(00), 1->1(01), 2->3(11), 3->2(10)",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikzkmap } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikzkmap } { }",
              "previewLatex": "\\texttt{fastset / tikzkmap}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikzexport-134",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikzexport",
              "title": "Không gian khóa l3keys: fastset / tikzexport",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikzexport trong drivers/fastset-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastset / tikzexport }\n  {\n    id      .tl_set:N = \\l__fastset_key_id_tl,\n    prefix  .tl_set:N = \\l__fastset_tk_prefix_tl,\n    width   .fp_set:N = \\l__fastset_tk_w_fp,\n    unknown .code:n   = { \\fastset_error:nn { unknown-key } { \\l_keys_key_str } }\n  }\n\n\\cs_new_protected:Npn \\fastset_tikz_export_run:nn #1#2\n  {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikzexport } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikzexport } { }",
              "previewLatex": "\\texttt{fastset / tikzexport}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-driver.sty"
            },
            {
              "id": "set-compute-key-fastset-tikztheme-137",
              "groupId": "set-compute-internal-keys",
              "name": "fastset / tikztheme",
              "title": "Không gian khóa l3keys: fastset / tikztheme",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastset / tikztheme trong drivers/fastset-tikz-themes.code.tex.",
              "definition": "\\keys_define:nn { fastset / tikztheme }\n  {\n    parent     .tl_set:N = \\l__fastset_thd_parent_tl,\n    bg         .tl_set:N = \\l__fastset_thd_bg_tl,\n    dark-theme .tl_set:N = \\l__fastset_thd_dark_tl,\n    primary    .tl_set:N = \\l__fastset_thd_pri_tl,\n    secondary  .tl_set:N = \\l__fastset_thd_sec_tl,\n    accent     .tl_set:N = \\l__fastset_thd_acc_tl,\n    text       .tl_set:N = \\l__fastset_thd_txt_tl,\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastset / tikztheme } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastset / tikztheme } { }",
              "previewLatex": "\\texttt{fastset / tikztheme}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastset-tikz-themes.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
