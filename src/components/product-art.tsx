import { useId } from "react";
import type { ReactElement } from "react";
import { colorClass } from "@/data/products";
interface ArtProps {
  readonly kind: string;
  readonly color?: string;
  readonly title?: string;
}
// KADÊNCIA FIT monogram: a bar and a chevron, drawn as a mark instead of a font letter.
function Monogram({
  x,
  y,
  size,
}: {
  readonly x: number;
  readonly y: number;
  readonly size: number;
}): ReactElement {
  const scale = size / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="art-mark">
      <path d="M2 0V24M2 13L13 1M7 9L14 24" fill="none" strokeWidth="3.6" strokeLinecap="square" />
    </g>
  );
}
function Cap({ id }: { readonly id: string }): ReactElement {
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-light`} cx="0.36" cy="0.2" r="0.85">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.12" />
        </radialGradient>
        <linearGradient id={`${id}-brim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <path
        className="art-fill"
        d="M118 244C108 160 160 102 236 102C310 102 352 158 346 238C304 260 168 266 118 244Z"
      />
      <path
        d="M118 244C108 160 160 102 236 102C310 102 352 158 346 238C304 260 168 266 118 244Z"
        fill={`url(#${id}-light)`}
      />
      <path
        d="M236 103C206 150 196 206 200 258M236 103C262 150 278 200 284 254M236 103C176 122 136 176 128 246M236 103C300 124 334 172 340 238"
        className="art-seam"
      />
      <circle cx="170" cy="150" r="3.4" className="art-hole" />
      <circle cx="302" cy="150" r="3.4" className="art-hole" />
      <ellipse cx="236" cy="103" rx="14" ry="6.5" className="art-fill" />
      <ellipse cx="236" cy="103" rx="14" ry="6.5" fill="#000" opacity="0.2" />
      <Monogram x={154} y={168} size={42} />
      <path
        className="art-fill"
        d="M132 236C98 240 52 256 38 282C30 298 48 310 80 308C138 304 214 282 262 254C214 258 166 254 132 236Z"
      />
      <path
        d="M132 236C98 240 52 256 38 282C30 298 48 310 80 308C138 304 214 282 262 254C214 258 166 254 132 236Z"
        fill={`url(#${id}-brim)`}
      />
      <path d="M128 246C96 252 62 266 52 284" className="art-stitch" />
      <path d="M150 254C116 262 76 278 64 294" className="art-stitch" />
      <path d="M38 282C30 298 48 310 80 308C138 304 214 282 262 254" className="art-edge" />
      <path d="M262 254C300 250 330 244 346 238" className="art-edge" />
    </g>
  );
}
function Bag({ id }: { readonly id: string }): ReactElement {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.26" />
          <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.34" />
        </linearGradient>
      </defs>
      <path d="M80 206C52 204 26 198 4 184" className="art-strap" />
      <path d="M320 206C348 204 374 198 396 184" className="art-strap" />
      <rect
        x="22"
        y="182"
        width="30"
        height="24"
        rx="5"
        transform="rotate(14 37 194)"
        className="art-buckle"
      />
      <path
        className="art-fill"
        d="M70 198C70 160 112 146 200 146C288 146 330 160 330 198L326 250C323 282 290 298 200 298C110 298 77 282 74 250Z"
      />
      <path
        d="M70 198C70 160 112 146 200 146C288 146 330 160 330 198L326 250C323 282 290 298 200 298C110 298 77 282 74 250Z"
        fill={`url(#${id}-body)`}
      />
      <path d="M92 182C150 168 250 168 308 182" className="art-zip" />
      <rect x="292" y="176" width="10" height="24" rx="3" className="art-buckle" />
      <path d="M96 226C150 214 250 214 304 226" className="art-seam" />
      <path d="M86 270C150 284 250 284 314 270" className="art-stitch" />
      <rect x="318" y="212" width="9" height="30" rx="2" className="art-tab" />
      <Monogram x={188} y={232} size={30} />
    </g>
  );
}
function Earbuds({ id }: { readonly id: string }): ReactElement {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect x="104" y="196" width="192" height="112" rx="46" className="art-fill" />
      <rect x="104" y="196" width="192" height="112" rx="46" fill={`url(#${id}-case)`} />
      <path d="M106 236C160 246 240 246 294 236" className="art-edge" />
      <circle cx="186" cy="282" r="3" className="art-led" />
      <circle cx="200" cy="282" r="3" className="art-led" />
      <circle cx="214" cy="282" r="3" className="art-led" />
      {[
        { x: 146, r: -18 },
        { x: 254, r: 18 },
      ].map((bud) => (
        <g key={bud.x} transform={`rotate(${bud.r} ${bud.x} 130)`}>
          <rect x={bud.x - 13} y="118" width="26" height="84" rx="13" className="art-fill" />
          <rect x={bud.x - 13} y="118" width="26" height="84" rx="13" fill={`url(#${id}-case)`} />
          <ellipse cx={bud.x} cy="116" rx="28" ry="25" className="art-fill" />
          <ellipse cx={bud.x} cy="116" rx="28" ry="25" fill={`url(#${id}-case)`} />
          <ellipse
            cx={bud.x + (bud.r < 0 ? -12 : 12)}
            cy="116"
            rx="9"
            ry="13"
            className="art-tip"
          />
        </g>
      ))}
      <Monogram x={190} y={210} size={18} />
    </g>
  );
}
function Garment({ kind }: { readonly kind: string }): ReactElement {
  return (
    <g transform="rotate(-8 200 200)">
      <path
        className="art-fill"
        d={
          kind === "feminino"
            ? "M143 92L166 83L180 153L219 153L232 83L256 92L271 277Q200 311 129 277Z"
            : "M144 85L178 72Q201 106 223 72L257 85L304 157L267 181L251 155L257 292Q200 313 142 292L149 155L131 181L95 157Z"
        }
      />
      <Monogram x={190} y={180} size={26} />
    </g>
  );
}
export function ProductArt({
  kind,
  color = "Preto",
  title = "Acessório KADÊNCIA FIT",
}: ArtProps): ReactElement {
  const id = useId().replaceAll(":", "");
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label={title}
      className={`product-art ${colorClass(color)}`}
    >
      <defs>
        <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <ellipse
        cx="200"
        cy="318"
        rx="140"
        ry="13"
        fill="#1A1410"
        opacity="0.24"
        filter={`url(#${id}-blur)`}
      />
      {kind === "Pochete" ? (
        <Bag id={id} />
      ) : kind === "Fone" ? (
        <Earbuds id={id} />
      ) : kind === "feminino" || kind === "masculino" ? (
        <Garment kind={kind} />
      ) : (
        <Cap id={id} />
      )}
    </svg>
  );
}
