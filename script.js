let popupform = document.querySelector("#popupForm");
let joinbtns = document.querySelectorAll(".joinbtn");
let closebtn = document.querySelector("#closeBtn");
let form = document.querySelector("#form");


joinbtns.forEach((button)=>{

    button.addEventListener("click", ()=>{

        popupForm.style.display = "flex";

    });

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
