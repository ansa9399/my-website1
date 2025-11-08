//logic1 for hamburger
// function nav(){
//     document.getElementById("nav-bar").classList.toggle("resnav");
// }
const bar1=document.getElementById("bar");
const close1=document.getElementById("close");
const nav=document.getElementById("nav-bar");
if(bar1){
      bar1.addEventListener('click',()=>{
             nav.classList.add("resnav");
    })
   
}
if(close1){
    close1.addEventListener('click',()=>{
            nav.classList.remove("resnav");
    })
   
}