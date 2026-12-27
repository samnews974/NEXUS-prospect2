/**
 * Références des marchés cotés — module pur, partagé entre le serveur (flux de
 * marché) et le client (libellés d'affichage).
 *
 * XAU/USDT : le contrat spot « XAUUSDT » n'existe pas sur les venues publiques.
 * Le sous-jacent or est donc suivi via **PAXG** (PAX Gold), token adossé à une
 * once d'or physique stockage Lugano — c'est l'index utilisé sur le web3 pour
 * coter l'or en USDT.
 */

export type MarketDef = {
  /** Symbole utilisé sur la venue de marché. */
  symbol: string;
  /** Court libellé affiché (BTC, XAU…). */
  label: string;
  /** Nom complet. */
  name: string;
  /** Prix de référence du flux synthétique de repli. */
  base: number;
  /** Multiplicateur de volatilité du flux synthétique. */
  volatility: number;
};

export const MARKET_DEFS: MarketDef[] = [
  { symbol: "BTCUSDT", label: "BTC", name: "Bitcoin", base: 45150, volatility: 1 },
  { symbol: "PAXGUSDT", label: "XAU", name: "Or / USDT · once de gold", base: 3615, volatility: 0.7 },
  { symbol: "ETHUSDT", label: "ETH", name: "Ethereum", base: 1470, volatility: 1.2 },
  { symbol: "SOLUSDT", label: "SOL", name: "Solana", base: 57.5, volatility: 1.5 },
  { symbol: "ADAUSDT", label: "ADA", name: "Cardano", base: 0.123, volatility: 1.7 },
  { symbol: "XRPUSDT", label: "XRP", name: "Ripple", base: 0.74, volatility: 1.6 },
];

export function getMarketDef(symbol: string | null | undefined): MarketDef {
  return MARKET_DEFS.find((market) => market.symbol === symbol) ?? MARKET_DEFS[0];
}

/** Base affichée pour un symbole de position (PAXGUSDT → XAU). */
export function baseOf(symbol: string | null | undefined): string {
  if (!symbol) return "—";
  const def = MARKET_DEFS.find((market) => market.symbol === symbol);
  return def ? def.label : symbol.replace("USDT", "");
}
