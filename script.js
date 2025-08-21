const moon = document.getElementById("moon");
const sun = document.getElementById("sun");
const darkCSS = document.getElementById("dark-css");
const mobMoon = document.getElementById("light");
const mobSun = document.getElementById("dark");

moon.addEventListener("click", darkTheme);
mobMoon.addEventListener("click", darkTheme);
function darkTheme () {
    sun.style.display = "inline";
    moon.style.display = "none";

    mobSun.style.display = "inline";
    mobMoon.style.display = "none";
    darkCSS.disabled = false;
    localStorage.setItem("theme", "dark");
}

sun.addEventListener("click", lightTheme);
mobSun.addEventListener("click",lightTheme);

function lightTheme() {
    moon.style.display = "inline";
    sun.style.display = "none";

    mobSun.style.display = "none";
    mobMoon.style.display = "inline";
    darkCSS.disabled = true;
    localStorage.setItem("theme", "light");
}

document.addEventListener("DOMContentLoaded", () => {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        darkTheme();
    } else {
        lightTheme();
    }
});
