// haatl het h1 element op en sla het op in een variabele
let titel = document.getElementById("titel");

// vraagtt de naam van de gebruiker
let naam = prompt("Wat is je naam?");

// toon de tekst in de h1
titel.innerHTML = "Hallo " + naam + " alles goed daar????";

console.log(naam);