Tôi đang có một file ứng dụng học tập lớn (`index.html`) chứa 16 bài học Sinh học 12. Hiện tại tôi muốn **nâng cấp DUY NHẤT phần mô phỏng của:  BÀI 1:  DNA & TÁI BẢN DNA, BÀI 2 - PHIÊN MÃ VÀ DỊCH MÃ, BÀI 3: ĐIỀU HÒA BIỂU HIỆN GENE, BÀI 4: ĐỘT BIẾN GENE, BÀI 5: ĐỘT BIẾN NHIỄM SẮC THỂ**   sang kiến trúc mô phỏng vật lý 60fps trên HTML5 Canvas.

### ⚠️ QUY TẮC BẮT BUỘC (KHÔNG ĐƯỢC VI PHẠM):

1. **GIỮ NGUYÊN 100% CÁC PHẦN KHÔNG LIÊN QUAN:** Tuyệt đối KHÔNG được xóa, sửa đổi, rút gọn hay làm hỏng 15 bài học còn lại, không đụng vào hệ thống bản đồ 3D (Three.js), đồng hồ Pomodoro, hệ thống Quiz, điểm XP/Tim/Streak, hay bố cục giao diện chung của trang web.

2. **CHỈ THAY THẾ ĐÚNG MÔ PHỎNG CỦA BÀI ĐƯỢC CHỈ ĐỊNH:** Chỉ tìm và thay thế logic hiển thị/chạy mô phỏng của đúng bài học tôi yêu cầu ở trên. Nếu tôi gửi kèm code gốc, hãy trả về đầy đủ toàn bộ file gốc với duy nhất phần mô phỏng đó được nâng cấp, hoặc chỉ rõ vị trí thay thế chính xác.

### YÊU CẦU KỸ THUẬT CHO MÔ PHỎNG 60FPS MỚI:

#### 1. Kiến trúc Đồ họa & Vật lý 60fps (HTML5 Canvas)

* Sử dụng một thẻ `<canvas id="dna-sim-canvas">` hỗ trợ màn hình Retina (`window.devicePixelRatio`) với nền lưới phòng thí nghiệm sáng màu (`#f8fafc`).

* Chạy vòng lặp vật lý mượt mà 60fps bằng `requestAnimationFrame`, tính toán `dt = Math.min(0.05, (now - lastFrameTime) / 1000)` nhân với tốc độ mô phỏng (`simSpeed`) và chế độ tăng tốc khi nhấn giữ nút Tua nhanh (`isTurboHeld`).

* Có hiệu ứng vật lý sinh động: chuyển động nhiệt Brown cho các phân tử tự do ở vùng biên, quỹ đạo cong Bezier bậc 2 khi các đơn phân (nucleotide / acid amin) bay vào vị trí lắp ráp, hiệu ứng nảy (`scale` easing) khi khớp cặp, và hệ thống hạt tia lửa (`particles`) khi bẻ gãy hoặc hàn nối liên kết.

* Kết hợp âm thanh phản hồi tổng hợp bằng **Web Audio API** (không dùng file ngoài) cho các sự kiện: `snap` (đứt liên kết), `pair` (khớp cặp), `weld` (hàn nối), và `complete` (hoàn thành giai đoạn).

#### 2. Luồng Học Tập Chia Nhỏ 2 Bước (Progressive Disclosure)

Chia toàn bộ quá trình sinh học của bài này thành **3 Giai đoạn (`stages`)** nối tiếp nhau. Trong mỗi giai đoạn, bắt buộc chia thành **2 Bước nhỏ (`subStep`)**:

* **Bước nhỏ 1 (`subStep = 1` - Khay chuẩn bị):**

  * Trên Canvas chỉ hiển thị trạng thái phân tử tĩnh hiện tại (chưa xuất hiện enzyme của giai đoạn này).

  * Bên dưới Canvas là **Khay thành phần tương tác**, chỉ hiển thị thẻ của đúng các enzyme/nguyên liệu cần dùng cho giai đoạn đó (ghi rõ Tên, Nhãn vai trò, và Mô tả chức năng).

  * Người dùng kích hoạt bằng 1 trong 2 cách: **Kéo-thả (Drag & Drop)** thẻ enzyme từ khay thả thẳng vào vùng mục tiêu nét đứt trên Canvas, hoặc bấm nút **"Tiếp tục / Thực hiện"**.

* **Bước nhỏ 2 (`subStep = 2` - Diễn hoạt 60fps):**

  * Khay chuẩn bị ẩn đi, các enzyme xuất hiện trên Canvas và thực hiện quá trình biến đổi sinh học theo thời gian thực.

  * Khi quá trình của giai đoạn kết thúc, tự động bật **Lớp phủ mờ chuyển bước (`stage-blur-overlay` với `backdrop-filter: blur(8px)`)** đè lên Canvas, hiển thị thẻ tóm tắt kết quả vừa đạt được và nút bấm **"Bắt đầu bước tiếp theo"** để người học chủ động chuyển sang giai đoạn sau.

#### 3. Tương tác Tra cứu Trực tiếp trên Canvas (Click-to-Inspect)

* Khi người dùng **click chuột trực tiếp** vào bất kỳ thành phần nào đang hiển thị trên Canvas (Enzyme, Mạch khuôn, Mạch mới, Liên kết, hoặc các phân tử tự do):

  * Vẽ một vòng tròn định vị nét đứt màu cam (`#f97316`) nhấp nháy xung quanh đối tượng đó trên Canvas.

  * Hiển thị thẻ thông tin chi tiết ngay dưới Canvas gồm: **Tên thành phần**, **Nhãn phân loại**, và **Vai trò sinh học cụ thể**.

#### 4. Cách đóng gói code để ghép an toàn

* Đóng gói dữ liệu và hàm vẽ của bài mô phỏng mới này vào một namespace riêng (ví dụ: `SIM_LESSON_2`) để không xung đột tên biến hay tên hàm với 15 bài học cũ còn lại trong file.