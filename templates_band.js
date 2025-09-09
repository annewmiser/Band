
// Function Hamberger menu แบบง่าย ๆ
function Showmenu() {
    var x = document.getElementById("showMenu");
    if (x.style.display === "block") {
        x.style.display = "none";
    } else {
        x.style.display = "block";
    }
    console.log(x);
}



// แก้F8hf Javascript โหลดก่อน HTMl
window.onload = function () {
    let myIndex = 0;
    SlideShow();

    function SlideShow() {
        let i;
        let x = document.getElementsByClassName("container_slide");
        // การซ่อนภาพทั้งหมด 
        for (i = 0; i < x.length; i++) {
            x[i].style.display = "none";
        }
        // เพิ่มค่าทีละ 1 เพื่อชี้ไปยังภาพถัดไปในการแสดงผล
        myIndex++;
        // reset myIndex
        if (myIndex > x.length) { myIndex = 1 }
        // แสดงภาพที่ต้องการ
        x[myIndex - 1].style.display = "block";
        setTimeout(SlideShow, 4000); // เปลี่ยนภาพทุกๆ 4 วินาที
    }
};
