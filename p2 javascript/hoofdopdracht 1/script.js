function lightMode() {
  document.body.style.backgroundColor = "white";
  document.body.style.color = "black";
  document.getElementById("titel").innerHTML = "Light Mode";
}

function darkMode() {
  document.body.style.backgroundColor = "black";
  document.body.style.color = "white";
  document.getElementById("titel").innerHTML = "Dark Mode";
}