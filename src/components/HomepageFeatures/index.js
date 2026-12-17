import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: '🚀 Indie Hacking & SaaS',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Build, launch, and monetize software products. Discover production-ready boilerplates, marketing secrets, and bootstrap guides.
      </>
    ),
  },
  {
    title: '💻 Computer Science Core',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Master the engineering fundamentals. Deep dives into Operating Systems, Database Management Systems, Networks, and OOP design patterns.
      </>
    ),
  },
  {
    title: '🧠 Coding & System Design',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Architect scalable microservices and master data structures. Hand-crafted walkthroughs to help you think like a Senior Staff Engineer.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className="col col--4 margin-bottom--lg">
      <div className={styles.featureCard}>
        <div className="text--left">
          <Svg className={styles.featureSvg} role="img" />
        </div>
        <div style={{ width: '100%' }}>
          <Heading as="h3" className="ferrari-title-md" style={{ marginBottom: '12px', color: '#ffffff' }}>
            {title}
          </Heading>
          <p className="ferrari-body-md" style={{ margin: 0, lineHeight: '1.5' }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}


