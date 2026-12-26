# Cheat Sheet Cấu Hình `llama.cpp` (`llama-server`)

Tài liệu tham khảo nhanh bộ tham số tối ưu cho **CPU thuần (`-ngl 0`)**, ưu tiên **nhẹ RAM, tốc độ ổn định và tương thích Tool Calling / MCP** trên hệ thống 2 máy:

- **ThinkPad X1 Carbon Gen 9 (16GB RAM, Windows):** 4 nhân vật lý (`--threads 4`).
- **Asus Vivobook Flip 14 TM420IA (8GB RAM, Linux):** Ryzen 3 4300U, 4 nhân / 4 luồng (`--threads 4`).

## 1\. Các kịch bản lệnh chạy sẵn (Copy & Paste)

### Kịch bản A: Model chính (`Qwen 3.5 2B Q4_K_M`) — Context 8K (Khuyên dùng)

Dành cho tổng hợp note Obsidian, RAG chuẩn và hỗ trợ code/Cline.

```bash
llama-server \
  -m Qwen3.5-2B-Q4_K_M.gguf \
  --alias qwen3.5-2b-main \
  --host 127.0.0.1 \
  --port 8080 \
  -c 8192 \
  -ngl 0 \
  --threads 4 \
  -b 512 -ub 256 \
  -np 1 \
  --jinja

```

### Kịch bản B: Model chính — Context 16K (Nén KV-cache tiết kiệm RAM)

Dùng khi cần đọc nhiều section Markdown dài (Parent-Document Retrieval) trên ThinkPad 16GB RAM.

```bash
llama-server \
  -m Qwen3.5-2B-Q4_K_M.gguf \
  --alias qwen3.5-2b-main \
  --host 127.0.0.1 \
  --port 8080 \
  -c 16384 \
  -ngl 0 \
  --threads 4 \
  -b 512 -ub 256 \
  -np 1 \
  -ctk q8_0 -ctv q8_0 \
  --jinja

```

### Kịch bản C: Model phụ / Router & Tool Caller (`Qwen 2.5 1.5B` hoặc `0.5B`)

Chạy trên **Asus Vivobook Linux 8GB RAM** (mở lắng nghe mạng LAN) với context nhỏ để tối ưu tốc độ phân loại và xuất JSON.

```bash
llama-server \
  -m Qwen2.5-1.5B-Instruct-Q4_K_M.gguf \
  --alias qwen-router \
  --host 0.0.0.0 \
  --port 8081 \
  -c 2048 \
  -ngl 0 \
  --threads 4 \
  -b 256 -ub 128 \
  -np 1 \
  --temp 0.1 \
  --jinja

```

> *Lưu ý bảo mật:* Nếu dùng `--host 0.0.0.0`, hãy giới hạn truy cập cổng `8080`/`8081` qua firewall (`ufw`) chỉ cho phép IP của máy ThinkPad.

## 2\. Chạy CLI tối giản (Khi không cần tinh chỉnh sâu)

Dùng khi bạn muốn khởi động nhanh một phiên `llama-server` hoặc `llama-cli` chỉ với các cờ thiết yếu nhất mà không phải gõ nhiều dòng:

### `llama-server` tối giản (chạy nền \+ hỗ trợ MCP/Tool Calling)

```bash
llama-server -m Qwen3.5-2B-Q4_K_M.gguf -c 8192 -ngl 0 -t 4 -np 1 --jinja --port 8080
```

### `llama-cli` tối giản (hỏi đáp nhanh 1 lượt hoặc chế độ chat trên Terminal)

```bash
# Hỏi đáp 1 lần rồi thoát (hợp gọi từ script tự động)
llama-cli -m Qwen3.5-2B-Q4_K_M.gguf -c 4096 -ngl 0 -t 4 -n 256 -p "Tóm tắt ngắn khái niệm state machine"

# Chế độ trò chuyện tương tác trực tiếp trên terminal
llama-cli -m Qwen3.5-2B-Q4_K_M.gguf -c 4096 -ngl 0 -t 4 -cnv
```

&nbsp;

| Cờ tối giản | Ý nghĩa nhanh |
| :---- | :---- |
| `-m` | Đường dẫn file `.gguf` |
| `-c` | Context size (`2048` / `4096` / `8192`) |
| `-ngl 0` | CPU thuần, tránh lỗi compute iGPU |
| `-t 4` | Số nhân vật lý CPU (ThinkPad & Ryzen 3 4300U) |
| `-np 1` | Chỉ giữ 1 slot KV-cache (chỉ dùng cho `llama-server`) |
| `--jinja` | Bật template chat chuẩn và JSON Tool Calling cho MCP |
| `-n` | Giới hạn số token sinh ra (dùng với `llama-cli`) |
| `-cnv` | Bật chế độ hội thoại tương tác (dùng với `llama-cli`) |

## 3\. Cấu hình & Sử dụng với MCP Server (Obsidian Local REST API)

### Các tham số `llama-server` bắt buộc khi ghép với MCP / Client (Cline, script Python)

- **`--jinja`:** Bắt buộc để server hiểu mảng `tools` trong request `/v1/chat/completions` và trả về `finish_reason: "tool_calls"` đúng chuẩn OpenAI.  
- **`--temp 0.0` đến `0.2`:** Nên hạ thấp nhiệt độ khi dùng cho bước **Router / Tool Calling** để tránh model nhỏ (`0.5B`–`2B`) bị "sáng tạo" sai tên hàm hoặc hỏng cú pháp JSON.  
- **`-np 1` & `-c 8192`:** Giữ cố định 1 slot và giới hạn context an toàn để schema của 3–4 tool không đẩy tràn KV-cache.

### Cấu hình kết nối từ Client (Cline / MCP Host)

Trỏ provider dạng **OpenAI Compatible** về địa chỉ `llama-server`:

```bash
Base URL: http://127.0.0.1:8080/v1   (hoặc http://<IP_Vivobook>:8081/v1 cho Router)
API Key : not-needed                 (bỏ trống hoặc điền chuỗi bất kỳ)
Model ID: qwen3.5-2b-main            (khớp chính xác giá trị cờ --alias)
```

### Quy tắc vàng khi bọc MCP Server cho model nhỏ (`2B` / `1.5B`)

1. **Giới hạn 3–4 tool phẳng:** Chỉ giữ `search_notes`, `read_note`, `append_inbox`, `update_note_section`. Không bật cùng lúc quá nhiều MCP server (filesystem, git, browser...) để tránh làm loãng context.  
2. **An toàn thao tác ghi (Staging):** Mặc định dùng `append_inbox` (ghi mới vào `Inbox/`) thay vì cho phép `delete_note` hay ghi đè toàn bộ file chính.  
3. **Cắt ngắn đầu ra (Output Truncation):** Code Python/Node bọc MCP phải tự cắt ngắn kết quả trả về (ví dụ tối đa `2000–3000` ký tự mỗi lần gọi `read_note`/`search_notes`) để bảo vệ `-c 8192`.  
4. **Quy tắc quy đổi token an toàn:** Với nội dung hỗn hợp Việt–Anh \+ Markdown/code, ước lượng thô **`2–3` ký tự ≈ `1` token** (đừng dùng `chars / 4`).

### Kiểm tra nhanh Tool Calling qua `curl`

```bash
curl http://127.0.0.1:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3.5-2b-main",
    "temperature": 0.1,
    "messages": [{"role": "user", "content": "Tìm giúp tôi note về bearing fault"}],
    "tools": [{
      "type": "function",
      "function": {
        "name": "search_notes",
        "description": "Tim note trong Obsidian theo tu khoa",
        "parameters": {
          "type": "object",
          "properties": {"query": {"type": "string"}},
          "required": ["query"]
        }
      }
    }]
  }'
```

*Dấu hiệu thành công:* JSON trả về có `"finish_reason": "tool_calls"` và mảng `message.tool_calls` chứa `"name": "search_notes"` cùng tham số `{"query": "bearing fault"}`.

## 4\. Giải thích các nhóm tham số quan trọng

| Tham số (Cờ ngắn / Dài) | Giá trị khuyến nghị | Tác dụng & Lý do chọn |
| :---- | :---- | :---- |
| **`-m` / `--model`** | Đường dẫn `.gguf` | Trỏ tới file trọng số model đã lượng tử hóa (ưu tiên `Q4_K_M`). |
| **`--alias`** | Tên ngắn gọn | Tên định danh trả về tại `/v1/models` (dùng khi cấu hình Cline / Copilot). |
| **`-c` / `--ctx-size`** | `2048` (Router) / `8192` (Main) | Tổng kích thước cửa sổ ngữ cảnh (input \+ output). Tăng quá cao sẽ ngốn RAM KV-cache. |
| **`-ngl` / `--n-gpu-layers`** | **`0`** | Ép chạy CPU thuần, triệt tiêu lỗi `500 compute error` trên iGPU. |
| **`-t` / `--threads`** | **`4`** | Số luồng CPU sinh token. Khớp đúng số nhân vật lý (4) giúp tốc độ tối ưu, không gây tranh chấp luồng. |
| **`-b` / `--batch-size`** | `512` (Main) / `256` (Router) | Kích thước lô tối đa khi nạp prompt (giảm từ `2048` mặc định xuống để hạ đỉnh RAM). |
| **`-ub` / `--ubatch-size`** | `256` (Main) / `128` (Router) | Kích thước lô vật lý xử lý mỗi bước trên CPU. |
| **`-np` / `--parallel`** | **`1`** | Số yêu cầu xử lý song song. **Bắt buộc để `1`** khi dùng cá nhân để tránh nhân nhiều lần bộ nhớ KV-cache. |
| **`--jinja`** | *(Cờ bật)* | Bắt buộc bật để `llama-server` dùng đúng template chat và hỗ trợ chuẩn **tool calling (JSON)**. |
| **`-ctk` / `-ctv`** | `q8_0` (khi bật 16K) | Lượng tử hóa KV-cache (K và V) xuống 8-bit, giảm đáng kể RAM khi chạy ngữ cảnh dài. |
| **`--temp`** | `0.1` (Router) / `0.6` (Main) | Độ ngẫu nhiên: để thấp (`0.0–0.2`) khi cần xuất JSON/gọi tool chuẩn xác. |
| **`--no-flash-attn`** / **`-fa off`** | *(Mặc định tắt)* | Giữ tắt Flash Attention khi chạy CPU thuần để tránh lỗi kernel/tương thích. |

## 5\. Quy đổi từ thiết lập LM Studio sang cờ `llama.cpp`

| Thiết lập trên LM Studio | Cờ tương ứng trên `llama-server` | Giá trị tối ưu |
| :---- | :---- | :---- |
| Context Length | `-c` / `--ctx-size` | `2048` / `8192` |
| GPU Offload | `-ngl` / `--n-gpu-layers` | `0` |
| CPU Thread Pool Size | `-t` / `--threads` | `4` |
| Evaluation Batch Size | `-b` / `--batch-size` | `512` |
| Physical Batch Size | `-ub` / `--ubatch-size` | `256` |
| Max Concurrent Predictions | `-np` / `--parallel` | `1` |
| Offload KV Cache to GPU | *(Tắt tự động khi `-ngl 0`)* | Không offload |
| Flash Attention | `-fa off` | `Off` |
| K/V Cache Quantization | `-ctk q8_0 -ctv q8_0` | Tùy chọn (hữu ích ở `16K`) |
| Temperature | `--temp` | `0.1` (Router) / `0.6` (Main) |

## 6\. Lệnh kiểm tra nhanh sau khi khởi động

- **Kiểm tra server đã sẵn sàng và đúng alias:**

```bash
curl http://127.0.0.1:8080/v1/models

```

   *(Thay `127.0.0.1` bằng IP LAN của Vivobook Linux nếu gọi từ ThinkPad).*

- **Kiểm tra phản hồi và tốc độ sinh token (TTFT / tok/s):**

```bash
curl http://127.0.0.1:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3.5-2b-main",
    "messages": [{"role": "user", "content": "ping"}],
    "max_tokens": 20
  }'

```

- **Theo dõi mức RAM và số token thực tế:**
  - Quan sát dòng log `prompt eval time` (kiểm tra số token nạp vào thực tế so với trần `-c`) và `eval time` (tốc độ token/giây) trực tiếp trên cửa sổ terminal chạy `llama-server`.
  - Dùng `htop` (Linux) hoặc Task Manager (Windows) đảm bảo RAM trống luôn giữ ở mức an toàn (không đẩy sang swap/pagefile).
