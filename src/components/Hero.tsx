import Image from "next/image";
import type { CSSProperties } from "react";


type LayerProps = {
  src: string;
  alt?: string;
  /** Position et taille en % du conteneur */
  style: CSSProperties;
  /** Classe d'animation appliquée au conteneur extérieur */
  animation?: string;
  z: string;
  objectPosition?: string;
  priority?: boolean;
};

function Layer({
  src,
  alt = "",
  style,
  z,
  animation = "",
  objectPosition = "center",
  priority = false,
}: LayerProps) {
  return (
    // Conteneur extérieur : porte l'animation (sur toute la largeur de la bannière)
    <div className={`pointer-events-none absolute inset-0 ${z} ${animation}`}>
      {/* Élément intérieur : garde la position, le retournement et l'opacité */}
      <div className="absolute" style={style}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="50vw"
          priority={priority}
          className="object-contain"
          style={{ objectPosition }}
        />
      </div>
    </div>
  );
}
export default function Hero() {
  return (
    <section className="relative aspect-[3/2] w-full overflow-hidden">
      {/* Fond : écorce à gauche, champignon à droite */}
      <Layer
        src="/images/site/ecorce.png"
        z="z-0"
        animation="hero-bark"
        style={{ left: "-12%", top: "-10%", width: "110%", height: "110%", transform: "scaleX(-1)", opacity:"0.5" }}
        objectPosition="right top"
        priority
      />      
      <Layer
        src="/images/site/champignon.png"
        z="z-0"
        animation="hero-mushroom"
        style={{ left: "-40%", top: "-50%", width: "175%", height: "175%", transform: "scaleY(-1)", opacity:"0.5" }}
        objectPosition="right top"
        priority
      />

      {/* Premier plan : logo, chouette posée dessus, renard */}
      <Layer
        src="/images/site/logo-aliciachr-noir.png"
        alt="Logo AliciaChr"
        z="z-10"
        style={{ left: "5%", top: "15.5%", width: "30%", height: "100%" }}
      />
      <Layer
        src="/images/site/chouette.png"
        z="z-20"
        animation="hero-owl"
        style={{ left: "12.5%", top: "29.75%", width: "16%", height: "25%" }}
        objectPosition="center bottom"
      />
      <Layer
        src="/images/site/renard.png"
        z="z-20"
        animation="hero-fox"
        style={{ left: "67%", top: "28%", width: "24%", height: "51%" }}
        objectPosition="center bottom"
      />

      {/* Texte au milieu */}
      <p
        className="hero-nom absolute z-30 whitespace-nowrap font-serif font-normal"
        style={{
            left: "30%",
            top: "60%",
            fontSize: "clamp(1.5rem, 9vw, 10rem)",
            lineHeight: 1,
        }}
        >
        AliciaChr
    </p>
    </section>
  );
}