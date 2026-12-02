let lowValue = 900;
let result = vault1.totalItems;
if (result < lowValue) {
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
