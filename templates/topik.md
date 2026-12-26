<%*
const chuDe = (await tp.system.prompt("Chủ đề (vd: politize)")) || "chu-de";
const nhom = (await tp.system.prompt("Tên nhóm (vd: Cấu trúc nhà nước)")) || "";
const tongQuan = (await tp.system.prompt("Ghi chú tổng quan")) || "";
const tagNhom = nhom.trim().toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-") || "chua-phan-nhom";
_%>
---
tags:
  - <% chuDe %>
  - <% tagNhom %>
cap-nhat: <% tp.date.now("YYYY-MM-DD") %>
---

# <% tp.file.title %>

> Thuộc: [[<% tongQuan %>]] · Nhóm: <% nhom %>

**Định nghĩa:** <% tp.file.cursor(1) %>

**Áp dụng cá nhân:** <% tp.file.cursor(2) %>

**Ví dụ:** <% tp.file.cursor(3) %>

**Hành động:** <% tp.file.cursor(4) %>

**Nguồn:** <% tp.file.cursor(5) %> (xem ngày <% tp.date.now("YYYY-MM-DD") %>)

## Liên kết

- Thành tố cùng nhóm: [[<% tp.file.cursor(6) %>]] · [[<% tp.file.cursor(7) %>]]
- Ánh xạ chi tiết: [[<% tp.file.cursor(8) %>]] (phân hệ <% tp.file.cursor(9) %>)
- Rủi ro liên quan: [[<% tp.file.cursor(10) %>]] (<% tp.file.cursor(11) %>)
- Hệ hình liên quan: [[<% tp.file.cursor(12) %>]] (<% tp.file.cursor(13) %>)
