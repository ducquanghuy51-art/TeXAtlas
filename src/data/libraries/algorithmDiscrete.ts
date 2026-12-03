import type { LatexLibrary } from '../../types/latex';

export const algorithmDiscreteLibrary: LatexLibrary = {
  id: 'algo-discrete',
  name: 'Thuật toán & Toán rời rạc',
  packageTag: 'algo-discrete.sty',
  description:
    'Bộ macro phục vụ phân tích độ phức tạp tiệm cận, ánh xạ hàm số, số học đồng dư và tổ hợp rời rạc.',
  macros: {
    '\\BigO': '\\mathcal{O}\\left(#1\\right)',
    '\\ThetaBound': '\\Theta\\left(#1\\right)',
    '\\OmegaBound': '\\Omega\\left(#1\\right)',
    '\\poly': '\\operatorname{poly}\\left(#1\\right)',
    '\\maps': '#1 \\colon #2 \\to #3',
    '\\restrict': '\\left.#1\\right|_{#2}',
    '\\idmap': '\\operatorname{id}_{#1}',
    '\\stirling': '\\left\\{\\begin{matrix}#1 \\\\ #2\\end{matrix}\\right\\}',
    '\\modcong': '#1 \\equiv #2 \\pmod{#3}',
    '\\floorfrac': '\\left\\lfloor\\dfrac{#1}{#2}\\right\\rfloor',
    '\\algoWrap': '#1\\left(#2\\right)',
    '\\N': '\\mathbb{N}',
    '\\Z': '\\mathbb{Z}',
  },
  majorGroups: [
    {
      id: 'user-commands',
      scope: 'public',
      name: 'Lệnh để người dùng cuối sử dụng',
      description:
        'Các lệnh tiệm cận, ánh xạ và tổ hợp dùng trực tiếp trong bài báo khoa học máy tính.',
      groups: [
        {
          id: 'asymptotic',
          name: 'Độ phức tạp tiệm cận',
          description: 'Ký hiệu Big-O, Theta, Omega và lớp đa thức trong phân tích thuật toán.',
          commands: [
            {
              id: 'algo-bigo',
              groupId: 'asymptotic',
              name: '\\BigO',
              title: 'Chặn trên tiệm cận (Big-O)',
              summary: 'Định dạng chữ O hoa nghệ thuật (\\mathcal{O}) kèm ngoặc tự động giãn cho độ phức tạp thời gian/không gian.',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\BigO}[1]{\\algoWrap{\\mathcal{O}}{#1}}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ căn chỉnh ngoặc tự động.' }],
              dependentCommands: [
                { name: '\\algoWrap', targetId: 'algo-internal-wrap', note: 'Macro ngầm ghép ký hiệu hàm với ngoặc co giãn.' },
                { name: '\\ThetaBound', targetId: 'algo-theta', note: 'Chặn chặt hai phía tương ứng.' },
                { name: '\\poly', targetId: 'algo-poly', note: 'Biểu diễn độ phức tạp đa thức.' },
              ],
              syntax: {
                signature: '\\BigO{<biểu_thức_tăng_trưởng>}',
                parameters: [
                  { token: '<biểu_thức_tăng_trưởng>', required: true, description: 'Hàm biểu thị tốc độ tăng (ví dụ: n \\log n, V + E).' },
                ],
              },
              exampleCode: `% Độ phức tạp thuật toán sắp xếp trộn và tìm đường ngắn nhất Dijkstra
T_{\\text{sort}}(n) = \\BigO{n \\log n}, \\qquad T_{\\text{Dijkstra}}(V, E) = \\BigO{(V + E)\\log V}`,
              exampleCaption: 'Ký hiệu Big-O sắc nét cho hai thuật toán kinh điển.',
            },
            {
              id: 'algo-theta',
              groupId: 'asymptotic',
              name: '\\ThetaBound / \\OmegaBound',
              title: 'Chặn chặt (Theta) & Chặn dưới (Omega)',
              summary: 'Biểu diễn chặn trên-dưới đồng thời và chặn dưới tiệm cận trong định lý Master.',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\ThetaBound}[1]{\\algoWrap{\\Theta}{#1}}
\\newcommand{\\OmegaBound}[1]{\\algoWrap{\\Omega}{#1}}`,
              packages: [{ name: 'amsmath', purpose: 'Đảm bảo ngoặc ôm gọn các biểu thức lũy thừa hoặc logarit.' }],
              dependentCommands: [
                { name: '\\algoWrap', targetId: 'algo-internal-wrap', note: 'Macro ngầm ghép ký hiệu tiệm cận với ngoặc.' },
                { name: '\\BigO', targetId: 'algo-bigo', note: 'Chặn trên tiệm cận tương ứng.' },
              ],
              syntax: {
                signature: '\\ThetaBound{<hàm>}  |  \\OmegaBound{<hàm>}',
                parameters: [{ token: '<hàm>', required: true, description: 'Hàm tiệm cận chuẩn.' }],
              },
              exampleCode: `% Hệ thức truy hồi chia để trị theo định lý Master
T(n) = 2T\\left(\\frac{n}{2}\\right) + \\ThetaBound{n} \\implies T(n) = \\ThetaBound{n \\log n}`,
              exampleCaption: 'Phân tích nghiệm chính xác của hệ thức truy hồi bằng \\ThetaBound.',
            },
            {
              id: 'algo-poly',
              groupId: 'asymptotic',
              name: '\\poly',
              title: 'Hàm tăng trưởng đa thức',
              summary: 'Toán tử đứng poly(...) dùng trong lý thuyết độ phức tạp tính toán (lớp P, NP).',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\poly}[1]{\\algoWrap{\\operatorname{poly}}{#1}}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\operatorname để tách chữ đứng khỏi biến.' }],
              dependentCommands: [
                { name: '\\algoWrap', targetId: 'algo-internal-wrap', note: 'Macro ngầm bọc ngoặc cho toán tử poly.' },
                { name: '\\BigO', targetId: 'algo-bigo', note: 'Thường đặt bên trong đánh giá thời gian chạy.' },
              ],
              syntax: {
                signature: '\\poly{<kích_thước_đầu_vào>}',
                parameters: [{ token: '<kích_thước_đầu_vào>', required: true, description: 'Tham số độ dài đầu vào n hoặc log n.' }],
              },
              exampleCode: `% Thời gian chạy đa thức theo độ dài dữ liệu đầu vào
\\operatorname{TIME}\\left(\\poly{n}\\right) \\subseteq \\operatorname{SPACE}\\left(\\poly{n}\\right)`,
              exampleCaption: 'Quan hệ bao hàm giữa lớp thời gian và không gian đa thức.',
            },
          ],
        },
        {
          id: 'mappings',
          name: 'Hàm & Ánh xạ',
          description: 'Khai báo miền xác định/giá trị ánh xạ, phép thu hẹp và ánh xạ đồng nhất.',
          commands: [
            {
              id: 'algo-maps',
              groupId: 'mappings',
              name: '\\maps',
              title: 'Khai báo chữ ký ánh xạ',
              summary: 'Dùng \\colon thay vì dấu hai chấm thường để khoảng cách giữa tên hàm và miền nguồn cân đối.',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\maps}[3]{#1 \\colon #2 \\to #3}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp dấu \\colon chuẩn khoảng cách cho ký hiệu hàm.' }],
              dependentCommands: [
                { name: '\\colon', targetId: 'algo-internal-colon', note: 'Lệnh ngầm khắc phục lỗi khoảng trống quá rộng của dấu : mặc định.' },
                { name: '\\idmap', targetId: 'algo-restrict', note: 'Ánh xạ đồng nhất trên một tập hợp.' },
              ],
              syntax: {
                signature: '\\maps{<tên_hàm>}{<miền_nguồn>}{<miền_đích>}',
                parameters: [
                  { token: '<tên_hàm>', required: true, description: 'Tên ánh xạ (ví dụ: f, \\phi).' },
                  { token: '<miền_nguồn>', required: true, description: 'Tập xác định.' },
                  { token: '<miền_đích>', required: true, description: 'Tập đích.' },
                ],
              },
              exampleCode: `% Khai báo hàm băm ánh xạ chuỗi bit về tập chỉ số hữu hạn
\\maps{h}{\\{0, 1\\}^*}{\\{0, 1, \\dots, m - 1\\}}`,
              exampleCaption: 'Khoảng trắng hai bên dấu hai chấm gọn gàng theo chuẩn toán học.',
            },
            {
              id: 'algo-restrict',
              groupId: 'mappings',
              name: '\\restrict / \\idmap',
              title: 'Thu hẹp ánh xạ & Ánh xạ đồng nhất',
              summary: 'Biểu diễn phép thu hẹp hàm f|_S trên tập con S và ánh xạ đồng nhất id_X.',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\restrict}[2]{\\left.#1\\right|_{#2}}
\\newcommand{\\idmap}[1]{\\operatorname{id}_{#1}}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ cặp vạch ẩn \\left. và \\right|.' }],
              dependentCommands: [{ name: '\\maps', targetId: 'algo-maps', note: 'Khai báo ánh xạ gốc trước khi thu hẹp.' }],
              syntax: {
                signature: '\\restrict{<hàm>}{<tập_con>}  |  \\idmap{<tập>}',
                parameters: [
                  { token: '<hàm>', required: true, description: 'Ánh xạ ban đầu.' },
                  { token: '<tập_con>', required: true, description: 'Miền con bị giới hạn.' },
                ],
              },
              exampleCode: `% Hợp thành hai ánh xạ nghịch đảo trên tập con S
\\restrict{(g \\circ f)}{S} = \\idmap{S}`,
              exampleCaption: 'Thu hẹp ánh xạ hợp thành bằng ánh xạ đồng nhất trên miền S.',
            },
          ],
        },
        {
          id: 'discrete-math',
          name: 'Số học & Tổ hợp rời rạc',
          description: 'Số Stirling loại hai, quan hệ đồng dư modulo và phép chia lấy phần nguyên.',
          commands: [
            {
              id: 'algo-stirling',
              groupId: 'discrete-math',
              name: '\\stirling',
              title: 'Số Stirling loại hai',
              summary: 'Đếm số cách phân hoạch một tập hợp n phần tử thành k tập con khác rỗng.',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\stirling}[2]{\\left\\{\\begin{matrix}#1 \\\\ #2\\end{matrix}\\right\\}}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp môi trường matrix không ngoặc bên trong dấu ngoặc nhọn.' }],
              dependentCommands: [{ name: '\\floorfrac', targetId: 'algo-floorfrac', note: 'Các lệnh viết gọn cho tổ hợp và số học.' }],
              syntax: {
                signature: '\\stirling{<n>}{<k>}',
                parameters: [
                  { token: '<n>', required: true, description: 'Số lượng phần tử ban đầu.' },
                  { token: '<k>', required: true, description: 'Số lượng nhóm phân hoạch.' },
                ],
              },
              exampleCode: `% Hệ thức truy hồi của số Stirling loại hai
\\stirling{n}{k} = k \\stirling{n-1}{k} + \\stirling{n-1}{k-1}`,
              exampleCaption: 'Ký hiệu ngoặc nhọn Karamata cho số phân hoạch tập hợp.',
            },
            {
              id: 'algo-modcong',
              groupId: 'discrete-math',
              name: '\\modcong',
              title: 'Quan hệ đồng dư modulo',
              summary: 'Viết nhanh biểu thức đồng dư a ≡ b (mod m) với khoảng trắng chuẩn hóa.',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\modcong}[3]{#1 \\equiv #2 \\pmod{#3}}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\pmod tự thêm ngoặc tròn và đệm trước mod.' }],
              dependentCommands: [
                { name: '\\pmod', targetId: 'algo-internal-pmod', note: 'Lệnh ngầm định dạng (mod m) trong chế độ toán học.' },
              ],
              syntax: {
                signature: '\\modcong{<a>}{<b>}{<m>}',
                parameters: [
                  { token: '<a>', required: true, description: 'Số bị chia.' },
                  { token: '<b>', required: true, description: 'Số dư đồng dư.' },
                  { token: '<m>', required: true, description: 'Mô-đun chia.' },
                ],
              },
              exampleCode: `% Định lý nhỏ Fermat trong số học mô-đun
\\modcong{a^{p-1}}{1}{p} \\quad (p \\text{ nguyên tố},\\; p \\nmid a)`,
              exampleCaption: 'Định lý Fermat nhỏ viết súc tích bằng \\modcong.',
            },
            {
              id: 'algo-floorfrac',
              groupId: 'discrete-math',
              name: '\\floorfrac',
              title: 'Phân số chia nguyên dưới',
              summary: 'Kết hợp ngoặc sàn và phân số kích thước lớn \\dfrac để viết công thức chia cây nhị phân.',
              definition: `% Định nghĩa trong algo-discrete.sty
\\newcommand{\\floorfrac}[2]{\\left\\lfloor\\dfrac{#1}{#2}\\right\\rfloor}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\dfrac và ngoặc tự giãn.' }],
              dependentCommands: [{ name: '\\dfrac', note: 'Giữ nguyên cỡ chữ lớn bên trong dấu sàn.' }],
              syntax: {
                signature: '\\floorfrac{<tử>}{<mẫu>}',
                parameters: [
                  { token: '<tử>', required: true, description: 'Số bị chia.' },
                  { token: '<mẫu>', required: true, description: 'Số chia.' },
                ],
              },
              exampleCode: `% Chỉ số nút cha trong cấu trúc đống nhị phân và công thức Legendre
\\operatorname{parent}(i) = \\floorfrac{i}{2}, \\qquad v_p(n!) = \\sum_{k \\ge 1} \\floorfrac{n}{p^k}`,
              exampleCaption: 'Ứng dụng trong cấu trúc Heap nhị phân và công thức Legendre.',
            },
          ],
        },
      ],
    },
    {
      id: 'internal-commands',
      scope: 'internal',
      name: 'Lệnh ngầm, được định nghĩa trong gói',
      description: 'Các macro nền tảng định dạng ngoặc tiệm cận, dấu hai chấm ánh xạ và modulo.',
      groups: [
        {
          id: 'algo-internal-core',
          name: 'Lõi ký hiệu tiệm cận & số học',
          description: 'Các lệnh ngầm đứng sau \\BigO, \\ThetaBound, \\maps và \\modcong.',
          commands: [
            {
              id: 'algo-internal-wrap',
              groupId: 'algo-internal-core',
              name: '\\algoWrap',
              title: 'Macro nội bộ bọc ký hiệu tiệm cận',
              summary:
                'Lệnh phụ trợ dùng chung để ghép ký hiệu lớp tăng trưởng với cặp ngoặc tròn co giãn đồng nhất.',
              definition: `% Định nghĩa nội bộ trong algo-discrete.sty
\\newcommand{\\algoWrap}[2]{#1\\left(#2\\right)}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ cặp ngoặc tròn tự giãn.' }],
              dependentCommands: [
                { name: '\\BigO', targetId: 'algo-bigo', note: 'Truyền \\mathcal{O} vào \\algoWrap.' },
                { name: '\\ThetaBound / \\OmegaBound', targetId: 'algo-theta', note: 'Truyền \\Theta và \\Omega vào \\algoWrap.' },
                { name: '\\poly', targetId: 'algo-poly', note: 'Truyền \\operatorname{poly} vào \\algoWrap.' },
              ],
              syntax: {
                signature: '\\algoWrap{<tiền_tố>}{<biểu_thức>}',
                parameters: [
                  { token: '<tiền_tố>', required: true, description: 'Ký hiệu lớp hàm hoặc toán tử phía trước ngoặc.' },
                  { token: '<biểu_thức>', required: true, description: 'Biểu thức tăng trưởng bên trong ngoặc.' },
                ],
              },
              exampleCode: `% Dùng trực tiếp macro nội bộ cho các lớp tiệm cận ít gặp
\\algoWrap{\\tilde{\\mathcal{O}}}{n \\log^2 n}, \\qquad \\algoWrap{\\operatorname{quasipoly}}{n}`,
              exampleCaption: 'Mở rộng dễ dàng sang các ký hiệu soft-O hay quasipoly.',
            },
            {
              id: 'algo-internal-colon',
              groupId: 'algo-internal-core',
              name: '\\colon',
              title: 'Dấu hai chấm ký hiệu ánh xạ',
              summary:
                'Lệnh ngầm thay thế dấu : mặc định (vốn là toán tử quan hệ) thành dấu chấm câu có khoảng trắng hẹp phía trái.',
              definition: `% Định nghĩa nội bộ trong amsmath.sty
\\renewcommand{\\colon}{\\nobreak\\mskip2mu\\mathpunct{}\\nonscript
  \\mkern-\\thinmuskip{:}\\mskip6muplus1fil\\relax}`,
              packages: [{ name: 'amsmath', purpose: 'Tinh chỉnh khoảng cách trái/phải chuẩn cho chữ ký hàm.' }],
              dependentCommands: [
                { name: '\\maps', targetId: 'algo-maps', note: 'Lệnh người dùng cuối gọi \\colon tự động.' },
              ],
              syntax: {
                signature: '<tên_hàm> \\colon <miền_nguồn> \\to <miền_đích>',
                parameters: [
                  { token: '<tên_hàm>', required: true, description: 'Ký hiệu ánh xạ đứng trước \\colon.' },
                ],
              },
              exampleCode: `% So sánh trực tiếp khoảng trắng của \\colon trong định nghĩa hàm
f \\colon \\Z \\to \\N`,
              exampleCaption: 'Dấu hai chấm đứng sát chữ f hơn và cách tập \\Z một khoảng thoáng vừa đủ.',
            },
            {
              id: 'algo-internal-pmod',
              groupId: 'algo-internal-core',
              name: '\\pmod',
              title: 'Lệnh định dạng modulo có ngoặc',
              summary:
                'Lệnh nội bộ của amsmath tạo khoảng đệm 18mu (display) hoặc 8mu (inline) trước cụm (mod m).',
              definition: `% Định nghĩa nội bộ trong amsmath.sty
\\renewcommand{\\pmod}[1]{\\allowbreak
  \\if@display\\mkern18mu\\else\\mkern8mu\\fi({\\operator@font mod}\\mkern6mu#1)}`,
              packages: [{ name: 'amsmath', purpose: 'Điều chỉnh khoảng cách mod theo display/inline mode.' }],
              dependentCommands: [
                { name: '\\modcong', targetId: 'algo-modcong', note: 'Lệnh người dùng cuối đóng gói \\equiv và \\pmod.' },
              ],
              syntax: {
                signature: '<biểu_thức> \\pmod{<mô_đun>}',
                parameters: [
                  { token: '<mô_đun>', required: true, description: 'Số hoặc biểu thức làm mô-đun.' },
                ],
              },
              exampleCode: `% Biểu diễn trực tiếp bằng \\pmod trong hệ thặng dư Trung Hoa
x \\equiv a_1 \\pmod{m_1}, \\qquad x \\equiv a_2 \\pmod{m_2}`,
              exampleCaption: 'Khoảng đệm rộng rãi giúp tách cụm (mod m) khỏi vế đẳng thức.',
            },
          ],
        },
      ],
    },
  ],
};
