setTimeout(() => {
    document.querySelector(".hideBody").classList.remove("hideBody");

    const p = document.querySelector("p");
    const text = p.textContent;

    p.textContent = "";

    let i = 0;

    const interval = setInterval(() => {
        p.textContent += text.slice(i, i + 10);
        i += 10;

        if (i >= text.length) {
            clearInterval(interval);
        }
    }, 15);
}, 2000);


//theme switch  ---------------------------
let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')

const enableDarkMode = () => {
    document.body.classList.add('dark-mode')
    document.getElementById('theme-switch').classList.add('dark-mode');

    localStorage.setItem('darkmode', 'active')
}

const disableDarkMode = () => {
    document.body.classList.remove('dark-mode')
    document.getElementById('theme-switch').classList.remove('dark-mode');

    localStorage.setItem('darkmode', null)
}

if (darkmode === "active") enableDarkMode()

themeSwitch.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode !== "active" ? enableDarkMode() : disableDarkMode()
})
//theme switch  ---------------------------

//menu button menu  -----------------------
var clickedMenuBtn = false;
const navButtons = document.querySelectorAll('.nav-buttons')
const navMenu = document.querySelector('.open')

navMenu.classList.toggle("open")

document.querySelector('#close-button-wrapper').addEventListener("click", () => {
    clickedMenuBtn !== true ? closeOptionsMenu() : openOptionsMenu()
})

function openOptionsMenu() {
    navMenu.classList.toggle("open")

    navButtons.forEach(btn => {
        btn.classList.add("nav-buttons-closed")
    })
    clickedMenuBtn = false;
}

function closeOptionsMenu() {
    navMenu.classList.toggle("open")

    navButtons.forEach(btn => {
        btn.classList.remove("nav-buttons-closed")
    })
    clickedMenuBtn = true;
}
//menu button menu  -----------------------