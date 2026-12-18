# Tổng hợp kiến thức cần ghi nhớ: Module M3 - Clean Code (M3_Clean_Code.pdf)

> Liên quan: [[ce437/note/M1-N]] (quy trình phát triển, truy vết yêu cầu và kiểm thử) · PDF: [M3_Clean_Code.pdf](../pdf/M3_Clean_Code.pdf)

**Chương trình:** BGSV Embedded Academy (BEA) Program  
**Đơn vị phát hành:** Bosch Global Software Technologies Company Limited

---

## 1. Viết mã nguồn (Writing Code)

### 1.1. Quy tắc đặt tên cơ bản

| Thành phần | Dạng từ đặt tên |
| :--- | :--- |
| **Classes & Objects** | Danh từ hoặc cụm danh từ |
| **Variables, Properties, Parameters** | Danh từ |
| **Methods & Functions** | Động từ hoặc cụm động từ |

### 1.2. Tên thể hiện ý định (Intention-Revealing Names)

- Tên phải tự giải thích **WHY** (lý do tồn tại), **WHAT** (chức năng) và **HOW** (cách sử dụng), không cần comment bổ sung.
- Ví dụ cải tiến: thay `int d; // elapsed time in days` bằng `int elapsedTimeInDays;`.
- Tránh gây hiểu lầm (Avoid Disinformation): không để lại manh mối sai lệch làm mờ ý nghĩa thực sự của mã.

### 1.3. Thiết kế hàm và nguyên tắc DRY

- **Don't Repeat Yourself (DRY):** không copy-paste cùng một đoạn code nhiều lần. Lặp lại một thuật toán, dù viết khác đi, vẫn là trùng lặp.
- **Quy tắc viết hàm:**
  - **Small and smaller:** hàm phải nhỏ, và càng nhỏ càng tốt.
  - **Do one thing well:** mỗi hàm chỉ làm một việc và làm thật tốt.
  - **One level of abstraction:** giữ một cấp độ trừu tượng thống nhất trong mỗi hàm.
  - **Less arguments:** giới hạn tối thiểu số tham số truyền vào.
  - **No side effects:** không gây tác dụng phụ ngoài ý muốn.
  - **Exceptions:** dùng ngoại lệ thay vì trả về mã lỗi.

### 1.4. Comment

- Nguyên tắc cốt lõi: *"Don't comment bad code — rewrite it"*. Đừng chú thích cho code xấu, hãy viết lại nó.
- Comment có hai mặt: đặt đúng chỗ thì rất hữu ích, nhưng comment không cập nhật hoặc sai lệch sẽ gây hại nghiêm trọng.
- **Explain yourself in code:** thay vì viết comment giải thích đoạn code hỗn loạn, hãy dọn dẹp đoạn code đó.

| Good comments | Bad comments (cần tránh) |
| :--- | :--- |
| Legal (pháp lý), Informative (cung cấp thông tin), Intent (giải thích ý định), Clarification (làm rõ), Warning of consequences (cảnh báo hậu quả), TODO, Amplification (mở rộng thông tin) | Misleading (gây hiểu lầm), Journal (nhật ký thay đổi), Redundant/Noise (dư thừa, nhiễu), Nonlocal (thông tin không cục bộ), Commented-out code (code bị comment bỏ) |

- Lập trình viên giỏi giải thích **lý do chọn** giải pháp. Lập trình viên bậc thầy (Guru) giải thích **lý do các giải pháp khác không được chọn**.

---

## 2. Thiết kế mã nguồn (Code Design)

### 2.1. Đóng gói, cấu trúc dữ liệu và đối tượng

- **Đóng gói trong C:** dùng file header và con trỏ ẩn (opaque pointer) để che giấu chi tiết cài đặt, ví dụ tách `private.h` và `main.c`.

| Tiêu chí | Data Structure (cấu trúc dữ liệu) | Object Structure (cấu trúc đối tượng) |
| :--- | :--- | :--- |
| **Bộc lộ** | Dữ liệu (biến) | Phương thức thao tác trên dữ liệu |
| **Che giấu** | Không che giấu dữ liệu | Che giấu dữ liệu sau lớp trừu tượng |
| **Đặc điểm** | Không chứa các phương thức quan trọng | Dữ liệu được truy cập qua phương thức |

- **Nguyên tắc:** tránh bộc lộ chi tiết dữ liệu, thay vào đó thể hiện dữ liệu dưới dạng trừu tượng.

### 2.2. Thiết kế lớp: kích thước, cohesion và coupling

- Lớp nên nhỏ. Theo thời gian, code dễ bị phình to, cần liên tục giữ lớp gọn gàng.
- **Cohesion (độ kết nối nội tại):** mức độ liên kết giữa các thành phần *bên trong* một module.
- **Coupling (độ phụ thuộc ngoại tại):** mức độ phụ thuộc *giữa các module*.
- **Mục tiêu:** loose coupling, để thay đổi ở một lớp không ảnh hưởng lớp khác. Tight coupling gây khó bảo trì.

### 2.3. Xử lý lỗi và ranh giới (Error Handling & Boundaries)

- Exception là điều kiện bất thường làm thay đổi luồng thực thi chuẩn. Xử lý lỗi không sạch sẽ che lấp chức năng chính của chương trình.
- **Không truyền Null (Don't pass null):** tránh truyền giá trị Null vào hàm để ngăn các lỗi nguy hiểm.
- **Clean boundaries:** giữ ranh giới hệ thống rành mạch, tách biệt. Kiểm soát giới hạn dữ liệu, ví dụ tràn số 8-bit.

### 2.4. Unit test và TDD

- **Chu trình TDD:** Red $\rightarrow$ Green $\rightarrow$ Refactor.
  1. **Red:** viết một test case và xác nhận test thất bại.
  2. **Green:** viết vừa đủ code để test pass.
  3. **Refactor:** cải tiến code mà không đổi hành vi.
- **Lợi ích:** dễ xác minh code, test case đóng vai trò tài liệu mô tả code, loại bỏ nỗi sợ khi thay đổi code.
- **Clean test (F.I.R.S.T):** **F**ast (nhanh), **I**ndependent (độc lập), **R**epeatable (lặp lại được), **S**elf-validating (tự xác minh), **T**imely (kịp thời).

---

## 3. Nguyên lý Clean Code

- **Định nghĩa (Steve McConnell):** mục tiêu của mọi kỹ thuật thiết kế phần mềm là chia nhỏ bài toán phức tạp thành các mảnh đơn giản.
- **Nguyên lý chính:** separation of concerns (phân tách mối quan tâm) và loại bỏ tight coupling.
- **Tách biệt khởi tạo và vận hành (Separate construction & runtime):** tách quá trình khởi tạo (tạo đối tượng, nối phụ thuộc) khỏi logic vận hành lúc chạy.

### 3.1. Bốn quy tắc thiết kế tiến hóa (Emergent Design)

1. **Run all the tests:** chạy toàn bộ bài kiểm thử.
2. **No duplication:** không trùng lặp code. Trùng lặp tạo thêm việc, rủi ro và độ phức tạp không cần thiết.
3. **Expressive:** rõ ràng, thể hiện đúng ý định (đặt tên tốt, giữ hàm và lớp nhỏ, dùng unit test làm tài liệu).
4. **Minimal classes and methods:** tối thiểu số lớp và phương thức (ưu tiên thấp nhất).

---

## 4. Tổng kết

- Một hệ thống đơn giản hôm nay có thể trở thành hệ thống phức tạp vào ngày mai. Luôn ghi nhớ **separation of concerns** và tuân thủ bốn quy tắc trên.

---

## 5. Câu hỏi ôn tập (CHECKLIST)

- [ ] Vì sao comment không được cập nhật lại nguy hiểm hơn việc không có comment? Khi nào nên viết lại code thay vì comment?
- [ ] Phân biệt Data Structure và Object Structure theo cách bộc lộ dữ liệu và phương thức.
- [ ] Cohesion và coupling khác nhau thế nào? Vì sao nên hướng tới loose coupling?
- [ ] Vì sao không nên truyền Null vào hàm? Nêu một cách thay thế.
- [ ] Mô tả chu trình Red $\rightarrow$ Green $\rightarrow$ Refactor và vai trò của từng bước.
- [ ] Kể tên bốn quy tắc Emergent Design và quy tắc nào được ưu tiên thấp nhất.
