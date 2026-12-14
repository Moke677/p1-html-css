let drankje = prompt("Wat wil je drinken? cola, water of koffie");

if (drankje === "cola") {
  document.getElementById("tekst").innerHTML = "Je krijgt een blikje cola 🥤";
} else if (drankje === "water") {
  document.getElementById("tekst").innerHTML = "Goed bezig, lekker gezond 💧";
} else if (drankje === "koffie") {
  document.getElementById("tekst").innerHTML = "Energie incoming ☕";
}