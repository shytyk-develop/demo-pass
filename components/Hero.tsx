"use client";

import { useState } from "react";
import { Button, MoreLink } from "@/components/Button";
import { Laptop, Phone } from "@/components/Device";
import { finishes, hero, heroLaptop, heroPhone } from "@/content/site";

export function Hero() {
  const [finish, setFinish] = useState(finishes[2]);

  return (
    <section className="hero" id="top" data-tone={finish.tone}>
      <div className="hero-copy">
        <p className="hero-eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero-text">{hero.text}</p>
        <div className="actions">
          <Button link={hero.primaryButton} />
          <MoreLink link={hero.secondaryButton} />
        </div>
      </div>

      <div className="hero-stage">
        <div className="hero-glow" aria-hidden="true" />
        <Laptop picture={heroLaptop} />
        <Phone picture={heroPhone} />
      </div>

      <div className="hero-picker">
        <span>
          {hero.finishLabel}: <strong>{finish.name}</strong>
        </span>
        <div className="swatches">
          {finishes.map((item) => (
            <label key={item.id} data-tone={item.tone} title={item.name}>
              <input type="radio" name="finish" aria-label={item.name} checked={item.id === finish.id} onChange={() => setFinish(item)} />
            </label>
          ))}
        </div>
      </div>

      <ul className="hero-facts">
        {hero.facts.map((fact) => (
          <li key={fact.id}>
            <strong>{fact.value}</strong>
            <span>{fact.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
