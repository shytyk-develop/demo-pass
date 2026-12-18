import { Picture } from "@/components/Picture";
import type { Picture as PictureData } from "@/content/types";

// Device mockups. The body color comes from the parent's data-tone

export function Laptop({ picture }: { picture: PictureData }) {
  return (
    <div className="laptop">
      <div className="laptop-lid">
        <Picture picture={picture} />
      </div>
      <div className="laptop-base" />
    </div>
  );
}

export function Phone({ picture }: { picture: PictureData }) {
  return (
    <div className="phone">
      <Picture picture={picture} />
    </div>
  );
}

export function PhoneBack() {
  return (
    <div className="phone-back" aria-hidden="true">
      <div className="camera">
        <i />
        <i />
      </div>
    </div>
  );
}
