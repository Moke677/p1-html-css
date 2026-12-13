let leeftijd = Number(prompt("Hoe oud ben je?"));

if (leeftijd < 18) {
  document.getElementById("tekst").innerHTML = "Je mag hier nog niet naar binnen.";
} else {
  document.getElementById("tekst").innerHTML = "Welkom!";
}