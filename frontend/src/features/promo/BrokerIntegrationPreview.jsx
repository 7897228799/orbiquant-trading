import { Link } from 'react-router-dom';
import { withBroker } from '../../components/BrokerPreference';
import { BROKER_OPTIONS } from '../../lib/constants';

const cardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '12px 16px',
  border: '1px solid #454550',
  borderRadius: 14,
  background: '#191a22',
  color: '#fff',
  fontSize: 15,
  fontWeight: 600,
  textDecoration: 'none',
  cursor: 'pointer',
  position: 'relative',
};

const badgeStyle = {
  position: 'absolute',
  top: -9,
  right: 10,
  padding: '2px 8px',
  borderRadius: 999,
  background: '#f59e0b',
  color: '#1a1205',
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
};

function BrokerIcon({ name, slug }) {
  return (
    <img
      src={'/broker-icons/' + slug + '.png'}
      alt={name + ' icon'}
      width="36"
      height="36"
      style={{ objectFit: 'contain', borderRadius: 6, background: '#fff' }}
      onError={(event) => {
        const img = event.currentTarget;
        if (!img.dataset.fallback) {
          img.dataset.fallback = '1';
          img.src = '/broker-icons/' + slug + '.svg';
        }
      }}
    />
  );
}

/** Homepage preview of the planned broker integrations. */
export default function BrokerIntegrationPreview({ user }) {
  return (
    <section
      className="promo-section"
      aria-label="Broker integrations preview"
      style={{ padding: '28px 16px', textAlign: 'center' }}
    >
      <h2 style={{ fontSize: 'clamp(22px,3vw,32px)', marginBottom: 18 }}>Explore Our Brokers</h2>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14 }}>
        {BROKER_OPTIONS.map(({ name, slug, comingSoon }) => {
          const content = (
            <>
              {comingSoon && <span style={badgeStyle}>Coming soon</span>}
              <BrokerIcon name={name} slug={slug} />
              <span style={{ opacity: comingSoon ? 0.7 : 1 }}>{name}</span>
            </>
          );

          if (comingSoon) {
            return (
              <div
                key={slug}
                title={name + ' integration is coming soon.'}
                aria-label={name + ' — coming soon'}
                style={{ ...cardStyle, cursor: 'default', opacity: 0.72 }}
              >
                {content}
              </div>
            );
          }

          return (
            <Link
              to={withBroker(user ? '/account' : '/register', name)}
              key={slug}
              aria-label={
                'Select ' +
                name +
                ' and continue to Orbiquant ' +
                (user ? 'account' : 'registration')
              }
              data-flow="oq-broker-onboard-v1"
              style={cardStyle}
            >
              {content}
            </Link>
          );
        })}
      </div>
      <p style={{ fontSize: 12, opacity: 0.75, marginTop: 16 }}>
        Broker integrations are planned. Live broker connections are not available on this website.
        Kotak Neo is coming soon.
      </p>
    </section>
  );
}
