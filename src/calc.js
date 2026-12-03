export function calculate(route, amount, fee) {
  const grossMultiplier = route.rates.reduce((value, rate) => value * rate, 1);
  const amounts = [amount];
  route.rates.forEach((rate, index) => {
    amounts.push(amounts[index] * rate * (1 - fee / 100));
  });
  const net = amounts.at(-1);
  const gross = amount * grossMultiplier;
  return {
    amounts, gross, net,
    grossReturn: grossMultiplier - 1,
    netReturn: net / amount - 1,
    profit: net - amount,
    totalFee: Math.max(0, gross - net)
  };
}

export const routeName = route => route.assets.join(" → ");
