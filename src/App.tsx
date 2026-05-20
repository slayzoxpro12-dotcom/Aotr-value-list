import { useState, useMemo } from "react";
 
interface Item {
  name: string;
  category: string;
  keys: number;
  demand: number;
  status: string;
  tier: string;
}
 
const ITEMS: Item[] = [
  { name: "Third Eye", category: "1st Generation", keys: 1300000, demand: 7, status: "Stable", tier: "S" },
  { name: "Vulcan's Grace", category: "2nd Generation", keys: 634000, demand: 4, status: "Stable", tier: "S" },
  { name: "Eclipse", category: "1st Generation", keys: 525000, demand: 9, status: "Overpriced", tier: "S" },
  { name: "Ad Astra", category: "2nd Generation", keys: 263000, demand: 6, status: "Stable", tier: "A" },
  { name: "Seraphic", category: "1st Generation", keys: 144000, demand: 5, status: "Stable", tier: "A" },
  { name: "Matrix", category: "2nd Generation", keys: 108000, demand: 8, status: "Stable", tier: "A" },
  { name: "Toji Attire", category: "JJK Crate", keys: 46800, demand: 7, status: "Stable", tier: "B" },
  { name: "Bambietta Wings", category: "Bleach Crate", keys: 38700, demand: 7, status: "Dropping", tier: "B" },
  { name: "Ulquiorra Wings", category: "Bleach Crate", keys: 37800, demand: 9, status: "Rising", tier: "B" },
  { name: "Black Flash Aura", category: "JJK Crate", keys: 27000, demand: 3, status: "Dropping", tier: "B" },
  { name: "Zangetsu", category: "Bleach Crate", keys: 22500, demand: 8, status: "Stable", tier: "B" },
  { name: "Primera Attire", category: "Bleach Crate", keys: 19800, demand: 6, status: "Stable", tier: "C" },
  { name: "Helos", category: "Family", keys: 11700, demand: 10, status: "Overpriced", tier: "C" },
  { name: "Cursed Markings", category: "JJK Crate", keys: 10800, demand: 2, status: "Stable", tier: "C" },
  { name: "Ackerman", category: "Family", keys: 9500, demand: 9, status: "Stable", tier: "C" },
  { name: "Fritz", category: "Family", keys: 8800, demand: 8, status: "Rising", tier: "C" },
  { name: "Female Titan Serum", category: "Serum", keys: 7200, demand: 7, status: "Stable", tier: "C" },
  { name: "Beast Titan Serum", category: "Serum", keys: 6500, demand: 6, status: "Stable", tier: "C" },
  { name: "Attack Titan Serum", category: "Serum", keys: 5800, demand: 5, status: "Dropping", tier: "C" },
  { name: "Colossal Titan Serum", category: "Serum", keys: 5200, demand: 7, status: "Stable", tier: "C" },
  { name: "Armored Titan Serum", category: "Serum", keys: 4800, demand: 6, status: "Stable", tier: "D" },
  { name: "Jaw Titan Serum", category: "Serum", keys: 4200, demand: 5, status: "Stable", tier: "D" },
  { name: "Survey Corps Cloak", category: "Cosmetic", keys: 3600, demand: 8, status: "Stable", tier: "D" },
  { name: "Thunder Spear", category: "Weapon", keys: 2800, demand: 7, status: "Rising", tier: "D" },
  { name: "Shifter Aura", category: "Aura", keys: 2400, demand: 6, status: "Stable", tier: "D" },
  { name: "ODM Gear (Golden)", category: "Cosmetic", keys: 2100, demand: 5, status: "Stable", tier: "D" },
  { name: "Wall Titan Aura", category: "Aura", keys: 1800, demand: 4, status: "Dropping", tier: "D" },
  { name: "Eren Scroll", category: "Scroll", keys: 1500, demand: 8, status: "Stable", tier: "E" },
  { name: "Mikasa Scroll", category: "Scroll", keys: 1200, demand: 7, status: "Stable", tier: "E" },
  { name: "Levi Scroll", category: "Scroll", keys: 1100, demand: 9, status: "Rising", tier: "E" },
  { name: "Ymir Scroll", category: "Scroll", keys: 900, demand: 5, status: "Stable", tier: "E" },
  { name: "Historia Scroll", category: "Scroll", keys: 750, demand: 4, status: "Dropping", tier: "E" },
  { name: "Scout Aura", category: "Aura", keys: 600, demand: 3, status: "Stable", tier: "E" },
  { name: "Military Police Attire", category: "Cosmetic", keys: 500, demand: 4, status: "Stable", tier: "E" },
  { name: "Garrison Attire", category: "Cosmetic", keys: 400, demand: 3, status: "Stable", tier: "E" },
];
 
const CATEGORIES = ["All", ...Array.from(new Set(ITEMS.map((i) => i.category)))];
 
const TIER_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  S: { bg: "#7c1a1a", text: "#ffd700", border: "#ff6b6b" },
  A: { bg: "#1a3a7c", text: "#60b3ff", border: "#3b82f6" },
  B: { bg: "#1a5c2e", text: "#6ee7a0", border: "#22c55e" },
  C: { bg: "#4a3800", text: "#fbbf24", border: "#f59e0b" },
  D: { bg: "#2a1a4a", text: "#c084fc", border: "#a855f7" },
  E: { bg: "#1e2a1e", text: "#9ca3af", border: "#6b7280" },
};
 
const STATUS_COLORS: Record<string, { color: string; icon: string }> = {
  Stable: { color: "#22c55e", icon: "▬" },
  Rising: { color: "#f59e0b", icon: "▲" },
  Dropping: { color: "#ef4444", icon: "▼" },
  Overpriced: { color: "#a855f7", icon: "◆" },
};
 
function formatKeys(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(n >= 100000 ? 0 : 1) + "K";
  return n.toLocaleString();
}
 
function DemandBar({ value }: { value: number }) {
  return (
    <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 5,
            height: 10,
            borderRadius: 2,
            background: i < value ? `hsl(${40 + value * 12}, 80%, 55%)` : "rgba(255,255,255,0.1)",
          }}
        />
      ))}
    </div>
  );
}
 
export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("value-desc");
 
  const filtered = useMemo(() => {
    let list = ITEMS.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "All" || item.category === category;
      return matchSearch && matchCat;
    });
    if (sort === "value-desc") list = [...list].sort((a, b) => b.keys - a.keys);
    if (sort === "value-asc") list = [...list].sort((a, b) => a.keys - b.keys);
    if (sort === "demand-desc") list = [...list].sort((a, b) => b.demand - a.demand);
    if (sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [search, category, sort]);
 
  return (
    <div style={{ background: "#0a0c0f", minHeight: "100vh", fontFamily: "'Courier New', monospace", color: "#e8e0d0", padding: "0 0 3rem" }}>
      <div style={{ background: "linear-gradient(180deg, #1a0000 0%, #0f0800 50%, #0a0c0f 100%)", borderBottom: "1px solid #3a2a1a", padding: "2rem 1.5rem 1.5rem", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 6, color: "#a05020", textTransform: "uppercase", marginBottom: 8 }}>— Roblox Trading Intelligence —</div>
        <h1 style={{ fontSize: 32, fontWeight: 900, margin: 0, letterSpacing: 2, color: "#e8e0d0", textTransform: "uppercase" }}>AOT:R Value List</h1>
        <p style={{ color: "#6b5a40", fontSize: 12, marginTop: 6, letterSpacing: 1 }}>Attack on Titan Revolution · {ITEMS.length} items · Sources: VaultedValuesX</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 16 }}>
          {Object.entries(TIER_COLORS).map(([tier, col]) => (
            <div key={tier} style={{ width: 22, height: 22, borderRadius: 4, background: col.bg, border: `1px solid ${col.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: col.text }}>{tier}</div>
          ))}
        </div>
      </div>
 
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "1.5rem 1rem 0" }}>
        <div style={{ background: "#0f1114", border: "1px solid #2a2010", borderRadius: 8, padding: "1rem 1.25rem", marginBottom: 16, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <input type="text" placeholder="Rechercher un item..." value={search} onChange={(e) => setSearch(e.target.value)}
            style={{ flex: "1 1 180px", background: "#1a1c20", border: "1px solid #3a3020", borderRadius: 6, padding: "8px 12px", color: "#e8e0d0", fontSize: 13, fontFamily: "inherit", outline: "none" }} />
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            style={{ background: "#1a1c20", border: "1px solid #3a3020", borderRadius: 6, padding: "8px 12px", color: "#e8e0d0", fontSize: 13, fontFamily: "inherit", cursor: "pointer" }}>
            <option value="value-desc">Valeur ↓</option>
            <option value="value-asc">Valeur ↑</option>
            <option value="demand-desc">Demande ↓</option>
            <option value="name-asc">Nom A→Z</option>
          </select>
          <div style={{ fontSize: 12, color: "#6b5a40" }}>{filtered.length} résultats</div>
        </div>
 
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)}
              style={{ background: category === cat ? "#3a2010" : "#0f1114", border: `1px solid ${category === cat ? "#a05020" : "#2a2010"}`, borderRadius: 20, padding: "4px 14px", color: category === cat ? "#e8b060" : "#6b5a40", fontSize: 11, fontFamily: "inherit", cursor: "pointer", letterSpacing: 0.5, textTransform: "uppercase" }}>
              {cat}
            </button>
          ))}
        </div>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
          {filtered.map((item) => {
            const tc = TIER_COLORS[item.tier];
            const sc = STATUS_COLORS[item.status];
            return (
              <div key={item.name} style={{ background: "#0f1114", border: "1px solid #2a2010", borderLeft: `3px solid ${tc.border}`, borderRadius: 8, padding: "12px 14px", position: "relative" }}>
                <div style={{ position: "absolute", top: 10, right: 12, width: 24, height: 24, borderRadius: 4, background: tc.bg, border: `1px solid ${tc.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: tc.text }}>{item.tier}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#e8e0d0", marginBottom: 2, paddingRight: 30 }}>{item.name}</div>
                <div style={{ fontSize: 10, color: "#6b5a40", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>{item.category}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 8 }}>
                  <span style={{ fontSize: 22, fontWeight: 900, color: tc.text, letterSpacing: 1 }}>{formatKeys(item.keys)}</span>
                  <span style={{ fontSize: 10, color: "#6b5a40", textTransform: "uppercase" }}>keys</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 10, color: "#6b5a40", width: 55 }}>DEMANDE</span>
                  <DemandBar value={item.demand} />
                  <span style={{ fontSize: 10, color: "#9a8060" }}>{item.demand}/10</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ fontSize: 11, color: sc.color }}>{sc.icon}</span>
                  <span style={{ fontSize: 10, color: sc.color, letterSpacing: 1, textTransform: "uppercase" }}>{item.status}</span>
                </div>
              </div>
            );
          })}
        </div>
 
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "3rem", color: "#6b5a40" }}>Aucun item trouvé pour « {search} »</div>
        )}
 
        <div style={{ marginTop: 24, background: "#0f1114", border: "1px solid #2a2010", borderRadius: 8, padding: "1rem 1.25rem" }}>
          <div style={{ fontSize: 11, color: "#6b5a40", letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Sources de valeurs en temps réel</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              { name: "VaultedValues X", url: "https://aotr.vaultedvaluesx.com/value-list" },
              { name: "ValuesRBX", url: "https://valuesrbx.com/attack-on-titan-revolution-value/" },
              { name: "AOTRValue.com", url: "https://www.aotrvalue.com/" },
            ].map((link) => (
              <a key={link.name} href={link.url} style={{ background: "#1a1c20", border: "1px solid #3a3020", borderRadius: 20, padding: "6px 16px", color: "#c08040", fontSize: 12, fontFamily: "inherit", textDecoration: "none" }}>↗ {link.name}</a>
            ))}
          </div>
          <p style={{ fontSize: 11, color: "#4a3a20", marginTop: 10, marginBottom: 0 }}>Les valeurs sont communautaires et peuvent changer rapidement.</p>
        </div>
      </div>
    </div>
  );
}
 