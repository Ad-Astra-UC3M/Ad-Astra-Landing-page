import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const faces = Array.from({ length: 10 }, (_, index) => `/avatars/face-${index + 1}.png`);

// Adapted from Avatar Studio's FaceMarquee: same portraits, seamless track,
// offscreen pause, manual pause, keyboard pause and reduced-motion fallback.
export default function FaceMarquee() {
  const rootRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="avatar-parade" data-paused={paused || !visible}>
      <div className="avatar-parade-window" tabIndex={0} role="group" aria-label="Ejemplos de avatares Ad Astra">
        <div className="avatar-parade-track" aria-hidden="true">
          {[0, 1].map(copy => (
            <div className="avatar-parade-group" key={copy}>
              {faces.map((src, index) => (
                <img key={src} src={src} alt="" width="256" height="256" loading="lazy" decoding="async" draggable="false" style={{ "--face-tilt": `${(index % 3 - 1) * 4}deg` }} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="avatar-parade-toggle" aria-label={paused ? "Reanudar animación de caras" : "Pausar animación de caras"} aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}
