export const exchanges = [
  [
    { assets: ["BTC", "XRP", "ETH", "BTC"], rates: [38000, .00125, 1.01 / 47.5] },
    { assets: ["BTC", "ETH", "USDT", "BTC"], rates: [46.9, 2115, 1 / 98550] },
    { assets: ["BTC", "USDT", "ETH", "BTC"], rates: [98400, 1 / 2120, 1.01 / 47.5] },
    { assets: ["BTC", "USDT", "XRP", "BTC"], rates: [98400, 1 / 2.60, 1 / 38120] }
  ],
  [
    { assets: ["BTC", "XRP", "ETH", "BTC"], rates: [37925, .001245, 1.0063 / (37925 * .001245)] },
    { assets: ["BTC", "ETH", "USDT", "BTC"], rates: [46.98, 2094, 1 / 98750] },
    { assets: ["BTC", "USDT", "ETH", "BTC"], rates: [98600, 1 / 2098, 1.0063 / (37925 * .001245)] },
    { assets: ["BTC", "XRP", "USDT", "BTC"], rates: [37925, 2.615, 1 / 98750] }
  ],
  [
    { assets: ["BTC", "XRP", "ETH", "BTC"], rates: [38100, .001238, 1.0014 / (38100 * .001238)] },
    { assets: ["BTC", "ETH", "USDT", "BTC"], rates: [47.22, 2108, 1 / 98900] },
    { assets: ["BTC", "USDT", "ETH", "BTC"], rates: [98750, 1 / 2110, 1.0014 / (38100 * .001238)] },
    { assets: ["BTC", "BNB", "USDT", "BTC"], rates: [142, 698, 1 / 98900] }
  ]
];

export const symbols = { BTC: "₿", XRP: "×", ETH: "♦", USDT: "₮", BNB: "◇" };
