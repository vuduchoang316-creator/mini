let btn_light = document.getElementById("light");
let btn_dark = document.getElementById("dark");
let currentToggleTheme = localStorage.getItem("theme");
let theme;
let btn_theme = localStorage.getItem("btn");
if(currentToggleTheme == "dark"){
    document.body.classList.add("dark");
}

btn_light.addEventListener("click" , () => {
    theme = "light";
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        theme = "dark";
    }
    localStorage.setItem("theme",theme)
    btn_light.classList.add("hidden");
    btn_dark.classList.remove("hidden");
    

});
btn_dark.addEventListener("click", () => { 
    btn_light.classList.remove("hidden");
    btn_dark.classList.add("hidden");
    theme = "light";
    if(theme == "light"){
        document.body.classList.remove("dark");
    }
    localStorage.setItem("theme",theme)
});
window.addEventListener("load", () => {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark");
        btn_light.classList.add("hidden");
        btn_dark.classList.remove("hidden");

    } else {
        document.body.classList.remove("dark");
        btn_light.classList.remove("hidden");
        btn_dark.classList.add("hidden");

    }
});