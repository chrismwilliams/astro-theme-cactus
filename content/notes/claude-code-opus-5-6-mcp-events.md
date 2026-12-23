---
title: "Claude Code: Opus 5.6 mặc định, MCP subscribe sự kiện"
description: "Tóm tắt các thay đổi đáng chú ý của Claude Code gần đây: Opus 5.6 và Sonnet 5.6 thành mặc định, MCP gửi sự kiện, /code-review --stack và sandbox mở cổng localhost."
publishDate: "2026-12-23T09:00:00+07:00"
---

Mấy bản Claude Code gần đây (2.1.349 → 2.1.354) có vài thay đổi đáng để ý nếu bạn dùng nó hằng ngày:

- **Opus 5.6 và Sonnet 5.6** (`claude-opus-5-6`, `claude-sonnet-5-6`) trở thành model mặc định trên phần lớn gói và nhà cung cấp.
- **MCP server gửi được sự kiện**: Claude Code có thể đăng ký nhận sự kiện từ MCP server (beta, opt-in trên Pro, Max và Ultra), thay vì chỉ gọi tool rồi chờ kết quả.
- **`/code-review --stack`**: review một nhánh cùng các nhánh nó xếp chồng lên trong một lần chạy, kết quả nhóm theo nhánh.
- **`sandbox.network.allowLocalPorts`**: cho lệnh chạy trong sandbox trên macOS kết nối tới đúng những cổng localhost bạn liệt kê.

**Đáng chú ý cho dev:** nếu bạn chạy agent trong sandbox mà cần gọi dev server local, giờ có thể mở đúng cổng cần thiết thay vì tắt cả sandbox. Còn MCP event mở đường cho agent phản ứng theo sự kiện (CI xong, có ticket mới…) thay vì phải poll.

Nguồn: [CHANGELOG của Claude Code](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)
