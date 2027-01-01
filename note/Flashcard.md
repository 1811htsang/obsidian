# Hướng dẫn viết Flashcard

Plugin Prismatica Recall cho phép viết flashcard trực tiếp trong ghi chú Obsidian. Plugin quét các ghi chú có tag phù hợp và tự động tạo thẻ từ nội dung.

## Điều kiện nhận diện ghi chú

Thêm tag `#flashcards` hoặc `#flashcards/<tên-bộ>` vào ghi chú:

```markdown
#flashcards/sinh-hoc
```

Tag con (ví dụ `sinh-hoc`) dùng để chọn bộ thẻ (deck) chứa các thẻ của ghi chú đó.

## Các loại flashcard

### 1. Basic (một chiều)

Cú pháp: `Câu hỏi::Câu trả lời`

```markdown
Thủ đô của Nhật Bản là gì?::Tokyo
```

Plugin tạo một thẻ: mặt trước là câu hỏi, mặt sau là câu trả lời.

### 2. Both ways (hai chiều)

Cú pháp: `Khái niệm:::Định nghĩa`

```markdown
Quang hợp:::Ánh sáng → đường + O₂
```

Plugin tạo hai thẻ, một thẻ theo mỗi chiều. Dạng này phù hợp với cặp khái niệm đối xứng.

### 3. Multi-line (nhiều dòng)

Đặt câu hỏi ở dòng đầu, dòng `?` ở giữa, đáp án ở dòng cuối:

```markdown
Ba màu cơ bản của ánh sáng là gì?
?
Đỏ, lục, lam
```

Dùng `??` thay cho `?` để tạo thẻ hai chiều.

### 4. Cloze (điền khuyết)

Bao nội dung cần ẩn bằng `{{c<số>::nội dung}}`:

```markdown
Nhân tế bào {{c1::lưu giữ}} {{c2::DNA}}.
```

Mỗi số `c` tạo một thẻ riêng, trong đó phần có số đó bị ẩn và các phần còn lại hiện ra.

Có thể thêm gợi ý sau `::` thứ hai:

```markdown
Nước sôi ở {{c1::100 °C::nhiệt độ}}.
```

### 5. Callout (khối trích dẫn)

Dùng callout với kiểu `flashcard`, `recall`, `quiz` hoặc `card`:

```markdown
> [!flashcard] Tàu Apollo 11 đổ bộ Mặt Trăng năm nào?
> 1969
```

Callout `> [!note]` thông thường vẫn có thể chứa thẻ dạng `Câu hỏi::Trả lời`.

## Bảng tóm tắt cú pháp

| Loại                 | Cú pháp                  | Số thẻ tạo ra          |
| -------------------- | ------------------------ | ---------------------- |
| Basic                | `Câu hỏi::Trả lời`       | 1                      |
| Both ways            | `Khái niệm:::Định nghĩa` | 2                      |
| Multi-line           | Dòng `?` ở giữa          | 1                      |
| Multi-line hai chiều | Dòng `??` ở giữa         | 2                      |
| Cloze                | `{{c1::nội dung}}`       | 1 cho mỗi số `c`       |
| Callout              | `> [!flashcard]`         | 1                      |

## Quy tắc bổ sung

- Có thể viết thẻ trong danh sách: `- Câu hỏi::Trả lời`.
- Khối code và chú thích `%% ... %%` bị bỏ qua.
- Ký hiệu `::` nằm trong dấu backtick (code inline) cũng bị bỏ qua.
- Phần đáp án có thể chứa Markdown như in đậm, danh sách, hình ảnh, LaTeX và liên kết.

## Lưu ý khi viết

- Chọn dạng thẻ theo bản chất kiến thức: định nghĩa ngắn dùng Basic, cặp khái niệm đối xứng dùng Both ways, con số hoặc thuật ngữ trong đoạn văn dùng Cloze.
- Giữ mỗi thẻ ngắn và chỉ kiểm tra một ý để dễ ôn tập.
- Kiểm tra lại cú pháp sau khi viết, vì một ký hiệu sai có thể khiến thẻ không được nhận diện.
