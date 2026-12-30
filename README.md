# TH01 – My Notes: Ứng dụng ghi chú đa màn hình

## 1. Giới thiệu

**My Notes** là ứng dụng ghi chú được xây dựng bằng React Native và Expo, hỗ trợ tạo, xem, chỉnh sửa, xóa, tìm kiếm và quản lý ghi chú thông qua giao diện đa màn hình.

## 2. Danh sách chức năng

| Chức năng | Trạng thái |
|---|---|
| Hiển thị danh sách ghi chú | Hoàn thành |
| Tạo ghi chú mới | Hoàn thành |
| Xem chi tiết ghi chú | Hoàn thành |
| Chỉnh sửa ghi chú | Hoàn thành |
| Xóa ghi chú có xác nhận | Hoàn thành |
| Tìm kiếm ghi chú | Hoàn thành |
| Đánh dấu yêu thích | Hoàn thành |
| Lọc ghi chú yêu thích | Hoàn thành |
| Giao diện tương thích PC và điện thoại | Hoàn thành phần bố cục |

Các chức năng trên đã được triển khai trong mã nguồn. Kết quả kiểm thử thực tế được trình bày riêng tại mục 6.

## 3. Công nghệ sử dụng

- React Native: Xây dựng giao diện ứng dụng.
- Expo: Môi trường phát triển và chạy ứng dụng.
- JavaScript: Ngôn ngữ lập trình.
- React Hooks: Quản lý trạng thái và dữ liệu.
- React Navigation: Điều hướng giữa các màn hình.
- Expo Vector Icons: Hiển thị biểu tượng.

## 4. Cấu trúc dự án

```text
TH01-MyNotes/
│
├── components/
│   ├── NoteCard.js
│   ├── SearchBar.js
│   ├── EmptyState.js
│   └── PrimaryButton.js
│
├── context/
│   └── NotesContext.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── DetailScreen.js
│   └── EditorScreen.js
│
├── images/
│   ├── 01-home.png
│   ├── 02-create-note.png
│   ├── 03-note-detail.png
│   ├── 04-edit-note.png
│   └── 05-search-favorite.png
│
├── App.js
├── package.json
└── README.md
```

## 5. Hướng dẫn cài đặt và chạy ứng dụng

### 5.1. Chạy bằng Expo Snack

1. Truy cập https://snack.expo.dev/
2. Mở dự án bằng liên kết bên dưới.
3. Chờ Expo Snack tải mã nguồn và các thư viện.
4. Chọn Web, Android hoặc iOS để chạy ứng dụng.

**Link Expo Snack:**

[THAY LINK EXPO SNACK TẠI ĐÂY]

### 5.2. Chạy trên máy tính

Yêu cầu cài đặt Node.js và npm.

Mở Terminal tại thư mục dự án và thực hiện:

```bash
npm install
npx expo start
```

Sau đó sử dụng Expo Go hoặc trình duyệt để chạy ứng dụng theo môi trường hỗ trợ.

### 5.3. Môi trường kiểm tra

- Công cụ phát triển: Expo Snack.
- Trình duyệt: Microsoft Edge.
- Nền tảng kiểm tra: Expo Web trên máy tính.
- Android/iOS: Chưa xác nhận kiểm thử nếu chưa chạy thực tế trên thiết bị.

## 6. Cách kiểm thử và kết quả

### 6.1. Kiểm thử các chức năng

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng và hiển thị danh sách | Ghi nhận kết quả thực tế |
| 2 | Tạo ghi chú mới | Ghi nhận kết quả thực tế |
| 3 | Chọn ghi chú để xem chi tiết | Ghi nhận kết quả thực tế |
| 4 | Chỉnh sửa tiêu đề và nội dung | Ghi nhận kết quả thực tế |
| 5 | Xóa ghi chú và xác nhận | Ghi nhận kết quả thực tế |
| 6 | Tìm kiếm ghi chú | Ghi nhận kết quả thực tế |
| 7 | Đánh dấu và lọc yêu thích | Ghi nhận kết quả thực tế |

### 6.2. Kiểm tra giao diện

Ứng dụng được chạy thử trên Expo Web bằng Microsoft Edge. Giao diện được điều chỉnh để giới hạn chiều rộng nội dung, căn giữa trên máy tính và thích ứng với màn hình điện thoại.

### 6.3. Kết quả thực tế

Bổ sung kết quả sau khi kiểm tra đầy đủ các chức năng trên ứng dụng.

Các nội dung chưa kiểm tra cần được ghi rõ, không sử dụng kết quả giả định thay cho kết quả thực tế.

## 7. Hình ảnh minh chứng

### 7.1. Màn hình danh sách ghi chú

![Màn hình danh sách](images/01-home.png)

### 7.2. Màn hình tạo ghi chú

![Màn hình tạo ghi chú](images/02-create-note.png)

### 7.3. Màn hình chi tiết ghi chú

![Màn hình chi tiết](images/03-note-detail.png)

### 7.4. Màn hình chỉnh sửa ghi chú

![Màn hình chỉnh sửa](images/04-edit-note.png)

### 7.5. Chức năng tìm kiếm và yêu thích

![Tìm kiếm và yêu thích](images/05-search-favorite.png)

## 8. Ghi chú quá trình học với PLAI

Trong quá trình thực hiện bài TH01, vấn đề gặp phải là giao diện ứng dụng hiển thị quá rộng khi chạy trên trình duyệt máy tính.

Sau khi hỏi PLAI và nhận được gợi ý, đã chủ động kiểm tra lại bố cục, điều chỉnh giới hạn chiều rộng tối đa, căn giữa nội dung và sử dụng `useWindowDimensions` để bố trí giao diện phù hợp với kích thước màn hình.

Qua đó, hiểu rõ hơn cách tổ chức component tái sử dụng, điều hướng giữa các màn hình và thiết kế giao diện thích ứng trong React Native.

## 9. Kết luận

Bài thực hành TH01 giúp củng cố kiến thức về React Native, cách xây dựng component tái sử dụng và tổ chức điều hướng giữa nhiều màn hình. Ứng dụng My Notes đáp ứng các chức năng quản lý ghi chú cơ bản theo yêu cầu bài thực hành.

## 10. Thông tin mã nguồn

- Tên bài: TH01 – Giao diện ứng dụng ghi chú đa màn hình.
- Tên ứng dụng: My Notes.
- Nền tảng: React Native / Expo.
- GitHub Repository: [DÁN LINK GITHUB TẠI ĐÂY]
- Expo Snack: [DÁN LINK EXPO SNACK TẠI ĐÂY]
