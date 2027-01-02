# Sổ quỹ thu chi

Ứng dụng sổ quỹ tiếng Việt, đơn vị VNĐ, chạy hoàn toàn trong trình duyệt và mở được khi mất mạng.

- `index.html`, `style.css`, `app.js`: giao diện và tính toán
- `export.js`: tạo file Excel/CSV
- `sw.js`: chạy khi mất mạng. Khi sửa CSS/JS, tăng số `?v=` ở `index.html` và `sw.js`

Số liệu thu chi lưu trong trình duyệt của từng máy và, nếu bật đồng bộ, trong dự án Firebase riêng của chủ sổ. Không có số liệu nào nằm trong kho này. `sync.js` lo phần đồng bộ; quyền đọc và ghi do Rules của Firestore quyết định. Có 3 tài khoản độc lập: VCB – A MẬP, FUNNIE DO (6 hũ, kèm Quỹ tiết kiệm riêng là sổ `save` tách biệt và các khoản cho vay `loans`, `pays`, các khoản vay nợ `debts`, `repays`), FUNNIE DO & VINCENT VO (3 quỹ có mục tiêu). Chuyển nội bộ ghi hai dòng cùng mã ở hai sổ.

Dùng nút **Sao lưu** trong Cài đặt để giữ bản dự phòng; đừng tải file sao lưu lên đây vì kho là công khai.
