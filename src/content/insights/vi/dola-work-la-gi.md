---
title: "Dola Work là gì? AI agent trong Lark giao thành phẩm, không chỉ lời khuyên"
description: "Dola Work là AI agent nằm ngay trong Lark: bạn đặt mục tiêu, Dola lên kế hoạch, lấy bối cảnh từ Lark và trả về tài liệu, Base hay báo cáo dùng được ngay. Tổng hợp cách dùng, ví dụ thực tế và cơ chế quản trị."
date: 2026-12-08
lang: vi
cover: /images/site/news/dola-work.webp
category: Lark AI
author: Đội ngũ Spark
---

Phần lớn nhân viên đã dùng AI trong công việc, nhưng thường theo một kiểu: hỏi chatbot, nhận lại một đoạn chữ, rồi tự làm tiếp. **Dola Work** thay đổi cách làm đó. Đây là AI agent nằm ngay trong Lark: bạn đặt mục tiêu, Dola tự làm phần còn lại và trả về thành phẩm.

Bài viết tổng hợp Dola Work là gì, giao diện có những gì, bốn cách dùng phổ biến kèm ví dụ thực tế, và cách doanh nghiệp quản trị Dola.

## Dola Work là gì?

Dola Work là AI agent được tích hợp trong Lark. Cách làm việc gồm ba bước:

<ol class="steps">
<li><b>Đặt mục tiêu.</b> Ví dụ: "Chuẩn bị buổi review quý 4 với ban lãnh đạo."</li>
<li><b>Dola làm phần còn lại.</b> Tự lên kế hoạch các bước, lấy bối cảnh từ Lark và dùng công cụ phù hợp để làm.</li>
<li><b>Xong.</b> Bản trình bày sẵn sàng, được lưu vào Drive của bạn.</li>
</ol>

Dola có sẵn trong Lark, người dùng đăng nhập bằng chính tài khoản Lark, và Dola chỉ thấy những gì người đó đã có quyền xem.

## AI ở nơi làm việc còn thiếu gì, và Dola trả lời ra sao

| Hôm nay | Với Dola Work |
|---|---|
| AI cho lời khuyên, bạn tự làm. Nghiên cứu, làm deck, nhập liệu vẫn là việc của bạn. | **Làm ra thành phẩm.** Tự lên các bước, dùng công cụ và giao tài liệu, slide, web report trình bày được. |
| Mỗi cuộc chat bắt đầu từ số 0, phải dán lại bối cảnh, file và quyết định tuần trước. | **Hiểu doanh nghiệp của bạn.** Bắt đầu từ chat, tài liệu, cuộc họp và dữ liệu team đã có trong Messenger, Docs, Meetings, Base. |
| Dùng AI rời rạc: tài khoản cá nhân, dữ liệu nằm ngoài, không biết ai đang dùng gì. | **An toàn, quản trị được.** Đăng nhập bằng danh tính doanh nghiệp, kế thừa phân quyền, quản lý trong Admin console. |

## Giao diện Dola có gì

- **Thanh bên** với bốn mục chính để quản lý việc đang làm, việc đã lên lịch và thư viện.
- **Máy tính cục bộ hay đám mây**: chọn nơi Dola chạy tác vụ.
- **Chọn dự án** để gom bối cảnh của một đầu việc vào một chỗ.
- **Hỏi khi cần**: Dola dừng lại hỏi khi thiếu thông tin thay vì tự đoán.
- **Kiến thức doanh nghiệp**: bật lên để Dola tìm câu trả lời trong tri thức của công ty và dẫn nguồn.
- **Kỹ năng** như video sáng tạo, thiết kế, chép lời âm thanh, bảng tính, trang chiếu, PDF, tài liệu Word.
- **Trình kết nối** tới các hệ thống khác.
- **Chọn model** cho từng việc và chỉnh mức độ suy luận.

<figure>
<img src="/images/site/news/dola-ui-skills.webp" alt="Ô chat của Dola với danh sách kỹ năng và các tùy chọn Máy tính cục bộ, Dự án, Hỏi khi cần, Kiến thức doanh nghiệp" width="744" height="386" loading="lazy" />
<figcaption>Ô chat của Dola: chọn kỹ năng, nơi chạy, dự án, kiến thức doanh nghiệp và model. Ảnh: Dola Hands-on workshop.</figcaption>
</figure>

Mẹo chọn model: việc rất đơn giản như sửa chính tả, dịch câu ngắn dùng model nhẹ (ví dụ Dola 2.1 Lite, mức suy luận thấp); việc cần nghĩ sâu như phân tích, logic nhiều bước, ra quyết định dùng model mạnh hơn (ví dụ GPT 6.1 Sol, mức suy luận cao).

## Bốn cách dùng Dola trong công việc hằng ngày

### 1. Hỏi: câu hỏi nghiệp vụ, câu trả lời có nguồn

Hỏi Dola như hỏi một đồng nghiệp nắm hết tài liệu công ty. Dola trả lời từ Docs, Wiki và biên bản họp, kèm link gốc, không phải một danh sách link để bạn tự tìm tiếp.

> Tóm tắt các quyết định đã chốt trong các cuộc họp của tôi tuần này. Với mỗi quyết định, ghi: ai chốt, deadline nếu có, và link tới biên bản hoặc tài liệu gốc.

Khi tra cứu quy trình nội bộ, có thể yêu cầu Dola trả lời ngắn, kèm link tài liệu gốc, và chỉ ra chỗ các tài liệu nói khác nhau. Nếu câu trả lời chưa có nguồn, hãy hỏi lại: "Chỉ ra tài liệu gốc cho từng ý".

### 2. Tạo: một yêu cầu, ra tài liệu dùng được ngay

Không phải bản nháp để sửa tiếp. Một yêu cầu cho ra report, deck, sheet, dashboard hoặc biên bản, từ bối cảnh thật của doanh nghiệp.

> Đọc trao đổi trong nhóm "Mở cửa hàng mới" 7 ngày qua. Viết biên bản 1 trang: vấn đề đã bàn, quyết định đã chốt, việc còn treo và ai đang giữ. Mỗi ý kèm link tới tin nhắn gốc. Tạo thành Lark Doc.

Có thể làm tiếp ngay trong cùng cuộc chat: từ kết quả vừa hỏi, viết báo cáo tuần 1 trang gửi team, hoặc phân tích file doanh số, rút ra 3 insight và làm thành web report để chia sẻ. Nếu tài liệu chưa đúng ý, không cần viết lại prompt từ đầu, chỉ cần nói thẳng chỗ cần sửa.

### 3. Dựng: công cụ cho cả team, không cần chờ IT

Mô tả nhu cầu bằng lời, Dola dựng Lark Base có bảng, view, workflow, hoặc một web app chia sẻ được cho cả team. Ví dụ với doanh nghiệp có 20 chi nhánh ở 4 khu vực:

- **Vận hành chi nhánh**: gom checklist mở ca, đóng ca và sự cố về một chỗ, tự giao việc cho đúng người và cảnh báo khi quá hạn.
- **Chăm sóc khách hàng**: đưa mọi yêu cầu từ hotline, fanpage, Zalo OA, email và tại chi nhánh thành ticket ở một chỗ, có SLA rõ ràng và chỉ ra nhóm lỗi gốc cần sửa.

<figure>
<img src="/images/site/news/dola-build-base.webp" alt="Lark Base Chăm sóc khách hàng do Dola dựng, với các bảng Chi nhánh, Bộ phận xử lý, Cấu hình SLA, Khách hàng, Ticket" width="1322" height="630" loading="lazy" />
<figcaption>Base Chăm sóc khách hàng do Dola dựng từ một prompt. Ảnh: Dola Hands-on workshop.</figcaption>
</figure>

### 4. Thực thi: việc lặp lại, tự chạy đến khi xong

Việc hằng ngày, hằng tuần được đặt lịch một lần rồi tự chạy. Với hệ thống không nối được API, Dola có thể thao tác qua trình duyệt. Kết quả gửi về cho bạn, không ai phải làm tay lại.

> Mỗi sáng 8h, đọc Base Vận hành chi nhánh. Tìm các chi nhánh chưa nộp checklist mở ca hôm qua, sự cố đã quá hạn và sự cố mức Cao hoặc Khẩn còn mở. Gửi tôi tin nhắn tóm tắt 3 việc cần làm hôm nay, mỗi việc ghi chi nhánh, lý do, ai nên xử lý.

<figure>
<img src="/images/site/news/dola-run-report.webp" alt="Báo cáo chăm sóc khách hàng hằng tuần do Dola tự tổng hợp, liệt kê các ticket vi phạm SLA" width="1060" height="552" loading="lazy" />
<figcaption>Báo cáo CSKH tuần do Dola tự chạy mỗi thứ Sáu từ dữ liệu Base. Ảnh: Dola Hands-on workshop.</figcaption>
</figure>

## Tạo hình ảnh và video

Dola còn tạo được ảnh và video cho marketing. Cách làm hiệu quả là tạo ảnh trước, sau đó dùng chính ảnh đó làm tham chiếu để tạo video ngắn khoảng 10 giây, giữ nguyên hình dáng sản phẩm và các chữ có sẵn trên ảnh. Video AI vẫn có thể làm lệch chữ và chi tiết, nên cần kiểm tra trước khi dùng.

<figure>
<img src="/images/site/news/dola-ai-image.webp" alt="Ảnh quảng cáo mỹ phẩm khung vuông do Dola tạo" width="650" height="606" loading="lazy" />
<figcaption>Ảnh quảng cáo mỹ phẩm khung vuông 1:1 do Dola tạo từ một prompt mô tả chi tiết. Ảnh: Dola Hands-on workshop.</figcaption>
</figure>

## Ví dụ bán lẻ: quản lý phòng livestream

Đằng sau mỗi buổi live bán hàng có năm việc: chọn sản phẩm, chuẩn bị buổi live (slide, kịch bản host, teaser), kiểm tra phòng live trong lúc phát, cắt clip đăng lại và tổng kết. Kết quả bán được gì sẽ quyết định sản phẩm cho buổi sau.

Ví dụ ở bước chọn sản phẩm, chỉ với một yêu cầu "Buổi live Black Friday nên bán gì?", Dola:

- Tìm trong 3 nhóm chat và 2 biên bản họp liên quan.
- Đọc doanh số và tồn kho quý 3.
- Kiểm tra giá đối thủ trên 2 sàn.
- Viết danh sách sản phẩm mùa này, kèm lý do và trích nguồn.

Cách làm tương tự áp dụng cho phiếu kiểm tra cửa hàng, đối soát doanh thu POS với sổ kế toán, hay dashboard cửa hàng tự làm mới mỗi tuần.

## Bảo mật và quản trị

Nhân viên đã dùng AI rồi. Câu hỏi là họ dùng thứ công ty quản được, hay không. AI tự phát (shadow AI) thường đi kèm ba vấn đề: tài khoản AI cá nhân nằm ngoài kiểm soát của công ty, dữ liệu khách hàng và kinh doanh bị dán vào đó, và không ai biết ai đang dùng gì.

Dola Work xử lý theo cách khác:

- **Danh tính doanh nghiệp**: nhân viên đăng nhập bằng tài khoản Lark của công ty.
- **Kế thừa phân quyền**: Dola chỉ thấy những gì người dùng đã có quyền xem trong Lark.
- **Quản lý tập trung**: quản trị viên kiểm soát việc sử dụng trong Admin console.

## Bắt đầu với Dola cùng Spark

Dola làm việc tốt nhất khi dữ liệu trong Docs, Wiki và Base được tổ chức rõ ràng. Là Lark Platinum Partner, Spark giúp doanh nghiệp chuẩn bị dữ liệu và phân quyền, chọn các tình huống nên áp dụng trước, và đào tạo từng phòng ban dùng Dola trong công việc thực tế.
