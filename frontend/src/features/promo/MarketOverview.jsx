import { useEffect, useState } from 'react';
import { MARKET_INDICES } from '../../lib/constants';
import { apiUrl } from '../../lib/api';
import TradingViewTape from './TradingViewTape';

/**
 * Public market watch section.
 * Real values appear only through an authorised public-display feed.
 */
export default function MarketOverview({ onInstall }) {
  const [data, setData] = useState({ quotes: [], feed_status: 'loading', source: null });

  useEffect(() => {
    let active = true;
    let timer;

    async function load() {
      try {
        const response = await fetch(apiUrl('/api/public/markets'), { cache: 'no-store' });
        if (!response.ok) throw new Error('feed unavailable');
        const payload = await response.json();
        if (active) setData(payload);
      } catch {
        if (active) setData({ quotes: [], feed_status: 'unavailable', source: null });
      }
    }

    load();
    timer = setInterval(load, 15000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const quotes = MARKET_INDICES.map((market) => {
    const publicQuote = (data.quotes || []).find((quote) => quote.symbol === market.symbol) || {};
    return { ...market, ...publicQuote };
  });

  const anyQuotes = quotes.some((quote) => quote.price != null);

  return (
    <section className="promo-section promo-market" id="market">
      <div className="promo-section-header">
        <div>
          <span className="promo-kicker">MARKET WATCH · INFORMATION ONLY</span>
          <h2>
            Stay close to the <em>market.</em>
          </h2>
          <p>
            Real values appear only through a licensed, authorised public-display data feed. NSE and
            BSE market hours and data delay vary by provider.
          </p>
        </div>
        <div className={'promo-market-state ' + (anyQuotes ? 'has-feed' : '')}>
          <span className="promo-state-dot" />
          {anyQuotes ? 'FEED AVAILABLE' : 'AWAITING AUTHORISED FEED'}
        </div>
      </div>
      <TradingViewTape quotes={quotes} />
      <div className="promo-tickers">
        {quotes.map((quote) => {
          const ready = quote.price != null;
          const pct = quote.change_percent;
          return (
            <button
              type="button"
              key={quote.symbol}
              className="promo-ticker"
              onClick={onInstall}
              aria-label={`${quote.name}, ${ready ? quote.price : 'feed unavailable'}. Open app download prompt`}
            >
              <div className="promo-ticker-top">
                <strong>{quote.name}</strong>
                <span>{quote.exchange}</span>
              </div>
              <div className={'promo-ticker-price ' + (!ready ? 'missing' : '')}>
                {ready
                  ? new Intl.NumberFormat('en-IN', {
                      maximumFractionDigits: 2,
                      minimumFractionDigits: 2,
                    }).format(quote.price)
                  : '— — —'}
              </div>
              {ready ? (
                <div className={'promo-ticker-change ' + (pct >= 0 ? 'up' : 'down')}>
                  {pct != null ? `${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%` : '—'} ·{' '}
                  {quote.status === 'delayed' ? 'DELAYED' : 'LATEST QUOTE'}
                </div>
              ) : (
                <div className="promo-ticker-unavailable">Live feed not connected</div>
              )}
              {ready && quote.asof && (
                <small>
                  As of{' '}
                  {new Date(quote.asof).toLocaleString('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true,
                  })}{' '}
                  IST
                </small>
              )}
              <div className="promo-card-action">Explore in the app ↗</div>
            </button>
          );
        })}
      </div>
      <div className="promo-feed-footnote">
        {anyQuotes
          ? `Source: ${data.source || 'Authorised feed'} · Quote availability and delays depend on licensed provider.`
          : 'No prices are fabricated. Public market-display licence and feed connection are required before genuine live values can appear.'}
      </div>
    </section>
  );
}
