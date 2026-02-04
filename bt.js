//khai báo
let account;
let password =0;
let i = 0;
let numbeR_of_login = false;
let wrong_input =0;
let choice;
let libraly = [];// mảng thư viện
let name_book;


//chức năng mật khẩu và giới hạn 3 lần
while( numbeR_of_login === false && wrong_input <= 3 ){
    //nhập thông tin người dùng
    account =prompt("Tên đăng nhập.");
    password = Number(prompt("Mật khẩu"));
    
    //vòng lặp xử lí thông tin người dùng
    if( account === "admin" && password === 12345){
        alert(`Chào mừng trở lại ${account}`)
        numbeR_of_login = true;
        break;
    }else if( account !== "admin" || account === null ){
        alert(`Tài khoản sai.Vui lòng nhập lại`)
        wrong_input++;
    }else if( password !== 12345 || password === null){
        alert(`Mật khẩu sai.Vui lòng nhập lại mật khẩu`)
        wrong_input++;
    }
    if( wrong_input >=3  ){
        alert(`Đã sai 3 lần .Tài khoản bị khoá`)

    }
}

//in danh sách và bộ xử lí
do {
    //in menu
    let menu = prompt (`-----MENU-----
        1- Nhập thêm lô sách
        2- Hiển thị
        3- Tìm kiếm sách
        4- Cật nhập tên sách
        5- Đảo ngược kệ sách
        6- Nhập kho nguồn khác
        7- thoát
        Chọn chức năng: `)
        //xử lí dữ liệu menu
        choice = Number(menu);
        switch (choice) {
            case 1: //Nhập thêm lo sách mới vào danh sách
            let update_book ;
                while(true){
                update_book = Number(prompt("Số lần cật nhập thêm sách vào trong thư viện: "));
                //xử lí dữ liệu nhập sách
                if( update_book === null || update_book === "" || isNaN(update_book)){
                    alert(`Vui lòng cật nhập lại số lượng sách cho chuẩn xác`)
                }else{
            break;
                }
                }    
                
                //xử lí dữ liệu vòng lặp đếm số sách và in ra 
                for( let j = 1; j <= update_book ; j++){
                    //SST sách
                    if(isNaN(j)){
                        console.log("Vui lòng nhập cho đúng số thứ tự sách")
                    }else {
                        console.log(`Số thứ tự sách ${j}`)
                        
                    }
                    //in sách
                    name_book = prompt("Tên sách : ");
                    console.log(`Cập nhật sách mới thêm vào danh sách ${name_book}`);
                    //Nhập sách vào thư viện
                    libraly.push(name_book);
                }
                
            
            console.log(`Đã thêm ${update_book} vào kho sách`);
            break;

            case 2://Hiển thị danh sách
             
            console.log(`----Thư viện-----`);
            for( let k = 0; k < libraly.length ; k++){
                console.log(`${k+1} . ${libraly[k]}`);
            }
            break;
            
            case 3://tìm sách
            find_book = prompt("Nhập tên sách tìm kiếm ");
            let index = libraly.indexOf(find_book);
            if( index !== -1){
                console.log(`Tìm thấy sách ${find_book}. \n Vị trí tại ${index+1}`)
            }else(
                console.log("không có sách trong thư viện")
            )
            break;
            
          case 4: // Cập nhật tên sách
          let target_book = prompt("Nhập tên sách cũ muốn thay đổi:");
          let holllow = libraly.indexOf(target_book);

           if (holllow !== -1) {
           let rename_book = prompt(`Tìm thấy sách! Nhập tên mới cho cuốn "${target_book}":`);
        
           if (rename_book !== null && rename_book.trim() !== "") {
            //Thay thế tên cũ bằng tên mới trong mảng
            libraly[holllow] = rename_book; 
            
            console.log(`Đã đổi tên thành công: "${target_book}" -> "${rename_book}"`);
            console.log(`Vị trí trên kệ: ${holllow + 1}`);
            } else {
            alert("Tên mới không được để trống!");
            }
            } else {
             alert("Không tìm thấy tên sách này trong thư viện!");
            }
            break;
            
            case 5://đảo ngược danh sách
                libraly.reverse//đảo ngc mảng
                for(let i in libraly()){
                    console.log(`Vị trí ${Number(i) + 1} : ${libraly[i]} `);
                }
            break;
            
            case 6:
                //tạo 1 kho sách từ chi nhánh khác
                let new_book = [`Toán , lý , hoá`];
                //gộp 2 mảng giá trị concat
                libraly = libraly.concat(new_book);
                console.log("đã gộp kho sách");
                for(let q = 0 ; q < libraly.length ; q++ ){
                    console.log(`${q+1}, ${libraly[q]}`)
                }
            break;
            
            case 7:
                alert("thoát chương trình.Cảm ơn");
                break;
            default:
                alert("lỗi dữ liệu vui lòng nhập đúng số case");
                break;
        }
} while ( choice !== 7 );