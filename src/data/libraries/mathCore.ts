import type { LatexLibrary } from '../../types/latex';

export const mathCoreLibrary: LatexLibrary = {
  id: 'math-core',
  name: 'Toán học tổng quát',
  packageTag: 'math-core.sty',
  description:
    'Bộ macro chuẩn hóa cho đại số, giải tích, đại số tuyến tính, tập hợp, xác suất và các môi trường căn chỉnh phương trình.',
  macros: {
    '\\abs': '\\left|#1\\right|',
    '\\norm': '\\left\\|#1\\right\\|',
    '\\ceil': '\\left\\lceil#1\\right\\rceil',
    '\\floor': '\\left\\lfloor#1\\right\\rfloor',
    '\\dd': '\\,\\mathrm{d}#1',
    '\\dv': '\\frac{\\mathrm{d}#1}{\\mathrm{d}#2}',
    '\\dvn': '\\frac{\\mathrm{d}^{#1}#2}{\\mathrm{d}#3^{#1}}',
    '\\pdv': '\\frac{\\partial #1}{\\partial #2}',
    '\\pdvn': '\\frac{\\partial^{#1}#2}{\\partial #3^{#1}}',
    '\\eval': '\\left.#1\\right|_{#2}^{#3}',
    '\\Res': '\\operatorname{Res}',
    '\\vect': '\\boldsymbol{#1}',
    '\\mat': '\\begin{pmatrix}#1\\end{pmatrix}',
    '\\bmat': '\\begin{bmatrix}#1\\end{bmatrix}',
    '\\tr': '\\operatorname{tr}',
    '\\rank': '\\operatorname{rank}',
    '\\inner': '\\left\\langle #1, #2 \\right\\rangle',
    '\\tensor': '{#1}^{#2}_{#3}',
    '\\R': '\\mathbb{R}',
    '\\N': '\\mathbb{N}',
    '\\Z': '\\mathbb{Z}',
    '\\C': '\\mathbb{C}',
    '\\Q': '\\mathbb{Q}',
    '\\set': '\\left\\{ #1 \\,\\middle|\\, #2 \\right\\}',
    '\\card': '\\operatorname{card}',
    '\\Prob': '\\mathbb{P}\\left(#1\\right)',
    '\\E': '\\mathbb{E}\\left[#1\\right]',
    '\\Var': '\\operatorname{Var}\\left(#1\\right)',
    '\\Cov': '\\operatorname{Cov}\\left(#1, #2\\right)',
    '\\indep': '\\perp\\!\\!\\!\\perp',
  },
  majorGroups: [
    {
      id: 'user-commands',
      scope: 'public',
      name: 'Lệnh để người dùng cuối sử dụng',
      description:
        'Các lệnh và môi trường trực tiếp dùng khi soạn thảo tài liệu toán học.',
      groups: [
        {
          id: 'algebra',
          name: 'Đại số & Biểu thức',
          description:
            'Phân số, tổ hợp và các cặp dấu ngoặc tự động co giãn theo chiều cao biểu thức.',
          commands: [
            {
              id: 'cmd-dfrac',
              groupId: 'algebra',
              name: '\\dfrac',
              title: 'Phân số kiểu hiển thị (Display Fraction)',
              summary:
                'Ép phân số luôn hiển thị kích thước đầy đủ (display style), kể cả khi đặt trong dòng văn bản hoặc bên trong phân số khác.',
              definition: `% Định nghĩa nội bộ trong gói amsmath.sty
\\newcommand{\\dfrac}[2]{\\genfrac{}{}{}{0}{#1}{#2}}`,
              packages: [
                {
                  name: 'amsmath',
                  purpose: 'Cung cấp lệnh tổng quát \\genfrac và các biến thể phân số.',
                },
              ],
              dependentCommands: [
                {
                  name: '\\genfrac',
                  targetId: 'internal-genfrac',
                  note: 'Lệnh ngầm gốc tạo phân số với tham số kiểu chữ (0 = display style).',
                },
                {
                  name: '\\tfrac',
                  note: 'Lệnh tương ứng để ép phân số kích thước nhỏ (text style).',
                },
              ],
              syntax: {
                signature: '\\dfrac{<tử_số>}{<mẫu_số>}',
                parameters: [
                  {
                    token: '<tử_số>',
                    required: true,
                    description: 'Biểu thức đặt ở phần tử số phía trên thanh gạch ngang.',
                  },
                  {
                    token: '<mẫu_số>',
                    required: true,
                    description: 'Biểu thức đặt ở phần mẫu số phía dưới thanh gạch ngang.',
                  },
                ],
              },
              exampleCode: `% Liên phân số sử dụng \\dfrac giữ nguyên kích thước chữ rõ ràng
x = a_0 + \\dfrac{1}{a_1 + \\dfrac{1}{a_2 + \\dfrac{1}{a_3}}}`,
              exampleCaption:
                'Liên phân số 3 tầng không bị thu nhỏ kích thước chữ ở các tầng sâu.',
            },
            {
              id: 'cmd-binom',
              groupId: 'algebra',
              name: '\\binom',
              title: 'Hệ số nhị thức (Binomial Coefficient)',
              summary: 'Hiển thị tổ hợp chập k của n theo chuẩn ký hiệu toán học hiện đại.',
              definition: `% Định nghĩa nội bộ trong gói amsmath.sty
\\newcommand{\\binom}[2]{\\genfrac{(}{)}{0pt}{}{#1}{#2}}`,
              packages: [
                {
                  name: 'amsmath',
                  purpose: 'Cung cấp lệnh \\genfrac với độ dày gạch phân số bằng 0pt.',
                },
              ],
              dependentCommands: [
                {
                  name: '\\genfrac',
                  targetId: 'internal-genfrac',
                  note: 'Lệnh ngầm dùng cặp ngoặc tròn () và độ dày nét 0pt.',
                },
                {
                  name: '\\dfrac',
                  targetId: 'cmd-dfrac',
                  note: 'Thường kết hợp trong các khai triển xác suất hoặc chuỗi.',
                },
              ],
              syntax: {
                signature: '\\binom{<n>}{<k>}',
                parameters: [
                  { token: '<n>', required: true, description: 'Số phần tử của tập hợp (hàng trên).' },
                  { token: '<k>', required: true, description: 'Số phần tử được chọn (hàng dưới).' },
                ],
              },
              exampleCode: `% Khai triển nhị thức Newton
(x + y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^k`,
              exampleCaption: 'Công thức khai triển nhị thức Newton với ký hiệu tổ hợp chuẩn.',
            },
            {
              id: 'cmd-abs',
              groupId: 'algebra',
              name: '\\abs',
              title: 'Giá trị tuyệt đối co giãn',
              summary: 'Bao bọc biểu thức bằng cặp vạch đứng |...| tự động giãn theo chiều cao nội dung.',
              definition: `% Định nghĩa trong thư viện macro toán học
\\RequirePackage{mathtools}
\\DeclarePairedDelimiter{\\abs}{\\lvert}{\\rvert}
% Hoặc định nghĩa tương thích trực tiếp:
\\newcommand{\\abs}[1]{\\left|#1\\right|}`,
              packages: [
                { name: 'mathtools', purpose: 'Cung cấp \\DeclarePairedDelimiter giúp kiểm soát khoảng cách ngoặc chuẩn.' },
                { name: 'amsmath', purpose: 'Cung cấp ký hiệu \\lvert và \\rvert phân biệt rạch ròi mở/đóng.' },
              ],
              dependentCommands: [
                { name: '\\left| ... \\right|', note: 'Tự động tính chiều cao cặp dấu vạch đứng theo biểu thức bên trong.' },
                { name: '\\norm', targetId: 'cmd-norm', note: 'Lệnh anh em dùng vạch đôi cho chuẩn vector.' },
              ],
              syntax: {
                signature: '\\abs{<biểu_thức>}',
                parameters: [
                  { token: '<biểu_thức>', required: true, description: 'Số thực, số phức hoặc biểu thức cần lấy giá trị tuyệt đối / mô-đun.' },
                ],
              },
              exampleCode: `% Bất đẳng thức chứa phân thức bên trong dấu trị tuyệt đối
\\abs{\\dfrac{z_1 + z_2}{z_1 - z_2}} \\le \\abs{z_1} + \\abs{z_2}`,
              exampleCaption: 'Dấu trị tuyệt đối tự động kéo dài bao trọn phân số hai tầng.',
            },
            {
              id: 'cmd-norm',
              groupId: 'algebra',
              name: '\\norm',
              title: 'Chuẩn không gian (Norm)',
              summary: 'Tạo cặp vạch đứng đôi co giãn dùng cho chuẩn vector, ma trận hoặc hàm số.',
              definition: `% Định nghĩa trong thư viện macro toán học
\\RequirePackage{mathtools}
\\DeclarePairedDelimiter{\\norm}{\\lVert}{\\rVert}
% Định nghĩa thay thế không cần mathtools:
\\newcommand{\\norm}[1]{\\left\\|#1\\right\\|}`,
              packages: [
                { name: 'mathtools', purpose: 'Tối ưu khoảng trắng xung quanh cặp dấu chuẩn.' },
                { name: 'amsmath', purpose: 'Cung cấp \\lVert và \\rVert.' },
              ],
              dependentCommands: [
                { name: '\\abs', targetId: 'cmd-abs', note: 'Cấu trúc tương đồng nhưng dùng vạch đơn.' },
                { name: '\\inner', targetId: 'cmd-inner', note: 'Liên hệ chuẩn cảm sinh từ tích vô hướng: ||u|| = sqrt(<u, u>).' },
              ],
              syntax: {
                signature: '\\norm{<biểu_thức>}',
                parameters: [
                  { token: '<biểu_thức>', required: true, description: 'Vector, ma trận hoặc phần tử trong không gian định chuẩn.' },
                ],
              },
              exampleCode: `% Bất đẳng thức Cauchy-Schwarz dạng chuẩn và tích vô hướng
\\abs{\\inner{\\vect{u}}{\\vect{v}}} \\le \\norm{\\vect{u}}_2 \\norm{\\vect{v}}_2`,
              exampleCaption: 'Kết hợp \\abs, \\inner, \\vect và \\norm trong bất đẳng thức Cauchy-Schwarz.',
            },
            {
              id: 'cmd-floor-ceil',
              groupId: 'algebra',
              name: '\\floor / \\ceil',
              title: 'Hàm phần nguyên dưới & trên',
              summary: 'Hiển thị ngoặc sàn (floor) và ngoặc trần (ceiling) tự động co giãn.',
              definition: `% Định nghĩa cặp hàm làm tròn nguyên
\\newcommand{\\floor}[1]{\\left\\lfloor #1 \\right\\rfloor}
\\newcommand{\\ceil}[1]{\\left\\lceil #1 \\right\\rceil}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ sắp chữ toán học chuẩn.' }],
              dependentCommands: [
                { name: '\\lfloor / \\rfloor', note: 'Ký hiệu ngoặc sàn nguyên thủy.' },
                { name: '\\lceil / \\rceil', note: 'Ký hiệu ngoặc trần nguyên thủy.' },
              ],
              syntax: {
                signature: '\\floor{<x>}  |  \\ceil{<x>}',
                parameters: [
                  { token: '<x>', required: true, description: 'Biểu thức số thực cần lấy phần nguyên dưới hoặc phần nguyên trên.' },
                ],
              },
              exampleCode: `% Liên hệ chia hết và số chữ số trong hệ cơ số b
\\floor{\\dfrac{n}{k}} + \\ceil{\\dfrac{m}{2}} = \\floor{\\log_{10} N} + 1`,
              exampleCaption: 'Ngoặc sàn và ngoặc trần ôm trọn phân số và hàm logarit.',
            },
          ],
        },
        {
          id: 'calculus',
          name: 'Giải tích & Vi tích phân',
          description: 'Macro vi phân đứng chuẩn ISO, đạo hàm thường, đạo hàm riêng và ký hiệu cận.',
          commands: [
            {
              id: 'cmd-dd',
              groupId: 'calculus',
              name: '\\dd',
              title: 'Ký hiệu vi phân đứng (Differential)',
              summary: 'Hiển thị chữ d đứng (roman) kèm khoảng trắng nhỏ phía trước theo quy chuẩn xuất bản toán - lý.',
              definition: `% Định nghĩa vi phân chuẩn ISO 80000-2
\\newcommand{\\dd}[1]{\\,\\mathrm{d}#1}`,
              packages: [{ name: 'physics', purpose: 'Gói tiêu chuẩn có sẵn lệnh \\dd, hoặc dùng macro tự định nghĩa ở trên.' }],
              dependentCommands: [
                { name: '\\mathrm', note: 'Ép chữ cái d ở kiểu đứng thay vì nghiêng như biến số.' },
                { name: '\\dv', targetId: 'cmd-dv', note: 'Sử dụng quy ước chữ d đứng cho đạo hàm thường.' },
              ],
              syntax: {
                signature: '\\dd{<biến>}',
                parameters: [{ token: '<biến>', required: true, description: 'Tên biến lấy vi phân (ví dụ: x, t, \\theta).' }],
              },
              exampleCode: `% Tích phân Gauss trên toàn trục thực
\\int_{-\\infty}^{+\\infty} e^{-x^2} \\dd{x} = \\sqrt{\\pi}`,
              exampleCaption: 'Chữ d đứng tách biệt rõ ràng với biến x và hàm dưới dấu tích phân.',
            },
            {
              id: 'cmd-dv',
              groupId: 'calculus',
              name: '\\dv / \\dvn',
              title: 'Đạo hàm thường (Ordinary Derivative)',
              summary: 'Viết nhanh đạo hàm cấp 1 và đạo hàm cấp cao theo dạng phân số Leibniz.',
              definition: `% Macro đạo hàm cấp 1 và cấp n
\\newcommand{\\dv}[2]{\\frac{\\mathrm{d}#1}{\\mathrm{d}#2}}
\\newcommand{\\dvn}[3]{\\frac{\\mathrm{d}^{#1}#2}{\\mathrm{d}#3^{#1}}}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ phân số và căn chỉnh công thức phương trình vi phân.' }],
              dependentCommands: [
                { name: '\\dd', targetId: 'cmd-dd', note: 'Tuân thủ cùng quy ước chữ d đứng.' },
                { name: '\\pdv', targetId: 'cmd-pdv', note: 'Phiên bản tương ứng cho đạo hàm riêng.' },
              ],
              syntax: {
                signature: '\\dv{<hàm>}{<biến>}  |  \\dvn{<bậc>}{<hàm>}{<biến>}',
                parameters: [
                  { token: '<bậc>', required: false, description: 'Bậc đạo hàm (dùng với \\dvn, ví dụ: 2, n).' },
                  { token: '<hàm>', required: true, description: 'Hàm số cần lấy đạo hàm.' },
                  { token: '<biến>', required: true, description: 'Biến số độc lập.' },
                ],
              },
              exampleCode: `% Phương trình dao động điều hòa tắt dần
m \\dvn{2}{x}{t} + c \\dv{x}{t} + k x = 0`,
              exampleCaption: 'Phương trình vi phân cấp hai viết gọn bằng \\dvn và \\dv.',
            },
            {
              id: 'cmd-pdv',
              groupId: 'calculus',
              name: '\\pdv / \\pdvn',
              title: 'Đạo hàm riêng (Partial Derivative)',
              summary: 'Biểu diễn nhanh đạo hàm riêng cấp 1 và cấp cao đối với hàm nhiều biến.',
              definition: `% Macro đạo hàm riêng cấp 1 và cấp n
\\newcommand{\\pdv}[2]{\\frac{\\partial #1}{\\partial #2}}
\\newcommand{\\pdvn}[3]{\\frac{\\partial^{#1}#2}{\\partial #3^{#1}}}`,
              packages: [{ name: 'amsmath', purpose: 'Đảm bảo hiển thị phân số cân đối trong phương trình.' }],
              dependentCommands: [
                { name: '\\partial', note: 'Ký hiệu đạo hàm riêng nguyên thủy của TeX.' },
                { name: '\\dv', targetId: 'cmd-dv', note: 'Dạng đạo hàm toàn phần tương ứng.' },
              ],
              syntax: {
                signature: '\\pdv{<hàm>}{<biến>}  |  \\pdvn{<bậc>}{<hàm>}{<biến>}',
                parameters: [
                  { token: '<bậc>', required: false, description: 'Bậc đạo hàm riêng (dùng cho \\pdvn).' },
                  { token: '<hàm>', required: true, description: 'Hàm nhiều biến.' },
                  { token: '<biến>', required: true, description: 'Biến số lấy đạo hàm riêng.' },
                ],
              },
              exampleCode: `% Phương trình truyền nhiệt một chiều
\\pdv{u}{t} = \\alpha \\pdvn{2}{u}{x}`,
              exampleCaption: 'Phương trình đạo hàm riêng truyền nhiệt với cú pháp cực kỳ súc tích.',
            },
            {
              id: 'cmd-eval',
              groupId: 'calculus',
              name: '\\eval',
              title: 'Ký hiệu thay cận tích phân (Evaluation Bar)',
              summary: 'Tạo vạch đứng bên phải biểu thức nguyên hàm kèm cận dưới và cận trên.',
              definition: `% Macro thay cận biểu thức từ a đến b
\\newcommand{\\eval}[3]{\\left.#1\\right|_{#2}^{#3}}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ cặp dấu \\left. (vô hình) và \\right|.' }],
              dependentCommands: [
                { name: '\\left. ... \\right|', note: 'Ngoặc trái ẩn giúp vạch phải co giãn đúng chiều cao nguyên hàm.' },
                { name: '\\dd', targetId: 'cmd-dd', note: 'Thường đi cùng vế tích phân bên trái.' },
              ],
              syntax: {
                signature: '\\eval{<nguyên_hàm>}{<cận_dưới>}{<cận_trên>}',
                parameters: [
                  { token: '<nguyên_hàm>', required: true, description: 'Biểu thức nguyên hàm trước khi thế cận.' },
                  { token: '<cận_dưới>', required: true, description: 'Giá trị cận dưới.' },
                  { token: '<cận_trên>', required: true, description: 'Giá trị cận trên.' },
                ],
              },
              exampleCode: `% Công thức Newton-Leibniz cho tích phân xác định
\\int_{a}^{b} \\dfrac{1}{x} \\dd{x} = \\eval{\\ln\\abs{x}}{a}{b} = \\ln\\abs{b} - \\ln\\abs{a}`,
              exampleCaption: 'Vạch thế cận tự động khớp chiều cao với biểu thức \\ln|x|.',
            },
            {
              id: 'cmd-res',
              groupId: 'calculus',
              name: '\\Res',
              title: 'Toán tử Thặng dư (Residue)',
              summary: 'Ký hiệu toán tử thặng dư hàm biến phức theo kiểu chữ đứng chuẩn toán tử.',
              definition: `% Khai báo toán tử thặng dư dùng amsmath
\\DeclareMathOperator{\\Res}{Res}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\DeclareMathOperator để tự căn chỉnh khoảng cách hai bên.' }],
              dependentCommands: [
                {
                  name: '\\operatorname',
                  targetId: 'internal-operatorname',
                  note: 'Lệnh ngầm định nghĩa tên hàm toán học dạng Roman.',
                },
              ],
              syntax: {
                signature: '\\Res_{<điểm_cực>} <hàm_f>',
                parameters: [
                  { token: '<điểm_cực>', required: false, description: 'Chỉ số dưới ghi vị trí cực z = z_0.' },
                  { token: '<hàm_f>', required: true, description: 'Hàm giải tích cần tính thặng dư.' },
                ],
              },
              exampleCode: `% Định lý thặng dư Cauchy trong giải tích phức
\\oint_{\\gamma} f(z) \\dd{z} = 2\\pi i \\sum_{k=1}^{m} \\Res_{z = a_k} f(z)`,
              exampleCaption: 'Định lý thặng dư Cauchy kết hợp \\dd và \\Res.',
            },
          ],
        },
        {
          id: 'linear-algebra',
          name: 'Đại số tuyến tính & Ma trận',
          description: 'Biểu diễn vector, ma trận nhanh, tích vô hướng, vết, hạng và tenxơ.',
          commands: [
            {
              id: 'cmd-vect',
              groupId: 'linear-algebra',
              name: '\\vect',
              title: 'Ký hiệu Vector in đậm nghiêng',
              summary: 'Định dạng ký hiệu vector bằng chữ in đậm nghiêng (bold italic), thay thế mũi tên dài rối mắt.',
              definition: `% Định nghĩa vector chuẩn xuất bản học thuật
\\RequirePackage{bm}
\\newcommand{\\vect}[1]{\\boldsymbol{#1}}`,
              packages: [
                { name: 'amsmath', purpose: 'Cung cấp \\boldsymbol hoạt động với cả chữ Latin và chữ Hy Lạp.' },
                { name: 'bm', purpose: 'Tối ưu khoảng cách khi kết hợp chỉ số dưới/trên.' },
              ],
              dependentCommands: [
                {
                  name: '\\boldsymbol',
                  targetId: 'internal-boldsymbol',
                  note: 'Lệnh ngầm làm đậm ký tự toán học mà vẫn giữ nguyên dáng nghiêng.',
                },
                { name: '\\inner', targetId: 'cmd-inner', note: 'Thường đặt bên trong phép tính tích vô hướng.' },
              ],
              syntax: {
                signature: '\\vect{<tên_vector>}',
                parameters: [{ token: '<tên_vector>', required: true, description: 'Ký tự đại diện cho vector (ví dụ: u, v, \\omega).' }],
              },
              exampleCode: `% Tích có hướng và trực giao của hai vector
\\vect{w} = \\vect{u} \\times \\vect{v} \\implies \\inner{\\vect{w}}{\\vect{u}} = 0`,
              exampleCaption: 'Vector in đậm rõ nét cả với ký tự thường lẫn ký hiệu trong tích vô hướng.',
            },
            {
              id: 'cmd-mat',
              groupId: 'linear-algebra',
              name: '\\mat / \\bmat',
              title: 'Ma trận ngoặc tròn & ngoặc vuông',
              summary: 'Rút gọn cú pháp môi trường pmatrix và bmatrix thành một lệnh đơn giản.',
              definition: `% Rút gọn khai báo ma trận ngoặc tròn và ngoặc vuông
\\newcommand{\\mat}[1]{\\begin{pmatrix}#1\\end{pmatrix}}
\\newcommand{\\bmat}[1]{\\begin{bmatrix}#1\\end{bmatrix}}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp các môi trường ma trận pmatrix và bmatrix.' }],
              dependentCommands: [
                { name: 'pmatrix / bmatrix', note: 'Môi trường sắp chữ ma trận theo cột căn giữa.' },
                { name: '\\tr / \\rank', targetId: 'cmd-tr-rank', note: 'Các toán tử thường tác động lên ma trận.' },
              ],
              syntax: {
                signature: '\\mat{<các_hàng>}  |  \\bmat{<các_hàng>}',
                parameters: [{ token: '<các_hàng>', required: true, description: 'Các phần tử ngăn cách cột bằng &, xuống hàng bằng \\\\.' }],
              },
              exampleCode: `% Phép nhân ma trận xoay 2D với vector cột
R(\\theta) \\vect{x} = \\mat{\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta} \\bmat{x_1 \\\\ x_2}`,
              exampleCaption: 'So sánh trực quan ma trận ngoặc tròn (\\mat) và vector ngoặc vuông (\\bmat).',
            },
            {
              id: 'cmd-tr-rank',
              groupId: 'linear-algebra',
              name: '\\tr / \\rank',
              title: 'Vết (Trace) & Hạng (Rank) ma trận',
              summary: 'Hai toán tử đại số tuyến tính không có sẵn trong lõi LaTeX, chuẩn hóa bằng \\operatorname.',
              definition: `% Khai báo toán tử vết và hạng của ma trận
\\DeclareMathOperator{\\tr}{tr}
\\DeclareMathOperator{\\rank}{rank}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\DeclareMathOperator.' }],
              dependentCommands: [
                {
                  name: '\\operatorname',
                  targetId: 'internal-operatorname',
                  note: 'Lệnh ngầm đặt tên hàm đứng và khoảng đệm toán tử.',
                },
                { name: '\\mat', targetId: 'cmd-mat', note: 'Dùng biểu diễn ma trận đầu vào cho toán tử.' },
              ],
              syntax: {
                signature: '\\tr(A)  |  \\rank(A)',
                parameters: [{ token: 'A', required: true, description: 'Ma trận hoặc ánh xạ tuyến tính.' }],
              },
              exampleCode: `% Tính chất bất biến vết dưới phép đồng dạng và định lý hạng-hạt nhân
\\tr(P^{-1} A P) = \\tr(A), \\qquad \\rank(A) + \\dim(\\ker A) = n`,
              exampleCaption: 'Tên hàm tr và rank đứng chuẩn mực với khoảng cách tự động trước dấu ngoặc.',
            },
            {
              id: 'cmd-inner',
              groupId: 'linear-algebra',
              name: '\\inner',
              title: 'Tích vô hướng (Inner Product)',
              summary: 'Hiển thị cặp ngoặc nhọn Dirac/tích vô hướng có hai đối số và dấu phẩy chuẩn.',
              definition: `% Định nghĩa tích vô hướng co giãn
\\newcommand{\\inner}[2]{\\left\\langle #1, #2 \\right\\rangle}`,
              packages: [{ name: 'mathtools', purpose: 'Cho phép mở rộng với \\DeclarePairedDelimiterX.' }],
              dependentCommands: [
                { name: '\\langle / \\rangle', note: 'Ký hiệu ngoặc nhọn toán học chuẩn.' },
                { name: '\\norm', targetId: 'cmd-norm', note: 'Chuẩn vector sinh bởi tích vô hướng.' },
              ],
              syntax: {
                signature: '\\inner{<u>}{<v>}',
                parameters: [
                  { token: '<u>', required: true, description: 'Vector hoặc phần tử thứ nhất.' },
                  { token: '<v>', required: true, description: 'Vector hoặc phần tử thứ hai.' },
                ],
              },
              exampleCode: `% Biểu diễn trực chuẩn hóa Gram-Schmidt
\\vect{u}_k = \\vect{v}_k - \\sum_{j=1}^{k-1} \\dfrac{\\inner{\\vect{v}_k}{\\vect{u}_j}}{\\inner{\\vect{u}_j}{\\vect{u}_j}} \\vect{u}_j`,
              exampleCaption: 'Quá trình trực giao hóa Gram-Schmidt sử dụng \\inner và \\vect.',
            },
            {
              id: 'cmd-tensor',
              groupId: 'linear-algebra',
              name: '\\tensor',
              title: 'Ký hiệu Tenxơ chỉ số trên dưới',
              summary: 'Sắp xếp thẳng hàng chỉ số phản biến (trên) và hiệp biến (dưới) cho ký hiệu tenxơ.',
              definition: `% Macro sắp đặt chỉ số tenxơ
\\newcommand{\\tensor}[3]{{#1}^{#2}_{#3}}`,
              packages: [{ name: 'tensor', purpose: 'Gói chuyên dụng cho tenxơ phức tạp nhiều tầng chỉ số.' }],
              dependentCommands: [
                { name: '\\pdv', targetId: 'cmd-pdv', note: 'Thường kết hợp trong hình học vi phân và tương đối rộng.' },
              ],
              syntax: {
                signature: '\\tensor{<ký_hiệu>}{<chỉ_số_trên>}{<chỉ_số_dưới>}',
                parameters: [
                  { token: '<ký_hiệu>', required: true, description: 'Tên tenxơ (ví dụ: R, T, \\Gamma).' },
                  { token: '<chỉ_số_trên>', required: true, description: 'Các chỉ số phản biến.' },
                  { token: '<chỉ_số_dưới>', required: true, description: 'Các chỉ số hiệp biến.' },
                ],
              },
              exampleCode: `% Tenxơ độ cong Riemann và biến đổi tenxơ hạng (1, 1)
\\tensor{R}{\\rho}{\\sigma\\mu\\nu} = \\partial_{\\mu}\\tensor{\\Gamma}{\\rho}{\\nu\\sigma} - \\partial_{\\nu}\\tensor{\\Gamma}{\\rho}{\\mu\\sigma} + \\tensor{\\Gamma}{\\rho}{\\mu\\lambda}\\tensor{\\Gamma}{\\lambda}{\\nu\\sigma} - \\tensor{\\Gamma}{\\rho}{\\nu\\lambda}\\tensor{\\Gamma}{\\lambda}{\\mu\\sigma}`,
              exampleCaption: 'Công thức tenxơ độ cong Riemann với các chỉ số sắp đặt mạch lạc.',
            },
          ],
        },
        {
          id: 'sets-logic',
          name: 'Tập hợp & Logic toán học',
          description: 'Tập hợp số viết tắt, ký hiệu xây dựng tập hợp, suy ra và lực lượng.',
          commands: [
            {
              id: 'cmd-number-sets',
              groupId: 'sets-logic',
              name: '\\R, \\N, \\Z, \\C, \\Q',
              title: 'Các tập hợp số chuẩn (Blackboard Bold)',
              summary: 'Bộ lệnh viết tắt cho tập số thực, tự nhiên, nguyên, phức và hữu tỷ.',
              definition: `% Khai báo các tập hợp số phổ biến
\\RequirePackage{amssymb}
\\newcommand{\\R}{\\mathbb{R}}
\\newcommand{\\N}{\\mathbb{N}}
\\newcommand{\\Z}{\\mathbb{Z}}
\\newcommand{\\C}{\\mathbb{C}}
\\newcommand{\\Q}{\\mathbb{Q}}`,
              packages: [{ name: 'amssymb', purpose: 'Cung cấp font chữ nét đôi \\mathbb (hoặc gói amsfonts).' }],
              dependentCommands: [
                { name: '\\mathbb', note: 'Lệnh định dạng chữ nét đôi (blackboard bold).' },
                { name: '\\set', targetId: 'cmd-set', note: 'Thường dùng làm tập miền trong định nghĩa tập hợp.' },
              ],
              syntax: {
                signature: '\\R  |  \\N  |  \\Z  |  \\C  |  \\Q',
                parameters: [],
              },
              exampleCode: `% Quan hệ bao hàm giữa các tập hợp số
\\N \\subset \\Z \\subset \\Q \\subset \\R \\subset \\C`,
              exampleCaption: 'Chuỗi bao hàm quen thuộc từ tập số tự nhiên đến tập số phức.',
            },
            {
              id: 'cmd-set',
              groupId: 'sets-logic',
              name: '\\set',
              title: 'Biểu diễn tập hợp dạng điều kiện',
              summary: 'Tạo tập hợp { x | P(x) } với thanh ngăn cách dọc tự động giãn bằng cặp ngoặc nhọn.',
              definition: `% Định nghĩa tập hợp với vạch đứng \\middle| co giãn đồng bộ
\\newcommand{\\set}[2]{\\left\\{ #1 \\,\\middle|\\, #2 \\right\\}}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ chuẩn hóa khoảng trắng trong chế độ toán học.' }],
              dependentCommands: [
                {
                  name: '\\middle',
                  targetId: 'internal-middle',
                  note: 'Lệnh ngầm giúp vạch ngăn ở giữa giãn khớp với \\left\\{ và \\right\\}.',
                },
                { name: '\\R, \\N, \\Z, \\C, \\Q', targetId: 'cmd-number-sets', note: 'Dùng khai báo miền giá trị cho phần tử.' },
              ],
              syntax: {
                signature: '\\set{<phần_tử>}{<điều_kiện>}',
                parameters: [
                  { token: '<phần_tử>', required: true, description: 'Dạng phần tử tổng quát (vế trái dấu |).' },
                  { token: '<điều_kiện>', required: true, description: 'Mệnh đề điều kiện (vế phải dấu |).' },
                ],
              },
              exampleCode: `% Tập nghiệm không gian hạt nhân của ma trận A
\\ker(A) = \\set{\\vect{x} \\in \\R^n}{A\\vect{x} = \\vect{0}}`,
              exampleCaption: 'Ký hiệu tập hợp kết hợp \\vect và \\R.',
            },
            {
              id: 'cmd-implies-iff',
              groupId: 'sets-logic',
              name: '\\implies / \\iff',
              title: 'Ký hiệu suy ra & Tương đương',
              summary: 'Mũi tên suy ra và tương đương kéo dài với khoảng cách rộng rãi hai bên.',
              definition: `% Định nghĩa trong gói amsmath.sty
\\newcommand{\\implies}{\\;\\Longrightarrow\\;}
\\newcommand{\\iff}{\\;\\Longleftrightarrow\\;}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp mũi tên dài kèm khoảng đệm \\; hai phía.' }],
              dependentCommands: [
                { name: '\\Longrightarrow', note: 'Mũi tên suy ra dài hai nét.' },
                { name: '\\Longleftrightarrow', note: 'Mũi tên hai chiều dài hai nét.' },
              ],
              syntax: {
                signature: '<Mệnh_đề_A> \\implies <Mệnh_đề_B>  |  <A> \\iff <B>',
                parameters: [
                  { token: '<Mệnh_đề_A>', required: true, description: 'Mệnh đề giả thiết.' },
                  { token: '<Mệnh_đề_B>', required: true, description: 'Mệnh đề kết luận.' },
                ],
              },
              exampleCode: `% Điều kiện cần và đủ cho nghiệm phương trình bậc hai
\\Delta = b^2 - 4ac > 0 \\iff x_{1,2} = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a} \\implies x_1 \\neq x_2`,
              exampleCaption: 'Khoảng đệm hai bên giúp chuỗi biến đổi logic dễ đọc hơn hẳn \\Rightarrow.',
            },
            {
              id: 'cmd-card',
              groupId: 'sets-logic',
              name: '\\card',
              title: 'Lực lượng tập hợp (Cardinality)',
              summary: 'Ký hiệu số phần tử hoặc lực lượng của một tập hợp bằng chữ đứng.',
              definition: `% Khai báo toán tử lực lượng tập hợp
\\DeclareMathOperator{\\card}{card}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\DeclareMathOperator.' }],
              dependentCommands: [
                { name: '\\operatorname', targetId: 'internal-operatorname', note: 'Lệnh ngầm định dạng chữ đứng cho toán tử.' },
                { name: '\\set', targetId: 'cmd-set', note: 'Đếm số phần tử của một tập hợp được định nghĩa.' },
              ],
              syntax: {
                signature: '\\card(<tập_hợp>)',
                parameters: [{ token: '<tập_hợp>', required: true, description: 'Tên tập hợp cần xét lực lượng.' }],
              },
              exampleCode: `% Nguyên lý bù trừ cho hai tập hợp hữu hạn
\\card(A \\cup B) = \\card(A) + \\card(B) - \\card(A \\cap B)`,
              exampleCaption: 'Công thức nguyên lý bù trừ (Inclusion-Exclusion).',
            },
          ],
        },
        {
          id: 'probability',
          name: 'Xác suất & Thống kê',
          description: 'Xác suất biến cố, kỳ vọng, phương sai, hiệp phương sai và độc lập thống kê.',
          commands: [
            {
              id: 'cmd-prob',
              groupId: 'probability',
              name: '\\Prob',
              title: 'Xác suất biến cố (Probability)',
              summary: 'Hiển thị ký hiệu xác suất P nét đôi kèm ngoặc tròn co giãn.',
              definition: `% Định nghĩa toán tử xác suất
\\RequirePackage{amssymb}
\\newcommand{\\Prob}[1]{\\mathbb{P}\\left(#1\\right)}`,
              packages: [{ name: 'amssymb', purpose: 'Cung cấp ký tự \\mathbb{P}.' }],
              dependentCommands: [
                { name: '\\E', targetId: 'cmd-exp', note: 'Kỳ vọng toán học dùng cùng bộ font nét đôi.' },
                { name: '\\indep', targetId: 'cmd-indep', note: 'Kiểm tra tính độc lập của hai biến cố.' },
              ],
              syntax: {
                signature: '\\Prob{<biến_cố>}',
                parameters: [{ token: '<biến_cố>', required: true, description: 'Biến cố hoặc điều kiện xác suất (có thể dùng |).' }],
              },
              exampleCode: `% Định lý Bayes cho xác suất có điều kiện
\\Prob{A \\mid B} = \\dfrac{\\Prob{B \\mid A} \\Prob{A}}{\\Prob{B}}`,
              exampleCaption: 'Công thức Bayes với ký hiệu \\Prob chuẩn xác.',
            },
            {
              id: 'cmd-exp',
              groupId: 'probability',
              name: '\\E',
              title: 'Kỳ vọng toán học (Expectation)',
              summary: 'Hiển thị ký hiệu kỳ vọng E nét đôi kèm ngoặc vuông co giãn theo quy ước xác suất.',
              definition: `% Định nghĩa toán tử kỳ vọng với ngoặc vuông
\\RequirePackage{amssymb}
\\newcommand{\\E}[1]{\\mathbb{E}\\left[#1\\right]}`,
              packages: [{ name: 'amssymb', purpose: 'Cung cấp ký tự \\mathbb{E}.' }],
              dependentCommands: [
                { name: '\\Var / \\Cov', targetId: 'cmd-var-cov', note: 'Phương sai thường biểu diễn qua hiệu hai kỳ vọng.' },
              ],
              syntax: {
                signature: '\\E{<biến_ngẫu_nhiên>}',
                parameters: [{ token: '<biến_ngẫu_nhiên>', required: true, description: 'Biến ngẫu nhiên hoặc hàm của biến ngẫu nhiên.' }],
              },
              exampleCode: `% Tính tuyến tính của kỳ vọng và liên hệ với phương sai
\\Var{X} = \\E{\\left(X - \\E{X}\\right)^2} = \\E{X^2} - \\left(\\E{X}\\right)^2`,
              exampleCaption: 'Khai triển phương sai kết hợp \\Var và \\E.',
            },
            {
              id: 'cmd-var-cov',
              groupId: 'probability',
              name: '\\Var / \\Cov',
              title: 'Phương sai & Hiệp phương sai',
              summary: 'Macro định dạng toán tử Var và Cov với khoảng trắng và ngoặc tự động giãn.',
              definition: `% Định nghĩa phương sai và hiệp phương sai
\\newcommand{\\Var}[1]{\\operatorname{Var}\\left(#1\\right)}
\\newcommand{\\Cov}[2]{\\operatorname{Cov}\\left(#1, #2\\right)}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\operatorname để đặt chữ đứng đúng chuẩn toán tử.' }],
              dependentCommands: [
                { name: '\\operatorname', targetId: 'internal-operatorname', note: 'Lệnh ngầm định dạng chữ đứng cho Var và Cov.' },
                { name: '\\E', targetId: 'cmd-exp', note: 'Định nghĩa nền tảng của phương sai.' },
              ],
              syntax: {
                signature: '\\Var{<X>}  |  \\Cov{<X>}{<Y>}',
                parameters: [
                  { token: '<X>', required: true, description: 'Biến ngẫu nhiên thứ nhất.' },
                  { token: '<Y>', required: false, description: 'Biến ngẫu nhiên thứ hai (dùng cho \\Cov).' },
                ],
              },
              exampleCode: `% Phương sai của tổng hai biến ngẫu nhiên bất kỳ
\\Var{X + Y} = \\Var{X} + \\Var{Y} + 2\\Cov{X}{Y}`,
              exampleCaption: 'Công thức tổng phương sai có xét tương quan hiệp phương sai.',
            },
            {
              id: 'cmd-indep',
              groupId: 'probability',
              name: '\\indep',
              title: 'Độc lập thống kê (Statistical Independence)',
              summary: 'Tạo ký hiệu hai dấu vuông góc kép chuẩn xác cho quan hệ độc lập giữa hai biến ngẫu nhiên.',
              definition: `% Định nghĩa ký hiệu độc lập thống kê từ hai dấu \\perp
\\newcommand{\\indep}{\\perp\\!\\!\\!\\perp}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ căn chỉnh toán tử quan hệ nhị phân.' }],
              dependentCommands: [
                { name: '\\perp', note: 'Ký hiệu vuông góc đơn nguyên thủy.' },
                { name: '\\Prob', targetId: 'cmd-prob', note: 'Diễn đạt định nghĩa độc lập bằng tích xác suất.' },
              ],
              syntax: {
                signature: '<X> \\indep <Y>',
                parameters: [
                  { token: '<X>', required: true, description: 'Biến ngẫu nhiên hoặc biến cố thứ nhất.' },
                  { token: '<Y>', required: true, description: 'Biến ngẫu nhiên hoặc biến cố thứ hai.' },
                ],
              },
              exampleCode: `% Điều kiện độc lập thống kê
X \\indep Y \\iff \\Prob{X \\in A, Y \\in B} = \\Prob{X \\in A} \\Prob{Y \\in B}`,
              exampleCaption: 'Ký hiệu độc lập kép phân biệt rõ với quan hệ trực giao hình học.',
            },
          ],
        },
        {
          id: 'environments',
          name: 'Môi trường & Cấu trúc',
          description: 'Căn chỉnh nhiều dòng, hàm phân nhánh, đóng khung kết quả và mũi tên có nhãn.',
          commands: [
            {
              id: 'cmd-aligned',
              groupId: 'environments',
              name: 'aligned',
              title: 'Môi trường căn chỉnh nhiều dòng',
              summary: 'Sắp xếp chuỗi biến đổi đại số thẳng hàng tại các dấu bằng (=) hoặc dấu quan hệ (&=).',
              definition: `% Môi trường thuộc gói amsmath.sty
\\begin{aligned}
  <vế_trái_1> &= <vế_phải_1> \\\\
  <vế_trái_2> &= <vế_phải_2>
\\end{aligned}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp môi trường aligned dùng được bên trong khối toán học.' }],
              dependentCommands: [
                { name: '&', note: 'Ký tự đánh dấu điểm neo căn thẳng hàng giữa các dòng.' },
                { name: '\\\\', note: 'Ngắt sang dòng phương trình tiếp theo.' },
              ],
              syntax: {
                signature: '\\begin{aligned} ... & ... \\\\ ... \\end{aligned}',
                parameters: [
                  { token: '&', required: true, description: 'Đặt ngay trước ký hiệu muốn gióng thẳng cột (thường là =).' },
                  { token: '\\\\', required: false, description: 'Kết thúc một dòng phương trình để xuống dòng mới.' },
                ],
              },
              exampleCode: `% Chuỗi biến đổi khai triển bình phương tổng
\\begin{aligned}
  (a + b)^3 &= (a + b)(a + b)^2 \\\\
            &= (a + b)(a^2 + 2ab + b^2) \\\\
            &= a^3 + 3a^2b + 3ab^2 + b^3
\\end{aligned}`,
              exampleCaption: 'Ba dòng phương trình thẳng tắp tại dấu bằng (=).',
            },
            {
              id: 'cmd-cases',
              groupId: 'environments',
              name: 'cases',
              title: 'Hàm phân mảnh & Hệ điều kiện',
              summary: 'Tạo dấu ngoặc nhọn trái cỡ lớn ôm nhiều nhánh biểu thức kèm cột điều kiện bên phải.',
              definition: `% Môi trường thuộc gói amsmath.sty
\\begin{cases}
  <nhánh_1> & <điều_kiện_1> \\\\
  <nhánh_2> & <điều_kiện_2>
\\end{cases}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp môi trường cases tự căn khoảng cách và ngoặc nhọn trái.' }],
              dependentCommands: [{ name: '\\text', note: 'Chèn chữ viết thường có dấu cách trong cột điều kiện.' }],
              syntax: {
                signature: '\\begin{cases} <giá_trị> & <điều_kiện> \\\\ ... \\end{cases}',
                parameters: [
                  { token: '<giá_trị>', required: true, description: 'Biểu thức của nhánh hàm số.' },
                  { token: '<điều_kiện>', required: true, description: 'Miền áp dụng của nhánh, ngăn cách bằng dấu &.' },
                ],
              },
              exampleCode: `% Định nghĩa hàm kích hoạt ReLU và hàm dấu
\\operatorname{ReLU}(x) =
\\begin{cases}
  x & \\text{nếu } x > 0 \\\\
  0 & \\text{nếu } x \\le 0
\\end{cases}`,
              exampleCaption: 'Hàm ReLU với dấu ngoặc nhọn trái và điều kiện căn thẳng hàng.',
            },
            {
              id: 'cmd-boxed',
              groupId: 'environments',
              name: '\\boxed',
              title: 'Đóng khung kết quả trọng tâm',
              summary: 'Vẽ khung viền chữ nhật gọn gàng xung quanh công thức hoặc kết quả cuối cùng.',
              definition: `% Định nghĩa nội bộ trong gói amsmath.sty
\\newcommand{\\boxed}[1]{\\fbox{\\m@th$\\displaystyle#1$}}`,
              packages: [{ name: 'amsmath', purpose: 'Đóng khung mà vẫn bảo toàn kích thước display style bên trong.' }],
              dependentCommands: [{ name: '\\fbox', note: 'Lệnh vẽ hộp viền cơ bản của LaTeX.' }],
              syntax: {
                signature: '\\boxed{<công_thức>}',
                parameters: [{ token: '<công_thức>', required: true, description: 'Biểu thức hoặc đẳng thức cần nhấn mạnh.' }],
              },
              exampleCode: `% Đóng khung đồng nhất thức Euler
\\boxed{e^{i\\pi} + 1 = 0}`,
              exampleCaption: 'Khung viền sắc nét bao quanh công thức trọng tâm.',
            },
            {
              id: 'cmd-xrightarrow',
              groupId: 'environments',
              name: '\\xrightarrow',
              title: 'Mũi tên có nhãn phía trên & dưới',
              summary: 'Mũi tên tự động co giãn chiều dài theo độ rộng của nhãn ghi phía trên hoặc dưới.',
              definition: `% Định nghĩa nội bộ trong gói amsmath.sty
\\newcommand{\\xrightarrow}[2][]{\\ext@arrow 0359\\rightarrowfill@{#1}{#2}}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\xrightarrow và \\xleftarrow.' }],
              dependentCommands: [
                { name: '\\xleftarrow', note: 'Mũi tên chiều ngược lại có chức năng tương tự.' },
                { name: '\\text', note: 'Dùng để chèn chú thích chữ vào nhãn mũi tên.' },
              ],
              syntax: {
                signature: '\\xrightarrow[<nhãn_dưới>]{<nhãn_trên>}',
                parameters: [
                  { token: '<nhãn_dưới>', required: false, description: 'Chú thích tùy chọn nằm phía dưới thân mũi tên.' },
                  { token: '<nhãn_trên>', required: true, description: 'Chú thích hoặc giới hạn nằm phía trên thân mũi tên.' },
                ],
              },
              exampleCode: `% Ký hiệu hội tụ theo xác suất và hội tụ hầu chắc chắn
X_n \\xrightarrow{\\text{h.c.c.}} X, \\qquad Y_n \\xrightarrow[n \\to \\infty]{\\mathbb{P}} Y`,
              exampleCaption: 'Độ dài mũi tên tự co giãn vừa khít với nhãn văn bản và ký hiệu toán học.',
            },
          ],
        },
      ],
    },
    {
      id: 'internal-commands',
      scope: 'internal',
      name: 'Lệnh ngầm, được định nghĩa trong gói',
      description:
        'Các lệnh lõi nội bộ và macro nền được gói amsmath/mathtools/math-core dùng ngầm bên trong.',
      groups: [
        {
          id: 'internal-core',
          name: 'Lõi cấu trúc & toán tử',
          description: 'Các lệnh nền tảng sinh phân số tổng quát và toán tử tên đứng.',
          commands: [
            {
              id: 'internal-genfrac',
              groupId: 'internal-core',
              name: '\\genfrac',
              title: 'Lệnh gốc tạo phân số tổng quát',
              summary:
                'Primitive tổng quát của gói amsmath đứng sau \\dfrac, \\tfrac và \\binom, cho phép tùy biến cặp ngoặc, độ dày thanh gạch và kiểu chữ.',
              definition: `% Định nghĩa nội bộ trong amsmath.sty
\\DeclareRobustCommand{\\genfrac}[6]{%
  \\def\\@tempa{#1#2}%
  \\edef\\@tempb{\\@nx\\@genfrac\\@mathstyle{#4}%
    \\csname @@\\ifx @#3@over\\else above\\fi
    \\ifx\\@tempa\\@empty \\else withdelims\\fi\\endcsname}%
  \\@tempb{#1}{#2}{#3}{#5}{#6}}`,
              packages: [
                { name: 'amsmath', purpose: 'Định nghĩa \\genfrac và đóng gói thành các lệnh người dùng cuối.' },
              ],
              dependentCommands: [
                { name: '\\dfrac', targetId: 'cmd-dfrac', note: 'Gọi \\genfrac với kiểu chữ 0 (display) và không ngoặc.' },
                { name: '\\binom', targetId: 'cmd-binom', note: 'Gọi \\genfrac với ngoặc tròn () và độ dày gạch 0pt.' },
              ],
              syntax: {
                signature: '\\genfrac{<ngoặc_trái>}{<ngoặc_phải>}{<độ_dày>}{<kiểu_chữ>}{<tử>}{<mẫu>}',
                parameters: [
                  { token: '<ngoặc_trái>', required: true, description: 'Ký tự ngoặc mở (hoặc rỗng {}).' },
                  { token: '<ngoặc_phải>', required: true, description: 'Ký tự ngoặc đóng (hoặc rỗng {}).' },
                  { token: '<độ_dày>', required: true, description: 'Độ dày gạch ngang (ví dụ 0pt để ẩn thanh gạch).' },
                  { token: '<kiểu_chữ>', required: true, description: '0 = display, 1 = text, 2 = script, 3 = scriptscript.' },
                  { token: '<tử>', required: true, description: 'Biểu thức phía trên.' },
                  { token: '<mẫu>', required: true, description: 'Biểu thức phía dưới.' },
                ],
              },
              exampleCode: `% Mô phỏng ký hiệu Legendre và phân số không ngoặc bằng lệnh lõi \\genfrac
\\genfrac{(}{)}{1pt}{0}{a}{p}, \\qquad \\genfrac{[}{]}{0pt}{0}{n}{k}`,
              exampleCaption: 'Chứng minh cách \\genfrac tùy biến thanh gạch (1pt hoặc 0pt) và cặp ngoặc.',
            },
            {
              id: 'internal-operatorname',
              groupId: 'internal-core',
              name: '\\operatorname',
              title: 'Lệnh nội bộ dựng tên toán tử',
              summary:
                'Lệnh nền mà \\DeclareMathOperator biên dịch thành, đảm bảo tên hàm luôn đứng (Roman) và giữ khoảng cách chuẩn hai phía.',
              definition: `% Định nghĩa nội bộ trong amsopn.sty (đi kèm amsmath)
\\DeclareRobustCommand{\\operatorname}{%
  \\@ifstar{\\qopname\\newmcodes@ m}{\\qopname\\newmcodes@ o}}`,
              packages: [
                { name: 'amsmath', purpose: 'Tự động nạp amsopn để cung cấp \\operatorname và \\DeclareMathOperator.' },
              ],
              dependentCommands: [
                { name: '\\Res', targetId: 'cmd-res', note: 'Lệnh người dùng cuối sinh ra từ \\operatorname{Res}.' },
                { name: '\\tr / \\rank', targetId: 'cmd-tr-rank', note: 'Sinh ra từ \\operatorname{tr} và \\operatorname{rank}.' },
                { name: '\\Var / \\Cov', targetId: 'cmd-var-cov', note: 'Dùng \\operatorname trực tiếp bên trong định nghĩa macro.' },
              ],
              syntax: {
                signature: '\\operatorname{<tên_toán_tử>}  |  \\operatorname*{<tên_có_cận>}',
                parameters: [
                  { token: '<tên_toán_tử>', required: true, description: 'Chuỗi ký tự dựng đứng đại diện cho toán tử.' },
                ],
              },
              exampleCode: `% Toán tử nội tuyến và toán tử có cận trên/dưới bằng dạng có dấu sao *
\\operatorname{sgn}(x) \\cdot \\operatorname*{argmax}_{\\theta \\in \\Theta} \\mathcal{L}(\\theta)`,
              exampleCaption: 'Dạng \\operatorname* tự động đặt chỉ số dưới xuống ngay chân tên toán tử.',
            },
          ],
        },
        {
          id: 'internal-delimiters',
          name: 'Lõi căn chỉnh & dấu co giãn',
          description: 'Các lệnh phụ trợ làm đậm ký hiệu toán học và đồng bộ chiều cao dấu phân cách.',
          commands: [
            {
              id: 'internal-boldsymbol',
              groupId: 'internal-delimiters',
              name: '\\boldsymbol',
              title: 'Lệnh nội bộ làm đậm ký hiệu toán học',
              summary:
                'Cơ chế nội bộ của amsbsy/amsmath giúp giữ dáng nghiêng toán học khi làm đậm cho các macro như \\vect.',
              definition: `% Định nghĩa nội bộ trong amsbsy.sty
\\DeclareRobustCommand{\\boldsymbol}[1]{%
  \\begingroup
  \\let\\@nomath\\@gobble \\mathversion{bold}%
  \\math@atom{#1}{\\mathchoice%
    {\\hbox{$\\m@th\\displaystyle#1$}}%
    {\\hbox{$\\m@th\\textstyle#1$}}%
    {\\hbox{$\\m@th\\scriptstyle#1$}}%
    {\\hbox{$\\m@th\\scriptscriptstyle#1$}}}%
  \\endgroup}`,
              packages: [
                { name: 'amsmath', purpose: 'Tự nạp amsbsy để cung cấp \\boldsymbol.' },
              ],
              dependentCommands: [
                { name: '\\vect', targetId: 'cmd-vect', note: 'Lệnh người dùng cuối bọc ngoài \\boldsymbol.' },
              ],
              syntax: {
                signature: '\\boldsymbol{<ký_hiệu>}',
                parameters: [
                  { token: '<ký_hiệu>', required: true, description: 'Chữ cái Latin, Hy Lạp hoặc ký hiệu toán học cần làm đậm.' },
                ],
              },
              exampleCode: `% Làm đậm cả ký tự Hy Lạp và toán tử nhị phân
\\boldsymbol{\\nabla} \\times \\boldsymbol{E} = -\\dfrac{\\partial \\boldsymbol{B}}{\\partial t}`,
              exampleCaption: 'Phương trình Maxwell dùng \\boldsymbol giữ nguyên nét nghiêng và ký hiệu Hy Lạp.',
            },
            {
              id: 'internal-middle',
              groupId: 'internal-delimiters',
              name: '\\middle',
              title: 'Dấu phân cách giữa tự động co giãn',
              summary:
                'Primitive của e-TeX được dùng ngầm bên trong \\set để thanh đứng ở giữa co giãn đồng bộ với \\left và \\right.',
              definition: `% Dùng nội bộ bên trong cặp \\left ... \\right
\\newcommand{\\set}[2]{\\left\\{ #1 \\,\\middle|\\, #2 \\right\\}}`,
              packages: [
                { name: 'amsmath', purpose: 'Phối hợp cùng định dạng khoảng trắng toán học.' },
              ],
              dependentCommands: [
                { name: '\\set', targetId: 'cmd-set', note: 'Lệnh người dùng cuối tận dụng \\middle| cho ký hiệu tập hợp.' },
              ],
              syntax: {
                signature: '\\left<mở> ... \\middle<giữa> ... \\right<đóng>',
                parameters: [
                  { token: '<giữa>', required: true, description: 'Dấu phân cách nằm giữa (thường là | hoặc /).' },
                ],
              },
              exampleCode: `% Vạch đứng co giãn đồng bộ khi biểu thức có phân số cao
\\left( \\dfrac{a}{b} \\,\\middle|\\, \\sum_{i=1}^{n} x_i \\right)`,
              exampleCaption: 'Thanh đứng giữa kéo dài ngang bằng cặp ngoặc tròn hai bên.',
            },
          ],
        },
      ],
    },
  ],
};
