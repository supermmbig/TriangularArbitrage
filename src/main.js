import "./styles.css";
import { exchanges, symbols } from "./data.js";
import { calculate as calc, routeName } from "./calc.js";
import { otherDecimals, percentage, formatBtc, magnitude } from "./format.js";
import { messages } from "./i18n.js";

const root = document.getElementById("triangle-dashboard");
const byId = id => root.querySelector("#arb-" + id);
const amount = byId("amount");
const fee = byId("fee");
const exchange = byId("exchange");
const table = byId("routes");
let selectedIndex = 0;
let simulation = { amount: amount.valueAsNumber, fee: fee.valueAsNumber };

const store = {
  get: key => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key, value) => { try { localStorage.setItem(key, value); } catch { /* ignore */ } }
};
let lang = store.get("arb-lang") === "en" ? "en" : "th";
let theme = store.get("arb-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const t = () => messages[lang];

const calculate = route => calc(route, simulation.amount, simulation.fee);

function updateDetails(routing, announce) {
  const route = routing[selectedIndex];
  const result = calculate(route);
  byId("start-val").textContent = formatBtc(simulation.amount);
  byId("gross").textContent = formatBtc(result.gross);
  byId("gross-return").textContent = percentage(result.grossReturn);
  byId("net").textContent = formatBtc(result.net);
  byId("net-return").textContent = percentage(result.netReturn);
  byId("net-profit").textContent = magnitude(result.profit) + " BTC";
  byId("net-return").closest(".arb-highlight").classList.toggle("arb-loss", result.netReturn < 0);
  byId("route-id").textContent = "R-0" + (selectedIndex + 1);
  byId("total-fee").textContent = formatBtc(result.totalFee) + " BTC";
  byId("flow").innerHTML = route.assets.map((asset, index) => {
    const value = asset === "BTC" ? formatBtc(result.amounts[index]) : otherDecimals.format(result.amounts[index]);
    return '<div class="arb-node"><span class="arb-stage">' +
      (index === 0 ? t().start : t().swapN(index)) +
      '</span><span class="arb-asset"><span class="arb-coin" data-coin="' + asset + '" aria-hidden="true">' +
      symbols[asset] + '</span>' + asset + '</span><span class="arb-mono">' + value + '</span></div>';
  }).join("");
  byId("prices").innerHTML = route.rates.map((rate, index) => {
    const from = route.assets[index];
    const to = route.assets[index + 1];
    return '<div class="arb-price"><strong>' + from + ' → ' + to +
      '</strong><span class="arb-mono">1 ' + from + ' ≈ ' + otherDecimals.format(rate) + ' ' + to + '</span></div>';
  }).join("");
  if (announce) {
    byId("announcement").textContent = t().announce(routeName(route), percentage(result.netReturn));
  }
}

function updateSelection() {
  table.querySelectorAll("button[data-route]").forEach(button => {
    const isSelected = Number(button.dataset.route) === selectedIndex;
    button.setAttribute("aria-pressed", String(isSelected));
    button.closest("tr").classList.toggle("arb-selected", isSelected);
  });
}

function render(announce) {
  const routing = exchanges[Number(exchange.value)];
  table.innerHTML = routing.map((route, index) => {
    const result = calculate(route);
    const status = result.netReturn > 0 ? "arb-up" : result.netReturn < 0 ? "arb-down" : "";
    const arrow = ' <span class="arb-route-arrow" aria-hidden="true">›</span> ';
    const name = route.assets.map(asset => "<span>" + asset + "</span>").join(arrow);
    return '<tr><td><button type="button" class="arb-route-button" data-route="' + index +
      '" aria-label="' + routeName(route) + '"><span class="arb-radio" aria-hidden="true"></span>' +
      '<span class="arb-route-text" aria-hidden="true">' + name + '</span></button></td><td class="arb-mono">' +
      percentage(result.grossReturn) + '</td><td class="arb-mono"><span class="arb-tag ' + status + '">' +
      percentage(result.netReturn) + '</span></td><td class="arb-mono">' + magnitude(result.profit) + '</td></tr>';
  }).join("");
  byId("route-count").textContent = t().routes(routing.length);
  updateSelection();
  updateDetails(routing, announce);
}

function validateAndRender() {
  const validAmount = Number.isFinite(amount.valueAsNumber) && amount.validity.valid;
  const validFee = Number.isFinite(fee.valueAsNumber) && fee.validity.valid;
  const error = byId("error");
  amount.setAttribute("aria-invalid", String(!validAmount));
  fee.setAttribute("aria-invalid", String(!validFee));
  error.hidden = validAmount && validFee;
  if (!error.hidden) {
    error.textContent = !validAmount ? t().errAmount : t().errFee;
    return;
  }
  error.textContent = "";
  simulation = { amount: amount.valueAsNumber, fee: fee.valueAsNumber };
  render(true);
}

function applyLanguage() {
  const dict = t();
  root.lang = lang;
  document.documentElement.lang = lang;
  root.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = dict[el.dataset.i18n]; });
  root.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", dict[el.dataset.i18nAria]));
  root.querySelectorAll("button[data-lang]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  applyTheme();
  const error = byId("error");
  if (!error.hidden) {
    error.textContent = amount.validity.valid && Number.isFinite(amount.valueAsNumber) ? dict.errFee : dict.errAmount;
  }
}

function applyTheme() {
  root.style.colorScheme = theme;
  const button = byId("theme");
  button.setAttribute("aria-pressed", String(theme === "dark"));
  button.setAttribute("aria-label", theme === "dark" ? t().toLight : t().toDark);
  button.firstElementChild.textContent = theme === "dark" ? "☀" : "☾";
}

root.querySelectorAll("button[data-lang]").forEach(button => {
  button.addEventListener("click", () => {
    lang = button.dataset.lang;
    store.set("arb-lang", lang);
    applyLanguage();
    if (byId("error").hidden) render(false);
  });
});
byId("theme").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  store.set("arb-theme", theme);
  applyTheme();
});

amount.addEventListener("input", validateAndRender);
fee.addEventListener("input", validateAndRender);
exchange.addEventListener("change", () => {
  selectedIndex = 0;
  render(true);
});
table.addEventListener("click", event => {
  const button = event.target.closest("button[data-route]");
  if (!button) return;
  selectedIndex = Number(button.dataset.route);
  updateSelection();
  updateDetails(exchanges[Number(exchange.value)], true);
});
applyLanguage();
render(false);
