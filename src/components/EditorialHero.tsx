import { HeroForeground } from "./HeroForeground";

interface EditorialHeroProps {
  script: string;
  title: string;
  image: string;
  description: string;
  variant?: "collection" | "archive" | "about";
  badge?: string;
}

export function EditorialHero({
  script, title, image, description, variant = "collection", badge,
}: EditorialHeroProps) {
  const heading = (
    <h1 id="editorial-hero-title" className="collection-hero__title hero-type-in">
      <span className="font-script">{script}</span>{" "}
      <span>{title}</span>
    </h1>
  );
  const caption = (
    <div className="collection-hero__caption">
      {badge && <span>{badge}</span>}
      <p>{description}</p>
    </div>
  );

  if (variant === "about") {
    return (
      <section className="collection-hero" aria-labelledby="editorial-hero-title" data-hero="about">
        {heading}
        <div className="collection-hero__image">
          <img src={image} alt="" fetchPriority="high" />
        </div>
        {caption}
      </section>
    );
  }

  if (variant === "archive") {
    return (
      <section
        className="collection-hero collection-hero--archive"
        aria-labelledby="editorial-hero-title"
        data-hero="archive"
      >
        {heading}
        {caption}
      </section>
    );
  }

  const regional = image === "/images/connoisseur-pedestal.jpg";
  const subject = regional ? "regional-pedestal" : "pedestal";

  return (
    <section className="collection-hero collection-hero--framed" aria-labelledby="editorial-hero-title" data-hero={variant}>
      <div className="collection-hero__stage" data-subject={subject}>
        <img
          className="collection-hero__photo"
          src={image}
          width={regional ? 1344 : 1536}
          height={regional ? 756 : 1024}
          alt=""
          fetchPriority="high"
        />
        {heading}
        <HeroForeground src={image} subject={subject} />
      </div>
      {caption}
    </section>
  );
}
