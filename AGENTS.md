# Project Rules: España

Tuyệt đối tuân thủ toàn bộ các quy tắc sau khi viết code cho dự án này:

## 1. Công nghệ & Layout (HTML / CSS / Bootstrap)
- Code giao diện bằng **HTML thuần, CSS thuần và Bootstrap**.
- Ưu tiên dùng hệ thống grid của Bootstrap (`container`, `row`, `col-*`) để chia layout.
- Cột Bootstrap **CHỈ được dùng `col` có số rõ ràng** (`col-1` đến `col-12`, `col-sm-1`..`12`, `col-md-1`..`12`, `col-lg-1`..`12`, `col-xl-1`..`12`, `col-xxl-1`..`12`). Tuyệt đối **KHÔNG dùng `col-auto`**, `col-*-auto`, hay `col` / `col-*` không có số.
- Tuyệt đối **KHÔNG dùng các utility class padding/margin của Bootstrap** (`p-*`, `pt-*`, `pb-*`, `ps-*`, `pe-*`, `px-*`, `py-*`, `m-*`, `mt-*`, `mb-*`, `ms-*`, `me-*`, `mx-*`, `my-*`, kể cả các biến thể responsive `*-sm-*`, `*-md-*`, `*-lg-*`, `*-xl-*`, `*-xxl-*`). Toàn bộ `margin` và `padding` phải tự khai báo trong CSS.
- Trong CSS **CHỈ dùng đơn vị `rem`** (tuyệt đối **KHÔNG dùng `px`**; quy đổi chuẩn `1rem = 16px`, kết hợp `%`, `vw`/`cqi`, `em` khi cần tỷ lệ tương đối).
- Đảm bảo **KHÔNG có dead CSS**: mọi selector, class, biến CSS (`--*`) và `@keyframes` trong CSS phải thực sự được dùng trong HTML/CSS/JS; khi sửa hoặc bỏ phần tử HTML phải dọn sạch toàn bộ rule CSS thừa tương ứng.

## 2. Thẻ HTML
- Tuyệt đối **KHÔNG dùng thẻ `<p>`** trong HTML (dùng `<div>` hoặc thẻ ngữ nghĩa phù hợp khác cho nội dung văn bản).

## 3. Quy tắc xử lý hình ảnh (`<img>`)
- Tuyệt đối **KHÔNG set ảnh nền bằng CSS** (`background-image`, `background: url(...)`). Mọi ảnh nền, banner, họa tiết hình ảnh phải đặt trực tiếp bằng thẻ `<img>` trong HTML.
- Tuyệt đối **KHÔNG dùng `object-fit` / `object-position`** (và các class `object-*`).
- Tuyệt đối **KHÔNG dùng `aspect-ratio`** (và các class `ratio` / `aspect-*`).
- Tuyệt đối **KHÔNG dùng `position: absolute`** cho ảnh.
- Tuyệt đối **KHÔNG ăn gian/lách luật** bằng cách bọc `<img>` trong một thẻ wrapper rồi đặt `position: absolute` lên thẻ bọc hoặc lên ảnh.

## 4. JavaScript
- Toàn bộ logic JavaScript phải viết bằng **jQuery**.
