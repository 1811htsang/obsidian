# 1st Track for Extend B0 Index Exam - 30/12/2026 - 1239

- 1A
- 2A
- 3A
- 4A
- 5A
- 6A
- 7A
- 8A (lấy thời gian truyền tỉ lệ cho tổng thời gian mỗi lần)
- 9D $\to$ 9A (1 bit = 1 xung, 8 bit = 1 bytes + 1 xung ACK theo I2C)
- 10B $\to$ 10A (tính theo bits và chỉ cần 1 lần)
- 11A
- 12A
- 13A (phải tính bổ sung tốc độ sinh để bù đắp)
- 14A
- 15A
- 16A ![[Pasted image 20261231122245.png]]
- 17A
- 18A
- 19B
- 20A (20ms x 2 mẫu + 3ms xử lý + 1ms đầu ra)
- 21C $\to$ 21A ($n + 1$ trường hợp, MC/DC là kiểm thử phối hợp không phải kiểm thử độc lập)
- 22B $\to$ 22A (130/16 lấy nguyên là 8, mod 4 = 0, nếu dùng 130 mod 16 thì R2 < 16 nhưng phải hiểu đúng 130 mod 16 = 2R2 tương đương cache được nạp full 2 lần, lần dư vẫn nằm trên Line 0)
- 23B $\to$ 23A (lần đầu đọc Cache tạo MISS nên phải load 1 khối vào, điều này dẫn đến việc đọc addr 1, 2, 3 trùng lên 1 block dẫn đến HIT)
- 24A (Công thức Amdahl tại $n$ lõi)
- 25A (Công thức Gustafson là `((1-p) + pn)`)
- 26A
- 27C $\to$ 27A (xét P0, không phải P1)
- 28A
- 29A
- 30C

a) Sơ đồ khối:

```ascii
┌────────────────┐    ┌───┐    ┌───┐    ┌───┐    ┌────┐    ┌───┐
│Cảm biến áp suất├───▶│ADC├───▶│MCU├───▶│RAM├───▶│UART├───▶│LCD│
└────────────────┘    └───┘    └───┘    └───┘    └────┘    └───┘
```

<!-- FIXME
Khi làm bài cần ghi chú bổ sung thông tin của từng khối

Ví dụ:

- Cảm biến áp suất (analog 0–3 V)
- RAM (2000 mẫu × 2 byte)
- UART 8N1

-->

b) Tính toán:

- Bước lượng tử = 3 / $2^{12}$ = 0.73 mV
- Khi Vin = 1.5V, giá trị ADC là 1.5 V / 0.73 mV = 2048
- Lấy mẫu mỗi 1ms, tương đương 2000 mẫu trong 2s, mỗi mẫu 2 bytes tương đương tổng 4000 bytes dung lượng
- Thời gian truyền 1 bản tin là $20 \times 10 \div 9600 = 20.83$ ms
- Tỉ lệ bận trên đường truyền là $20.83 \div 500 = 4.166\%$

c) Tính toán:

- Tổng thời gian đáp ứng cận trên là $5 \times 2 + 3 + 1 = 14$ ms
- Đáp ứng
