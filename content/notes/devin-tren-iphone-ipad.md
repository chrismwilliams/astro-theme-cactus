---
title: "Devin lên iPhone/iPad: duyệt và merge PR từ điện thoại"
description: "Cognition đưa coding agent Devin lên App Store (22/12/2026): giao việc, nhận thông báo khi agent cần người và merge PR ngay trên điện thoại."
publishDate: "2026-12-23T09:30:00+07:00"
---

Theo TechCrunch (22/12/2026), Cognition đã đưa app **Devin** cho iPhone và iPad lên App Store, sau giai đoạn beta có waitlist từ cuối tháng 9.

- Giao việc cho Devin từ điện thoại; agent chạy trên cloud nên vẫn làm tiếp khi bạn đóng app.
- Khi cần người, Devin gửi **push notification**. Các việc chờ bạn nằm trong mục "Needs", có kèm PR.
- **Review và merge PR** ngay trên điện thoại, có cả phiên nói chuyện bằng giọng nói.
- App tải miễn phí. Gói trong app là Pro $25.99/tháng và Max $259.99/tháng, cao hơn giá web một chút.

Cũng trong tháng này, Cognition công bố [mua lại Zellic và V12](https://cognition.com/blog/zellic-joining-cognition) (một công ty nghiên cứu bảo mật và hệ thống bảo mật tự động của họ) để làm mạnh mảng Devin Security.

**Đáng chú ý cho dev:** vai trò của người đang chuyển từ "ngồi code" sang "duyệt việc agent làm", và giờ việc duyệt cũng làm được trên điện thoại. Merge từ màn hình nhỏ rất tiện, nhưng cũng dễ bấm qua loa. Nếu bật luồng này, hãy giữ branch protection và CI bắt buộc, đừng để điện thoại thành đường tắt bỏ qua review.

Nguồn: [TechCrunch](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/)
