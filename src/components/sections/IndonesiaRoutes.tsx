import Image from "next/image";
import { format } from "@/i18n/getDictionary";

/*
 * Map and animated routes from the "Jakarta Connections" artifact.
 * The overlay uses the map image's own pixel space (5020 x 1857),
 * with a linear lon/lat projection fitted to it.
 */
const W = 5020;
const H = 1857;
const LON0 = 95.3;
const LAT0 = 5.9;
const SX = W / 45.7;
const SY = H / 16.9;

const JAKARTA = { lat: -6.2088, lon: 106.8456 };

const GROUP_COLORS = {
  Sumatra: "#2b8cf5",
  "Jawa Timur": "#1fb6d8",
  "Jawa Tengah": "#13c9a6",
  Bali: "#8b5cf6",
  Kalimantan: "#0ea5e9",
} as const;

const cities: { name: string; lat: number; lon: number; group: keyof typeof GROUP_COLORS }[] = [
  { name: "Medan", lat: 3.5952, lon: 98.6722, group: "Sumatra" },
  { name: "Padang", lat: -0.9471, lon: 100.4172, group: "Sumatra" },
  { name: "Batam", lat: 1.0456, lon: 104.0305, group: "Sumatra" },
  { name: "Lampung", lat: -5.45, lon: 105.26, group: "Sumatra" },
  { name: "Palembang", lat: -2.9761, lon: 104.7754, group: "Sumatra" },
  { name: "Bali", lat: -8.6705, lon: 115.2126, group: "Bali" },
  { name: "Surabaya", lat: -7.2575, lon: 112.7521, group: "Jawa Timur" },
  { name: "Gresik", lat: -7.1639, lon: 112.6544, group: "Jawa Timur" },
  { name: "Lamongan", lat: -7.1167, lon: 112.4167, group: "Jawa Timur" },
  { name: "Semarang", lat: -6.9667, lon: 110.4167, group: "Jawa Tengah" },
  { name: "Kudus", lat: -6.8048, lon: 110.8405, group: "Jawa Tengah" },
  { name: "Salatiga", lat: -7.3305, lon: 110.5084, group: "Jawa Tengah" },
  { name: "Tegal", lat: -6.8694, lon: 109.1402, group: "Jawa Tengah" },
  { name: "Banjarmasin", lat: -3.3194, lon: 114.5908, group: "Kalimantan" },
];

const px = (lon: number) => (lon - LON0) * SX;
const py = (lat: number) => (LAT0 - lat) * SY;

const routes = cities.map((city, i) => {
  const jx = px(JAKARTA.lon);
  const jy = py(JAKARTA.lat);
  const x2 = px(city.lon);
  const y2 = py(city.lat);
  const dist = Math.hypot(x2 - jx, y2 - jy);
  const cx = (jx + x2) / 2;
  const cy = (jy + y2) / 2 - dist * 0.12;
  return {
    name: city.name,
    color: GROUP_COLORS[city.group],
    d: `M${jx.toFixed(1)} ${jy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    delay: `${(i * 0.25).toFixed(2)}s`,
  };
});

/** altTemplate takes {count} and {cities}. */
export function IndonesiaRoutes({ altTemplate }: { altTemplate: string }) {
  return (
    <figure className="relative aspect-[5020/1857] w-full">
      <Image
        src="/images/indonesia-map.png"
        alt={format(altTemplate, { count: cities.length, cities: cities.map((c) => c.name).join(", ") })}
        fill
        sizes="(min-width: 1440px) 1320px, 100vw"
        className="object-contain"
      />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 size-full"
        aria-hidden
      >
        {routes.map((r) => (
          <path key={r.name} className="map-arc" pathLength={1} d={r.d} stroke={r.color} style={{ animationDelay: r.delay }} />
        ))}
      </svg>
    </figure>
  );
}
