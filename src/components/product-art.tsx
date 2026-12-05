import type { ReactElement } from "react";
import { colorClass } from "@/data/products";
interface ArtProps {
  readonly kind: string;
  readonly color?: string;
  readonly title?: string;
}
export function ProductArt({
  kind,
  color = "Preto",
  title = "Acessório KADÊNCIA",
}: ArtProps): ReactElement {
  const isBag = kind === "Pochete";
  const isEarphone = kind === "Fone";
  const isClothing = kind === "feminino" || kind === "masculino";
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label={title}
      className={`product-art ${colorClass(color)}`}
    >
      <ellipse cx="205" cy="310" rx="125" ry="16" fill="var(--illustration-shadow)" />
      {isClothing ? (
        <g transform="rotate(-12 200 200)">
          <path
            d={
              kind === "feminino"
                ? "M143 92 L166 83 L180 153 L219 153 L232 83 L256 92 L271 277 Q200 311 129 277 Z"
                : "M144 85 L178 72 Q201 106 223 72 L257 85 L304 157 L267 181 L251 155 L257 292 Q200 313 142 292 L149 155 L131 181 L95 157 Z"
            }
            fill="var(--product-color)"
            stroke="var(--illustration-seam)"
            strokeWidth="1"
          />
          <path
            d="M147 258 Q200 282 254 258"
            fill="none"
            stroke="var(--illustration-seam)"
            strokeWidth="1"
          />
          <text
            x="188"
            y="219"
            fill="var(--lime)"
            fontFamily="sans-serif"
            fontSize="28"
            fontWeight="900"
          >
            K
          </text>
        </g>
      ) : isBag ? (
        <g transform="rotate(-13 200 200)">
          <path
            d="M73 192 Q22 156 34 127 Q69 97 138 157 M275 155 Q348 98 370 132 Q386 155 328 200"
            fill="none"
            stroke="var(--product-color)"
            strokeWidth="23"
          />
          <path
            d="M82 168 Q199 112 323 167 L313 265 Q201 307 89 268 Z"
            fill="var(--product-color)"
            stroke="var(--illustration-seam)"
            strokeWidth="1.4"
          />
          <path
            d="M89 181 Q200 149 315 180"
            fill="none"
            stroke="var(--illustration-highlight)"
            strokeWidth="8"
          />
          <path
            d="M104 196 Q199 172 300 194"
            fill="none"
            stroke="var(--illustration-seam)"
            strokeWidth="3"
          />
          <path
            d="M107 247 Q201 273 297 245"
            fill="none"
            stroke="var(--illustration-seam)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <rect x="283" y="191" width="5" height="24" rx="2" fill="var(--illustration-seam)" />
          <text
            x="175"
            y="247"
            fill="var(--lime)"
            fontSize="27"
            fontFamily="sans-serif"
            fontWeight="900"
          >
            K
          </text>
        </g>
      ) : isEarphone ? (
        <g>
          <rect
            x="96"
            y="218"
            width="209"
            height="101"
            rx="42"
            fill="var(--product-color)"
            stroke="var(--illustration-seam)"
          />
          <path d="M99 250 Q200 269 302 250" stroke="var(--illustration-seam)" fill="none" />
          <rect x="183" y="291" width="35" height="4" rx="2" fill="var(--lime)" />
          <g transform="rotate(-16 144 150)">
            <rect
              x="132"
              y="116"
              width="27"
              height="83"
              rx="13"
              fill="var(--product-color)"
              stroke="var(--illustration-seam)"
            />
            <ellipse
              cx="135"
              cy="114"
              rx="27"
              ry="24"
              fill="var(--product-color)"
              stroke="var(--illustration-seam)"
            />
            <ellipse cx="122" cy="114" rx="8" ry="12" fill="var(--night2)" />
          </g>
          <g transform="rotate(16 250 150)">
            <rect
              x="242"
              y="116"
              width="27"
              height="83"
              rx="13"
              fill="var(--product-color)"
              stroke="var(--illustration-seam)"
            />
            <ellipse
              cx="265"
              cy="114"
              rx="27"
              ry="24"
              fill="var(--product-color)"
              stroke="var(--illustration-seam)"
            />
            <ellipse cx="278" cy="114" rx="8" ry="12" fill="var(--night2)" />
          </g>
          <text
            x="184"
            y="285"
            fill="var(--lime)"
            fontSize="24"
            fontFamily="sans-serif"
            fontWeight="900"
          >
            K
          </text>
        </g>
      ) : (
        <g transform="rotate(-13 200 200)">
          <path
            d="M93 233 C91 145 142 98 210 101 C284 101 327 156 322 225 Q212 267 93 233Z"
            fill="var(--product-color)"
            stroke="var(--illustration-seam)"
            strokeWidth="1.2"
          />
          <path
            d="M206 103 Q167 151 170 240 M213 104 Q264 147 263 242"
            fill="none"
            stroke="var(--illustration-seam)"
            strokeWidth="1"
            opacity=".5"
          />
          <path
            d="M94 228 Q209 259 322 219 Q364 245 339 277 Q263 337 104 265 Q75 250 94 228Z"
            fill="var(--product-color)"
            stroke="var(--illustration-seam)"
            strokeWidth="1.2"
          />
          <path
            d="M107 247 Q244 299 336 264"
            fill="none"
            stroke="var(--illustration-seam)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M102 221 Q100 157 153 119"
            fill="none"
            stroke="var(--illustration-highlight)"
            strokeWidth="10"
          />
          <ellipse
            cx="210"
            cy="103"
            rx="10"
            ry="5"
            fill="var(--product-color)"
            stroke="var(--illustration-seam)"
          />
          <ellipse cx="126" cy="173" rx="3" ry="2" fill="var(--illustration-seam)" />
          <ellipse cx="288" cy="173" rx="3" ry="2" fill="var(--illustration-seam)" />
          <text
            x="217"
            y="215"
            fill="var(--lime)"
            fontSize="39"
            fontFamily="sans-serif"
            fontWeight="900"
            transform="rotate(6 217 215)"
          >
            K
          </text>
        </g>
      )}
    </svg>
  );
}
