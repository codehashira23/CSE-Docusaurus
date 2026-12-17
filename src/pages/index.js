import { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <header className={styles.heroBanner}>
      <div className={clsx('container', styles.heroContent)}>
        <span className="ferrari-badge-pill">
          🚀 The Indie Hacker & CSE Vault
        </span>
        <Heading as="h1" className={clsx(styles.title, 'ferrari-display-mega')}>
          Build SaaS Products. <br />
          <span className={styles.titleRed}>Master System Design.</span>
        </Heading>
        <p className={styles.subtitle}>
          A hand-crafted knowledge vault of software blueprints, system design breakdowns, and core CS prep. Tailored for developers who want to ship apps and ace tech interviews.
        </p>
        
        <div className={styles.buttons}>
          <Link
            className="ferrari-button-primary"
            to="/blog">
            Explore the Blogs
          </Link>
          <Link
            className="ferrari-button-outline-on-dark"
            to="/docs/intro">
            CS Prep Guides
          </Link>
        </div>

        <div className={styles.newsletterContainer}>
          <h3 className={styles.formTitle}>💡 Get weekly deep-dives on bootstrapping & coding</h3>
          {!submitted ? (
            <form onSubmit={handleSubmit} className={styles.formGroup}>
              <input
                type="email"
                placeholder="Enter your email..."
                className={styles.inputField}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className={styles.submitBtn}>
                Join Waitlist
              </button>
            </form>
          ) : (
            <p className={styles.successMessage}>
              🎉 Welcome to the list! We will send you the first guide shortly.
            </p>
          )}
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home | ${siteConfig.title}`}
      description="The ultimate personal dev vault for indie hackers and CS prep. Master system design, build SaaS MVPs, and crack interviews.">
      <HomepageHeader />
      <main style={{ backgroundColor: '#181818', color: '#ffffff' }}>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}


