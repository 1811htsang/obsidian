---
tags:
- bea
- ghi-chu-mon-hoc
cap-nhat: 2026-12-27
---

# Tổng hợp kiến thức cần ghi nhớ: T3 - Embedded Programming (T3_Embedded_Programing.pdf)

> Trước: [[bea/note/T2-N]] · Tiếp theo: [[bea/note/T5-N]] · PDF: [T3_Embedded_Programing.pdf](../pdf/T3_Embedded_Programing.pdf)

**Quy ước:** | CRITICAL | > bắt buộc nhớ · | FORMULAR | > mẫu / công thức · | RMB | > mẹo nhớ

## Tóm tắt nhanh

- Luồng kiến thức: Nhắc lại nguyên lý lập trình và quy trình biên dịch (slide 8–21) → Lập trình hệ nhúng: phần tử, ràng buộc, RTOS (23–34) → Thủ thuật C: bitwise, con trỏ, switch, tối ưu (36–52) → Lập trình an toàn (53–55) → C++ hướng đối tượng (57–86)
- Điểm quan trọng nhất: trong hệ nhúng, tài nguyên và thời hạn quyết định thiết kế; C là ngôn ngữ phổ biến vì gần phần cứng; tránh hành vi không xác định (undefined behaviour) là yêu cầu bắt buộc (slide 28–29, 53)

---

## 1. Nguyên lý lập trình và phân loại ngôn ngữ (slide/trang 8–11)

- Khái niệm ngôn ngữ lập trình được phân loại theo mức trừu tượng, hướng (cấu trúc/đối tượng), kiểu thực thi (biên dịch/thông dịch), và miền ứng dụng (slide 9) | CRITICAL | > mức trừu tượng: máy, assembly, bậc cao; biên dịch tạo mã máy trước khi chạy, thông dịch đọc và chạy từng lệnh
- Phân loại / Thành phần:
  - Miền ứng dụng: khoa học (Fortran, ALGOL60), kinh doanh (COBOL), AI (LISP, Prolog), hệ thống (PL/S, BLISS), web (XHTML, JavaScript, PHP) (slide 11)
  - Compiler: dịch toàn bộ mã nguồn trước khi chạy (slide 9, 10)
  - Interpreter: đọc và thực thi mã nguồn trực tiếp (slide 9, 10)
- So sánh: compiler cho tốc độ chạy nhanh; interpreter linh hoạt khi phát triển nhưng chậm hơn (slide 10)
- | FORMULAR | > Source code + Data -> [Compiler] -> Result (compiler); Source code + Data -> [Interpreter] -> Result (interpreter) (slide 10)

```ascii
Compiler:    Source -> [Compile] -> Executable -> chạy với Data -> Result
Interpreter: Source -> [Interpret: đọc + chạy từng lệnh với Data] -> Result
```

<!-- RMB
Compiler: dịch một lần, chạy nhiều lần. Interpreter: dịch khi chạy.
-->

---

## 2. Tiêu chí đánh giá ngôn ngữ và quy trình biên dịch (slide/trang 12–15)

- Khái niệm tiêu chí đánh giá: khả năng đọc (readability), khả năng viết (writability), độ tin cậy (reliability), kèm chi phí học, viết, biên dịch, bảo trì, tính di động (slide 12) | CRITICAL | > đơn giản, kiểu dữ liệu, cú pháp ảnh hưởng đến cả ba tiêu chí; kiểm tra kiểu và xử lý ngoại lệ tăng độ tin cậy
- Phân loại / Thành phần, các bước biên dịch:
  - Tiền xử lý (Preprocessing): chèn header, thay macro #define, biên dịch có điều kiện (slide 13)
  - Biên dịch (Compilation): sinh mã assembly (.s) (slide 13)
  - Trình hợp dịch (Assembler): chuyển assembly thành mã máy, tạo file đối tượng (.o, .obj) (slide 13)
  - Liên kết (Linking): liên kết ký hiệu bên ngoài và tái định vị bộ nhớ, tạo file thực thi (.hex, .elf, .exe, .bin) (slide 13–14)
  - Các giai đoạn trong trình biên dịch: phân tích từ vựng, cú pháp, ngữ nghĩa, sinh mã trung gian, tối ưu, sinh mã (slide 15)
- So sánh: tiền xử lý thay thế văn bản; trình biên dịch kiểm tra cú pháp và sinh mã; liên kết ghép các file đối tượng và thư viện (slide 13)
- | FORMULAR | > Chuỗi biên dịch: .c/.h -> [Tiền xử lý] -> .c -> [Biên dịch] -> .s -> [Hợp dịch] -> .o -> [Liên kết + thư viện] -> .elf/.hex (slide 13)

```ascii
.c/.h -> tiền xử lý -> .c -> biên dịch -> .s -> hợp dịch -> .o -> liên kết (+ .lib/.a) -> .elf/.hex/.exe
```

<!-- RMB
Macro (#define) thay thế văn bản trong tiền xử lý; inline và hàm thường được biên dịch.
-->

---

## 3. Thư viện tĩnh và động (slide/trang 18–19)

- Khái niệm thư viện tĩnh (.a, .lib): được liên kết vào file thực thi lúc liên kết (slide 19) | CRITICAL | > thư viện tĩnh tăng kích thước file thực thi; thư viện động (.so, .dll) được nạp lúc chạy
- Phân loại / Thành phần:
  - Thư viện tĩnh: mã nằm trong file ứng dụng sau khi liên kết (slide 19)
  - Thư viện động: file ứng dụng chỉ tham chiếu, thư viện được nạp khi chạy (slide 19)
- So sánh: tĩnh độc lập khi triển khai; động chia sẻ bộ nhớ và giảm kích thước file nhưng phụ thuộc môi trường chạy (slide 19)
- | FORMULAR | > Tĩnh: liên kết lúc build; Động: nạp lúc runtime (slide 19)

```ascii
Static:  source -> compile -> [linker + static lib] -> app (chứa mã thư viện)
Dynamic: source -> compile -> [linker, chỉ tham chiếu] -> app -> lúc chạy nạp dynamic lib
```

<!-- RMB
Thư viện tĩnh: liên kết lúc build. Thư viện động: nạp lúc chạy.
Đừng nhầm: thư viện động không "làm nhanh" chương trình, chủ yếu giảm kích thước và chia sẻ bộ nhớ.
-->

---

## 4. Quiz về hàm macro, inline và thứ tự tính toán (slide/trang 16–21)

- Khái niệm hàm macro (#define) và hàm inline: macro được mở rộng bởi tiền xử lý; inline được xử lý bởi trình biên dịch (slide 16–17) | CRITICAL | > macro không kiểm tra kiểu, khó gỡ lỗi; inline có kiểm tra kiểu, dễ gỡ lỗi hơn
- Phân loại / Thành phần:
  - Macro: không có lời gọi hàm, nhưng có thể làm tăng kích thước mã (slide 17)
  - Inline: không có lời gọi hàm, có thể định nghĩa trong hoặc ngoài lớp (slide 17)
- So sánh: macro không có kiểm tra kiểu; inline có kiểm tra kiểu khi biên dịch (slide 17)
- | FORMULAR | > Cả macro và inline đều không lưu ngữ cảnh và không gọi hàm, nhưng đều có thể tăng kích thước mã (slide 16–17)
- | FORMULAR | > Ví dụ tính sai: X += X++ và Y = ++Y + Y++ là hành vi không xác định trong C (slide 20)

```ascii
#define MAX(a,b) (a>b)?a:b      // macro: thay thế văn bản, không kiểm tra kiểu
inline int Max(int a,int b)     // inline: trình biên dịch kiểm tra kiểu
```

Gợi ý đáp án quiz (cần đối chiếu): slide 16 câu D không đúng vì inline dễ gỡ lỗi hơn macro; slide 20 kết quả không xác định trong C; slide 21 `5[X]` hợp lệ nhưng truy cập ngoài mảng (slide 21).

<!-- RMB
Không viết i++ và ++i trong cùng một biểu thức, và không lặp lại cùng một biến có side effect trong một lệnh.
-->

---

## 5. Lập trình hệ nhúng: phần tử, ràng buộc và lý do dùng C (slide/trang 23–29)

- Khái niệm hệ nhúng: tổ hợp phần cứng máy tính, phần mềm và phần cơ, điện tử bổ sung, thiết kế cho một chức năng chuyên biệt (slide 23) | CRITICAL | > hệ nhúng có kích thước nhỏ, chi phí đơn vị thấp và tiêu thụ điện thấp
- Phân loại / Thành phần:
  - Phần tử cơ bản: cảm biến, bộ chấp hành, truyền thông, vi điều khiển với phần mềm (slide 24)
  - Phần mềm nhúng: ứng dụng (ít tương tác với phần cứng) và driver (cần hiểu biết chi tiết về phần cứng) (slide 26)
  - Ràng buộc thiết kế: năng lượng, bộ nhớ, thời gian sống, chi phí phát triển, số lượng sản phẩm, công suất xử lý (slide 28)
  - Kỹ năng lập trình viên nhúng: hiểu phần cứng, giao tiếp ngoại vi (SPI, I2C, 1-Wire, UART), mã hiệu quả, mã vững, tài nguyên tối thiểu, mã tái sử dụng, công cụ gỡ lỗi (slide 27)
- So sánh: đồng hồ điện tử có ràng buộc năng lượng; máy chơi game có ràng buộc bộ nhớ và xử lý; rover sao Hỏa có ràng buộc độ tin cậy và năng lượng (slide 28)
- | FORMULAR | > Lý do C phổ biến: mức thấp trong ngôn ngữ bậc cao, gần phần cứng, nhiều người biết, học dễ, có trình biên dịch cho hầu hết bộ xử lý (slide 29)

```ascii
Cảm biến -> Vi điều khiển (phần mềm) -> Bộ chấp hành      (+ truyền thông)
```

Tham khảo thêm: lựa chọn ràng buộc quan trọng cho từng sản phẩm (slide 28)

<!-- RMB
Hệ nhúng: ít tài nguyên, nhiều ràng buộc. C được chọn vì gần phần cứng và có trình biên dịch khắp nơi.
-->

---

## 6. Hệ thống thời gian thực và RTOS (slide/trang 30–34)

- Khái niệm hệ thời gian thực (RTS): có ràng buộc thời gian, mỗi tác vụ có hạn chót (deadline) (slide 30) | CRITICAL | > RTS không chỉ là nhanh, mà là đảm bảo hạn chót luôn được đáp ứng; hệ phải có thể dự đoán được
- Phân loại / Thành phần:
  - RTOS: lập lịch tác vụ thời gian thực và quản lý tài nguyên (slide 31)
  - Tác vụ điển hình: khởi tạo, 1 ms, 5 ms, 10 ms, nền (background) và tác vụ thuật toán (slide 31)
  - Quản lý tài nguyên: Mutex và Semaphore (slide 31)
  - Preemptive (ưu tiên, có thể ngắt) và non-preemptive (không ngắt) (slide 32)
  - Các khái niệm thời gian: thời gian thực thi (execution time), hạn chót (deadline), thời gian đáp ứng (response time), thời gian giữa hai lần kích hoạt (inter-arrival) (slide 33)
- So sánh: preemptive cho phép tác vụ ưu tiên cao chiếm CPU; non-preemptive phải chờ tác vụ hiện tại hoàn thành (slide 32)
- | FORMULAR | > Thời gian đáp ứng = thời điểm hoàn thành − thời điểm kích hoạt (slide 33, khái niệm chung)
- | FORMULAR | > Task -> runnable: tác vụ do OS quản lý, runnable do RTE quản lý (slide 34)

```ascii
TASK_10ms { SetContext_R1; R1_Run; ReleaseContext_R1; SetContext_R2; R2_Run; ... }
```

Tham khảo thêm: biểu đồ thời gian HIGH và LOW trên slide 33

<!-- RMB
Execution time: thời gian CPU chạy. Deadline: hạn chót. Response time: từ lúc kích hoạt đến lúc xong.
-->

---

## 7. Toán tử bit, con trỏ và const (slide/trang 36–41)

- Khái niệm toán tử bit: thao tác trực tiếp trên bit, thường dùng để điều khiển thanh ghi (slide 36) | CRITICAL | > dịch phải của số có dấu là dịch số học; số không dấu là dịch logic
- Phân loại / Thành phần:
  - Dịch bit: >> và << (slide 37, 45)
  - Con trỏ: khai báo, địa chỉ, số học con trỏ, con trỏ tới hàm (slide 38, 40)
  - const và con trỏ: con trỏ tới int, con trỏ tới const int, con trỏ hằng tới int, con trỏ hằng tới const int (slide 39)
  - Switch-case so với if-else nhiều nhánh (slide 41, 43)
- So sánh: `unsigned char a = 0xFF; a >> 1` cho 127; `char b = 0xFF; b >> 1` cho −1 trên hệ phổ biến (slide 37)
- | FORMULAR | > `const int* b`: không sửa giá trị qua `b`, nhưng sửa được con trỏ `b` (slide 39)
- | FORMULAR | > `int* const c`: không sửa được con trỏ `c`, nhưng sửa được giá trị `*c` (slide 39)
- | FORMULAR | > Với `int a[] = {1,5,6,7}; int* p = a`: `*a = 1`; `*p = 1`; `p+1` trỏ tới `a[1]`; `*(p+1) = 5` (slide 38)

```ascii
const int* b;        // *b không sửa được, b++ được
int* const c;        // c++ không được, *c sửa được
const int* const d;  // cả hai không sửa được
```

Gợi ý đáp án quiz const (cần đối chiếu): lỗi biên dịch ở 3 (c++), 4 (d++), 6 (*b = 1), 8 (*d = 1).

<!-- RMB
Đọc khai báo từ phải sang trái: `int* const c` = c là const pointer tới int.
-->

---

## 8. Con trỏ hàm và tối ưu mã (slide/trang 40, 42–52)

- Khái niệm con trỏ tới hàm: cho phép gọi hàm qua biến, giúp mã dễ mở rộng và di động (slide 40) | CRITICAL | > tối ưu mã phải cân bằng tốc độ, kích thước và RAM; không tối ưu sớm khi chưa đo
- Phân loại / Thành phần, 11 gợi ý tối ưu:
  - Hint 1: hàm inline/macro cho hàm nhỏ được gọi nhiều chỗ (slide 42)
  - Hint 2: dùng switch thay cho if-else nếu so sánh nhiều hơn 3 giá trị nguyên (slide 43)
  - Hint 3: dùng kiểu nguyên cho chỉ số vòng lặp và truy cập mảng (slide 44)
  - Hint 4: dùng dịch bit thay cho chia và nhân lũy thừa 2 (slide 45)
  - Hint 5: dùng số nguyên thay cho số thực khi có thể (slide 46)
  - Hint 6: tránh phép nhân và chia không cần thiết (slide 47)
  - Hint 7: dùng biến cục bộ thay cho biến toàn cục (tốn RAM) (slide 48)
  - Hint 8: đặt nhánh if có xác suất cao lên trước (slide 49)
  - Hint 9: gọi hàm chỉ khi cần thiết (slide 50)
  - Hint 10: giảm số vòng lặp, dừng sớm khi tìm thấy (slide 51)
  - Hint 11: chọn thuật toán tốt hơn (slide 52)
- So sánh: inline chạy nhanh hơn nhưng tốn bộ nhớ mã; biến cục bộ chạy nhanh hơn nhưng tốn RAM hơn (slide 42, 48)
- | FORMULAR | > a/2 -> a>>1; b*4 -> b<<2 (slide 45)

```ascii
Trước: if (x==1) A(); else if (x==2) B(); else if (x==3) C(); else D();
Sau:   switch (x) { case 1: A(); break; case 2: B(); break; case 3: C(); break; default: D(); }
```

<!-- RMB
Tối ưu đúng: đo trước, tối ưu sau. Tốc độ thường đổi bằng RAM hoặc kích thước mã.
-->

---

## 9. Lập trình an toàn và hành vi không xác định (slide/trang 53–55)

- Khái niệm hành vi không xác định (undefined behaviour): chương trình có thể chạy đúng, sai hoặc treo, không đoán trước được (slide 53) | CRITICAL | > tránh tràn số, con trỏ NULL, biến chưa khởi tạo, chia cho 0, thứ tự tính toán không xác định, và truy cập đối tượng đã hủy
- Phân loại / Thành phần:
  - Tràn số nguyên có dấu: INT_MAX − 1 + 100 là hành vi không xác định (slide 54)
  - Con trỏ NULL: *varA = 0 khi varA = NULL (slide 54)
  - Biến cục bộ đã thoát khỏi phạm vi: trả về con trỏ tới biến cục bộ (slide 54)
  - Thứ tự tính toán: funcA và funcB cùng sửa biến toàn cục g, kết quả phụ thuộc thứ tự (slide 55)
  - Các loại khác: chia cho 0, race condition, vòng lặp vô hạn, tối ưu trình biên dịch (slide 53)
- So sánh: lỗi biên dịch bị phát hiện trước; hành vi không xác định không luôn được phát hiện và có thể gây sự cố ở hiện trường (slide 53)
- | FORMULAR | > Quy tắc: khởi tạo mọi biến, kiểm tra con trỏ NULL, kiểm tra tràn trước khi cộng, không sửa cùng một biến hai lần trong một biểu thức (slide 53–55)

```ascii
int b = INT_MAX-1; if (b + 100 < b) ...   // tràn có dấu: hành vi không xác định
```

<!-- RMB
Hành vi không xác định trong C không có kết quả "sai": nó có thể là bất kỳ điều gì.
-->

---

## 10. Lập trình hướng đối tượng cơ bản trong C++ (slide/trang 57–86)

- Khái niệm lớp (class) và đối tượng (object): lớp là định nghĩa gồm thuộc tính và phương thức; đối tượng là thực thể cụ thể (slide 59–60) | CRITICAL | > bốn khái niệm chính: đóng gói, kế thừa, đa hình, trừu tượng
- Phân loại / Thành phần:
  - Đóng gói (encapsulation): public, protected, private (slide 62–65)
  - Kế thừa (inheritance): lớp con kế thừa thuộc tính và phương thức của lớp cơ sở; có thể kế thừa công khai, bảo vệ hoặc riêng tư (slide 66–70)
  - Nạp chồng và ghi đè hàm (overloading, overriding) (slide 71)
  - Hàm khởi tạo, hàm hủy, hàm sao chép (constructor, destructor, copy constructor) (slide 72–75)
  - Nạp chồng toán tử (operator overloading), ví dụ CDate++ (slide 76–79)
  - Hàm ảo và đa hình (virtual function, polymorphism), lớp trừu tượng với hàm thuần ảo (= 0) (slide 80–84)
  - Template hàm và template lớp (slide 85–86)
- So sánh: overloading là cùng tên khác chữ ký trong một lớp; overriding là cùng tên và chữ ký ở lớp cơ sở và lớp con (slide 71)
- | FORMULAR | > Hàm ảo: gọi qua con trỏ hoặc tham chiếu lớp cơ sở sẽ gọi đúng hàm của lớp con (slide 83–84)
- | FORMULAR | > Hàm thuần ảo: virtual void f() = 0; khiến lớp thành lớp trừu tượng (slide 82)
- | FORMULAR | > Thứ tự tạo đối tượng lớp con: cấp phát bộ nhớ, gọi constructor lớp con, gọi constructor lớp cơ sở, thân constructor lớp cơ sở, rồi thân constructor lớp con (slide 73)

```ascii
Human (virtual GoShopping)
  |-- Girl: "I love it"
  |-- Boy:  "I hate it"
Human* h = &tom; h->GoShopping();   // gọi Boy::GoShopping
```

Tham khảo thêm: bài tập đầu ra của Human h; Girl alice; Boy tom; h.GoShopping() (slide 80–81), template GetMax và CMyFirstTemplateClass (slide 85–86)

<!-- RMB
Không có virtual: gọi theo kiểu của biến. Có virtual: gọi theo kiểu thực của đối tượng.
-->

---

## Câu hỏi tự kiểm tra

- [ ] Phân biệt compiler và interpreter (slide 10)
- [ ] Liệt kê các bước biên dịch từ .c đến file thực thi (slide 13)
- [ ] Phân biệt thư viện tĩnh và động (slide 19)
- [ ] Phân biệt preemptive và non-preemptive (slide 32)
- [ ] Tính kết quả: unsigned char a = 0xFF; a >> 1 và char b = 0xFF; b >> 1 (slide 37)
- [ ] Trong const int* const d, dòng nào gây lỗi biên dịch? (slide 39)
- [ ] Vì sao cùng một lệnh Human h.GoShopping() cho kết quả khác khi có virtual? (slide 80–84)
- [ ] Viết hàm khởi tạo sao chép và giải thích khi nào được gọi (slide 75)

## Chỗ chưa hiểu / cần hỏi lại

- [ ] Slide 18: đáp án quiz về thư viện tĩnh/động cần đối chiếu, vì một số phát biểu về "thời gian biên dịch" và "thời gian chạy" có vẻ không chính xác
- [ ] Slide 29: ghi "processor independence" trong lợi ích của C, nhưng C không hoàn toàn độc lập bộ xử lý; cần giảng viên làm rõ
- [ ] Slide 44: đoạn code ví dụ có `for(unsigned byte i = 0; i >= 100; i++)`: kiểu `byte` không chuẩn C và điều kiện `i >= 100` có vẻ sai, không rõ là lỗi cố ý hay lỗi trình bày
- [ ] Slide 38: sơ đồ bộ nhớ có địa chỉ 0x010 và 0xF00 nhưng không rõ giá trị của các ô; câu hỏi 6 (p = ?) cần giá trị thực tế
- [ ] Slide 41: ghi "Jump (&a + a)" không rõ ý nghĩa, cần giảng viên giải thích
- [ ] Slide 16 và 21: đáp án quiz (câu D trong Q1, câu C trong Q4) có thể gây tranh luận; cần xác nhận

## Ghi chú nguồn

- Slide 1, 4, 7, 22, 35, 56, 88–89 là trang tiêu đề, chia phần hoặc cảm ơn. Slide 5–6 là mục tiêu và agenda có chữ.
- Slide 9–11, 13–15, 17–19, 23–34, 36–55, 57–86 có sơ đồ, quiz, code hoặc hình. Mình đã xem ảnh các trang chính: 9, 10, 13, 15, 19, 24, 28, 31–34, 38–39, 41, 54, 66–67, 80, 83–84, 85–86.
- Mình **chưa xem ảnh** các trang: 12, 16–18, 20–21, 25–27, 29–30, 35–37, 40, 42–53, 55, 57–65, 68–79, 81–82, 87. Các trang này có chữ đầy đủ hoặc chỉ có hình minh họa đơn giản, nội dung ghi chú dựa vào phần chữ.
- Slide 16–21 và 36–55 có code và quiz; phần đáp án mình ghi là gợi ý, không phải đáp án chính thức.
