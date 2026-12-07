import type { LatexLibrary } from '../../types/latex';

export const trigComputeLibrary: LatexLibrary = {
  "id": "trig-compute",
  "name": "TrigCompute · Lượng giác",
  "packageTag": "fasttrig.sty",
  "description": "Giá trị lượng giác chính xác, rút gọn biểu thức, phương trình/bất phương trình lượng giác, giải tam giác và vòng tròn lượng giác.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 53 lệnh công khai của TrigCompute (fasttrig.sty).",
      "groups": [
        {
          "id": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigversion-10",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigVersion",
              "title": "TrigVersion (src/fasttrig-kernel.sty)",
              "summary": "Trả về chuỗi phiên bản gói hiện tại (3.0.0).",
              "definition": "\\NewExpandableDocumentCommand \\TrigVersion { } { 3.0.0 }\n\\NewExpandableDocumentCommand \\TrigVersionDate { } { 2026-11-23 }\n\n\\cs_new:Npn \\__fasttrig_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fasttrig_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_ver_code:w",
                  "targetId": "trig-compute-int-fasttrig-ver-code-w-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fasttrig_require_version:n",
                  "targetId": "trig-compute-int-fasttrig-require-version-n-71",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{fasttrig}: \\textbf{\\TrigVersion}",
              "previewLatex": "\\texttt{\\textbackslash TrigVersion}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-cmd-trigversiondate-11",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigVersionDate",
              "title": "TrigVersionDate (src/fasttrig-kernel.sty)",
              "summary": "Trả về ngày phát hành phiên bản gói (2026-11-23).",
              "definition": "\\NewExpandableDocumentCommand \\TrigVersionDate { } { 2026-11-23 }\n\n\\cs_new:Npn \\__fasttrig_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fasttrig_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigVersionDate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_ver_code:w",
                  "targetId": "trig-compute-int-fasttrig-ver-code-w-70",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fasttrig_require_version:n",
                  "targetId": "trig-compute-int-fasttrig-require-version-n-71",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{fasttrig}: \\textbf{\\TrigVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash TrigVersionDate}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-cmd-trigrequireversion-12",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigRequireVersion",
              "title": "TrigRequireVersion (src/fasttrig-kernel.sty)",
              "summary": "Kiểm tra phiên bản tối thiểu, phát lỗi version-too-old nếu cũ hơn.",
              "definition": "\\NewDocumentCommand \\TrigRequireVersion { m }\n  { \\__fasttrig_require_version:n { #1 } }\n\n\\NewDocumentCommand \\TrigSetup { m }\n  { \\keys_set:nn { fasttrig / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__fasttrig_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fasttrig_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fasttrig_locale_tl { #2 }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_require_version:n",
                  "targetId": "trig-compute-int-fasttrig-require-version-n-71",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fasttrig_setup_restore:nnn",
                  "targetId": "trig-compute-int-fasttrig-setup-restore-nnn-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigRequireVersion{3.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{3.0.0}: đạt (hiện tại \\textbf{\\TrigVersion}).",
              "previewLatex": "\\texttt{\\textbackslash TrigRequireVersion}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-cmd-trigsetup-13",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigSetup",
              "title": "TrigSetup (src/fasttrig-kernel.sty)",
              "summary": "Thiết lập cấu hình toàn cục (on-error, locale, backend).",
              "definition": "\\NewDocumentCommand \\TrigSetup { m }\n  { \\keys_set:nn { fasttrig / setup } { #1 } }\n\n\\cs_new_protected:Npn \\__fasttrig_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fasttrig_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fasttrig_locale_tl { #2 }\n    \\tl_gset:Nn \\g__fasttrig_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__fasttrig_setup_restore_pack:n #1",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigSetup."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_setup_restore:nnn",
                  "targetId": "trig-compute-int-fasttrig-setup-restore-nnn-72",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fasttrig_setup_restore_pack:n",
                  "targetId": "trig-compute-int-fasttrig-setup-restore-pack-n-73",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSetup{on-error=warning, locale=vi, backend=exact}\n\\TrigAngle{angA}[angle={30deg}]\nGiá trị sin: $\\TrigVal{angA.sin}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigSetup}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-cmd-trigsetuppush-14",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigSetupPush",
              "title": "TrigSetupPush (src/fasttrig-kernel.sty)",
              "summary": "Lưu trạng thái cấu hình \\TrigSetup hiện tại lên ngăn xếp.",
              "definition": "\\NewDocumentCommand \\TrigSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__fasttrig_setup_stack_seq\n      {\n        { \\exp_not:V \\g__fasttrig_on_error_tl }\n        { \\exp_not:V \\g__fasttrig_locale_tl }\n        { \\exp_not:V \\g__fasttrig_backend_tl }\n      }\n  }\n\\NewDocumentCommand \\TrigSetupPop { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigSetupPush",
                "parameters": []
              },
              "exampleCode": "\\TrigSetupPush\n\\TrigSetup{on-error=silent, locale=en}\n\\TrigSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{TrigSetup}.",
              "previewLatex": "\\texttt{\\textbackslash TrigSetupPush}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-cmd-trigsetuppop-15",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigSetupPop",
              "title": "TrigSetupPop (src/fasttrig-kernel.sty)",
              "summary": "Khôi phục trạng thái cấu hình \\TrigSetup từ đỉnh ngăn xếp.",
              "definition": "\\NewDocumentCommand \\TrigSetupPop { }\n  {\n    \\seq_gpop_right:NNT \\g__fasttrig_setup_stack_seq \\l_tmpa_tl\n      { \\__fasttrig_setup_restore_pack:V \\l_tmpa_tl }\n  }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigSetupPop."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigSetupPop",
                "parameters": []
              },
              "exampleCode": "\\TrigSetupPush\n\\TrigSetup{locale=en}\n\\TrigSetupPop\nNgăn xếp cấu hình \\texttt{TrigSetup} đã được khôi phục.",
              "previewLatex": "\\texttt{\\textbackslash TrigSetupPop}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-cmd-trigclearworkspace-22",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigClearWorkspace",
              "title": "TrigClearWorkspace (src/fasttrig-store.sty)",
              "summary": "Xóa toàn bộ đối tượng đã đăng ký trong phiên làm việc hiện tại.",
              "definition": "\\NewDocumentCommand \\TrigClearWorkspace { }\n  {\n    \\seq_map_inline:Nn \\g__fasttrig_scope_ids_seq\n      { \\__fasttrig_store_drop_id:n { ##1 } }\n    \\prop_gclear:N \\g__fasttrig_registry_prop\n    \\seq_gclear:N \\g__fasttrig_scope_ids_seq\n    \\seq_gclear:N \\g__fasttrig_scope_marks_seq\n  }\n\n\\NewDocumentCommand \\TrigScopeBegin { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigClearWorkspace."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_store_drop_id:n",
                  "targetId": "trig-compute-int-fasttrig-store-drop-id-n-86",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\TrigAngle{angA}[angle={30deg}]\n\\TrigClearWorkspace\nĐã xóa sạch toàn bộ bảng đối tượng \\texttt{TrigCompute}.",
              "previewLatex": "\\texttt{\\textbackslash TrigClearWorkspace}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-store.sty"
            },
            {
              "id": "trig-compute-cmd-trigscopebegin-23",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigScopeBegin",
              "title": "TrigScopeBegin (src/fasttrig-store.sty)",
              "summary": "Mở phạm vi đối tượng cục bộ.",
              "definition": "\\NewDocumentCommand \\TrigScopeBegin { }\n  {\n    \\seq_gput_right:Nx \\g__fasttrig_scope_marks_seq\n      { \\int_eval:n { \\seq_count:N \\g__fasttrig_scope_ids_seq } }\n  }\n\n\\NewDocumentCommand \\TrigScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__fasttrig_scope_marks_seq \\l_tmpa_tl\n      {",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigScopeBegin."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\TrigScopeBegin\n\\TrigAngle{tmpA}[angle={45deg}]\nTrong phạm vi: $\\cos(45^\\circ) = \\TrigVal{tmpA.cos}$.\n\\TrigScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash TrigScopeBegin}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-store.sty"
            },
            {
              "id": "trig-compute-cmd-trigscopeend-24",
              "groupId": "trig-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\TrigScopeEnd",
              "title": "TrigScopeEnd (src/fasttrig-store.sty)",
              "summary": "Đóng phạm vi và dọn các đối tượng được tạo kể từ \\TrigScopeBegin.",
              "definition": "\\NewDocumentCommand \\TrigScopeEnd { }\n  {\n    \\seq_gpop_right:NNT \\g__fasttrig_scope_marks_seq \\l_tmpa_tl\n      {\n        \\int_while_do:nNnn\n          { \\seq_count:N \\g__fasttrig_scope_ids_seq } > { \\l_tmpa_tl }\n          {\n            \\seq_gpop_right:NNT \\g__fasttrig_scope_ids_seq \\l_tmpb_tl\n              { \\__fasttrig_store_drop_id:V \\l_tmpb_tl }\n          }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigScopeEnd."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\TrigScopeBegin\n\\TrigAngle{tmpA}[angle={45deg}]\n\\TrigScopeEnd\nĐã giải phóng đối tượng tạm trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash TrigScopeEnd}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-store.sty"
            }
          ]
        },
        {
          "id": "trig-compute-grp-2-goc-bien-doi-kiem-chung-luong-giac",
          "name": "2. Góc, Biến đổi & Kiểm chứng Lượng giác",
          "description": "Nhóm lệnh 2. Góc, Biến đổi & Kiểm chứng Lượng giác thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigangle-4",
              "groupId": "trig-compute-grp-2-goc-bien-doi-kiem-chung-luong-giac",
              "name": "\\TrigAngle",
              "title": "TrigAngle (src/fasttrig-angle.sty)",
              "summary": "Khởi tạo đối tượng góc, tính giá trị lượng giác chính xác, góc chính và số vòng quay.",
              "definition": "\\NewDocumentCommand \\TrigAngle { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigAngle } \\fasttrig_angle_new:nn }\n\n% =============================================================================\n% 3. \\TrigConvert\n% =============================================================================\n\n\\str_new:N \\l__fasttrig_cv_id_str\n\\str_new:N \\l__fasttrig_cv_angle_str\n\\str_new:N \\l__fasttrig_cv_to_str",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigAngle."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_angle_new:nn",
                  "targetId": "trig-compute-int-fasttrig-angle-new-nn-9",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigAngle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigAngle{a1}[angle={15deg}]\nĐổi sang radian: $\\TrigVal{a1.rad_tex}$, giá trị $\\sin = \\TrigVal{a1.sin}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigAngle}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-cmd-trigconvert-5",
              "groupId": "trig-compute-grp-2-goc-bien-doi-kiem-chung-luong-giac",
              "name": "\\TrigConvert",
              "title": "TrigConvert (src/fasttrig-angle.sty)",
              "summary": "Chuyển đổi tương hỗ giữa radian, độ thập phân và độ-phút-giây (DMS).",
              "definition": "\\NewDocumentCommand \\TrigConvert { m O{} }\n  { \\fasttrig_angle_convert:nn { #1 } { #2 } }\n\n% =============================================================================\n% 4. \\TrigFromValue{<id>}[ given={sin=3/5}, quadrant=2, range={(pi/2,pi)}, var=a, eval={...} ]\n% =============================================================================\n\n\\str_new:N \\l__fasttrig_fv_given_str\n\\str_new:N \\l__fasttrig_fv_quad_str\n\\str_new:N \\l__fasttrig_fv_range_str",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigConvert."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_angle_convert:nn",
                  "targetId": "trig-compute-int-fasttrig-angle-convert-nn-11",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigConvert{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigConvert{cv1}[angle={150deg}, to=rad]\nKết quả quy đổi: $150^\\circ = \\TrigVal{cv1.rad_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigConvert}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-cmd-trigfromvalue-6",
              "groupId": "trig-compute-grp-2-goc-bien-doi-kiem-chung-luong-giac",
              "name": "\\TrigFromValue",
              "title": "TrigFromValue (src/fasttrig-angle.sty)",
              "summary": "Tính các giá trị lượng giác còn lại khi biết một giá trị lượng giác và góc phần tư/miền.",
              "definition": "\\NewDocumentCommand \\TrigFromValue { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigFromValue } \\fasttrig_angle_from_value:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigFromValue."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_angle_from_value:nn",
                  "targetId": "trig-compute-int-fasttrig-angle-from-value-nn-13",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigFromValue{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigFromValue{fv1}[given={sin=3/5}, quadrant=2, var=a, eval={sin(2*a)}]\nVới $\\sin a = \\tfrac{3}{5}$ (góc phần tư II): $\\sin 2a = \\TrigVal{fv1.eval_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigFromValue}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-cmd-trigreduce-25",
              "groupId": "trig-compute-grp-2-goc-bien-doi-kiem-chung-luong-giac",
              "name": "\\TrigReduce",
              "title": "TrigReduce (src/fasttrig-transform.sty)",
              "summary": "Rút gọn biểu thức lượng giác chứa các cung góc liên quan ($k\\pi, k\\frac{\\pi}{2}$).",
              "definition": "\\NewDocumentCommand \\TrigReduce { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigReduce } \\fasttrig_reduce_run:nn }\n\n% =============================================================================\n% 2. \\TrigIdentity{<id>}[ op=..., expr={...}, target=sin|cos ]\n% =============================================================================\n\n\\str_new:N \\l__fasttrig_id_op_str\n\\str_new:N \\l__fasttrig_id_expr_str\n\\str_new:N \\l__fasttrig_id_target_str",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigReduce."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_reduce_run:nn",
                  "targetId": "trig-compute-int-fasttrig-reduce-run-nn-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigReduce{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigReduce{rd1}[expr={sin(pi/2 + x) + cos(pi - x) - tan(3*pi - x)}, var=x]\nBiểu thức rút gọn: $\\TrigVal{rd1.result_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigReduce}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-transform.sty"
            },
            {
              "id": "trig-compute-cmd-trigidentity-26",
              "groupId": "trig-compute-grp-2-goc-bien-doi-kiem-chung-luong-giac",
              "name": "\\TrigIdentity",
              "title": "TrigIdentity (src/fasttrig-transform.sty)",
              "summary": "Áp dụng 6 nhóm hằng đẳng thức lượng giác (hòa âm, tích thành tổng, tổng thành tích,...).",
              "definition": "\\NewDocumentCommand \\TrigIdentity { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigIdentity } \\fasttrig_identity_run:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigIdentity."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_identity_run:nn",
                  "targetId": "trig-compute-int-fasttrig-identity-run-nn-90",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigIdentity{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigIdentity{id1}[op=harmonic, expr={sin(x) + sqrt(3)*cos(x)}]\nBiến đổi điều hòa: $\\TrigVal{id1.result_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigIdentity}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-transform.sty"
            },
            {
              "id": "trig-compute-cmd-trigverify-28",
              "groupId": "trig-compute-grp-2-goc-bien-doi-kiem-chung-luong-giac",
              "name": "\\TrigVerify",
              "title": "TrigVerify (src/fasttrig-verify.sty)",
              "summary": "Tự động kiểm chứng đẳng thức lượng giác tổng quát hoặc trong tam giác và tìm phản ví dụ.",
              "definition": "\\NewDocumentCommand \\TrigVerify { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigVerify } \\fasttrig_verify_run:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigVerify."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_verify_run:nn",
                  "targetId": "trig-compute-int-fasttrig-verify-run-nn-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigVerify{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigVerify{vf1}[lhs={sin(2*x)/(1 + cos(2*x))}, rhs={tan(x)}, var=x]\nTrạng thái kiểm chứng đồng nhất thức: \\texttt{\\TrigVal{vf1.verified}}.",
              "previewLatex": "\\texttt{\\textbackslash TrigVerify}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-verify.sty"
            }
          ]
        },
        {
          "id": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
          "name": "3. Họ nghiệm, Phương trình, Bất phương trình & Tham số",
          "description": "Nhóm lệnh 3. Họ nghiệm, Phương trình, Bất phương trình & Tham số thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigsolveeq-7",
              "groupId": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
              "name": "\\TrigSolveEq",
              "title": "TrigSolveEq (src/fasttrig-equation.sty)",
              "summary": "Giải 6 lớp phương trình lượng giác, tự động kết hợp và rút gọn họ nghiệm trên đường tròn.",
              "definition": "\\NewDocumentCommand \\TrigSolveEq { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigSolveEq } \\fasttrig_eq_solve:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigSolveEq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_eq_solve:nn",
                  "targetId": "trig-compute-int-fasttrig-eq-solve-nn-15",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigSolveEq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eqS}[expr={cos(3*x) = 0}, var=x]\n\\TrigPrintSolutions{eqS}",
              "previewLatex": "\\texttt{\\textbackslash TrigSolveEq}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-equation.sty"
            },
            {
              "id": "trig-compute-cmd-trigsolveineq-9",
              "groupId": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
              "name": "\\TrigSolveIneq",
              "title": "TrigSolveIneq (src/fasttrig-inequality.sty)",
              "summary": "Giải bất phương trình lượng giác cơ bản, biểu diễn tập nghiệm dạng hợp cung trên $[0, 2\\pi)$.",
              "definition": "\\NewDocumentCommand \\TrigSolveIneq { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigSolveIneq } \\fasttrig_ineq_solve:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigSolveIneq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_ineq_solve:nn",
                  "targetId": "trig-compute-int-fasttrig-ineq-solve-nn-19",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigSolveIneq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveIneq{iq1}[expr={sin(x) > 1/2}, var=x]\nTập nghiệm BPT: $\\TrigVal{iq1.tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigSolveIneq}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-inequality.sty"
            },
            {
              "id": "trig-compute-cmd-trigparameq-17",
              "groupId": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
              "name": "\\TrigParamEq",
              "title": "TrigParamEq (src/fasttrig-param.sty)",
              "summary": "Biện luận điều kiện tham số $m$ để phương trình có nghiệm, vô nghiệm hoặc có đúng $k$ nghiệm.",
              "definition": "\\NewDocumentCommand \\TrigParamEq { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigParamEq } \\fasttrig_param_eq_solve:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigParamEq."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_param_eq_solve:nn",
                  "targetId": "trig-compute-int-fasttrig-param-eq-solve-nn-77",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigParamEq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigParamEq{pm1}[expr={sin(x) + sqrt(3)*cos(x) = m}, param=m, cond={has-solution}]\nĐiều kiện có nghiệm: $\\TrigVal{pm1.condition}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigParamEq}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-param.sty"
            },
            {
              "id": "trig-compute-cmd-trigrootset-18",
              "groupId": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
              "name": "\\TrigRootSet",
              "title": "TrigRootSet (src/fasttrig-roots.sty)",
              "summary": "Định nghĩa trực tiếp tập hợp họ nghiệm lượng giác từ danh sách các họ $\\{u + kT\\}$.",
              "definition": "\\NewDocumentCommand \\TrigRootSet { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigRootSet } \\fasttrig_roots_new:nn }\n\n\\NewDocumentCommand \\TrigCombineRoots { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigCombineRoots } \\fasttrig_roots_combine:nn }\n\n% =============================================================================\n% 3. \\TrigExcludeRoots{<src-id>}[ exclude={...}, into=<dst-id>, prefer-pm=true ]\n% =============================================================================",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigRootSet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_roots_new:nn",
                  "targetId": "trig-compute-int-fasttrig-roots-new-nn-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_roots_combine:nn",
                  "targetId": "trig-compute-int-fasttrig-roots-combine-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigRootSet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigRootSet{rs1}[families={pi/4 + k*pi}]\nSố họ nghiệm: \\TrigVal{rs1.family_count}.",
              "previewLatex": "\\texttt{\\textbackslash TrigRootSet}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-cmd-trigcombineroots-19",
              "groupId": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
              "name": "\\TrigCombineRoots",
              "title": "TrigCombineRoots (src/fasttrig-roots.sty)",
              "summary": "Gộp nhiều họ nghiệm từ các phương trình/tập nghiệm khác nhau thành họ nghiệm tối giản.",
              "definition": "\\NewDocumentCommand \\TrigCombineRoots { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigCombineRoots } \\fasttrig_roots_combine:nn }\n\n% =============================================================================\n% 3. \\TrigExcludeRoots{<src-id>}[ exclude={...}, into=<dst-id>, prefer-pm=true ]\n% =============================================================================\n\n\\str_new:N \\l__fasttrig_exr_excl_str\n\\str_new:N \\l__fasttrig_exr_into_str\n\\bool_new:N \\l__fasttrig_exr_pm_bool",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigCombineRoots."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_roots_combine:nn",
                  "targetId": "trig-compute-int-fasttrig-roots-combine-nn-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigCombineRoots{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigCombineRoots{comb1}[families={pi/6 + k*pi, 5*pi/6 + k*pi}, var=x]\nHọ nghiệm gộp: $\\TrigVal{comb1.tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigCombineRoots}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-cmd-trigexcluderoots-20",
              "groupId": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
              "name": "\\TrigExcludeRoots",
              "title": "TrigExcludeRoots (src/fasttrig-roots.sty)",
              "summary": "Loại trừ các điểm ngọn nghiệm vi phạm điều kiện xác định trên đường tròn lượng giác.",
              "definition": "\\NewDocumentCommand \\TrigExcludeRoots { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigExcludeRoots } \\fasttrig_roots_exclude:nn }\n\n% =============================================================================\n% 4. \\TrigFilterDomain{<src-id>}[ interval={[0, 2*pi]}, into=<dom-id> ]\n% =============================================================================\n\n\\str_new:N \\l__fasttrig_fd_int_str\n\\str_new:N \\l__fasttrig_fd_into_str\n\\bool_new:N \\l__fasttrig_fd_ok_bool",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigExcludeRoots."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_roots_exclude:nn",
                  "targetId": "trig-compute-int-fasttrig-roots-exclude-nn-83",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigExcludeRoots{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigExcludeRoots{eq1}[exclude={sin(x) = 0}, into=eqEx]\nSố họ nghiệm sau khi loại: \\TrigVal{eqEx.family_count}.",
              "previewLatex": "\\texttt{\\textbackslash TrigExcludeRoots}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-cmd-trigfilterdomain-21",
              "groupId": "trig-compute-grp-3-ho-nghiem-phuong-trinh-bat-phuong-trinh-tham-so",
              "name": "\\TrigFilterDomain",
              "title": "TrigFilterDomain (src/fasttrig-roots.sty)",
              "summary": "Lọc các nghiệm thuộc một khoảng/đoạn số thực hữu hạn, tính tổng nghiệm chính xác.",
              "definition": "\\NewDocumentCommand \\TrigFilterDomain { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigFilterDomain } \\fasttrig_roots_filter:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigFilterDomain."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_roots_filter:nn",
                  "targetId": "trig-compute-int-fasttrig-roots-filter-nn-85",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigFilterDomain{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]\nSố nghiệm trên $[0; 2\\pi]$: \\TrigVal{eqDom.count}.",
              "previewLatex": "\\texttt{\\textbackslash TrigFilterDomain}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-roots.sty"
            }
          ]
        },
        {
          "id": "trig-compute-grp-4-ham-song-cuc-tri-tam-giac-mo-hinh",
          "name": "4. Hàm sóng, Cực trị, Tam giác & Mô hình",
          "description": "Nhóm lệnh 4. Hàm sóng, Cực trị, Tam giác & Mô hình thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigextrema-8",
              "groupId": "trig-compute-grp-4-ham-song-cuc-tri-tam-giac-mo-hinh",
              "name": "\\TrigExtrema",
              "title": "TrigExtrema (src/fasttrig-extrema.sty)",
              "summary": "Tìm GTLN, GTNN của biểu thức bậc nhất, bậc hai hoặc phân thức hữu tỉ trên $\\mathbb{R}$ hoặc đoạn.",
              "definition": "\\NewDocumentCommand \\TrigExtrema { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigExtrema } \\fasttrig_extrema_solve:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigExtrema."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_extrema_solve:nn",
                  "targetId": "trig-compute-int-fasttrig-extrema-solve-nn-17",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigExtrema{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigExtrema{ex1}[expr={sin(x) + cos(x)}, var=x]\nGTLN: $\\TrigVal{ex1.max_tex}$, GTNN: $\\TrigVal{ex1.min_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigExtrema}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-extrema.sty"
            },
            {
              "id": "trig-compute-cmd-trigmodel-16",
              "groupId": "trig-compute-grp-4-ham-song-cuc-tri-tam-giac-mo-hinh",
              "name": "\\TrigModel",
              "title": "TrigModel (src/fasttrig-model.sty)",
              "summary": "Giải mô hình toán học thực tế: bánh xe đu quay (Ferris wheel) và đo chiều cao tháp từ xa.",
              "definition": "\\NewDocumentCommand \\TrigModel { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigModel } \\fasttrig_model_run:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigModel."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_model_run:nn",
                  "targetId": "trig-compute-int-fasttrig-model-run-nn-75",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigModel{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigModel{ferris}[type=ferris-wheel, radius=25, center-height=28, period=120, start-pos=bottom, target-height=40]\nĐộ cao cực đại của cabin: $h_{\\max} = \\TrigVal{ferris.max_height}$ m.",
              "previewLatex": "\\texttt{\\textbackslash TrigModel}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-model.sty"
            },
            {
              "id": "trig-compute-cmd-trigtriangle-27",
              "groupId": "trig-compute-grp-4-ham-song-cuc-tri-tam-giac-mo-hinh",
              "name": "\\TrigTriangle",
              "title": "TrigTriangle (src/fasttrig-triangle.sty)",
              "summary": "Giải tam giác (SSS, SAS, ASA, SSA, tam giác vuông), tính $S, R, r, h, m$ chính xác dạng căn thức.",
              "definition": "\\NewDocumentCommand \\TrigTriangle { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigTriangle } \\fasttrig_triangle_solve:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigTriangle."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_triangle_solve:nn",
                  "targetId": "trig-compute-int-fasttrig-triangle-solve-nn-92",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigTriangle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigTriangle{triA}[b=8, c=5, A=60deg]\nCạnh $a = \\TrigVal{triA.a}$, diện tích $S = \\TrigVal{triA.area_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigTriangle}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-triangle.sty"
            },
            {
              "id": "trig-compute-cmd-trigwave-29",
              "groupId": "trig-compute-grp-4-ham-song-cuc-tri-tam-giac-mo-hinh",
              "name": "\\TrigWave",
              "title": "TrigWave (src/fasttrig-wave.sty)",
              "summary": "Khảo sát hàm sóng điều hòa $y = A\\sin(\\omega x + \\varphi) + d$, xác định biên độ, chu kỳ, tiệm cận.",
              "definition": "\\NewDocumentCommand \\TrigWave { m O{} }\n  { \\fasttrig_dispatch_target_keys:nnnN { #1 } { #2 } { TrigWave } \\fasttrig_wave_new:nn }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigWave."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_dispatch_target_keys:nnnN",
                  "targetId": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_wave_new:nn",
                  "targetId": "trig-compute-int-fasttrig-wave-new-nn-96",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigWave{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigWave{wSin}[expr={2*sin(2*x - pi/3) + 1}, var=x]\nChu kỳ hàm sóng: $T = \\TrigVal{wSin.period_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigWave}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-wave.sty"
            }
          ]
        },
        {
          "id": "trig-compute-grp-5-truy-xuat-gia-tri-xuat-toa-do",
          "name": "5. Truy xuất Giá trị & Xuất Tọa độ",
          "description": "Nhóm lệnh 5. Truy xuất Giá trị & Xuất Tọa độ thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigval-0",
              "groupId": "trig-compute-grp-5-truy-xuat-gia-tri-xuat-toa-do",
              "name": "\\TrigVal",
              "title": "TrigVal (src/fasttrig-access.sty)",
              "summary": "Truy xuất trực tiếp giá trị của thuộc tính đối tượng với độ phức tạp $O(1)$.",
              "definition": "\\NewExpandableDocumentCommand \\TrigVal { m }\n  { \\fasttrig_query_value:n { #1 } }\n\n\\cs_new_protected:Npn \\__fasttrig_val_strict_get:nn #1#2\n  {\n    \\prop_get:cnNTF { g__fasttrig_obj_#1_prop } { #2 } \\l_tmpa_tl\n      { \\tl_use:N \\l_tmpa_tl }\n      {\n        \\fasttrig_raise_msg:nnn { missing-field } { #1 } { #2 }\n        na",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_query_value:n",
                  "targetId": "trig-compute-int-fasttrig-query-value-n-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fasttrig_val_strict_get:nn",
                  "targetId": "trig-compute-int-fasttrig-val-strict-get-nn-1",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_raise_msg:nnn",
                  "targetId": "trig-compute-int-fasttrig-raise-msg-nnn-68",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigAngle{angA}[angle={30deg}]\nGiá trị $\\sin(30^\\circ) = \\TrigVal{angA.sin}$, $\\cos(30^\\circ) = \\TrigVal{angA.cos}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigVal}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-cmd-trigvalstrict-1",
              "groupId": "trig-compute-grp-5-truy-xuat-gia-tri-xuat-toa-do",
              "name": "\\TrigValStrict",
              "title": "TrigValStrict (src/fasttrig-access.sty)",
              "summary": "Truy xuất thuộc tính (làm ấm Lazy Cache) và phát lỗi l3msg nếu thiếu id hoặc trường.",
              "definition": "\\NewDocumentCommand \\TrigValStrict { m }\n  {\n    \\str_if_in:nnTF { #1 } { . }\n      { \\__fasttrig_val_strict_dot:w #1 \\q_stop }\n      {\n        \\fasttrig_raise_msg:nnn { missing-field } { } { #1 }\n        na\n      }\n  }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_val_strict_dot:w",
                  "targetId": "trig-compute-int-fasttrig-val-strict-dot-w-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fasttrig_raise_msg:nnn",
                  "targetId": "trig-compute-int-fasttrig-raise-msg-nnn-68",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigAngle{angA}[angle={30deg}]\nTruy xuất nghiêm ngặt: $30^\\circ = \\TrigValStrict{angA.rad_tex}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigValStrict}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-cmd-trigprint-2",
              "groupId": "trig-compute-grp-5-truy-xuat-gia-tri-xuat-toa-do",
              "name": "\\TrigPrint",
              "title": "TrigPrint (src/fasttrig-access.sty)",
              "summary": "In thuộc tính đối tượng với các chế độ định dạng: auto, raw, dec, exact, rad, deg, dms.",
              "definition": "\\NewDocumentCommand \\TrigPrint { m O{} }\n  { \\fasttrig_query_print:nn { #1 } { #2 } }\n\n% =============================================================================\n% 4. \\TrigGet (auto-warms Lazy Cache, local assignment, 15 protected macros)\n% =============================================================================\n\n\\str_new:N \\l__fasttrig_get_id_key_str\n\\tl_new:N \\l__fasttrig_get_into_tl\n\\bool_new:N \\l__fasttrig_get_has_into_bool",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_query_print:nn",
                  "targetId": "trig-compute-int-fasttrig-query-print-nn-4",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigPrint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigAngle{angA}[angle={30deg}]\nHiển thị định dạng: $\\TrigPrint{angA.rad}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigPrint}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-cmd-trigget-3",
              "groupId": "trig-compute-grp-5-truy-xuat-gia-tri-xuat-toa-do",
              "name": "\\TrigGet",
              "title": "TrigGet (src/fasttrig-access.sty)",
              "summary": "Gán giá trị thuộc tính vào một macro LaTeX, bảo vệ chống ghi đè 15 macro hệ thống.",
              "definition": "\\NewDocumentCommand \\TrigGet { m O{} }\n  { \\fasttrig_query_get:nn { #1 } { #2 } }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_query_get:nn",
                  "targetId": "trig-compute-int-fasttrig-query-get-nn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigAngle{angA}[angle={30deg}]\n\\TrigGet{angA.deg}[into=\\DegVal]\nGiá trị góc lưu vào macro: $\\DegVal$.",
              "previewLatex": "\\texttt{\\textbackslash TrigGet}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-cmd-trigexportcoords-49",
              "groupId": "trig-compute-grp-5-truy-xuat-gia-tri-xuat-toa-do",
              "name": "\\TrigExportCoords",
              "title": "TrigExportCoords (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Xuất các điểm mốc tọa độ \\coordinate để sử dụng linh hoạt trong tikzpicture ngoài.",
              "definition": "\\NewDocumentCommand \\TrigExportCoords { m O{} }\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_tk_prefix_str { m }\n      \\dim_set_eq:NN \\l__fasttrig_tk_rad_dim \\g__fasttrig_tk_default_radius_dim\n      \\dim_set:Nn \\l__fasttrig_tk_w_dim { 6cm }\n      \\bool_set_true:N \\l__fasttrig_tk_ok_bool\n      \\keys_set:nn { fasttrig / tikz-export-coords } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigExportCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigExportCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigTriangle{triA}[b=8, c=5, A=60deg]\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=4.5cm]\n  \\TrigExportCoords{triA}[prefix=t]\n\\end{tikzpicture}\n\\par\\noindent Đã xuất tọa độ đỉnh tam giác theo tiền tố \\texttt{t}.",
              "previewLatex": "\\texttt{\\textbackslash TrigExportCoords}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
          "name": "6. Bảng, Lời giải & Đề thi THPT",
          "description": "Nhóm lệnh 6. Bảng, Lời giải & Đề thi THPT thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigbuildtruefalse-30",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigBuildTrueFalse",
              "title": "TrigBuildTrueFalse (drivers/fasttrig-exam.sty)",
              "summary": "Tự động sinh câu hỏi trắc nghiệm Đúng/Sai 4 ý phân hóa 4 mức độ (NB-TH-VD-VDC).",
              "definition": "\\NewDocumentCommand \\TrigBuildTrueFalse { m O{} }\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_exm_dom_str\n      \\int_zero:N \\l__fasttrig_exm_seed_int\n      \\str_clear:N \\l__fasttrig_exm_into_str\n      \\bool_set_true:N \\l__fasttrig_exm_ok_bool\n      \\keys_set:nn { fasttrig / build-tf } { #2 }\n      \\str_if_empty:NT \\l__fasttrig_exm_into_str\n        {",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigBuildTrueFalse."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigBuildTrueFalse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]\n\\TrigBuildTrueFalse{eq1}[domain=eqDom, seed=0, into=tfA]\n\\TrigPrintTrueFalseItems{tfA}[mode=student, layout=1col]",
              "previewLatex": "\\texttt{\\textbackslash TrigBuildTrueFalse}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-exam.sty"
            },
            {
              "id": "trig-compute-cmd-trigprinttruefalseitems-31",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigPrintTrueFalseItems",
              "title": "TrigPrintTrueFalseItems (drivers/fasttrig-exam.sty)",
              "summary": "Xuất 4 ý trắc nghiệm theo chế độ học sinh (student), đáp án (key) hoặc lời giải (solution).",
              "definition": "\\NewDocumentCommand \\TrigPrintTrueFalseItems { m O{} }\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_exm_mode_str { student }\n      \\str_set:Nn \\l__fasttrig_exm_layout_str { 1col }\n      \\bool_set_false:N \\l__fasttrig_exm_levels_bool\n      \\bool_set_true:N \\l__fasttrig_exm_ok_bool\n      \\keys_set:nn { fasttrig / print-tf } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigPrintTrueFalseItems."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigPrintTrueFalseItems{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]\n\\TrigBuildTrueFalse{eq1}[domain=eqDom, seed=0, into=tfA]\n\\TrigPrintTrueFalseItems{tfA}[mode=student, layout=1col]",
              "previewLatex": "\\texttt{\\textbackslash TrigPrintTrueFalseItems}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-exam.sty"
            },
            {
              "id": "trig-compute-cmd-trigformatshortanswer-32",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigFormatShortAnswer",
              "title": "TrigFormatShortAnswer (drivers/fasttrig-exam.sty)",
              "summary": "Định dạng số trả lời ngắn cho phiếu trả lời trắc nghiệm (tối đa 4 ký tự, làm tròn chuẩn).",
              "definition": "\\NewDocumentCommand \\TrigFormatShortAnswer { m O{} }\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_exm_dec_str { auto }\n      \\str_set:Nn \\l__fasttrig_exm_mark_str { comma }\n      \\tl_clear:N \\l__fasttrig_exm_into_tl\n      \\bool_set_true:N \\l__fasttrig_exm_ok_bool\n      \\keys_set:nn { fasttrig / short-answer } { #2 }\n      % Split <id>.<prop>\n      \\str_set:Nx \\l_tmpa_str { \\tl_to_str:n { #1 } }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigFormatShortAnswer."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigFormatShortAnswer{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]\n\\TrigFormatShortAnswer{eqDom.count}[into=\\AnsInt]\nĐáp án điền ô quét OMR: \\textbf{\\AnsInt}.",
              "previewLatex": "\\texttt{\\textbackslash TrigFormatShortAnswer}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-exam.sty"
            },
            {
              "id": "trig-compute-cmd-trigprintvaluetable-33",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigPrintValueTable",
              "title": "TrigPrintValueTable (drivers/fasttrig-table-driver.sty)",
              "summary": "In bảng giá trị lượng giác chuẩn sách giáo khoa cho các góc đặc biệt.",
              "definition": "\\NewDocumentCommand \\TrigPrintValueTable { O{} }\n  {\n    \\group_begin:\n      \\clist_set:Nn \\l__fasttrig_tbl_angles_clist { 0, pi/6, pi/4, pi/3, pi/2, 2*pi/3, 3*pi/4, 5*pi/6, pi }\n      \\clist_set:Nn \\l__fasttrig_tbl_funcs_clist { sin, cos, tan, cot }\n      \\bool_set_true:N \\l__fasttrig_tbl_deg_bool\n      \\bool_set_true:N \\l__fasttrig_tbl_rad_bool\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / value-table } { #1 }\n      \\bool_if:NT \\l__fasttrig_tbl_ok_bool",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigPrintValueTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigPrintValueTable",
                "parameters": []
              },
              "exampleCode": "\\TrigPrintValueTable",
              "previewLatex": "\\texttt{\\textbackslash TrigPrintValueTable}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigprintsigntable-34",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigPrintSignTable",
              "title": "TrigPrintSignTable (drivers/fasttrig-table-driver.sty)",
              "summary": "In bảng xét dấu và bảng biến thiên cho hàm sóng trên đoạn khảo sát với mũi tên dốc.",
              "definition": "\\NewDocumentCommand \\TrigPrintSignTable { m O{} }\n  {\n    \\group_begin:\n      \\clist_set:Nn \\l__fasttrig_tbl_range_clist { 0, 2*pi }\n      \\bool_set_true:N \\l__fasttrig_tbl_extrema_bool\n      \\bool_set_true:N \\l__fasttrig_tbl_asym_bool\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / sign-table } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigPrintSignTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigPrintSignTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigWave{wS}[expr={sin(x)}, var=x]\n\\TrigPrintSignTable{wS}[range={0, 2*pi}, show-extrema=true]",
              "previewLatex": "\\texttt{\\textbackslash TrigPrintSignTable}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigprinttrianglereport-35",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigPrintTriangleReport",
              "title": "TrigPrintTriangleReport (drivers/fasttrig-table-driver.sty)",
              "summary": "In báo cáo chi tiết các bước giải tam giác và bảng tổng hợp yếu tố hình học.",
              "definition": "\\NewDocumentCommand \\TrigPrintTriangleReport { m O{} }\n  {\n    \\group_begin:\n      \\bool_set_true:N \\l__fasttrig_tbl_steps_bool\n      \\bool_set_true:N \\l__fasttrig_tbl_table_bool\n      \\str_set:Nn \\l__fasttrig_tbl_fmt_str { exact }\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / triangle-report } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigPrintTriangleReport."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigPrintTriangleReport{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigTriangle{triA}[b=8, c=5, A=60deg]\n\\TrigPrintTriangleReport{triA}[show-steps=true, fmt=exact]",
              "previewLatex": "\\texttt{\\textbackslash TrigPrintTriangleReport}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigprintsolutions-36",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigPrintSolutions",
              "title": "TrigPrintSolutions (drivers/fasttrig-table-driver.sty)",
              "summary": "In tập nghiệm của phương trình lượng giác dưới dạng hệ tuyển (cases) hoặc tập hợp (set).",
              "definition": "\\NewDocumentCommand \\TrigPrintSolutions { m O{} }\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_tbl_style_str { cases }\n      \\str_clear:N \\l__fasttrig_tbl_ksym_str\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / print-solutions } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }\n        {",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigPrintSolutions."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigPrintSolutions{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigPrintSolutions{eq1}",
              "previewLatex": "\\texttt{\\textbackslash TrigPrintSolutions}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigexplaineq-37",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigExplainEq",
              "title": "TrigExplainEq (drivers/fasttrig-table-driver.sty)",
              "summary": "In lời giải chi tiết chuẩn SGK cho phương trình, bất phương trình hoặc bài toán tham số.",
              "definition": "\\NewDocumentCommand \\TrigExplainEq { m O{} }\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_tbl_dom_str\n      \\str_set:Nn \\l__fasttrig_tbl_style_str { textbook }\n      \\bool_set_true:N \\l__fasttrig_tbl_excl_bool\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / explain-eq } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigExplainEq."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigExplainEq{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]\n\\TrigExplainEq{eq1}[domain=eqDom, style=textbook]",
              "previewLatex": "\\texttt{\\textbackslash TrigExplainEq}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigprintdomainroots-38",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigPrintDomainRoots",
              "title": "TrigPrintDomainRoots (drivers/fasttrig-table-driver.sty)",
              "summary": "In danh sách các nghiệm nằm trên khoảng hữu hạn và giá trị tổng các nghiệm.",
              "definition": "\\NewDocumentCommand \\TrigPrintDomainRoots { m O{} }\n  {\n    \\group_begin:\n      \\bool_set_true:N \\l__fasttrig_tbl_kineq_bool\n      \\bool_set_true:N \\l__fasttrig_tbl_sum_bool\n      \\str_set:Nn \\l__fasttrig_tbl_sep_str { semicolon }\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / print-domain-roots } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigPrintDomainRoots."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigPrintDomainRoots{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eq1}[expr={cos(x) = 0}, var=x]\n\\TrigFilterDomain{eq1}[interval={[0, 2*pi]}, into=eqDom]\n\\TrigPrintDomainRoots{eqDom}[show-sum=true]",
              "previewLatex": "\\texttt{\\textbackslash TrigPrintDomainRoots}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigexplainangle-39",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigExplainAngle",
              "title": "TrigExplainAngle (drivers/fasttrig-table-driver.sty)",
              "summary": "In diễn giải từng bước phân tích góc, cung liên quan hoặc chứng minh đẳng thức.",
              "definition": "\\NewDocumentCommand \\TrigExplainAngle { m O{} }\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_tbl_style_str { textbook }\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / explain-angle } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }\n        {\n          \\fasttrig_msg_error:nn { unknown-id } { #1 }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigExplainAngle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_msg_error:nn",
                  "targetId": "trig-compute-int-fasttrig-msg-error-nn-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigExplainAngle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigFromValue{fv1}[given={sin=3/5}, quadrant=2, var=a]\n\\TrigExplainAngle{fv1}",
              "previewLatex": "\\texttt{\\textbackslash TrigExplainAngle}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigexplainextrema-40",
              "groupId": "trig-compute-grp-6-bang-loi-giai-de-thi-thpt",
              "name": "\\TrigExplainExtrema",
              "title": "TrigExplainExtrema (drivers/fasttrig-table-driver.sty)",
              "summary": "In lời giải tìm giá trị lớn nhất, nhỏ nhất của biểu thức hoặc mô hình thực tế.",
              "definition": "\\NewDocumentCommand \\TrigExplainExtrema { m O{} }\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_tbl_style_str { textbook }\n      \\bool_set_true:N \\l__fasttrig_tbl_ok_bool\n      \\keys_set:nn { fasttrig / explain-extrema } { #2 }\n      \\fasttrig_store_exists:nTF { #1 }\n        { }\n        {\n          \\fasttrig_msg_error:nn { unknown-id } { #1 }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigExplainExtrema."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fasttrig_msg_error:nn",
                  "targetId": "trig-compute-int-fasttrig-msg-error-nn-21",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigExplainExtrema{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigExtrema{exA}[expr={sin(x) + cos(x)}, var=x]\n\\TrigExplainExtrema{exA}",
              "previewLatex": "\\texttt{\\textbackslash TrigExplainExtrema}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-table-driver.sty"
            }
          ]
        },
        {
          "id": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
          "name": "7. Vẽ TikZ — Đường tròn, Sóng, Tam giác & Mô hình",
          "description": "Nhóm lệnh 7. Vẽ TikZ — Đường tròn, Sóng, Tam giác & Mô hình thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigdrawbasecircle-41",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawBaseCircle",
              "title": "TrigDrawBaseCircle (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ vòng tròn lượng giác cơ sở gồm hệ trục tọa độ, vạch chia đặc biệt và trục tiếp tuyến.",
              "definition": "\\NewDocumentCommand \\TrigDrawBaseCircle { O{} }\n  {\n    \\group_begin:\n      \\dim_set_eq:NN \\l__fasttrig_tk_rad_dim \\g__fasttrig_tk_default_radius_dim\n      \\bool_set_true:N \\l__fasttrig_tk_axes_bool\n      \\clist_set:Nn \\l__fasttrig_tk_axlbl_clist { \\cos x, \\sin x }\n      \\bool_set_false:N \\l__fasttrig_tk_quad_bool\n      \\str_set:Nn \\l__fasttrig_tk_tanax_str { none }\n      \\bool_set_false:N \\l__fasttrig_tk_ticks_bool\n      \\str_clear:N \\l__fasttrig_tk_theme_str",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawBaseCircle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawBaseCircle",
                "parameters": []
              },
              "exampleCode": "\\begin{tikzpicture}\n  \\TrigDrawBaseCircle[radius=2cm]\n\\end{tikzpicture}\n\\par\\noindent Khung đường tròn lượng giác cơ sở.",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawBaseCircle}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigdrawdirectedarc-42",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawDirectedArc",
              "title": "TrigDrawDirectedArc (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ cung lượng giác định hướng có mũi tên (tự chuyển thành xoắn ốc Archimedes khi $>2\\pi$).",
              "definition": "\\NewDocumentCommand \\TrigDrawDirectedArc { O{} }\n  {\n    \\group_begin:\n      \\tl_set:Nn \\l__fasttrig_tk_start_tl { 0 }\n      \\tl_set:Nn \\l__fasttrig_tk_end_tl { pi/2 }\n      \\str_set:Nn \\l__fasttrig_tk_spiral_str { auto }\n      \\dim_set_eq:NN \\l__fasttrig_tk_rad_dim \\g__fasttrig_tk_default_radius_dim\n      \\tl_clear:N \\l__fasttrig_tk_label_tl\n      \\str_clear:N \\l__fasttrig_tk_theme_str\n      \\str_set:Nn \\l__fasttrig_tk_ctx_str { auto }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawDirectedArc."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawDirectedArc",
                "parameters": []
              },
              "exampleCode": "\\begin{tikzpicture}\n  \\TrigDrawBaseCircle[radius=2cm]\n  \\TrigDrawDirectedArc[start=0, end={pi/3}]\n\\end{tikzpicture}\n\\par\\noindent Cung lượng giác định hướng từ $0$ đến $\\frac{\\pi}{3}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawDirectedArc}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigdrawpoints-43",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawPoints",
              "title": "TrigDrawPoints (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ các điểm biểu diễn nghiệm trên vòng tròn lượng giác với thuật toán đẩy nhãn chống đè.",
              "definition": "\\NewDocumentCommand \\TrigDrawPoints { m O{} }\n  {\n    \\group_begin:\n      \\dim_set_eq:NN \\l__fasttrig_tk_rad_dim \\g__fasttrig_tk_default_radius_dim\n      \\str_set:Nn \\l__fasttrig_tk_lblang_str { auto }\n      \\bool_set_true:N \\l__fasttrig_tk_excl_bool\n      \\bool_set_false:N \\l__fasttrig_tk_proj_bool\n      \\bool_set_false:N \\l__fasttrig_tk_poly_bool\n      \\str_clear:N \\l__fasttrig_tk_theme_str\n      \\str_set:Nn \\l__fasttrig_tk_ctx_str { auto }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawPoints."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawPoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eqU}[expr={sin(x) = 1/2}, var=x]\n\\begin{tikzpicture}\n  \\TrigDrawBaseCircle[radius=2cm]\n  \\TrigDrawPoints{eqU}\n\\end{tikzpicture}\n\\par\\noindent Điểm biểu diễn nghiệm của $\\sin x = \\frac{1}{2}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawPoints}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigdrawaxisline-44",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawAxisLine",
              "title": "TrigDrawAxisLine (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ đường dóng giá trị lượng giác $y=m$ hoặc $x=m$ cắt đường tròn lượng giác.",
              "definition": "\\NewDocumentCommand \\TrigDrawAxisLine { O{} }\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_tk_func_str { sin }\n      \\str_set:Nn \\l__fasttrig_tk_val_str { 0 }\n      \\dim_set_eq:NN \\l__fasttrig_tk_rad_dim \\g__fasttrig_tk_default_radius_dim\n      \\str_clear:N \\l__fasttrig_tk_theme_str\n      \\str_set:Nn \\l__fasttrig_tk_ctx_str { auto }\n      \\bool_set_true:N \\l__fasttrig_tk_ok_bool\n      \\keys_set:nn { fasttrig / tikz-axis-line } { #1 }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawAxisLine."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawAxisLine",
                "parameters": []
              },
              "exampleCode": "\\begin{tikzpicture}\n  \\TrigDrawAxisLine[func=sin, value=1/2]\n\\end{tikzpicture}\n\\par\\noindent Đường thẳng gióng $\\sin x = \\frac{1}{2}$.",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawAxisLine}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigdrawunitcircle-45",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawUnitCircle",
              "title": "TrigDrawUnitCircle (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ biểu đồ vòng tròn lượng giác tích hợp đầy đủ (nghiệm, cung nghiệm BPT, tia góc, beamer).",
              "definition": "\\NewDocumentCommand \\TrigDrawUnitCircle { m O{} }\n  {\n    \\group_begin:\n      \\dim_set_eq:NN \\l__fasttrig_tk_rad_dim \\g__fasttrig_tk_default_radius_dim\n      \\bool_set_true:N \\l__fasttrig_tk_axes_bool\n      \\clist_set:Nn \\l__fasttrig_tk_axlbl_clist { \\cos x, \\sin x }\n      \\bool_set_false:N \\l__fasttrig_tk_quad_bool\n      \\str_set:Nn \\l__fasttrig_tk_tanax_str { none }\n      \\bool_set_false:N \\l__fasttrig_tk_ticks_bool\n      \\bool_set_false:N \\l__fasttrig_tk_proj_bool",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawUnitCircle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawUnitCircle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigSolveEq{eqU}[expr={sin(x) = 1/2}, var=x]\n\\begin{tikzpicture}\n  \\TrigDrawUnitCircle{eqU}[theme=sgk-vietnam]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawUnitCircle}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigdrawwave-46",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawWave",
              "title": "TrigDrawWave (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ đồ thị hàm sóng điều hòa, chia vạch trục $\\pi$, ngắt đường vẽ tại tiệm cận đứng.",
              "definition": "\\NewDocumentCommand \\TrigDrawWave { m O{} }\n  {\n    \\group_begin:\n      \\clist_set:Nn \\l__fasttrig_tk_range_clist { -pi, 2*pi }\n      \\str_set:Nn \\l__fasttrig_tk_xtick_str { pi/2 }\n      \\dim_set:Nn \\l__fasttrig_tk_w_dim { 9cm }\n      \\dim_set:Nn \\l__fasttrig_tk_h_dim { 4.5cm }\n      \\str_clear:N \\l__fasttrig_tk_inter_str\n      \\str_clear:N \\l__fasttrig_tk_shade_str\n      \\bool_set_true:N \\l__fasttrig_tk_roots_bool",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawWave."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawWave{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigWave{wS}[expr={sin(x)}, var=x]\n\\begin{tikzpicture}\n  \\TrigDrawWave{wS}[theme=sgk-vietnam, range={-pi, pi}, width=6cm, height=3cm]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawWave}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigdrawtriangle-47",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawTriangle",
              "title": "TrigDrawTriangle (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ tam giác chính xác theo tỉ lệ, vẽ đường cao, đường tròn ngoại tiếp và nhãn đỉnh.",
              "definition": "\\NewDocumentCommand \\TrigDrawTriangle { m O{} }\n  {\n    \\group_begin:\n      \\dim_set:Nn \\l__fasttrig_tk_w_dim { 6cm }\n      \\bool_set_true:N \\l__fasttrig_tk_sides_bool\n      \\bool_set_true:N \\l__fasttrig_tk_angles_bool\n      \\str_set:Nn \\l__fasttrig_tk_alt_str { none }\n      \\bool_set_false:N \\l__fasttrig_tk_circ_bool\n      \\str_clear:N \\l__fasttrig_tk_theme_str\n      \\str_set:Nn \\l__fasttrig_tk_ctx_str { auto }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawTriangle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawTriangle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigTriangle{triA}[b=8, c=5, A=60deg]\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=5cm]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawTriangle}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-cmd-trigdrawmodel-48",
              "groupId": "trig-compute-grp-7-ve-tikz-duong-tron-song-tam-giac-mo-hinh",
              "name": "\\TrigDrawModel",
              "title": "TrigDrawModel (drivers/fasttrig-tikz-driver.sty)",
              "summary": "Vẽ hình minh họa mô hình thực tế (đu quay Ferris với nan hoa hoặc tháp đo chiều cao).",
              "definition": "\\NewDocumentCommand \\TrigDrawModel { m O{} }\n  {\n    \\group_begin:\n      \\dim_set:Nn \\l__fasttrig_tk_w_dim { 8cm }\n      \\bool_set_true:N \\l__fasttrig_tk_annot_bool\n      \\bool_set_true:N \\l__fasttrig_tk_target_bool\n      \\str_clear:N \\l__fasttrig_tk_theme_str\n      \\str_set:Nn \\l__fasttrig_tk_ctx_str { auto }\n      \\bool_set_true:N \\l__fasttrig_tk_ok_bool\n      \\keys_set:nn { fasttrig / tikz-draw-model } { #2 }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDrawModel."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigDrawModel{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigModel{ferris}[type=ferris-wheel, radius=25, center-height=28, period=120, start-pos=bottom]\n\\begin{tikzpicture}\n  \\TrigDrawModel{ferris}[width=5cm, theme=sgk-vietnam]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash TrigDrawModel}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "trig-compute-grp-8-he-thong-theme",
          "name": "8. Hệ thống Theme",
          "description": "Nhóm lệnh 8. Hệ thống Theme thuộc gói fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-cmd-trigdefinetheme-50",
              "groupId": "trig-compute-grp-8-he-thong-theme",
              "name": "\\TrigDefineTheme",
              "title": "TrigDefineTheme (drivers/fasttrig-tikz-themes.code.tex)",
              "summary": "Định nghĩa phong cách/chủ đề đồ họa TikZ tùy chỉnh kế thừa từ .",
              "definition": "\\NewDocumentCommand \\TrigDefineTheme { m O{sgk-vietnam} m }\n  { \\__fasttrig_tk_define_style:nn {#1} { preset={#2}, #3 } }\n\n\\NewDocumentCommand \\TrigTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\tl_gset:Nn \\g__fasttrig_std_global_theme_tl {#2}\n        \\__fasttrig_tk_apply_theme:n {#2}\n      }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_tk_define_style:nn",
                  "targetId": "trig-compute-int-fasttrig-tk-define-style-nn-121",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fasttrig_tk_apply_theme:n",
                  "targetId": "trig-compute-int-fasttrig-tk-apply-theme-n-117",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigDefineTheme{my-trig}[sgk-vietnam]{bg=white}\n\\TrigTheme{my-trig}\n\\TrigTriangle{triA}[b=8, c=5, A=60deg]\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=4.5cm]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash TrigDefineTheme}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-themes.code.tex"
            },
            {
              "id": "trig-compute-cmd-trigtheme-51",
              "groupId": "trig-compute-grp-8-he-thong-theme",
              "name": "\\TrigTheme",
              "title": "TrigTheme (drivers/fasttrig-tikz-themes.code.tex)",
              "summary": "Kích hoạt theme cục bộ (\\TrigTheme) hoặc toàn cục (\\TrigTheme*).",
              "definition": "\\NewDocumentCommand \\TrigTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\tl_gset:Nn \\g__fasttrig_std_global_theme_tl {#2}\n        \\__fasttrig_tk_apply_theme:n {#2}\n      }\n      { \\__fasttrig_tk_set:n { theme=#2 } }\n  }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fasttrig_tk_apply_theme:n",
                  "targetId": "trig-compute-int-fasttrig-tk-apply-theme-n-117",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fasttrig_tk_set:n",
                  "targetId": "trig-compute-int-fasttrig-tk-set-n-119",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\TrigTheme*{<id/arg>}",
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
              "exampleCode": "\\TrigTheme{cornell-pastel}\n\\TrigTriangle{triA}[b=8, c=5, A=60deg]\n\\begin{tikzpicture}\n  \\TrigDrawTriangle{triA}[width=4.5cm]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash TrigTheme}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-themes.code.tex"
            },
            {
              "id": "trig-compute-cmd-trigthemestyle-52",
              "groupId": "trig-compute-grp-8-he-thong-theme",
              "name": "\\TrigThemeStyle",
              "title": "TrigThemeStyle (drivers/fasttrig-tikz-themes.code.tex)",
              "summary": "Truy xuất tham số theme hiện hành (theme, bg, dark, radius).",
              "definition": "\\NewExpandableDocumentCommand \\TrigThemeStyle { m }\n  {\n    \\str_case:nnF { #1 }\n      {\n        { theme }  { \\str_use:N \\g__fasttrig_tk_default_theme_str }\n        { bg }     { \\str_use:N \\g__fasttrig_tk_default_bg_str }\n        { dark }   { \\bool_if:NTF \\g__fasttrig_tk_default_dark_bool { true } { false } }\n        { radius } { \\dim_use:N \\g__fasttrig_tk_default_radius_dim }\n      }\n      { }",
              "packages": [
                {
                  "name": "fasttrig",
                  "purpose": "Gói chính cung cấp lệnh \\TrigThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\TrigThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\TrigTheme{sgk-vietnam}\nStyle đang kích hoạt: \\texttt{\\TrigThemeStyle{theme}}.",
              "previewLatex": "\\texttt{\\textbackslash TrigThemeStyle}\\;(\\text{gói }\\texttt{fasttrig.sty})",
              "exampleCaption": "Khai báo tại drivers/fasttrig-tikz-themes.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của TrigCompute.",
      "groups": [
        {
          "id": "trig-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong TrigCompute/src/ và TrigCompute/drivers/.",
          "commands": [
            {
              "id": "trig-compute-int-fasttrig-query-value-n-0",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_query_value:n",
              "title": "Hàm lõi expl3: \\fasttrig_query_value:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_query_value:n #1\n  { \\__fasttrig_val_split:w #1 . \\q_nil \\q_stop }\n\n\\cs_new:Npn \\__fasttrig_val_split:w #1 . #2 \\q_stop\n  {\n    \\tl_if_head_eq_meaning:nNTF { #2 } \\q_nil\n      { na }\n      { \\__fasttrig_val_split_ii:nw { #1 } #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_query_value:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_query_value:n",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_query\\_value:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-val-strict-get-nn-1",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_val_strict_get:nn",
              "title": "Hàm lõi expl3: \\__fasttrig_val_strict_get:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_val_strict_get:nn #1#2\n  {\n    \\prop_get:cnNTF { g__fasttrig_obj_#1_prop } { #2 } \\l_tmpa_tl\n      { \\tl_use:N \\l_tmpa_tl }\n      {\n        \\fasttrig_raise_msg:nnn { missing-field } { #1 } { #2 }\n        na\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_val_strict_get:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_val_strict_get:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_val\\_strict\\_get:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-val-strict-dot-w-2",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_val_strict_dot:w",
              "title": "Hàm lõi expl3: \\__fasttrig_val_strict_dot:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_val_strict_dot:w #1.#2\\q_stop\n  {\n    \\str_set:Nx \\l__fasttrig_acc_id_str { \\tl_trim_spaces:n { #1 } }\n    \\str_set:Nx \\l__fasttrig_acc_prop_str { \\tl_trim_spaces:n { #2 } }\n    \\prop_if_in:NVTF \\g__fasttrig_registry_prop \\l__fasttrig_acc_id_str\n      {\n        \\fasttrig_store_warm:V \\l__fasttrig_acc_id_str\n        \\__fasttrig_val_strict_get:VV \\l__fasttrig_acc_id_str \\l__fasttrig_acc_prop_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_val_strict_dot:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_val_strict_dot:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_val\\_strict\\_dot:w}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-query-print-nn-4",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_query_print:nn",
              "title": "Hàm lõi expl3: \\fasttrig_query_print:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_query_print:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_prt_id_key_str\n      \\str_set:Nn \\l__fasttrig_prt_fmt_str { auto }\n      \\int_set:Nn \\l__fasttrig_prt_dec_int { 4 }\n      \\str_set:Nn \\l__fasttrig_prt_mark_str { dot }\n      \\keys_set:nn { fasttrig / print } { #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_query_print:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_query_print:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_query\\_print:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-query-get-nn-6",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_query_get:nn",
              "title": "Hàm lõi expl3: \\fasttrig_query_get:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_query_get:nn #1#2\n  {\n    \\str_clear:N \\l__fasttrig_get_id_key_str\n    \\tl_clear:N \\l__fasttrig_get_into_tl\n    \\bool_set_false:N \\l__fasttrig_get_has_into_bool\n    \\keys_set:nn { fasttrig / get } { #2 }\n    \\bool_if:NTF \\l__fasttrig_get_has_into_bool\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_query_get:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_query_get:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_query\\_get:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-angle-eval-ratpi-n-7",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_angle_eval_ratpi:n",
              "title": "Hàm lõi expl3: \\fasttrig_angle_eval_ratpi:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-angle.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_angle_eval_ratpi:n #1\n  {\n    \\fasttrig_ratpi_normalize_pos:nN { #1 } \\l__fasttrig_ang_norm_tl\n    \\bool_set_false:N \\l__fasttrig_ang_is_qtwelve_bool\n    \\str_if_eq:eeT { \\__fasttrig_rp_exact:n{\\l__fasttrig_ang_norm_tl} } { true }\n      {\n        \\int_set:Nn \\l_tmpa_int { \\__fasttrig_rp_p:n{\\l__fasttrig_ang_norm_tl} }\n        \\int_set:Nn \\l_tmpb_int { \\__fasttrig_rp_q:n{\\l__fasttrig_ang_norm_tl} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_angle_eval_ratpi:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_angle_eval_ratpi:n",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_angle\\_eval\\_ratpi:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-angle-new-nn-9",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_angle_new:nn",
              "title": "Hàm lõi expl3: \\fasttrig_angle_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-angle.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_angle_new:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_ta_angle_str\n      \\str_set:Nn \\l__fasttrig_ta_unit_str { auto }\n      \\str_set:Nn \\l__fasttrig_ta_prange_str { symmetric }\n      \\bool_set_true:N \\l__fasttrig_ta_ok_bool\n      \\keys_set:nn { fasttrig / angle } { #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_angle_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_angle_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_angle\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-angle-convert-nn-11",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_angle_convert:nn",
              "title": "Hàm lõi expl3: \\fasttrig_angle_convert:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-angle.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_angle_convert:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_cv_id_str\n      \\str_clear:N \\l__fasttrig_cv_angle_str\n      \\str_set:Nn \\l__fasttrig_cv_to_str { rad }\n      \\str_if_empty:nTF { #1 }\n        { \\bool_set_true:N \\l__fasttrig_cv_print_bool }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_angle_convert:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_angle_convert:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_angle\\_convert:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-angle-from-value-nn-13",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_angle_from_value:nn",
              "title": "Hàm lõi expl3: \\fasttrig_angle_from_value:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-angle.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_angle_from_value:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_fv_given_str\n      \\str_clear:N \\l__fasttrig_fv_quad_str\n      \\str_clear:N \\l__fasttrig_fv_range_str\n      \\str_set:Nn \\l__fasttrig_fv_var_str { a }\n      \\str_clear:N \\l__fasttrig_fv_eval_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_angle_from_value:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_angle_from_value:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_angle\\_from\\_value:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-eq-solve-nn-15",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_eq_solve:nn",
              "title": "Hàm lõi expl3: \\fasttrig_eq_solve:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-equation.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_eq_solve:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_eq_expr_str\n      \\str_set:Nn \\l__fasttrig_eq_var_str { x }\n      \\str_set:Nn \\l__fasttrig_eq_ksym_str { k }\n      \\str_set:Nn \\l__fasttrig_eq_unit_str { rad }\n      \\bool_set_true:N \\l__fasttrig_eq_autodom_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_eq_solve:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_eq_solve:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_eq\\_solve:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-equation.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-extrema-solve-nn-17",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_extrema_solve:nn",
              "title": "Hàm lõi expl3: \\fasttrig_extrema_solve:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-extrema.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_extrema_solve:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_ex_expr_str\n      \\str_set:Nn \\l__fasttrig_ex_var_str { x }\n      \\str_set:Nn \\l__fasttrig_ex_dom_str { R }\n      \\bool_set_true:N \\l__fasttrig_ex_ok_bool\n      \\bool_set_false:N \\l__fasttrig_ex_has_dom_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_extrema_solve:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_extrema_solve:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_extrema\\_solve:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-extrema.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ineq-solve-nn-19",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ineq_solve:nn",
              "title": "Hàm lõi expl3: \\fasttrig_ineq_solve:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-inequality.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ineq_solve:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_iq_expr_str\n      \\str_set:Nn \\l__fasttrig_iq_var_str { x }\n      \\str_set:Nn \\l__fasttrig_iq_ksym_str { k }\n      \\str_set:Nn \\l__fasttrig_iq_unit_str { rad }\n      \\bool_set_true:N \\l__fasttrig_iq_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ineq_solve:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ineq_solve:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ineq\\_solve:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-inequality.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-msg-reset-20",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_msg_reset:",
              "title": "Hàm lõi expl3: \\fasttrig_msg_reset:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_msg_reset:\n  {\n    \\str_gclear:N \\g_fasttrig_last_error_str\n    \\int_gzero:N \\g_fasttrig_error_count_int\n  }\n\n\\cs_new_protected:Npn \\fasttrig_msg_error:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_msg_reset:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_msg_reset:",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_msg\\_reset:}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-msg-error-nn-21",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_msg_error:nn",
              "title": "Hàm lõi expl3: \\fasttrig_msg_error:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_msg_error:nn #1#2\n  {\n    \\str_gset:Nn \\g_fasttrig_last_error_str { #1 }\n    \\int_gincr:N \\g_fasttrig_error_count_int\n    \\bool_if:NTF \\g_fasttrig_silent_errors_bool\n      { \\msg_log:nnn { fasttrig } { #1 } { #2 } }\n      { \\msg_error:nnn { fasttrig } { #1 } { #2 } }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_msg_error:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_msg_error:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_msg\\_error:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-msg-error-nnn-22",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_msg_error:nnn",
              "title": "Hàm lõi expl3: \\fasttrig_msg_error:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_msg_error:nnn #1#2#3\n  {\n    \\str_gset:Nn \\g_fasttrig_last_error_str { #1 }\n    \\int_gincr:N \\g_fasttrig_error_count_int\n    \\bool_if:NTF \\g_fasttrig_silent_errors_bool\n      { \\msg_log:nnnn { fasttrig } { #1 } { #2 } { #3 } }\n      { \\msg_error:nnnn { fasttrig } { #1 } { #2 } { #3 } }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_msg_error:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_msg_error:nnn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_msg\\_error:nnn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-msg-error-nnnn-23",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_msg_error:nnnn",
              "title": "Hàm lõi expl3: \\fasttrig_msg_error:nnnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_msg_error:nnnn #1#2#3#4\n  {\n    \\str_gset:Nn \\g_fasttrig_last_error_str { #1 }\n    \\int_gincr:N \\g_fasttrig_error_count_int\n    \\bool_if:NTF \\g_fasttrig_silent_errors_bool\n      { \\msg_log:nnnnn { fasttrig } { #1 } { #2 } { #3 } { #4 } }\n      { \\msg_error:nnnnn { fasttrig } { #1 } { #2 } { #3 } { #4 } }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_msg_error:nnnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_msg_error:nnnn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_msg\\_error:nnnn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-msg-warning-nn-24",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_msg_warning:nn",
              "title": "Hàm lõi expl3: \\fasttrig_msg_warning:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_msg_warning:nn #1#2\n  {\n    \\msg_warning:nnn { fasttrig } { #1 } { #2 }\n  }\n\n% =============================================================================\n% 2. Exact Integer Utilities (Expandable)\n% =============================================================================",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_msg_warning:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_msg_warning:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_msg\\_warning:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-int-abs-n-25",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_int_abs:n",
              "title": "Hàm lõi expl3: \\fasttrig_int_abs:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_int_abs:n #1\n  { \\int_eval:n { \\int_abs:n { #1 } } }\n\n\\cs_new:Npn \\__fasttrig_gcd_pos:nn #1#2\n  {\n    \\int_compare:nNnTF { #2 } = { 0 }\n      { \\int_eval:n { #1 } }\n      { \\__fasttrig_gcd_pos:nn { #2 } { \\int_mod:nn { #1 } { #2 } } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_int_abs:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_int_abs:n",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_int\\_abs:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-int-gcd-nn-26",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_int_gcd:nn",
              "title": "Hàm lõi expl3: \\fasttrig_int_gcd:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_int_gcd:nn #1#2\n  {\n    \\__fasttrig_gcd_pos:nn\n      { \\int_abs:n { #1 } }\n      { \\int_abs:n { #2 } }\n  }\n\n\\cs_new:Npn \\fasttrig_int_lcm:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_int_gcd:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_int_gcd:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_int\\_gcd:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-int-lcm-nn-27",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_int_lcm:nn",
              "title": "Hàm lõi expl3: \\fasttrig_int_lcm:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_int_lcm:nn #1#2\n  {\n    \\int_compare:nNnTF { #1 } = { 0 }\n      { 0 }\n      {\n        \\int_compare:nNnTF { #2 } = { 0 }\n          { 0 }\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_int_lcm:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_int_lcm:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_int\\_lcm:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-int-floor-mod-nn-28",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_int_floor_mod:nn",
              "title": "Hàm lõi expl3: \\fasttrig_int_floor_mod:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_int_floor_mod:nn #1#2\n  {\n    \\int_eval:n\n      {\n        \\int_mod:nn\n          { \\int_mod:nn { #1 } { #2 } + ( #2 ) }\n          { #2 }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_int_floor_mod:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_int_floor_mod:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_int\\_floor\\_mod:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-int-floor-div-nn-29",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_int_floor_div:nn",
              "title": "Hàm lõi expl3: \\fasttrig_int_floor_div:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_int_floor_div:nn #1#2\n  {\n    \\int_eval:n\n      {\n        ( ( #1 ) - \\fasttrig_int_floor_mod:nn { #1 } { #2 } ) / ( #2 )\n      }\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_int_floor_div:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_int_floor_div:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_int\\_floor\\_div:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-int-squarefree-split-nnn-30",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_int_squarefree_split:nNN",
              "title": "Hàm lõi expl3: \\fasttrig_int_squarefree_split:nNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_int_squarefree_split:nNN #1#2#3\n  {\n    \\int_set:Nn #2 { 1 }\n    \\int_set:Nn \\l__fasttrig_sqf_rem_int { \\int_abs:n { #1 } }\n    \\int_compare:nNnTF { \\l__fasttrig_sqf_rem_int } = { 0 }\n      {\n        \\int_zero:N #2\n        \\int_zero:N #3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_int_squarefree_split:nNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_int_squarefree_split:nNN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_int\\_squarefree\\_split:nNN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-bigint-from-str-nn-31",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_bigint_from_str:nN",
              "title": "Hàm lõi expl3: \\fasttrig_bigint_from_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_bigint_from_str:nN #1#2\n  {\n    \\str_set:Nx \\l__fasttrig_bi_str { \\tl_trim_spaces:n { #1 } }\n    \\int_set:Nn \\l__fasttrig_bi_sign_int { 1 }\n    \\str_if_eq:eeTF { \\str_head:N \\l__fasttrig_bi_str } { - }\n      {\n        \\int_set:Nn \\l__fasttrig_bi_sign_int { -1 }\n        \\str_set:Nx \\l__fasttrig_bi_str { \\str_tail:N \\l__fasttrig_bi_str }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_bigint_from_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_bigint_from_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_bigint\\_from\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-bigint-to-str-nn-32",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_bigint_to_str:nN",
              "title": "Hàm lõi expl3: \\fasttrig_bigint_to_str:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_bigint_to_str:nN #1#2\n  {\n    \\__fasttrig_bi_unpack:nNN #1 \\l__fasttrig_bi_sign_int \\l__fasttrig_bi_limbs_seq\n    \\int_set:Nn \\l_tmpa_int { \\seq_count:N \\l__fasttrig_bi_limbs_seq }\n    \\str_clear:N \\l__fasttrig_bi_str\n    \\int_compare:nNnT { \\l__fasttrig_bi_sign_int } < { 0 }\n      { \\str_put_right:Nn \\l__fasttrig_bi_str { - } }\n    \\str_put_right:Nx \\l__fasttrig_bi_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_bigint_to_str:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_bigint_to_str:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_bigint\\_to\\_str:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-bigint-cmp-nnn-33",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_bigint_cmp:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_bigint_cmp:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_bigint_cmp:nnN #1#2#3\n  {\n    \\__fasttrig_bi_unpack:nNN #1 \\l_tmpa_int \\l__fasttrig_bi_a_seq\n    \\__fasttrig_bi_unpack:nNN #2 \\l_tmpb_int \\l__fasttrig_bi_b_seq\n    \\int_compare:nNnTF { \\l_tmpa_int } < { \\l_tmpb_int }\n      { \\int_set:Nn #3 { -1 } }\n      {\n        \\int_compare:nNnTF { \\l_tmpa_int } > { \\l_tmpb_int }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_bigint_cmp:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_bigint_cmp:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_bigint\\_cmp:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-bigint-add-nnn-34",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_bigint_add:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_bigint_add:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_bigint_add:nnN #1#2#3\n  {\n    \\__fasttrig_bi_unpack:nNN #1 \\l_tmpa_int \\l__fasttrig_bi_a_seq\n    \\__fasttrig_bi_unpack:nNN #2 \\l_tmpb_int \\l__fasttrig_bi_b_seq\n    \\int_compare:nNnTF { \\l_tmpa_int } = { \\l_tmpb_int }\n      {\n        \\__fasttrig_bi_add_abs_seqs:NNN\n          \\l__fasttrig_bi_a_seq \\l__fasttrig_bi_b_seq \\l__fasttrig_bi_res_seq",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_bigint_add:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_bigint_add:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_bigint\\_add:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-bigint-sub-nnn-35",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_bigint_sub:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_bigint_sub:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_bigint_sub:nnN #1#2#3\n  {\n    \\__fasttrig_bi_unpack:nNN {#2} \\l_tmpb_int \\l__fasttrig_bi_b_seq\n    \\bool_if:nTF\n      {\n        \\int_compare_p:nNn { \\seq_count:N \\l__fasttrig_bi_b_seq } = { 1 }\n        && \\int_compare_p:nNn { \\seq_item:Nn \\l__fasttrig_bi_b_seq { 1 } } = { 0 }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_bigint_sub:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_bigint_sub:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_bigint\\_sub:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-bigint-mul-nnn-36",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_bigint_mul:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_bigint_mul:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_bigint_mul:nnN #1#2#3\n  {\n    \\__fasttrig_bi_unpack:nNN #1 \\l_tmpa_int \\l__fasttrig_bi_a_seq\n    \\__fasttrig_bi_unpack:nNN #2 \\l_tmpb_int \\l__fasttrig_bi_b_seq\n    \\int_set:Nn \\l__fasttrig_bi_sign_int { \\l_tmpa_int * \\l_tmpb_int }\n    \\int_set:Nn \\l_tmpa_int { \\seq_count:N \\l__fasttrig_bi_a_seq }\n    \\int_set:Nn \\l_tmpb_int { \\seq_count:N \\l__fasttrig_bi_b_seq }\n    \\int_set:Nn \\l_tmpc_int { \\l_tmpa_int + \\l_tmpb_int }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_bigint_mul:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_bigint_mul:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_bigint\\_mul:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-round-half-away-nnnn-37",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_round_half_away:nnnN",
              "title": "Hàm lõi expl3: \\fasttrig_round_half_away:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_round_half_away:nnnN #1#2#3#4\n  {\n    \\str_set:Nx \\l__fasttrig_rnd_str { \\fp_to_decimal:n { #1 } }\n    \\bool_set_false:N \\l__fasttrig_rnd_neg_bool\n    \\str_if_eq:eeT { \\str_head:N \\l__fasttrig_rnd_str } { - }\n      {\n        \\bool_set_true:N \\l__fasttrig_rnd_neg_bool\n        \\str_set:Nx \\l__fasttrig_rnd_str { \\str_tail:N \\l__fasttrig_rnd_str }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_round_half_away:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_round_half_away:nnnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_round\\_half\\_away:nnnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-new-nnn-38",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_new:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_rat_new:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rat_new:nnN #1#2#3\n  {\n    \\int_set:Nn \\l_tmpa_int { #1 }\n    \\int_set:Nn \\l_tmpb_int { #2 }\n    \\int_compare:nNnT { \\l_tmpb_int } < { 0 }\n      {\n        \\int_set:Nn \\l_tmpa_int { -\\l_tmpa_int }\n        \\int_set:Nn \\l_tmpb_int { -\\l_tmpb_int }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_new:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_new:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_new:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-add-nnn-39",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_add:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_rat_add:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rat_add:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN\n      {\n        \\__fasttrig_rat_p:n { #1 } * \\__fasttrig_rat_q:n { #2 }\n        + \\__fasttrig_rat_p:n { #2 } * \\__fasttrig_rat_q:n { #1 }\n      }\n      { \\__fasttrig_rat_q:n { #1 } * \\__fasttrig_rat_q:n { #2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_add:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_add:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_add:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-sub-nnn-40",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_sub:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_rat_sub:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rat_sub:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN\n      {\n        \\__fasttrig_rat_p:n { #1 } * \\__fasttrig_rat_q:n { #2 }\n        - \\__fasttrig_rat_p:n { #2 } * \\__fasttrig_rat_q:n { #1 }\n      }\n      { \\__fasttrig_rat_q:n { #1 } * \\__fasttrig_rat_q:n { #2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_sub:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_sub:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_sub:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-mul-nnn-41",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_mul:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_rat_mul:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rat_mul:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN\n      { \\__fasttrig_rat_p:n { #1 } * \\__fasttrig_rat_p:n { #2 } }\n      { \\__fasttrig_rat_q:n { #1 } * \\__fasttrig_rat_q:n { #2 } }\n      #3\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_mul:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_mul:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_mul:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-div-nnn-42",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_div:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_rat_div:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rat_div:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN\n      { \\__fasttrig_rat_p:n { #1 } * \\__fasttrig_rat_q:n { #2 } }\n      { \\__fasttrig_rat_q:n { #1 } * \\__fasttrig_rat_p:n { #2 } }\n      #3\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_div:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_div:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_div:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-neg-nn-43",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_neg:nN",
              "title": "Hàm lõi expl3: \\fasttrig_rat_neg:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rat_neg:nN #1#2\n  {\n    \\tl_set:Nx #2\n      {\n        { \\int_eval:n { -\\__fasttrig_rat_p:n { #1 } } }\n        { \\__fasttrig_rat_q:n { #1 } }\n      }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_neg:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_neg:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_neg:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-cmp-nn-44",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_cmp:nn",
              "title": "Hàm lõi expl3: \\fasttrig_rat_cmp:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_rat_cmp:nn #1#2\n  {\n    \\int_compare:nNnTF\n      { \\__fasttrig_rat_p:n { #1 } * \\__fasttrig_rat_q:n { #2 } }\n      <\n      { \\__fasttrig_rat_p:n { #2 } * \\__fasttrig_rat_q:n { #1 } }\n      { -1 }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_cmp:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_cmp:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_cmp:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-to-fp-n-45",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_to_fp:n",
              "title": "Hàm lõi expl3: \\fasttrig_rat_to_fp:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_rat_to_fp:n #1\n  {\n    \\fp_eval:n { ( \\__fasttrig_rat_p:n { #1 } ) / ( \\__fasttrig_rat_q:n { #1 } ) }\n  }\n\n\\cs_new_protected:Npn \\fasttrig_rat_to_tex:nN #1#2\n  {\n    \\int_set:Nn \\l_tmpa_int { \\__fasttrig_rat_p:n { #1 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_to_fp:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_to_fp:n",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_to\\_fp:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rat-to-tex-nn-46",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rat_to_tex:nN",
              "title": "Hàm lõi expl3: \\fasttrig_rat_to_tex:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rat_to_tex:nN #1#2\n  {\n    \\int_set:Nn \\l_tmpa_int { \\__fasttrig_rat_p:n { #1 } }\n    \\int_set:Nn \\l_tmpb_int { \\__fasttrig_rat_q:n { #1 } }\n    \\int_compare:nNnTF { \\l_tmpb_int } = { 1 }\n      { \\tl_set:Nx #2 { \\int_use:N \\l_tmpa_int } }\n      {\n        \\int_compare:nNnTF { \\l_tmpa_int } < { 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rat_to_tex:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rat_to_tex:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rat\\_to\\_tex:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-new-exact-nnn-47",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_new_exact:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_new_exact:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_new_exact:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN { #1 } { #2 } \\l__fasttrig_rp_tmpa_tl\n    \\tl_set:Nx #3\n      {\n        { \\__fasttrig_rat_p:n { \\l__fasttrig_rp_tmpa_tl } }\n        { \\__fasttrig_rat_q:n { \\l__fasttrig_rp_tmpa_tl } }\n        {}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_new_exact:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_new_exact:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_new\\_exact:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-new-approx-nnnnn-48",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_new_approx:nnnnN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_new_approx:nnnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_new_approx:nnnnN #1#2#3#4#5\n  {\n    \\fasttrig_rat_new:nnN { #1 } { #2 } \\l_tmpa_tl\n    \\tl_set:Nx #5\n      {\n        { \\__fasttrig_rat_p:n { \\l_tmpa_tl } }\n        { \\__fasttrig_rat_q:n { \\l_tmpa_tl } }\n        { \\exp_not:n { #3 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_new_approx:nnnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_new_approx:nnnnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_new\\_approx:nnnnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-add-nnn-49",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_add:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_add:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_add:nnN #1#2#3\n  {\n    \\fasttrig_rat_add:nnN\n      { {\\__fasttrig_rp_p:n{#1}}{\\__fasttrig_rp_q:n{#1}} }\n      { {\\__fasttrig_rp_p:n{#2}}{\\__fasttrig_rp_q:n{#2}} }\n      \\l_tmpa_tl\n    \\bool_lazy_and:nnTF\n      { \\str_if_eq_p:ee { \\__fasttrig_rp_exact:n{#1} } { true } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_add:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_add:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_add:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-sub-nnn-50",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_sub:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_sub:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_sub:nnN #1#2#3\n  {\n    \\fasttrig_ratpi_neg:nN { #2 } \\l__fasttrig_rp_tmpb_tl\n    \\fasttrig_ratpi_add:nVN { #1 } \\l__fasttrig_rp_tmpb_tl #3\n  }\n\n\\cs_new_protected:Npn \\fasttrig_ratpi_neg:nN #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_sub:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_sub:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_sub:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-neg-nn-51",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_neg:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_neg:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_neg:nN #1#2\n  {\n    \\str_if_eq:eeTF { \\__fasttrig_rp_exact:n{#1} } { true }\n      {\n        \\tl_set:Nx #2\n          {\n            { \\int_eval:n { -\\__fasttrig_rp_p:n{#1} } }\n            { \\__fasttrig_rp_q:n{#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_neg:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_neg:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_neg:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-scale-rat-nnn-52",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_scale_rat:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_scale_rat:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_scale_rat:nnN #1#2#3\n  {\n    \\fasttrig_rat_mul:nnN\n      { {\\__fasttrig_rp_p:n{#1}}{\\__fasttrig_rp_q:n{#1}} }\n      { #2 }\n      \\l_tmpa_tl\n    \\str_if_eq:eeTF { \\__fasttrig_rp_exact:n{#1} } { true }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_scale_rat:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_scale_rat:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_scale\\_rat:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-div-rat-nnn-53",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_div_rat:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_div_rat:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_div_rat:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN { \\__fasttrig_rat_q:n{#2} } { \\__fasttrig_rat_p:n{#2} } \\l__fasttrig_rp_tmpc_tl\n    \\fasttrig_ratpi_scale_rat:nVN { #1 } \\l__fasttrig_rp_tmpc_tl #3\n  }\n\n% Normalize to [0, 2*pi)\n\\cs_new_protected:Npn \\fasttrig_ratpi_normalize_pos:nN #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_div_rat:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_div_rat:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_div\\_rat:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-normalize-pos-nn-54",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_normalize_pos:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_normalize_pos:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_normalize_pos:nN #1#2\n  {\n    \\str_if_eq:eeTF { \\__fasttrig_rp_exact:n{#1} } { true }\n      {\n        \\int_set:Nn \\l_tmpa_int { \\__fasttrig_rp_p:n{#1} }\n        \\int_set:Nn \\l_tmpb_int { \\__fasttrig_rp_q:n{#1} }\n        \\int_set:Nn \\l_tmpc_int\n          { \\fasttrig_int_floor_mod:nn { \\l_tmpa_int } { 2 * \\l_tmpb_int } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_normalize_pos:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_normalize_pos:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_normalize\\_pos:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-normalize-principal-nn-55",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_normalize_principal:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_normalize_principal:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_normalize_principal:nN #1#2\n  {\n    \\fasttrig_ratpi_normalize_pos:nN { #1 } \\l__fasttrig_rp_tmpb_tl\n    \\str_if_eq:eeTF { \\__fasttrig_rp_exact:n{\\l__fasttrig_rp_tmpb_tl} } { true }\n      {\n        \\int_set:Nn \\l_tmpa_int { \\__fasttrig_rp_p:n{\\l__fasttrig_rp_tmpb_tl} }\n        \\int_set:Nn \\l_tmpb_int { \\__fasttrig_rp_q:n{\\l__fasttrig_rp_tmpb_tl} }\n        \\int_compare:nNnT { \\l_tmpa_int } > { \\l_tmpb_int }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_normalize_principal:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_normalize_principal:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_normalize\\_principal:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-turns-nn-56",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_turns:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_turns:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_turns:nN #1#2\n  {\n    \\str_if_eq:eeTF { \\__fasttrig_rp_exact:n{#1} } { true }\n      {\n        \\fasttrig_ratpi_normalize_principal:nN { #1 } \\l__fasttrig_rp_tmpc_tl\n        \\fasttrig_rat_sub:nnN\n          { {\\__fasttrig_rp_p:n{#1}}{\\__fasttrig_rp_q:n{#1}} }\n          { {\\__fasttrig_rp_p:n{\\l__fasttrig_rp_tmpc_tl}}{\\__fasttrig_rp_q:n{\\l__fasttrig_rp_tmpc_tl}} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_turns:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_turns:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_turns:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-same-point-nn-57",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_same_point:nn",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_same_point:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_protected_conditional:Npnn \\fasttrig_ratpi_same_point:nn #1#2 { TF }\n  {\n    \\fasttrig_ratpi_normalize_pos:nN { #1 } \\l__fasttrig_rp_cmpa_tl\n    \\fasttrig_ratpi_normalize_pos:nN { #2 } \\l__fasttrig_rp_cmpb_tl\n    \\bool_lazy_and:nnTF\n      { \\str_if_eq_p:ee { \\__fasttrig_rp_exact:n{\\l__fasttrig_rp_cmpa_tl} } { true } }\n      { \\str_if_eq_p:ee { \\__fasttrig_rp_exact:n{\\l__fasttrig_rp_cmpb_tl} } { true } }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_same_point:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_same_point:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_same\\_point:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-lcm-period-nn-58",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_lcm_period:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_lcm_period:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_lcm_period:nN #1#2\n  {\n    \\int_zero:N \\l_tmpa_int\n    \\int_set:Nn \\l_tmpb_int { 1 }\n    \\clist_map_inline:nn { #1 }\n      {\n        \\int_set:Nn \\l_tmpc_int { \\int_abs:n { \\__fasttrig_rp_p:n{##1} } }\n        \\int_set:Nn \\l__fasttrig_sqf_p_int { \\__fasttrig_rp_q:n{##1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_lcm_period:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_lcm_period:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_lcm\\_period:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-to-fp-n-59",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_to_fp:n",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_to_fp:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fasttrig_ratpi_to_fp:n #1\n  {\n    \\fp_eval:n\n      {\n        ( \\__fasttrig_rp_p:n{#1} ) * \\c_pi_fp / ( \\__fasttrig_rp_q:n{#1} )\n        + ( \\__fasttrig_rp_dfp:n{#1} )\n      }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_to_fp:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_to_fp:n",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_to\\_fp:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-to-deg-rat-nn-60",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_to_deg_rat:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_to_deg_rat:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_to_deg_rat:nN #1#2\n  {\n    \\fasttrig_rat_mul:nnN\n      { {\\__fasttrig_rp_p:n{#1}}{\\__fasttrig_rp_q:n{#1}} }\n      { {180}{1} }\n      #2\n  }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_to_deg_rat:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_to_deg_rat:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_to\\_deg\\_rat:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-to-dms-nn-61",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_to_dms:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_to_dms:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_to_dms:nN #1#2\n  {\n    \\fp_set:Nn \\l_tmpa_fp { ( \\fasttrig_ratpi_to_fp:n{#1} ) * 180 / \\c_pi_fp }\n    \\bool_set_false:N \\l__fasttrig_rnd_neg_bool\n    \\fp_compare:nNnT { \\l_tmpa_fp } < { 0 }\n      {\n        \\bool_set_true:N \\l__fasttrig_rnd_neg_bool\n        \\fp_set:Nn \\l_tmpa_fp { -\\l_tmpa_fp }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_to_dms:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_to_dms:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_to\\_dms:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ratpi-to-tex-nn-62",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_ratpi_to_tex:nN",
              "title": "Hàm lõi expl3: \\fasttrig_ratpi_to_tex:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_ratpi_to_tex:nN #1#2\n  {\n    \\str_if_eq:eeTF { \\__fasttrig_rp_exact:n{#1} } { true }\n      {\n        \\int_set:Nn \\l_tmpa_int { \\__fasttrig_rp_p:n{#1} }\n        \\int_set:Nn \\l_tmpb_int { \\__fasttrig_rp_q:n{#1} }\n        \\int_compare:nNnTF { \\l_tmpa_int } = { 0 }\n          { \\tl_set:Nn #2 { 0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_ratpi_to_tex:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_ratpi_to_tex:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_ratpi\\_to\\_tex:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rad-new-qtwelve-nnnnnn-63",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rad_new_qtwelve:nnnnnN",
              "title": "Hàm lõi expl3: \\fasttrig_rad_new_qtwelve:nnnnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rad_new_qtwelve:nnnnnN #1#2#3#4#5#6\n  { \\__fasttrig_rad_norm_qtwelve:nnnnnN {#1}{#2}{#3}{#4}{#5} #6 }\n\n\\int_new:N \\l__fasttrig_rad_norm_int\n\\int_new:N \\l__fasttrig_rad_qd_a_int\n\\int_new:N \\l__fasttrig_rad_qd_b_int\n\\int_new:N \\l__fasttrig_rad_qd_c_int\n\\int_new:N \\l__fasttrig_rad_sqf_s_int",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rad_new_qtwelve:nnnnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rad_new_qtwelve:nnnnnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rad\\_new\\_qtwelve:nnnnnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rad-new-qd-nnnnn-64",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rad_new_qd:nnnnN",
              "title": "Hàm lõi expl3: \\fasttrig_rad_new_qd:nnnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rad_new_qd:nnnnN #1#2#3#4#5\n  {\n    \\int_set:Nn \\l__fasttrig_rad_qd_a_int { #1 }\n    \\int_set:Nn \\l__fasttrig_rad_qd_b_int { #2 }\n    \\int_set:Nn \\l__fasttrig_rad_qd_c_int { #4 }\n    \\int_compare:nNnT { \\l__fasttrig_rad_qd_c_int } < { 0 }\n      {\n        \\int_set:Nn \\l__fasttrig_rad_qd_a_int { -\\l__fasttrig_rad_qd_a_int }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rad_new_qd:nnnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rad_new_qd:nnnnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rad\\_new\\_qd:nnnnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rad-from-rat-nnn-65",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rad_from_rat:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_rad_from_rat:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rad_from_rat:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN { #1 } { #2 } \\l_tmpa_tl\n    \\fasttrig_rad_new_qtwelve:nnnnnN\n      {\\__fasttrig_rat_p:n{\\l_tmpa_tl}}{0}{0}{0}{\\__fasttrig_rat_q:n{\\l_tmpa_tl}} #3\n  }\n\n\\tl_new:N \\l__fasttrig_rad_tmpa_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rad_from_rat:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rad_from_rat:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rad\\_from\\_rat:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rad-sqrt-rat-nnn-66",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rad_sqrt_rat:nnN",
              "title": "Hàm lõi expl3: \\fasttrig_rad_sqrt_rat:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rad_sqrt_rat:nnN #1#2#3\n  {\n    \\fasttrig_rat_new:nnN { #1 } { #2 } \\l__fasttrig_rad_tmpa_tl\n    \\int_set:Nn \\l_tmpa_int { \\__fasttrig_rat_p:n{\\l__fasttrig_rad_tmpa_tl} }\n    \\int_set:Nn \\l_tmpb_int { \\__fasttrig_rat_q:n{\\l__fasttrig_rad_tmpa_tl} }\n    \\fasttrig_rad_new_qd:nnnnN\n      {0}{1}{\\int_eval:n{\\l_tmpa_int * \\l_tmpb_int}}{\\int_use:N \\l_tmpb_int} #3\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rad_sqrt_rat:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rad_sqrt_rat:nnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rad\\_sqrt\\_rat:nnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-rad-neg-nn-67",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_rad_neg:nN",
              "title": "Hàm lõi expl3: \\fasttrig_rad_neg:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_rad_neg:nN #1#2\n  {\n    \\str_if_eq:eeTF { \\__fasttrig_rad_tag:n{#1} } { q12 }\n      {\n        \\__fasttrig_rad_read_qtwelve:nNNNNN {#1}\n          \\l__fasttrig_rad_a_int \\l__fasttrig_rad_b_int \\l__fasttrig_rad_c_int \\l__fasttrig_rad_d_int \\l__fasttrig_rad_k_int\n        \\fasttrig_rad_new_qtwelve:nnnnnN\n          {-\\l__fasttrig_rad_a_int}{-\\l__fasttrig_rad_b_int}{-\\l__fasttrig_rad_c_int}{-\\l__fasttrig_rad_d_int}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_rad_neg:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_rad_neg:nN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_rad\\_neg:nN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-raise-msg-nnn-68",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_raise_msg:nnn",
              "title": "Hàm lõi expl3: \\fasttrig_raise_msg:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_raise_msg:nnn #1#2#3\n  {\n    \\str_case:VnF \\g__fasttrig_on_error_tl\n      {\n        { silent }  { }\n        { warning } { \\msg_warning:nnnn { fasttrig } { #1 } { #2 } { #3 } }\n      }\n      { \\fasttrig_msg_error:nnn { #1 } { #2 } { #3 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_raise_msg:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_raise_msg:nnn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_raise\\_msg:nnn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-ver-code-w-70",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_ver_code:w",
              "title": "Hàm lõi expl3: \\__fasttrig_ver_code:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fasttrig_ver_code:w #1.#2.#3 \\q_stop\n  { \\int_eval:n { (#1) * 10000 + (#2) * 100 + (#3) } }\n\\cs_new_protected:Npn \\__fasttrig_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_ver_code:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_ver_code:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_ver\\_code:w}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-require-version-n-71",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_require_version:n",
              "title": "Hàm lõi expl3: \\__fasttrig_require_version:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_require_version:n #1\n  {\n    \\tl_set:Nx \\l_tmpa_tl { \\tl_trim_spaces:n { #1 } }\n    \\seq_set_split:NnV \\l_tmpa_seq { . } \\l_tmpa_tl\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 2 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0 } }\n    \\int_compare:nNnT { \\seq_count:N \\l_tmpa_seq } = { 1 }\n      { \\tl_put_right:Nn \\l_tmpa_tl { .0.0 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_require_version:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_require_version:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_require\\_version:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-setup-restore-nnn-72",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_setup_restore:nnn",
              "title": "Hàm lõi expl3: \\__fasttrig_setup_restore:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_setup_restore:nnn #1#2#3\n  {\n    \\tl_gset:Nn \\g__fasttrig_on_error_tl { #1 }\n    \\tl_gset:Nn \\g__fasttrig_locale_tl { #2 }\n    \\tl_gset:Nn \\g__fasttrig_backend_tl { #3 }\n  }\n\\cs_new_protected:Npn \\__fasttrig_setup_restore_pack:n #1\n  { \\__fasttrig_setup_restore:nnn #1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_setup_restore:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_setup_restore:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_setup\\_restore:nnn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-setup-restore-pack-n-73",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_setup_restore_pack:n",
              "title": "Hàm lõi expl3: \\__fasttrig_setup_restore_pack:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_setup_restore_pack:n #1\n  { \\__fasttrig_setup_restore:nnn #1 }\n\\cs_generate_variant:Nn \\__fasttrig_setup_restore_pack:n { V }\n\n\\NewDocumentCommand \\TrigSetupPush { }\n  {\n    \\seq_gput_right:Nx \\g__fasttrig_setup_stack_seq\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_setup_restore_pack:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_setup_restore_pack:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_setup\\_restore\\_pack:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-model-run-nn-75",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_model_run:nn",
              "title": "Hàm lõi expl3: \\fasttrig_model_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-model.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_model_run:nn #1#2\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_mod_type_str { ferris-wheel }\n      \\str_set:Nn \\l__fasttrig_mod_start_str { bottom }\n      \\fp_zero:N \\l__fasttrig_mod_R_fp\n      \\fp_zero:N \\l__fasttrig_mod_hc_fp\n      \\fp_set:Nn \\l__fasttrig_mod_T_fp { 1 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_model_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_model_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_model\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-model.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-param-eq-solve-nn-77",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_param_eq_solve:nn",
              "title": "Hàm lõi expl3: \\fasttrig_param_eq_solve:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-param.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_param_eq_solve:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_pm_expr_str\n      \\str_set:Nn \\l__fasttrig_pm_param_str { m }\n      \\str_set:Nn \\l__fasttrig_pm_cond_str { has-solution }\n      \\str_set:Nn \\l__fasttrig_pm_int_str { R }\n      \\bool_set_true:N \\l__fasttrig_pm_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_param_eq_solve:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_param_eq_solve:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_param\\_eq\\_solve:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-param.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-dispatch-target-keys-nnnn-78",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_dispatch_target_keys:nnnN",
              "title": "Hàm lõi expl3: \\fasttrig_dispatch_target_keys:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-parser.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_dispatch_target_keys:nnnN #1#2#3#4\n  {\n    \\str_set:Nx \\l__fasttrig_disp_pos_str { \\tl_trim_spaces:e { #1 } }\n    \\str_clear:N \\l__fasttrig_disp_kv_id_str\n    \\clist_clear:N \\l__fasttrig_disp_rest_clist\n    \\bool_set_true:N \\l__fasttrig_disp_ok_bool\n    \\clist_map_inline:nn { #2 }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_dispatch_target_keys:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_dispatch_target_keys:nnnN",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_dispatch\\_target\\_keys:nnnN}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-parser.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-roots-new-nn-80",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_roots_new:nn",
              "title": "Hàm lõi expl3: \\fasttrig_roots_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-roots.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_roots_new:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_rs_fams_str\n      \\str_clear:N \\l__fasttrig_rs_src_str\n      \\str_set:Nn \\l__fasttrig_rs_var_str { x }\n      \\str_set:Nn \\l__fasttrig_rs_ksym_str { k }\n      \\bool_set_false:N \\l__fasttrig_rs_pm_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_roots_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_roots_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_roots\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-roots-combine-nn-81",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_roots_combine:nn",
              "title": "Hàm lõi expl3: \\fasttrig_roots_combine:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-roots.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_roots_combine:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_rs_fams_str\n      \\str_clear:N \\l__fasttrig_rs_src_str\n      \\str_set:Nn \\l__fasttrig_rs_var_str { x }\n      \\str_set:Nn \\l__fasttrig_rs_ksym_str { k }\n      \\bool_set_true:N \\l__fasttrig_rs_pm_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_roots_combine:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_roots_combine:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_roots\\_combine:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-roots-exclude-nn-83",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_roots_exclude:nn",
              "title": "Hàm lõi expl3: \\fasttrig_roots_exclude:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-roots.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_roots_exclude:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_exr_excl_str\n      \\str_clear:N \\l__fasttrig_exr_into_str\n      \\bool_set_true:N \\l__fasttrig_exr_pm_bool\n      \\bool_set_true:N \\l__fasttrig_exr_ok_bool\n      \\keys_set:nn { fasttrig / exclude-roots } { #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_roots_exclude:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_roots_exclude:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_roots\\_exclude:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-roots-filter-nn-85",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_roots_filter:nn",
              "title": "Hàm lõi expl3: \\fasttrig_roots_filter:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-roots.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_roots_filter:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_fd_int_str\n      \\str_clear:N \\l__fasttrig_fd_into_str\n      \\bool_set_true:N \\l__fasttrig_fd_ok_bool\n      \\keys_set:nn { fasttrig / filter-domain } { #2 }\n      \\str_if_empty:NT \\l__fasttrig_fd_int_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_roots_filter:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_roots_filter:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_roots\\_filter:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-store-drop-id-n-86",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_store_drop_id:n",
              "title": "Hàm lõi expl3: \\__fasttrig_store_drop_id:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_store_drop_id:n #1\n  {\n    \\prop_if_exist:cT { g__fasttrig_obj_#1_prop }\n      { \\prop_gclear:c { g__fasttrig_obj_#1_prop } }\n    \\prop_gremove:Nn \\g__fasttrig_registry_prop { #1 }\n  }\n\\cs_generate_variant:Nn \\__fasttrig_store_drop_id:n { V }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_store_drop_id:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_store_drop_id:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_store\\_drop\\_id:n}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-store.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-reduce-run-nn-88",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_reduce_run:nn",
              "title": "Hàm lõi expl3: \\fasttrig_reduce_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-transform.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_reduce_run:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_red_expr_str\n      \\str_set:Nn \\l__fasttrig_red_var_str { x }\n      \\bool_set_true:N \\l__fasttrig_red_ok_bool\n      \\keys_set:nn { fasttrig / reduce } { #2 }\n      \\str_if_empty:NT \\l__fasttrig_red_expr_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_reduce_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_reduce_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_reduce\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-transform.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-identity-run-nn-90",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_identity_run:nn",
              "title": "Hàm lõi expl3: \\fasttrig_identity_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-transform.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_identity_run:nn #1#2\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_id_op_str { harmonic }\n      \\str_clear:N \\l__fasttrig_id_expr_str\n      \\str_set:Nn \\l__fasttrig_id_target_str { sin }\n      \\bool_set_true:N \\l__fasttrig_id_ok_bool\n      \\tl_set:Nn \\l__fasttrig_id_amp_tl { na }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_identity_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_identity_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_identity\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-transform.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-triangle-solve-nn-92",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_triangle_solve:nn",
              "title": "Hàm lõi expl3: \\fasttrig_triangle_solve:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-triangle.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_triangle_solve:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_tri_a_str\n      \\str_clear:N \\l__fasttrig_tri_b_str\n      \\str_clear:N \\l__fasttrig_tri_c_str\n      \\str_clear:N \\l__fasttrig_tri_A_str\n      \\str_clear:N \\l__fasttrig_tri_B_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_triangle_solve:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_triangle_solve:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_triangle\\_solve:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-triangle.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-verify-run-nn-94",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_verify_run:nn",
              "title": "Hàm lõi expl3: \\fasttrig_verify_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-verify.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_verify_run:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_vf_lhs_str\n      \\str_clear:N \\l__fasttrig_vf_rhs_str\n      \\str_set:Nn \\l__fasttrig_vf_var_str { x }\n      \\str_set:Nn \\l__fasttrig_vf_ctx_str { general }\n      \\bool_set_true:N \\l__fasttrig_vf_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_verify_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_verify_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_verify\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-verify.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-wave-new-nn-96",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\fasttrig_wave_new:nn",
              "title": "Hàm lõi expl3: \\fasttrig_wave_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fasttrig-wave.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fasttrig_wave_new:nn #1#2\n  {\n    \\group_begin:\n      \\str_clear:N \\l__fasttrig_wv_expr_str\n      \\str_set:Nn \\l__fasttrig_wv_var_str { x }\n      \\bool_set_true:N \\l__fasttrig_wv_ok_bool\n      \\keys_set:nn { fasttrig / wave } { #2 }\n      \\str_if_empty:NT \\l__fasttrig_wv_expr_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fasttrig_wave_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fasttrig_wave_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fasttrig\\_wave\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fasttrig-wave.sty"
            },
            {
              "id": "trig-compute-int-fasttrig-tk-apply-theme-n-117",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_tk_apply_theme:n",
              "title": "Hàm lõi expl3: \\__fasttrig_tk_apply_theme:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fasttrig-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_tk_apply_theme:n #1\n  {\n    \\str_set:Nx \\l_tmpa_str { #1 }\n    \\str_if_empty:NT \\l_tmpa_str\n      { \\str_set_eq:NN \\l_tmpa_str \\g__fasttrig_tk_default_theme_str }\n    \\prop_get:NVNTF \\g__fasttrig_tk_styles_prop \\l_tmpa_str \\l_tmpa_tl\n      {\n        \\str_set:Nx \\l__fasttrig_tk_preset_str { \\tl_item:Nn \\l_tmpa_tl { 1 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_tk_apply_theme:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_tk_apply_theme:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_tk\\_apply\\_theme:n}",
              "exampleCaption": "Định nghĩa tại drivers/fasttrig-tikz-themes.code.tex"
            },
            {
              "id": "trig-compute-int-fasttrig-tk-set-n-119",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_tk_set:n",
              "title": "Hàm lõi expl3: \\__fasttrig_tk_set:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fasttrig-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_tk_set:n #1\n  { \\keys_set:nn { fasttrig / tikz-set } { #1 } }\n\n% 5. Internal Helper: \\__fasttrig_tk_define_style:nn\n\\keys_define:nn { fasttrig / tikz-define-style }\n  {\n    preset        .str_set:N  = \\l__fasttrig_tk_preset_str,\n    bg            .str_set:N  = \\l__fasttrig_tk_bg_str,",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_tk_set:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_tk_set:n",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_tk\\_set:n}",
              "exampleCaption": "Định nghĩa tại drivers/fasttrig-tikz-themes.code.tex"
            },
            {
              "id": "trig-compute-int-fasttrig-tk-define-style-nn-121",
              "groupId": "trig-compute-internal-expl3",
              "name": "\\__fasttrig_tk_define_style:nn",
              "title": "Hàm lõi expl3: \\__fasttrig_tk_define_style:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fasttrig-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fasttrig_tk_define_style:nn #1#2\n  {\n    \\group_begin:\n      \\str_set:Nn \\l__fasttrig_tk_preset_str { sgk-vietnam }\n      \\str_set:Nn \\l__fasttrig_tk_bg_str { auto }\n      \\bool_set_false:N \\l__fasttrig_tk_dark_bool\n      \\dim_set_eq:NN \\l__fasttrig_tk_radius_dim \\g__fasttrig_tk_default_radius_dim\n      \\str_clear:N \\l__fasttrig_tk_caxis_str",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fasttrig_tk_define_style:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fasttrig_tk_define_style:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fasttrig\\_tk\\_define\\_style:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fasttrig-tikz-themes.code.tex"
            }
          ]
        },
        {
          "id": "trig-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fasttrig.sty.",
          "commands": [
            {
              "id": "trig-compute-key-fasttrig-print-3",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / print",
              "title": "Không gian khóa l3keys: fasttrig / print",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / print trong src/fasttrig-access.sty.",
              "definition": "\\keys_define:nn { fasttrig / print }\n  {\n    id           .str_set:N = \\l__fasttrig_prt_id_key_str,\n    fmt          .str_set:N = \\l__fasttrig_prt_fmt_str,\n    decimals     .int_set:N = \\l__fasttrig_prt_dec_int,\n    decimal-mark .str_set:N = \\l__fasttrig_prt_mark_str,\n    unknown      .code:n    =\n      { \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigPrint } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / print } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / print } { }",
              "previewLatex": "\\texttt{fasttrig / print}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-get-5",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / get",
              "title": "Không gian khóa l3keys: fasttrig / get",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / get trong src/fasttrig-access.sty.",
              "definition": "\\keys_define:nn { fasttrig / get }\n  {\n    id      .str_set:N = \\l__fasttrig_get_id_key_str,\n    into    .code:n    =\n      {\n        \\tl_set:Nn \\l__fasttrig_get_into_tl { #1 }\n        \\bool_set_true:N \\l__fasttrig_get_has_into_bool\n      },\n    unknown .code:n    =\n      { \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigGet } }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / get } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / get } { }",
              "previewLatex": "\\texttt{fasttrig / get}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-access.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-angle-8",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / angle",
              "title": "Không gian khóa l3keys: fasttrig / angle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / angle trong src/fasttrig-angle.sty.",
              "definition": "\\keys_define:nn { fasttrig / angle }\n  {\n    angle           .str_set:N = \\l__fasttrig_ta_angle_str,\n    unit            .str_set:N = \\l__fasttrig_ta_unit_str,\n    principal-range .str_set:N = \\l__fasttrig_ta_prange_str,\n    unknown         .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigAngle }\n        \\bool_set_false:N \\l__fasttrig_ta_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / angle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / angle } { }",
              "previewLatex": "\\texttt{fasttrig / angle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-convert-10",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / convert",
              "title": "Không gian khóa l3keys: fasttrig / convert",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / convert trong src/fasttrig-angle.sty.",
              "definition": "\\keys_define:nn { fasttrig / convert }\n  {\n    id      .str_set:N  = \\l__fasttrig_cv_id_str,\n    angle   .str_set:N  = \\l__fasttrig_cv_angle_str,\n    to      .str_set:N  = \\l__fasttrig_cv_to_str,\n    print   .bool_set:N = \\l__fasttrig_cv_print_bool,\n    unknown .code:n     =\n      { \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigConvert } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / convert } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / convert } { }",
              "previewLatex": "\\texttt{fasttrig / convert}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-from-value-12",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / from-value",
              "title": "Không gian khóa l3keys: fasttrig / from-value",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / from-value trong src/fasttrig-angle.sty.",
              "definition": "\\keys_define:nn { fasttrig / from-value }\n  {\n    given    .str_set:N = \\l__fasttrig_fv_given_str,\n    quadrant .str_set:N = \\l__fasttrig_fv_quad_str,\n    range    .str_set:N = \\l__fasttrig_fv_range_str,\n    var      .str_set:N = \\l__fasttrig_fv_var_str,\n    eval     .str_set:N = \\l__fasttrig_fv_eval_str,\n    unknown  .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigFromValue }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / from-value } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / from-value } { }",
              "previewLatex": "\\texttt{fasttrig / from-value}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-angle.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-equation-14",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / equation",
              "title": "Không gian khóa l3keys: fasttrig / equation",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / equation trong src/fasttrig-equation.sty.",
              "definition": "\\keys_define:nn { fasttrig / equation }\n  {\n    expr        .str_set:N  = \\l__fasttrig_eq_expr_str,\n    var         .str_set:N  = \\l__fasttrig_eq_var_str,\n    k-symbol    .str_set:N  = \\l__fasttrig_eq_ksym_str,\n    unit        .str_set:N  = \\l__fasttrig_eq_unit_str,\n    auto-domain .bool_set:N = \\l__fasttrig_eq_autodom_bool,\n    unknown     .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigSolveEq }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / equation } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / equation } { }",
              "previewLatex": "\\texttt{fasttrig / equation}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-equation.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-extrema-16",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / extrema",
              "title": "Không gian khóa l3keys: fasttrig / extrema",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / extrema trong src/fasttrig-extrema.sty.",
              "definition": "\\keys_define:nn { fasttrig / extrema }\n  {\n    expr    .str_set:N = \\l__fasttrig_ex_expr_str,\n    var     .str_set:N = \\l__fasttrig_ex_var_str,\n    domain  .str_set:N = \\l__fasttrig_ex_dom_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigExtrema }\n        \\bool_set_false:N \\l__fasttrig_ex_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / extrema } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / extrema } { }",
              "previewLatex": "\\texttt{fasttrig / extrema}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-extrema.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-inequality-18",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / inequality",
              "title": "Không gian khóa l3keys: fasttrig / inequality",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / inequality trong src/fasttrig-inequality.sty.",
              "definition": "\\keys_define:nn { fasttrig / inequality }\n  {\n    expr     .str_set:N = \\l__fasttrig_iq_expr_str,\n    var      .str_set:N = \\l__fasttrig_iq_var_str,\n    k-symbol .str_set:N = \\l__fasttrig_iq_ksym_str,\n    unit     .str_set:N = \\l__fasttrig_iq_unit_str,\n    unknown  .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigSolveIneq }\n        \\bool_set_false:N \\l__fasttrig_iq_ok_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / inequality } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / inequality } { }",
              "previewLatex": "\\texttt{fasttrig / inequality}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-inequality.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-setup-69",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / setup",
              "title": "Không gian khóa l3keys: fasttrig / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / setup trong src/fasttrig-kernel.sty.",
              "definition": "\\keys_define:nn { fasttrig / setup }\n  {\n    on-error .choices:nn = { error, warning, silent }\n      { \\tl_gset:NV \\g__fasttrig_on_error_tl \\l_keys_choice_tl },\n    locale .tl_gset:N = \\g__fasttrig_locale_tl,\n    backend .choices:nn = { exact, fp }\n      { \\tl_gset:NV \\g__fasttrig_backend_tl \\l_keys_choice_tl },\n    unknown .code:n = { }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / setup } { }",
              "previewLatex": "\\texttt{fasttrig / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-kernel.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-model-74",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / model",
              "title": "Không gian khóa l3keys: fasttrig / model",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / model trong src/fasttrig-model.sty.",
              "definition": "\\keys_define:nn { fasttrig / model }\n  {\n    type          .str_set:N = \\l__fasttrig_mod_type_str,\n    radius        .fp_set:N  = \\l__fasttrig_mod_R_fp,\n    amplitude     .fp_set:N  = \\l__fasttrig_mod_R_fp,\n    center-height .fp_set:N  = \\l__fasttrig_mod_hc_fp,\n    shift         .fp_set:N  = \\l__fasttrig_mod_hc_fp,\n    period        .fp_set:N  = \\l__fasttrig_mod_T_fp,\n    phase         .fp_set:N  = \\l__fasttrig_mod_phi_fp,\n    start-pos     .str_set:N = \\l__fasttrig_mod_start_str,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / model } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / model } { }",
              "previewLatex": "\\texttt{fasttrig / model}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-model.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-param-eq-76",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / param-eq",
              "title": "Không gian khóa l3keys: fasttrig / param-eq",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / param-eq trong src/fasttrig-param.sty.",
              "definition": "\\keys_define:nn { fasttrig / param-eq }\n  {\n    expr     .str_set:N = \\l__fasttrig_pm_expr_str,\n    param    .str_set:N = \\l__fasttrig_pm_param_str,\n    cond     .str_set:N = \\l__fasttrig_pm_cond_str,\n    interval .str_set:N = \\l__fasttrig_pm_int_str,\n    unknown  .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigParamEq }\n        \\bool_set_false:N \\l__fasttrig_pm_ok_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / param-eq } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / param-eq } { }",
              "previewLatex": "\\texttt{fasttrig / param-eq}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-param.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-rootset-79",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / rootset",
              "title": "Không gian khóa l3keys: fasttrig / rootset",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / rootset trong src/fasttrig-roots.sty.",
              "definition": "\\keys_define:nn { fasttrig / rootset }\n  {\n    families  .str_set:N  = \\l__fasttrig_rs_fams_str,\n    source    .str_set:N  = \\l__fasttrig_rs_src_str,\n    var       .str_set:N  = \\l__fasttrig_rs_var_str,\n    k-symbol  .str_set:N  = \\l__fasttrig_rs_ksym_str,\n    prefer-pm .bool_set:N = \\l__fasttrig_rs_pm_bool,\n    unknown   .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigRootSet }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / rootset } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / rootset } { }",
              "previewLatex": "\\texttt{fasttrig / rootset}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-exclude-roots-82",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / exclude-roots",
              "title": "Không gian khóa l3keys: fasttrig / exclude-roots",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / exclude-roots trong src/fasttrig-roots.sty.",
              "definition": "\\keys_define:nn { fasttrig / exclude-roots }\n  {\n    exclude   .str_set:N  = \\l__fasttrig_exr_excl_str,\n    into      .str_set:N  = \\l__fasttrig_exr_into_str,\n    prefer-pm .bool_set:N = \\l__fasttrig_exr_pm_bool,\n    unknown   .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigExcludeRoots }\n        \\bool_set_false:N \\l__fasttrig_exr_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / exclude-roots } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / exclude-roots } { }",
              "previewLatex": "\\texttt{fasttrig / exclude-roots}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-filter-domain-84",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / filter-domain",
              "title": "Không gian khóa l3keys: fasttrig / filter-domain",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / filter-domain trong src/fasttrig-roots.sty.",
              "definition": "\\keys_define:nn { fasttrig / filter-domain }\n  {\n    interval .str_set:N = \\l__fasttrig_fd_int_str,\n    into     .str_set:N = \\l__fasttrig_fd_into_str,\n    unknown  .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigFilterDomain }\n        \\bool_set_false:N \\l__fasttrig_fd_ok_bool\n      }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / filter-domain } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / filter-domain } { }",
              "previewLatex": "\\texttt{fasttrig / filter-domain}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-roots.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-reduce-87",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / reduce",
              "title": "Không gian khóa l3keys: fasttrig / reduce",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / reduce trong src/fasttrig-transform.sty.",
              "definition": "\\keys_define:nn { fasttrig / reduce }\n  {\n    expr    .str_set:N = \\l__fasttrig_red_expr_str,\n    var     .str_set:N = \\l__fasttrig_red_var_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigReduce }\n        \\bool_set_false:N \\l__fasttrig_red_ok_bool\n      }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / reduce } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / reduce } { }",
              "previewLatex": "\\texttt{fasttrig / reduce}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-transform.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-identity-89",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / identity",
              "title": "Không gian khóa l3keys: fasttrig / identity",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / identity trong src/fasttrig-transform.sty.",
              "definition": "\\keys_define:nn { fasttrig / identity }\n  {\n    op      .str_set:N = \\l__fasttrig_id_op_str,\n    expr    .str_set:N = \\l__fasttrig_id_expr_str,\n    target  .str_set:N = \\l__fasttrig_id_target_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigIdentity }\n        \\bool_set_false:N \\l__fasttrig_id_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / identity } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / identity } { }",
              "previewLatex": "\\texttt{fasttrig / identity}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-transform.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-triangle-91",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / triangle",
              "title": "Không gian khóa l3keys: fasttrig / triangle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / triangle trong src/fasttrig-triangle.sty.",
              "definition": "\\keys_define:nn { fasttrig / triangle }\n  {\n    a        .str_set:N = \\l__fasttrig_tri_a_str,\n    b        .str_set:N = \\l__fasttrig_tri_b_str,\n    c        .str_set:N = \\l__fasttrig_tri_c_str,\n    A        .str_set:N = \\l__fasttrig_tri_A_str,\n    B        .str_set:N = \\l__fasttrig_tri_B_str,\n    C        .str_set:N = \\l__fasttrig_tri_C_str,\n    right-at .str_set:N = \\l__fasttrig_tri_right_str,\n    branch   .str_set:N = \\l__fasttrig_tri_branch_str,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / triangle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / triangle } { }",
              "previewLatex": "\\texttt{fasttrig / triangle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-triangle.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-verify-93",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / verify",
              "title": "Không gian khóa l3keys: fasttrig / verify",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / verify trong src/fasttrig-verify.sty.",
              "definition": "\\keys_define:nn { fasttrig / verify }\n  {\n    lhs     .str_set:N = \\l__fasttrig_vf_lhs_str,\n    rhs     .str_set:N = \\l__fasttrig_vf_rhs_str,\n    var     .str_set:N = \\l__fasttrig_vf_var_str,\n    context .str_set:N = \\l__fasttrig_vf_ctx_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigVerify }\n        \\bool_set_false:N \\l__fasttrig_vf_ok_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / verify } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / verify } { }",
              "previewLatex": "\\texttt{fasttrig / verify}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-verify.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-wave-95",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / wave",
              "title": "Không gian khóa l3keys: fasttrig / wave",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / wave trong src/fasttrig-wave.sty.",
              "definition": "\\keys_define:nn { fasttrig / wave }\n  {\n    expr    .str_set:N = \\l__fasttrig_wv_expr_str,\n    var     .str_set:N = \\l__fasttrig_wv_var_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigWave }\n        \\bool_set_false:N \\l__fasttrig_wv_ok_bool\n      }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / wave } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / wave } { }",
              "previewLatex": "\\texttt{fasttrig / wave}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fasttrig-wave.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-build-tf-97",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / build-tf",
              "title": "Không gian khóa l3keys: fasttrig / build-tf",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / build-tf trong drivers/fasttrig-exam.sty.",
              "definition": "\\keys_define:nn { fasttrig / build-tf }\n  {\n    domain  .str_set:N = \\l__fasttrig_exm_dom_str,\n    seed    .int_set:N = \\l__fasttrig_exm_seed_int,\n    into    .str_set:N = \\l__fasttrig_exm_into_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigBuildTrueFalse }\n        \\bool_set_false:N \\l__fasttrig_exm_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / build-tf } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / build-tf } { }",
              "previewLatex": "\\texttt{fasttrig / build-tf}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-exam.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-print-tf-98",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / print-tf",
              "title": "Không gian khóa l3keys: fasttrig / print-tf",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / print-tf trong drivers/fasttrig-exam.sty.",
              "definition": "\\keys_define:nn { fasttrig / print-tf }\n  {\n    mode        .str_set:N  = \\l__fasttrig_exm_mode_str,\n    layout      .str_set:N  = \\l__fasttrig_exm_layout_str,\n    show-levels .bool_set:N = \\l__fasttrig_exm_levels_bool,\n    unknown     .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigPrintTrueFalseItems }\n        \\bool_set_false:N \\l__fasttrig_exm_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / print-tf } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / print-tf } { }",
              "previewLatex": "\\texttt{fasttrig / print-tf}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-exam.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-short-answer-99",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / short-answer",
              "title": "Không gian khóa l3keys: fasttrig / short-answer",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / short-answer trong drivers/fasttrig-exam.sty.",
              "definition": "\\keys_define:nn { fasttrig / short-answer }\n  {\n    decimals     .str_set:N = \\l__fasttrig_exm_dec_str,\n    decimal-mark .str_set:N = \\l__fasttrig_exm_mark_str,\n    into         .tl_set:N  = \\l__fasttrig_exm_into_tl,\n    unknown      .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigFormatShortAnswer }\n        \\bool_set_false:N \\l__fasttrig_exm_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / short-answer } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / short-answer } { }",
              "previewLatex": "\\texttt{fasttrig / short-answer}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-exam.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-value-table-100",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / value-table",
              "title": "Không gian khóa l3keys: fasttrig / value-table",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / value-table trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / value-table }\n  {\n    angles   .clist_set:N = \\l__fasttrig_tbl_angles_clist,\n    funcs    .clist_set:N = \\l__fasttrig_tbl_funcs_clist,\n    show-deg .bool_set:N  = \\l__fasttrig_tbl_deg_bool,\n    show-rad .bool_set:N  = \\l__fasttrig_tbl_rad_bool,\n    unknown  .code:n      =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigPrintValueTable }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / value-table } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / value-table } { }",
              "previewLatex": "\\texttt{fasttrig / value-table}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-sign-table-101",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / sign-table",
              "title": "Không gian khóa l3keys: fasttrig / sign-table",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / sign-table trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / sign-table }\n  {\n    range           .clist_set:N = \\l__fasttrig_tbl_range_clist,\n    show-extrema    .bool_set:N  = \\l__fasttrig_tbl_extrema_bool,\n    show-asymptotes .bool_set:N  = \\l__fasttrig_tbl_asym_bool,\n    unknown         .code:n      =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigPrintSignTable }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / sign-table } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / sign-table } { }",
              "previewLatex": "\\texttt{fasttrig / sign-table}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-triangle-report-102",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / triangle-report",
              "title": "Không gian khóa l3keys: fasttrig / triangle-report",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / triangle-report trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / triangle-report }\n  {\n    show-steps .bool_set:N = \\l__fasttrig_tbl_steps_bool,\n    show-table .bool_set:N = \\l__fasttrig_tbl_table_bool,\n    fmt        .str_set:N  = \\l__fasttrig_tbl_fmt_str,\n    unknown    .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigPrintTriangleReport }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / triangle-report } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / triangle-report } { }",
              "previewLatex": "\\texttt{fasttrig / triangle-report}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-print-solutions-103",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / print-solutions",
              "title": "Không gian khóa l3keys: fasttrig / print-solutions",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / print-solutions trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / print-solutions }\n  {\n    style    .str_set:N = \\l__fasttrig_tbl_style_str,\n    k-symbol .str_set:N = \\l__fasttrig_tbl_ksym_str,\n    unknown  .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigPrintSolutions }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool\n      }\n  }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / print-solutions } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / print-solutions } { }",
              "previewLatex": "\\texttt{fasttrig / print-solutions}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-explain-eq-104",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / explain-eq",
              "title": "Không gian khóa l3keys: fasttrig / explain-eq",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / explain-eq trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / explain-eq }\n  {\n    domain        .str_set:N  = \\l__fasttrig_tbl_dom_str,\n    style         .str_set:N  = \\l__fasttrig_tbl_style_str,\n    show-excluded .bool_set:N = \\l__fasttrig_tbl_excl_bool,\n    unknown       .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigExplainEq }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / explain-eq } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / explain-eq } { }",
              "previewLatex": "\\texttt{fasttrig / explain-eq}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-print-domain-roots-105",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / print-domain-roots",
              "title": "Không gian khóa l3keys: fasttrig / print-domain-roots",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / print-domain-roots trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / print-domain-roots }\n  {\n    show-k-ineq .bool_set:N = \\l__fasttrig_tbl_kineq_bool,\n    show-sum    .bool_set:N = \\l__fasttrig_tbl_sum_bool,\n    sep         .str_set:N  = \\l__fasttrig_tbl_sep_str,\n    unknown     .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigPrintDomainRoots }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / print-domain-roots } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / print-domain-roots } { }",
              "previewLatex": "\\texttt{fasttrig / print-domain-roots}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-explain-angle-106",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / explain-angle",
              "title": "Không gian khóa l3keys: fasttrig / explain-angle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / explain-angle trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / explain-angle }\n  {\n    style   .str_set:N = \\l__fasttrig_tbl_style_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigExplainAngle }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool\n      }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / explain-angle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / explain-angle } { }",
              "previewLatex": "\\texttt{fasttrig / explain-angle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-explain-extrema-107",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / explain-extrema",
              "title": "Không gian khóa l3keys: fasttrig / explain-extrema",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / explain-extrema trong drivers/fasttrig-table-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / explain-extrema }\n  {\n    style   .str_set:N = \\l__fasttrig_tbl_style_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigExplainExtrema }\n        \\bool_set_false:N \\l__fasttrig_tbl_ok_bool\n      }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / explain-extrema } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / explain-extrema } { }",
              "previewLatex": "\\texttt{fasttrig / explain-extrema}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-table-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-base-circle-108",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-base-circle",
              "title": "Không gian khóa l3keys: fasttrig / tikz-base-circle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-base-circle trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-base-circle }\n  {\n    radius             .dim_set:N  = \\l__fasttrig_tk_rad_dim,\n    axes               .bool_set:N = \\l__fasttrig_tk_axes_bool,\n    axis-labels        .clist_set:N = \\l__fasttrig_tk_axlbl_clist,\n    quadrants          .bool_set:N = \\l__fasttrig_tk_quad_bool,\n    tangent-axes       .str_set:N  = \\l__fasttrig_tk_tanax_str,\n    show-special-ticks .bool_set:N = \\l__fasttrig_tk_ticks_bool,\n    theme              .str_set:N  = \\l__fasttrig_tk_theme_str,\n    context            .str_set:N  = \\l__fasttrig_tk_ctx_str,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-base-circle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-base-circle } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-base-circle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-directed-arc-109",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-directed-arc",
              "title": "Không gian khóa l3keys: fasttrig / tikz-directed-arc",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-directed-arc trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-directed-arc }\n  {\n    start   .tl_set:N  = \\l__fasttrig_tk_start_tl,\n    end     .tl_set:N  = \\l__fasttrig_tk_end_tl,\n    spiral  .str_set:N = \\l__fasttrig_tk_spiral_str,\n    radius  .dim_set:N = \\l__fasttrig_tk_rad_dim,\n    label   .tl_set:N  = \\l__fasttrig_tk_label_tl,\n    theme   .str_set:N = \\l__fasttrig_tk_theme_str,\n    context .str_set:N = \\l__fasttrig_tk_ctx_str,\n    unknown .code:n    =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-directed-arc } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-directed-arc } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-directed-arc}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-plot-points-110",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-plot-points",
              "title": "Không gian khóa l3keys: fasttrig / tikz-plot-points",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-plot-points trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-plot-points }\n  {\n    radius           .dim_set:N  = \\l__fasttrig_tk_rad_dim,\n    label-angles     .str_set:N  = \\l__fasttrig_tk_lblang_str,\n    show-excluded    .bool_set:N = \\l__fasttrig_tk_excl_bool,\n    show-projections .bool_set:N = \\l__fasttrig_tk_proj_bool,\n    connect-polygon  .bool_set:N = \\l__fasttrig_tk_poly_bool,\n    theme            .str_set:N  = \\l__fasttrig_tk_theme_str,\n    context          .str_set:N  = \\l__fasttrig_tk_ctx_str,\n    unknown          .code:n     =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-plot-points } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-plot-points } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-plot-points}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-axis-line-111",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-axis-line",
              "title": "Không gian khóa l3keys: fasttrig / tikz-axis-line",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-axis-line trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-axis-line }\n  {\n    func    .str_set:N = \\l__fasttrig_tk_func_str,\n    value   .str_set:N = \\l__fasttrig_tk_val_str,\n    radius  .dim_set:N = \\l__fasttrig_tk_rad_dim,\n    theme   .str_set:N = \\l__fasttrig_tk_theme_str,\n    context .str_set:N = \\l__fasttrig_tk_ctx_str,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigTikzAxisLine }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-axis-line } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-axis-line } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-axis-line}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-unit-circle-112",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-unit-circle",
              "title": "Không gian khóa l3keys: fasttrig / tikz-unit-circle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-unit-circle trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-unit-circle }\n  {\n    radius             .dim_set:N  = \\l__fasttrig_tk_rad_dim,\n    axes               .bool_set:N = \\l__fasttrig_tk_axes_bool,\n    axis-labels        .clist_set:N = \\l__fasttrig_tk_axlbl_clist,\n    quadrants          .bool_set:N = \\l__fasttrig_tk_quad_bool,\n    tangent-axes       .str_set:N  = \\l__fasttrig_tk_tanax_str,\n    show-special-ticks .bool_set:N = \\l__fasttrig_tk_ticks_bool,\n    show-projections   .bool_set:N = \\l__fasttrig_tk_proj_bool,\n    label-angles       .str_set:N  = \\l__fasttrig_tk_lblang_str,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-unit-circle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-unit-circle } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-unit-circle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-draw-wave-113",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-draw-wave",
              "title": "Không gian khóa l3keys: fasttrig / tikz-draw-wave",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-draw-wave trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-draw-wave }\n  {\n    range           .clist_set:N = \\l__fasttrig_tk_range_clist,\n    x-tick          .str_set:N   = \\l__fasttrig_tk_xtick_str,\n    width           .dim_set:N   = \\l__fasttrig_tk_w_dim,\n    height          .dim_set:N   = \\l__fasttrig_tk_h_dim,\n    intersect       .str_set:N   = \\l__fasttrig_tk_inter_str,\n    shade-ineq      .str_set:N   = \\l__fasttrig_tk_shade_str,\n    show-roots      .bool_set:N  = \\l__fasttrig_tk_roots_bool,\n    show-asymptotes .bool_set:N  = \\l__fasttrig_tk_asym_bool,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-draw-wave } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-draw-wave } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-draw-wave}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-draw-triangle-114",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-draw-triangle",
              "title": "Không gian khóa l3keys: fasttrig / tikz-draw-triangle",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-draw-triangle trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-draw-triangle }\n  {\n    width             .dim_set:N  = \\l__fasttrig_tk_w_dim,\n    show-sides        .bool_set:N = \\l__fasttrig_tk_sides_bool,\n    show-angles       .bool_set:N = \\l__fasttrig_tk_angles_bool,\n    show-altitude     .str_set:N  = \\l__fasttrig_tk_alt_str,\n    show-circumcircle .bool_set:N = \\l__fasttrig_tk_circ_bool,\n    theme             .str_set:N  = \\l__fasttrig_tk_theme_str,\n    context           .str_set:N  = \\l__fasttrig_tk_ctx_str,\n    unknown           .code:n     =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-draw-triangle } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-draw-triangle } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-draw-triangle}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-draw-model-115",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-draw-model",
              "title": "Không gian khóa l3keys: fasttrig / tikz-draw-model",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-draw-model trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-draw-model }\n  {\n    width            .dim_set:N  = \\l__fasttrig_tk_w_dim,\n    show-annotations .bool_set:N = \\l__fasttrig_tk_annot_bool,\n    show-target      .bool_set:N = \\l__fasttrig_tk_target_bool,\n    theme            .str_set:N  = \\l__fasttrig_tk_theme_str,\n    context          .str_set:N  = \\l__fasttrig_tk_ctx_str,\n    unknown          .code:n     =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigTikzDrawModel }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-draw-model } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-draw-model } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-draw-model}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-export-coords-116",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-export-coords",
              "title": "Không gian khóa l3keys: fasttrig / tikz-export-coords",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-export-coords trong drivers/fasttrig-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fasttrig / tikz-export-coords }\n  {\n    prefix  .str_set:N = \\l__fasttrig_tk_prefix_str,\n    radius  .dim_set:N = \\l__fasttrig_tk_rad_dim,\n    width   .dim_set:N = \\l__fasttrig_tk_w_dim,\n    unknown .code:n    =\n      {\n        \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { TrigTikzExportCoords }\n        \\bool_set_false:N \\l__fasttrig_tk_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-export-coords } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-export-coords } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-export-coords}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-driver.sty"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-set-118",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-set",
              "title": "Không gian khóa l3keys: fasttrig / tikz-set",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-set trong drivers/fasttrig-tikz-themes.code.tex.",
              "definition": "\\keys_define:nn { fasttrig / tikz-set }\n  {\n    theme      .str_set:N  = \\g__fasttrig_tk_default_theme_str,\n    bg         .str_set:N  = \\g__fasttrig_tk_default_bg_str,\n    dark-theme .bool_set:N = \\g__fasttrig_tk_default_dark_bool,\n    radius     .dim_set:N  = \\g__fasttrig_tk_default_radius_dim,\n    unknown    .code:n     =\n      { \\fasttrig_msg_error:nnn { unknown-key } { \\l_keys_key_str } { fasttrig/tikz-set } }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-set } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-set } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-set}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-themes.code.tex"
            },
            {
              "id": "trig-compute-key-fasttrig-tikz-define-style-120",
              "groupId": "trig-compute-internal-keys",
              "name": "fasttrig / tikz-define-style",
              "title": "Không gian khóa l3keys: fasttrig / tikz-define-style",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fasttrig / tikz-define-style trong drivers/fasttrig-tikz-themes.code.tex.",
              "definition": "\\keys_define:nn { fasttrig / tikz-define-style }\n  {\n    preset        .str_set:N  = \\l__fasttrig_tk_preset_str,\n    bg            .str_set:N  = \\l__fasttrig_tk_bg_str,\n    dark-theme    .bool_set:N = \\l__fasttrig_tk_dark_bool,\n    radius        .dim_set:N  = \\l__fasttrig_tk_radius_dim,\n    axis-color    .str_set:N  = \\l__fasttrig_tk_caxis_str,\n    circle-color  .str_set:N  = \\l__fasttrig_tk_ccircle_str,\n    accept-color  .str_set:N  = \\l__fasttrig_tk_caccept_str,\n    exclude-color .str_set:N  = \\l__fasttrig_tk_cexcl_str,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fasttrig / tikz-define-style } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fasttrig / tikz-define-style } { }",
              "previewLatex": "\\texttt{fasttrig / tikz-define-style}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fasttrig-tikz-themes.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
