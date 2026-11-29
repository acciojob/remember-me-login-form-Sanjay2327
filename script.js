const username = document.getElementById("username");
const password = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const existing = document.getElementById("existing");


document.getElementById("submit").addEventListener("click", (e) => {
    e.preventDefault()
    alert("Logged in as " + username.value);
    if (checkbox.checked) {
        localStorage.setItem("username", username.value);
        localStorage.setItem("password", password.value);
    } else {
        localStorage.removeItem("username");
        localStorage.removeItem("password");
    }
});

window.addEventListener("load", () => {
    existing.hidden = true;
    if (localStorage.getItem("username") !== null) {
        existing.hidden = false;
    } else {
        existing.hidden = true;
    }
})

existing.addEventListener("click", () => {
    alert("Logged in as " + localStorage.getItem("username"))
})