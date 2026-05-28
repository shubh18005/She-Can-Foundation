let popupform = document.querySelector("#popupForm");
let joinbtn = document.querySelector("#joinbtn");
let closebtn = document.querySelector("#closeBtn");
let form = document.querySelector("#form");


joinbtn.addEventListener("click",()=>{
    popupform.style.display = "flex";
});

closebtn.addEventListener("click",()=>{
    popupform.style.display = "none";
});



form.addEventListener("submit",(e)=>{
    e.preventDefault();
    alert("Form Submitted Successfully");
    form.reset();
    popupform.style.display = "none";

});
