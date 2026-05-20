// JavaScript Document
// 页面加载弹窗
window.onload = function(){
    alert("古韵流芳，邂逅中华传统服饰之美！");
}

// 提交：弹窗提示 + 自动清空输入内容
function submitMsg(){
    alert("留言提交成功！传承古典服饰文化~");
    // 提交后自动清空
    document.getElementById("uname").value = "";
    document.getElementById("content").value = "";
}

// 手动重置清空
function resetText(){
    document.getElementById("uname").value = "";
    document.getElementById("content").value = "";
}