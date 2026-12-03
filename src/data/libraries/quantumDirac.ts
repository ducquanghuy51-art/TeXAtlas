import type { LatexLibrary } from '../../types/latex';

export const quantumDiracLibrary: LatexLibrary = {
  id: 'quantum-dirac',
  name: 'Cơ học lượng tử & Dirac',
  packageTag: 'quantum-dirac.sty',
  description:
    'Thư viện ký hiệu Bra-Ket Dirac, toán tử giao hoán, phần tử ma trận và trạng thái lượng tử.',
  macros: {
    '\\ket': '\\left|#1\\right\\rangle',
    '\\bra': '\\left\\langle#1\\right|',
    '\\braket': '\\left\\langle #1 \\,\\middle|\\, #2 \\right\\rangle',
    '\\ketbra': '\\left|#1\\right\\rangle\\left\\langle#2\\right|',
    '\\comm': '\\left[#1, #2\\right]',
    '\\acomm': '\\left\\{#1, #2\\right\\}',
    '\\mel': '\\left\\langle #1 \\middle| #2 \\middle| #3 \\right\\rangle',
    '\\op': '\\hat{#1}',
    '\\Tr': '\\operatorname{Tr}',
    '\\density': '\\hat{\\rho}_{#1}',
    '\\bell': '\\ket{\\Phi^{#1}}',
    '\\qdiracWrap': '\\left#1 #2 \\right#3',
  },
  majorGroups: [
    {
      id: 'user-commands',
      scope: 'public',
      name: 'Lệnh để người dùng cuối sử dụng',
      description:
        'Các lệnh Dirac, toán tử và trạng thái lượng tử phục vụ trình bày công thức vật lý lượng tử.',
      groups: [
        {
          id: 'dirac-states',
          name: 'Trạng thái & Ký hiệu Bra-Ket',
          description: 'Các lệnh biểu diễn vector trạng thái ket, bra, tích vô hướng và toán tử chiếu.',
          commands: [
            {
              id: 'q-ket',
              groupId: 'dirac-states',
              name: '\\ket',
              title: 'Vector trạng thái Ket',
              summary: 'Hiển thị ký hiệu ket |ψ⟩ tự động co giãn theo nội dung trạng thái lượng tử.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\ket}[1]{\\qdiracWrap{|}{#1}{\\rangle}}`,
              packages: [
                { name: 'braket', purpose: 'Gói tiêu chuẩn hỗ trợ ký hiệu Dirac trong LaTeX.' },
                { name: 'physics', purpose: 'Cũng cung cấp lệnh \\ket với cú pháp tương đương.' },
              ],
              dependentCommands: [
                { name: '\\qdiracWrap', targetId: 'q-internal-wrap', note: 'Macro ngầm trong gói bọc cặp dấu co giãn.' },
                { name: '\\bra', targetId: 'q-bra', note: 'Vector liên hợp đối ngẫu ⟨ψ|.' },
                { name: '\\braket', targetId: 'q-braket', note: 'Tích vô hướng giữa bra và ket.' },
              ],
              syntax: {
                signature: '\\ket{<trạng_thái>}',
                parameters: [
                  { token: '<trạng_thái>', required: true, description: 'Tên hoặc nhãn trạng thái lượng tử (ví dụ: \\psi, 0, +).' },
                ],
              },
              exampleCode: `% Trạng thái chồng chập tổng quát của một qubit
\\ket{\\psi} = \\alpha\\ket{0} + \\beta\\ket{1}, \\qquad |\\alpha|^2 + |\\beta|^2 = 1`,
              exampleCaption: 'Biểu diễn trạng thái qubit bằng các vector cơ sở chuẩn |0⟩ và |1⟩.',
            },
            {
              id: 'q-bra',
              groupId: 'dirac-states',
              name: '\\bra',
              title: 'Vector đối ngẫu Bra',
              summary: 'Hiển thị ký hiệu bra ⟨φ| đại diện cho phiếm hàm tuyến tính liên hợp Hermite.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\bra}[1]{\\qdiracWrap{\\langle}{#1}{|}}`,
              packages: [{ name: 'braket', purpose: 'Cung cấp cặp dấu ⟨ | chuẩn xác.' }],
              dependentCommands: [
                { name: '\\qdiracWrap', targetId: 'q-internal-wrap', note: 'Macro ngầm trong gói bọc cặp dấu co giãn.' },
                { name: '\\ket', targetId: 'q-ket', note: 'Vector trạng thái tương ứng phía bên phải.' },
                { name: '\\ketbra', targetId: 'q-ketbra', note: 'Tích ngoài tạo toán tử chiếu.' },
              ],
              syntax: {
                signature: '\\bra{<trạng_thái>}',
                parameters: [
                  { token: '<trạng_thái>', required: true, description: 'Nhãn trạng thái đối ngẫu.' },
                ],
              },
              exampleCode: `% Liên hợp Hermite chuyển đổi từ ket sang bra
\\bra{\\psi} = \\alpha^* \\bra{0} + \\beta^* \\bra{1}`,
              exampleCaption: 'Vector hàng đối ngẫu với các biên độ xác suất liên hợp phức.',
            },
            {
              id: 'q-braket',
              groupId: 'dirac-states',
              name: '\\braket',
              title: 'Tích vô hướng Bra-Ket',
              summary: 'Tính biên độ chuyển trạng thái ⟨φ|ψ⟩ với thanh đứng ở giữa tự động giãn đồng bộ.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\braket}[2]{\\left\\langle #1 \\,\\middle|\\, #2 \\right\\rangle}`,
              packages: [{ name: 'braket', purpose: 'Tự căn khoảng trống hai bên thanh chia \\middle|.' }],
              dependentCommands: [
                { name: '\\ket', targetId: 'q-ket', note: 'Thành phần trạng thái bên phải.' },
                { name: '\\mel', targetId: 'q-mel', note: 'Mở rộng khi chèn thêm toán tử ở chính giữa.' },
              ],
              syntax: {
                signature: '\\braket{<bra>}{<ket>}',
                parameters: [
                  { token: '<bra>', required: true, description: 'Trạng thái vế trái.' },
                  { token: '<ket>', required: true, description: 'Trạng thái vế phải.' },
                ],
              },
              exampleCode: `% Điều kiện trực chuẩn của hệ vector riêng
\\braket{\\phi_m}{\\phi_n} = \\delta_{mn}, \\qquad \\braket{+}{0} = \\frac{1}{\\sqrt{2}}`,
              exampleCaption: 'Ký hiệu tích vô hướng dùng dấu \\middle| kéo dài cân đối.',
            },
            {
              id: 'q-ketbra',
              groupId: 'dirac-states',
              name: '\\ketbra',
              title: 'Tích ngoài & Toán tử chiếu (Outer Product)',
              summary: 'Tạo tích ngoài |ψ⟩⟨φ| dùng cho phân tích đơn vị và biểu diễn toán tử mật độ.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\ketbra}[2]{\\left|#1\\right\\rangle\\left\\langle#2\\right|}`,
              packages: [{ name: 'physics', purpose: 'Hỗ trợ chuẩn hóa ký hiệu tích ngoài.' }],
              dependentCommands: [
                { name: '\\ket', targetId: 'q-ket', note: 'Thành phần ket phía trước.' },
                { name: '\\bra', targetId: 'q-bra', note: 'Thành phần bra phía sau.' },
              ],
              syntax: {
                signature: '\\ketbra{<ket>}{<bra>}',
                parameters: [
                  { token: '<ket>', required: true, description: 'Nhãn trạng thái cột.' },
                  { token: '<bra>', required: true, description: 'Nhãn trạng thái hàng.' },
                ],
              },
              exampleCode: `% Hệ thức đóng đầy đủ (Completeness relation)
\\sum_{n} \\ketbra{n}{n} = \\op{I}`,
              exampleCaption: 'Hệ thức phân giải đơn vị sử dụng \\ketbra và toán tử \\op.',
            },
          ],
        },
        {
          id: 'quantum-operators',
          name: 'Toán tử & Giao hoán tử',
          description: 'Toán tử mũ hat, giao hoán tử, phản giao hoán tử và phần tử ma trận.',
          commands: [
            {
              id: 'q-op',
              groupId: 'quantum-operators',
              name: '\\op',
              title: 'Ký hiệu Toán tử lượng tử',
              summary: 'Đặt dấu mũ \\hat lên tên đại lượng để phân biệt toán tử với giá trị vô hướng.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\op}[1]{\\hat{#1}}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ dấu mũ toán học chính xác.' }],
              dependentCommands: [
                { name: '\\hat', targetId: 'q-internal-hat', note: 'Lệnh ngầm vẽ dấu mũ toán học trên ký tự.' },
                { name: '\\comm', targetId: 'q-comm', note: 'Biểu diễn quan hệ bất định giữa hai toán tử.' },
                { name: '\\mel', targetId: 'q-mel', note: 'Tính giá trị kỳ vọng của toán tử.' },
              ],
              syntax: {
                signature: '\\op{<toán_tử>}',
                parameters: [{ token: '<toán_tử>', required: true, description: 'Ký hiệu toán tử (ví dụ: H, x, p).' }],
              },
              exampleCode: `% Phương trình trị riêng Hamilton độc lập thời gian
\\op{H}\\ket{\\psi_n} = E_n\\ket{\\psi_n}`,
              exampleCaption: 'Toán tử Hamilton tác động lên trạng thái riêng năng lượng.',
            },
            {
              id: 'q-comm',
              groupId: 'quantum-operators',
              name: '\\comm / \\acomm',
              title: 'Giao hoán tử & Phản giao hoán tử',
              summary: 'Biểu diễn nhanh giao hoán tử [A, B] = AB - BA và phản giao hoán tử {A, B}.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\comm}[2]{\\qdiracWrap{[}{#1, #2}{]}}
\\newcommand{\\acomm}[2]{\\qdiracWrap{\\{}{#1, #2}{\\}}}`,
              packages: [{ name: 'physics', purpose: 'Chuẩn hóa ngoặc vuông và ngoặc nhọn co giãn.' }],
              dependentCommands: [
                { name: '\\qdiracWrap', targetId: 'q-internal-wrap', note: 'Macro ngầm tạo cặp ngoặc co giãn.' },
                { name: '\\op', targetId: 'q-op', note: 'Định dạng các toán tử thành phần.' },
              ],
              syntax: {
                signature: '\\comm{<A>}{<B>}  |  \\acomm{<A>}{<B>}',
                parameters: [
                  { token: '<A>', required: true, description: 'Toán tử thứ nhất.' },
                  { token: '<B>', required: true, description: 'Toán tử thứ hai.' },
                ],
              },
              exampleCode: `% Hệ thức giao hoán chính tắc giữa vị trí và xung lượng
\\comm{\\op{x}}{\\op{p}} = i\\hbar, \\qquad \\acomm{\\sigma_i}{\\sigma_j} = 2\\delta_{ij}\\op{I}`,
              exampleCaption: 'Hệ thức giao hoán chính tắc và đại số ma trận Pauli.',
            },
            {
              id: 'q-mel',
              groupId: 'quantum-operators',
              name: '\\mel',
              title: 'Phần tử ma trận (Matrix Element)',
              summary: 'Hiển thị biểu thức ba phần ⟨n | A | m⟩ với hai vạch đứng tự động giãn.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\mel}[3]{\\left\\langle #1 \\middle| #2 \\middle| #3 \\right\\rangle}`,
              packages: [{ name: 'physics', purpose: 'Hỗ trợ căn chỉnh 3 đối số trong ký hiệu Dirac.' }],
              dependentCommands: [
                { name: '\\braket', targetId: 'q-braket', note: 'Trường hợp đặc biệt khi toán tử ở giữa là đơn vị.' },
                { name: '\\op', targetId: 'q-op', note: 'Đặt toán tử ở vị trí đối số thứ hai.' },
              ],
              syntax: {
                signature: '\\mel{<trạng_thái_trái>}{<toán_tử>}{<trạng_thái_phải>}',
                parameters: [
                  { token: '<trạng_thái_trái>', required: true, description: 'Trạng thái bra bên trái.' },
                  { token: '<toán_tử>', required: true, description: 'Toán tử hoặc biểu thức nằm giữa.' },
                  { token: '<trạng_thái_phải>', required: true, description: 'Trạng thái ket bên phải.' },
                ],
              },
              exampleCode: `% Giá trị kỳ vọng của toán tử năng lượng trong trạng thái chồng chập
\\langle E \\rangle = \\mel{\\psi}{\\op{H}}{\\psi} = \\sum_{n} |c_n|^2 E_n`,
              exampleCaption: 'Phần tử ma trận biểu diễn kỳ vọng năng lượng.',
            },
          ],
        },
        {
          id: 'quantum-info',
          name: 'Thông tin & Mạch lượng tử',
          description: 'Trạng thái Bell vướng víu, ma trận mật độ và phép đo vết riêng phần.',
          commands: [
            {
              id: 'q-bell',
              groupId: 'quantum-info',
              name: '\\bell',
              title: 'Trạng thái vướng víu Bell',
              summary: 'Ký hiệu viết tắt cho các trạng thái Bell chuẩn trong tính toán lượng tử.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\bell}[1]{\\ket{\\Phi^{#1}}}`,
              packages: [{ name: 'braket', purpose: 'Dùng lệnh \\ket bên trong.' }],
              dependentCommands: [{ name: '\\ket', targetId: 'q-ket', note: 'Tạo vỏ bọc ket cho ký hiệu Phi.' }],
              syntax: {
                signature: '\\bell{<dấu>}',
                parameters: [{ token: '<dấu>', required: true, description: 'Chỉ số trên (+ hoặc -) phân biệt cặp trạng thái Bell.' }],
              },
              exampleCode: `% Trạng thái Bell cực đại vướng víu hai qubit
\\bell{+} = \\frac{\\ket{00} + \\ket{11}}{\\sqrt{2}}`,
              exampleCaption: 'Biểu diễn ngắn gọn trạng thái Bell Φ+.',
            },
            {
              id: 'q-density',
              groupId: 'quantum-info',
              name: '\\density / \\Tr',
              title: 'Ma trận mật độ & Phép lấy vết',
              summary: 'Biểu diễn toán tử mật độ trạng thái hỗn hợp và phép lấy vết chuẩn hóa.',
              definition: `% Định nghĩa trong quantum-dirac.sty
\\newcommand{\\density}[1]{\\hat{\\rho}_{#1}}
\\DeclareMathOperator{\\Tr}{Tr}`,
              packages: [{ name: 'amsmath', purpose: 'Cung cấp \\DeclareMathOperator cho phép lấy vết.' }],
              dependentCommands: [
                { name: '\\hat', targetId: 'q-internal-hat', note: 'Lệnh ngầm gắn dấu mũ lên toán tử mật độ.' },
                { name: '\\ketbra', targetId: 'q-ketbra', note: 'Dùng xây dựng ma trận mật độ từ tổ hợp các trạng thái.' },
              ],
              syntax: {
                signature: '\\density{<chỉ_số>}  |  \\Tr(\\density{A})',
                parameters: [{ token: '<chỉ_số>', required: true, description: 'Tên hệ con hoặc hệ toàn phần (ví dụ: AB, A).' }],
              },
              exampleCode: `% Ma trận mật độ rút gọn và điều kiện trạng thái thuần
\\density{A} = \\Tr_B\\left(\\ketbra{\\psi_{AB}}{\\psi_{AB}}\\right), \\qquad \\Tr\\left(\\density{A}^2\\right) \\le 1`,
              exampleCaption: 'Phép lấy vết riêng phần hệ B để thu được ma trận mật độ hệ A.',
            },
          ],
        },
      ],
    },
    {
      id: 'internal-commands',
      scope: 'internal',
      name: 'Lệnh ngầm, được định nghĩa trong gói',
      description: 'Các macro phụ trợ nội bộ tạo vỏ bọc Dirac co giãn và dấu mũ toán tử.',
      groups: [
        {
          id: 'q-internal-core',
          name: 'Lõi ngoặc Dirac & mũ toán tử',
          description: 'Các lệnh nền tảng mà \\ket, \\bra, \\comm và \\op gọi trực tiếp.',
          commands: [
            {
              id: 'q-internal-wrap',
              groupId: 'q-internal-core',
              name: '\\qdiracWrap',
              title: 'Macro nội bộ bọc ngoặc co giãn Dirac',
              summary:
                'Lệnh ngầm tổng quát hóa việc ghép \\left và \\right với bộ cặp ngoặc tùy ý cho \\ket, \\bra, \\comm và \\acomm.',
              definition: `% Định nghĩa nội bộ trong quantum-dirac.sty
\\newcommand{\\qdiracWrap}[3]{\\left#1 #2 \\right#3}`,
              packages: [{ name: 'amsmath', purpose: 'Hỗ trợ cặp ngoặc \\left / \\right co giãn trong chế độ toán.' }],
              dependentCommands: [
                { name: '\\ket', targetId: 'q-ket', note: 'Truyền | và \\rangle vào \\qdiracWrap.' },
                { name: '\\bra', targetId: 'q-bra', note: 'Truyền \\langle và | vào \\qdiracWrap.' },
                { name: '\\comm / \\acomm', targetId: 'q-comm', note: 'Truyền ngoặc vuông [] hoặc ngoặc nhọn {} vào \\qdiracWrap.' },
              ],
              syntax: {
                signature: '\\qdiracWrap{<ngoặc_mở>}{<nội_dung>}{<ngoặc_đóng>}',
                parameters: [
                  { token: '<ngoặc_mở>', required: true, description: 'Ký hiệu ngoặc bên trái (ví dụ: |, \\langle, [).' },
                  { token: '<nội_dung>', required: true, description: 'Biểu thức hoặc trạng thái bên trong.' },
                  { token: '<ngoặc_đóng>', required: true, description: 'Ký hiệu ngoặc bên phải (ví dụ: \\rangle, |, ]).' },
                ],
              },
              exampleCode: `% Gọi trực tiếp macro nội bộ với cặp ngoặc bất đối xứng
\\qdiracWrap{\\langle}{\\dfrac{1}{\\sqrt{2}}(\\uparrow + \\downarrow)}{|}`,
              exampleCaption: 'Cặp ngoặc tự động giãn theo phân số bên trong.',
            },
            {
              id: 'q-internal-hat',
              groupId: 'q-internal-core',
              name: '\\hat',
              title: 'Dấu mũ toán tử lõi TeX',
              summary:
                'Lệnh dấu nhấn toán học gốc của TeX được \\op và \\density sử dụng ngầm để đánh dấu toán tử Hermite.',
              definition: `% Macro nội bộ dựa trên math accent nguyên thủy của TeX
\\newcommand{\\op}[1]{\\hat{#1}}
\\newcommand{\\density}[1]{\\hat{\\rho}_{#1}}`,
              packages: [{ name: 'amsmath', purpose: 'Cải thiện vị trí dấu mũ khi xếp chồng chỉ số.' }],
              dependentCommands: [
                { name: '\\op', targetId: 'q-op', note: 'Lệnh người dùng cuối bọc ngoài \\hat.' },
                { name: '\\density / \\Tr', targetId: 'q-density', note: 'Dùng \\hat{\\rho} cho toán tử mật độ.' },
              ],
              syntax: {
                signature: '\\hat{<ký_tự>}',
                parameters: [
                  { token: '<ký_tự>', required: true, description: 'Ký tự đơn cần đặt dấu mũ phía trên.' },
                ],
              },
              exampleCode: `% Tổ hợp toán tử sinh hủy bậc thang điều hòa lượng tử
\\hat{a}^{\\dagger} \\hat{a} \\ket{n} = n \\ket{n}`,
              exampleCaption: 'Dấu mũ \\hat căn ngay trên chữ a kèm chỉ số liên hợp dagger.',
            },
          ],
        },
      ],
    },
  ],
};
