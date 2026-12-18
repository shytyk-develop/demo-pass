"use client";

import { useState } from "react";
import { Phone, PhoneBack } from "@/components/Device";
import { configurator, extras, finishes, heroPhone, site, sizes } from "@/content/site";
import { formatPrice } from "@/lib/format";

const MAX_QUANTITY = 10;

export function Configurator() {
  const [finish, setFinish] = useState(finishes[0]);
  const [size, setSize] = useState(sizes[0]);
  const [added, setAdded] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [promo, setPromo] = useState("");

  const chosenExtras = extras.filter((extra) => added.includes(extra.id));
  const base = quantity * chosenExtras.reduce((sum, extra) => sum + extra.price, size.price);
  const code = promo.trim().toUpperCase();
  const discount = code === "LAUNCH10" ? Math.round(base * 0.1) : 0;
  const total = base - discount;
  const promoError = promo && code !== "LAUNCH10" ? "Sorry, that code isn’t valid." : "";
  const order = [site.name, finish.name, size.name, ...chosenExtras.map((extra) => extra.name), `× ${quantity}`].join(", ");

  return (
    <section className="buy" id="buy">
      <div className="buy-inner">
        <div className="buy-stage" data-tone={finish.tone}>
          <PhoneBack />
          <Phone picture={heroPhone} />
        </div>
        <form className="buy-form" onSubmit={(event) => event.preventDefault()}>
          <h2>{configurator.title}</h2>

          <fieldset>
            <legend>
              {configurator.finishLabel} <span>{finish.name}</span>
            </legend>
            <div className="swatches">
              {finishes.map((item) => (
                <label key={item.id} data-tone={item.tone} title={item.name}>
                  <input type="radio" name="finish" aria-label={item.name} checked={item.id === finish.id} onChange={() => setFinish(item)} />
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{configurator.sizeLabel}</legend>
            <div className="sizes">
              {sizes.map((item) => (
                <label key={item.id}>
                  <input type="radio" name="size" checked={item.id === size.id} onChange={() => setSize(item)} />
                  <strong>{item.name}</strong>
                  <span>{item.text}</span>
                  <span>{formatPrice(item.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{configurator.extrasLabel}</legend>
            <div className="group">
              {extras.map((item) => (
                <label key={item.id} className="row">
                  <span>
                    {item.name}
                    <small>
                      {item.text}, {formatPrice(item.price)}
                    </small>
                  </span>
                  <input
                    className="switch"
                    type="checkbox"
                    role="switch"
                    checked={added.includes(item.id)}
                    onChange={(event) => setAdded(event.target.checked ? [...added, item.id] : added.filter((id) => id !== item.id))}
                  />
                </label>
              ))}
              <div className="row">
                <span>{configurator.quantityLabel}</span>
                <output>{quantity}</output>
                <div className="stepper">
                  <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>
                    −
                  </button>
                  <button type="button" aria-label="Increase quantity" disabled={quantity === MAX_QUANTITY} onClick={() => setQuantity(quantity + 1)}>
                    +
                  </button>
                </div>
              </div>
              <div className="row">
                <input type="text" placeholder="Promo code" value={promo} onChange={(e) => setPromo(e.target.value)} />
              </div>
            </div>
          </fieldset>

          <div className="total">
            <p>
              {configurator.totalLabel} <strong aria-live="polite">{formatPrice(total)}</strong>
            </p>
            {discount > 0 && (
              <p>
                Discount <strong>−{formatPrice(discount)}</strong>
              </p>
            )}
            {promoError && <p className="error">{promoError}</p>}
            <a className="button" href={`mailto:${site.email}?subject=${encodeURIComponent(order)}`}>
              {configurator.button}
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
