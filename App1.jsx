import React, { useMemo, useState, useEffect } from "react";
import Itinerary from "./src/Itinerary"; // I maiúsculo, sem extensão

/* ============ TOKENS / MEDIDAS ============ */
const COLORS = {
  barDark: "#1B2733",
  orange: "#FF9900",
  chipBlue: "#7CC5E6",
  textMuted: "#7A7D81",
  grayBg: "#ffffff",
  drawerBg: "#111922",
  divider: "rgba(255,255,255,.20)",
};

const safeTop = "env(safe-area-inset-top)";
const safeBottom = "env(safe-area-inset-bottom)";
const NAV_H = 58;
const REFRESH_H = 54;
const GAP = 12;

/* ====== ÍCONES (mantidos) ====== */
const ICONS = {
  updates_active: "https://i.imgur.com/q4HJG7Q.jpeg",
  updates_inactive: "https://i.imgur.com/A7peqI2.jpeg",
  schedule_active: "https://i.imgur.com/CJj1WeK.jpeg",
  schedule_inactive: "https://i.imgur.com/quZklUi.jpeg",
  chat: "https://i.imgur.com/Zf0uD5y.jpeg",
  emergency_shield: "https://i.imgur.com/UExRwaE.jpeg",
  amazon_flex_logo: "https://i.imgur.com/9Z07Lr7.jpeg",
  blue_cross_keep_boxes: "https://i.imgur.com/ZcmgB3P.jpeg",
  likes_routes: "https://i.imgur.com/jVIJ9OX.jpeg",
  likes_keepboxes: "https://i.imgur.com/9LBSsqg.jpeg",
};

const BINOCS_URL = "https://i.imgur.com/PErCRzh.jpeg";
const INSTANT_IMG_URL = "https://i.imgur.com/ItCIXtw.jpeg";

/* ============ STORAGE POR USUÁRIO ============ */
const STORAGE_KEY_CURRENT = "flex.currentUserId";
const keyFor = (uid) => `flex.user.${uid}`;

function defaultUserData() {
  return {
    profile: {
      name: "Driver",
      photo: "https://i.imgur.com/u1cRRWV.jpeg",
    },
    form: {
      warehouse: "ATL - VGA2 - Lithia Springs",
      stagingArea: "STG.212",
      route: "AS1",
      pickups: "1",
      deliveries: "20",
      packages: "20",
      packageId: "D.L01.OV",
      district: "QUEENS VILLAGE",
      cart: "",
    },
    packages: [],
  };
}

function loadUser(uid) {
  if (!uid) return null;
  const raw = localStorage.getItem(keyFor(uid));
  if (!raw) return defaultUserData();
  try {
    return JSON.parse(raw);
  } catch {
    return defaultUserData();
  }
}

function saveUser(uid, data) {
  if (!uid || !data) return;
  localStorage.setItem(keyFor(uid), JSON.stringify(data));
}

/* ============ APP BAR ============ */
function AppBar({ title, onMenu, onChat, variant = "default" }) {
  return (
    <div
      style={{
        background: variant === "itinerary" ? "#2F3437" : COLORS.barDark,
        color: "#fff",
        paddingTop: safeTop,
        paddingBottom: 12,
        paddingLeft: 16,
        paddingRight: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <button
        aria-label="menu"
        onClick={onMenu}
        style={{
          background: "transparent",
          border: 0,
          color: "#fff",
          fontSize: 22,
          cursor: "pointer",
        }}
      >
        ☰
      </button>

      <div style={{ fontWeight: 700 }}>{title}</div>

      <button
        aria-label="chat"
        onClick={onChat}
        style={{ background: "transparent", border: 0, cursor: "pointer" }}
      >
        <img
          src={ICONS.chat}
          alt="chat"
          style={{ width: 22, height: 22, display: "block" }}
        />
      </button>
    </div>
  );
}

/* ============ DRAWER ============ */
function SideDrawer({ open, onClose, onNavigate, displayName, photoUrl }) {
  const WIDTH = "92vw";
  const items = [
    ["Current", "pickup"],
    ["Itinerary", "itinerary"],
    ["Profile", "profile"],
    ["Updates", "updates"],
    ["Schedule", "schedule"],
    ["Offers", "offers"],
    ["Your Dashboard", "dashboard"],
    ["Learning Portal", "learning"],
    ["Calendar", "calendar"],
    ["Earnings", "earnings"],
    ["Healthcare Subsidy", "health"],
    ["Settings", "settings"],
    ["Help", "help"],
    ["Login / Switch ID", "login"],
  ];
  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: open ? "rgba(0,0,0,.45)" : "transparent",
          transition: "background .2s",
          pointerEvents: open ? "auto" : "none",
          zIndex: 70,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: 0,
          bottom: 0,
          left: 0,
          width: WIDTH,
          maxWidth: 520,
          background: COLORS.drawerBg,
          color: "#fff",
          transform: open ? "translateX(0)" : "translateX(-105%)",
          transition: "transform .22s ease-out",
          zIndex: 71,
          display: "flex",
          flexDirection: "column",
          boxShadow: "8px 0 24px rgba(0,0,0,.45)",
        }}
      >
        <div
          style={{
            paddingTop: `calc(${safeTop} + 14px)`,
            paddingBottom: 14,
            paddingLeft: 16,
            paddingRight: 16,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              background: "transparent",
              border: 0,
              color: "#fff",
              fontSize: 22,
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            paddingBottom: 10,
          }}
        >
          <img
            src={photoUrl || "https://i.imgur.com/u1cRRWV.jpeg"}
            alt="avatar"
            style={{
              width: 84,
              height: 84,
              borderRadius: 9999,
              objectFit: "cover",
              background: "#263241",
              display: "block",
            }}
            onError={(e) =>
              (e.currentTarget.src = "https://via.placeholder.com/84")
            }
          />
          <div style={{ fontWeight: 800, letterSpacing: 0.4, fontSize: 18 }}>
            {displayName || "Driver"}
          </div>
        </div>

        <div style={{ height: 1, background: COLORS.divider }} />

        <nav style={{ padding: 0, overflowY: "auto" }}>
          {items.map(([label, key], idx) => (
            <div key={key}>
              <button
                onClick={() => {
                  onNavigate(key);
                  onClose();
                }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: 0,
                  color: "#fff",
                  padding: "14px 16px",
                  cursor: "pointer",
                  fontSize: 16,
                  fontWeight: 600,
                  letterSpacing: 0.2,
                }}
              >
                {label}
              </button>
              {idx < items.length - 1 && (
                <div style={{ height: 1, background: COLORS.divider }} />
              )}
            </div>
          ))}
        </nav>

        <div style={{ marginTop: "auto" }}>
          <div
            style={{
              background: COLORS.barDark,
              padding: `12px 16px calc(${safeBottom} + 12px)`,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 16,
            }}
          >
            <img
              src={ICONS.emergency_shield}
              alt="Emergency"
              style={{ width: 22, height: 22, display: "block" }}
            />
            <span style={{ color: COLORS.orange, fontWeight: 700 }}>
              Emergency Help
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============ AUXILIARES / PÁGINAS ANTIGAS ============ */
function Pill({ label, onRemove }) {
  return (
    <span
      style={{
        background: COLORS.chipBlue,
        borderRadius: 999,
        padding: "6px 10px",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      <span style={{ color: "#000" }}>{label}</span>
      <button
        onClick={onRemove}
        aria-label="remove"
        style={{
          width: 18,
          height: 18,
          borderRadius: 9,
          background: "rgba(0,0,0,.1)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          border: 0,
          cursor: "pointer",
        }}
      >
        ×
      </button>
    </span>
  );
}

function OfferCard({ offer }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        border: "1px solid rgba(0,0,0,.12)",
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{ color: COLORS.textMuted, flex: 1 }}>Start</div>
        <div style={{ color: "#666" }}>Pay</div>
      </div>
      <div style={{ display: "flex", alignItems: "baseline" }}>
        <div style={{ fontWeight: 800, fontSize: 18, flex: 1 }}>
          {offer.start}
        </div>
        <div style={{ fontWeight: 800, fontSize: 18 }}>{offer.pay}</div>
      </div>
      <div style={{ color: "#666" }}>End by</div>
      <div style={{ fontWeight: 800, fontSize: 18 }}>{offer.endBy}</div>
      <div style={{ height: 8 }} />
      <div style={{ color: "#666" }}>Station location</div>
      <div style={{ fontWeight: 700 }}>{offer.station}</div>
      <div>{offer.address}</div>
    </div>
  );
}

function BottomNav({ page, onChange }) {
  const items = [
    {
      key: "updates",
      activeSrc: ICONS.updates_active,
      inactiveSrc: ICONS.updates_inactive,
    },
    {
      key: "schedule",
      activeSrc: ICONS.schedule_active,
      inactiveSrc: ICONS.schedule_inactive,
    },
  ];
  return (
    <div
      style={{
        position: "fixed",
        left: "50%",
        transform: "translateX(-50%)",
        bottom: 0,
        width: "100%",
        maxWidth: 480,
        background: "#fff",
        borderTop: "1px solid rgba(0,0,0,.1)",
        display: "flex",
        zIndex: 60,
        paddingBottom: `calc(${safeBottom})`,
        height: NAV_H,
      }}
    >
      {items.map((it) => {
        const active = page === it.key;
        const src = active ? it.activeSrc : it.inactiveSrc;
        return (
          <button
            key={it.key}
            onClick={() => onChange(it.key)}
            style={{
              flex: 1,
              background: "#fff",
              border: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <img
              src={src}
              alt={it.key}
              style={{ height: 32, objectFit: "contain" }}
            />
          </button>
        );
      })}
    </div>
  );
}

function UpdatesPage() {
  const posts = [
    {
      id: 1,
      icon: ICONS.amazon_flex_logo,
      title: "How we plan routes for delivery blocks",
      time: "Wednesday at 10:06 AM",
      body: "We consider multiple factors, including the number of packages, location of stops, and historical weather and traffic patterns, to make your route safe and manageable.",
      likesImg: ICONS.likes_routes,
    },
    {
      id: 2,
      icon: ICONS.blue_cross_keep_boxes,
      title: "Keep boxes out of sight",
      time: "Monday at 11:16 PM",
      body: "To help ensure safety and reduce the risk of theft or injury, avoid placing packages in visible areas of your vehicle.",
      likesImg: ICONS.likes_keepboxes,
    },
  ];

  return (
    <div
      style={{ padding: 16, paddingBottom: `calc(${safeBottom} + ${NAV_H}px)` }}
    >
      {posts.map((p, idx) => (
        <div
          key={p.id}
          style={{ marginBottom: idx < posts.length - 1 ? 12 : 0 }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              border: "1px solid rgba(0,0,0,.12)",
              padding: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img
                src={p.icon}
                alt=""
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div>
                <div style={{ fontWeight: 800, fontSize: 17 }}>{p.title}</div>
                <div style={{ color: COLORS.textMuted, fontSize: 13 }}>
                  {p.time}
                </div>
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  color: COLORS.orange,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                Read more
              </div>
            </div>

            <div
              style={{
                marginTop: 10,
                color: "#333",
                fontSize: 15,
                lineHeight: 1.45,
              }}
            >
              {p.body}
            </div>

            <div style={{ marginTop: 12 }}>
              <img
                src={p.likesImg}
                alt="feedback"
                style={{ height: 44, objectFit: "contain", display: "block" }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SchedulePage({ goOffers }) {
  return (
    <div
      style={{
        padding: 16,
        paddingBottom: `calc(${safeBottom} + ${NAV_H}px + ${REFRESH_H}px + ${GAP}px)`,
      }}
    >
      <div style={{ color: "#5a5a6a", marginTop: 8, lineHeight: 1.35 }}>
        You don't have upcoming work scheduled for today.
        <br />
        <span style={{ color: "#333" }}>
          Visit <b>Offers</b> page to view and accept offers.
        </span>
      </div>

      <div
        onClick={goOffers}
        role="button"
        style={{
          position: "fixed",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: `calc(${safeBottom} + ${NAV_H}px)`,
          width: "100%",
          maxWidth: 480,
          background: COLORS.orange,
          color: "#fff",
          padding: "14px 16px",
          textAlign: "center",
          fontWeight: 700,
          borderRadius: 10,
        }}
      >
        UPCOMING OFFERS
      </div>
    </div>
  );
}

function OffersPage() {
  const [pills, setPills] = useState(["Orders (Any)", "Stations (2)"]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);

  const removePill = (label) =>
    setPills((arr) => arr.filter((p) => p !== label));

  function refresh() {
    setLoading(true);
    setTimeout(() => {
      setOffers([
        {
          id: 1,
          start: "7:15 AM",
          endBy: "10:45 AM",
          pay: "$84",
          station: "Carson CA (VAX3) - Sub Same-Day",
          address: "333 W. Gardena Blvd",
        },
      ]);
      setLoading(false);
    }, 900);
  }

  return (
    <div
      style={{
        padding: 16,
        paddingBottom: `calc(${safeBottom} + ${NAV_H}px + ${REFRESH_H}px + ${
          GAP * 2
        }px)`,
      }}
    >
      <div
        style={{
          width: "100%",
          borderRadius: 10,
          overflow: "hidden",
          background: "#F2F3F5",
        }}
      >
        <img
          src={INSTANT_IMG_URL}
          alt="Instant offer map"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      <div style={{ marginTop: 16, color: COLORS.orange, fontWeight: 700 }}>
        Filter
      </div>
      <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {pills.map((p) => (
          <Pill key={p} label={p} onRemove={() => removePill(p)} />
        ))}
        {pills.length === 0 && (
          <span style={{ color: COLORS.textMuted }}>No filters</span>
        )}
      </div>

      <div style={{ marginTop: 24, display: "grid", gap: 16 }}>
        {offers.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              paddingTop: 24,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={BINOCS_URL}
              alt="No offers"
              style={{
                width: "80%",
                maxWidth: 380,
                height: "auto",
                display: "inline-block",
              }}
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        ) : (
          offers.map((o) => <OfferCard key={o.id} offer={o} />)
        )}
      </div>

      <div
        style={{
          position: "fixed",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: `calc(${safeBottom} + ${NAV_H}px + ${GAP}px)`,
          width: "100%",
          maxWidth: 480,
          padding: "0 16px",
          zIndex: 55,
        }}
      >
        <button
          onClick={refresh}
          disabled={loading}
          style={{
            width: "100%",
            background: COLORS.orange,
            color: "#fff",
            border: 0,
            padding: "14px 16px",
            borderRadius: 12,
            fontWeight: 700,
            fontSize: 16,
            cursor: "pointer",
            boxShadow: "0 6px 16px rgba(0,0,0,.12)",
            opacity: loading ? 0.8 : 1,
            height: REFRESH_H,
          }}
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>
    </div>
  );
}

/* ============ SHELL (container simples) ============ */
const Shell = ({ children /* title, onMenu */ }) => (
  <div style={{ minHeight: "100vh", background: COLORS.grayBg }}>
    <div style={{ padding: 16 }}>{children}</div>
  </div>
);

/* ============ LOGIN e FORM ============ */
function LoginScreen({ onLogin }) {
  const [id, setId] = useState(localStorage.getItem(STORAGE_KEY_CURRENT) || "");
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        padding: 16,
      }}
    >
      <div style={{ color: COLORS.textMuted, marginBottom: 6, marginTop: 16 }}>
        ID:
      </div>
      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="B19x3JOy5cAM"
        style={{
          border: "1px solid #E5E7EB",
          borderRadius: 8,
          padding: "12px 14px",
          fontSize: 16,
        }}
      />
      <button
        onClick={() => id.trim() && onLogin(id.trim())}
        style={{
          marginTop: 16,
          background: COLORS.orange,
          color: "#fff",
          border: 0,
          padding: "14px 16px",
          borderRadius: 10,
          fontWeight: 800,
          fontSize: 16,
        }}
      >
        OK
      </button>
    </div>
  );
}

const fieldStyle = {
  width: "100%",
  border: "1px solid #E5E7EB",
  borderRadius: 8,
  padding: "12px 14px",
  fontSize: 16,
  background: "#fff",
};

function PrepForm({ data, onChange, onNext, onMenu }) {
  function set(k, v) {
    onChange({ ...data, [k]: v });
  }
  return (
    <Shell>
      <div style={{ color: COLORS.textMuted, marginBottom: 6 }}>
        Select Warehouse:
      </div>
      <select
        value={data.warehouse}
        onChange={(e) => set("warehouse", e.target.value)}
        style={fieldStyle}
      >
        {[
          "ATL - VGA2 - Lithia Springs",
          "LAX - VAX3 - Carson",
          "NYC - DYX4 - Queens",
        ].map((w) => (
          <option key={w}>{w}</option>
        ))}
      </select>

      {[
        ["Staging Area", "stagingArea"],
        ["Route #", "route"],
        ["Pickups", "pickups"],
        ["Deliveries", "deliveries"],
        ["Packages", "packages"],
        ["Package ID", "packageId"],
        ["District", "district"],
        ["Cart #", "cart"],
      ].map(([label, key]) => (
        <div key={key} style={{ marginTop: 12 }}>
          <div style={{ color: COLORS.textMuted, marginBottom: 6 }}>
            {label}:
          </div>
          <input
            value={data[key]}
            onChange={(e) => set(key, e.target.value)}
            style={fieldStyle}
          />
        </div>
      ))}

      <button
        onClick={onNext}
        style={{
          marginTop: 16,
          background: COLORS.orange,
          color: "#fff",
          border: 0,
          padding: "14px 16px",
          borderRadius: 10,
          fontWeight: 800,
          width: "100%",
        }}
      >
        OK
      </button>
    </Shell>
  );
}

/* ============ PICK UP ============ */
const Row = ({ label, value }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "12px 0",
      borderBottom: "1px solid rgba(0,0,0,.1)",
    }}
  >
    <div style={{ color: COLORS.textMuted }}>{label}</div>
    <div style={{ fontWeight: 700 }}>{value}</div>
  </div>
);

function PickUp({ form, onMenu, onScanConfirm }) {
  return (
    <Shell>
      <div style={{ margin: "0 -16px" }}>
        <img
          src="https://i.imgur.com/zz7AJFB.jpeg"
          alt="Scan Cart"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      <div style={{ padding: "16px 16px 110px 16px" }}>
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>
          Proceed to Pickup
        </div>

        <Row label="Staging Area" value={form.stagingArea} />
        <Row label="Route #" value={form.route} />

        <div
          style={{ color: COLORS.textMuted, marginTop: 12, lineHeight: 1.35 }}
        >
          Your route’s packages are ready for pickup. Look for the signs in the
          station to find the staging area for your route.
          <br />
          <br />
          When you have arrived, scan any package from the cart to confirm you
          are at the right place. You can then pick up your packages.
        </div>
      </div>

      <div
        style={{
          position: "fixed",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: `calc(${safeBottom} + 6px)`,
          width: "100%",
          maxWidth: 480,
          padding: "0 16px",
          zIndex: 55,
        }}
      >
        <button
          onClick={onScanConfirm}
          style={{
            width: "100%",
            height: REFRESH_H,
            background: COLORS.orange,
            color: "#fff",
            border: 0,
            borderRadius: 12,
            fontWeight: 700,
            fontSize: 16,
            boxShadow: "0 6px 16px rgba(0,0,0,.12)",
            cursor: "pointer",
          }}
        >
          SCAN TO CONFIRM
        </button>
      </div>
    </Shell>
  );
}

/* ============ PROFILE ============ */
function Profile({ profile }) {
  const loginTimeRef = React.useRef(null);
  if (!loginTimeRef.current) {
    const now = new Date();
    const months = [
      "janeiro",
      "fevereiro",
      "março",
      "abril",
      "maio",
      "junho",
      "julho",
      "agosto",
      "setembro",
      "outubro",
      "novembro",
      "dezembro",
    ];
    const d = now.getDate();
    const m = months[now.getMonth()];
    const y = now.getFullYear();
    let h = now.getHours();
    const min = String(now.getMinutes()).padStart(2, "0");
    const ampm = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    loginTimeRef.current = `${d} ${m} ${y} ${h}:${min}${ampm}`;
  }

  return (
    <Shell>
      <div style={{ textAlign: "center" }}>
        <img
          src={profile.photo}
          alt=""
          style={{
            width: 220,
            height: 220,
            objectFit: "cover",
            borderRadius: 110,
            border: "6px solid #f59e0b",
          }}
        />

        <div style={{ marginTop: 16, fontSize: 22, fontWeight: 800 }}>
          {profile.name}
        </div>

        <div
          style={{
            marginTop: 8,
            textAlign: "center",
            color: "#111",
            background: "transparent",
            border: "none",
            boxShadow: "none",
            padding: 0,
            marginBottom: 0,
          }}
        >
          {loginTimeRef.current}
        </div>
      </div>
    </Shell>
  );
}

/* ============ ROOT ============ */
export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState("login");
  const [uid, setUid] = useState(
    localStorage.getItem(STORAGE_KEY_CURRENT) || ""
  );
  const [data, setData] = useState(uid ? loadUser(uid) : null);

  useEffect(() => {
    if (uid) localStorage.setItem(STORAGE_KEY_CURRENT, uid);
  }, [uid]);

  useEffect(() => {
    if (uid && data) saveUser(uid, data);
  }, [uid, data]);

  const displayName = data?.profile?.name || "Driver";
  const photoUrl = data?.profile?.photo || "https://i.imgur.com/u1cRRWV.jpeg";

  // IDs de teste (opcional)
  const TEST_CLIENTS = {
    B19x3JOy5cAM: {
      name: "Alessandro",
      photo: "https://i.imgur.com/u1cRRWV.jpeg",
    },
    MATHEUS123: { name: "MATHEUS", photo: "https://i.imgur.com/MS8b0be.jpeg" },
    TEST999: { name: "Driver Test", photo: "https://i.imgur.com/kE4pkXz.jpeg" },
  };

  /* ================= NOVO CONTEÚDO (login / form) ================= */
  const newContent =
    page === "login" ? (
      <LoginScreen
        onLogin={(nextUid) => {
          const preset = TEST_CLIENTS[nextUid];
          const base = loadUser(nextUid) || defaultUserData();
          const merged = {
            ...base,
            profile: preset
              ? { name: preset.name, photo: preset.photo }
              : base.profile,
          };
          setUid(nextUid);
          setData(merged);
          setPage("form");
        }}
      />
    ) : page === "form" ? (
      <PrepForm
        data={data?.form || loadUser(uid)?.form || {}}
        onChange={(form) =>
          setData({
            ...(data || {}),
            form,
            profile: data?.profile || { name: "Driver", photo: photoUrl },
            packages: data?.packages || [],
          })
        }
        onNext={() => setPage("pickup")}
        onMenu={() => setDrawerOpen(true)}
      />
    ) : null;

  /* ================= PÁGINAS ANTIGAS ================= */
  const oldContent =
    page === "updates" ? (
      <UpdatesPage />
    ) : page === "schedule" ? (
      <SchedulePage goOffers={() => setPage("offers")} />
    ) : page === "dashboard" ? (
      <div
        style={{
          padding: 16,
          paddingBottom: `calc(${safeBottom} + ${NAV_H}px)`,
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: COLORS.textMuted,
            marginBottom: 8,
          }}
        >
          Welcome back, <b>{displayName}</b>!
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 36,
            fontWeight: 800,
            margin: "6px 0 10px",
          }}
        >
          Great
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            border: "1px solid rgba(0,0,0,.12)",
            padding: 16,
          }}
        >
          <button
            style={{
              width: "100%",
              background: "#fff",
              color: "#d14",
              border: "2px solid #ffa39e",
              padding: "12px 16px",
              borderRadius: 10,
              fontWeight: 700,
            }}
            onClick={() => alert("Standing details (demo)")}
          >
            Standing details
          </button>
        </div>
      </div>
    ) : (
      <OffersPage />
    );

  /* ================= PAGE CONTENT ================= */
  const pageContent =
    page === "pickup" ? (
      <PickUp
        form={data?.form || loadUser(uid)?.form || {}}
        onMenu={() => setDrawerOpen(true)}
        onScanConfirm={() => setPage("itinerary")}
      />
    ) : page === "itinerary" ? (
      <Itinerary
        form={data?.form || loadUser(uid)?.form || {}}
        items={data?.packages || []}
        setItems={(packages) => setData({ ...(data || {}), packages })}
        onMenu={() => setDrawerOpen(true)}
      />
    ) : page === "profile" ? (
      <Profile
        profile={
          data?.profile ||
          loadUser(uid)?.profile || { name: displayName, photo: photoUrl }
        }
        onMenu={() => setDrawerOpen(true)}
      />
    ) : (
      // se não for nenhuma das novas telas, mostra o conteúdo antigo
      newContent || oldContent
    );

  /* ================= RENDER ================= */
  return (
    <div
      style={{
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
        maxWidth: 480,
        margin: "0 auto",
        background: "#fff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <AppBar
        title={
          page === "profile"
            ? "PROFILE"
            : page === "itinerary"
            ? "ITINERARY"
            : page === "pickup"
            ? "PICK UP"
            : page === "form"
            ? "Amazon Flex"
            : page === "login"
            ? "Login"
            : "Amazon Flex"
        }
        variant={page === "itinerary" ? "itinerary" : "default"}
        onMenu={() => setDrawerOpen(true)}
        onChat={() => {}}
      />

      {pageContent}

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        displayName={displayName}
        photoUrl={photoUrl}
        onNavigate={(key) => {
          if (key === "updates") setPage("updates");
          if (key === "schedule") setPage("schedule");
          if (key === "offers") setPage("offers");
          if (key === "dashboard") setPage("dashboard");
          if (key === "pickup") setPage("pickup");
          if (key === "itinerary") setPage("itinerary");
          if (key === "profile") setPage("profile");
          if (key === "login") setPage("login");
          if (key === "learning") alert("Learning (mock)");
          if (key === "calendar") alert("Calendar (mock)");
          if (key === "earnings") alert("Earnings (mock)");
          if (key === "health") alert("Healthcare Subsidy (mock)");
          if (key === "settings") alert("Settings (mock)");
          if (key === "help") alert("Help (mock)");
        }}
      />

      {["updates", "schedule", "offers", "dashboard"].includes(page) && (
        <BottomNav page={page} onChange={(key) => setPage(key)} />
      )}
    </div>
  );
}
