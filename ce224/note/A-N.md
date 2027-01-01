# 1st Track for A Index Exam - 1/1/2027 - 1143

- 1D
- 2B
- 3B
- 4D
- 5C
- 6B $\to$ 6A (xung dài 40us nằm trọn trong 1ms nên có thể bật tắt nhiều lần làm việc lấy mẫu bỏ lỡ)
- 7C
- 8A
- 9A
- 10C
- 11C
- 12B
- 13A
- 14D
- 15D
- 16B
- 17C
- 18B $\to$ 18C (Cái cũ nhất phải là cái lấy ra trước, S nằm sau R)
- 19A $\to$ 19B (Do atomic write nên khi A/B write trước lên 13 thì bên còn lại sẽ overwrite)
- 20C $\to$ 20B (Nhìn nhầm `:b`)
- 21A
- 22A
- 23D
- 24A $\to$ 24B (Quên mất là 8 và 5 xử lý đồng thời nên lấy task trễ nhất + delay xử lý)
- 25A
- 26A
- 27B
- 28D
- 29C
- 30D

a) Sơ đồ khối:

```ascii
┌────────┐    ┌───┐    ┌───┐    ┌───┐    ┌───────┐
│Cảm biến├───▶│SPI├───▶│MCU├───▶│RAM├───▶│Thẻ nhớ│
└────────┘    └───┘    └───┘    └───┘    └───────┘
```

- Cảm biến 400 sample/s
- Mẫu 2 bytes
- RAM 256 bytes

b) Tính toán:

- 1s thu được 400 mẫu, 1 mẫu 2 bytes tương đương 1s thu được 800 bytes tích lũy được
- Thẻ ngừng trong 250ms, tương đương thẻ chi thu được 200 bytes
- Dung lượng còn dư là 56 bytes
- Thời gian để lấp đầy FIFO là 800/256 xấp xỉ 3.125s

c) Đề xuất

- Do kích thước FIFO là 256 nên có thể chia thành 2 lần ghi 128 bytes
- Tích lũy lần ghi đầu sẽ không bị đầy
- Tích lũy lần thứ hai kèm thêm 1 bytes sẽ làm tràn đúng 1 bytes
- Theo yêu cầu máy bỏ mẫu mới khi hết chỗ, hệ thống cần thiết kế để bảo toàn số lượng mẫu đang có và bổ sung cờ báo tràn.
