import type { ReactNode } from "react";

/* ---------------------------------------------------------------------------
   Generated artwork.

   The Uber Eats storefront carries no per-item photography, so every visual on
   the site is drawn here as vector art instead of stock photography. Each drink
   is rendered from its real flavour: the liquid colour, garnish and vessel are
   derived from the menu item's own name, so a Taro Milk Tea reads purple with
   pearls and a Kiwi Soda reads green with bubbles.

   Everything is pure SVG in a server component — no client JS, no network
   requests, no layout shift, and it scales to any container.
--------------------------------------------------------------------------- */

type Palette = {
  /** Main body of the drink. */
  liquid: string;
  /** Darker settle at the base, for depth. */
  deep: string;
  /** Milk cap, foam, or crema at the top. Null for clear drinks. */
  cap: string | null;
  /** Garnish dot colour — pearls, jelly, fruit. */
  garnish: string;
};

/** Vessel silhouette. Chosen from the item's category. */
export type Vessel = "milk" | "tea" | "soda" | "slush";

const CREAM = "#F6E7D2";
const PEARL = "#3B2317";

/**
 * Flavour lookup. First keyword found in the item name wins, so more specific
 * phrases ("brown sugar") must precede looser ones ("sugar").
 */
const FLAVOURS: Array<[string, Palette]> = [
  ["brown sugar", { liquid: "#C08A52", deep: "#8B5A2B", cap: CREAM, garnish: PEARL }],
  ["taro", { liquid: "#B9A5D6", deep: "#8E77B5", cap: CREAM, garnish: "#7E63A8" }],
  ["matcha", { liquid: "#A7C57E", deep: "#7EA155", cap: CREAM, garnish: "#5F7F3C" }],
  ["strawberry", { liquid: "#E9A0AE", deep: "#CE7285", cap: CREAM, garnish: "#C2566C" }],
  ["mix berry", { liquid: "#B487C4", deep: "#8C5FA0", cap: CREAM, garnish: "#7A4C8E" }],
  ["dragon fruit", { liquid: "#DE8AA8", deep: "#BC6084", cap: CREAM, garnish: "#F2E4EA" }],
  ["mango", { liquid: "#EDB25A", deep: "#D08F33", cap: CREAM, garnish: "#B87526" }],
  ["passionfruit", { liquid: "#E8B94E", deep: "#C99629", cap: CREAM, garnish: "#6B4A1E" }],
  ["grapefruit", { liquid: "#E79A78", deep: "#C87553", cap: CREAM, garnish: "#B05F3F" }],
  ["peach", { liquid: "#EDAE8E", deep: "#CE8664", cap: CREAM, garnish: "#B76F4C" }],
  ["lychee", { liquid: "#EBD3DA", deep: "#CBAAB4", cap: CREAM, garnish: "#B5919C" }],
  ["guava", { liquid: "#E7A0AE", deep: "#C67888", cap: CREAM, garnish: "#AF6070" }],
  ["watermelon", { liquid: "#E08A86", deep: "#C05F5B", cap: CREAM, garnish: "#2F5A38" }],
  ["honeydew", { liquid: "#BBD08A", deep: "#95AC62", cap: CREAM, garnish: "#7A9049" }],
  ["kiwi", { liquid: "#AFC178", deep: "#899B52", cap: CREAM, garnish: "#3B4A22" }],
  ["grape", { liquid: "#A98BC0", deep: "#82659A", cap: CREAM, garnish: "#6B4E83" }],
  ["winter melon", { liquid: "#D8C9B4", deep: "#B7A48A", cap: CREAM, garnish: "#8E7C63" }],
  ["wintermelon", { liquid: "#D8C9B4", deep: "#B7A48A", cap: CREAM, garnish: "#8E7C63" }],
  ["chocolate", { liquid: "#9A6B4F", deep: "#6D4630", cap: CREAM, garnish: "#4A2C1B" }],
  ["milo", { liquid: "#9C7150", deep: "#6F4B31", cap: CREAM, garnish: "#4A2C1B" }],
  ["coconut", { liquid: "#F0E6D4", deep: "#D3C3AA", cap: CREAM, garnish: "#B9A88C" }],
  ["thai", { liquid: "#E29366", deep: "#C06E42", cap: CREAM, garnish: "#9E5730" }],
  ["jasmine green", { liquid: "#C3D49B", deep: "#9DB273", cap: CREAM, garnish: "#7E9455" }],
  ["green tea", { liquid: "#C3D49B", deep: "#9DB273", cap: null, garnish: "#7E9455" }],
  ["oolong", { liquid: "#C9A87F", deep: "#A5825A", cap: null, garnish: "#7E6244" }],
  ["olong", { liquid: "#C9A87F", deep: "#A5825A", cap: CREAM, garnish: "#7E6244" }],
  ["assam", { liquid: "#A9764F", deep: "#835530", cap: null, garnish: "#5E3A1F" }],
  ["black tea", { liquid: "#A9764F", deep: "#835530", cap: null, garnish: "#5E3A1F" }],
  ["classic", { liquid: "#C09267", deep: "#98693F", cap: CREAM, garnish: PEARL }],
];

/** Warm mid-brown default for anything the lookup misses. */
const DEFAULT_PALETTE: Palette = {
  liquid: "#C09267",
  deep: "#98693F",
  cap: CREAM,
  garnish: PEARL,
};

export function paletteFor(name: string): Palette {
  const n = name.toLowerCase();
  for (const [key, palette] of FLAVOURS) {
    if (n.includes(key)) return palette;
  }
  return DEFAULT_PALETTE;
}

/** Vessel per menu category id. */
export function vesselFor(categoryId: string): Vessel {
  switch (categoryId) {
    case "brewed-tea":
      return "tea";
    case "popping-soda":
      return "soda";
    case "smoothie":
    case "slushie":
      return "slush";
    default:
      return "milk";
  }
}

/* ── Frame ─────────────────────────────────────────────────────────────── */

function Frame({
  children,
  className,
  viewBox = "0 0 100 100",
  tone = "warm",
}: {
  children: ReactNode;
  className?: string;
  viewBox?: string;
  tone?: "warm" | "cool";
}) {
  return (
    <div
      className={[
        "relative overflow-hidden",
        tone === "warm"
          ? "bg-[linear-gradient(145deg,#F7E4C9_0%,#F3E1D6_55%,#EFD9C6_100%)]"
          : "bg-[linear-gradient(145deg,#EFE3D2_0%,#E7DCCB_100%)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
        className="h-full w-full"
      >
        {children}
      </svg>
    </div>
  );
}

/* ── Drink ─────────────────────────────────────────────────────────────── */

/** Cup silhouette shared by every vessel, so the grid reads as one system. */
const CUP_BODY = "M31 33 H69 L62.5 88 Q62 91.5 58.5 91.5 H41.5 Q38 91.5 37.5 88 Z";
const GLASS_BODY = "M34 30 H66 L61.5 89 Q61.2 91.5 58.5 91.5 H41.5 Q38.8 91.5 38.5 89 Z";

function Shadow() {
  return <ellipse cx="50" cy="93" rx="20" ry="3" fill="#8A6A4E" opacity="0.16" />;
}

function DrinkSvg({ palette, vessel }: { palette: Palette; vessel: Vessel }) {
  const glass = vessel === "tea" || vessel === "soda";
  const body = glass ? GLASS_BODY : CUP_BODY;
  const clipId = `cup-${vessel}`;
  const hasCap = Boolean(palette.cap) && (vessel === "milk" || vessel === "slush");
  const hasPearls = vessel === "milk";
  const hasBubbles = vessel === "soda";
  const hasIce = vessel === "slush";

  return (
    <>
      <Shadow />

      <defs>
        <clipPath id={clipId}>
          <path d={body} />
        </clipPath>
      </defs>

      {/* straw — sits behind the lid so it reads as inserted */}
      <g transform="rotate(-9 55 40)">
        <rect x="52" y="9" width="6" height="34" rx="3" fill={palette.deep} opacity="0.85" />
      </g>

      {/* liquid */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="20" y="20" width="60" height="80" fill={palette.liquid} />
        <rect x="20" y="64" width="60" height="36" fill={palette.deep} opacity="0.55" />
        {hasCap ? (
          <rect x="20" y="20" width="60" height="22" fill={palette.cap ?? CREAM} />
        ) : null}

        {hasPearls ? (
          <g fill={palette.garnish}>
            <circle cx="44" cy="83" r="3.1" />
            <circle cx="52" cy="86" r="3.1" />
            <circle cx="58" cy="81" r="3.1" />
            <circle cx="46" cy="76" r="3.1" />
            <circle cx="55" cy="74" r="3.1" />
          </g>
        ) : null}

        {hasIce ? (
          <g fill="#FFFFFF" opacity="0.42">
            <rect x="40" y="48" width="9" height="9" rx="2" transform="rotate(18 44 52)" />
            <rect x="52" y="58" width="8" height="8" rx="2" transform="rotate(-14 56 62)" />
            <rect x="43" y="68" width="8" height="8" rx="2" transform="rotate(26 47 72)" />
          </g>
        ) : null}

        {hasBubbles ? (
          <g fill="#FFFFFF" opacity="0.5">
            <circle cx="45" cy="52" r="2.4" />
            <circle cx="56" cy="60" r="1.9" />
            <circle cx="48" cy="68" r="2.1" />
            <circle cx="58" cy="46" r="1.6" />
            <circle cx="42" cy="78" r="1.7" />
          </g>
        ) : null}

        {/* highlight down the left wall */}
        <rect x="34" y="24" width="5" height="70" fill="#FFFFFF" opacity="0.22" />
      </g>

      {/* vessel outline */}
      <path d={body} fill="none" stroke="#6B4F3A" strokeWidth="1.6" opacity="0.5" />

      {/* lid / dome */}
      {vessel === "slush" ? (
        <path
          d="M32 31 Q50 12 68 31 Z"
          fill={palette.cap ?? CREAM}
          stroke="#6B4F3A"
          strokeWidth="1.4"
          opacity="0.92"
        />
      ) : null}
      {vessel === "milk" ? (
        <rect
          x="27"
          y="25"
          width="46"
          height="8"
          rx="3"
          fill="#F3EAE0"
          stroke="#6B4F3A"
          strokeWidth="1.4"
          opacity="0.92"
        />
      ) : null}
    </>
  );
}

export function DrinkArt({
  name,
  vessel = "milk",
  className,
  /** Crop in on the vessel — for small thumbnails where a full 100×100 frame
      leaves the drink swimming in empty background. */
  tight,
}: {
  name: string;
  vessel?: Vessel;
  className?: string;
  tight?: boolean;
}) {
  return (
    <Frame className={className} viewBox={tight ? "21 2 58 94" : "0 0 100 100"}>
      <DrinkSvg palette={paletteFor(name)} vessel={vessel} />
    </Frame>
  );
}

/* ── Snacks ────────────────────────────────────────────────────────────── */

export type SnackVariant = "bites" | "cutlet" | "nuggets" | "calamari" | "fish";

function snackVariantFor(name: string): SnackVariant {
  const n = name.toLowerCase();
  if (n.includes("calamari") || n.includes("squid")) return "calamari";
  if (n.includes("flathead")) return "fish";
  if (n.includes("nugget")) return "nuggets";
  if (n.includes("large fried")) return "cutlet";
  return "bites";
}

function SnackSvg({ variant }: { variant: SnackVariant }) {
  const golden = "#D8A05A";
  const goldenDeep = "#B77C35";
  const crust = "#8E5A22";

  return (
    <>
      <Shadow />

      {/* bowl */}
      <path
        d="M24 58 H76 L69 86 Q68.4 90 64 90 H36 Q31.6 90 31 86 Z"
        fill="#C89A6B"
      />
      <path d="M24 58 H76 L74.5 65 H25.5 Z" fill="#B2855A" />

      {/* paper liner */}
      <path d="M30 58 L36 46 L44 58 Z" fill="#F6EEE2" />
      <path d="M56 58 L64 46 L70 58 Z" fill="#F6EEE2" />

      {variant === "cutlet" ? (
        <g>
          <path
            d="M34 56 Q38 32 50 30 Q62 32 66 56 Q50 62 34 56 Z"
            fill={golden}
            stroke={crust}
            strokeWidth="1.4"
          />
          <g fill={goldenDeep} opacity="0.6">
            <circle cx="44" cy="42" r="2.1" />
            <circle cx="54" cy="38" r="1.8" />
            <circle cx="50" cy="49" r="2.2" />
            <circle cx="59" cy="48" r="1.7" />
            <circle cx="40" cy="50" r="1.6" />
          </g>
        </g>
      ) : variant === "calamari" ? (
        <g fill="none" stroke={golden} strokeWidth="5">
          <circle cx="42" cy="48" r="7" />
          <circle cx="57" cy="44" r="6" />
          <circle cx="51" cy="55" r="6.5" />
        </g>
      ) : variant === "fish" ? (
        <g>
          <path
            d="M30 50 Q50 34 70 50 Q50 60 30 50 Z"
            fill={golden}
            stroke={crust}
            strokeWidth="1.4"
          />
          <rect x="36" y="56" width="26" height="5" rx="2.5" fill="#E3B96F" />
          <rect x="40" y="62" width="22" height="5" rx="2.5" fill="#E3B96F" />
        </g>
      ) : (
        <g fill={golden} stroke={crust} strokeWidth="1.2">
          <rect x="36" y="42" width="13" height="11" rx="4.5" transform="rotate(-12 42 47)" />
          <rect x="51" y="38" width="13" height="11" rx="4.5" transform="rotate(9 57 43)" />
          <rect x="43" y="50" width="14" height="11" rx="4.5" transform="rotate(-4 50 55)" />
          <rect x="57" y="50" width="11" height="10" rx="4" transform="rotate(16 62 55)" />
        </g>
      )}

      {/* chips for the plated variants */}
      {variant === "nuggets" || variant === "fish" || variant === "calamari" ? (
        <g fill="#E8C07A" stroke={goldenDeep} strokeWidth="0.9">
          <rect x="30" y="66" width="17" height="4.5" rx="2" transform="rotate(-8 38 68)" />
          <rect x="52" y="68" width="18" height="4.5" rx="2" transform="rotate(7 61 70)" />
          <rect x="38" y="74" width="20" height="4.5" rx="2" transform="rotate(-3 48 76)" />
        </g>
      ) : null}

      {/* scattered spice */}
      <g fill="#4E7A3A" opacity="0.75">
        <circle cx="38" cy="63" r="1" />
        <circle cx="60" cy="62" r="0.9" />
        <circle cx="49" cy="66" r="0.8" />
      </g>
    </>
  );
}

export function SnackArt({
  name,
  className,
  tight,
}: {
  name: string;
  className?: string;
  tight?: boolean;
}) {
  return (
    <Frame className={className} viewBox={tight ? "19 24 62 72" : "0 0 100 100"}>
      <SnackSvg variant={snackVariantFor(name)} />
    </Frame>
  );
}

/* ── One entry point for menu items ────────────────────────────────────── */

export function ItemArt({
  name,
  categoryId,
  className,
  tight,
}: {
  name: string;
  categoryId: string;
  className?: string;
  tight?: boolean;
}) {
  if (categoryId === "snack-and-desserts") {
    return <SnackArt name={name} className={className} tight={tight} />;
  }
  return (
    <DrinkArt
      name={name}
      vessel={vesselFor(categoryId)}
      className={className}
      tight={tight}
    />
  );
}

/* ── Scenes ────────────────────────────────────────────────────────────── */

/**
 * Drawn well past the viewBox on every side. Scenes are letterboxed by
 * `meet` into containers of varying aspect, and the overspill keeps the
 * counter edge-to-edge instead of stopping short of the frame.
 */
function CounterLine() {
  return (
    <>
      <rect x="-120" y="78" width="400" height="4" rx="2" fill="#B98A5E" opacity="0.55" />
      <rect x="-120" y="82" width="400" height="240" fill="#C99C70" opacity="0.35" />
    </>
  );
}

/**
 * Position a piece of art by where it should *look* like it sits, rather than
 * by its 100×100 group origin: `centerX` is the visible centre of the vessel,
 * `baseY` the surface it stands on. Without this the groups' bounding boxes
 * run past the viewBox and the outer cups get clipped.
 */
function place(centerX: number, baseY: number, scale: number, artBaseY = 91.5) {
  return `translate(${centerX - 50 * scale} ${baseY - artBaseY * scale}) scale(${scale})`;
}

/** The surface every scene stands its subjects on. */
const BASE_Y = 79;

/** A row of cups on a counter — hero and the gallery's feature panel. */
export function CupRowScene({ className }: { className?: string }) {
  const lineup: Array<{ name: string; vessel: Vessel }> = [
    { name: "strawberry matcha", vessel: "milk" },
    { name: "brown sugar", vessel: "milk" },
    { name: "mango", vessel: "slush" },
    { name: "taro", vessel: "milk" },
    { name: "thai", vessel: "milk" },
  ];

  /* Slight scale variation so the row reads as a real lineup, not a stencil. */
  const scales = [0.78, 0.88, 0.82, 0.9, 0.76];

  return (
    <Frame className={className} viewBox="0 0 160 100">
      <circle cx="130" cy="26" r="18" fill="#FFFFFF" opacity="0.28" />
      <CounterLine />
      {lineup.map((cup, i) => (
        <g key={cup.name} transform={place(22 + i * 29, BASE_Y, scales[i])}>
          <DrinkSvg palette={paletteFor(cup.name)} vessel={cup.vessel} />
        </g>
      ))}
    </Frame>
  );
}

/** Tea leaves and a milk jug — the "Premium Ingredients" panel. */
export function IngredientsScene({ className }: { className?: string }) {
  return (
    <Frame className={className} viewBox="0 0 160 100">
      <CounterLine />
      {/* milk jug */}
      <path d="M42 40 H74 L70 78 Q69.5 81 66 81 H50 Q46.5 81 46 78 Z" fill="#F7F1E6" stroke="#6B4F3A" strokeWidth="1.5" opacity="0.95" />
      <path d="M74 46 Q84 50 74 58" fill="none" stroke="#6B4F3A" strokeWidth="1.5" opacity="0.8" />
      <rect x="46" y="52" width="24" height="26" fill="#FFFFFF" opacity="0.7" />
      {/* loose leaves */}
      <g fill="#7E9455">
        <path d="M96 66 Q106 56 116 66 Q106 74 96 66 Z" />
        <path d="M112 76 Q120 68 128 76 Q120 82 112 76 Z" opacity="0.85" />
        <path d="M92 78 Q99 71 106 78 Q99 83 92 78 Z" opacity="0.7" />
      </g>
      <g stroke="#5F7F3C" strokeWidth="0.9" fill="none" opacity="0.8">
        <path d="M96 66 H116" />
        <path d="M112 76 H128" />
      </g>
      {/* steam */}
      <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M54 34 Q50 28 54 22" />
        <path d="M62 34 Q58 27 62 20" />
      </g>
    </Frame>
  );
}

/** A shared snack basket beside a cup — "Authentic Snacks" and the gallery. */
export function SnackScene({ className }: { className?: string }) {
  return (
    <Frame className={className} viewBox="0 0 160 100">
      <CounterLine />
      <g transform={place(50, BASE_Y, 0.95, 90)}>
        <SnackSvg variant="bites" />
      </g>
      <g transform={place(104, BASE_Y, 0.8)}>
        <DrinkSvg palette={paletteFor("classic")} vessel="milk" />
      </g>
      <g transform={place(136, BASE_Y, 0.66)}>
        <DrinkSvg palette={paletteFor("peach")} vessel="soda" />
      </g>
    </Frame>
  );
}

/** Shopfront with pendant lights — "Community Space" and the interior panel. */
export function InteriorScene({ className }: { className?: string }) {
  return (
    <Frame className={className} viewBox="0 0 160 100" tone="cool">
      {/* back wall panelling */}
      <g stroke="#C09B74" strokeWidth="1.2" opacity="0.5">
        {[20, 36, 52, 68, 84, 100, 116, 132].map((x) => (
          <path key={x} d={`M${x} 8 V64`} />
        ))}
      </g>
      {/* pendant lights */}
      {[44, 80, 116].map((x) => (
        <g key={x}>
          <path d={`M${x} 4 V16`} stroke="#8A6A4E" strokeWidth="1.2" />
          <path d={`M${x - 8} 26 Q${x} 14 ${x + 8} 26 Z`} fill="#E8C07A" />
          <circle cx={x} cy="30" r="3" fill="#F6E3B8" opacity="0.9" />
        </g>
      ))}
      {/* counter */}
      <rect x="0" y="64" width="160" height="8" rx="3" fill="#B98A5E" opacity="0.7" />
      <rect x="0" y="72" width="160" height="28" fill="#C99C70" opacity="0.4" />
      {/* two people at the bench */}
      <g fill="#8A6A4E" opacity="0.55">
        <circle cx="52" cy="52" r="7" />
        <path d="M40 64 Q52 52 64 64 Z" />
        <circle cx="106" cy="54" r="6.5" />
        <path d="M95 64 Q106 54 117 64 Z" />
      </g>
      {/* standing on the bench, not the floor */}
      <g transform={place(80, 65, 0.44)}>
        <DrinkSvg palette={paletteFor("matcha")} vessel="milk" />
      </g>
    </Frame>
  );
}

/** Behind-the-counter shot for the Orders hero. */
export function CounterScene({ className }: { className?: string }) {
  return (
    <Frame className={className} viewBox="0 0 160 100">
      <CounterLine />
      <g transform={place(28, BASE_Y, 0.86)}>
        <DrinkSvg palette={paletteFor("brown sugar")} vessel="milk" />
      </g>
      <g transform={place(64, BASE_Y, 0.74)}>
        <DrinkSvg palette={paletteFor("matcha")} vessel="slush" />
      </g>
      <g transform={place(118, BASE_Y, 0.9, 90)}>
        <SnackSvg variant="cutlet" />
      </g>
    </Frame>
  );
}

/**
 * Abstract Launceston street grid with the shop pinned on Charles Street.
 *
 * The panel this sits in varies a lot in aspect, so the art uses `slice` to
 * fill and everything that matters — the pin and its street label — is kept in
 * the middle band, where no crop can reach it. The grid is drawn well past the
 * viewBox so a crop never exposes a bare edge.
 */
export function MapArt({ className }: { className?: string }) {
  return (
    <div
      className={["relative overflow-hidden bg-[#F1E9DC]", className]
        .filter(Boolean)
        .join(" ")}
    >
      <svg
        viewBox="0 0 160 110"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
        className="h-full w-full"
      >
        {/* blocks, oversized so any crop still lands on map */}
        <g fill="#E6DBC9">
          {[-60, 4, 62, 118, 176].map((x) =>
            [-60, 4, 68, 116, 170].map((y) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="46" height="36" rx="2" />
            )),
          )}
        </g>

        {/* park, off to one side of the pin */}
        <rect x="118" y="68" width="46" height="36" rx="2" fill="#CBD9B4" />
        <text x="122" y="89" fontSize="4.4" fill="#6E8452" fontFamily="monospace">
          CITY PARK
        </text>

        {/* street casings */}
        <g stroke="#FFFFFF" strokeWidth="7" strokeLinecap="square">
          <path d="M-80 55 H240" />
          <path d="M-80 -2 H240" />
          <path d="M-80 112 H240" />
          <path d="M56 -60 V200" />
          <path d="M112 -60 V200" />
          <path d="M0 -60 V200" />
        </g>

        <text x="86" y="53.4" fontSize="4.4" fill="#8A7259" fontFamily="monospace">
          CHARLES ST
        </text>
        <text x="86" y="110.4" fontSize="4.4" fill="#8A7259" fontFamily="monospace">
          BRISBANE ST
        </text>

        {/* the shop — dead centre, so it survives any crop */}
        <g transform="translate(80 55)">
          <ellipse cx="0" cy="3" rx="7" ry="2" fill="#8A6A4E" opacity="0.25" />
          <path
            d="M0 2 C-6 2 -10 -2.6 -10 -8 C-10 -13.5 -5.6 -18 0 -18 C5.6 -18 10 -13.5 10 -8 C10 -2.6 6 2 0 2 Z"
            fill="#C08B4E"
          />
          <circle cx="0" cy="-8.6" r="3.6" fill="#F1E9DC" />
        </g>
      </svg>
    </div>
  );
}
