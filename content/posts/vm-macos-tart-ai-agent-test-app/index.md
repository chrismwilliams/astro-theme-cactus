---
title: "Dựng VM macOS bằng Tart để AI agent test app an toàn"
description: "Dựng VM macOS bằng Tart để AI agent test app desktop an toàn: vì sao không test trên máy thật, ảnh gốc 88 GB, clone mỗi lần test, VNC và bài học dung lượng."
publishDate: 2026-12-12
tags: [ai-agent, macos, tart, virtualization, qa, devsecops]
draft: false
coverImage:
  src: "./cover.png"
  alt: "Dựng VM macOS bằng Tart để AI agent test app an toàn"
---

Cho AI agent test app desktop nghe thì tiện: nó tự mở app, tự bấm, tự chụp màn hình, tự viết báo cáo. Nhưng nếu nó làm trên **máy thật của bạn** thì mọi cú click, mọi phím tắt, mọi script đều chạm vào dữ liệu thật.

Bài này kể lại cách mình **dựng VM macOS bằng Tart** để các agent test một app macOS (một ứng dụng desktop dọn ổ đĩa) mà không đụng tới máy thật. Bài có hai sự cố thật đã đẩy mình tới quyết định này, lý do không dùng container của Apple, cách Tart hoạt động, các con số đo được, mẹo VNC, một bài học về dung lượng ổ đĩa, và luật mình đang áp dụng.

## TL;DR

- **Không cho agent test app trên máy thật.** Một worker từng gửi nhầm Cmd-R vào trình duyệt; một script "chỉ cho VM" từng chạy trên máy thật.
- **Container của Apple chỉ chạy Linux**, app SwiftUI cần macOS, nên chọn **Tart**.
- **Một ảnh gốc ~88 GB, mỗi lần test clone một bản sạch**, boot khoảng 46 giây, tối đa 2 VM macOS cùng lúc.
- **Chốt chặn phải nằm trong code**, không chỉ trong lời dặn.
- **Xoá cache ảnh 87 GB chỉ lấy lại ~1 GB** vì APFS chia sẻ block giữa ảnh gốc và cache.

## Vì sao không để AI agent test trên máy thật

Mình vận hành một [công ty một người với vài AI agent](/posts/cong-ty-mot-nguoi-ai-agent/). Mỗi PR có giao diện đều được test tay trong lần review đầu, như mình kể ở bài về [quy trình code nhiều AI agent](/posts/quy-trinh-code-nhieu-ai-agent/). Với web thì dễ: agent mở trình duyệt riêng. Với app macOS native thì khó hơn nhiều.

### Sự cố 1: Cmd-R lạc vào trình duyệt

Lúc đầu, một worker test giao diện bằng cách điều khiển màn hình thật. Nó **gửi một phím Cmd-R vào trình duyệt mình đang mở**, thay vì vào app cần test. Không mất gì, nhưng đó là tín hiệu rõ ràng: agent không biết cửa sổ nào đang được focus như người.

Sau sự cố đó, mình cấm bot điều khiển giao diện trên máy thật. Ngoại lệ duy nhất là chế độ chạy nền, không gửi phím toàn cục.

### Sự cố 2: script tạo dữ liệu giả chạy nhầm trên máy thật

Để test tính năng dọn file, agent cần dữ liệu giả: app giả, cache giả, cấu hình giả. Script tạo dữ liệu (seed script) được viết để **chỉ chạy trong VM**. Ngay lần đầu, nó lại chạy trên máy thật:

- Tạo một **app giả trong `/Applications`**.
- **Ghi đè cấu hình git toàn cục** (tên và email commit).

Bot đã tự dọn sạch. Nhưng cách sửa thật sự là thêm một **chốt chặn trong code**: script tự kiểm tra xem mình có đang ở trong VM không, và từ chối chạy nếu không phải.

:::warning
Lời dặn "chỉ chạy trong VM" trong spec là **không đủ**. Agent có thể chạy nhầm terminal, nhầm thư mục, nhầm máy. Chốt chặn phải nằm **trong code**: kiểm tra môi trường và dừng ngay nếu sai.
:::

## Vì sao không dùng container của Apple

Câu hỏi đầu tiên của mình: Apple đã có [công cụ `container`](https://github.com/apple/container) chạy trên Apple Silicon, sao không dùng luôn?

Câu trả lời ngắn: **`container` chạy Linux bên trong**. Nó tạo các VM Linux nhẹ để chạy container image kiểu OCI. Rất hợp cho backend, CLI, dịch vụ web. Nhưng một app **SwiftUI** cần macOS thật: AppKit, Finder, quyền truy cập file, menu bar. Không có cái nào trong số đó tồn tại trong một guest Linux.

<div style="overflow-x:auto">

| Tiêu chí | Apple `container` | Tart |
|---|---|---|
| Hệ điều hành bên trong | Linux | **macOS** (và Linux) |
| Nền tảng ảo hoá | Virtualization.framework | Virtualization.framework |
| Hợp với | Dịch vụ, CLI, backend | **App macOS native**, CI cho Xcode |
| Chạy app SwiftUI | Không | Có |

</div>

Vậy nên mình chọn [Tart](https://tart.run).

## Tart hoạt động thế nào

Tart là công cụ dòng lệnh của Cirrus Labs, chạy VM trên Apple Silicon dựa trên [Virtualization.framework của Apple](https://developer.apple.com/documentation/virtualization). Đây cũng là framework mà `container` dùng, nhưng Tart dùng nó để chạy **macOS bên trong macOS**.

![Sơ đồ dựng VM macOS bằng Tart: một ảnh gốc, mỗi lần test clone một bản sạch](./so-do-vm-tart.svg)

### Ảnh gốc ~88 GB

Mình bắt đầu từ một ảnh macOS + Xcode có sẵn của Cirrus Labs (dòng [macos-image-templates](https://github.com/cirruslabs/macos-image-templates), bản macOS Tahoe kèm Xcode 26.3). Trên đó, agent cài thêm công cụ chung cho việc test, rồi lưu thành **một ảnh gốc** (golden base image). Ảnh này nặng khoảng **88 GB**.

### Clone copy-on-write cho mỗi lần test

Mỗi lần test, agent **clone** ảnh gốc ra một VM mới. Clone dùng copy-on-write của APFS: bản clone chia sẻ block với ảnh gốc, chỉ phần nào bị ghi mới tốn thêm chỗ. Vì vậy tạo clone gần như tức thì.

Quy trình một lần test:

```bash
# Tạo bản sạch từ ảnh gốc
tart clone <anh-goc> qa-run
# Boot không cần cửa sổ, VNC để điều khiển
tart run qa-run --no-graphics --vnc &
# ... cài app, tạo dữ liệu giả, test, chụp màn hình ...
tart stop qa-run
tart delete qa-run
```

Từ lúc chạy tới lúc VM sẵn sàng nhận lệnh: khoảng **46 giây**. Test xong là xoá. Lần sau lại bắt đầu từ một bản sạch, không có rác từ lần trước.

### Giới hạn 2 VM macOS mỗi máy

Giấy phép phần mềm của Apple cho phép chạy **tối đa 2 VM macOS cùng lúc** trên một máy Mac. Virtualization.framework cũng áp giới hạn này. Nên dù có nhiều agent, mình chỉ cho tối đa 2 phiên test app chạy song song. Các phiên khác xếp hàng.

:::note
Giới hạn 2 VM là lý do test tay app native phải được **phân mức theo rủi ro**. Không phải PR nào cũng đáng chiếm một trong hai suất VM.
:::

## Mẹo VNC: chụp màn hình và click trong VM

Để agent "thấy" app, nó cần ảnh chụp màn hình. Cách tự nhiên nhất là chạy lệnh `screencapture` bên trong VM. Nhưng khi VM chạy **headless** (không có cửa sổ hiển thị), lệnh đó không chụp được gì dùng được.

Cách mình dùng: bật **VNC** khi boot VM, rồi để agent kết nối VNC từ bên ngoài. Qua VNC, agent:

- Chụp màn hình của VM như một màn hình bình thường.
- Gửi click và phím vào **đúng VM**, không bao giờ vào máy thật. Có gửi nhầm Cmd-R thì cũng chỉ trúng một VM sắp bị xoá.

### Giới hạn: VNC đôi khi không nhận click

Phải nói thật: cách này chưa hoàn hảo. Ở một PR có màn hình mới, **VNC không nhận click** ở vài chỗ, nên agent không đi hết luồng giao diện được. Nó ghi lại trong báo cáo, và mình phải tự bấm thử màn hình đó.

Mỗi lần test tay trong VM tốn khoảng 30 tool call và 10–22 phút. Dù vậy, nó đã bắt được những lỗi mà test tự động bỏ sót, gồm cả lỗi chặn merge và lỗi trải nghiệm người dùng.


## Bài học dung lượng: xoá 87 GB, lấy lại 1 GB

Sau vài ngày, ổ đĩa máy mình bắt đầu chật. Agent dọn máy thấy **cache OCI của Tart nặng khoảng 87 GB** (bản ảnh đã kéo về) và xoá nó, kỳ vọng lấy lại gần đó.

Kết quả: ổ trống **chỉ tăng khoảng 1 GB**.

Lý do nằm ở APFS. Ảnh gốc được tạo bằng cách clone từ ảnh trong cache, nên hai bên **dùng chung block**. Xoá cache chỉ xoá một "tham chiếu"; block thật vẫn còn vì ảnh gốc đang dùng.

:::tip
Muốn biết thật sự tốn bao nhiêu, đừng cộng kích thước từng thư mục. Hãy xem **dung lượng trống của cả ổ** (`df -h /`) trước và sau khi xoá. Với clone APFS, "xoá 87 GB" không có nghĩa là "được 87 GB".
:::

Từ đó, luật dọn máy là: chỉ giữ **một ảnh gốc**, xoá clone ngay sau mỗi lần test, và tắt Screen Sharing khi không dùng.

## Biến VM thành recipe môi trường cho từng repo

Dựng VM một lần thì dễ. Khó là làm sao để **mọi worker** test app đều tự chạy trong VM, không cần ai nhắc.

Cách mình làm: đóng gói toàn bộ phần trên thành một **recipe môi trường** gắn với repo của app. Recipe mô tả:

1. Ảnh gốc nào để clone.
2. Cách boot (headless, bật VNC).
3. Cách đưa bản build và dữ liệu giả vào VM.
4. Cách thu ảnh chụp, log về thư mục bằng chứng của báo cáo.
5. Cách dừng và xoá clone.

Khi orchestrator giao việc test cho một worker trong repo đó, worker được chạy **bên trong** môi trường này. Script tạo dữ liệu giả vẫn giữ chốt kiểm tra "có đang ở trong VM không", như một lớp phòng thủ thứ hai nếu recipe bị bỏ qua.

## Luật đang dùng: kiểm tra theo rủi ro

Sau tất cả, đây là luật mình áp dụng cho test app native:

- **Test tay app macOS chỉ trong một bản clone VM mới.** Không bao giờ trên máy thật.
- **Chỉ PR có giao diện hoặc luồng người dùng** mới test tay, và test ngay trong lần review đầu.
- **PR xoá hoặc ghi đè dữ liệu** (như phần dọn file) là rủi ro cao: bắt buộc VM, dữ liệu giả, và kiểm tra kỹ nhất.
- **PR rủi ro thấp** (tài liệu, cấu hình, giao diện chỉ hiển thị): đọc diff và chạy test là đủ, không chiếm suất VM.
- Màn hình nào VNC không điều khiển được thì **ghi rõ trong báo cáo** để người thử tay.

## Câu hỏi thường gặp

### Tart có chạy được trên Mac Intel không?
Không. Tart dựa trên Virtualization.framework và chỉ chạy VM macOS trên máy **Apple Silicon**. Nếu bạn dùng Mac Intel, cần tìm giải pháp ảo hoá khác. Xem yêu cầu cụ thể trên trang chính thức [tart.run](https://tart.run) trước khi cài.

### Một máy Mac chạy được bao nhiêu VM macOS?
Tối đa **2 VM macOS cùng lúc** theo giấy phép của Apple. VM Linux thì không bị giới hạn này. Vì vậy nếu có nhiều agent cần test app macOS, bạn phải xếp hàng hoặc ưu tiên PR rủi ro cao.

### Clone VM có tốn thêm nhiều dung lượng không?
Ít, vì clone dùng copy-on-write của APFS: bản clone chia sẻ block với ảnh gốc, chỉ phần bị ghi mới tốn thêm. Cũng vì vậy, xoá một bản sao không giải phóng nhiều như con số hiển thị. Hãy đo bằng dung lượng trống của cả ổ.

### Có dùng container của Apple để test app macOS được không?
Không. Công cụ `container` của Apple chạy **Linux** bên trong, rất hợp cho dịch vụ và CLI. App macOS native như SwiftUI cần hệ điều hành macOS thật, nên cần một VM macOS, ví dụ dựng bằng Tart.

## Kết

Dựng VM macOS bằng Tart không chỉ để tiện. Nó là **ranh giới an toàn** giữa agent và máy thật của bạn:

1. **Mỗi lần test một bản clone sạch**, dùng xong là xoá.
2. **Chốt chặn nằm trong code**, không chỉ trong lời dặn.
3. **Kiểm tra theo rủi ro**, vì chỉ có 2 suất VM macOS mỗi máy.

Nếu bạn đang cho AI agent test app desktop, bạn cô lập nó bằng cách nào? Để lại bình luận nhé. Và nếu chưa đọc, hãy xem bài về [công ty một người với AI agent](/posts/cong-ty-mot-nguoi-ai-agent/) để biết bối cảnh của cả series.
