import Image from "next/image";
import Link from "next/link";
import {
  featuredShow,
  liveChannels,
  originals,
  subscriptionPlans,
  topDocumentaries,
  trendingNow,
} from "@/data/content";
import { ShowCard } from "@/components/ShowCard";
import styles from "./page.module.css";

const navLinks = [
  { label: "Accueil", href: "#" },
  { label: "Séries", href: "#" },
  { label: "Films", href: "#" },
  { label: "Documentaires", href: "#" },
  { label: "Live", href: "#" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="#" className={styles.brand}>
          NovaStream
        </Link>
        <nav className={styles.nav}>
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.headerActions}>
          <label className={styles.search} htmlFor="search">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={styles.searchIcon}
            >
              <path
                fill="currentColor"
                d="M15.686 14.272h-.88l-.311-.3a6.314 6.314 0 0 0 1.541-4.176A6.327 6.327 0 0 0 9.708 3.5a6.327 6.327 0 0 0-6.329 6.296 6.327 6.327 0 0 0 6.329 6.297c1.594 0 3.044-.58 4.176-1.541l.3.311v.88l4.866 4.845L20.531 19l-4.845-4.728Zm-5.978 0a4.412 4.412 0 0 1-4.423-4.476 4.412 4.412 0 0 1 4.423-4.475 4.412 4.412 0 0 1 4.423 4.475 4.412 4.412 0 0 1-4.423 4.476Z"
              />
            </svg>
            <input
              id="search"
              type="search"
              placeholder="Rechercher un titre, un genre ou un acteur"
              className={styles.searchInput}
            />
          </label>
          <button className={styles.signIn}>Se connecter</button>
          <button className={styles.cta}>Essayer NovaStream</button>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-label="Programme à la une">
          <div className={styles.heroMedia}>
            <Image
              src={featuredShow.backdrop}
              alt={featuredShow.title}
              fill
              className={styles.heroImage}
              priority
              sizes="100vw"
            />
            <div className={styles.heroOverlay} />
          </div>
          <div className={styles.heroContent}>
            <p className={styles.heroKicker}>Original NovaStream</p>
            <h1 className={styles.heroTitle}>{featuredShow.title}</h1>
            <p className={styles.heroTagline}>{featuredShow.tagline}</p>
            <p className={styles.heroMeta}>
              <span>{featuredShow.year}</span>
              <span>{featuredShow.rating}</span>
              <span>{featuredShow.duration}</span>
            </p>
            <div className={styles.heroActions}>
              <button className={styles.primaryButton}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M8 5l13 7-13 7z"
                    transform="translate(-1)"
                  />
                </svg>
                Regarder maintenant
              </button>
              <button className={styles.secondaryButton}>+ Ma liste</button>
            </div>
          </div>
        </section>

        <section className={styles.railSection} aria-labelledby="trending">
          <div className={styles.sectionHeader}>
            <h2 id="trending">En tendance</h2>
            <button className={styles.sectionLink}>Voir tout</button>
          </div>
          <div className={styles.rail}>
            {trendingNow.map((show) => (
              <ShowCard key={show.id} show={show} layout="rail" />
            ))}
          </div>
        </section>

        <section className={styles.gridSection} aria-labelledby="originals">
          <div className={styles.sectionHeader}>
            <h2 id="originals">Originals NovaStream</h2>
            <span className={styles.sectionSubtitle}>
              Histoires exclusives produites par nos studios.
            </span>
          </div>
          <div className={styles.grid}>
            {originals.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        </section>

        <section className={styles.gridSection} aria-labelledby="documentaries">
          <div className={styles.sectionHeader}>
            <h2 id="documentaries">Documentaires immersifs</h2>
            <span className={styles.sectionSubtitle}>
              Explorez le monde sous un nouvel angle.
            </span>
          </div>
          <div className={styles.grid}>
            {topDocumentaries.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        </section>

        <section className={styles.liveSection} aria-labelledby="live" role="region">
          <div className={styles.sectionHeader}>
            <h2 id="live">Canaux live</h2>
            <span className={styles.sectionSubtitle}>
              Rejoignez les diffusions en direct à tout moment.
            </span>
          </div>
          <div className={styles.liveGrid}>
            {liveChannels.map((channel) => (
              <article key={channel.id} className={styles.liveCard}>
                <div className={styles.liveIndicator}>
                  <span className={styles.pulse} />
                  Live
                </div>
                <h3>{channel.name}</h3>
                <p>{channel.genre}</p>
                <span className={styles.viewerCount}>{channel.viewers} spectateurs</span>
                <button className={styles.liveButton}>Rejoindre</button>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.planSection} aria-labelledby="plans">
          <div className={styles.sectionHeader}>
            <h2 id="plans">Des plans pour tous vos écrans</h2>
            <span className={styles.sectionSubtitle}>
              Sans engagement. Annulez à tout moment.
            </span>
          </div>
          <div className={styles.planGrid}>
            {subscriptionPlans.map((plan) => (
              <article key={plan.id} className={styles.planCard}>
                <header>
                  <h3>{plan.name}</h3>
                  <p className={styles.planPrice}>
                    {plan.price}
                    <span>/mois</span>
                  </p>
                </header>
                <ul className={styles.perks}>
                  <li>{plan.quality}</li>
                  <li>{plan.screens}</li>
                  {plan.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
                <button className={styles.planButton}>Choisir ce plan</button>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection} aria-labelledby="newsletter">
          <div className={styles.ctaCard}>
            <div>
              <h2 id="newsletter">Toujours une nouveauté à regarder</h2>
              <p>
                Recevez des recommandations personnalisées et soyez le premier informé des sorties exclusives.
              </p>
            </div>
            <form className={styles.form}>
              <label htmlFor="email" className="sr-only">
                Adresse e-mail
              </label>
              <input
                id="email"
                type="email"
                placeholder="Entrez votre e-mail"
                required
              />
              <button type="submit">S{"'"}inscrire</button>
            </form>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>NovaStream</div>
        <div className={styles.footerLinks}>
          <Link href="#">Conditions d{"'"}utilisation</Link>
          <Link href="#">Politique de confidentialité</Link>
          <Link href="#">Support</Link>
          <Link href="#">Talents</Link>
        </div>
        <p className={styles.footerCopy}>
          © {new Date().getFullYear()} NovaStream. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
}
