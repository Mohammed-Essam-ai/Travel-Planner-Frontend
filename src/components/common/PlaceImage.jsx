import { useEffect, useState } from "react";
import { SCENES } from "../art/Scenes";
import { pickScene } from "../../utils/scene";

// Image with a flat-illustration fallback (no image_url, or it fails to load).
export default function PlaceImage({ src, name = "", scene, className = "", children }) {
  const [failed, setFailed] = useState(!src);
  useEffect(() => { setFailed(!src); }, [src]);
  const Scene = SCENES[scene || pickScene(name)] || SCENES.desert;
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {failed ? <Scene /> : <img src={src} alt={name} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />}
      {children}
    </div>
  );
}
