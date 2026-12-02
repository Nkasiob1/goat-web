import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import CoinPrice from "../../../components/CoinPrice";
import CoinStar from "../../../components/CoinStar";
import TradingChart from "../../../components/TradingChart";
import { COINS } from "../../../data/coins";
import { getTopCoins } from "../../../lib/cryptoList";
// REMOVED (Dec 2026): "Where to buy" exchange links + members' bullish/bearish bar. Coin pages show
// information only: price, chart, and a risk reminder. No exchange links, no buy/sell opinions.
export function generateStaticParams() {                 // our 10 are built in advance; the other 90 are built on first visit
  return COINS.map((c) => ({ symbol: c.short.toLowerCase() }));
}

export async function generateMetadata({ params }) {
  const { symbol } = await params;
  return { title: `${symbol.toUpperCase()} price | GOAT` };
}

async function findCoin(symbol) {                        // look in our 10 first, then the top 100
  const known = COINS.find((c) => c.short.toLowerCase() === symbol);
  if (known) return known;

  const top = await getTopCoins(100).catch(() => []);    // if Binance is unreachable, treat as not found
  const listed = top.find((c) => c.short.toLowerCase() === symbol);
  if (!listed) return null;

  return {
    symbol: listed.symbol,
    short: listed.short,
    name: listed.name,
    about: `${listed.short} is one of the 100 most traded coins on Binance, priced here against USDT (a dollar stablecoin).`,
  };
}

export default async function CoinPage({ params }) {
  const { symbol } = await params;
  const coin = await findCoin(symbol);
  if (!coin) notFound();

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Link href="/markets" className="text-sm text-stone hover:text-ink">← All markets</Link>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            {coin.name} <span className="font-mono text-xl text-stone">{coin.short}</span>
          </h1>
          <CoinStar symbol={coin.symbol} />
        </div>
        <p className="mt-3 max-w-xl text-stone">{coin.about}</p>

        <CoinPrice symbol={coin.symbol} />

        <div className="mt-10">
          <TradingChart symbol={`BINANCE:${coin.symbol}`} />
        </div>

        {/* NEW: information only. A risk reminder instead of exchange links or opinions */}
        <div className="mt-12 rounded-3xl border border-line bg-mist p-6 text-sm leading-relaxed text-stone">
          <p className="font-semibold text-ink">Information only, not advice</p>
          <p className="mt-2">
            This page shows live market data for {coin.name}. GOAT does not recommend buying, selling or
            holding any coin, gives no price targets or trading signals, and has no exchange partners.
            Crypto prices can fall fast. Never invest money you can&apos;t afford to lose.
          </p>
          <Link href="/risk" className="mt-3 inline-block font-medium text-moss hover:text-forest">
            Read the Risk Disclosure →
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}