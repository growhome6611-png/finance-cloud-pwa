V18 - PRIVACY & SECURITY / 28-11-2026

1. Cap nhat GitHub/Vercel
- Sao luu JSON tu thiet bi co du lieu moi nhat truoc khi cap nhat.
- Giai nen ZIP, sao chep noi dung thu muc finance-cloud-pwa-main vao thu muc goc repository hien tai (giu nguyen ten mien Vercel va bien moi truong GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI).
- Commit / push de Vercel deploy. Mo lai ung dung khi co mang va tai lai trang. Khong xoa du lieu website hoac localStorage.
- Google callback giu nguyen /api/google-callback; chi yeu cau openid email profile drive.file, include_granted_scopes=false.
- Neu van loi, kiem tra URL dang nhap va OAuth Google Cloud; khong doi sang Google Cloud project khac tuy tien vi drive.file phu thuoc ung dung duoc cap quyen. Neu dung chung OAuth project voi app YouTube, khong thu hoi quyen toan project khi chua kiem tra anh huong.

2. Khoa rieng tu
- Lan dau tao mat khau toi thieu 6 ky tu, nhap lai de xac nhan. Nen dung mat khau dai, rieng.
- Mo app / reload / chuyen app ra nen / bam nut khoa: can nhap lai mat khau.
- Nut mat (Hien/An) tai tong tai san: an so tien, so luong dau tu, ty le lai lo va bieu do. Mac dinh an khi mo khoa. Ghi chu tu do va file xuat JSON khong duoc che; can than khi nhap lieu, OCR va chia se man hinh.
- Doi mat khau: Tai khoan & Google Drive > Doi mat khau khoa ung dung. Can mat khau cu.
- Mat khau rieng cho moi trinh duyet/thiet bi; hash PBKDF2 SHA-256 voi salt ngau nhien, 600.000 vong. 5 lan sai tam khoa 30 giay.
- Day la khoa giao dien, KHONG ma hoa du lieu trong localStorage, Drive hoac file JSON. Khong co phuc hoi mat khau trong app. Khong xoa du lieu trinh duyet neu chua sao luu. 

3. Du lieu va kiem tra
- Giu nguyen cac key du lieu, thu muc Drive FinancePWA va finance_data.json. Khong thay doi thuat toan dong bo tai chinh trong ban nay.
- Service worker moi khong cache API; bo sung icon dung duong dan manifest.
- Kiem tra Node: cu phap JS, OAuth URL, bam mat khau/xac minh, doi mat khau, gioi han thu sai va dinh dang an so tien. Chua test OAuth that/Vercel hoac trinh duyet dien thoai. Can kiem tra lai sau deploy.
