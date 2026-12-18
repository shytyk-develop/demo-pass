"use client";

import { useState } from "react";
import { Button, MoreLink } from "@/components/Button";
import { Laptop, Phone } from "@/components/Device";
import { finishes, hero, heroLaptop, heroPhone } from "@/content/site";

export function Hero() {
  const [finish, setFinish] = useState(finishes[2]);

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
      <div className="hero-stage" data-tone={finish.tone}>
        <Laptop picture={heroLaptop} />
        <Phone picture={heroPhone} />
        <div className="swatches">
          {finishes.map((item) => (
            <label key={item.id} data-tone={item.tone} title={item.name}>
              <input type="radio" name="finish" aria-label={item.name} checked={item.id === finish.id} onChange={() => setFinish(item)} />
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
