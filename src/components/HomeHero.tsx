import Link from "next/link";

const bustImage = "/images/hero-bust.jpg";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__portrait">
        <img
          src={bustImage}
          width={864}
          height={1152}
          fetchPriority="high"
          alt="Classical marble bust wearing an antique gold medallion"
        />
      </div>

      <h1 id="home-hero-title" className="home-hero__title">
        <span className="home-hero__timeless font-script hero-type-in">Timeless</span>{" "}
        <span className="home-hero__antiquity hero-type-in">Antiquity</span>{" "}
        <span className="home-hero__modern hero-type-in">in the modern</span>{" "}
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
    </section>
  );
}
