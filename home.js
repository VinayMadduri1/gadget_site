const menu=document.getElementById("hamburger_menu");
const navbar=document.querySelector(".navbar");
const cancel=document.getElementById("cancel"); 

if(menu){
    menu.addEventListener("click",()=>{
        navbar.classList.add("active");
    })
}
if(cancel){
    cancel.addEventListener("click",()=>{
        navbar.classList.remove("active");
    })
}