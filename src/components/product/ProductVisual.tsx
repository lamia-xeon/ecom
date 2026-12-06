import { useId } from "react";
import type { Product } from "@/lib/types";
import { brandMap } from "@/data/brands";
import { cn } from "@/lib/format";
import { site } from "@/lib/site";
import { sizedImage } from "@/data/images";

/**
 * Art-directed packaging illustration, drawn per product from its brand colours and packaging type.
 * Stands in for studio photography in this demonstration build; swap for <img> when real assets exist.
 */
export function ProductVisual({
  product,
  className,
  backdrop = true,
  angle = 0,
}: {
  product: Product;
  className?: string;
  backdrop?: boolean;
  /** -1…1, shifts highlights to suggest a different camera angle (used in the gallery). */
  angle?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const brand = brandMap[product.brand];

  // Photos fill a framed tile; the transparent cut-out compositions (backdrop={false}) keep the illustration.
  if (product.image && backdrop) {
    const src = product.image.startsWith("/") ? `${site.basePath}${product.image}` : product.image;
    return (
      <img
        src={sizedImage(src, 800)}
        srcSet={`${sizedImage(src, 400)} 400w, ${sizedImage(src, 800)} 800w, ${sizedImage(src, 1200)} 1200w`}
        sizes="(min-width: 768px) 40vw, 90vw"
        alt={`${product.name} by ${brand?.name}`}
        loading="lazy"
        decoding="async"
        className={cn("h-full w-full object-cover", className)}
        style={{ objectPosition: `${50 + angle * 22}% 50%` }}
      />
    );
  }
  const body = product.color;
  const ink = brand?.ink ?? "#24231f";
  const dark = isDark(body);
  const cap = dark ? "#c9b48a" : ink;
  const labelInk = dark ? "#f3ecdf" : ink;
  const hl = 0.5 + angle * 0.25;

  const label = (x: number, y: number, w: number, size = 1) => (
    <g fill={labelInk} textAnchor="middle">
      <text x={x} y={y} fontSize={8.5 * size} letterSpacing={2.4 * size} fontFamily="var(--font-geist-mono), monospace" opacity={0.85}>
        {(brand?.name ?? "").toUpperCase()}
      </text>
      <line x1={x - w * 0.18} x2={x + w * 0.18} y1={y + 9 * size} y2={y + 9 * size} stroke={labelInk} strokeWidth={0.6} opacity={0.5} />
      {wrap(product.name, 16).map((ln, i) => (
        <text key={i} x={x} y={y + (26 + i * 16) * size} fontSize={13.5 * size} fontFamily="var(--font-fraunces), serif">
          {ln}
        </text>
      ))}
      <text x={x} y={y + 74 * size} fontSize={7 * size} letterSpacing={1.6 * size} fontFamily="var(--font-geist-mono), monospace" opacity={0.6}>
        {product.variants[0]?.label.toUpperCase()}
      </text>
    </g>
  );

  return (
    <svg viewBox="0 0 400 500" className={cn("h-full w-full", className)} role="img" aria-label={`${product.name} by ${brand?.name}`}>
      <defs>
        <linearGradient id={`body-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor={shade(body, -0.18)} />
          <stop offset={Math.max(0.05, hl - 0.25)} stopColor={body} />
          <stop offset={hl} stopColor={shade(body, 0.22)} />
          <stop offset={Math.min(0.95, hl + 0.2)} stopColor={body} />
          <stop offset="1" stopColor={shade(body, -0.25)} />
        </linearGradient>
        <linearGradient id={`cap-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor={shade(cap, -0.3)} />
          <stop offset={hl} stopColor={shade(cap, 0.35)} />
          <stop offset="1" stopColor={shade(cap, -0.35)} />
        </linearGradient>
        <linearGradient id={`glass-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset={hl} stopColor="#fff" stopOpacity="0.55" />
          <stop offset={Math.min(1, hl + 0.06)} stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`bg-${uid}`} cx="0.5" cy="0.42" r="0.75">
          <stop offset="0" stopColor={shade(body, 0.35)} />
          <stop offset="1" stopColor={shade(body, dark ? 0.55 : 0.08)} />
        </radialGradient>
        <radialGradient id={`shadow-${uid}`}>
          <stop offset="0" stopColor="#1b1a16" stopOpacity="0.35" />
          <stop offset="1" stopColor="#1b1a16" stopOpacity="0" />
        </radialGradient>
      </defs>

      {backdrop && (
        <>
          <rect width="400" height="500" fill={`url(#bg-${uid})`} />
          <circle cx={200 + angle * 40} cy="210" r="150" fill="#fff" opacity="0.18" />
        </>
      )}
      <ellipse cx="200" cy="448" rx="120" ry="16" fill={`url(#shadow-${uid})`} />

      {product.packaging === "dropper" && (
        <g>
          <rect x="135" y="215" width="130" height="235" rx="22" fill={`url(#body-${uid})`} />
          <rect x="135" y="215" width="130" height="235" rx="22" fill={`url(#glass-${uid})`} />
          <rect x="168" y="190" width="64" height="30" rx="4" fill={shade(body, -0.1)} />
          <rect x="160" y="128" width="80" height="66" rx="6" fill={`url(#cap-${uid})`} />
          <path d="M178 128 C178 84 222 84 222 128 Z" fill={shade("#2b2a27", 0.1)} />
          <rect x="147" y="262" width="106" height="120" rx="3" fill={dark ? "#00000022" : "#ffffff55"} />
          {label(200, 284, 106, 0.82)}
        </g>
      )}

      {product.packaging === "pump" && (
        <g>
          <rect x="140" y="170" width="120" height="280" rx="16" fill={`url(#body-${uid})`} />
          <rect x="140" y="170" width="120" height="280" rx="16" fill={`url(#glass-${uid})`} />
          <rect x="170" y="140" width="60" height="34" rx="4" fill={`url(#cap-${uid})`} />
          <rect x="190" y="104" width="20" height="40" fill={`url(#cap-${uid})`} />
          <path d="M176 92 h48 a6 6 0 0 1 6 6 v8 h-60 v-8 a6 6 0 0 1 6 -6Z" fill={`url(#cap-${uid})`} />
          <path d="M230 96 h34 a4 4 0 0 1 0 8 h-34Z" fill={shade(cap, -0.2)} />
          {label(200, 250, 120, 0.85)}
        </g>
      )}

      {product.packaging === "jar" && (
        <g>
          <rect x="95" y="298" width="210" height="152" rx="26" fill={`url(#body-${uid})`} />
          <rect x="95" y="298" width="210" height="152" rx="26" fill={`url(#glass-${uid})`} />
          <rect x="88" y="236" width="224" height="72" rx="14" fill={`url(#cap-${uid})`} />
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={i} x1={98 + i * 10} x2={98 + i * 10} y1="242" y2="302" stroke="#000" strokeOpacity="0.08" />
          ))}
          {label(200, 330, 210, 0.82)}
        </g>
      )}

      {product.packaging === "tube" && (
        <g>
          <path d="M150 110 h100 l-8 290 h-84 Z" fill={`url(#body-${uid})`} />
          <path d="M150 110 h100 l-8 290 h-84 Z" fill={`url(#glass-${uid})`} />
          <rect x="146" y="96" width="108" height="18" rx="2" fill={shade(body, -0.15)} />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={152 + i * 12} x2={152 + i * 12} y1="98" y2="112" stroke="#000" strokeOpacity="0.12" />
          ))}
          <rect x="164" y="398" width="72" height="52" rx="8" fill={`url(#cap-${uid})`} />
          <g transform="translate(200 185)">{label(0, 0, 90, 0.78)}</g>
        </g>
      )}

      {product.packaging === "bottle" && (
        <g>
          <path d="M140 210 Q140 180 172 170 L172 150 h56 L228 170 Q260 180 260 210 V438 a12 12 0 0 1 -12 12 H152 a12 12 0 0 1 -12 -12Z" fill={`url(#body-${uid})`} />
          <path d="M140 210 Q140 180 172 170 L172 150 h56 L228 170 Q260 180 260 210 V438 a12 12 0 0 1 -12 12 H152 a12 12 0 0 1 -12 -12Z" fill={`url(#glass-${uid})`} />
          <rect x="166" y="100" width="68" height="56" rx="6" fill={`url(#cap-${uid})`} />
          {label(200, 270, 120, 0.85)}
        </g>
      )}

      {product.packaging === "bar" && (
        <g>
          <ellipse cx="200" cy="420" rx="150" ry="34" fill={shade("#cfc6b5", -0.05)} />
          <ellipse cx="200" cy="412" rx="150" ry="34" fill="#e8e1d3" />
          <path d="M100 380 Q100 330 150 326 H250 Q300 330 300 380 Q300 410 250 414 H150 Q100 410 100 380Z" fill={shade(body, -0.2)} />
          <path d="M100 366 Q100 318 150 314 H250 Q300 318 300 366 Q300 396 250 400 H150 Q100 396 100 366Z" fill={`url(#body-${uid})`} />
          <g fill={labelInk} opacity="0.55" textAnchor="middle">
            <text x="200" y="352" fontSize="10" letterSpacing="3" fontFamily="var(--font-geist-mono), monospace">
              {(brand?.name ?? "").toUpperCase()}
            </text>
            <text x="200" y="374" fontSize="15" fontFamily="var(--font-fraunces), serif">
              {wrap(product.name, 22)[0]}
            </text>
          </g>
          {/* paper band */}
          <rect x="150" y="160" width="100" height="140" rx="4" fill={dark ? shade(body, 0.6) : "#fbf8f2"} transform="rotate(-6 200 230)" />
          <g transform="rotate(-6 200 230)">{label(200, 196, 100, 0.68)}</g>
        </g>
      )}
    </svg>
  );
}

function wrap(text: string, max: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function isDark(hex: string) {
  const [r, g, b] = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

/** Lightens (amt > 0) or darkens (amt < 0) a hex colour. */
export function shade(hex: string, amt: number) {
  const [r, g, b] = hexToRgb(hex).map((c) => (amt >= 0 ? c + (255 - c) * amt : c * (1 + amt)));
  return `#${[r, g, b].map((c) => Math.round(Math.max(0, Math.min(255, c))).toString(16).padStart(2, "0")).join("")}`;
}
