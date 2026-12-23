---
title: "Sakana Code: coding agent mã nguồn mở viết bằng Rust"
description: "Sakana AI ra mắt Sakana Code ngày 15/12/2026: coding agent mã nguồn mở, lõi Rust và CLI theo giấy phép Apache 2.0, tối ưu cho model Fugu."
publishDate: "2026-12-23T09:10:00+07:00"
---

Ngày 15/12/2026, Sakana AI ra mắt **Sakana Code**, một coding agent mã nguồn mở, cùng lúc với model điều phối **Fugu Max v2** (model mặc định của agent).

- Lõi engine viết bằng **Rust**, không phụ thuộc giao diện; **lõi và CLI theo giấy phép Apache 2.0**.
- Thay được gần như mọi phần bằng plugin: vòng điều khiển, bộ tool, middleware, giao diện. System prompt đọc và sửa được; middleware tự viết có thể chạy bằng WebAssembly.
- Có 3 chế độ quyền: Read Only, Workspace Write (mặc định) và Full Access. Lệnh shell mặc định chạy trong sandbox.
- CLI chạy trên macOS và Linux; app desktop chỉ có cho macOS. Chưa hỗ trợ Windows.
- App và CLI miễn phí, bạn trả tiền theo lượng dùng model.

**Đáng chú ý cho dev:** đây là thêm một coding agent mở mà bạn đọc được system prompt và tự chèn middleware. Rất hợp để học cách một agent được dựng lên, hoặc để tự thêm lớp kiểm soát quyền riêng. Repo tự nhận lõi và CLI vẫn là "experimental", nên khoan dùng cho việc quan trọng.

Nguồn: [Bài công bố của Sakana AI](https://sakana.ai/sakana-code-release/) · [Repo SakanaCode trên GitHub](https://github.com/SakanaAI/SakanaCode)
