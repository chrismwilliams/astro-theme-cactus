---
title: "Cloudflare Autonomous WAF: bắt tấn công qua hành vi"
description: "Cloudflare giới thiệu Autonomous WAF (22/12/2026): so traffic với baseline của từng zone mỗi ~10 phút, cảnh báo và đề xuất rule WAF; đang closed beta cho Enterprise."
publishDate: "2026-12-23T09:40:00+07:00"
---

Ngày 22/12/2026, Cloudflare giới thiệu **Autonomous WAF**. Thay vì soi từng request riêng lẻ, nó tìm **chuỗi hành vi bất thường**: khoảng mỗi 10 phút, nó so traffic gần đây của một zone với baseline của chính zone đó, bằng heuristic, một model ML nhỏ và LLM.

- Đang **closed beta cho khách Enterprise**, bật theo từng zone.
- Trong beta, nó **không chặn hay challenge request nào**. Nó chỉ cảnh báo và đề xuất một rule WAF; rule đó được chạy thử lại trên traffic 7 ngày trước, và bạn tự quyết có triển khai hay không.
- 65 giờ đầu beta: phân tích 17 zone, phát 30 cảnh báo, gom thành 15 phát hiện trên 4 zone. Cloudflare nói còn quá sớm để đưa ra tỉ lệ chính xác thực tế.
- Cùng ngày, Cloudflare đăng thêm bài về [cách phòng thủ trước tấn công dùng AI](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/).

**Đáng chú ý cho dev:** khi kẻ tấn công dùng AI agent, mỗi request có thể trông hoàn toàn bình thường; chỉ cả chuỗi mới lộ ra. Thiết kế "đề xuất rule, người duyệt" cũng là một mẫu hay cho mọi hệ thống có AI tham gia vận hành: AI phát hiện và soạn sẵn, người chịu trách nhiệm bấm nút.

Nguồn: [Cloudflare Blog](https://blog.cloudflare.com/autonomous-waf/)
