import { Button, MoreLink } from "@/components/Button";
import { closing } from "@/content/site";

export function Closing() {
  return (
    <section className="closing">
      <h2>{closing.title}</h2>
      <div className="actions">
        <Button link={closing.button} />
        <MoreLink link={closing.link} />
      </div>
    </section>
  );
}
