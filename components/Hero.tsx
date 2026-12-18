import { Button, MoreLink } from "@/components/Button";
import { Laptop, Phone } from "@/components/Device";
import { hero, heroLaptop, heroPhone } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>{hero.title}</h1>
        <div>
          <p>{hero.text}</p>
          <div className="actions">
            <Button link={hero.primaryButton} />
            <MoreLink link={hero.secondaryButton} />
          </div>
        </div>
      </div>
      <div className="hero-stage" data-tone="sky">
        <Laptop picture={heroLaptop} />
        <Phone picture={heroPhone} />
      </div>
    </section>
  );
}
