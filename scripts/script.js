/*
    Name: Jacob Zambardino
    File: script.js
    Date: 11/21/2024
*/

//Hamburger Menu Function
function hamburger() {
    var menu = document.getElementById("menu-links");
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display ="block";
    }

}