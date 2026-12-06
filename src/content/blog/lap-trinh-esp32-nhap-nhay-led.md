---
title: 'Bắt đầu với ESP32: Viết chương trình nhấp nháy đèn LED bằng ESP-IDF'
description: 'Hướng dẫn từng bước tạo dự án đầu tiên trên ESP32 và giải thích cấu trúc hàm app_main cơ bản trong môi trường ESP-IDF.'
pubDate: '2026-12-05 15:30:00'
tags: ['ESP32', 'ESP-IDF', 'Lập trình nhúng', 'C']
categories: ['Lập trình']
---

Trong bài viết chia sẻ kiến thức đầu tiên này, mình sẽ ghi lại quy trình tạo một dự án cơ bản nhất khi làm việc với vi điều khiển **ESP32** trên bộ công cụ **ESP-IDF**: điều khiển nhấp nháy đèn LED (Blink).

## 1. Chuẩn bị phần cứng và môi trường

Để thực hành bài này, bạn chỉ cần chuẩn bị:
* Một bo mạch phát triển **ESP32** (ví dụ ESP32 DevKit V1).
* Cáp Micro-USB hoặc USB Type-C truyền được dữ liệu.
* Đã cài đặt sẵn môi trường **ESP-IDF** trên máy tính (bài này dùng dòng ESP-IDF v5.x).

> **Lưu ý:** Trên nhiều bo ESP32 DevKit V1, đèn LED tích hợp được nối với chân **GPIO 2**. Tuy nhiên không phải bo nào cũng vậy: một số bo chỉ có đèn báo nguồn, còn các bo **ESP32-S3** thường dùng đèn LED RGB nối ở chân khác (cần thư viện riêng) nên code dưới đây sẽ không làm đèn nhấp nháy. Hãy kiểm tra sơ đồ chân (pinout) của bo bạn đang dùng, hoặc nối một đèn LED ngoài qua điện trở khoảng 220Ω vào một chân GPIO bất kỳ rồi sửa `BLINK_GPIO`.

## 2. Tạo dự án mới

Mở **ESP-IDF PowerShell** (Windows) hoặc terminal đã chạy `. ./export.sh` (Linux/macOS), rồi chạy:

```bash
idf.py create-project blink
cd blink
```

Lệnh trên tạo sẵn thư mục `blink` với cấu trúc cơ bản, trong đó file mã nguồn chính là `main/blink.c`.

## 3. Mã nguồn chương trình (`main/blink.c`)

Xóa nội dung cũ của `main/blink.c` và thay bằng đoạn code sau. Chương trình dùng thư viện `driver/gpio.h` và `freertos/FreeRTOS.h` của ESP-IDF để bật/tắt đèn LED mỗi 1 giây:

```c
#include <stdio.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "driver/gpio.h"

// Định nghĩa chân GPIO nối với đèn LED trên mạch
#define BLINK_GPIO 2

void app_main(void)
{
    // 1. Đặt lại trạng thái mặc định cho chân GPIO
    gpio_reset_pin(BLINK_GPIO);

    // 2. Cấu hình chân GPIO ở chế độ xuất tín hiệu (Output)
    gpio_set_direction(BLINK_GPIO, GPIO_MODE_OUTPUT);

    while (1) {
        printf("Đang BẬT đèn LED...\n");
        gpio_set_level(BLINK_GPIO, 1);
        vTaskDelay(pdMS_TO_TICKS(1000)); // Chờ 1000ms (1 giây)

        printf("Đang TẮT đèn LED...\n");
        gpio_set_level(BLINK_GPIO, 0);
        vTaskDelay(pdMS_TO_TICKS(1000)); // Chờ 1000ms (1 giây)
    }
}
```

### Hàm `app_main` hoạt động thế nào?

Khi ESP32 khởi động, bootloader sẽ nạp chương trình, ESP-IDF khởi tạo hệ điều hành thời gian thực **FreeRTOS**, rồi tạo một task chính gọi hàm `app_main()`. Đây là điểm bắt đầu của chương trình, tương tự `main()` trong C thông thường. Vì `app_main` là một task nên ta dùng `vTaskDelay()` để nhường CPU trong lúc chờ, thay vì vòng lặp rỗng chiếm CPU.

> Nếu màn hình log hiển thị lỗi font ở các dòng tiếng Việt, hãy đảm bảo file được lưu bằng mã hóa **UTF-8**, hoặc đổi nội dung `printf` sang không dấu.

## 4. Biên dịch và nạp code xuống mạch

Trong thư mục dự án, chạy lần lượt các lệnh sau:

```bash
# Chọn dòng chip đích (ví dụ esp32 hoặc esp32s3), chỉ cần chạy một lần
idf.py set-target esp32

# Biên dịch dự án
idf.py build

# Nạp chương trình vào mạch và mở màn hình theo dõi log
idf.py flash monitor
```

Nếu cần chỉ rõ cổng, thêm tham số `-p`, ví dụ `idf.py -p COM3 flash monitor` trên Windows hoặc `-p /dev/ttyUSB0` trên Linux. Để thoát màn hình theo dõi log, nhấn `Ctrl + ]`.

Nếu thấy dòng chữ `Đang BẬT đèn LED...` và `Đang TẮT đèn LED...` hiện lên màn hình cùng đèn LED trên bo mạch nhấp nháy đều đặn mỗi giây là bạn đã thành công!

---

*Hẹn gặp lại các bạn ở những bài ghi chép tiếp theo về giao tiếp Wi-Fi và cảm biến trên ESP32.*
