const accbtn = document.querySelector(".accbtn");
const container = document.querySelector(".container");
const container2 = document.querySelector(".container2");
const specials = document.querySelector(".specials");
var menu = document.getElementById('navlinks');
// menu.classList.toggle("show")




accbtn.addEventListener("click", function (e) {
    e.preventDefault();

    container.style.display = "none";
    container2.style.display = "flex";
});


function myFunction(){
    var x = document.getElementById("mylinks");
    if(x.style.display === "block"){
        x.style.display = "none";
    }
    else{
        x.style.display = "block"
    }
}


// const observer = new IntersectionObserver((entries) =>{
//     entries.forEach(entry =>{
//         if(entry.intersecting){
//             entry.target.classList.add("animate");
//         }
//     });

// },{ threshold: 0.2});
// observer.observe(specials);