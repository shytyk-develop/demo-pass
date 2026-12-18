import { MoreLink } from "@/components/Button";
import { story } from "@/content/site";

export function Story() {
  return (
    <section className="section columns" id="story">
      <h2>{story.title}</h2>
      <div className="story">
        <p className="lead">{story.lead}</p>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <MoreLink link={story.link} />
      </div>
    </section>
  );
}
