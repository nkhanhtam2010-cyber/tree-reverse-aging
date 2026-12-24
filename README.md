# G Reverse Aging

G stands for Genius. A bilingual static website. Home presents a proposed organization and 14 open problems. Blog is titled *Aging Reversal, Share Genius*. Contact uses email. No posts ship with the site.

## Đăng bài

1. Viết bằng Markdown (.md) hoặc Word (.docx). Với Google Docs hãy tải bản Word. Dùng Heading 1 làm tiêu đề đầu tiên hoặc viết `# Tiêu đề` trong Markdown.
2. Đặt tên theo ngày, ví dụ `2026-12-24-do-luong.docx`. Ngày trong tên file dùng để hiển thị và sắp xếp, không hẹn giờ. Dùng một định dạng cho mỗi bài. Đổi tên file sẽ đổi URL.
3. Chỉ đưa bản hoàn chỉnh muốn công khai vào `posts/`. Không đưa bản nháp, ghi chú nội bộ, dữ liệu riêng tư hay tài liệu chưa có quyền đăng vào Git. Xóa các bình luận, chấp nhận hoặc từ chối chỉnh sửa theo dõi trước khi xuất Word.
4. Chạy `npm ci`, `npm test` và `npm run build` từ thư mục gốc với Node 22 hoặc 24. Xem thử bằng `python3 -m http.server 8000 -d dist`. Kiểm tra ảnh, tiêu đề, liên kết và định dạng trong trình duyệt tại http://localhost:8000/blog/.
5. Commit và push vào main. Khi Vercel đã liên kết với repository, Vercel tự build lại. Cấu hình dùng vercel.json, thư mục xuất là dist. Nếu triển khai thủ công, đẩy mã nguồn đã cập nhật sang Vercel.

Nội dung bài giữ nguyên ngôn ngữ tác giả trên cả hai giao diện. Hỗ trợ ảnh nhúng Word (PNG, JPEG, GIF, WebP) và ảnh Markdown qua HTTPS hoặc đường dẫn tuyệt đối dưới /assets/. Bố cục phức tạp, phương trình và biểu đồ Word cần soát lại khi chuyển sang HTML. Chỉ dùng file từ nguồn tin cậy.

## Chỉnh nội dung

- `map.mjs` chứa 3 nhánh và 4 nhóm vấn đề. P12 và P13 đã bỏ. Giữ mã của mục cũ để giữ liên kết.
- `build.mjs` tạo trang HTML cho / và /vi/. Nếu thay số lượng vấn đề, sửa cả số trên trang chủ và kiểm thử.
- `articles.mjs` chuyển đổi và lọc HTML của bài viết. Bài có tiêu đề, nội dung và ngày tùy chọn trong tên file.
- `assets/` chứa phong cách hiển thị, hình ảnh và chuyển động. Phông chữ Newsreader và DM Sans đi kèm giấy phép khi build.
