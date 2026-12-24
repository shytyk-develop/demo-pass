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
    let frame = 0;

    // Compute from live geometry on every scroll/resize, so the state is always
    // derived from the current position and never from a stale or batched event.
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      setHeroGone(hero ? hero.getBoundingClientRect().bottom <= 0 : window.scrollY > viewport);
      if (configurator) {
        const rect = configurator.getBoundingClientRect();
        setConfiguratorOn(rect.top < viewport && rect.bottom > 0);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Layout can shift after images/fonts load.
    window.addEventListener("load", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
    };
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
