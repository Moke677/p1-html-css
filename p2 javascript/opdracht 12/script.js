let budget = 100;
let product = prompt("Hoeveel kost het product dat je wilt kopen?");

if (budget >= product) {
  document.getElementById("tekst").innerHTML = "U heeft genoeg geld!";
} else {
  document.getElementById("tekst").innerHTML = "Helaas, te weinig geld";
}