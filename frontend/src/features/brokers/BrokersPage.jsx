import { Link } from 'react-router-dom';
import GuestLayout from '../../components/GuestLayout';
import { BROKER_OPTIONS } from '../../lib/constants';
import { useAuth } from '../../context/AuthContext';
import { withBroker } from '../../components/BrokerPreference';

/** Public broker ecosystem preview. */
export default function BrokersPage() {
  const { user } = useAuth();

  return (
    <GuestLayout>
      <main className="oq-dashboard">
        <div className="oq-dash-heading">
          <div>
            <span className="oq-kicker">BROKER ECOSYSTEM</span>
            <h1>
              Explore <em>Connections.</em>
            </h1>
            <p>
              Five broker integrations are planned for the mobile app. Kotak Neo is coming soon. Web
              accounts cannot place trades or connect to brokers.
            </p>
          </div>
          <Link className="oq-cta" to={user ? '/account' : '/register'}>
            {user ? 'My Account ↗' : 'Register Interest ↗'}
          </Link>
        </div>
        <div className="oq-brokers-list">
          {BROKER_OPTIONS.map(({ name, comingSoon }, index) => (
            <article
              className={'oq-glass' + (comingSoon ? ' oq-broker-card--soon' : '')}
              key={name}
            >
              <span className="oq-broker-number">0{index + 1}</span>
              <h2>{name}</h2>
              <p>
                Broker-specific onboarding, authorisation and app availability depend on provider
                approvals.
              </p>
              <span className="oq-broker-status">
                {comingSoon
                  ? 'Coming soon · Not yet available'
                  : 'App integration pending · No real account connected'}
              </span>
              {comingSoon ? (
                <span className="oq-broker-soon">Coming soon</span>
              ) : (
                <Link to={withBroker(user ? '/account' : '/register', name)}>
                  Continue with {name} ↗
                </Link>
              )}
            </article>
          ))}
        </div>
      </main>
    </GuestLayout>
  );
}
