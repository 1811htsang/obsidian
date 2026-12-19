---
tags:
  - lab
---

# Báo cáo Lab 1

Note này trình bày các đáp án để trình bày báo cáo

## Mục 1.4.1

- `BTN1 / User key` là chân `PA1`.
- `BTN2 / Wake-Up` là chân `PA0`.
- `LED1 đến LED4` là các chân từ `PB0` đến `PB3`.
- `LED dùng PWM` là chân `PB0`.
- `UART TX` là chân `PA9`.
- `UART RX` là chân `PA10`.

## Cấu hình TIMER

$$f_{\text{update}} = \frac{f_{\text{TIM}}}{(PSC + 1) \times (ARR + 1)}$$

Trong đó tử số lấy từ cấu hình nguồn của APB1.
