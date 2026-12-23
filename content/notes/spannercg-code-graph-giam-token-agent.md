---
title: "SpannerCG: code graph qua MCP để agent bớt tốn token"
description: "Google Cloud công bố SpannerCG (19/12/2026): công cụ mã nguồn mở lập chỉ mục code thành đồ thị, nối với Claude Code, Antigravity và Codex qua MCP."
publishDate: "2026-12-23T09:20:00+07:00"
---

Ngày 19/12/2026, Google Cloud giới thiệu **SpannerCG (Spanner code graph)**: một công cụ mã nguồn mở biến codebase thành **đồ thị code** (hàm, lớp, quan hệ gọi nhau), rồi cho coding agent truy vấn qua **MCP**.

- Nối được với **Claude Code, Google Antigravity và OpenAI Codex**.
- File mã nguồn ở lại máy bạn; chỉ metadata của đồ thị được lưu vào một instance Spanner riêng.
- Cài bằng CLI npm `@google-cloud/spannercg`, kèm plugin cho từng agent. Muốn thử miễn phí thì có bản chạy local (Spanner Omni Developer edition, 90 ngày).
- Repo dùng giấy phép MIT, phát triển từ dự án CodeGraph.
- Google tự báo cáo giảm tới **50% token** và **65% số lần gọi tool** trong A/B test nội bộ. Đây là số của nhà cung cấp, mức tiết kiệm thật tuỳ từng codebase.

**Đáng chú ý cho dev:** phần lớn token của agent đi vào việc `grep` và đọc file để "hiểu" codebase. Cho agent một bản đồ quan hệ có sẵn là hướng giảm chi phí đáng thử với repo lớn. Dù vậy, nên tự đo trên repo của mình trước khi tin con số 50%.

Nguồn: [Google Cloud Blog](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner) · [Repo spannercg](https://github.com/cloudspannerecosystem/spannercg)
