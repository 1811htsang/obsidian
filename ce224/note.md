---
tags:
  - ce224
---

# CE224 Cross-Platform

This page is used for cross platform note on subject CE224 - Design Embedded System.

## Chapter 1

Hệ thống nhúng chia ra làm 3 nhánh con tạo thành là

- Hardware phần cứng
- Software phần mềm
- Mechanical cơ khí

---

| Máy tính PC | Hệ thống nhúng |
| --- | --- |
| Nhiều tính năng | Một chức năng chuyên biệt |
| Đa nhiệm cao | Dùng để điều khiển |

→ Cyber-Physical System

| Thế giới Cyber     | Thế giới Physical         |
| ------------------ | ------------------------- |
| Tính toán phần mềm | Cảm biến, cơ cấu thực thi |
| Xử lý tín hiệu     | Quá trình vật lý          |

---

Ràng buộc phải có của hệ thống nhúng:

- Độ tin cậy
- Ràng buộc tài nguyên và xử lý tranh chấp
- Tính dự đoán trước

| Hard Real-time | Soft Real-time |
| --- | --- |
| Phải đúng deadline | Thường đúng deadline |
| Trễ = Fail | Trễ = Độ tin cậy giảm |

---

Cấu trúc cơ bản của phần cứng hệ thống nhúng bao gồm:

- CPU thực thi
- Bộ nhớ lưu trữ
- Thiết bị I/O

> Vấn đề xảy ra của sự giao thoa là Tính đồng thời - Concurrency

---

Lớp phần mềm thông thường bao gồm

- Application - ASW
- System Software - HAL
- Hardware Layer

---

Chu trình thiết kế chung

```textgram
INPUT
  │
  │
  │        ┌─────────┐
  └───────▶│Modelling│◀────────┐◀───────────┐
           └─────┬───┘         │            │
                 │             │            │
                 │         ┌───┴──┐         │
                 ├────────▶│Design│◀────────┤
                 │         └───┬──┘         │
                 │             │            │
                 │             │       ┌────┴───┐
                 └────────────▶└──────▶│Analysis│
                                       └────────┘
```

- Modelling sử dụng biểu thức toán học và FSM để bắt chước
- Design thông qua việc cấu trúc hóa về phần cứng, kiến trúc phần mềm và chuẩn giao tiếp
- Analysis là bước cuối cùng thông qua mô xẻ - dissection để kiểm thử tinh đúng đắn và an toàn

---

Kiến trúc phân khúc thấp

- CPU 4-bit/8-bit
- Bộ nhớ dưới 64KB
- Chi phí < 10$
- Công suất từ 1-10mW/MIPS
- Pin cúc áo và thời gian hoạt động hàng năm

Kiến trúc phân khúc trung bình

- CPU 16-bit


## Chapter 7

Tính toán so sánh lõi CPU

Bảng so sánh đồng bộ và song song

| | Single Core | Multi Core |
| --- | --- | --- |
| Concurrency | Đa nhiệm xen kẽ | Song song thật sự |
| Race condition | Ở context switch | Anytime |

Fixed-point / SIMD / DSP

Superscalar → Branch prediction dependency

VLIW → Parallel is depend on compiler

GPU / SIMT

Đa lõi dị thể là sự phổ biến của hệ thống nhúng

Định luận Amdahl $S(n) = 1/((1-p)+p/n)$

→ Muốn nhanh hơn thì giảm tuần tự trước rồi tính đến song song

Đa lõi đồng nhất → cùng tập lệnh + hiệu năng

Đa luồng phần cứng (SMT/HyperThreading)

Hiện tượng interference khi phân tích đa lõi không an toàn → Cần giải pháp phần cứng + phần mềm

Network-on-Chip

UMA VS NUMA

Yêu cầu về đồng nhất

- Read phải thấy lần ghi gần nhất
- Mọi lần ghi phải có thứ tự và cho phép tất cả các lõi nhìn thấy

Giao thức MSI trong xử lý đồng nhất

UMA thì thống nhất

NUMA chia ra từng cụm riêng biệt và xử lý bất đồng bộ -> Vị trí quyết định hiệu năng bên cạnh thuật toán

SMP/AMP → SMP là phổ biến hiện nay nhưng cần các cơ chế đồng bộ và tự cân bằng tải, AMP thì dễ tiếp cận và có thể phân tích

MSP - Master-Slave Processing

Hypervisor để phân bổ tài nguyên giữa 2 OS

Time-shared/Space-shared

Group scheduling

Global / Parition sheduling

Dhall Effect

Phân vùng và xử lý phân phối tài nguyên CPU

Critical Path scheduling (Hu scheduling)

Richard’s anomalies

mutex anomalies
