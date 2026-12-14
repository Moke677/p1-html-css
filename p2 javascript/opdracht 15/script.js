let aantal = 0;

function plusEen() {
  aantal = aantal + 1;
  document.getElementById("aantal").innerHTML = "Aantal: " + aantal;

  if (aantal >= 5) {
    document.getElementById("waarschuwing").innerHTML = "Pauze? Water is ook lekker 💧";
  } else if (aantal >= 3) {
    document.getElementById("waarschuwing").innerHTML = "Dat zijn er best veel… 😬";
  } else {
    document.getElementById("waarschuwing").innerHTML = "";
  }
}

function reset() {
  aantal = 0;
  document.getElementById("aantal").innerHTML = "Aantal: " + aantal;
  document.getElementById("waarschuwing").innerHTML = "";
}