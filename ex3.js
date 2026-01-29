let bookName = prompt("Enter book name:");
let bookGenres = prompt("Enter book genres");
let bookCondition = prompt("Enter book condition");
if (bookGenres === "Khoa học" || bookGenres === "Lịch sử") { 
    if (bookCondition === "có sẵn") { 
        console.log("Sách này có sẵn trong thư viện"); 
    } else { console.log("Sách đã được mượn"); 

    } 
} else if (bookGenres === "Văn học" || bookGenres === "Truyện") 
    { console.log("Sách này có thể đọc giải trí"); } 
else { 
    console.log("Thể loại sách không xác định"); }