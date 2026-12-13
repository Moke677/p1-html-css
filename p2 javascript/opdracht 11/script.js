let budget = 100;
let product = 150;       

//let budget = 100; deze doet de andere text als uw wilt kkijken
//let product = 60;

if (budget >= product) {
  document.getElementById("tekst").innerHTML = "U heeft genoeg geld!";
} else {
  document.getElementById("tekst").innerHTML = "Helaas, te weinig geld";
}