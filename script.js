const modeButton = document.querySelector("#mode");
const body = document.querySelector("body");

let currentMode = "light";

modeButton.addEventListener("click", function () {
    if (currentMode === "light") {
        currentMode = "dark";
        body.classList.remove("light");
        body.classList.add("dark");
    } else {
        currentMode = "light";
        body.classList.remove("dark");
        body.classList.add("light");
    }
});