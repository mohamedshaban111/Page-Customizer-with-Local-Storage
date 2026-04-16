let fonts = document.getElementById("fonts");
let colors = document.getElementById("colors");
let size = document.getElementById("size");
let back = document.getElementById("back");

fonts.addEventListener("change",function(){
    let fontsV = fonts.value;
    window.localStorage.setItem("font_type",fontsV);
    document.body.style.fontFamily = window.localStorage.getItem("font_type");
})
colors.addEventListener("change",function(){
    let colorsV = colors.value;
    window.localStorage.setItem("font_color",colorsV);
    document.body.style.color = window.localStorage.getItem("font_color");
})
size.addEventListener("change",function(){
    let sizeV = size.value;
    window.localStorage.setItem("font_size",sizeV);
    document.body.style.fontSize = window.localStorage.getItem("font_size");
})
back.addEventListener("change",function(){
    let backV = back.value;
    window.localStorage.setItem("font_back",backV);
    document.body.style.backgroundColor = window.localStorage.getItem("font_back");
})


window.onload = _=>{
    if(window.localStorage.getItem("font_type")){
        document.body.style.fontFamily = window.localStorage.getItem("font_type");
       fonts.value = window.localStorage["font_type"];
    }
    if(window.localStorage.getItem("font_color")){
        document.body.style.color = window.localStorage.getItem("font_color");
        colors.value = window.localStorage.getItem("font_color");
    }
    if(window.localStorage.getItem("font_size")){
        document.body.style.fontSize = window.localStorage.getItem("font_size");
        size.value = window.localStorage.font_size;
    }
    if(window.localStorage.getItem("font_back")){
        document.body.style.backgroundColor = window.localStorage.getItem("font_back");
        back.value = window.localStorage.getItem("font_back");
    }
}




console.log(document.querySelector("[value= '20px']").innerHTML);
console.log(document.querySelector("[value= '20px']").innerHTML);