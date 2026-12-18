import Link from "next/link";

const heroCutout = "/images/hero-three-people.png";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__stage">
        <div className="home-hero__portrait">
          <img
            src={heroCutout}
            width={661}
            height={1018}
            fetchPriority="high"
            alt="Three models wearing Kadambari antique silver and heirloom jewelry"
          />
        </div>

        <h1 id="home-hero-title" className="home-hero__title">
          <span className="home-hero__timeless font-script hero-type-in">Timeless</span>{" "}
          <span className="home-hero__antiquity hero-type-in">Antiquity</span>{" "}
          <span className="home-hero__modern hero-type-in">
            <span className="home-hero__in-the">in the</span>{" "}
            <span className="home-hero__modern-word">modern</span>
          </span>{" "}
          <span className="home-hero__era font-script hero-type-in">era</span>
        </h1>

        <div className="home-hero__caption">
          <Link href="/collections" className="hero-link">
            Explore Collections
          </Link>
          <p>
            An exquisite archive of antique ornamentation, inspired by Greek
            mythology, crafted for the modern connoisseur.
          </p>
        </div>
      </div>
    </section>
  );
}
