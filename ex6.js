 let tenSach = prompt("Nhập tên sách:");
    let tenNguoiMuon = prompt("Nhập tên người mượn:");
    let tinhTrangSach = prompt("Nhập tình trạng sách (co san, da muon, khong co san):");
    let soNgayMuon = parseInt(prompt("Nhập số ngày mượn:"), 10);
    let coTheThuVien = confirm("Người mượn có thẻ thư viện không? (OK = Có, Cancel = Không)");
    if (tinhTrangSach === "co san") {
      if (coTheThuVien) {
        alert("Chúc mừng, bạn có thể mượn sách này");
      } else {
        alert("Bạn không thể mượn sách nếu không có thẻ thư viện");
      }
    } else if (tinhTrangSach === "da muon") {
      if (soNgayMuon < 30) {
        if (coTheThuVien) {
          alert("Sách đang được mượn, vui lòng đợi đến khi trả lại");
        } else {
          alert("Bạn không thể mượn sách nếu không có thẻ thư viện");
        }
      } else {
        alert("Sách đang được mượn quá 30 ngày. Vui lòng kiểm tra lại.");
      }
    } else if (tinhTrangSach === "khong co san") {
      alert("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
    } else {
      alert("Thông tin không hợp lệ, vui lòng nhập lại");
    }