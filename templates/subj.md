<%*
const folder = tp.file.folder(true).split["/"](0);
const mon = (await tp.system.prompt("Mã môn (vd: ce224)", folder)) || folder;
const m = tp.file.title.match(/^C(\d+)/i);
const n = Number(m ? m[1] : await tp.system.prompt("Số chương")) || 1;
const ten = (await tp.system.prompt("Tên chương")) || "";
const prev = n > 1 ? `Trước: [[${mon}/note/C${n - 1}-N]] ·` : "";
_%>
---
tags:
- <% mon %>
- ghi-chu-mon-hoc
cap-nhat: <% tp.date.now("YYYY-MM-DD") %>
---

# Tổng hợp kiến thức cần ghi nhớ: Chương <% n %> - <% ten %> (C<% n %>.pdf)

> <% prev %>Tiếp theo: [[<% mon %>/note/C<% n + 1 %>-N]] · PDF: [C<% n %>.pdf](../pdf/C<% n %>.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: <% tp.file.cursor(1) %> → <% tp.file.cursor(2) %> → <% tp.file.cursor(3) %>
- Điểm quan trọng nhất: <% tp.file.cursor(4) %>

---

## 1. <% tp.file.cursor(5) %> (slide/trang <% tp.file.cursor(6) %>)

- Khái niệm <% tp.file.cursor(7) %>: <% tp.file.cursor(8) %> | CRITICAL | > <% tp.file.cursor(9) %>
- Phân loại / Thành phần:
  - <% tp.file.cursor(10) %>: <% tp.file.cursor(11) %>
  - <% tp.file.cursor(12) %>: <% tp.file.cursor(13) %>
- So sánh: <% tp.file.cursor(14) %>
- | FORMULAR | > `<% tp.file.cursor(15) %>`

```ascii
<% tp.file.cursor(16) %>
```

Tham khảo thêm: <% tp.file.cursor(17) %>

<!-- RMB
<% tp.file.cursor(18) %>
-->

---

## Câu hỏi tự kiểm tra

- [ ] <% tp.file.cursor(19) %>

## Chỗ chưa hiểu / cần hỏi lại

- [ ] <% tp.file.cursor(20) %>
