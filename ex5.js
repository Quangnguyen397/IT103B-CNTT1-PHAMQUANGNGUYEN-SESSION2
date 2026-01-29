let tenSach;
let trangThaiSach;
let namXuatBan;
tenSach = prompt("Nhập tên sách:");
trangThaiSach = prompt("Nhập trạng thái sách (có sẵn/đã mượn):");
namXuatBan = parseInt(prompt("Nhập năm xuất bản:"));
const namHienTai = new Date().getFullYear();
if (trangThaiSach === "có sẵn") {
  if (namHienTai - namXuatBan <= 5) {
    console.log("Sách này mới và có sẵn để mượn");
  } else {
    console.log("Sách này có sẵn nhưng đã lâu năm");
  }
} else if (trangThaiSach === "đã mượn") {
  if (namHienTai - namXuatBan <= 10) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
  } else {
    console.log("Sách này đã mượn và khá cũ");
  }
} else {
  console.log("Trạng thái sách không hợp lệ.");
}