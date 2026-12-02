// Connect: 1 Vault  1 Display

// Variables
// when to start blinking red-white
let lowValue = 900;
// Get total items of vault1
let result = vault1.totalItems;

// Flash Red-White if amount of items in vault1 is lower then lowValue and green if its over
if (result < lowValue) {
  // Flash Red-White
  wait(0.2);
  draw.reset();
  draw.clear(255, 255, 255);
  draw.col(%ff0000);
  print(result);
  draw.scale(2.5, 2.5);
  draw.print(16, 18, "@center");
  drawflush(display1);
  wait(0.2);
  draw.reset();
  draw.clear(255, 0, 0);
  draw.col(%ffffff);
  print(result);
  draw.scale(2.5, 2.5);
  draw.print(16, 18, "@center");
  drawflush(display1);
} else {

  // Stay Green if amount in Vault1 is over lowValue
  draw.reset();
  drawflush(display1);
  draw.clear(0, 255, 0);
  draw.col(%ffffff);
  print(result);
  draw.scale(2.5, 2.5);
  draw.print(16, 18, "@center");
  drawflush(display1);
  draw.reset();
  drawflush(display1);
  draw.clear(0, 255, 0);
  draw.col(%ffffff);
  print(result);
  draw.scale(2.5, 2.5);
  draw.print(16, 18, "@center");
  drawflush(display1);
}
