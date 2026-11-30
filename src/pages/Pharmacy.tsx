import { useCallback, useEffect, useState } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ExternalLink, LocateFixed, MapPin, Search } from "lucide-react";
import { AdviseryLine, Button, Card, PageHead } from "../components/ui";
import { useI18n } from "../lib/i18n";

type Pharmacy = { id: number; lat: number; lon: number; name: string; address?: string };
type Cache = { at: number; center: [number, number]; items: Pharmacy[] };

const CACHE_KEY = "medigyo.pharmacy.v1";
const RADIUS = 3000;

function Recenter({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

async function overpass(lat: number, lon: number): Promise<Pharmacy[]> {
  const query = `[out:json][timeout:25];node["amenity"="pharmacy"](around:${RADIUS},${lat},${lon});out center 40;`;
  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `data=${encodeURIComponent(query)}`,
  });
  if (!res.ok) throw new Error("overpass");
  const json = (await res.json()) as {
    elements: { id: number; lat: number; lon: number; tags?: Record<string, string> }[];
  };
  return json.elements.map((el) => ({
    id: el.id,
    lat: el.lat,
    lon: el.lon,
    name: el.tags?.name ?? el.tags?.["name:en"] ?? "Pharmacy",
    address: [el.tags?.["addr:street"], el.tags?.["addr:city"]].filter(Boolean).join(", ") || undefined,
  }));
}

async function geocode(q: string): Promise<[number, number] | null> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) return null;
  const json = (await res.json()) as { lat: string; lon: string }[];
  if (!json.length) return null;
  return [Number(json[0].lat), Number(json[0].lon)];
}

export default function Pharmacy() {
  const { t, tx } = useI18n();
  const [center, setCenter] = useState<[number, number]>([24.8607, 67.0011]);
  const [items, setItems] = useState<Pharmacy[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [city, setCity] = useState("");
  const [cached, setCached] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return;
      const cache = JSON.parse(raw) as Cache;
      if (Date.now() - cache.at < 24 * 60 * 60 * 1000) {
        setCenter(cache.center);
        setItems(cache.items);
        setCached(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const load = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    setCached(false);
    try {
      const found = await overpass(lat, lon);
      setItems(found);
      setCenter([lat, lon]);
      const cache: Cache = { at: Date.now(), center: [lat, lon], items: found };
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      setError(t("no_pharmacies"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      setError(t("location_denied"));
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => load(pos.coords.latitude, pos.coords.longitude),
      () => {
        setLoading(false);
        setError(t("location_denied"));
      },
      { timeout: 10000 },
    );
  }

  async function searchCity() {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    const point = await geocode(city.trim());
    if (!point) {
      setLoading(false);
      setError(t("no_pharmacies"));
      return;
    }
    await load(point[0], point[1]);
  }

  return (
    <div>
      <PageHead icon={<MapPin size={19} />} title={t("ph_title")} sub={t("ph_sub")} />

      <div className="mb-3 flex flex-wrap gap-2">
        <Button onClick={useMyLocation} disabled={loading}>
          <LocateFixed size={15} /> {loading ? t("searching") : t("find_nearby")}
        </Button>
        <div className="flex flex-1 gap-2">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchCity()}
            placeholder={t("city_placeholder")}
            className="min-w-0 flex-1 rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm outline-none transition placeholder:text-ink/70 focus:border-brand/50"
          />
          <Button variant="outline" onClick={searchCity} disabled={loading}>
            <Search size={15} />
          </Button>
        </div>
      </div>

      {error && <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 ring-1 ring-amber-200">{error}</p>}

      <Card className="overflow-hidden">
        <div className="h-[340px] w-full" dir="ltr">
          <MapContainer center={center} zoom={14} scrollWheelZoom style={{ height: "100%", width: "100%" }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Recenter center={center} />
            <CircleMarker center={center} radius={7} pathOptions={{ color: "#0e8f78", fillColor: "#14b8a6", fillOpacity: 1 }}>
              <Popup>{tx({ en: "You / search area", ur: "آپ / تلاش کا علاقہ", roman: "Aap / talash ka ilaqa" })}</Popup>
            </CircleMarker>
            {items.map((p) => (
              <CircleMarker key={p.id} center={[p.lat, p.lon]} radius={6} pathOptions={{ color: "#b45309", fillColor: "#f59e0b", fillOpacity: 0.9 }}>
                <Popup>
                  <strong>{p.name}</strong>
                  {p.address && <div style={{ fontSize: 11 }}>{p.address}</div>}
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lon}#map=18/${p.lat}/${p.lon}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: 11, color: "#0e8f78" }}
                  >
                    {t("open_map")}
                  </a>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </Card>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-ink/70">
          {items.length} {t("results_near")}
        </p>
        {cached && <p className="text-[11px] text-ink/70">{t("cached_note")}</p>}
      </div>

      {items.length > 0 && (
        <Card className="mt-2 divide-y divide-ink/8">
          {items.slice(0, 8).map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-2 px-4 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink/80">{p.name}</p>
                {p.address && <p className="truncate text-[11px] text-ink/70">{p.address}</p>}
              </div>
              <a
                href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lon}#map=18/${p.lat}/${p.lon}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-brand"
              >
                {t("open_map")} <ExternalLink size={11} />
              </a>
            </div>
          ))}
        </Card>
      )}

      <AdviseryLine />
    </div>
  );
}
