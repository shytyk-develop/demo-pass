import { specList, specs } from "@/content/site";

export function Specs() {
  return (
    <section className="section columns" id="specs">
      <h2>{specs.title}</h2>
      <dl className="specs">
        {specList.map((spec) => (
          <div key={spec.id}>
            <dt>{spec.name}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
