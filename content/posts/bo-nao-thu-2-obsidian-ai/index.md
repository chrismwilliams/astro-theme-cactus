---
title: "Bộ não thứ 2 bằng Obsidian + AI: wiki tự viết hằng đêm"
description: "Bộ não thứ 2 bằng Obsidian và AI: tài liệu gốc để nguyên, AI tự viết wiki liên kết chéo, mỗi tối gom nhật ký và ghi chép của các bot, rồi tự soát lỗi."
publishDate: 2026-12-19
tags: [obsidian, second-brain, llm-wiki, ai-agent, claude, ghi-chu]
draft: false
coverImage:
  src: "./cover.png"
  alt: "Bộ não thứ 2 bằng Obsidian + AI: wiki tự viết hằng đêm"
---

Bạn đã từng thử dựng **bộ não thứ 2** bằng Obsidian chưa? Nếu giống mình, có lẽ bạn đã hào hứng được hai tuần, rồi thư mục ghi chú biến thành bãi rác: link gãy, trang viết dở, không ai dọn. Vấn đề không nằm ở công cụ. Vấn đề là **việc giữ cho wiki gọn gàng tốn công hơn việc ghi**.

Bài này kể cách mình giao hẳn việc đó cho AI: tài liệu gốc để nguyên, AI tự viết wiki liên kết chéo, mỗi tối 21:00 gom nhật ký của mình và ghi chép của 5 bot khác, rồi soát lỗi. Có cây thư mục, file luật chơi, mẫu nhật ký và cả chỗ wiki "bắt quả tang" các bot nói ngược nhau.

## TL;DR

- **Hai tầng tách bạch:** `raw/` và `Clippings/` là bản gốc, chỉ đọc; `wiki/` do AI viết và giữ.
- **Một file luật chơi** (`CLAUDE.md`) với **4 thao tác**: nạp, hỏi, gom daily, soát.
- **Mỗi tối 21:00** AI gom nhật ký của chủ và bộ nhớ của mọi bot (chỉ đọc), viết một trang nguồn có ngày, cập nhật danh sách "Đang chờ chủ quyết".
- **Soát chỉ báo cáo, không tự sửa:** link gãy, trang mồ côi, trang tạm quá 14 ngày, thiếu frontmatter, mâu thuẫn.
- **Bài học lớn nhất:** wiki làm lộ ra chỗ các bot ghi nhớ mâu thuẫn nhau, thứ mà nhìn từng bot riêng lẻ không thấy.

## Bộ não thứ 2 là gì, và vì sao nó hay chết yểu

"Bộ não thứ 2" (second brain) là nơi bạn ghi lại ý tưởng, tài liệu, bài học ra ngoài đầu, để sau này tìm lại và nối các ý với nhau. [Obsidian](https://obsidian.md) là công cụ phổ biến cho việc này vì nó lưu tệp Markdown ngay trên máy và có liên kết `[[...]]` giữa các trang. Ở Việt Nam, nhiều người biết khái niệm này qua các bài như [Vì sao ta cần Bộ não thứ hai](https://minivangettingaround.substack.com/p/ren-luyen-tu-duy-hieu-qua-hon-p2).

Ghi thì dễ. Sắp xếp và bảo trì (tạo trang, nối link, sửa trang cũ khi có tin mới) mới là phần làm người ta bỏ cuộc. Với [công ty một người chạy bằng AI agent](/posts/cong-ty-mot-nguoi-ai-agent/) như mình, còn thêm cái khó: mỗi bot có bộ nhớ và danh sách việc riêng, không ai thấy bức tranh chung.

## LLM wiki: ý tưởng của Andrej Karpathy

Ý tưởng mình dựa vào là **LLM wiki**, do Andrej Karpathy gợi ý ([ghi chú gốc của Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)). Tinh thần rất gọn:

1. **Tài liệu gốc để nguyên** trong một thư mục chỉ đọc.
2. **AI đọc rồi viết wiki:** mỗi tài liệu một trang tóm tắt; người, sản phẩm, khái niệm có trang riêng, nối link chéo.
3. **Có mục lục và nhật ký:** `index.md` và `log.md`.

Khác với RAG (mỗi lần hỏi lại tìm đoạn liên quan trong tài liệu gốc), ở đây **kiến thức được tổng hợp một lần rồi giữ lại**, và mâu thuẫn được ghi rõ ngay lúc nạp.

### Cây thư mục của vault

Cấu trúc mình dùng thật:

```text
bo-nao-thu-2/
├── CLAUDE.md          ← luật chơi cho AI
├── HOME.md            ← trang chủ: mở Obsidian là thấy
├── raw/               ← tài liệu gốc — CHỈ ĐỌC
├── Clippings/         ← bài cắt từ web (Web Clipper) — CHỈ ĐỌC
├── daily/             ← nhật ký hằng ngày (YYYY-MM-DD.md) — chủ viết
├── templates/         ← mẫu trang: daily, source, entity, concept, analysis
└── wiki/              ← AI viết và giữ
    ├── index.md       ← mục lục mọi trang
    ├── log.md         ← nhật ký thay đổi, chỉ ghi thêm
    ├── overview.md    ← bức tranh tổng + "Đang chờ chủ quyết"
    ├── wiki.base      ← bảng tổng hợp (Obsidian Bases)
    ├── sources/       ← mỗi tài liệu gốc một trang tóm tắt
    ├── entities/      ← người, tổ chức, sản phẩm, dự án, bot
    ├── concepts/      ← ý tưởng, phương pháp
    └── analysis/      ← câu trả lời đáng giữ lại
```

Bài web vào `Clippings/` bằng [Obsidian Web Clipper](https://obsidian.md/clipper). Sau hơn một tuần, wiki có khoảng 27 trang (4 nguồn, 15 thực thể).

## File luật chơi CLAUDE.md: 4 thao tác cho AI

AI không nhớ gì giữa các phiên, nên luật phải nằm trong một file `CLAUDE.md` ở gốc vault, AI đọc đầu mỗi phiên. Đoạn cốt lõi:

```markdown
**Quy tắc:** Claude chỉ ghi vào `wiki/`. `raw/` và `Clippings/` là bản gốc, không sửa.
Trong `daily/`, Claude **chỉ được đánh dấu** mục đã nạp
(thêm `✅ → [[trang]]` cuối dòng), không sửa chữ của chủ.

## Quy ước trang
- Mọi trang wiki có frontmatter: title, type, tags, sources, created, updated.
- Số liệu, ngày tháng, lời trích: **chép nguyên văn**, không diễn đạt lại.
- Tài liệu mới mâu thuẫn trang cũ: **ghi rõ mâu thuẫn**, không lặng lẽ viết đè.
```

Sau đó là 4 thao tác, mỗi thao tác ứng với một câu mình nói:

| Câu nói | Thao tác | AI làm gì |
|---|---|---|
| "nạp tài liệu mới" | Nạp | Đọc `raw/`, viết trang `sources/`, cập nhật `entities/`, `concepts/`, `index`, `overview`, ghi `log` |
| "hỏi: …" | Hỏi | Đọc `index.md` → các trang liên quan → trả lời **kèm link trang nguồn** |
| "gom daily" | Gom | Gom mục chưa đánh dấu trong nhật ký và ghi chép mới của các bot |
| "kiểm tra wiki" | Soát | Báo link gãy, trang mồ côi, trang tạm cũ, mâu thuẫn |

:::tip
Luật **"ghi rõ mâu thuẫn, không viết đè"** đáng giá nhất. Thiếu nó, AI lặng lẽ thay tin cũ bằng tin mới và bạn mất dấu vết từng có hai phiên bản sự thật.
:::

Bài học: viết luật thành **thao tác có tên**. "Gom daily" là lệnh AI làm được từng bước; "hãy giữ wiki gọn" thì không.

## Daily notes trong Obsidian: chỗ duy nhất mình phải viết

Mình chỉ viết ở một chỗ: nhật ký hôm nay. Plugin [Daily notes](https://help.obsidian.md/plugins/daily-notes) tạo file trong `daily/` theo mẫu và tự mở khi khởi động Obsidian:

```markdown
## 🎯 Hôm nay làm gì (tối đa 3)
- [ ]

## ⚡ Ghi nhanh
<!-- ý tưởng, việc chợt nhớ, link — Claude sẽ gom vào wiki -->
-

## 📚 Học được
-

## 🔁 Cuối ngày
- Làm được / Vướng / Ngày mai:
```

AI chỉ gom **Ghi nhanh** và **Học được**; mục gom xong được thêm `✅ → [[trang]]` cuối dòng. Thú thật: tuần đầu mình gần như không viết daily, ba lần gom liền đều "không có mục mới". Kiến thức thật nằm trong ghi chép của các bot, nên bước gom phải mở rộng ra ngoài nhật ký của người.

## Tự động gom mỗi tối 21:00: từ daily đến bộ nhớ của mọi bot

Đây là phần biến vault thành **bộ não thứ 2 cho cả công ty một người**. Bot giữ wiki tên **richard**; mỗi tối 21:00 một automation chạy gom rồi soát.

### Gom những gì

1. Các file `daily/` có mục chưa đánh dấu ✅.
2. **Mọi bot khác, chỉ đọc:** `SOUL.md`, `MEMORY.md`, `memory/` (gồm `journal/`), báo cáo và danh sách việc (item).
3. Chỉ phần **mới kể từ lần gom trước** (mốc lấy từ `log.md`).

Lần gom đầu có 3 bot, lần ba đã 5 (javis, alex, sanh, navie, mousy).

### Viết ra những gì

- **Một trang nguồn có ngày** `sources/gom-bot-YYYY-MM-DD.md`: bot mới, việc đã xong, bảng việc đang mở, quyết định mới của chủ, và **mâu thuẫn ghi nhận (chưa sửa)**.
- **Cập nhật trang bot và trang dự án** trong `entities/`.
- **Danh sách "Đang chờ chủ quyết"** trong `overview.md`, để sáng ra biết việc nào đang kẹt vì mình. Ví dụ (viết lại chung chung): "nghe thử tập video trước khi đăng", "bấm yêu cầu lập chỉ mục cho URL mới".
- Một dòng trong `log.md`: `## [YYYY-MM-DD] gom | daily ... + bot ...`.

:::important
Gom là **chỉ đọc**. richard không sửa bộ nhớ bot khác; thấy dòng sai thì ghi vào wiki như một mâu thuẫn.
:::

### Rồi soát, nhưng chỉ báo cáo

Sau khi gom, richard soát và **không tự sửa**:

- Link `[[...]]` trỏ tới trang chưa có.
- Trang mồ côi: không trang nào trỏ tới.
- Trang tạm (`status: stub`) quá 14 ngày chưa thêm nội dung.
- Trang thiếu frontmatter hoặc chưa có trong `index.md`.
- Mâu thuẫn giữa các trang.

Kết quả thật một lần soát: link gãy 0, trang mồ côi 0, hai trang hệ thống thiếu frontmatter (bỏ qua có chủ đích), một bài nháp chưa có trong mục lục, 3 trang tạm đã 7 ngày. Vì sao chỉ báo cáo? Vì AI tự sửa mâu thuẫn nghĩa là AI tự chọn đâu là sự thật.

## Obsidian Bases: bảng tổng hợp không cần plugin

[Obsidian Bases](https://help.obsidian.md/bases) tạo bảng từ frontmatter. Vì mọi trang có `type`, `status`, `tags`, `updated`, một file `wiki.base` nhỏ cho ba góc nhìn (tất cả trang, trang tạm, dự án). Góc "trang tạm":

```yaml
filters:
  and:
    - file.inFolder("wiki")
    - file.ext == "md"
views:
  - type: table
    name: Trang tạm (stub)
    filters:
      or:
        - status == "stub"
        - tags.contains("stub")
```

Bài học: **frontmatter đều đặn là điều kiện để có bảng miễn phí**, nên luật bắt AI dùng mẫu trong `templates/`.

## Bài học sau hơn một tuần chạy thật

### 1. Bộ nhớ các bot mâu thuẫn nhau, và wiki làm lộ ra

Bất ngờ lớn nhất. Mỗi bot nhìn riêng thì hợp lý, đặt cạnh nhau thì lộ ngay:

- Mình đặt trần **tối đa 4 worker nặng** cùng lúc cho mọi bot. Cùng ngày đó, việc của một bot ghi "máy đang có 5 worker nặng".
- Một bot giữ dòng cũ "cấm điều khiển giao diện tuyệt đối" ngay cạnh dòng mới cho phép điều khiển ở chế độ nền, nên có thể làm theo bất kỳ dòng nào.

Không có wiki, các mâu thuẫn này chỉ lộ ra khi đã gây sự cố.

### 2. Ngày tháng của bot bị trôi

Lần gom đầu, bộ nhớ hai bot ghi ngày **hôm sau** cho việc xảy ra hôm nay. richard ghi đó là mâu thuẫn và lấy mốc thời gian theo `log.md` của wiki, không tin ngày trong bộ nhớ bot.

### 3. Không bao giờ chép bí mật, kể cả email

Bộ nhớ bot có lúc chứa email tài khoản hay định danh. Luật ghi thẳng: **không chép khoá, token, mật khẩu**, và trang gom ghi rõ "không chép email hay định danh tài khoản trong bộ nhớ bot".

### 4. Khi đăng ra ngoài, phải ẩn danh thêm một lớp

Bài này viết từ chính wiki đó, nhưng wiki nội bộ có tên dự án và quyết định kinh doanh. Blog có luật riêng: không tên dự án, không ID; tên bot thì được. Wiki giữ sự thật đầy đủ, blog chỉ lấy phần **chia sẻ được**.

### 5. Người vẫn phải là người quyết

Danh sách "Đang chờ chủ quyết" chỉ ngắn lại khi mình thật sự quyết. Bộ não thứ 2 không quyết hộ, nó chỉ làm việc chưa quyết không bị quên.

## Câu hỏi thường gặp

### Bộ não thứ 2 là gì?
Bộ não thứ 2 là hệ thống ghi chép bên ngoài đầu, nơi bạn lưu ý tưởng, tài liệu và bài học để tìm lại và nối với nhau. Với LLM wiki, phần sắp xếp và bảo trì do AI làm: bạn chỉ thả tài liệu và ghi nhanh, AI tóm tắt, tạo trang và nối link.

### Obsidian có miễn phí không?
Obsidian miễn phí cho mục đích cá nhân, lưu tệp Markdown ngay trên máy. Đồng bộ giữa thiết bị (Obsidian Sync) là gói trả phí, xem trên [obsidian.md](https://obsidian.md). Vault trong bài chỉ dùng tính năng lõi: Daily notes, Templates, Bases, Graph view.

### LLM wiki khác gì RAG?
RAG tìm đoạn liên quan trong tài liệu gốc mỗi lần hỏi. LLM wiki tổng hợp kiến thức một lần thành trang có liên kết, ghi rõ mâu thuẫn, rồi giữ lại, nên lần sau AI đọc trang đã tổng hợp, nhanh và nhất quán hơn.

### Cho AI đọc ghi chú có an toàn không?
An toàn nếu luật rõ: bản gốc và bộ nhớ bot chỉ đọc, AI chỉ ghi vào một thư mục, không chép khoá, token, mật khẩu hay email. Soát chỉ báo cáo, không tự sửa, để bạn giữ quyền quyết đâu là sự thật.

## Kết

Một **bộ não thứ 2 bằng Obsidian + AI** sống được lâu nhờ ba điều:

1. **Tách bản gốc và wiki**: bản gốc chỉ đọc, AI chỉ ghi vào `wiki/`.
2. **Luật chơi thành thao tác có tên**: nạp, hỏi, gom daily, soát.
3. **Tự động gom mỗi tối và soát chỉ báo cáo**, để mâu thuẫn hiện ra thay vì bị viết đè.

Mới bắt đầu thì thử với file `CLAUDE.md` và mẫu daily ở trên. Bài liên quan: [quy trình code nhiều AI agent](/posts/quy-trinh-code-nhieu-ai-agent/) và [dựng VM macOS bằng Tart để AI agent test app an toàn](/posts/vm-macos-tart-ai-agent-test-app/). Bạn đang giữ bộ não thứ hai theo cách nào? Để lại bình luận, mình rất muốn đọc.
