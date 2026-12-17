import { useId } from "react";

const foregrounds = {
  // Coordinates use the native image space. Only these silhouettes overpaint the type.
  pedestal: {
    width: 1536,
    height: 1024,
    path: "M183 697Q175 606 236 555L231 487Q254 437 330 413L387 405Q363 382 399 347Q429 310 464 341Q508 354 503 406L527 390Q505 345 543 323Q583 289 611 317Q663 332 650 404L687 397Q668 357 684 308Q693 268 731 250Q772 220 811 242Q861 264 863 321Q881 373 856 405L891 415Q884 374 909 348Q939 300 978 332Q1027 343 1021 414L1049 414L1044 368Q1077 326 1145 337Q1208 346 1202 389L1194 426Q1242 438 1307 477L1312 522L1292 553Q1354 594 1363 692L1363 1024H182Z",
  },
  "regional-pedestal": {
    width: 1344,
    height: 756,
    path: "M258 545Q255 463 287 415L283 341Q288 315 316 296L371 221Q429 183 470 175L508 143Q536 119 579 131L680 153Q739 125 793 151L839 172L920 191L1024 209Q1064 218 1070 244L1092 341L1117 756H250Z",
  },
};

type HeroSubject = keyof typeof foregrounds;

export function HeroForeground({ src, subject }: { src: string; subject: HeroSubject }) {
  const id = useId();
  const { width, height, path } = foregrounds[subject];

  return (
    <div className="hero-foreground" aria-hidden="true" style={{ clipPath: `url(#${id})` }}>
      <svg className="hero-foreground__defs" width="0" height="0" focusable="false">
        <defs>
          <clipPath id={id} clipPathUnits="objectBoundingBox">
            <path d={path} transform={`scale(${1 / width} ${1 / height})`} />
          </clipPath>
        </defs>
      </svg>
      <img src={src} width={width} height={height} alt="" />
    </div>
  );
}
