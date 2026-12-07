import type { LatexLibrary } from '../../types/latex';

export const graphComputeLibrary: LatexLibrary = {
  "id": "graph-compute",
  "name": "GraphCompute · Lý thuyết đồ thị",
  "packageTag": "fastgraph.sty",
  "description": "Phân tích đồ thị, duyệt BFS/DFS, cây khung nhỏ nhất, đường đi ngắn nhất, luồng cực đại, tô màu và vẽ sơ đồ đồ thị.",
  "macros": {},
  "majorGroups": [
    {
      "id": "user-commands",
      "scope": "public",
      "name": "Lệnh để người dùng cuối sử dụng",
      "description": "Toàn bộ 54 lệnh công khai của GraphCompute (fastgraph.sty).",
      "groups": [
        {
          "id": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
          "name": "1. Cấu hình, Phiên bản & Phạm vi",
          "description": "Nhóm lệnh 1. Cấu hình, Phiên bản & Phạm vi thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphversion-22",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphVersion",
              "title": "GraphVersion (src/fastgraph-kernel.sty)",
              "summary": "Trả về chuỗi phiên bản gói hiện tại (2.0.0).",
              "definition": "\\NewExpandableDocumentCommand \\GraphVersion { } { 2.0.0 }\n\\NewExpandableDocumentCommand \\GraphVersionDate { } { 2026-11-22 }\n\n\\seq_new:N \\l__fastgraph_rv_req_seq\n\\seq_new:N \\l__fastgraph_rv_cur_seq\n\\tl_new:N  \\l__fastgraph_rv_tmp_tl\n\n\\cs_new:Npn \\__fastgraph_rv_item:Nn #1#2\n  { \\int_compare:nNnTF { \\seq_count:N #1 } < {#2} { 0 } { \\seq_item:Nn #1 {#2} } }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgraph_rv_item:Nn",
                  "targetId": "graph-compute-int-fastgraph-rv-item-nn-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphVersion",
                "parameters": []
              },
              "exampleCode": "Phiên bản \\texttt{fastgraph}: \\textbf{\\GraphVersion}",
              "previewLatex": "\\texttt{\\textbackslash GraphVersion}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-cmd-graphversiondate-23",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphVersionDate",
              "title": "GraphVersionDate (src/fastgraph-kernel.sty)",
              "summary": "Trả về ngày phát hành phiên bản gói (2026-11-22).",
              "definition": "\\NewExpandableDocumentCommand \\GraphVersionDate { } { 2026-11-22 }\n\n\\seq_new:N \\l__fastgraph_rv_req_seq\n\\seq_new:N \\l__fastgraph_rv_cur_seq\n\\tl_new:N  \\l__fastgraph_rv_tmp_tl\n\n\\cs_new:Npn \\__fastgraph_rv_item:Nn #1#2\n  { \\int_compare:nNnTF { \\seq_count:N #1 } < {#2} { 0 } { \\seq_item:Nn #1 {#2} } }\n\n\\cs_new:Npn \\__fastgraph_rv_number:N #1",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphVersionDate."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgraph_rv_item:Nn",
                  "targetId": "graph-compute-int-fastgraph-rv-item-nn-80",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_rv_number:N",
                  "targetId": "graph-compute-int-fastgraph-rv-number-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphVersionDate",
                "parameters": []
              },
              "exampleCode": "Ngày phát hành \\texttt{fastgraph}: \\textbf{\\GraphVersionDate}",
              "previewLatex": "\\texttt{\\textbackslash GraphVersionDate}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-cmd-graphrequireversion-24",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphRequireVersion",
              "title": "GraphRequireVersion (src/fastgraph-kernel.sty)",
              "summary": "Kiểm tra phiên bản tối thiểu yêu cầu; báo lỗi version-too-old nếu gói cũ hơn.",
              "definition": "\\NewDocumentCommand \\GraphRequireVersion { m }\n  {\n    \\seq_set_split:Nnn \\l__fastgraph_rv_req_seq { . } {#1}\n    \\tl_set:Ne \\l__fastgraph_rv_tmp_tl { \\GraphVersion }\n    \\seq_set_split:NnV \\l__fastgraph_rv_cur_seq { . } \\l__fastgraph_rv_tmp_tl\n    \\int_compare:nNnT\n      { \\__fastgraph_rv_number:N \\l__fastgraph_rv_req_seq }\n      > { \\__fastgraph_rv_number:N \\l__fastgraph_rv_cur_seq }\n      { \\msg_error:nnee { fastgraph } { version-too-old } {#1} { \\GraphVersion } }\n  }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphRequireVersion."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgraph_rv_number:N",
                  "targetId": "graph-compute-int-fastgraph-rv-number-n-81",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphRequireVersion{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphRequireVersion{2.0.0}\nKiểm tra phiên bản tối thiểu \\texttt{2.0.0}: đạt (hiện tại \\textbf{\\GraphVersion}).",
              "previewLatex": "\\texttt{\\textbackslash GraphRequireVersion}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-cmd-graphsetup-25",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphSetup",
              "title": "GraphSetup (src/fastgraph-kernel.sty)",
              "summary": "Cấu hình toàn cục/tập trung qua l3keys (on-error, locale, strict, seed).",
              "definition": "\\NewDocumentCommand \\GraphSetup { m }\n  { \\keys_set:nn { fastgraph / setup } {#1} }\n\n\\NewDocumentCommand \\GraphSetupPush { }\n  {\n    \\seq_gpush:Nx \\g__fastgraph_setup_stack_seq\n      {\n        on-error = \\g__fastgraph_on_error_tl ,\n        locale   = \\g__fastgraph_locale_tl ,\n        strict   = \\bool_if:NTF \\g__fastgraph_strict_bool { true } { false }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphSetup."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GraphSetup{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphSetup{on-error=warning, locale=vi, strict=true}\n\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\nSố đỉnh: \\(\\GraphVal{G.vertex_count}\\), số cạnh: \\(\\GraphVal{G.edge_count}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphSetup}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-cmd-graphsetuppush-26",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphSetupPush",
              "title": "GraphSetupPush (src/fastgraph-kernel.sty)",
              "summary": "Lưu snapshot cấu hình \\GraphSetup hiện tại vào ngăn xếp.",
              "definition": "\\NewDocumentCommand \\GraphSetupPush { }\n  {\n    \\seq_gpush:Nx \\g__fastgraph_setup_stack_seq\n      {\n        on-error = \\g__fastgraph_on_error_tl ,\n        locale   = \\g__fastgraph_locale_tl ,\n        strict   = \\bool_if:NTF \\g__fastgraph_strict_bool { true } { false }\n      }\n  }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphSetupPush."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GraphSetupPush",
                "parameters": []
              },
              "exampleCode": "\\GraphSetupPush\n\\GraphSetup{on-error=silent, locale=en}\n\\GraphSetupPop\nĐã lưu và khôi phục ngăn xếp cấu hình \\texttt{GraphSetup}.",
              "previewLatex": "\\texttt{\\textbackslash GraphSetupPush}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-cmd-graphsetuppop-27",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphSetupPop",
              "title": "GraphSetupPop (src/fastgraph-kernel.sty)",
              "summary": "Khôi phục cấu hình \\GraphSetup từ đỉnh ngăn xếp.",
              "definition": "\\NewDocumentCommand \\GraphSetupPop { }\n  {\n    \\seq_gpop:NNT \\g__fastgraph_setup_stack_seq \\l__fastgraph_setup_tmp_tl\n      { \\keys_set:nV { fastgraph / setup } \\l__fastgraph_setup_tmp_tl }\n  }\n\n\\ExplSyntaxOff\n\\endinput",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphSetupPop."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GraphSetupPop",
                "parameters": []
              },
              "exampleCode": "\\GraphSetupPush\n\\GraphSetup{locale=en}\n\\GraphSetupPop\nNgăn xếp cấu hình \\texttt{GraphSetup} đã được khôi phục.",
              "previewLatex": "\\texttt{\\textbackslash GraphSetupPop}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-cmd-graphclearworkspace-30",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphClearWorkspace",
              "title": "GraphClearWorkspace (src/fastgraph-store.sty)",
              "summary": "Xóa toàn bộ đối tượng đã đăng ký trong workspace hiện tại và đặt lại bộ đếm UID.",
              "definition": "\\NewDocumentCommand \\GraphClearWorkspace { }\n  {\n    \\seq_map_inline:Nn \\g__fastgraph_scope_ids_seq\n      {\n        \\prop_if_exist:cT { g__fastgraph_obj_##1_prop }\n          { \\prop_gclear:c { g__fastgraph_obj_##1_prop } }\n      }\n    \\prop_gclear:N \\g__fastgraph_registry_prop\n    \\seq_gclear:N \\g__fastgraph_scope_ids_seq\n    \\seq_gclear:N \\g__fastgraph_scope_marks_seq",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphClearWorkspace."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GraphClearWorkspace",
                "parameters": []
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphClearWorkspace\nĐã xóa toàn bộ workspace đồ thị (truy vấn sau khi xóa: \\texttt{\\GraphVal{G.vertex_count}}).",
              "previewLatex": "\\texttt{\\textbackslash GraphClearWorkspace}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-store.sty"
            },
            {
              "id": "graph-compute-cmd-graphscopebegin-31",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphScopeBegin",
              "title": "GraphScopeBegin (src/fastgraph-store.sty)",
              "summary": "Đánh dấu mốc bắt đầu phạm vi đối tượng cục bộ.",
              "definition": "\\NewDocumentCommand \\GraphScopeBegin { }\n  {\n    \\seq_gpush:Nx \\g__fastgraph_scope_marks_seq\n      { \\int_eval:n { \\seq_count:N \\g__fastgraph_scope_ids_seq } }\n  }\n\n\\NewDocumentCommand \\GraphScopeEnd { }\n  {\n    \\seq_gpop:NNT \\g__fastgraph_scope_marks_seq \\l__fastgraph_scope_mark_tl\n      {",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphScopeBegin."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GraphScopeBegin",
                "parameters": []
              },
              "exampleCode": "\\GraphScopeBegin\n\\GraphNew{Gtmp}[preset=cycle:4]\nTrong phạm vi: \\(n = \\GraphVal{Gtmp.vertex_count}\\)\n\\GraphScopeEnd",
              "previewLatex": "\\texttt{\\textbackslash GraphScopeBegin}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-store.sty"
            },
            {
              "id": "graph-compute-cmd-graphscopeend-32",
              "groupId": "graph-compute-grp-1-cau-hinh-phien-ban-pham-vi",
              "name": "\\GraphScopeEnd",
              "title": "GraphScopeEnd (src/fastgraph-store.sty)",
              "summary": "Thu hồi các đối tượng được tạo kể từ \\GraphScopeBegin tương ứng.",
              "definition": "\\NewDocumentCommand \\GraphScopeEnd { }\n  {\n    \\seq_gpop:NNT \\g__fastgraph_scope_marks_seq \\l__fastgraph_scope_mark_tl\n      {\n        \\int_while_do:nNnn\n          { \\seq_count:N \\g__fastgraph_scope_ids_seq } > { \\l__fastgraph_scope_mark_tl }\n          {\n            \\seq_gpop_right:NNT \\g__fastgraph_scope_ids_seq \\l__fastgraph_scope_id_tl\n              { \\fastgraph_store_delete:n { \\l__fastgraph_scope_id_tl } }\n          }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphScopeEnd."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_store_delete:n",
                  "targetId": "graph-compute-int-fastgraph-store-delete-n-90",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphScopeEnd",
                "parameters": []
              },
              "exampleCode": "\\GraphScopeBegin\n\\GraphNew{Gtmp}[preset=path:3]\n\\GraphScopeEnd\nĐã giải phóng các đối tượng đồ thị trong phạm vi cục bộ.",
              "previewLatex": "\\texttt{\\textbackslash GraphScopeEnd}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-store.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-2-khoi-tao-bien-doi-cay-prufer",
          "name": "2. Khởi tạo, Biến đổi & Cây Prüfer",
          "description": "Nhóm lệnh 2. Khởi tạo, Biến đổi & Cây Prüfer thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphnew-17",
              "groupId": "graph-compute-grp-2-khoi-tao-bien-doi-cay-prufer",
              "name": "\\GraphNew",
              "title": "GraphNew (src/fastgraph-core.sty)",
              "summary": "Tạo đối tượng đồ thị (graph) từ đỉnh/cạnh, ma trận, hoặc 11 preset kèm auto-layout 8 chế độ.",
              "definition": "\\NewDocumentCommand \\GraphNew { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphNew } {#1} {#2} \\fastgraph_graph_new:nn }\n\n\\cs_new_protected:Npn \\fastgraph_graph_new:nn #1#2\n  {\n    \\__fastgraph_core_reset_new_keys:\n    \\fastgraph_store_begin_scratch:nN {#1} \\l__fastgraph_core_ok_bool\n    \\bool_if:NT \\l__fastgraph_core_ok_bool\n      { \\keys_set:nn { fastgraph / new } {#2} }\n    % Check at most 1 structure source",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphNew."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_graph_new:nn",
                  "targetId": "graph-compute-int-fastgraph-graph-new-nn-38",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_core_reset_new_keys:",
                  "targetId": "graph-compute-int-fastgraph-core-reset-new-keys-37",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_store_begin_scratch:nN",
                  "targetId": "graph-compute-int-fastgraph-store-begin-scratch-nn-89",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphNew{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{K23}[preset={bipartite:2,3}]\n\\GraphNew{Net}[\n  directed = true,\n  vertices = {A/(0,0), B/(2,1), C/(4,0)},\n  edges    = {A->B/3/2, B->C/5, A->C/7/4:red},\n  labels   = {A=\\(s\\), B=\\(v\\), C=\\(t\\)}\n]\nSố đỉnh \\(K_{2,3}\\): \\GraphVal{K23.vertex_count}, tổng bậc \\texttt{Net}: \\GraphVal{Net.degree_sum}.",
              "previewLatex": "\\texttt{\\textbackslash GraphNew}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-core.sty"
            },
            {
              "id": "graph-compute-cmd-graphtransform-18",
              "groupId": "graph-compute-grp-2-khoi-tao-bien-doi-cay-prufer",
              "name": "\\GraphTransform",
              "title": "GraphTransform (src/fastgraph-core.sty)",
              "summary": "Sinh đồ thị bất biến mới qua phép biến đổi (complement, induced, remove-*, subdivide, contract, closure, dual).",
              "definition": "\\NewDocumentCommand \\GraphTransform { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphTransform } {#1} {#2} \\fastgraph_graph_transform:nn }\n\n\\cs_new_protected:Npn \\fastgraph_graph_transform:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_trf_op_tl\n    \\tl_clear:N \\l__fastgraph_trf_into_tl\n    \\tl_clear:N \\l__fastgraph_trf_v_tl\n    \\tl_clear:N \\l__fastgraph_trf_e_tl\n    \\bool_set_true:N \\l__fastgraph_trf_ok_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphTransform."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_graph_transform:nn",
                  "targetId": "graph-compute-int-fastgraph-graph-transform-nn-40",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphTransform{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphTransform{G}[op=complement, into=Gcomp]\nSố cạnh đồ thị bù \\(\\overline{G}\\): \\(\\GraphVal{Gcomp.edge_count}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphTransform}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-core.sty"
            },
            {
              "id": "graph-compute-cmd-graphfromprufer-33",
              "groupId": "graph-compute-grp-2-khoi-tao-bien-doi-cay-prufer",
              "name": "\\GraphFromPrufer",
              "title": "GraphFromPrufer (src/fastgraph-tree.sty)",
              "summary": "Giải mã Mã Prüfer độ dài $n-2$ thành cây nhãn $n$ đỉnh và tạo đối tượng đồ thị + ánh xạ prufer.",
              "definition": "\\NewDocumentCommand \\GraphFromPrufer { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphFromPrufer } {#1} {#2} \\fastgraph_tree_from_prufer:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_tree_from_prufer:nn {<tree-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_tree_from_prufer:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_tree_code_tl\n    \\tl_set:Nn  \\l__fastgraph_tree_prefix_tl { v }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphFromPrufer."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_tree_from_prufer:nn",
                  "targetId": "graph-compute-int-fastgraph-tree-from-prufer-nn-92",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphFromPrufer{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphFromPrufer{Pr}[code={2,2,4,1}]\nCây tạo từ mã Prüfer có \\(\\GraphVal{Pr.vertex_count}\\) đỉnh và \\(\\GraphVal{Pr.edge_count}\\) cạnh.",
              "previewLatex": "\\texttt{\\textbackslash GraphFromPrufer}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-tree.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-3-phan-tich-cau-truc-dai-so-do-thi",
          "name": "3. Phân tích Cấu trúc & Đại số Đồ thị",
          "description": "Nhóm lệnh 3. Phân tích Cấu trúc & Đại số Đồ thị thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphalgebra-4",
              "groupId": "graph-compute-grp-3-phan-tich-cau-truc-dai-so-do-thi",
              "name": "\\GraphAlgebra",
              "title": "GraphAlgebra (src/fastgraph-algebra.sty)",
              "summary": "Tính lũy thừa ma trận kề $A^k$, vết đếm hình vuông $C_4$, số tam giác, phổ $\\lambda_{\\max}/\\lambda_{\\min}$ và Định lý Tình bạn.",
              "definition": "\\NewDocumentCommand \\GraphAlgebra { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphAlgebra } {#1} {#2} \\fastgraph_algebra_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_algebra_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_algebra_run:nn #1#2\n  {\n    \\int_set:Nn \\l__fastgraph_alg_power_int { 2 }\n    \\bool_set_true:N  \\l__fastgraph_alg_laplacian_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphAlgebra."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_algebra_run:nn",
                  "targetId": "graph-compute-int-fastgraph-algebra-run-nn-10",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphAlgebra{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{W5}[preset=wheel:5]\n\\GraphAlgebra{W5}[power=2, into=algW]\nSố tam giác của \\(W_5\\): \\(\\GraphVal{algW.triangles}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphAlgebra}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algebra.sty"
            },
            {
              "id": "graph-compute-cmd-graphanalyze-16",
              "groupId": "graph-compute-grp-3-phan-tich-cau-truc-dai-so-do-thi",
              "name": "\\GraphAnalyze",
              "title": "GraphAnalyze (src/fastgraph-analyze.sty)",
              "summary": "Tính trước và nạp bộ nhớ đệm các nhóm chỉ số phân tích cấu trúc đồ thị (connectivity, planar, kirchhoff, ...).",
              "definition": "\\NewDocumentCommand \\GraphAnalyze { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphAnalyze } {#1} {#2} \\fastgraph_graph_analyze:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_graph_analyze:nn {<graph-id or empty>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_graph_analyze:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_anl_fields_tl { all }\n    \\tl_clear:N \\l__fastgraph_anl_degseq_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphAnalyze."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_graph_analyze:nn",
                  "targetId": "graph-compute-int-fastgraph-graph-analyze-nn-34",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphAnalyze{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphAnalyze{}[degree-sequence={3,3,2,2,2}, into=hh1]\nDãy \\((3,3,2,2,2)\\) có là dãy bậc đồ thị? \\textbf{\\GraphPrint{hh1.is_graphical}}.",
              "previewLatex": "\\texttt{\\textbackslash GraphAnalyze}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-analyze.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-4-duyet-duong-di-ngan-nhat-chu-trinh",
          "name": "4. Duyệt, Đường đi Ngắn nhất & Chu trình",
          "description": "Nhóm lệnh 4. Duyệt, Đường đi Ngắn nhất & Chu trình thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphtraverse-5",
              "groupId": "graph-compute-grp-4-duyet-duong-di-ngan-nhat-chu-trinh",
              "name": "\\GraphTraverse",
              "title": "GraphTraverse (src/fastgraph-algo-basic.sty)",
              "summary": "Duyệt đồ thị theo BFS hoặc DFS trên thành phần liên thông hoặc toàn đồ thị, xuất cây duyệt và thứ tự thăm.",
              "definition": "\\NewDocumentCommand \\GraphTraverse { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphTraverse } {#1} {#2} \\fastgraph_traverse_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_traverse_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_traverse_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_trv_method_tl { bfs }\n    \\tl_clear:N \\l__fastgraph_trv_start_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphTraverse."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_traverse_run:nn",
                  "targetId": "graph-compute-int-fastgraph-traverse-run-nn-12",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphTraverse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphTraverse{G}[start=A, method=bfs, trace=true, into=trv1]\nThứ tự duyệt BFS từ \\(A\\): \\GraphPrint{trv1.order}.",
              "previewLatex": "\\texttt{\\textbackslash GraphTraverse}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-basic.sty"
            },
            {
              "id": "graph-compute-cmd-grapheuler-7",
              "groupId": "graph-compute-grp-4-duyet-duong-di-ngan-nhat-chu-trinh",
              "name": "\\GraphEuler",
              "title": "GraphEuler (src/fastgraph-algo-euler.sty)",
              "summary": "Tìm chu trình/đường đi Euler (Fleury/Hierholzer) và giải bài toán Người đưa thư Trung Hoa.",
              "definition": "\\NewDocumentCommand \\GraphEuler { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphEuler } {#1} {#2} \\fastgraph_euler_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_euler_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_euler_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_eul_start_tl\n    \\tl_set:Nn  \\l__fastgraph_eul_algo_tl { hierholzer }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphEuler."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_euler_run:nn",
                  "targetId": "graph-compute-int-fastgraph-euler-run-nn-16",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphEuler{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{Eu}[\n  vertices = {A, B, C, D},\n  edges    = {A--B/1, B--C/1, C--D/1, D--A/1, A--C/1},\n  layout   = circular\n]\n\\GraphEuler{Eu}[start=A, algorithm=fleury, trace=true, into=eu1]\nTrạng thái Euler: \\texttt{\\GraphVal{eu1.status}}, hành trình: \\GraphPrint{eu1.path}.",
              "previewLatex": "\\texttt{\\textbackslash GraphEuler}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-euler.sty"
            },
            {
              "id": "graph-compute-cmd-graphhamilton-10",
              "groupId": "graph-compute-grp-4-duyet-duong-di-ngan-nhat-chu-trinh",
              "name": "\\GraphHamilton",
              "title": "GraphHamilton (src/fastgraph-algo-hamilton.sty)",
              "summary": "Kiểm tra điều kiện Dirac/Ore và tìm chu trình/đường đi Hamilton, đường đi dài nhất hoặc TSP tối ưu.",
              "definition": "\\NewDocumentCommand \\GraphHamilton { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphHamilton } {#1} {#2} \\fastgraph_hamilton_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_hamilton_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_hamilton_run:nn #1#2\n  {\n    \\tl_set:Nn  \\l__fastgraph_ham_type_tl { circuit }\n    \\tl_clear:N \\l__fastgraph_ham_start_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphHamilton."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_hamilton_run:nn",
                  "targetId": "graph-compute-int-fastgraph-hamilton-run-nn-22",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphHamilton{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphHamilton{G}[type=circuit, optimize=min-weight, into=ham1]\nChu trình TSP nhỏ nhất có tổng trọng số: \\(\\GraphVal{ham1.weight}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphHamilton}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-hamilton.sty"
            },
            {
              "id": "graph-compute-cmd-graphdijkstra-13",
              "groupId": "graph-compute-grp-4-duyet-duong-di-ngan-nhat-chu-trinh",
              "name": "\\GraphDijkstra",
              "title": "GraphDijkstra (src/fastgraph-algo-path.sty)",
              "summary": "Tìm đường đi ngắn nhất từ một đỉnh nguồn bằng Dijkstra (yêu cầu trọng số không âm) kèm vết từng bước.",
              "definition": "\\NewDocumentCommand \\GraphDijkstra { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphDijkstra } {#1} {#2} \\fastgraph_dijkstra_run:nn }\n\n\\cs_new_protected:Npn \\fastgraph_dijkstra_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_dij_start_tl\n    \\tl_clear:N \\l__fastgraph_dij_end_tl\n    \\tl_clear:N \\l__fastgraph_dij_into_tl\n    \\bool_set_false:N \\l__fastgraph_dij_trace_bool\n    \\bool_set_true:N  \\l__fastgraph_dij_ok_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDijkstra."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_dijkstra_run:nn",
                  "targetId": "graph-compute-int-fastgraph-dijkstra-run-nn-28",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDijkstra{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, trace=true, into=sp1]\nKhoảng cách ngắn nhất \\(A \\to E\\): \\(\\GraphVal{sp1.distance}\\) (đường đi: \\GraphPrint{sp1.path}).",
              "previewLatex": "\\texttt{\\textbackslash GraphDijkstra}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-path.sty"
            },
            {
              "id": "graph-compute-cmd-graphfloydwarshall-14",
              "groupId": "graph-compute-grp-4-duyet-duong-di-ngan-nhat-chu-trinh",
              "name": "\\GraphFloydWarshall",
              "title": "GraphFloydWarshall (src/fastgraph-algo-path.sty)",
              "summary": "Tìm khoảng cách mọi cặp đỉnh, phát hiện chu trình âm, tính đường kính/bán kính/tâm đồ thị.",
              "definition": "\\NewDocumentCommand \\GraphFloydWarshall { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphFloydWarshall } {#1} {#2} \\fastgraph_floyd_warshall_run:nn }\n\n\\cs_new_protected:Npn \\fastgraph_floyd_warshall_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_fw_into_tl\n    \\bool_set_false:N \\l__fastgraph_fw_trace_bool\n    \\bool_set_true:N  \\l__fastgraph_fw_ok_bool\n\n    \\fastgraph_store_if_exists:nTF {#1}",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphFloydWarshall."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_floyd_warshall_run:nn",
                  "targetId": "graph-compute-int-fastgraph-floyd-warshall-run-nn-30",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphFloydWarshall{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphFloydWarshall{G}[trace=true, into=fw1]\nĐường kính đồ thị: \\(\\GraphVal{fw1.diameter}\\), bán kính: \\(\\GraphVal{fw1.radius}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphFloydWarshall}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-path.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-5-cay-khung-cap-ghep-luong-cuc-dai",
          "name": "5. Cây khung, Cặp ghép & Luồng Cực đại",
          "description": "Nhóm lệnh 5. Cây khung, Cặp ghép & Luồng Cực đại thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphflow-9",
              "groupId": "graph-compute-grp-5-cay-khung-cap-ghep-luong-cuc-dai",
              "name": "\\GraphFlow",
              "title": "GraphFlow (src/fastgraph-algo-flow.sty)",
              "summary": "Tìm luồng cực đại Edmonds–Karp, lát cắt cực tiểu $S$-$T$ và phân rã đường đi rời nhau (Menger).",
              "definition": "\\NewDocumentCommand \\GraphFlow { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphFlow } {#1} {#2} \\fastgraph_flow_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_flow_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_flow_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_fl_source_tl\n    \\tl_clear:N \\l__fastgraph_fl_sink_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphFlow."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_flow_run:nn",
                  "targetId": "graph-compute-int-fastgraph-flow-run-nn-20",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphFlow{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{DG}[\n  directed = true,\n  vertices = {S, U, V, T},\n  edges    = {S->U/4, S->V/2, U->V/1, U->T/5, V->T/3},\n  layout   = circular\n]\n\\GraphFlow{DG}[source=S, sink=T, trace=true, into=flw1]\nLuồng cực đại \\(S \\to T\\): \\(\\GraphVal{flw1.max_flow}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphFlow}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-flow.sty"
            },
            {
              "id": "graph-compute-cmd-graphmatching-11",
              "groupId": "graph-compute-grp-5-cay-khung-cap-ghep-luong-cuc-dai",
              "name": "\\GraphMatching",
              "title": "GraphMatching (src/fastgraph-algo-matching.sty)",
              "summary": "Tìm cặp ghép cực đại đồ thị hai phía (Kuhn/Hopcroft–Karp), phủ đỉnh tối thiểu (König) và tập chứng nhân Hall.",
              "definition": "\\NewDocumentCommand \\GraphMatching { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphMatching } {#1} {#2} \\fastgraph_matching_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_matching_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_matching_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_mt_left_tl\n    \\tl_clear:N \\l__fastgraph_mt_right_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphMatching."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_matching_run:nn",
                  "targetId": "graph-compute-int-fastgraph-matching-run-nn-24",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphMatching{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{Bip}[\n  vertices = {x1, x2, x3, y1, y2, y3},\n  edges    = {x1--y1, x1--y2, x2--y2, x3--y2, x3--y3},\n  layout   = {bipartite:3,3}\n]\n\\GraphMatching{Bip}[verify-hall=true, vertex-cover=true, trace=true, into=mt1]\nCặp ghép cực đại: \\(\\GraphVal{mt1.size}\\), thỏa Hall? \\textbf{\\GraphPrint{mt1.hall_satisfied}}.",
              "previewLatex": "\\texttt{\\textbackslash GraphMatching}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-matching.sty"
            },
            {
              "id": "graph-compute-cmd-graphmst-12",
              "groupId": "graph-compute-grp-5-cay-khung-cap-ghep-luong-cuc-dai",
              "name": "\\GraphMST",
              "title": "GraphMST (src/fastgraph-algo-mst.sty)",
              "summary": "Tìm cây/rừng khung nhỏ nhất (Kruskal DSU / Prim Heap) theo chế độ min hoặc max kèm nhật ký bước.",
              "definition": "\\NewDocumentCommand \\GraphMST { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphMST } {#1} {#2} \\fastgraph_mst_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_mst_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_mst_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_mst_algo_tl { kruskal }\n    \\tl_clear:N \\l__fastgraph_mst_start_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphMST."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_mst_run:nn",
                  "targetId": "graph-compute-int-fastgraph-mst-run-nn-26",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphMST{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphMST{G}[algorithm=kruskal, trace=true, into=mst1]\nTổng trọng số cây khung nhỏ nhất: \\(\\GraphVal{mst1.weight}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphMST}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-mst.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-6-to-mau-cuc-tri-giai-dau",
          "name": "6. Tô màu, Cực trị & Giải đấu",
          "description": "Nhóm lệnh 6. Tô màu, Cực trị & Giải đấu thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphcoloring-6",
              "groupId": "graph-compute-grp-6-to-mau-cuc-tri-giai-dau",
              "name": "\\GraphColoring",
              "title": "GraphColoring (src/fastgraph-algo-coloring.sty)",
              "summary": "Giải tô màu đỉnh (greedy, dsatur, exact), tô 5-màu phẳng (Kempe) và tìm clique đơn sắc Ramsey.",
              "definition": "\\NewDocumentCommand \\GraphColoring { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphColoring } {#1} {#2} \\fastgraph_coloring_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_coloring_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_coloring_run:nn #1#2\n  {\n    \\tl_set:Nn  \\l__fastgraph_col_mode_tl   { vertex }\n    \\tl_set:Nn  \\l__fastgraph_col_algo_tl   { dsatur }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphColoring."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_coloring_run:nn",
                  "targetId": "graph-compute-int-fastgraph-coloring-run-nn-14",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphColoring{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphColoring{G}[mode=vertex, algorithm=dsatur, into=col1]\nSố màu tối thiểu (DSATUR): \\(\\chi \\le \\GraphVal{col1.color_count}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphColoring}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-coloring.sty"
            },
            {
              "id": "graph-compute-cmd-graphextremal-8",
              "groupId": "graph-compute-grp-6-to-mau-cuc-tri-giai-dau",
              "name": "\\GraphExtremal",
              "title": "GraphExtremal (src/fastgraph-algo-extremal.sty)",
              "summary": "Tìm clique lớn nhất $\\omega(G)$, tập độc lập $\\alpha(G)$, kiểm tra đồ thị con cấm (Turán/Zarankiewicz), Max-Cut.",
              "definition": "\\NewDocumentCommand \\GraphExtremal { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphExtremal } {#1} {#2} \\fastgraph_extremal_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_extremal_run:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_extremal_run:nn #1#2\n  {\n    \\tl_set:Nn  \\l__fastgraph_ext_forb_tl { K3 }\n    \\tl_clear:N \\l__fastgraph_ext_into_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphExtremal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_extremal_run:nn",
                  "targetId": "graph-compute-int-fastgraph-extremal-run-nn-18",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphExtremal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{T83}[preset={turan:8,3}]\n\\GraphExtremal{T83}[forbidden=K4, max-cut=true, into=ext1]\nĐồ thị Turán \\(T(8,3)\\) có \\(\\GraphVal{T83.edge_count}\\) cạnh, Max-Cut: \\(\\GraphVal{ext1.max_cut_value}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphExtremal}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-extremal.sty"
            },
            {
              "id": "graph-compute-cmd-graphtournament-15",
              "groupId": "graph-compute-grp-6-to-mau-cuc-tri-giai-dau",
              "name": "\\GraphTournament",
              "title": "GraphTournament (src/fastgraph-algo-tournament.sty)",
              "summary": "Kiểm định điều kiện Landau giải đấu, tìm đường Rédei, chu trình Camion, tập đỉnh King và số bộ ba nghịch lý.",
              "definition": "\\NewDocumentCommand \\GraphTournament { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphTournament } {#1} {#2} \\fastgraph_tournament_run:nn }\n\n% ---------------------------------------------------------------------------\n% 2. \\fastgraph_tournament_run:nn {<graph-id or empty>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_tournament_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_trn_scores_in_tl\n    \\tl_clear:N \\l__fastgraph_trn_into_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphTournament."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_tournament_run:nn",
                  "targetId": "graph-compute-int-fastgraph-tournament-run-nn-32",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphTournament{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphTournament{}[score-sequence={1,1,2,2}, into=trn1]\nDãy điểm \\((1,1,2,2)\\) hợp lệ theo Landau? \\textbf{\\GraphPrint{trn1.is_landau_valid}}.",
              "previewLatex": "\\texttt{\\textbackslash GraphTournament}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-algo-tournament.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-7-hinh-hoc-roi-rac-luoi-so-hoc",
          "name": "7. Hình học Rời rạc, Lưới & Số học",
          "description": "Nhóm lệnh 7. Hình học Rời rạc, Lưới & Số học thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphfrompoints-19",
              "groupId": "graph-compute-grp-7-hinh-hoc-roi-rac-luoi-so-hoc",
              "name": "\\GraphFromPoints",
              "title": "GraphFromPoints (src/fastgraph-geo.sty)",
              "summary": "Dựng đồ thị từ tập điểm mặt phẳng theo chế độ diameter, unit-distance, convex-hull hoặc triangulation.",
              "definition": "\\NewDocumentCommand \\GraphFromPoints { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphFromPoints } {#1} {#2} \\fastgraph_geo_from_points:nn }\n\n% ---------------------------------------------------------------------------\n% 3. \\fastgraph_geo_from_points:nn {<graph-id>} {<keys>}\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\fastgraph_geo_from_points:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_fp_points_tl\n    \\tl_set:Nn  \\l__fastgraph_fp_mode_tl   { diameter }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphFromPoints."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_geo_from_points:nn",
                  "targetId": "graph-compute-int-fastgraph-geo-from-points-nn-42",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphFromPoints{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphFromPoints{SqDiam}[points={A/(0,0), B/(1,0), C/(1,1), D/(0,1)}, mode=diameter]\nSố đỉnh: \\(\\GraphVal{SqDiam.vertex_count}\\), số cạnh đường kính: \\(\\GraphVal{SqDiam.edge_count}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphFromPoints}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-geo.sty"
            },
            {
              "id": "graph-compute-cmd-graphconvexhull-20",
              "groupId": "graph-compute-grp-7-hinh-hoc-roi-rac-luoi-so-hoc",
              "name": "\\GraphConvexHull",
              "title": "GraphConvexHull (src/fastgraph-geo.sty)",
              "summary": "Tính bao lồi (Graham/Jarvis), Rotating Calipers (đường kính & cặp antipodal), vòng tròn Jung, Lune và Reuleaux.",
              "definition": "\\NewDocumentCommand \\GraphConvexHull { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphConvexHull } {#1} {#2} \\fastgraph_geo_hull_run:nn }\n\n\\cs_new_protected:Npn \\fastgraph_geo_hull_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_ch_points_tl\n    \\tl_set:Nn  \\l__fastgraph_ch_algo_tl { graham }\n    \\bool_set_false:N \\l__fastgraph_ch_has_pts_bool\n    \\bool_set_true:N  \\l__fastgraph_ch_calip_bool\n    \\bool_set_false:N \\l__fastgraph_ch_jung_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphConvexHull."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_geo_hull_run:nn",
                  "targetId": "graph-compute-int-fastgraph-geo-hull-run-nn-44",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphConvexHull{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphConvexHull{HullS}[\n  points={A/(0,0), B/(5,1), C/(4,4), D/(2,3), E/(0,3), F/(2,1)},\n  calipers=true, jung=true\n]\nDiện tích bao lồi: \\(\\GraphVal{HullS.area}\\), đường kính\\(^2\\): \\(\\GraphVal{HullS.diameter_sq}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphConvexHull}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-geo.sty"
            },
            {
              "id": "graph-compute-cmd-graphgridtile-21",
              "groupId": "graph-compute-grp-7-hinh-hoc-roi-rac-luoi-so-hoc",
              "name": "\\GraphGridTile",
              "title": "GraphGridTile (src/fastgraph-grid.sty)",
              "summary": "Phân tích khả năng lát thanh $1\\times k$ hoặc L-tromino bằng bất biến Caro/chéo/căn đơn vị phức và tìm phép lát cụ thể.",
              "definition": "\\NewDocumentCommand \\GraphGridTile { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphGridTile } {#1} {#2} \\fastgraph_grid_tile_run:nn }\n\n% ---------------------------------------------------------------------------\n% 3. Helpers: Peeling `(r,c)` Holes & `1x<k>` Tile Specs\n% ---------------------------------------------------------------------------\n\\cs_new_protected:Npn \\__fastgraph_grid_peel_paren:w ( #1 ) #2 \\q_stop\n  {\n    \\tl_set:Nn \\l__fastgraph_grid_tmpa_tl {#1}\n    \\tl_set:Ne \\l__fastgraph_grid_rest_tl { \\tl_trim_spaces:n {#2} }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphGridTile."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_grid_tile_run:nn",
                  "targetId": "graph-compute-int-fastgraph-grid-tile-run-nn-47",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_grid_peel_paren:w",
                  "targetId": "graph-compute-int-fastgraph-grid-peel-paren-w-46",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphGridTile{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphGridTile{Board8}[rows=8, cols=8, holes={(1,1),(8,8)}, tile=1x2]\nLát được bằng domino \\(1\\times 2\\)? \\textbf{\\GraphPrint{Board8.tileable}} (ô đen: \\(\\GraphVal{Board8.black_count}\\), ô trắng: \\(\\GraphVal{Board8.white_count}\\)).",
              "previewLatex": "\\texttt{\\textbackslash GraphGridTile}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-grid.sty"
            },
            {
              "id": "graph-compute-cmd-graphlatticepolygon-28",
              "groupId": "graph-compute-grp-7-hinh-hoc-roi-rac-luoi-so-hoc",
              "name": "\\GraphLatticePolygon",
              "title": "GraphLatticePolygon (src/fastgraph-lattice.sty)",
              "summary": "Đếm điểm nguyên trong $I$ và trên biên $B$ (Định lý Pick), đa thức Ehrhart và kiểm tra Định lý Minkowski.",
              "definition": "\\NewDocumentCommand \\GraphLatticePolygon { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphLatticePolygon } {#1} {#2} \\fastgraph_lattice_polygon_run:nn }\n\n\\cs_new_protected:Npn \\fastgraph_lattice_polygon_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_lp_verts_tl\n    \\bool_set_false:N \\l__fastgraph_lp_has_verts_bool\n    \\bool_set_true:N  \\l__fastgraph_lp_ehrhart_bool\n    \\bool_set_true:N  \\l__fastgraph_lp_list_bool\n    \\bool_set_false:N \\l__fastgraph_lp_mink_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphLatticePolygon."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_lattice_polygon_run:nn",
                  "targetId": "graph-compute-int-fastgraph-lattice-polygon-run-nn-84",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphLatticePolygon{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphLatticePolygon{Poly}[vertices={(0,0),(5,1),(3,4),(1,3)}, ehrhart=true]\nDiện tích Pick: \\(S = \\GraphVal{Poly.area}\\), điểm biên \\(B = \\GraphVal{Poly.boundary}\\), điểm trong \\(I = \\GraphVal{Poly.interior}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphLatticePolygon}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-lattice.sty"
            },
            {
              "id": "graph-compute-cmd-graphfarey-29",
              "groupId": "graph-compute-grp-7-hinh-hoc-roi-rac-luoi-so-hoc",
              "name": "\\GraphFarey",
              "title": "GraphFarey (src/fastgraph-lattice.sty)",
              "summary": "Sinh dãy Farey $F_n$, dựng cây phân số Stern–Brocot hoặc giải bài toán đồng xu Frobenius $g(a,b)$.",
              "definition": "\\NewDocumentCommand \\GraphFarey { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphFarey } {#1} {#2} \\fastgraph_lattice_farey_run:nn }\n\n\\cs_new_protected:Npn \\fastgraph_lattice_farey_run:nn #1#2\n  {\n    \\int_zero:N \\l__fastgraph_far_order_int\n    \\int_zero:N \\l__fastgraph_far_depth_int\n    \\tl_clear:N \\l__fastgraph_far_frob_tl\n    \\bool_set_false:N \\l__fastgraph_far_has_ord_bool\n    \\bool_set_false:N \\l__fastgraph_far_has_sb_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphFarey."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_lattice_farey_run:nn",
                  "targetId": "graph-compute-int-fastgraph-lattice-farey-run-nn-86",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphFarey{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphFarey{F4}[order=4]\nDãy Farey \\(F_4\\) có \\(\\GraphVal{F4.count}\\) phân số: \\texttt{\\GraphVal{F4.sequence}}.",
              "previewLatex": "\\texttt{\\textbackslash GraphFarey}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-lattice.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-8-truy-xuat-gia-tri-bien",
          "name": "8. Truy xuất Giá trị & Biến",
          "description": "Nhóm lệnh 8. Truy xuất Giá trị & Biến thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphval-0",
              "groupId": "graph-compute-grp-8-truy-xuat-gia-tri-bien",
              "name": "\\GraphVal",
              "title": "GraphVal (src/fastgraph-access.sty)",
              "summary": "Đọc thô tức thời giá trị trường . (hoặc [id= , prop= ]) có thể mở rộng trong phép gán/toán.",
              "definition": "\\NewExpandableDocumentCommand \\GraphVal { m }\n  { \\fastgraph_query_value:n {#1} }\n\n\\cs_new:Npn \\fastgraph_query_value:n #1\n  { \\__fastgraph_acc_split_dot:w #1 . \\q_stop }\n\\cs_generate_variant:Nn \\fastgraph_query_value:n { e }\n\n\\cs_new:Npn \\__fastgraph_acc_split_dot:w #1 . #2 \\q_stop\n  {\n    \\tl_if_empty:nTF {#2}",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphVal."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_query_value:n",
                  "targetId": "graph-compute-int-fastgraph-query-value-n-0",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_acc_split_dot:w",
                  "targetId": "graph-compute-int-fastgraph-acc-split-dot-w-1",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphVal{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\nSố đỉnh: \\(\\GraphVal{G.vertex_count}\\), số cạnh: \\(\\GraphVal{G.edge_count}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphVal}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-cmd-graphprint-1",
              "groupId": "graph-compute-grp-8-truy-xuat-gia-tri-bien",
              "name": "\\GraphPrint",
              "title": "GraphPrint (src/fastgraph-access.sty)",
              "summary": "Truy xuất . kèm tự động làm ấm Lazy Cache và định dạng xuất (auto, path, list, matrix, bool).",
              "definition": "\\NewDocumentCommand \\GraphPrint { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphPrint } {#1} {#2} \\fastgraph_query_print:nn }\n\n\\cs_new_protected:Npn \\fastgraph_query_print:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_acc_fmt_tl { auto }\n    \\bool_set_true:N \\l__fastgraph_acc_ok_bool\n    \\__fastgraph_acc_parse_path:nN {#1} \\l__fastgraph_acc_ok_bool\n    \\bool_if:NT \\l__fastgraph_acc_ok_bool\n      { \\keys_set:nn { fastgraph / print } {#2} }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphPrint."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_query_print:nn",
                  "targetId": "graph-compute-int-fastgraph-query-print-nn-6",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_acc_parse_path:nN",
                  "targetId": "graph-compute-int-fastgraph-acc-parse-path-nn-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphPrint{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\nĐường đi ngắn nhất: \\GraphPrint{sp1.path}.",
              "previewLatex": "\\texttt{\\textbackslash GraphPrint}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-cmd-graphget-2",
              "groupId": "graph-compute-grp-8-truy-xuat-gia-tri-bien",
              "name": "\\GraphGet",
              "title": "GraphGet (src/fastgraph-access.sty)",
              "summary": "Lưu giá trị thô của . (có auto-warm Lazy Cache) vào macro người dùng qua into=\\myvar.",
              "definition": "\\NewDocumentCommand \\GraphGet { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphGet } {#1} {#2} \\fastgraph_query_get:nn }\n\n\\cs_new_protected:Npn \\fastgraph_query_get:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_acc_into_tl\n    \\bool_set_true:N \\l__fastgraph_acc_ok_bool\n    \\__fastgraph_acc_parse_path:nN {#1} \\l__fastgraph_acc_ok_bool\n    \\bool_if:NT \\l__fastgraph_acc_ok_bool\n      { \\keys_set:nn { fastgraph / get } {#2} }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphGet."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_query_get:nn",
                  "targetId": "graph-compute-int-fastgraph-query-get-nn-8",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_acc_parse_path:nN",
                  "targetId": "graph-compute-int-fastgraph-acc-parse-path-nn-2",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphGet{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphGet{G.edge_count}[into=\\MyEdges]\nSố cạnh lưu vào macro: \\(\\MyEdges\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphGet}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-cmd-graphvalstrict-3",
              "groupId": "graph-compute-grp-8-truy-xuat-gia-tri-bien",
              "name": "\\GraphValStrict",
              "title": "GraphValStrict (src/fastgraph-access.sty)",
              "summary": "Đọc giá trị . có kiểm tra tồn tại đối tượng/trường và tự động làm ấm Lazy Cache; báo thông báo theo on-error nếu sai.",
              "definition": "\\NewDocumentCommand \\GraphValStrict { m }\n  {\n    \\tl_if_in:nnTF {#1} { . }\n      {\n        \\__fastgraph_acc_split_path_i:w #1 \\q_stop\n        \\fastgraph_store_if_exists:nTF { \\l__fastgraph_acc_id_tl }\n          {\n            \\str_if_eq:eeT { \\fastgraph_store_get_kind:n { \\l__fastgraph_acc_id_tl } } { graph }\n              { \\__fastgraph_acc_auto_warm:VV \\l__fastgraph_acc_id_tl \\l__fastgraph_acc_prop_tl }\n            \\prop_if_in:cVTF { g__fastgraph_obj_\\l__fastgraph_acc_id_tl _prop } \\l__fastgraph_acc_prop_tl",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphValStrict."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgraph_acc_split_path_i:w",
                  "targetId": "graph-compute-int-fastgraph-acc-split-path-i-w-3",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_store_get_kind:n",
                  "targetId": "graph-compute-int-fastgraph-store-get-kind-n-88",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphValStrict{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\nSố đỉnh (kiểm tra chặt): \\(\\GraphValStrict{G.vertex_count}\\).",
              "previewLatex": "\\texttt{\\textbackslash GraphValStrict}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại src/fastgraph-access.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-9-bang-bieu-ma-tran-loi-giai-su-pham",
          "name": "9. Bảng biểu, Ma trận & Lời giải Sư phạm",
          "description": "Nhóm lệnh 9. Bảng biểu, Ma trận & Lời giải Sư phạm thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphprintdegreetable-37",
              "groupId": "graph-compute-grp-9-bang-bieu-ma-tran-loi-giai-su-pham",
              "name": "\\GraphPrintDegreeTable",
              "title": "GraphPrintDegreeTable (drivers/fastgraph-table-driver.sty)",
              "summary": "Xuất bảng liệt kê bậc đỉnh (bậc tổng hoặc bậc vào/ra) theo chiều ngang hoặc dọc kèm tổng kiểm tra Bắt tay.",
              "definition": "\\NewDocumentCommand \\GraphPrintDegreeTable { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphPrintDegreeTable } {#1} {#2} \\fastgraph_table_degrees:nn }\n\n\\cs_new_protected:Npn \\fastgraph_table_degrees:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_kind:nnn {#1} { graph } { GraphPrintDegreeTable }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-degrees } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphPrintDegreeTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_table_degrees:nn",
                  "targetId": "graph-compute-int-fastgraph-table-degrees-nn-103",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_defaults:",
                  "targetId": "graph-compute-int-fastgraph-table-defaults-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_kind:nnn",
                  "targetId": "graph-compute-int-fastgraph-table-kind-nnn-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphPrintDegreeTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphPrintDegreeTable{G}",
              "previewLatex": "\\texttt{\\textbackslash GraphPrintDegreeTable}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphprintmatrix-38",
              "groupId": "graph-compute-grp-9-bang-bieu-ma-tran-loi-giai-su-pham",
              "name": "\\GraphPrintMatrix",
              "title": "GraphPrintMatrix (drivers/fastgraph-table-driver.sty)",
              "summary": "Xuất ma trận kề, trọng số, liên thuộc, khoảng cách Floyd–Warshall hoặc $A^k$ dạng amsmath (pmatrix/bmatrix).",
              "definition": "\\NewDocumentCommand \\GraphPrintMatrix { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphPrintMatrix } {#1} {#2} \\fastgraph_table_matrix:nn }\n\n\\cs_new_protected:Npn \\fastgraph_table_matrix:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_exists:nn {#1} { GraphPrintMatrix }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-matrix } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphPrintMatrix."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_table_matrix:nn",
                  "targetId": "graph-compute-int-fastgraph-table-matrix-nn-105",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_defaults:",
                  "targetId": "graph-compute-int-fastgraph-table-defaults-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_exists:nn",
                  "targetId": "graph-compute-int-fastgraph-table-exists-nn-100",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphPrintMatrix{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphPrintMatrix{G}[type=weight, delimiters=table]",
              "previewLatex": "\\texttt{\\textbackslash GraphPrintMatrix}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphprinttracetable-39",
              "groupId": "graph-compute-grp-9-bang-bieu-ma-tran-loi-giai-su-pham",
              "name": "\\GraphPrintTraceTable",
              "title": "GraphPrintTraceTable (drivers/fastgraph-table-driver.sty)",
              "summary": "Xuất bảng vết từng bước thuật toán (dijkstra, floyd-warshall, mst, euler, matching, flow, traversal, hamilton).",
              "definition": "\\NewDocumentCommand \\GraphPrintTraceTable { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphPrintTraceTable } {#1} {#2} \\fastgraph_table_trace:nn }\n\n\\cs_new_protected:Npn \\fastgraph_table_trace:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_exists:nn {#1} { GraphPrintTraceTable }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-trace } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphPrintTraceTable."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_table_trace:nn",
                  "targetId": "graph-compute-int-fastgraph-table-trace-nn-107",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_defaults:",
                  "targetId": "graph-compute-int-fastgraph-table-defaults-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_exists:nn",
                  "targetId": "graph-compute-int-fastgraph-table-exists-nn-100",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphPrintTraceTable{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, trace=true, into=sp1]\n\\GraphPrintTraceTable{sp1}",
              "previewLatex": "\\texttt{\\textbackslash GraphPrintTraceTable}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphexplaineuler-40",
              "groupId": "graph-compute-grp-9-bang-bieu-ma-tran-loi-giai-su-pham",
              "name": "\\GraphExplainEuler",
              "title": "GraphExplainEuler (drivers/fastgraph-table-driver.sty)",
              "summary": "Sinh bài giải văn xuôi sư phạm cho bài toán Euler / Người đưa thư Trung Hoa kèm chi tiết cạnh lặp.",
              "definition": "\\NewDocumentCommand \\GraphExplainEuler { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphExplainEuler } {#1} {#2} \\fastgraph_explain_euler:nn }\n\n\\cs_new_protected:Npn \\fastgraph_explain_euler:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_kind:nnn {#1} { euler } { GraphExplainEuler }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-euler } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphExplainEuler."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_explain_euler:nn",
                  "targetId": "graph-compute-int-fastgraph-explain-euler-nn-109",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_defaults:",
                  "targetId": "graph-compute-int-fastgraph-table-defaults-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_kind:nnn",
                  "targetId": "graph-compute-int-fastgraph-table-kind-nnn-101",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphExplainEuler{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{Eu}[\n  vertices = {A, B, C, D},\n  edges    = {A--B/1, B--C/1, C--D/1, D--A/1, A--C/1},\n  layout   = circular\n]\n\\GraphEuler{Eu}[start=A, algorithm=fleury, trace=true, into=eu1]\n\\GraphExplainEuler{eu1}",
              "previewLatex": "\\texttt{\\textbackslash GraphExplainEuler}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphprintproofbox-41",
              "groupId": "graph-compute-grp-9-bang-bieu-ma-tran-loi-giai-su-pham",
              "name": "\\GraphPrintProofBox",
              "title": "GraphPrintProofBox (drivers/fastgraph-table-driver.sty)",
              "summary": "Tạo hộp chứng minh toán học ngắn gọn cho bất khả thi/chứng nhân (grid-tile, lattice-polygon, matching, extremal, graph).",
              "definition": "\\NewDocumentCommand \\GraphPrintProofBox { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphPrintProofBox } {#1} {#2} \\fastgraph_proof_box:nn }\n\n\\cs_new_protected:Npn \\fastgraph_proof_box:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_exists:nn {#1} { GraphPrintProofBox }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-proof } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphPrintProofBox."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_proof_box:nn",
                  "targetId": "graph-compute-int-fastgraph-proof-box-nn-111",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_defaults:",
                  "targetId": "graph-compute-int-fastgraph-table-defaults-99",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_table_exists:nn",
                  "targetId": "graph-compute-int-fastgraph-table-exists-nn-100",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphPrintProofBox{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{Bip}[\n  vertices = {x1, x2, x3, y1, y2, y3},\n  edges    = {x1--y1, x1--y2, x2--y2, x3--y2, x3--y3},\n  layout   = {bipartite:3,3}\n]\n\\GraphMatching{Bip}[verify-hall=true, vertex-cover=true, trace=true, into=mt1]\n\\GraphPrintProofBox{mt1}",
              "previewLatex": "\\texttt{\\textbackslash GraphPrintProofBox}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-table-driver.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-10-de-thi-thpt-2025-dung-sai-tra-loi-ngan",
          "name": "10. Đề thi THPT 2025+ (Đúng/Sai & Trả lời ngắn)",
          "description": "Nhóm lệnh 10. Đề thi THPT 2025+ (Đúng/Sai & Trả lời ngắn) thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphbuildtruefalse-34",
              "groupId": "graph-compute-grp-10-de-thi-thpt-2025-dung-sai-tra-loi-ngan",
              "name": "\\GraphBuildTrueFalse",
              "title": "GraphBuildTrueFalse (drivers/fastgraph-exam.sty)",
              "summary": "Sinh bộ 4 mệnh đề Đúng/Sai chuẩn hóa theo 4 mức độ THPT 2025+ (B, H, VD, VDC) có kiểm chứng toán học tự động.",
              "definition": "\\NewDocumentCommand \\GraphBuildTrueFalse { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphBuildTrueFalse } {#1} {#2} \\fastgraph_exam_build_true_false:nn }\n\n\\cs_new_protected:Npn \\fastgraph_exam_build_true_false:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_exam_into_tl\n    \\tl_clear:N \\l__fastgraph_exam_res_tl\n    \\tl_set:Nn  \\l__fastgraph_exam_seed_tl { 0 }\n    \\bool_set_true:N \\l__fastgraph_exam_ok_bool\n    \\tl_set:Ne \\l__fastgraph_exam_gid_tl { \\tl_trim_spaces:n {#1} }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphBuildTrueFalse."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_exam_build_true_false:nn",
                  "targetId": "graph-compute-int-fastgraph-exam-build-true-false-nn-94",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphBuildTrueFalse{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\n\\GraphBuildTrueFalse{G}[result=sp1, into=tf1]\nĐã tạo \\(\\GraphVal{tf1.item_count}\\) mệnh đề Đúng/Sai.",
              "previewLatex": "\\texttt{\\textbackslash GraphBuildTrueFalse}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-cmd-graphprinttruefalseitems-35",
              "groupId": "graph-compute-grp-10-de-thi-thpt-2025-dung-sai-tra-loi-ngan",
              "name": "\\GraphPrintTrueFalseItems",
              "title": "GraphPrintTrueFalseItems (drivers/fastgraph-exam.sty)",
              "summary": "In bộ câu hỏi Đúng/Sai (mode=student hoặc solution, tabular/2col/inline).",
              "definition": "\\NewDocumentCommand \\GraphPrintTrueFalseItems { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphPrintTrueFalseItems } {#1} {#2} \\fastgraph_exam_print_true_false:nn }\n\n\\cs_new_protected:Npn \\fastgraph_exam_print_true_false:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_exam_mode_tl   { student }\n    \\tl_set:Nn \\l__fastgraph_exam_layout_tl { 1col }\n    \\bool_set_false:N \\l__fastgraph_exam_show_lvl_bool\n    \\bool_set_true:N  \\l__fastgraph_exam_ok_bool\n    \\tl_set:Ne \\l__fastgraph_exam_tmpa_tl { \\tl_trim_spaces:n {#1} }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphPrintTrueFalseItems."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_exam_print_true_false:nn",
                  "targetId": "graph-compute-int-fastgraph-exam-print-true-false-nn-96",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphPrintTrueFalseItems{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\n\\GraphBuildTrueFalse{G}[result=sp1, into=tf1]\n\\GraphPrintTrueFalseItems{tf1}[mode=solution]",
              "previewLatex": "\\texttt{\\textbackslash GraphPrintTrueFalseItems}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-cmd-graphformatshortanswer-36",
              "groupId": "graph-compute-grp-10-de-thi-thpt-2025-dung-sai-tra-loi-ngan",
              "name": "\\GraphFormatShortAnswer",
              "title": "GraphFormatShortAnswer (drivers/fastgraph-exam.sty)",
              "summary": "Chuẩn hóa và làm tròn kết quả thành chuỗi tối đa 4 ô ký tự chuẩn phiếu tô THPT 2025+ (kèm chặn tràn ô).",
              "definition": "\\NewDocumentCommand \\GraphFormatShortAnswer { m O{} }\n  { \\fastgraph_dispatch_target_keys:nnnN { GraphFormatShortAnswer } {#1} {#2} \\fastgraph_exam_format_short_answer:nn }\n\n\\cs_new_protected:Npn \\fastgraph_exam_format_short_answer:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_exam_val_opt_tl\n    \\tl_clear:N \\l__fastgraph_exam_into_macro_tl\n    \\tl_set:Nn  \\l__fastgraph_exam_dec_tl  { auto }\n    \\tl_set:Nn  \\l__fastgraph_exam_mark_tl { comma }\n    \\bool_set_false:N \\l__fastgraph_exam_has_val_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphFormatShortAnswer."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_dispatch_target_keys:nnnN",
                  "targetId": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\fastgraph_exam_format_short_answer:nn",
                  "targetId": "graph-compute-int-fastgraph-exam-format-short-answer-nn-98",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphFormatShortAnswer{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\nĐáp án phiếu tô: \\textbf{\\GraphFormatShortAnswer{sp1.distance}}",
              "previewLatex": "\\texttt{\\textbackslash GraphFormatShortAnswer}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-exam.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-11-ve-tikz-tong-hop-xuat-toa-do",
          "name": "11. Vẽ TikZ — Tổng hợp & Xuất Tọa độ",
          "description": "Nhóm lệnh 11. Vẽ TikZ — Tổng hợp & Xuất Tọa độ thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphdraw-42",
              "groupId": "graph-compute-grp-11-ve-tikz-tong-hop-xuat-toa-do",
              "name": "\\GraphDraw",
              "title": "GraphDraw (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Vẽ trọn gói đồ thị với Smart Context, auto-scaling, tách đa cạnh/khuyên, tô sáng thuật toán, tô màu và Beamer.",
              "definition": "\\NewDocumentCommand \\GraphDraw { m O{} }\n  { \\fastgraph_tikz_draw:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_draw:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn  \\l__fastgraph_tikz_context_tl { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_width_tl   { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_scale_tl   { 1 }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDraw."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_draw:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-draw-nn-114",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDraw{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDraw{G}[theme=sgk-vietnam, show-weights=true]",
              "previewLatex": "\\texttt{\\textbackslash GraphDraw}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphexportcoords-50",
              "groupId": "graph-compute-grp-11-ve-tikz-tong-hop-xuat-toa-do",
              "name": "\\GraphExportCoords",
              "title": "GraphExportCoords (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Xuất các tọa độ TikZ \\coordinate ( ) đã quy đổi khung nhìn để vẽ hình bổ sung thuần TikZ.",
              "definition": "\\NewDocumentCommand \\GraphExportCoords { m O{} }\n  { \\fastgraph_tikz_export_coords:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_export_coords:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_tikz_prefix_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_scale_tl { 1 }\n    \\keys_set:nn { fastgraph / tikz-export } {#2}",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphExportCoords."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_export_coords:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-export-coords-nn-130",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphExportCoords{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\begin{tikzpicture}\n  \\GraphExportCoords{G}[prefix=p]\n  \\GraphDrawEdges{G}\n  \\GraphDrawVertices{G}\n  \\draw[dashed, red] (pA) -- (pD);\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash GraphExportCoords}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-12-ve-tikz-dinh-canh-duong-di-buoc-thuat-toan",
          "name": "12. Vẽ TikZ — Đỉnh, Cạnh, Đường đi & Bước thuật toán",
          "description": "Nhóm lệnh 12. Vẽ TikZ — Đỉnh, Cạnh, Đường đi & Bước thuật toán thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphdrawedges-43",
              "groupId": "graph-compute-grp-12-ve-tikz-dinh-canh-duong-di-buoc-thuat-toan",
              "name": "\\GraphDrawEdges",
              "title": "GraphDrawEdges (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Vẽ riêng lớp cạnh (kèm neo ẩn fgV-*, trọng số halo và cạnh cầu) bên trong tikzpicture tùy biến.",
              "definition": "\\NewDocumentCommand \\GraphDrawEdges { m O{} }\n  { \\fastgraph_tikz_edges:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_edges:nn #1#2\n  {\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn \\l__fastgraph_tikz_scale_tl { 1 }\n    \\tl_clear:N \\l__fastgraph_tikz_vsize_tl\n    \\tl_set:Nn \\l__fastgraph_tikz_bend_tl  { auto }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDrawEdges."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_edges:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-edges-nn-116",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDrawEdges{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\begin{tikzpicture}\n  \\GraphDrawEdges{G}[show-weights=true]\n  \\GraphDrawVertices{G}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash GraphDrawEdges}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphdrawhighlightpath-44",
              "groupId": "graph-compute-grp-12-ve-tikz-dinh-canh-duong-di-buoc-thuat-toan",
              "name": "\\GraphDrawHighlightPath",
              "title": "GraphDrawHighlightPath (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Vẽ riêng lớp đường đi/cây/cặp ghép/luồng/clique tô sáng và đánh số Euler chồng lên lớp nền.",
              "definition": "\\NewDocumentCommand \\GraphDrawHighlightPath { m O{} }\n  { \\fastgraph_tikz_highlight_path:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_highlight_path:nn #1#2\n  {\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn  \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_scale_tl { 1 }\n    \\tl_clear:N \\l__fastgraph_tikz_vsize_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_bend_tl  { auto }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDrawHighlightPath."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_highlight_path:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-highlight-path-nn-118",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDrawHighlightPath{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, into=sp1]\n\\begin{tikzpicture}\n  \\GraphDrawEdges{G}\n  \\GraphDrawHighlightPath{G}[highlight=sp1]\n  \\GraphDrawVertices{G}\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash GraphDrawHighlightPath}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphdrawvertices-45",
              "groupId": "graph-compute-grp-12-ve-tikz-dinh-canh-duong-di-buoc-thuat-toan",
              "name": "\\GraphDrawVertices",
              "title": "GraphDrawVertices (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Vẽ riêng lớp nút đỉnh trên cùng kèm phân nhóm màu ([k] cho in B&W) và bậc đỉnh ngoài biên.",
              "definition": "\\NewDocumentCommand \\GraphDrawVertices { m O{} }\n  { \\fastgraph_tikz_vertices:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_vertices:nn #1#2\n  {\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn \\l__fastgraph_tikz_scale_tl { 1 }\n    \\tl_clear:N \\l__fastgraph_tikz_vsize_tl\n    \\bool_set_false:N \\l__fastgraph_tikz_has_col_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDrawVertices."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_vertices:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-vertices-nn-120",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDrawVertices{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\begin{tikzpicture}\n  \\GraphDrawEdges{G}\n  \\GraphDrawVertices{G}[show-degrees=true]\n\\end{tikzpicture}",
              "previewLatex": "\\texttt{\\textbackslash GraphDrawVertices}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphdrawstep-46",
              "groupId": "graph-compute-grp-12-ve-tikz-dinh-canh-duong-di-buoc-thuat-toan",
              "name": "\\GraphDrawStep",
              "title": "GraphDrawStep (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Vẽ lũy tiến từng bước (step=k, a..b, beamer) từ nhật ký vết thuật toán kèm nhãn (d, prev) hoặc tổng DSU.",
              "definition": "\\NewDocumentCommand \\GraphDrawStep { m O{} }\n  { \\fastgraph_tikz_draw_step:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_draw_step:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_clear:N \\l__fastgraph_tikz_trace_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_step_tl    { 1 }\n    \\int_set:Nn \\l__fastgraph_tikz_ovfrom_int { 1 }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDrawStep."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_draw_step:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-draw-step-nn-122",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDrawStep{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDijkstra{G}[start=A, end=E, trace=true, into=sp1]\n\\GraphDrawStep{G}[trace=sp1, step=2]",
              "previewLatex": "\\texttt{\\textbackslash GraphDrawStep}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-13-ve-tikz-cay-bao-loi-ban-co-luoi",
          "name": "13. Vẽ TikZ — Cây, Bao lồi & Bàn cờ Lưới",
          "description": "Nhóm lệnh 13. Vẽ TikZ — Cây, Bao lồi & Bàn cờ Lưới thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphdrawtree-47",
              "groupId": "graph-compute-grp-13-ve-tikz-cay-bao-loi-ban-co-luoi",
              "name": "\\GraphDrawTree",
              "title": "GraphDrawTree (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Dựng cây phân tầng cân đối hai lượt cho graph, traversal, mst hoặc cây farey Stern–Brocot.",
              "definition": "\\NewDocumentCommand \\GraphDrawTree { m O{} }\n  { \\fastgraph_tikz_draw_tree:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_draw_tree:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_clear:N \\l__fastgraph_tikz_root_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_orient_tl  { down }\n    \\tl_set:Nn  \\l__fastgraph_tikz_lsep_tl    { 1.2cm }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDrawTree."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_draw_tree:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-draw-tree-nn-124",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDrawTree{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphFromPrufer{CayT}[code={2,2,4,1}]\n\\GraphDrawTree{CayT}[root=1]",
              "previewLatex": "\\texttt{\\textbackslash GraphDrawTree}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphdrawhull-48",
              "groupId": "graph-compute-grp-13-ve-tikz-cay-bao-loi-ban-co-luoi",
              "name": "\\GraphDrawHull",
              "title": "GraphDrawHull (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Trực quan hóa đám mây điểm, bao lồi, đường kính $D$, thước kẹp xoay, vòng tròn Jung, Lune và Reuleaux.",
              "definition": "\\NewDocumentCommand \\GraphDrawHull { m O{} }\n  { \\fastgraph_tikz_draw_hull:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_draw_hull:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\bool_set_true:N  \\l__fastgraph_tikz_calipers_bool\n    \\bool_set_true:N  \\l__fastgraph_tikz_diam_bool\n    \\bool_set_false:N \\l__fastgraph_tikz_jung_bool",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDrawHull."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_draw_hull:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-draw-hull-nn-126",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDrawHull{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphConvexHull{HullS}[\n  points={A/(0,0), B/(5,1), C/(4,4), D/(2,3), E/(0,3), F/(2,1)},\n  calipers=true, jung=true\n]\n\\GraphDrawHull{HullS}[show-calipers=true, show-jung=true]",
              "previewLatex": "\\texttt{\\textbackslash GraphDrawHull}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-cmd-graphdrawgrid-49",
              "groupId": "graph-compute-grp-13-ve-tikz-cay-bao-loi-ban-co-luoi",
              "name": "\\GraphDrawGrid",
              "title": "GraphDrawGrid (drivers/fastgraph-tikz-driver.sty)",
              "summary": "Trực quan hóa bàn cờ lát gạch (chessboard, diagonal-k, complex-roots), đa giác Pick ($I,B$) hoặc chùm tia/số Farey.",
              "definition": "\\NewDocumentCommand \\GraphDrawGrid { m O{} }\n  { \\fastgraph_tikz_draw_grid:nn {#1} {#2} }\n\n\\cs_new_protected:Npn \\fastgraph_tikz_draw_grid:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn  \\l__fastgraph_tikz_csize_tl       { 7mm }\n    \\tl_set:Nn  \\l__fastgraph_tikz_gcol_tl        { none }\n    \\tl_set:Nn  \\l__fastgraph_tikz_farey_style_tl { ford-circles }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDrawGrid."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_draw_grid:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-draw-grid-nn-128",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_reset_local_theme:",
                  "targetId": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDrawGrid{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphGridTile{Board4}[rows=4, cols=4, holes={(1,1),(4,4)}, tile=1x2]\n\\GraphDrawGrid{Board4}",
              "previewLatex": "\\texttt{\\textbackslash GraphDrawGrid}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-driver.sty"
            }
          ]
        },
        {
          "id": "graph-compute-grp-14-he-thong-theme",
          "name": "14. Hệ thống Theme",
          "description": "Nhóm lệnh 14. Hệ thống Theme thuộc gói fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-cmd-graphdefinetheme-51",
              "groupId": "graph-compute-grp-14-he-thong-theme",
              "name": "\\GraphDefineTheme",
              "title": "GraphDefineTheme (drivers/fastgraph-tikz-themes.code.tex)",
              "summary": "Đăng ký theme tùy biến toàn cục kế thừa từ (mặc định sgk-vietnam).",
              "definition": "\\NewDocumentCommand \\GraphDefineTheme { m O{sgk-vietnam} m }\n  { \\fastgraph_tikz_style_define:nn {#1} { preset={#2}, #3 } }\n\\NewDocumentCommand \\GraphTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\__fastgraph_tikz_norm_theme:nN {#2} \\l__fastgraph_tikz_th_tmpa_tl\n        \\__fastgraph_tikz_if_known_theme:VTF \\l__fastgraph_tikz_th_tmpa_tl\n          {\n            \\tl_gset:Ne \\l__fastgraph_tikz_theme_tl { \\l__fastgraph_tikz_th_tmpa_tl }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphDefineTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\fastgraph_tikz_style_define:nn",
                  "targetId": "graph-compute-int-fastgraph-tikz-style-define-nn-135",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_norm_theme:nN",
                  "targetId": "graph-compute-int-fastgraph-tikz-norm-theme-nn-131",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphDefineTheme{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphDefineTheme{my-graph}[cornell-pastel]{vertex-style={draw=black, fill=yellow!20}}\n\\GraphTheme{my-graph}\n\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDraw{G}",
              "previewLatex": "\\texttt{\\textbackslash GraphDefineTheme}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-themes.code.tex"
            },
            {
              "id": "graph-compute-cmd-graphtheme-52",
              "groupId": "graph-compute-grp-14-he-thong-theme",
              "name": "\\GraphTheme",
              "title": "GraphTheme (drivers/fastgraph-tikz-themes.code.tex)",
              "summary": "Chọn theme hiển thị (\\GraphTheme{ } cục bộ hoặc \\GraphTheme*{ } toàn cục).",
              "definition": "\\NewDocumentCommand \\GraphTheme { s m }\n  {\n    \\IfBooleanTF {#1}\n      {\n        \\__fastgraph_tikz_norm_theme:nN {#2} \\l__fastgraph_tikz_th_tmpa_tl\n        \\__fastgraph_tikz_if_known_theme:VTF \\l__fastgraph_tikz_th_tmpa_tl\n          {\n            \\tl_gset:Ne \\l__fastgraph_tikz_theme_tl { \\l__fastgraph_tikz_th_tmpa_tl }\n            \\__fastgraph_tikz_resolve_styles:\n          }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphTheme."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [
                {
                  "name": "\\__fastgraph_tikz_norm_theme:nN",
                  "targetId": "graph-compute-int-fastgraph-tikz-norm-theme-nn-131",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                },
                {
                  "name": "\\__fastgraph_tikz_resolve_styles:",
                  "targetId": "graph-compute-int-fastgraph-tikz-resolve-styles-132",
                  "note": "Hàm lõi expl3 được gọi trực tiếp bên trong định nghĩa lệnh."
                }
              ],
              "syntax": {
                "signature": "\\GraphTheme*{<id/arg>}",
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
              "exampleCode": "\\GraphTheme{cornell-pastel}\n\\GraphNew{G}[\n  vertices = {A, B, C, D, E},\n  edges    = {A--B/2, B--C/3, C--D/1, D--E/4, A--E/5, B--D/2, A--C/6},\n  layout   = circular\n]\n\\GraphDraw{G}[show-weights=true]",
              "previewLatex": "\\texttt{\\textbackslash GraphTheme}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-themes.code.tex"
            },
            {
              "id": "graph-compute-cmd-graphthemestyle-53",
              "groupId": "graph-compute-grp-14-he-thong-theme",
              "name": "\\GraphThemeStyle",
              "title": "GraphThemeStyle (drivers/fastgraph-tikz-themes.code.tex)",
              "summary": "Trả về chuỗi style TikZ đang hiệu lực cho phần tử (vertex, edge, highlight, bridge, weight, canvas, bg).",
              "definition": "\\NewExpandableDocumentCommand \\GraphThemeStyle { m }\n  {\n    \\str_case:nnF {#1}\n      {\n        { vertex }    { \\tl_use:N \\l__fastgraph_tikz_res_vertex_tl }\n        { edge }      { \\tl_use:N \\l__fastgraph_tikz_res_edge_tl }\n        { highlight } { \\tl_use:N \\l__fastgraph_tikz_res_highlight_tl }\n        { bridge }    { \\tl_use:N \\l__fastgraph_tikz_res_bridge_tl }\n        { weight }    { \\tl_use:N \\l__fastgraph_tikz_res_weight_tl }\n        { canvas }    { \\tl_use:N \\l__fastgraph_tikz_res_canvas_tl }",
              "packages": [
                {
                  "name": "fastgraph",
                  "purpose": "Gói chính cung cấp lệnh \\GraphThemeStyle."
                },
                {
                  "name": "tikz",
                  "purpose": "Driver trình bày đồ họa/bảng biểu (bật qua tùy chọn [draw] hoặc [all])."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\GraphThemeStyle{<id/arg>}",
                "parameters": [
                  {
                    "token": "{<id/arg>}",
                    "required": true,
                    "description": "Định danh đối tượng hoặc biểu thức đầu vào chính."
                  }
                ]
              },
              "exampleCode": "\\GraphTheme{sgk-vietnam}\nStyle đỉnh mặc định: \\texttt{\\detokenize\\expandafter{\\GraphThemeStyle{vertex}}}",
              "previewLatex": "\\texttt{\\textbackslash GraphThemeStyle}\\;(\\text{gói }\\texttt{fastgraph.sty})",
              "exampleCaption": "Khai báo tại drivers/fastgraph-tikz-themes.code.tex"
            }
          ]
        }
      ]
    },
    {
      "id": "internal-commands",
      "scope": "internal",
      "name": "Lệnh ngầm, được định nghĩa trong gói",
      "description": "Các hàm lõi expl3 và không gian khóa l3keys nội bộ của GraphCompute.",
      "groups": [
        {
          "id": "graph-compute-internal-expl3",
          "name": "Hàm lõi expl3 (Developer API)",
          "description": "Các hàm tầng lõi expl3 được định nghĩa trong GraphCompute/src/ và GraphCompute/drivers/.",
          "commands": [
            {
              "id": "graph-compute-int-fastgraph-query-value-n-0",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_query_value:n",
              "title": "Hàm lõi expl3: \\fastgraph_query_value:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_query_value:n #1\n  { \\__fastgraph_acc_split_dot:w #1 . \\q_stop }\n\\cs_generate_variant:Nn \\fastgraph_query_value:n { e }\n\n\\cs_new:Npn \\__fastgraph_acc_split_dot:w #1 . #2 \\q_stop\n  {\n    \\tl_if_empty:nTF {#2}\n      { na }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_query_value:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_query_value:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_query\\_value:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-acc-split-dot-w-1",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_acc_split_dot:w",
              "title": "Hàm lõi expl3: \\__fastgraph_acc_split_dot:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgraph_acc_split_dot:w #1 . #2 \\q_stop\n  {\n    \\tl_if_empty:nTF {#2}\n      { na }\n      {\n        \\__fastgraph_acc_val_lookup:ee\n          { \\tl_trim_spaces:n {#1} }\n          { \\__fastgraph_acc_strip_trailing_dot:w #2 \\q_stop }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_acc_split_dot:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_acc_split_dot:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_acc\\_split\\_dot:w}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-acc-parse-path-nn-2",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_acc_parse_path:nN",
              "title": "Hàm lõi expl3: \\__fastgraph_acc_parse_path:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_acc_parse_path:nN #1#2\n  {\n    \\tl_if_in:nnTF {#1} { . }\n      {\n        \\__fastgraph_acc_split_path_i:w #1 \\q_stop\n        \\fastgraph_store_if_exists:nTF { \\l__fastgraph_acc_id_tl }\n          {\n            \\bool_set_true:N #2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_acc_parse_path:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_acc_parse_path:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_acc\\_parse\\_path:nN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-acc-split-path-i-w-3",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_acc_split_path_i:w",
              "title": "Hàm lõi expl3: \\__fastgraph_acc_split_path_i:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_acc_split_path_i:w #1 . #2 \\q_stop\n  {\n    \\__fastgraph_prs_norm_id:nN {#1} \\l__fastgraph_acc_id_tl\n    \\__fastgraph_prs_norm_id:nN {#2} \\l__fastgraph_acc_prop_tl\n  }\n\n% Automatically warm up the right lazy group on graph #1 when querying property #2\n\\cs_new_protected:Npn \\__fastgraph_acc_auto_warm:nn #1#2",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_acc_split_path_i:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_acc_split_path_i:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_acc\\_split\\_path\\_i:w}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-access-read-prop-nnn-4",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_access_read_prop:nNN",
              "title": "Hàm lõi expl3: \\fastgraph_access_read_prop:nNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_access_read_prop:nNN #1#2#3\n  {\n    \\tl_clear:N #2\n    \\bool_set_false:N #3\n    \\__fastgraph_acc_parse_path:nN {#1} #3\n    \\bool_if:NT #3\n      {\n        \\prop_if_in:cVTF { g__fastgraph_obj_\\l__fastgraph_acc_id_tl _prop } \\l__fastgraph_acc_prop_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_access_read_prop:nNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_access_read_prop:nNN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_access\\_read\\_prop:nNN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-query-print-nn-6",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_query_print:nn",
              "title": "Hàm lõi expl3: \\fastgraph_query_print:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_query_print:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_acc_fmt_tl { auto }\n    \\bool_set_true:N \\l__fastgraph_acc_ok_bool\n    \\__fastgraph_acc_parse_path:nN {#1} \\l__fastgraph_acc_ok_bool\n    \\bool_if:NT \\l__fastgraph_acc_ok_bool\n      { \\keys_set:nn { fastgraph / print } {#2} }\n    \\bool_if:NT \\l__fastgraph_acc_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_query_print:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_query_print:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_query\\_print:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-query-get-nn-8",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_query_get:nn",
              "title": "Hàm lõi expl3: \\fastgraph_query_get:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-access.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_query_get:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_acc_into_tl\n    \\bool_set_true:N \\l__fastgraph_acc_ok_bool\n    \\__fastgraph_acc_parse_path:nN {#1} \\l__fastgraph_acc_ok_bool\n    \\bool_if:NT \\l__fastgraph_acc_ok_bool\n      { \\keys_set:nn { fastgraph / get } {#2} }\n    \\bool_if:NT \\l__fastgraph_acc_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_query_get:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_query_get:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_query\\_get:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-algebra-run-nn-10",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_algebra_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_algebra_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algebra.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_algebra_run:nn #1#2\n  {\n    \\int_set:Nn \\l__fastgraph_alg_power_int { 2 }\n    \\bool_set_true:N  \\l__fastgraph_alg_laplacian_bool\n    \\bool_set_false:N \\l__fastgraph_alg_incidence_bool\n    \\bool_set_true:N  \\l__fastgraph_alg_triangles_bool\n    \\bool_set_false:N \\l__fastgraph_alg_friendship_bool\n    \\bool_set_false:N \\l__fastgraph_alg_spectrum_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_algebra_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_algebra_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_algebra\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algebra.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-traverse-run-nn-12",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_traverse_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_traverse_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-basic.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_traverse_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_trv_method_tl { bfs }\n    \\tl_clear:N \\l__fastgraph_trv_start_tl\n    \\tl_set:Nn \\l__fastgraph_trv_scope_tl  { component }\n    \\tl_clear:N \\l__fastgraph_trv_into_tl\n    \\bool_set_false:N \\l__fastgraph_trv_trace_bool\n    \\bool_set_true:N  \\l__fastgraph_trv_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_traverse_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_traverse_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_traverse\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-basic.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-coloring-run-nn-14",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_coloring_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_coloring_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-coloring.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_coloring_run:nn #1#2\n  {\n    \\tl_set:Nn  \\l__fastgraph_col_mode_tl   { vertex }\n    \\tl_set:Nn  \\l__fastgraph_col_algo_tl   { dsatur }\n    \\tl_set:Nn  \\l__fastgraph_col_ramsey_tl { 3 , 3 }\n    \\tl_clear:N \\l__fastgraph_col_into_tl\n    \\int_zero:N \\l__fastgraph_col_maxc_int\n    \\int_set:Nn \\l__fastgraph_col_slimit_int { 200000 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_coloring_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_coloring_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_coloring\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-coloring.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-euler-run-nn-16",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_euler_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_euler_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-euler.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_euler_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_eul_start_tl\n    \\tl_set:Nn  \\l__fastgraph_eul_algo_tl { hierholzer }\n    \\tl_clear:N \\l__fastgraph_eul_into_tl\n    \\int_set:Nn \\l__fastgraph_eul_oddlimit_int { 16 }\n    \\bool_set_false:N \\l__fastgraph_eul_postman_bool\n    \\bool_set_false:N \\l__fastgraph_eul_trace_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_euler_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_euler_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_euler\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-euler.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-extremal-run-nn-18",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_extremal_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_extremal_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-extremal.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_extremal_run:nn #1#2\n  {\n    \\tl_set:Nn  \\l__fastgraph_ext_forb_tl { K3 }\n    \\tl_clear:N \\l__fastgraph_ext_into_tl\n    \\bool_set_true:N  \\l__fastgraph_ext_clique_bool\n    \\bool_set_false:N \\l__fastgraph_ext_maxcut_bool\n    \\int_set:Nn \\l__fastgraph_ext_slimit_int { 200000 }\n    \\bool_set_true:N  \\l__fastgraph_ext_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_extremal_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_extremal_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_extremal\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-extremal.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-flow-run-nn-20",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_flow_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_flow_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-flow.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_flow_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_fl_source_tl\n    \\tl_clear:N \\l__fastgraph_fl_sink_tl\n    \\tl_set:Nn  \\l__fastgraph_fl_mode_tl { max-flow }\n    \\tl_clear:N \\l__fastgraph_fl_into_tl\n    \\bool_set_false:N \\l__fastgraph_fl_trace_bool\n    \\bool_set_true:N  \\l__fastgraph_fl_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_flow_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_flow_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_flow\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-flow.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-hamilton-run-nn-22",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_hamilton_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_hamilton_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-hamilton.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_hamilton_run:nn #1#2\n  {\n    \\tl_set:Nn  \\l__fastgraph_ham_type_tl { circuit }\n    \\tl_clear:N \\l__fastgraph_ham_start_tl\n    \\tl_set:Nn  \\l__fastgraph_ham_opt_tl  { none }\n    \\tl_clear:N \\l__fastgraph_ham_into_tl\n    \\int_set:Nn \\l__fastgraph_ham_vlimit_int { 12 }\n    \\int_set:Nn \\l__fastgraph_ham_slimit_int { 200000 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_hamilton_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_hamilton_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_hamilton\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-hamilton.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-matching-run-nn-24",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_matching_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_matching_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-matching.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_matching_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_mt_left_tl\n    \\tl_clear:N \\l__fastgraph_mt_right_tl\n    \\tl_clear:N \\l__fastgraph_mt_into_tl\n    \\bool_set_true:N  \\l__fastgraph_mt_hall_bool\n    \\bool_set_true:N  \\l__fastgraph_mt_cover_bool\n    \\bool_set_false:N \\l__fastgraph_mt_trace_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_matching_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_matching_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_matching\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-matching.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-mst-run-nn-26",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_mst_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_mst_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-mst.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_mst_run:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_mst_algo_tl { kruskal }\n    \\tl_clear:N \\l__fastgraph_mst_start_tl\n    \\tl_set:Nn \\l__fastgraph_mst_mode_tl { min }\n    \\tl_clear:N \\l__fastgraph_mst_into_tl\n    \\bool_set_false:N \\l__fastgraph_mst_forest_bool\n    \\bool_set_false:N \\l__fastgraph_mst_trace_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_mst_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_mst_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_mst\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-mst.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-dijkstra-run-nn-28",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_dijkstra_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_dijkstra_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-path.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_dijkstra_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_dij_start_tl\n    \\tl_clear:N \\l__fastgraph_dij_end_tl\n    \\tl_clear:N \\l__fastgraph_dij_into_tl\n    \\bool_set_false:N \\l__fastgraph_dij_trace_bool\n    \\bool_set_true:N  \\l__fastgraph_dij_ok_bool\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_dijkstra_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_dijkstra_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_dijkstra\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-path.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-floyd-warshall-run-nn-30",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_floyd_warshall_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_floyd_warshall_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-path.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_floyd_warshall_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_fw_into_tl\n    \\bool_set_false:N \\l__fastgraph_fw_trace_bool\n    \\bool_set_true:N  \\l__fastgraph_fw_ok_bool\n\n    \\fastgraph_store_if_exists:nTF {#1}\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_floyd_warshall_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_floyd_warshall_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_floyd\\_warshall\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-path.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tournament-run-nn-32",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tournament_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tournament_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-algo-tournament.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tournament_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_trn_scores_in_tl\n    \\tl_clear:N \\l__fastgraph_trn_into_tl\n    \\bool_set_false:N \\l__fastgraph_trn_has_scores_bool\n    \\bool_set_true:N  \\l__fastgraph_trn_kings_bool\n    \\bool_set_true:N  \\l__fastgraph_trn_redei_bool\n    \\bool_set_true:N  \\l__fastgraph_trn_triples_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tournament_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tournament_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tournament\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-algo-tournament.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-graph-analyze-nn-34",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_graph_analyze:nn",
              "title": "Hàm lõi expl3: \\fastgraph_graph_analyze:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-analyze.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_graph_analyze:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_anl_fields_tl { all }\n    \\tl_clear:N \\l__fastgraph_anl_degseq_tl\n    \\tl_clear:N \\l__fastgraph_anl_into_tl\n    \\bool_set_false:N \\l__fastgraph_anl_has_degseq_bool\n    \\bool_set_true:N  \\l__fastgraph_anl_ok_bool\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_graph_analyze:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_graph_analyze:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_graph\\_analyze:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-analyze.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-analyze-ensure-group-nn-35",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_analyze_ensure_group:nn",
              "title": "Hàm lõi expl3: \\fastgraph_analyze_ensure_group:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-analyze.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_analyze_ensure_group:nn #1#2\n  {\n    \\fastgraph_store_get_prop:nnN {#1} { _lazy_#2 } \\l__fastgraph_anl_tmpa_tl\n    \\str_if_eq:VnF \\l__fastgraph_anl_tmpa_tl { true }\n      {\n        \\str_case:nn {#2}\n          {\n            { degrees }      { \\__fastgraph_anl_group_degrees:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_analyze_ensure_group:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_analyze_ensure_group:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_analyze\\_ensure\\_group:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-analyze.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-core-reset-new-keys-37",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_core_reset_new_keys:",
              "title": "Hàm lõi expl3: \\__fastgraph_core_reset_new_keys:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-core.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_core_reset_new_keys:\n  {\n    \\tl_clear:N \\l__fastgraph_core_vertices_tl\n    \\tl_clear:N \\l__fastgraph_core_edges_tl\n    \\tl_clear:N \\l__fastgraph_core_adjmat_tl\n    \\tl_clear:N \\l__fastgraph_core_wmat_tl\n    \\tl_clear:N \\l__fastgraph_core_preset_tl\n    \\tl_clear:N \\l__fastgraph_core_labels_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_core_reset_new_keys:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_core_reset_new_keys:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_core\\_reset\\_new\\_keys:}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-core.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-graph-new-nn-38",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_graph_new:nn",
              "title": "Hàm lõi expl3: \\fastgraph_graph_new:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-core.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_graph_new:nn #1#2\n  {\n    \\__fastgraph_core_reset_new_keys:\n    \\fastgraph_store_begin_scratch:nN {#1} \\l__fastgraph_core_ok_bool\n    \\bool_if:NT \\l__fastgraph_core_ok_bool\n      { \\keys_set:nn { fastgraph / new } {#2} }\n    % Check at most 1 structure source\n    \\bool_if:NT \\l__fastgraph_core_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_graph_new:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_graph_new:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_graph\\_new:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-core.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-graph-transform-nn-40",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_graph_transform:nn",
              "title": "Hàm lõi expl3: \\fastgraph_graph_transform:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-core.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_graph_transform:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_trf_op_tl\n    \\tl_clear:N \\l__fastgraph_trf_into_tl\n    \\tl_clear:N \\l__fastgraph_trf_v_tl\n    \\tl_clear:N \\l__fastgraph_trf_e_tl\n    \\bool_set_true:N \\l__fastgraph_trf_ok_bool\n    % Validate source graph #1",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_graph_transform:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_graph_transform:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_graph\\_transform:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-core.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-geo-from-points-nn-42",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_geo_from_points:nn",
              "title": "Hàm lõi expl3: \\fastgraph_geo_from_points:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-geo.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_geo_from_points:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_fp_points_tl\n    \\tl_set:Nn  \\l__fastgraph_fp_mode_tl   { diameter }\n    \\tl_set:Nn  \\l__fastgraph_fp_thresh_tl { 1 }\n    \\tl_set:Nn  \\l__fastgraph_fp_tol_tl    { 0 }\n    \\tl_clear:N \\l__fastgraph_fp_labels_tl\n    \\bool_set_false:N \\l__fastgraph_fp_has_pts_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_geo_from_points:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_geo_from_points:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_geo\\_from\\_points:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-geo.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-geo-hull-run-nn-44",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_geo_hull_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_geo_hull_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-geo.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_geo_hull_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_ch_points_tl\n    \\tl_set:Nn  \\l__fastgraph_ch_algo_tl { graham }\n    \\bool_set_false:N \\l__fastgraph_ch_has_pts_bool\n    \\bool_set_true:N  \\l__fastgraph_ch_calip_bool\n    \\bool_set_false:N \\l__fastgraph_ch_jung_bool\n    \\bool_set_false:N \\l__fastgraph_ch_lune_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_geo_hull_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_geo_hull_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_geo\\_hull\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-geo.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-grid-peel-paren-w-46",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_grid_peel_paren:w",
              "title": "Hàm lõi expl3: \\__fastgraph_grid_peel_paren:w",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-grid.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_grid_peel_paren:w ( #1 ) #2 \\q_stop\n  {\n    \\tl_set:Nn \\l__fastgraph_grid_tmpa_tl {#1}\n    \\tl_set:Ne \\l__fastgraph_grid_rest_tl { \\tl_trim_spaces:n {#2} }\n  }\n\n\\cs_new_protected:Npn \\__fastgraph_grid_check_int:NN #1#2\n  { \\regex_match:nVTF { \\A [\\+\\-]? [0-9]+ \\Z } #1 { \\bool_set_true:N #2 } { \\bool_set_false:N #2 } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_grid_peel_paren:w",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_grid_peel_paren:w",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_grid\\_peel\\_paren:w}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-grid.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-grid-tile-run-nn-47",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_grid_tile_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_grid_tile_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-grid.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_grid_tile_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_grid_rows_tl\n    \\tl_clear:N \\l__fastgraph_grid_cols_tl\n    \\tl_clear:N \\l__fastgraph_grid_holes_tl\n    \\tl_set:Nn  \\l__fastgraph_grid_tile_tl { 1x2 }\n    \\tl_set:Nn  \\l__fastgraph_grid_inv_tl  { auto }\n    \\bool_set_false:N \\l__fastgraph_grid_has_rows_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_grid_tile_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_grid_tile_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_grid\\_tile\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-grid.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-norm-n-48",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_norm:n",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_norm:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_norm:n #1\n  { \\__fastgraph_bigint_norm_i:e { \\tl_trim_spaces:n {#1} } }\n\\cs_new:Npn \\__fastgraph_bigint_norm_i:n #1\n  {\n    \\tl_if_empty:nTF {#1}\n      { 0 }\n      { \\__fastgraph_bigint_norm_ii:w #1 \\q_stop }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_norm:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_norm:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_norm:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-sign-n-49",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_sign:n",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_sign:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_sign:n #1\n  { \\__fastgraph_bigint_sign_i:e { \\fastgraph_bigint_norm:n {#1} } }\n\\cs_new:Npn \\__fastgraph_bigint_sign_i:n #1\n  {\n    \\str_if_eq:nnTF {#1} { 0 }\n      { 0 }\n      { \\__fastgraph_bigint_sign_ii:w #1 \\q_stop }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_sign:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_sign:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_sign:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-abs-n-50",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_abs:n",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_abs:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_abs:n #1\n  { \\__fastgraph_bigint_abs_i:e { \\fastgraph_bigint_norm:n {#1} } }\n\\cs_new:Npn \\__fastgraph_bigint_abs_i:n #1\n  { \\__fastgraph_bigint_abs_ii:w #1 \\q_stop }\n\\cs_generate_variant:Nn \\__fastgraph_bigint_abs_i:n { e }\n\\cs_new:Npn \\__fastgraph_bigint_abs_ii:w #1#2 \\q_stop\n  { \\str_if_eq:nnTF {#1} { - } {#2} { #1#2 } }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_abs:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_abs:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_abs:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-neg-n-51",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_neg:n",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_neg:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_neg:n #1\n  { \\__fastgraph_bigint_neg_i:e { \\fastgraph_bigint_norm:n {#1} } }\n\\cs_new:Npn \\__fastgraph_bigint_neg_i:n #1\n  {\n    \\str_if_eq:nnTF {#1} { 0 }\n      { 0 }\n      { \\__fastgraph_bigint_neg_ii:w #1 \\q_stop }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_neg:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_neg:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_neg:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-cmp-nn-52",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_cmp:nn",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_cmp:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_cmp:nn #1#2\n  {\n    \\__fastgraph_bigint_cmp_i:ee\n      { \\fastgraph_bigint_norm:n {#1} }\n      { \\fastgraph_bigint_norm:n {#2} }\n  }\n\\cs_new:Npn \\__fastgraph_bigint_cmp_i:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_cmp:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_cmp:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_cmp:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-add-nn-53",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_add:nn",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_add:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_add:nn #1#2\n  {\n    \\__fastgraph_bigint_add_i:ee\n      { \\fastgraph_bigint_norm:n {#1} }\n      { \\fastgraph_bigint_norm:n {#2} }\n  }\n\\cs_new:Npn \\__fastgraph_bigint_add_i:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_add:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_add:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_add:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-sub-nn-54",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_sub:nn",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_sub:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_sub:nn #1#2\n  { \\fastgraph_bigint_add:ne {#1} { \\fastgraph_bigint_neg:n {#2} } }\n\\cs_generate_variant:Nn \\fastgraph_bigint_add:nn { ne, ee }\n\n% Multiply unsigned BigInt A by small integer 0 <= k < 10000\n\\cs_new:Npn \\__fastgraph_bigint_umul_small:nn #1#2\n  {\n    \\int_compare:nNnTF { \\int_eval:n {#2} } = { 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_sub:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_sub:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_sub:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-mul-nn-55",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_mul:nn",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_mul:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_mul:nn #1#2\n  {\n    \\__fastgraph_bigint_mul_i:ee\n      { \\fastgraph_bigint_norm:n {#1} }\n      { \\fastgraph_bigint_norm:n {#2} }\n  }\n\\cs_new:Npn \\__fastgraph_bigint_mul_i:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_mul:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_mul:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_mul:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-udiv-nn-56",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_udiv:nn",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_udiv:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_udiv:nn #1#2\n  {\n    \\exp_last_unbraced:Ne \\use_i:nn\n      {\n        \\__fastgraph_bigint_udivmod:ee\n          { \\fastgraph_bigint_abs:n {#1} }\n          { \\fastgraph_bigint_abs:n {#2} }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_udiv:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_udiv:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_udiv:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-umod-nn-57",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_umod:nn",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_umod:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_umod:nn #1#2\n  {\n    \\exp_last_unbraced:Ne \\use_ii:nn\n      {\n        \\__fastgraph_bigint_udivmod:ee\n          { \\fastgraph_bigint_abs:n {#1} }\n          { \\fastgraph_bigint_abs:n {#2} }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_umod:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_umod:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_umod:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-divmod-nnnn-58",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_divmod:nnNN",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_divmod:nnNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_bigint_divmod:nnNN #1#2#3#4\n  {\n    \\tl_set:Ne \\l__fastgraph_krn_tmpa_tl\n      { \\__fastgraph_bigint_udivmod:ee { \\fastgraph_bigint_abs:n {#1} } { \\fastgraph_bigint_abs:n {#2} } }\n    \\tl_set:Ne #3 { \\exp_after:wN \\use_i:nn \\l__fastgraph_krn_tmpa_tl }\n    \\tl_set:Ne #4 { \\exp_after:wN \\use_ii:nn \\l__fastgraph_krn_tmpa_tl }\n    \\int_compare:nNnT\n      { \\int_eval:n { ( \\fastgraph_bigint_sign:n {#1} ) * ( \\fastgraph_bigint_sign:n {#2} ) } } < { 0 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_divmod:nnNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_divmod:nnNN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_divmod:nnNN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-bigint-gcd-nn-59",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_bigint_gcd:nn",
              "title": "Hàm lõi expl3: \\fastgraph_bigint_gcd:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_bigint_gcd:nn #1#2\n  {\n    \\__fastgraph_bigint_gcd_i:ee\n      { \\fastgraph_bigint_abs:n {#1} }\n      { \\fastgraph_bigint_abs:n {#2} }\n  }\n\\cs_new:Npn \\__fastgraph_bigint_gcd_i:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_bigint_gcd:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_bigint_gcd:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_bigint\\_gcd:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-norm-nn-60",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_norm:nn",
              "title": "Hàm lõi expl3: \\fastgraph_rat_norm:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_norm:nn #1#2\n  {\n    \\__fastgraph_rat_norm_i:ee\n      { \\fastgraph_bigint_norm:n {#1} }\n      { \\fastgraph_bigint_norm:n {#2} }\n  }\n\\cs_new:Npn \\__fastgraph_rat_norm_i:nn #1#2\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_norm:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_norm:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_norm:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-if-special-n-61",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_if_special:n",
              "title": "Hàm lõi expl3: \\fastgraph_rat_if_special:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\fastgraph_rat_if_special:n #1 { p, T, F, TF }\n  {\n    \\bool_if:nTF\n      {\n        \\str_if_eq_p:nn {#1} { inf }\n        || \\str_if_eq_p:nn {#1} { -inf }\n        || \\str_if_eq_p:nn {#1} { na }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_if_special:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_if_special:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_if\\_special:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-add-nn-62",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_add:nn",
              "title": "Hàm lõi expl3: \\fastgraph_rat_add:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_add:nn #1#2\n  { \\__fastgraph_rat_add_i:ee {#1} {#2} }\n\\cs_new:Npn \\__fastgraph_rat_add_i:nn #1#2\n  {\n    \\bool_if:nTF { \\str_if_eq_p:nn {#1} { na } || \\str_if_eq_p:nn {#2} { na } }\n      { na }\n      {\n        \\str_if_eq:nnTF {#1} { inf }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_add:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_add:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_add:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-neg-n-63",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_neg:n",
              "title": "Hàm lõi expl3: \\fastgraph_rat_neg:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_neg:n #1\n  { \\__fastgraph_rat_neg_i:e {#1} }\n\\cs_new:Npn \\__fastgraph_rat_neg_i:n #1\n  {\n    \\str_case:nnF {#1}\n      {\n        { na }   { na }\n        { inf }  { -inf }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_neg:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_neg:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_neg:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-sub-nn-64",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_sub:nn",
              "title": "Hàm lõi expl3: \\fastgraph_rat_sub:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_sub:nn #1#2\n  { \\fastgraph_rat_add:ee {#1} { \\fastgraph_rat_neg:n {#2} } }\n\\cs_generate_variant:Nn \\fastgraph_rat_add:nn { ne, ee }\n\\cs_generate_variant:Nn \\fastgraph_rat_sub:nn { ee }\n\\cs_generate_variant:Nn \\fastgraph_rat_mul:nn { ee }\n\\cs_generate_variant:Nn \\fastgraph_rat_div:nn { ee }\n\n% Absolute value of BigRat",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_sub:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_sub:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_sub:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-abs-n-65",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_abs:n",
              "title": "Hàm lõi expl3: \\fastgraph_rat_abs:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_abs:n #1\n  { \\__fastgraph_rat_abs_i:e {#1} }\n\\cs_new:Npn \\__fastgraph_rat_abs_i:n #1\n  {\n    \\str_case:nnF {#1}\n      {\n        { na }   { na }\n        { inf }  { inf }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_abs:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_abs:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_abs:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-mul-nn-66",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_mul:nn",
              "title": "Hàm lõi expl3: \\fastgraph_rat_mul:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_mul:nn #1#2\n  { \\__fastgraph_rat_mul_i:ee {#1} {#2} }\n\\cs_new:Npn \\__fastgraph_rat_mul_i:nn #1#2\n  {\n    \\bool_if:nTF\n      {\n        \\fastgraph_rat_if_special_p:n {#1}\n        || \\fastgraph_rat_if_special_p:n {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_mul:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_mul:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_mul:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-div-nn-67",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_div:nn",
              "title": "Hàm lõi expl3: \\fastgraph_rat_div:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_div:nn #1#2\n  { \\__fastgraph_rat_div_i:ee {#1} {#2} }\n\\cs_new:Npn \\__fastgraph_rat_div_i:nn #1#2\n  {\n    \\bool_if:nTF\n      {\n        \\fastgraph_rat_if_special_p:n {#1}\n        || \\fastgraph_rat_if_special_p:n {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_div:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_div:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_div:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-cmp-nn-68",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_cmp:nn",
              "title": "Hàm lõi expl3: \\fastgraph_rat_cmp:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_cmp:nn #1#2\n  { \\__fastgraph_rat_cmp_i:ee {#1} {#2} }\n\\cs_new:Npn \\__fastgraph_rat_cmp_i:nn #1#2\n  {\n    \\bool_if:nTF { \\str_if_eq_p:nn {#1} { na } || \\str_if_eq_p:nn {#2} { na } }\n      { -2 }\n      {\n        \\str_if_eq:nnTF {#1} {#2}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_cmp:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_cmp:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_cmp:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-to-fp-n-69",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_to_fp:n",
              "title": "Hàm lõi expl3: \\fastgraph_rat_to_fp:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_rat_to_fp:n #1\n  { \\__fastgraph_rat_to_fp_i:e {#1} }\n\\cs_new:Npn \\__fastgraph_rat_to_fp_i:n #1\n  {\n    \\str_case:nnF {#1}\n      {\n        { na }   { nan }\n        { inf }  { inf }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_to_fp:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_to_fp:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_to\\_fp:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rat-parse-nn-70",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_rat_parse:nN",
              "title": "Hàm lõi expl3: \\fastgraph_rat_parse:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_rat_parse:nN #1#2\n  {\n    \\tl_set:Ne \\l__fastgraph_krn_tmpa_tl {#1}\n    \\tl_trim_spaces:N \\l__fastgraph_krn_tmpa_tl\n    \\str_case:VnF \\l__fastgraph_krn_tmpa_tl\n      {\n        { inf }   { \\tl_set:Nn #2 { inf } }\n        { +inf }  { \\tl_set:Nn #2 { inf } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_rat_parse:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_rat_parse:nN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_rat\\_parse:nN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-linalg-det-rat-nn-71",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_linalg_det_rat:nN",
              "title": "Hàm lõi expl3: \\fastgraph_linalg_det_rat:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_linalg_det_rat:nN #1#2\n  {\n    \\prop_clear:N \\l__fastgraph_linalg_mat_prop\n    \\seq_set_split:Nnn \\l__fastgraph_krn_tmpa_seq { } {#1}\n    % Better: use clist of rows\n    \\clist_set:Nn \\l_tmpa_clist {#1}\n    \\int_set:Nn \\l__fastgraph_linalg_n_int { \\clist_count:N \\l_tmpa_clist }\n    \\int_compare:nNnTF { \\l__fastgraph_linalg_n_int } = 0",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_linalg_det_rat:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_linalg_det_rat:nN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_linalg\\_det\\_rat:nN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-cyclotomic-reduce-nnnn-72",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_cyclotomic_reduce:nnNN",
              "title": "Hàm lõi expl3: \\fastgraph_cyclotomic_reduce:nnNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_cyclotomic_reduce:nnNN #1#2#3#4\n  {\n    \\clist_set:Nn \\l_tmpa_clist {#2}\n    \\tl_set:Ne \\l__fastgraph_krn_tmpa_tl { \\clist_item:Nn \\l_tmpa_clist { 1 } }\n    \\bool_set_true:N #4\n    \\seq_clear:N \\l__fastgraph_krn_tmpa_seq\n    \\int_zero:N \\l__fastgraph_krn_tmpa_int\n    \\clist_map_inline:Nn \\l_tmpa_clist",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_cyclotomic_reduce:nnNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_cyclotomic_reduce:nnNN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_cyclotomic\\_reduce:nnNN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-heap-clear-73",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_heap_clear:",
              "title": "Hàm lõi expl3: \\fastgraph_heap_clear:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_heap_clear:\n  {\n    \\int_gzero:N \\g__fastgraph_heap_size_int\n    \\prop_gclear:N \\g__fastgraph_heap_prop\n  }\n\n\\prg_new_conditional:Npnn \\fastgraph_heap_if_empty: { p, T, F, TF }\n  {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_heap_clear:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_heap_clear:",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_heap\\_clear:}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-heap-if-empty-74",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_heap_if_empty:",
              "title": "Hàm lõi expl3: \\fastgraph_heap_if_empty:",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\prg_new_conditional:Npnn \\fastgraph_heap_if_empty: { p, T, F, TF }\n  {\n    \\int_compare:nNnTF { \\g__fastgraph_heap_size_int } = 0\n      { \\prg_return_true: }\n      { \\prg_return_false: }\n  }\n\n% Compare heap nodes at indices #1 and #2: true if node(#1) < node(#2)",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_heap_if_empty:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_heap_if_empty:",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_heap\\_if\\_empty:}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-heap-push-nnn-75",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_heap_push:nnn",
              "title": "Hàm lõi expl3: \\fastgraph_heap_push:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_heap_push:nnn #1#2#3\n  {\n    \\int_gincr:N \\g__fastgraph_heap_size_int\n    \\prop_gput:Nxx \\g__fastgraph_heap_prop\n      { k,\\int_use:N \\g__fastgraph_heap_size_int } { \\fastgraph_rat_norm:nn {#1} { 1 } }\n    % If #1 already contains \"/\" or \"inf\", keep it normalized\n    \\tl_if_in:nnT {#1} { / }\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_heap_push:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_heap_push:nnn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_heap\\_push:nnn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-heap-pop-nnn-76",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_heap_pop:NNN",
              "title": "Hàm lõi expl3: \\fastgraph_heap_pop:NNN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_heap_pop:NNN #1#2#3\n  {\n    \\int_compare:nNnTF { \\g__fastgraph_heap_size_int } = 0\n      {\n        \\tl_set:Nn #1 { na }\n        \\int_zero:N #2\n        \\tl_clear:N #3\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_heap_pop:NNN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_heap_pop:NNN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_heap\\_pop:NNN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-dsu-init-n-77",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_dsu_init:n",
              "title": "Hàm lõi expl3: \\fastgraph_dsu_init:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_dsu_init:n #1\n  {\n    \\int_gset:Nn \\g__fastgraph_dsu_n_int {#1}\n    \\prop_gclear:N \\g__fastgraph_dsu_parent_prop\n    \\prop_gclear:N \\g__fastgraph_dsu_size_prop\n    \\int_step_inline:nn { \\g__fastgraph_dsu_n_int }\n      {\n        \\prop_gput:Nxx \\g__fastgraph_dsu_parent_prop {##1} {##1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_dsu_init:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_dsu_init:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_dsu\\_init:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-dsu-find-nn-78",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_dsu_find:nN",
              "title": "Hàm lõi expl3: \\fastgraph_dsu_find:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_dsu_find:nN #1#2\n  {\n    \\prop_get:NxN \\g__fastgraph_dsu_parent_prop { \\int_eval:n {#1} } \\l__fastgraph_krn_tmpa_tl\n    \\int_compare:nNnTF { \\l__fastgraph_krn_tmpa_tl } = {#1}\n      { \\int_set:Nn #2 {#1} }\n      {\n        \\fastgraph_dsu_find:eN { \\l__fastgraph_krn_tmpa_tl } #2\n        \\prop_gput:Nxx \\g__fastgraph_dsu_parent_prop { \\int_eval:n {#1} } { \\int_use:N #2 }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_dsu_find:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_dsu_find:nN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_dsu\\_find:nN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-dsu-union-nnn-79",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_dsu_union:nnN",
              "title": "Hàm lõi expl3: \\fastgraph_dsu_union:nnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_dsu_union:nnN #1#2#3\n  {\n    \\fastgraph_dsu_find:nN {#1} \\l__fastgraph_dsu_ru_int\n    \\fastgraph_dsu_find:nN {#2} \\l__fastgraph_dsu_rv_int\n    \\int_compare:nNnTF { \\l__fastgraph_dsu_ru_int } = { \\l__fastgraph_dsu_rv_int }\n      { \\bool_set_false:N #3 }\n      {\n        \\bool_set_true:N #3",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_dsu_union:nnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_dsu_union:nnN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_dsu\\_union:nnN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rv-item-nn-80",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_rv_item:Nn",
              "title": "Hàm lõi expl3: \\__fastgraph_rv_item:Nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgraph_rv_item:Nn #1#2\n  { \\int_compare:nNnTF { \\seq_count:N #1 } < {#2} { 0 } { \\seq_item:Nn #1 {#2} } }\n\n\\cs_new:Npn \\__fastgraph_rv_number:N #1\n  {\n    \\int_eval:n\n      {\n        \\__fastgraph_rv_item:Nn #1 { 1 } * 1000000",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_rv_item:Nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_rv_item:Nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_rv\\_item:Nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-rv-number-n-81",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_rv_number:N",
              "title": "Hàm lõi expl3: \\__fastgraph_rv_number:N",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-kernel.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\__fastgraph_rv_number:N #1\n  {\n    \\int_eval:n\n      {\n        \\__fastgraph_rv_item:Nn #1 { 1 } * 1000000\n        + \\__fastgraph_rv_item:Nn #1 { 2 } * 1000\n        + \\__fastgraph_rv_item:Nn #1 { 3 }\n      }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_rv_number:N",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_rv_number:N",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_rv\\_number:N}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-lattice-polygon-run-nn-84",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_lattice_polygon_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_lattice_polygon_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-lattice.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_lattice_polygon_run:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_lp_verts_tl\n    \\bool_set_false:N \\l__fastgraph_lp_has_verts_bool\n    \\bool_set_true:N  \\l__fastgraph_lp_ehrhart_bool\n    \\bool_set_true:N  \\l__fastgraph_lp_list_bool\n    \\bool_set_false:N \\l__fastgraph_lp_mink_bool\n    \\bool_set_true:N  \\l__fastgraph_lp_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_lattice_polygon_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_lattice_polygon_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_lattice\\_polygon\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-lattice.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-lattice-farey-run-nn-86",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_lattice_farey_run:nn",
              "title": "Hàm lõi expl3: \\fastgraph_lattice_farey_run:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-lattice.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_lattice_farey_run:nn #1#2\n  {\n    \\int_zero:N \\l__fastgraph_far_order_int\n    \\int_zero:N \\l__fastgraph_far_depth_int\n    \\tl_clear:N \\l__fastgraph_far_frob_tl\n    \\bool_set_false:N \\l__fastgraph_far_has_ord_bool\n    \\bool_set_false:N \\l__fastgraph_far_has_sb_bool\n    \\bool_set_false:N \\l__fastgraph_far_has_fr_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_lattice_farey_run:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_lattice_farey_run:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_lattice\\_farey\\_run:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-lattice.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-dispatch-target-keys-nnnn-87",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_dispatch_target_keys:nnnN",
              "title": "Hàm lõi expl3: \\fastgraph_dispatch_target_keys:nnnN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-parser.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_dispatch_target_keys:nnnN #1#2#3#4\n  {\n    \\tl_set:Ne \\l__fastgraph_prs_id_tl {#2}\n    \\tl_trim_spaces:N \\l__fastgraph_prs_id_tl\n    \\tl_if_empty:NTF \\l__fastgraph_prs_id_tl\n      {\n        % Check if command allows targetless mode (degree-sequence, score-sequence, value)\n        \\bool_set_false:N \\l__fastgraph_prs_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_dispatch_target_keys:nnnN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_dispatch_target_keys:nnnN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_dispatch\\_target\\_keys:nnnN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-parser.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-store-get-kind-n-88",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_store_get_kind:n",
              "title": "Hàm lõi expl3: \\fastgraph_store_get_kind:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new:Npn \\fastgraph_store_get_kind:n #1\n  { \\prop_item:Ne \\g__fastgraph_registry_prop { \\tl_trim_spaces:e {#1} } }\n\\cs_generate_variant:Nn \\prop_item:Nn { Ne }\n\n% ---------------------------------------------------------------------------\n% 3. Scratch Transaction Lifecycle (Fail-Before-Commit)\n% ---------------------------------------------------------------------------\n% \\fastgraph_store_begin_scratch:nN {<target-id>} \\l_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_store_get_kind:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_store_get_kind:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_store\\_get\\_kind:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-store.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-store-begin-scratch-nn-89",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_store_begin_scratch:nN",
              "title": "Hàm lõi expl3: \\fastgraph_store_begin_scratch:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_store_begin_scratch:nN #1#2\n  {\n    \\prop_clear:N \\l__fastgraph_scratch_prop\n    \\fastgraph_parser_validate_id:nN {#1} \\l__fastgraph_store_ok_bool\n    \\bool_if:NTF \\l__fastgraph_store_ok_bool\n      {\n        \\fastgraph_store_if_exists:nTF {#1}\n          {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_store_begin_scratch:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_store_begin_scratch:nN",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_store\\_begin\\_scratch:nN}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-store.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-store-delete-n-90",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_store_delete:n",
              "title": "Hàm lõi expl3: \\fastgraph_store_delete:n",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-store.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_store_delete:n #1\n  {\n    \\tl_set:Ne \\l__fastgraph_store_tmpa_tl { \\tl_trim_spaces:n {#1} }\n    \\prop_gremove:NV \\g__fastgraph_registry_prop \\l__fastgraph_store_tmpa_tl\n    \\prop_if_exist:cT { g__fastgraph_obj_\\l__fastgraph_store_tmpa_tl _prop }\n      { \\prop_gclear:c { g__fastgraph_obj_\\l__fastgraph_store_tmpa_tl _prop } }\n  }\n\\cs_generate_variant:Nn \\prop_gremove:Nn { NV }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_store_delete:n",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_store_delete:n",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_store\\_delete:n}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-store.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tree-from-prufer-nn-92",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tree_from_prufer:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tree_from_prufer:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong src/fastgraph-tree.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tree_from_prufer:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_tree_code_tl\n    \\tl_set:Nn  \\l__fastgraph_tree_prefix_tl { v }\n    \\tl_clear:N \\l__fastgraph_tree_trace_into_tl\n    \\bool_set_false:N \\l__fastgraph_tree_trace_bool\n    \\bool_set_false:N \\l__fastgraph_tree_has_code_bool\n    \\bool_set_true:N  \\l__fastgraph_tree_ok_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tree_from_prufer:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tree_from_prufer:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tree\\_from\\_prufer:nn}",
              "exampleCaption": "Định nghĩa tại src/fastgraph-tree.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-exam-build-true-false-nn-94",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_exam_build_true_false:nn",
              "title": "Hàm lõi expl3: \\fastgraph_exam_build_true_false:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_exam_build_true_false:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_exam_into_tl\n    \\tl_clear:N \\l__fastgraph_exam_res_tl\n    \\tl_set:Nn  \\l__fastgraph_exam_seed_tl { 0 }\n    \\bool_set_true:N \\l__fastgraph_exam_ok_bool\n    \\tl_set:Ne \\l__fastgraph_exam_gid_tl { \\tl_trim_spaces:n {#1} }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_exam_build_true_false:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_exam_build_true_false:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_exam\\_build\\_true\\_false:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-exam-print-true-false-nn-96",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_exam_print_true_false:nn",
              "title": "Hàm lõi expl3: \\fastgraph_exam_print_true_false:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_exam_print_true_false:nn #1#2\n  {\n    \\tl_set:Nn \\l__fastgraph_exam_mode_tl   { student }\n    \\tl_set:Nn \\l__fastgraph_exam_layout_tl { 1col }\n    \\bool_set_false:N \\l__fastgraph_exam_show_lvl_bool\n    \\bool_set_true:N  \\l__fastgraph_exam_ok_bool\n    \\tl_set:Ne \\l__fastgraph_exam_tmpa_tl { \\tl_trim_spaces:n {#1} }\n",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_exam_print_true_false:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_exam_print_true_false:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_exam\\_print\\_true\\_false:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-exam-format-short-answer-nn-98",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_exam_format_short_answer:nn",
              "title": "Hàm lõi expl3: \\fastgraph_exam_format_short_answer:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-exam.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_exam_format_short_answer:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_exam_val_opt_tl\n    \\tl_clear:N \\l__fastgraph_exam_into_macro_tl\n    \\tl_set:Nn  \\l__fastgraph_exam_dec_tl  { auto }\n    \\tl_set:Nn  \\l__fastgraph_exam_mark_tl { comma }\n    \\bool_set_false:N \\l__fastgraph_exam_has_val_bool\n    \\bool_set_false:N \\l__fastgraph_exam_has_into_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_exam_format_short_answer:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_exam_format_short_answer:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_exam\\_format\\_short\\_answer:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-table-defaults-99",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_table_defaults:",
              "title": "Hàm lõi expl3: \\__fastgraph_table_defaults:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_table_defaults:\n  {\n    \\tl_set:Nn \\l__fastgraph_table_orient_tl { auto }\n    \\tl_set:Nn \\l__fastgraph_table_style_tl  { textbook }\n    \\tl_set:Nn \\l__fastgraph_table_detail_tl { full }\n    \\tl_set:Nn \\l__fastgraph_table_mtype_tl  { adj }\n    \\tl_set:Nn \\l__fastgraph_table_mdelim_tl { paren }\n    \\tl_set:Nn \\l__fastgraph_table_inf_tl    { \\infty }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_table_defaults:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_table_defaults:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_table\\_defaults:}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-table-exists-nn-100",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_table_exists:nn",
              "title": "Hàm lõi expl3: \\__fastgraph_table_exists:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_table_exists:nn #1#2\n  {\n    \\fastgraph_store_if_exists:nF {#1}\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-id } {#1} {#2}\n        \\bool_set_false:N \\l__fastgraph_table_ok_bool\n      }\n  }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_table_exists:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_table_exists:nn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_table\\_exists:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-table-kind-nnn-101",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_table_kind:nnn",
              "title": "Hàm lõi expl3: \\__fastgraph_table_kind:nnn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_table_kind:nnn #1#2#3\n  {\n    \\__fastgraph_table_exists:nn {#1} {#3}\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      {\n        \\str_if_eq:eeF { \\fastgraph_store_get_kind:n {#1} } {#2}\n          {\n            \\msg_error:nnnnn { fastgraph } { wrong-object-kind }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_table_kind:nnn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_table_kind:nnn",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_table\\_kind:nnn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-table-degrees-nn-103",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_table_degrees:nn",
              "title": "Hàm lõi expl3: \\fastgraph_table_degrees:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_table_degrees:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_kind:nnn {#1} { graph } { GraphPrintDegreeTable }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-degrees } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\__fastgraph_table_degrees_run:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_table_degrees:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_table_degrees:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_table\\_degrees:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-table-matrix-nn-105",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_table_matrix:nn",
              "title": "Hàm lõi expl3: \\fastgraph_table_matrix:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_table_matrix:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_exists:nn {#1} { GraphPrintMatrix }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-matrix } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      {",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_table_matrix:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_table_matrix:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_table\\_matrix:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-table-trace-nn-107",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_table_trace:nn",
              "title": "Hàm lõi expl3: \\fastgraph_table_trace:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_table_trace:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_exists:nn {#1} { GraphPrintTraceTable }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-trace } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\__fastgraph_table_trace_run:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_table_trace:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_table_trace:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_table\\_trace:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-explain-euler-nn-109",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_explain_euler:nn",
              "title": "Hàm lõi expl3: \\fastgraph_explain_euler:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_explain_euler:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_kind:nnn {#1} { euler } { GraphExplainEuler }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-euler } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\__fastgraph_table_euler_run:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_explain_euler:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_explain_euler:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_explain\\_euler:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-proof-box-nn-111",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_proof_box:nn",
              "title": "Hàm lõi expl3: \\fastgraph_proof_box:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-table-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_proof_box:nn #1#2\n  {\n    \\__fastgraph_table_defaults:\n    \\__fastgraph_table_exists:nn {#1} { GraphPrintProofBox }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\keys_set:nn { fastgraph / table-proof } {#2} }\n    \\bool_if:NT \\l__fastgraph_table_ok_bool\n      { \\__fastgraph_table_proof_run:n {#1} }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_proof_box:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_proof_box:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_proof\\_box:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-reset-local-theme-112",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_tikz_reset_local_theme:",
              "title": "Hàm lõi expl3: \\__fastgraph_tikz_reset_local_theme:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_tikz_reset_local_theme:\n  {\n    \\tl_clear:N \\l__fastgraph_tikz_loc_theme_tl\n    \\tl_clear:N \\l__fastgraph_tikz_loc_vertex_tl\n    \\tl_clear:N \\l__fastgraph_tikz_loc_edge_tl\n    \\tl_clear:N \\l__fastgraph_tikz_loc_highlight_tl\n    \\tl_clear:N \\l__fastgraph_tikz_loc_weight_tl\n    \\tl_clear:N \\l__fastgraph_tikz_loc_bridge_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_tikz_reset_local_theme:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_tikz_reset_local_theme:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_tikz\\_reset\\_local\\_theme:}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-draw-nn-114",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_draw:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_draw:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_draw:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn  \\l__fastgraph_tikz_context_tl { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_width_tl   { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_scale_tl   { 1 }\n    \\tl_clear:N \\l__fastgraph_tikz_vsize_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_draw:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_draw:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_draw:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-edges-nn-116",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_edges:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_edges:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_edges:nn #1#2\n  {\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn \\l__fastgraph_tikz_scale_tl { 1 }\n    \\tl_clear:N \\l__fastgraph_tikz_vsize_tl\n    \\tl_set:Nn \\l__fastgraph_tikz_bend_tl  { auto }\n    \\tl_set:Nn \\l__fastgraph_tikz_wfmt_tl  { frac }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_edges:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_edges:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_edges:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-highlight-path-nn-118",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_highlight_path:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_highlight_path:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_highlight_path:nn #1#2\n  {\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn  \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_scale_tl { 1 }\n    \\tl_clear:N \\l__fastgraph_tikz_vsize_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_bend_tl  { auto }\n    \\bool_set_false:N \\l__fastgraph_tikz_bend_all_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_highlight_path:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_highlight_path:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_highlight\\_path:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-vertices-nn-120",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_vertices:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_vertices:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_vertices:nn #1#2\n  {\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn \\l__fastgraph_tikz_scale_tl { 1 }\n    \\tl_clear:N \\l__fastgraph_tikz_vsize_tl\n    \\bool_set_false:N \\l__fastgraph_tikz_has_col_bool\n    \\tl_clear:N \\l__fastgraph_tikz_col_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_vertices:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_vertices:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_vertices:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-draw-step-nn-122",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_draw_step:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_draw_step:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_draw_step:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_clear:N \\l__fastgraph_tikz_trace_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_step_tl    { 1 }\n    \\int_set:Nn \\l__fastgraph_tikz_ovfrom_int { 1 }\n    \\bool_set_true:N \\l__fastgraph_tikz_labels_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_draw_step:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_draw_step:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_draw\\_step:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-draw-tree-nn-124",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_draw_tree:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_draw_tree:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_draw_tree:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_clear:N \\l__fastgraph_tikz_root_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_orient_tl  { down }\n    \\tl_set:Nn  \\l__fastgraph_tikz_lsep_tl    { 1.2cm }\n    \\tl_set:Nn  \\l__fastgraph_tikz_ssep_tl    { 1.0cm }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_draw_tree:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_draw_tree:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_draw\\_tree:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-draw-hull-nn-126",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_draw_hull:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_draw_hull:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_draw_hull:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\bool_set_true:N  \\l__fastgraph_tikz_calipers_bool\n    \\bool_set_true:N  \\l__fastgraph_tikz_diam_bool\n    \\bool_set_false:N \\l__fastgraph_tikz_jung_bool\n    \\bool_set_false:N \\l__fastgraph_tikz_lune_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_draw_hull:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_draw_hull:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_draw\\_hull:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-draw-grid-nn-128",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_draw_grid:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_draw_grid:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_draw_grid:nn #1#2\n  {\n    \\bool_set_true:N \\l__fastgraph_tikz_ok_bool\n    \\__fastgraph_tikz_reset_local_theme:\n    \\tl_set:Nn  \\l__fastgraph_tikz_csize_tl       { 7mm }\n    \\tl_set:Nn  \\l__fastgraph_tikz_gcol_tl        { none }\n    \\tl_set:Nn  \\l__fastgraph_tikz_farey_style_tl { ford-circles }\n    \\bool_set_true:N  \\l__fastgraph_tikz_tiling_bool",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_draw_grid:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_draw_grid:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_draw\\_grid:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-export-coords-nn-130",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_export_coords:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_export_coords:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-driver.sty, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_export_coords:nn #1#2\n  {\n    \\tl_clear:N \\l__fastgraph_tikz_prefix_tl\n    \\tl_set:Nn  \\l__fastgraph_tikz_width_tl { auto }\n    \\tl_set:Nn  \\l__fastgraph_tikz_scale_tl { 1 }\n    \\keys_set:nn { fastgraph / tikz-export } {#2}\n\n    \\fastgraph_store_if_exists:nTF {#1}",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_export_coords:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_export_coords:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_export\\_coords:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-norm-theme-nn-131",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_tikz_norm_theme:nN",
              "title": "Hàm lõi expl3: \\__fastgraph_tikz_norm_theme:nN",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_tikz_norm_theme:nN #1#2\n  {\n    \\tl_set:Ne #2 { \\str_lowercase:f { \\tl_trim_spaces:n {#1} } }\n    \\str_set:NV \\l_tmpb_str #2 \\str_replace_all:Nnn \\l_tmpb_str { _ } { - } \\tl_set:Ne #2 { \\str_use:N \\l_tmpb_str }\n    \\str_case:Vn #2\n      {\n        { textbook }          { \\tl_set:Nn #2 { sgk-vietnam } }\n        { default }           { \\tl_set:Nn #2 { sgk-vietnam } }",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_tikz_norm_theme:nN",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_tikz_norm_theme:nN",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_tikz\\_norm\\_theme:nN}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-themes.code.tex"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-resolve-styles-132",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\__fastgraph_tikz_resolve_styles:",
              "title": "Hàm lõi expl3: \\__fastgraph_tikz_resolve_styles:",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\__fastgraph_tikz_resolve_styles:\n  {\n    \\tl_if_empty:NTF \\l__fastgraph_tikz_loc_theme_tl\n      {\n        \\__fastgraph_tikz_load_named:V \\l__fastgraph_tikz_theme_tl\n        \\__fastgraph_tikz_append_style:NN \\l__fastgraph_tikz_res_vertex_tl    \\l__fastgraph_tikz_tii_vertex_tl\n        \\__fastgraph_tikz_append_style:NN \\l__fastgraph_tikz_res_edge_tl      \\l__fastgraph_tikz_tii_edge_tl\n        \\__fastgraph_tikz_append_style:NN \\l__fastgraph_tikz_res_highlight_tl \\l__fastgraph_tikz_tii_highlight_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\__fastgraph_tikz_resolve_styles:",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\__fastgraph_tikz_resolve_styles:",
              "previewLatex": "\\texttt{\\textbackslash \\_\\_fastgraph\\_tikz\\_resolve\\_styles:}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-themes.code.tex"
            },
            {
              "id": "graph-compute-int-fastgraph-tikz-style-define-nn-135",
              "groupId": "graph-compute-internal-expl3",
              "name": "\\fastgraph_tikz_style_define:nn",
              "title": "Hàm lõi expl3: \\fastgraph_tikz_style_define:nn",
              "summary": "Hàm nội bộ/API tầng lập trình trong drivers/fastgraph-tikz-themes.code.tex, phục vụ các lệnh người dùng cuối.",
              "definition": "\\cs_new_protected:Npn \\fastgraph_tikz_style_define:nn #1#2\n  {\n    \\tl_set:Nn  \\l__fastgraph_tikz_set_preset_tl { sgk-vietnam }\n    \\tl_clear:N \\l__fastgraph_tikz_set_vertex_tl\n    \\tl_clear:N \\l__fastgraph_tikz_set_edge_tl\n    \\tl_clear:N \\l__fastgraph_tikz_set_highlight_tl\n    \\tl_clear:N \\l__fastgraph_tikz_set_weight_tl\n    \\tl_clear:N \\l__fastgraph_tikz_set_bridge_tl",
              "packages": [
                {
                  "name": "expl3",
                  "purpose": "Tầng lập trình lõi LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\fastgraph_tikz_style_define:nn",
                "parameters": [
                  {
                    "token": "expl3 args",
                    "required": true,
                    "description": "Tham số chuẩn theo chữ ký N/n/V của expl3."
                  }
                ]
              },
              "exampleCode": "% Goi trong moi truong \\ExplSyntaxOn\n\\fastgraph_tikz_style_define:nn",
              "previewLatex": "\\texttt{\\textbackslash fastgraph\\_tikz\\_style\\_define:nn}",
              "exampleCaption": "Định nghĩa tại drivers/fastgraph-tikz-themes.code.tex"
            }
          ]
        },
        {
          "id": "graph-compute-internal-keys",
          "name": "Không gian khóa l3keys",
          "description": "Các module khóa l3keys điều khiển tham số lệnh trong fastgraph.sty.",
          "commands": [
            {
              "id": "graph-compute-key-fastgraph-print-5",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / print",
              "title": "Không gian khóa l3keys: fastgraph / print",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / print trong src/fastgraph-access.sty.",
              "definition": "\\keys_define:nn { fastgraph / print }\n  {\n    fmt     .tl_set:N = \\l__fastgraph_acc_fmt_tl ,\n    unknown .code:n   =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { print } { \\l_keys_key_str }\n        \\bool_set_false:N \\l__fastgraph_acc_ok_bool\n      }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / print } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / print } { }",
              "previewLatex": "\\texttt{fastgraph / print}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-get-7",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / get",
              "title": "Không gian khóa l3keys: fastgraph / get",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / get trong src/fastgraph-access.sty.",
              "definition": "\\keys_define:nn { fastgraph / get }\n  {\n    into    .tl_set:N = \\l__fastgraph_acc_into_tl ,\n    unknown .code:n   =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { get } { \\l_keys_key_str }\n        \\bool_set_false:N \\l__fastgraph_acc_ok_bool\n      }\n  }\n",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / get } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / get } { }",
              "previewLatex": "\\texttt{fastgraph / get}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-access.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-algebra-9",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / algebra",
              "title": "Không gian khóa l3keys: fastgraph / algebra",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / algebra trong src/fastgraph-algebra.sty.",
              "definition": "\\keys_define:nn { fastgraph / algebra }\n  {\n    power            .int_set:N  = \\l__fastgraph_alg_power_int ,\n    laplacian        .bool_set:N = \\l__fastgraph_alg_laplacian_bool ,\n    laplacian        .default:n  = true ,\n    incidence        .bool_set:N = \\l__fastgraph_alg_incidence_bool ,\n    incidence        .default:n  = true ,\n    count-triangles  .bool_set:N = \\l__fastgraph_alg_triangles_bool ,\n    count-triangles  .default:n  = true ,\n    check-friendship .bool_set:N = \\l__fastgraph_alg_friendship_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / algebra } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / algebra } { }",
              "previewLatex": "\\texttt{fastgraph / algebra}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algebra.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-traverse-11",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / traverse",
              "title": "Không gian khóa l3keys: fastgraph / traverse",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / traverse trong src/fastgraph-algo-basic.sty.",
              "definition": "\\keys_define:nn { fastgraph / traverse }\n  {\n    method  .tl_set:N   = \\l__fastgraph_trv_method_tl ,\n    start   .tl_set:N   = \\l__fastgraph_trv_start_tl ,\n    scope   .tl_set:N   = \\l__fastgraph_trv_scope_tl ,\n    trace   .bool_set:N = \\l__fastgraph_trv_trace_bool ,\n    trace   .default:n  = true ,\n    into    .tl_set:N   = \\l__fastgraph_trv_into_tl ,\n    unknown .code:n     =\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / traverse } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / traverse } { }",
              "previewLatex": "\\texttt{fastgraph / traverse}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-basic.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-coloring-13",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / coloring",
              "title": "Không gian khóa l3keys: fastgraph / coloring",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / coloring trong src/fastgraph-algo-coloring.sty.",
              "definition": "\\keys_define:nn { fastgraph / coloring }\n  {\n    mode          .tl_set:N   = \\l__fastgraph_col_mode_tl ,\n    algorithm     .tl_set:N   = \\l__fastgraph_col_algo_tl ,\n    max-colors    .code:n     =\n      {\n        \\bool_set_true:N \\l__fastgraph_col_has_maxc_bool\n        \\tl_set:Nn  \\l__fastgraph_col_maxc_tl {#1}\n        \\int_set:Nn \\l__fastgraph_col_maxc_int {#1}\n      } ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / coloring } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / coloring } { }",
              "previewLatex": "\\texttt{fastgraph / coloring}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-coloring.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-euler-15",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / euler",
              "title": "Không gian khóa l3keys: fastgraph / euler",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / euler trong src/fastgraph-algo-euler.sty.",
              "definition": "\\keys_define:nn { fastgraph / euler }\n  {\n    start           .tl_set:N   = \\l__fastgraph_eul_start_tl ,\n    algorithm       .tl_set:N   = \\l__fastgraph_eul_algo_tl ,\n    chinese-postman .bool_set:N = \\l__fastgraph_eul_postman_bool ,\n    chinese-postman .default:n  = true ,\n    odd-limit       .int_set:N  = \\l__fastgraph_eul_oddlimit_int ,\n    trace           .bool_set:N = \\l__fastgraph_eul_trace_bool ,\n    trace           .default:n  = true ,\n    into            .tl_set:N   = \\l__fastgraph_eul_into_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / euler } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / euler } { }",
              "previewLatex": "\\texttt{fastgraph / euler}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-euler.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-extremal-17",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / extremal",
              "title": "Không gian khóa l3keys: fastgraph / extremal",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / extremal trong src/fastgraph-algo-extremal.sty.",
              "definition": "\\keys_define:nn { fastgraph / extremal }\n  {\n    forbidden    .tl_set:N   = \\l__fastgraph_ext_forb_tl ,\n    clique       .bool_set:N = \\l__fastgraph_ext_clique_bool ,\n    clique       .default:n  = true ,\n    max-cut      .bool_set:N = \\l__fastgraph_ext_maxcut_bool ,\n    max-cut      .default:n  = true ,\n    search-limit .int_set:N  = \\l__fastgraph_ext_slimit_int ,\n    into         .tl_set:N   = \\l__fastgraph_ext_into_tl ,\n    unknown      .code:n     =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / extremal } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / extremal } { }",
              "previewLatex": "\\texttt{fastgraph / extremal}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-extremal.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-flow-19",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / flow",
              "title": "Không gian khóa l3keys: fastgraph / flow",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / flow trong src/fastgraph-algo-flow.sty.",
              "definition": "\\keys_define:nn { fastgraph / flow }\n  {\n    source  .tl_set:N   = \\l__fastgraph_fl_source_tl ,\n    sink    .tl_set:N   = \\l__fastgraph_fl_sink_tl ,\n    mode    .tl_set:N   = \\l__fastgraph_fl_mode_tl ,\n    trace   .bool_set:N = \\l__fastgraph_fl_trace_bool ,\n    trace   .default:n  = true ,\n    into    .tl_set:N   = \\l__fastgraph_fl_into_tl ,\n    unknown .code:n     =\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / flow } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / flow } { }",
              "previewLatex": "\\texttt{fastgraph / flow}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-flow.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-hamilton-21",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / hamilton",
              "title": "Không gian khóa l3keys: fastgraph / hamilton",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / hamilton trong src/fastgraph-algo-hamilton.sty.",
              "definition": "\\keys_define:nn { fastgraph / hamilton }\n  {\n    type           .tl_set:N   = \\l__fastgraph_ham_type_tl ,\n    start          .tl_set:N   = \\l__fastgraph_ham_start_tl ,\n    optimize       .tl_set:N   = \\l__fastgraph_ham_opt_tl ,\n    check-criteria .bool_set:N = \\l__fastgraph_ham_criteria_bool ,\n    check-criteria .default:n  = true ,\n    vertex-limit   .int_set:N  = \\l__fastgraph_ham_vlimit_int ,\n    search-limit   .int_set:N  = \\l__fastgraph_ham_slimit_int ,\n    trace          .bool_set:N = \\l__fastgraph_ham_trace_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / hamilton } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / hamilton } { }",
              "previewLatex": "\\texttt{fastgraph / hamilton}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-hamilton.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-matching-23",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / matching",
              "title": "Không gian khóa l3keys: fastgraph / matching",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / matching trong src/fastgraph-algo-matching.sty.",
              "definition": "\\keys_define:nn { fastgraph / matching }\n  {\n    left         .tl_set:N   = \\l__fastgraph_mt_left_tl ,\n    right        .tl_set:N   = \\l__fastgraph_mt_right_tl ,\n    verify-hall  .bool_set:N = \\l__fastgraph_mt_hall_bool ,\n    verify-hall  .default:n  = true ,\n    vertex-cover .bool_set:N = \\l__fastgraph_mt_cover_bool ,\n    vertex-cover .default:n  = true ,\n    trace        .bool_set:N = \\l__fastgraph_mt_trace_bool ,\n    trace        .default:n  = true ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / matching } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / matching } { }",
              "previewLatex": "\\texttt{fastgraph / matching}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-matching.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-mst-25",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / mst",
              "title": "Không gian khóa l3keys: fastgraph / mst",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / mst trong src/fastgraph-algo-mst.sty.",
              "definition": "\\keys_define:nn { fastgraph / mst }\n  {\n    algorithm .tl_set:N   = \\l__fastgraph_mst_algo_tl ,\n    start     .tl_set:N   = \\l__fastgraph_mst_start_tl ,\n    forest    .bool_set:N = \\l__fastgraph_mst_forest_bool ,\n    forest    .default:n  = true ,\n    mode      .tl_set:N   = \\l__fastgraph_mst_mode_tl ,\n    trace     .bool_set:N = \\l__fastgraph_mst_trace_bool ,\n    trace     .default:n  = true ,\n    into      .tl_set:N   = \\l__fastgraph_mst_into_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / mst } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / mst } { }",
              "previewLatex": "\\texttt{fastgraph / mst}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-mst.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-dijkstra-27",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / dijkstra",
              "title": "Không gian khóa l3keys: fastgraph / dijkstra",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / dijkstra trong src/fastgraph-algo-path.sty.",
              "definition": "\\keys_define:nn { fastgraph / dijkstra }\n  {\n    start   .tl_set:N   = \\l__fastgraph_dij_start_tl ,\n    end     .tl_set:N   = \\l__fastgraph_dij_end_tl ,\n    trace   .bool_set:N = \\l__fastgraph_dij_trace_bool ,\n    trace   .default:n  = true ,\n    into    .tl_set:N   = \\l__fastgraph_dij_into_tl ,\n    unknown .code:n     =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { dijkstra } { \\l_keys_key_str }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / dijkstra } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / dijkstra } { }",
              "previewLatex": "\\texttt{fastgraph / dijkstra}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-path.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-floydwarshall-29",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / floydwarshall",
              "title": "Không gian khóa l3keys: fastgraph / floydwarshall",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / floydwarshall trong src/fastgraph-algo-path.sty.",
              "definition": "\\keys_define:nn { fastgraph / floydwarshall }\n  {\n    trace   .bool_set:N = \\l__fastgraph_fw_trace_bool ,\n    trace   .default:n  = true ,\n    into    .tl_set:N   = \\l__fastgraph_fw_into_tl ,\n    unknown .code:n     =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { floydwarshall } { \\l_keys_key_str }\n        \\bool_set_false:N \\l__fastgraph_fw_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / floydwarshall } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / floydwarshall } { }",
              "previewLatex": "\\texttt{fastgraph / floydwarshall}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-path.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tournament-31",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tournament",
              "title": "Không gian khóa l3keys: fastgraph / tournament",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tournament trong src/fastgraph-algo-tournament.sty.",
              "definition": "\\keys_define:nn { fastgraph / tournament }\n  {\n    score-sequence .code:n     =\n      {\n        \\bool_set_true:N \\l__fastgraph_trn_has_scores_bool\n        \\tl_set:Nn \\l__fastgraph_trn_scores_in_tl {#1}\n      } ,\n    find-kings     .bool_set:N = \\l__fastgraph_trn_kings_bool ,\n    find-kings     .default:n  = true ,\n    redei-path     .bool_set:N = \\l__fastgraph_trn_redei_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tournament } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tournament } { }",
              "previewLatex": "\\texttt{fastgraph / tournament}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-algo-tournament.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-analyze-33",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / analyze",
              "title": "Không gian khóa l3keys: fastgraph / analyze",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / analyze trong src/fastgraph-analyze.sty.",
              "definition": "\\keys_define:nn { fastgraph / analyze }\n  {\n    fields          .tl_set:N = \\l__fastgraph_anl_fields_tl ,\n    degree-sequence .code:n   =\n      {\n        \\bool_set_true:N \\l__fastgraph_anl_has_degseq_bool\n        \\tl_set:Nn \\l__fastgraph_anl_degseq_tl {#1}\n      } ,\n    into            .tl_set:N = \\l__fastgraph_anl_into_tl ,\n    unknown         .code:n   =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / analyze } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / analyze } { }",
              "previewLatex": "\\texttt{fastgraph / analyze}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-analyze.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-new-36",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / new",
              "title": "Không gian khóa l3keys: fastgraph / new",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / new trong src/fastgraph-core.sty.",
              "definition": "\\keys_define:nn { fastgraph / new }\n  {\n    vertices      .code:n =\n      {\n        \\bool_set_true:N \\l__fastgraph_core_has_v_bool\n        \\tl_set:Nn \\l__fastgraph_core_vertices_tl {#1}\n      } ,\n    edges         .code:n =\n      {\n        \\bool_set_true:N \\l__fastgraph_core_has_e_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / new } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / new } { }",
              "previewLatex": "\\texttt{fastgraph / new}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-core.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-transform-39",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / transform",
              "title": "Không gian khóa l3keys: fastgraph / transform",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / transform trong src/fastgraph-core.sty.",
              "definition": "\\keys_define:nn { fastgraph / transform }\n  {\n    op       .tl_set:N = \\l__fastgraph_trf_op_tl ,\n    into     .tl_set:N = \\l__fastgraph_trf_into_tl ,\n    vertices .tl_set:N = \\l__fastgraph_trf_v_tl ,\n    edges    .tl_set:N = \\l__fastgraph_trf_e_tl ,\n    unknown  .code:n   =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { transform } { \\l_keys_key_str }\n        \\bool_set_false:N \\l__fastgraph_trf_ok_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / transform } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / transform } { }",
              "previewLatex": "\\texttt{fastgraph / transform}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-core.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-from-points-41",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / from-points",
              "title": "Không gian khóa l3keys: fastgraph / from-points",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / from-points trong src/fastgraph-geo.sty.",
              "definition": "\\keys_define:nn { fastgraph / from-points }\n  {\n    points    .code:n     =\n      {\n        \\bool_set_true:N \\l__fastgraph_fp_has_pts_bool\n        \\tl_set:Nn \\l__fastgraph_fp_points_tl {#1}\n      } ,\n    mode      .tl_set:N   = \\l__fastgraph_fp_mode_tl ,\n    threshold .tl_set:N   = \\l__fastgraph_fp_thresh_tl ,\n    tol       .tl_set:N   = \\l__fastgraph_fp_tol_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / from-points } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / from-points } { }",
              "previewLatex": "\\texttt{fastgraph / from-points}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-geo.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-convex-hull-43",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / convex-hull",
              "title": "Không gian khóa l3keys: fastgraph / convex-hull",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / convex-hull trong src/fastgraph-geo.sty.",
              "definition": "\\keys_define:nn { fastgraph / convex-hull }\n  {\n    points    .code:n     =\n      {\n        \\bool_set_true:N \\l__fastgraph_ch_has_pts_bool\n        \\tl_set:Nn \\l__fastgraph_ch_points_tl {#1}\n      } ,\n    algorithm .tl_set:N   = \\l__fastgraph_ch_algo_tl ,\n    calipers  .bool_set:N = \\l__fastgraph_ch_calip_bool ,\n    calipers  .default:n  = true ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / convex-hull } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / convex-hull } { }",
              "previewLatex": "\\texttt{fastgraph / convex-hull}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-geo.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-grid-tile-45",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / grid-tile",
              "title": "Không gian khóa l3keys: fastgraph / grid-tile",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / grid-tile trong src/fastgraph-grid.sty.",
              "definition": "\\keys_define:nn { fastgraph / grid-tile }\n  {\n    rows      .code:n       =\n      {\n        \\bool_set_true:N \\l__fastgraph_grid_has_rows_bool\n        \\tl_set:Nn \\l__fastgraph_grid_rows_tl {#1}\n      } ,\n    cols      .code:n       =\n      {\n        \\bool_set_true:N \\l__fastgraph_grid_has_cols_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / grid-tile } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / grid-tile } { }",
              "previewLatex": "\\texttt{fastgraph / grid-tile}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-grid.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-setup-82",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / setup",
              "title": "Không gian khóa l3keys: fastgraph / setup",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / setup trong src/fastgraph-kernel.sty.",
              "definition": "\\keys_define:nn { fastgraph / setup }\n  {\n    on-error .choices:nn = { error, warning, silent }\n      { \\tl_gset:Ne \\g__fastgraph_on_error_tl { \\l_keys_choice_tl } },\n    locale .choices:nn = { vi, en }\n      { \\tl_gset:Ne \\g__fastgraph_locale_tl { \\l_keys_choice_tl } },\n    strict .bool_gset:N = \\g__fastgraph_strict_bool,\n    strict .default:n = true,\n    seed .code:n = { \\fastgraph_prng_seed:n {#1} },\n    unknown .code:n =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / setup } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / setup } { }",
              "previewLatex": "\\texttt{fastgraph / setup}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-kernel.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-lattice-polygon-83",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / lattice-polygon",
              "title": "Không gian khóa l3keys: fastgraph / lattice-polygon",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / lattice-polygon trong src/fastgraph-lattice.sty.",
              "definition": "\\keys_define:nn { fastgraph / lattice-polygon }\n  {\n    vertices        .code:n     =\n      {\n        \\bool_set_true:N \\l__fastgraph_lp_has_verts_bool\n        \\tl_set:Nn \\l__fastgraph_lp_verts_tl {#1}\n      } ,\n    ehrhart         .bool_set:N = \\l__fastgraph_lp_ehrhart_bool ,\n    ehrhart         .default:n  = true ,\n    list-points     .bool_set:N = \\l__fastgraph_lp_list_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / lattice-polygon } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / lattice-polygon } { }",
              "previewLatex": "\\texttt{fastgraph / lattice-polygon}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-lattice.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-farey-85",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / farey",
              "title": "Không gian khóa l3keys: fastgraph / farey",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / farey trong src/fastgraph-lattice.sty.",
              "definition": "\\keys_define:nn { fastgraph / farey }\n  {\n    order              .code:n =\n      {\n        \\bool_set_true:N \\l__fastgraph_far_has_ord_bool\n        \\int_set:Nn \\l__fastgraph_far_order_int {#1}\n      } ,\n    stern-brocot-depth .code:n =\n      {\n        \\bool_set_true:N \\l__fastgraph_far_has_sb_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / farey } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / farey } { }",
              "previewLatex": "\\texttt{fastgraph / farey}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-lattice.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-prufer-91",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / prufer",
              "title": "Không gian khóa l3keys: fastgraph / prufer",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / prufer trong src/fastgraph-tree.sty.",
              "definition": "\\keys_define:nn { fastgraph / prufer }\n  {\n    code         .code:n =\n      {\n        \\bool_set_true:N \\l__fastgraph_tree_has_code_bool\n        \\tl_set:Nn \\l__fastgraph_tree_code_tl {#1}\n      } ,\n    label-prefix .tl_set:N   = \\l__fastgraph_tree_prefix_tl ,\n    trace        .bool_set:N = \\l__fastgraph_tree_trace_bool ,\n    trace        .default:n  = true ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / prufer } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / prufer } { }",
              "previewLatex": "\\texttt{fastgraph / prufer}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong src/fastgraph-tree.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-true-false-93",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / true-false",
              "title": "Không gian khóa l3keys: fastgraph / true-false",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / true-false trong drivers/fastgraph-exam.sty.",
              "definition": "\\keys_define:nn { fastgraph / true-false }\n  {\n    into    .tl_set:N = \\l__fastgraph_exam_into_tl ,\n    result  .tl_set:N = \\l__fastgraph_exam_res_tl ,\n    seed    .tl_set:N = \\l__fastgraph_exam_seed_tl ,\n    unknown .code:n   =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { true-false } { \\l_keys_key_str }\n        \\bool_set_false:N \\l__fastgraph_exam_ok_bool\n      }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / true-false } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / true-false } { }",
              "previewLatex": "\\texttt{fastgraph / true-false}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-print-true-false-95",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / print-true-false",
              "title": "Không gian khóa l3keys: fastgraph / print-true-false",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / print-true-false trong drivers/fastgraph-exam.sty.",
              "definition": "\\keys_define:nn { fastgraph / print-true-false }\n  {\n    mode        .tl_set:N   = \\l__fastgraph_exam_mode_tl ,\n    layout      .tl_set:N   = \\l__fastgraph_exam_layout_tl ,\n    show-levels .bool_set:N = \\l__fastgraph_exam_show_lvl_bool ,\n    show-levels .default:n  = true ,\n    unknown     .code:n     =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { print-true-false } { \\l_keys_key_str }\n        \\bool_set_false:N \\l__fastgraph_exam_ok_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / print-true-false } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / print-true-false } { }",
              "previewLatex": "\\texttt{fastgraph / print-true-false}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-short-answer-97",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / short-answer",
              "title": "Không gian khóa l3keys: fastgraph / short-answer",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / short-answer trong drivers/fastgraph-exam.sty.",
              "definition": "\\keys_define:nn { fastgraph / short-answer }\n  {\n    value        .code:n     =\n      {\n        \\tl_set:Nn \\l__fastgraph_exam_val_opt_tl {#1}\n        \\bool_set_true:N \\l__fastgraph_exam_has_val_bool\n      } ,\n    decimals     .tl_set:N   = \\l__fastgraph_exam_dec_tl ,\n    decimal-mark .tl_set:N   = \\l__fastgraph_exam_mark_tl ,\n    into         .code:n     =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / short-answer } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / short-answer } { }",
              "previewLatex": "\\texttt{fastgraph / short-answer}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-exam.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-table-degrees-102",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / table-degrees",
              "title": "Không gian khóa l3keys: fastgraph / table-degrees",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / table-degrees trong drivers/fastgraph-table-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / table-degrees }\n  {\n    orientation   .choices:nn = { auto , rows , columns }\n      { \\tl_set:Ne \\l__fastgraph_table_orient_tl { \\l_keys_choice_tl } } ,\n    handshake     .bool_set:N = \\l__fastgraph_table_hs_bool ,\n    handshake     .default:n  = true ,\n    highlight-odd .bool_set:N = \\l__fastgraph_table_hodd_bool ,\n    highlight-odd .default:n  = true ,\n    style         .choices:nn = { textbook , compact }\n      { \\tl_set:Ne \\l__fastgraph_table_style_tl { \\l_keys_choice_tl } } ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / table-degrees } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / table-degrees } { }",
              "previewLatex": "\\texttt{fastgraph / table-degrees}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-table-matrix-104",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / table-matrix",
              "title": "Không gian khóa l3keys: fastgraph / table-matrix",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / table-matrix trong drivers/fastgraph-table-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / table-matrix }\n  {\n    type       .choices:nn = { adj , weight , inc , laplacian , dist , power }\n      { \\tl_set:Ne \\l__fastgraph_table_mtype_tl { \\l_keys_choice_tl } } ,\n    delimiters .choices:nn = { paren , bracket , table }\n      { \\tl_set:Ne \\l__fastgraph_table_mdelim_tl { \\l_keys_choice_tl } } ,\n    labels     .bool_set:N = \\l__fastgraph_table_lab_bool ,\n    labels     .default:n  = true ,\n    inf-symbol .tl_set:N   = \\l__fastgraph_table_inf_tl ,\n    unknown    .code:n     =",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / table-matrix } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / table-matrix } { }",
              "previewLatex": "\\texttt{fastgraph / table-matrix}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-table-trace-106",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / table-trace",
              "title": "Không gian khóa l3keys: fastgraph / table-trace",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / table-trace trong drivers/fastgraph-table-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / table-trace }\n  {\n    from            .int_set:N  = \\l__fastgraph_table_from_int ,\n    to              .int_set:N  = \\l__fastgraph_table_to_int ,\n    detail          .choices:nn = { full , compact }\n      { \\tl_set:Ne \\l__fastgraph_table_detail_tl { \\l_keys_choice_tl } } ,\n    style           .choices:nn = { textbook , compact }\n      { \\tl_set:Ne \\l__fastgraph_table_style_tl { \\l_keys_choice_tl } } ,\n    highlight-fixed .bool_set:N = \\l__fastgraph_table_hl_bool ,\n    highlight-fixed .default:n  = true ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / table-trace } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / table-trace } { }",
              "previewLatex": "\\texttt{fastgraph / table-trace}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-table-euler-108",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / table-euler",
              "title": "Không gian khóa l3keys: fastgraph / table-euler",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / table-euler trong drivers/fastgraph-table-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / table-euler }\n  {\n    show-walk    .bool_set:N = \\l__fastgraph_table_walk_bool ,\n    show-walk    .default:n  = true ,\n    show-postman .choices:nn = { auto , true , false }\n      { \\tl_set:Ne \\l__fastgraph_table_postman_tl { \\l_keys_choice_tl } } ,\n    unknown      .code:n     =\n      {\n        \\msg_error:nnnn { fastgraph } { unknown-key } { table-euler } { \\l_keys_key_str }\n        \\bool_set_false:N \\l__fastgraph_table_ok_bool",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / table-euler } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / table-euler } { }",
              "previewLatex": "\\texttt{fastgraph / table-euler}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-table-proof-110",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / table-proof",
              "title": "Không gian khóa l3keys: fastgraph / table-proof",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / table-proof trong drivers/fastgraph-table-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / table-proof }\n  {\n    style        .choices:nn = { textbook , olympiad }\n      { \\tl_set:Ne \\l__fastgraph_table_style_tl { \\l_keys_choice_tl } } ,\n    show-formula .bool_set:N = \\l__fastgraph_table_formula_bool ,\n    show-formula .default:n  = true ,\n    lang         .choices:nn = { vi , en }\n      { \\tl_set:Ne \\l__fastgraph_table_plang_tl { \\l_keys_choice_tl } } ,\n    unknown      .code:n     =\n      {",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / table-proof } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / table-proof } { }",
              "previewLatex": "\\texttt{fastgraph / table-proof}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-table-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-draw-113",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-draw",
              "title": "Không gian khóa l3keys: fastgraph / tikz-draw",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-draw trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-draw }\n  {\n    theme             .tl_set:N   = \\l__fastgraph_tikz_loc_theme_tl ,\n    context           .tl_set:N   = \\l__fastgraph_tikz_context_tl ,\n    width             .tl_set:N   = \\l__fastgraph_tikz_width_tl ,\n    scale             .tl_set:N   = \\l__fastgraph_tikz_scale_tl ,\n    vertex-size       .tl_set:N   = \\l__fastgraph_tikz_vsize_tl ,\n    edge-bend         .tl_set:N   = \\l__fastgraph_tikz_bend_tl ,\n    bend-all          .bool_set:N = \\l__fastgraph_tikz_bend_all_bool ,\n    bend-all          .default:n  = true ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-draw } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-draw } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-draw}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-edges-115",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-edges",
              "title": "Không gian khóa l3keys: fastgraph / tikz-edges",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-edges trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-edges }\n  {\n    theme        .tl_set:N   = \\l__fastgraph_tikz_loc_theme_tl ,\n    width        .tl_set:N   = \\l__fastgraph_tikz_width_tl ,\n    scale        .tl_set:N   = \\l__fastgraph_tikz_scale_tl ,\n    vertex-size  .tl_set:N   = \\l__fastgraph_tikz_vsize_tl ,\n    edge-bend    .tl_set:N   = \\l__fastgraph_tikz_bend_tl ,\n    bend-all     .bool_set:N = \\l__fastgraph_tikz_bend_all_bool ,\n    bend-all     .default:n  = true ,\n    show-weights .bool_set:N = \\l__fastgraph_tikz_weights_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-edges } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-edges } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-edges}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-highlight-117",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-highlight",
              "title": "Không gian khóa l3keys: fastgraph / tikz-highlight",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-highlight trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-highlight }\n  {\n    theme              .tl_set:N   = \\l__fastgraph_tikz_loc_theme_tl ,\n    width              .tl_set:N   = \\l__fastgraph_tikz_width_tl ,\n    scale              .tl_set:N   = \\l__fastgraph_tikz_scale_tl ,\n    vertex-size        .tl_set:N   = \\l__fastgraph_tikz_vsize_tl ,\n    edge-bend          .tl_set:N   = \\l__fastgraph_tikz_bend_tl ,\n    bend-all           .bool_set:N = \\l__fastgraph_tikz_bend_all_bool ,\n    bend-all           .default:n  = true ,\n    redraw-weights     .bool_set:N = \\l__fastgraph_tikz_redraw_weights_bool ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-highlight } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-highlight } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-highlight}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-vertices-119",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-vertices",
              "title": "Không gian khóa l3keys: fastgraph / tikz-vertices",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-vertices trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-vertices }\n  {\n    theme        .tl_set:N   = \\l__fastgraph_tikz_loc_theme_tl ,\n    width        .tl_set:N   = \\l__fastgraph_tikz_width_tl ,\n    scale        .tl_set:N   = \\l__fastgraph_tikz_scale_tl ,\n    vertex-size  .tl_set:N   = \\l__fastgraph_tikz_vsize_tl ,\n    coloring     .code:n     = { \\bool_set_true:N \\l__fastgraph_tikz_has_col_bool \\tl_set:Nn \\l__fastgraph_tikz_col_tl {#1} } ,\n    show-degrees .bool_set:N = \\l__fastgraph_tikz_degrees_bool ,\n    show-degrees .default:n  = true ,\n    vertex-style .tl_set:N   = \\l__fastgraph_tikz_loc_vertex_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-vertices } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-vertices } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-vertices}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-step-121",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-step",
              "title": "Không gian khóa l3keys: fastgraph / tikz-step",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-step trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-step }\n  {\n    trace           .tl_set:N   = \\l__fastgraph_tikz_trace_tl ,\n    step            .tl_set:N   = \\l__fastgraph_tikz_step_tl ,\n    overlay-from    .int_set:N  = \\l__fastgraph_tikz_ovfrom_int ,\n    show-labels     .bool_set:N = \\l__fastgraph_tikz_labels_bool ,\n    show-labels     .default:n  = true ,\n    theme           .tl_set:N   = \\l__fastgraph_tikz_loc_theme_tl ,\n    context         .tl_set:N   = \\l__fastgraph_tikz_context_tl ,\n    width           .tl_set:N   = \\l__fastgraph_tikz_width_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-step } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-step } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-step}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-tree-123",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-tree",
              "title": "Không gian khóa l3keys: fastgraph / tikz-tree",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-tree trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-tree }\n  {\n    root         .tl_set:N = \\l__fastgraph_tikz_root_tl ,\n    orientation  .tl_set:N = \\l__fastgraph_tikz_orient_tl ,\n    level-sep    .tl_set:N = \\l__fastgraph_tikz_lsep_tl ,\n    sibling-sep  .tl_set:N = \\l__fastgraph_tikz_ssep_tl ,\n    theme        .tl_set:N = \\l__fastgraph_tikz_loc_theme_tl ,\n    context      .tl_set:N = \\l__fastgraph_tikz_context_tl ,\n    vertex-size  .tl_set:N = \\l__fastgraph_tikz_vsize_tl ,\n    vertex-style .tl_set:N = \\l__fastgraph_tikz_loc_vertex_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-tree } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-tree } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-tree}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-hull-125",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-hull",
              "title": "Không gian khóa l3keys: fastgraph / tikz-hull",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-hull trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-hull }\n  {\n    show-calipers   .bool_set:N = \\l__fastgraph_tikz_calipers_bool ,\n    show-calipers   .default:n  = true ,\n    show-diameter   .bool_set:N = \\l__fastgraph_tikz_diam_bool ,\n    show-diameter   .default:n  = true ,\n    show-jung       .bool_set:N = \\l__fastgraph_tikz_jung_bool ,\n    show-jung       .default:n  = true ,\n    show-lune       .bool_set:N = \\l__fastgraph_tikz_lune_bool ,\n    show-lune       .default:n  = true ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-hull } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-hull } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-hull}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-grid-127",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-grid",
              "title": "Không gian khóa l3keys: fastgraph / tikz-grid",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-grid trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-grid }\n  {\n    cell-size        .tl_set:N   = \\l__fastgraph_tikz_csize_tl ,\n    coloring         .tl_set:N   = \\l__fastgraph_tikz_gcol_tl ,\n    show-tiling      .bool_set:N = \\l__fastgraph_tikz_tiling_bool ,\n    show-tiling      .default:n  = true ,\n    show-pick-points .bool_set:N = \\l__fastgraph_tikz_pick_bool ,\n    show-pick-points .default:n  = true ,\n    show-axes        .bool_set:N = \\l__fastgraph_tikz_axes_bool ,\n    show-axes        .default:n  = true ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-grid } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-grid } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-grid}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-export-129",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-export",
              "title": "Không gian khóa l3keys: fastgraph / tikz-export",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-export trong drivers/fastgraph-tikz-driver.sty.",
              "definition": "\\keys_define:nn { fastgraph / tikz-export }\n  {\n    prefix  .tl_set:N = \\l__fastgraph_tikz_prefix_tl ,\n    width   .tl_set:N = \\l__fastgraph_tikz_width_tl ,\n    scale   .tl_set:N = \\l__fastgraph_tikz_scale_tl ,\n    unknown .code:n   = { \\msg_error:nnnn { fastgraph } { unknown-key } { tikz-export } { \\l_keys_key_str } }\n  }\n\n\\NewDocumentCommand \\GraphExportCoords { m O{} }\n  { \\fastgraph_tikz_export_coords:nn {#1} {#2} }",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-export } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-export } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-export}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-driver.sty"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-set-133",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-set",
              "title": "Không gian khóa l3keys: fastgraph / tikz-set",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-set trong drivers/fastgraph-tikz-themes.code.tex.",
              "definition": "\\keys_define:nn { fastgraph / tikz-set }\n  {\n    theme           .code:n =\n      {\n        \\bool_set_true:N \\l__fastgraph_tikz_has_theme_bool\n        \\__fastgraph_tikz_norm_theme:nN {#1} \\l__fastgraph_tikz_set_theme_tl\n      } ,\n    vertex-style    .tl_set:N = \\l__fastgraph_tikz_set_vertex_tl ,\n    edge-style      .tl_set:N = \\l__fastgraph_tikz_set_edge_tl ,\n    highlight-style .tl_set:N = \\l__fastgraph_tikz_set_highlight_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-set } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-set } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-set}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-themes.code.tex"
            },
            {
              "id": "graph-compute-key-fastgraph-tikz-define-style-134",
              "groupId": "graph-compute-internal-keys",
              "name": "fastgraph / tikz-define-style",
              "title": "Không gian khóa l3keys: fastgraph / tikz-define-style",
              "summary": "Định nghĩa các khóa tùy chọn thuộc module fastgraph / tikz-define-style trong drivers/fastgraph-tikz-themes.code.tex.",
              "definition": "\\keys_define:nn { fastgraph / tikz-define-style }\n  {\n    preset          .tl_set:N = \\l__fastgraph_tikz_set_preset_tl ,\n    vertex-style    .tl_set:N = \\l__fastgraph_tikz_set_vertex_tl ,\n    edge-style      .tl_set:N = \\l__fastgraph_tikz_set_edge_tl ,\n    highlight-style .tl_set:N = \\l__fastgraph_tikz_set_highlight_tl ,\n    weight-style    .tl_set:N = \\l__fastgraph_tikz_set_weight_tl ,\n    bridge-style    .tl_set:N = \\l__fastgraph_tikz_set_bridge_tl ,\n    canvas-style    .tl_set:N = \\l__fastgraph_tikz_set_canvas_tl ,\n    bg              .tl_set:N = \\l__fastgraph_tikz_set_bg_tl ,",
              "packages": [
                {
                  "name": "l3keys / expl3",
                  "purpose": "Hệ thống phân tích khóa chuẩn LaTeX3."
                }
              ],
              "dependentCommands": [],
              "syntax": {
                "signature": "\\keys_set:nn { fastgraph / tikz-define-style } { <keys> }",
                "parameters": [
                  {
                    "token": "<keys>",
                    "required": true,
                    "description": "Danh sách cặp khóa=giá trị kebab-case."
                  }
                ]
              },
              "exampleCode": "\\keys_set:nn { fastgraph / tikz-define-style } { }",
              "previewLatex": "\\texttt{fastgraph / tikz-define-style}",
              "exampleCaption": "Module khóa l3keys định nghĩa trong drivers/fastgraph-tikz-themes.code.tex"
            }
          ]
        }
      ]
    }
  ]
};
