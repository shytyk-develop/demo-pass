"use client";

import { useEffect, useState } from "react";
import { buyBar, site, sizes } from "@/content/site";
import { formatPrice } from "@/lib/format";

const startingPrice = Math.min(...sizes.map((size) => size.price));

export function BuyBar() {
  const [heroGone, setHeroGone] = useState(false);
  const [configuratorOn, setConfiguratorOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const configurator = document.getElementById("buy");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const observer = new IntersectionObserver(([entry]) => setHeroGone(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0));
      observer.observe(hero);
      observers.push(observer);
    }
    if (configurator) {
      const observer = new IntersectionObserver(([entry]) => setConfiguratorOn(entry.isIntersecting));
      observer.observe(configurator);
      observers.push(observer);
    }
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const visible = heroGone && !configuratorOn;

  return (
    <div className="buy-bar" data-visible={visible} aria-hidden={!visible}>
      <span className="buy-bar-name">{site.name}</span>
      <span className="buy-bar-price">
        {buyBar.priceLabel} {formatPrice(startingPrice)}
      </span>
      <a className="button button-small" href={buyBar.button.href} tabIndex={visible ? undefined : -1}>
        {buyBar.button.label}
      </a>
    </div>
  );
}
