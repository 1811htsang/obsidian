# 1st Track for Extend A0 Index Exam - 30/12/2026 - 1239

- 1B
- 2B
- 3A ($n$ bit tương đương thang đo $2^n$ bậc chia)
- 4A (bậc chia là 4m, xét phần nguyên nên $4.10^{-3} \times 375 = 1.5$)
- 5A
- 6A (66 mod 16 = 4R2, xét quay vòng thì R2 < 16 nằm ở 0)
- 7A (8N1 là tính cả STR + STP, $5 \times 10 \div 9600$)
- 8B $\to$ 8A (I2C là 9 xung nên $8n + 1$ bit)
- 9A (tổng chu kỳ = tick X nhịp)
- 10A
- 11A ($\Delta = (M - C_1) + C_2$)
- 12B
- 13C
- 14A
- 15A
- 16B
- 17C
- 18B
- 19B
- 20A
- 21B $\to$ 21A (Mealy thì cả trạng thái hiện tại và đầu vào hiện tại)
- 22B
- 23C $\to$ 23B (2 input thì $2^2$ tổng kiểm thử, nhưng 2 case trùng lặp nên trừ 1)
- 24A (Công thức Amdahl cực đại là $1 \div (1-p)$)
- 25A
- 26C $\to$ 26A (mức 0 luôn thắng)
- 27A
- 28A $\to$ 28B (Công thức $(30 \times 2 + 5 \times 8)/10$)
- 29B (dùng khoảng chậm nhất)
- 30C

a) Sơ đồ khối:

```ascii
┌──────────────┐    ┌───┐    ┌───┐    ┌───┐
│Cảm biến nhiệt├───▶│ADC├───▶│MCU├───▶│RAM├
└──────────────┘    └───┘    └───┘    └───┘
```

- Cảm biến nhiệt điện áp 0-2.5V
- ADC 10-bits
- RAM 500 mẫu 2 bytes

b) Tính toán:

- Bước lượng tử q là $3.3 \div 2^{10} = 3.22$ mV
- Khi Vin = 1.2 V, giá trị ADC là 372
- Tổng dung lượng là $500 \times 2 = 1000$ bytes

c) Đề xuất:

- Khi Vin = 0V, kỳ vọng là 0
- Khi Vin = 2.5V, kỳ vọng đo được giá trị là 776
