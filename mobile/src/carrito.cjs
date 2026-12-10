function totalCentavos(items) {
  return items.reduce((total, item) => total + item.precioCentavos * item.cantidad, 0);
}

module.exports = { totalCentavos };
