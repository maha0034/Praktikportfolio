"use strict";
console.log("Hvilket theme er gemt:", localStorage.getItem("theme"));
document.querySelector("#theme_select").addEventListener("change", theChange);
const themet = localStorage.getItem("theme");
if (themet) {
  setTheme(themet);
  document.querySelector("#theme_select").value = themet;
} else {
  setTheme("pokemon");
  document.querySelector("#theme_select").value = "pokemon";
}

function theChange(evt) {
  console.log("change", evt.target.value);
  localStorage.setItem("theme", evt.target.value);
  setTheme(evt.target.value);
}

function setTheme(theme) {
  document.querySelector("body").dataset.theme = theme;
}
function toggleContact() {
  document.getElementById("contactOptions").classList.toggle("show");
}
