const eightDecimals = new Intl.NumberFormat("en-US", { minimumFractionDigits: 8, maximumFractionDigits: 8 });
export const otherDecimals = new Intl.NumberFormat("en-US", { maximumFractionDigits: 8 });
const pctDecimals = new Intl.NumberFormat("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 });

export const exactSign = value => value < 0 ? "−" : value > 0 ? "+" : "";
export const percentage = value => exactSign(value) + pctDecimals.format(Math.abs(value * 100)) + "%";
export const formatBtc = value => eightDecimals.format(value);
export const magnitude = value => exactSign(value) + formatBtc(Math.abs(value));
