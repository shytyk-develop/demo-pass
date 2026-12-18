import type { Picture as PictureData } from "@/content/types";

// An image from public, or a placeholder showing the size it needs
export function Picture({ picture }: { picture: PictureData }) {
  if (picture.src) return <img className="picture" src={picture.src} alt={picture.alt} />;
  return (
    <div className="picture picture-empty" role="img" aria-label={picture.alt}>
      <span>{picture.size}</span>
    </div>
  );
}
