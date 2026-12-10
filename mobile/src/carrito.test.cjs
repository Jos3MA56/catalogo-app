const assert = require("node:assert/strict");
const { test } = require("node:test");
const { totalCentavos } = require("./carrito.cjs");

test("calcula el total de dos pizzas y una limonada en centavos", () => {
  assert.equal(
    totalCentavos([
      { precioCentavos: 12900, cantidad: 2 },
      { precioCentavos: 2500, cantidad: 1 },
    ]),
    28300,
  );
});

test("devuelve cero cuando el carrito esta vacio", () => {
  const carrito = [];
  assert.equal(totalCentavos(carrito), 0);
});
