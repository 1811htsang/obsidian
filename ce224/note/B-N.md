# 1st Track for B Index Exam - 1/1/2027 - 1143

- 1B
- 2D
- 3D
- 4A
- 5C
- 6C $\to$ 6D (Lấy khoảng cách giữa 2 dấu nhân thêm step của timer)
- 7B
- 8B
- 9A
- 10A $\to$ 10B (Do mỗi chu kỳ chỉ truyền 1 bit, nếu 1 chu kỳ truyền 2 bit trên 2 đường thì A là đúng)
- 11B
- 12A $\to$ 12C (Nếu 1 dây thì là đơn công, 2 dây nhưng chỉ 1 chiều thì là bán song công)
- 13B $\to$ 13C (Sử dụng ký tự đặc biệt hoặc 1 giá trị xác định để đánh dấu, Đáp án C lời chưa rõ nên dễ gây hiểu lầm)
- 14A
- 15A
- 16B (Bắt đầu từ vị trí thì không tính vào bước xung)
- 17D
- 18B
- 19A
- 20A
- 21C
- 22A
- 23A
- 24B (tổng thời gian chia đều cho 3 lõi chứ không phải là trên mỗi lõi là 60s)
- 25D
- 26C
- 27C
- 28D
- 29D
- 30C

a) Sơ đồ khối:

```ascii
┌────────┐    ┌───┐    ┌───┐    ┌────┐    ┌───┐
│Cảm biến├───▶│TIM├───▶│MCU├───▶│UART├───▶│LCD│
└────────┘    └───┘    └───┘    └────┘    └───┘
```

- Timer (TIM) sử dụng chế độ input capture và atomic clear mỗi 200ms
- UART 1200-bits/s

b) Tính toán:

- Thời gian gửi 1 bản tin UART là $60 \times 10 \div 1200 = 50$ ms
- Tổng thời gian đi từ cảm biến đến hiển thị là $50 + 200 = 250$ ms không đảm bảo hạn 240 ms.

c) Đề xuất

- Với UART giữ nguyên thì chu kỳ đọc phải đảm bảo dưới 190 ms
- Để kiểm tra 2 bản tin liên tiếp không chồng nhau, ta có thể sử dụng FIFO tuần tự kết hợp đánh số ID cho bản tin để tránh trùng lặp

FIXME - Cận trên là 190 ms, để tránh trùng lặp thì Cận dưới đảm bảo không chồng vào thời gian của UART $\to$ $190 \geq T \geq 50$
