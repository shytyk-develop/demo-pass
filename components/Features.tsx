import { MoreLink } from "@/components/Button";
import { Phone, PhoneBack } from "@/components/Device";
import { Picture } from "@/components/Picture";
import { featureList, features } from "@/content/site";
import type { Feature } from "@/content/types";

function View({ feature: { picture, view } }: { feature: Feature }) {
  if (picture.src) return <Picture picture={picture} />;
  if (view === "front") return <Phone picture={picture} />;
  return (
    <>
      <PhoneBack />
      <span>{picture.size}</span>
    </>
  );
}

export function Features() {
  return (
    <section className="section" id="features">
      <div className="section-head">
        <h2>{features.title}</h2>
        <MoreLink link={features.link} />
      </div>
      <div className="features">
        {featureList.map((feature) => (
          <article key={feature.id} data-tone={feature.tone}>
            <div className="feature-view">
              <View feature={feature} />
            </div>
            <p>
              <strong>{feature.title}</strong> {feature.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
