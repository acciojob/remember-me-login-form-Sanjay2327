//your JS code here. If required.
const username = document.getElementById("username");
const password = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const existing = document.getElementById("existing");

existing.hidden = true;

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
    alert("Logged in as " + username.value);
    if (localStorage.getItem("username") !== null) {
        existing.hidden = false;
    } else {
        existing.hidden = true;
    }
})