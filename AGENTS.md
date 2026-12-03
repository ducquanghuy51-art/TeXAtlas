# AGENTS.md — Kiến trúc & Quy chuẩn Phát triển TeXAtlas

Tài liệu này mô tả kiến trúc hệ thống, cấu trúc module và các quy tắc bắt buộc khi mở rộng hoặc bảo trì ứng dụng tra cứu thư viện LaTeX **TeXAtlas**.

---

## 1. Hỗ trợ đa thư viện LaTeX (Multi-Library Architecture)

Ứng dụng được thiết kế để quản lý và hiển thị **nhiều thư viện LaTeX độc lập** (ví dụ: Toán học tổng quát, Ký hiệu Lượng tử Dirac, Thuật toán & Toán rời rạc, hoặc các bộ macro `.sty` riêng biệt).

### Quy chuẩn phân cấp 2 nhóm lệnh lớn trong mỗi thư viện
Mỗi thư viện LaTeX bắt buộc tổ chức các nhóm lệnh hiện tại nằm gọn bên trong **2 nhóm lệnh lớn** (không loại bỏ các nhóm lệnh chuyên đề hiện có):
1. **Nhóm 1 — Lệnh để người dùng cuối sử dụng (`public`)**: Chứa toàn bộ các nhóm lệnh chuyên đề hướng tới người dùng soạn thảo tài liệu (ví dụ: Đại số & Biểu thức, Giải tích & Vi tích phân, Đại số tuyến tính & Ma trận, Tập hợp & Logic toán học, Xác suất & Thống kê, Môi trường & Cấu trúc, v.v.).
2. **Nhóm 2 — Lệnh ngầm, được định nghĩa trong gói (`internal`)**: Chứa các nhóm lệnh nội bộ, lệnh lõi hoặc macro phụ trợ được định nghĩa bên trong gói để phục vụ các lệnh người dùng cuối (ví dụ: `\genfrac`, `\operatorname`, `\boldsymbol`, `\middle`, `\qdiracWrap`, `\algoWrap`, `\colon`, `\pmod`, v.v.).

### Quy chuẩn dữ liệu cho mỗi thư viện
- Mỗi thư viện là một thực thể `LatexLibrary` độc lập gồm:
  - `id`: Định danh duy nhất (slug).
  - `name`: Tên hiển thị của thư viện.
  - `packageTag`: Tên gói hoặc tệp macro đại diện (ví dụ `math-core.sty`).
  - `description`: Mô tả ngắn gọn phạm vi của thư viện.
  - `macros`: Từ điển macro KaTeX (`Record<string, string>`) riêng của thư viện đó, đảm bảo khi biên dịch công thức không bị xung đột giữa các thư viện khác nhau.
  - `majorGroups`: Mảng gồm **2 nhóm lệnh lớn** (`LatexMajorGroup[]`), trong mỗi nhóm lớn chứa mảng `groups` (`LatexGroup[]`) là các nhóm lệnh chuyên đề hiện tại.
- **Quy tắc UI đa thư viện & phân cấp**:
  - Người dùng có thể chuyển đổi qua lại giữa các thư viện ngay tại **LibrarySwitcher** ở đầu thanh sidebar bên trái hoặc từ trang tổng quan thư viện.
  - Breadcrumb ở thanh tiêu đề trên cùng luôn phản ánh đúng ngữ cảnh hiện tại: `<Tên thư viện> / <Nhóm lớn> / <Nhóm lệnh> / <Tên lệnh>`.
  - **Trạng thái nhóm lệnh (Sidebar)**: Cả 2 nhóm lệnh lớn lẫn các nhóm lệnh con bên trong **luôn mặc định đóng** khi khởi tạo hoặc khi vừa chuyển sang thư viện khác; chỉ mở ra khi người dùng bấm vào nhóm hoặc khi đang lọc theo từ khóa tìm kiếm.
  - Khi bấm vào một lệnh cụ thể, màn hình chính hiển thị đầy đủ 5 phần:
    1. Định nghĩa lệnh (Macro definition).
    2. Các gói và lệnh phụ thuộc (có liên kết nhảy nhanh nếu lệnh thuộc cùng thư viện, kể cả nhảy từ lệnh người dùng cuối sang lệnh ngầm trong gói).
    3. Cú pháp sử dụng và bảng tham số.
    4. Ví dụ code minh họa (có highlight cú pháp LaTeX, nút sao chép và chế độ chỉnh sửa thử trực tiếp).
    5. Kết quả công thức được render bằng KaTeX sử dụng đúng bộ `macros` của thư viện đang chọn.

---

## 2. Cấu trúc Modular (Tách file độc lập để dễ quản lý & debug)

Codebase được tổ chức theo nguyên tắc **tách biệt trách nhiệm (Separation of Concerns)**, mỗi thư mục và tệp tin đảm nhận một vai trò độc lập:

```text
src/
├── types/
│   └── latex.ts                  # Định nghĩa interface/type (LatexLibrary, LatexMajorGroup, LatexGroup, LatexCommand)
├── utils/
│   ├── latexHighlighter.ts       # Bộ tách token & loại bỏ comment LaTeX (pure functions, không phụ thuộc React)
│   └── katexRenderer.ts          # Hàm render KaTeX nhận chuỗi LaTeX + bộ macros riêng của thư viện
├── hooks/
│   ├── useLibraryExplorer.ts     # Quản lý trạng thái thư viện đang chọn, nhóm lớn/nhóm con đang mở, lệnh đang xem, tìm kiếm
│   └── useTheme.ts               # Quản lý chế độ sáng/tối (.dark class trên documentElement)
├── data/
│   └── libraries/
│       ├── index.ts              # Registry tập hợp tất cả thư viện & hàm tra cứu (lookup helpers)
│       ├── mathCore.ts           # Dữ liệu thư viện 1: Toán học tổng quát (math-core.sty)
│       ├── quantumDirac.ts       # Dữ liệu thư viện 2: Cơ học lượng tử & Dirac (quantum-dirac.sty)
│       └── algorithmDiscrete.ts  # Dữ liệu thư viện 3: Thuật toán & Toán rời rạc (algo-discrete.sty)
└── components/
    ├── layout/
    │   └── TopBar.tsx            # Thanh ngữ cảnh phía trên (breadcrumb 4 cấp, menu mobile, nút đổi theme)
    ├── sidebar/
    │   ├── LibrarySwitcher.tsx   # Bộ chọn chuyển đổi giữa nhiều thư viện LaTeX
    │   └── Sidebar.tsx           # Thanh sidebar bên trái (tìm kiếm + cây 2 cấp Nhóm lớn -> Nhóm lệnh đóng/mở)
    ├── detail/
    │   └── CommandDetail.tsx     # Giao diện chi tiết 5 phần của một lệnh LaTeX
    ├── overview/
    │   └── LibraryOverview.tsx   # Màn hình tổng quan thư viện theo 2 nhóm lệnh lớn & chuyển nhanh thư viện
    └── ui/
        ├── LatexCodeBlock.tsx    # Khối hiển thị code có highlight cú pháp LaTeX & nút sao chép
        └── MathRenderer.tsx      # Khối render công thức toán học qua KaTeX kèm thông báo lỗi cú pháp
```

### Nguyên tắc bảo trì & mở rộng
1. **Luôn cập nhật `AGENTS.md` khi tạo lệnh mới**: Bất kỳ khi nào có **lệnh LaTeX mới** (hoặc nhóm lệnh / thư viện / module mới) được thêm vào codebase, bắt buộc phải cập nhật lại `AGENTS.md` (bao gồm danh mục lệnh theo 2 nhóm lớn của từng thư viện bên dưới, phần `macros` tương ứng và sơ đồ file nếu có thay đổi).
2. **Bảo toàn cấu trúc 2 nhóm lớn**: Khi thêm lệnh mới hoặc nhóm chuyên đề mới, phải đặt chúng vào đúng `Nhóm 1: Lệnh để người dùng cuối sử dụng` hoặc `Nhóm 2: Lệnh ngầm, được định nghĩa trong gói`, không xóa bỏ các nhóm chuyên đề hiện tại.
3. **Thêm thư viện mới**: Chỉ cần tạo một tệp mới trong `src/data/libraries/<tenThuVien>.ts` theo chuẩn `LatexLibrary` (đầy đủ 2 `majorGroups`) và đăng ký vào mảng `LATEX_LIBRARIES` trong `src/data/libraries/index.ts`. Không cần chỉnh sửa logic UI.
4. **Tách biệt Pure Logic và UI**: Các hàm tokenize (`latexHighlighter.ts`) và render KaTeX (`katexRenderer.ts`) không phụ thuộc DOM/React để có thể chạy kiểm thử trực tiếp bằng `tsx` hoặc node script khi debug.
5. **Giao diện tối giản**: Duy trì bố cục phẳng với đường kẻ mảnh (`1px`), không lồng card trong card, không dùng badge/pill thừa cho metadata, giữ độ tương phản chuẩn WCAG AA cho cả chế độ sáng và tối.

---

## 3. Danh mục lệnh hiện có (Cập nhật khi thêm lệnh mới)

### `mathCore.ts` (`math-core.sty` — Toán học tổng quát)
- **Nhóm 1: Lệnh để người dùng cuối sử dụng**
  - **Đại số & Biểu thức**: `\dfrac`, `\binom`, `\abs`, `\norm`, `\floor / \ceil`
  - **Giải tích & Vi tích phân**: `\dd`, `\dv / \dvn`, `\pdv / \pdvn`, `\eval`, `\Res`
  - **Đại số tuyến tính & Ma trận**: `\vect`, `\mat / \bmat`, `\tr / \rank`, `\inner`, `\tensor`
  - **Tập hợp & Logic toán học**: `\R, \N, \Z, \C, \Q`, `\set`, `\implies / \iff`, `\card`
  - **Xác suất & Thống kê**: `\Prob`, `\E`, `\Var / \Cov`, `\indep`
  - **Môi trường & Cấu trúc**: `aligned`, `cases`, `\boxed`, `\xrightarrow`
- **Nhóm 2: Lệnh ngầm, được định nghĩa trong gói**
  - **Lõi cấu trúc & toán tử**: `\genfrac`, `\operatorname`
  - **Lõi căn chỉnh & dấu co giãn**: `\boldsymbol`, `\middle`

### `quantumDirac.ts` (`quantum-dirac.sty` — Cơ học lượng tử & Dirac)
- **Nhóm 1: Lệnh để người dùng cuối sử dụng**
  - **Trạng thái & Ký hiệu Bra-Ket**: `\ket`, `\bra`, `\braket`, `\ketbra`
  - **Toán tử & Giao hoán tử**: `\op`, `\comm / \acomm`, `\mel`
  - **Thông tin & Mạch lượng tử**: `\bell`, `\density / \Tr`
- **Nhóm 2: Lệnh ngầm, được định nghĩa trong gói**
  - **Lõi ngoặc Dirac & mũ toán tử**: `\qdiracWrap`, `\hat`

### `algorithmDiscrete.ts` (`algo-discrete.sty` — Thuật toán & Toán rời rạc)
- **Nhóm 1: Lệnh để người dùng cuối sử dụng**
  - **Độ phức tạp tiệm cận**: `\BigO`, `\ThetaBound / \OmegaBound`, `\poly`
  - **Hàm & Ánh xạ**: `\maps`, `\restrict / \idmap`
  - **Số học & Tổ hợp rời rạc**: `\stirling`, `\modcong`, `\floorfrac`
- **Nhóm 2: Lệnh ngầm, được định nghĩa trong gói**
  - **Lõi ký hiệu tiệm cận & số học**: `\algoWrap`, `\colon`, `\pmod`
