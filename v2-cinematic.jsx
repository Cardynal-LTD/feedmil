// Variation 2 — Cinematic, aligned to reference layout.
// Flat transparent header · centered nav · phone-pill CTA · 2-tone headline · inline stat row.

const v2Nav = [
"פתרונות להזנה",
"איכות ובטיחות",
"שירות ולוגיסטיקה",
"מוצרים",
"אודות"];


// Line icons — red stroke, sized for the stat row. Originals.
const IconChart = (p) =>
<svg {...p} width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path d="M6 30h28M10 26v-6M16 26v-10M22 26v-4M28 26v-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M26 12l4-4M30 8h-3M30 8v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;

const IconMedal = (p) =>
<svg {...p} width="40" height="40" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="17" r="7.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M14.5 22l-3 9 5.5-2.5L20 33l3-4.5 5.5 2.5-3-9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="20" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
  </svg>;

const IconTruck = (p) =>
<svg {...p} width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="4" y="14" width="18" height="13" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <path d="M22 18h7l5 5v4h-12V18z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="11" cy="29" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="27" cy="29" r="2.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>;

const IconShield = (p) =>
<svg {...p} width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path d="M20 6l11 4v9c0 7-5 12-11 14-6-2-11-7-11-14v-9l11-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M15 20l3.5 3.5L26 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;


function HeroV2() {
  const [active, setActive] = React.useState(0);
  const vidA = React.useRef(null);
  const vidB = React.useRef(null);
  const sources = ["feedmill-bg.mp4", "feedmill-bg-2.mp4"];

  // Preload both videos and start them paused. Whichever is active plays;
  // the other waits at frame 0 so the swap is instant (no black flash).
  React.useEffect(() => {
    [vidA.current, vidB.current].forEach((v) => {
      if (v) {v.load();v.pause();}
    });
  }, []);

  React.useEffect(() => {
    const cur = active === 0 ? vidA.current : vidB.current;
    const other = active === 0 ? vidB.current : vidA.current;
    if (cur) {cur.currentTime = 0;cur.play().catch(() => {});}
    if (other) {other.pause();other.currentTime = 0;}
  }, [active]);

  const handleEnd = () => setActive((i) => 1 - i);

  return (
    <div className="hero-root" style={{
      width: "100%", height: "100%",
      position: "relative",
      overflow: "hidden",
      background: "var(--warm-dark)"
    }}>
      {/* Full-bleed video — two preloaded clips, instant swap on end */}
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden",
        backgroundColor: "var(--warm-dark)"
      }}>
        {sources.map((src, i) =>
        <video
          key={src}
          ref={i === 0 ? vidA : vidB}
          src={src}
          muted playsInline preload="auto"
          autoPlay={i === 0}
          onEnded={handleEnd}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
            objectPosition: "center 40%",
            opacity: active === i ? 1 : 0,
            transition: "opacity 250ms ease"
          }} />

        )}
        {/* gentle right-side darken so RTL headline is legible */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(270deg, rgba(10,8,6,0.65) 0%, rgba(10,8,6,0.25) 38%, rgba(10,8,6,0) 65%)",
          zIndex: 1
        }} />
        {/* top + bottom darken */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(10,8,6,0.45) 0%, rgba(10,8,6,0) 18%, rgba(10,8,6,0) 60%, rgba(10,8,6,0.55) 100%)",
          zIndex: 1
        }} />
      </div>

      {/* Header — flat transparent */}
      <header style={{
        position: "relative", zIndex: 3,
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        padding: "20px 56px",
        gap: 32
      }}>
        {/* Brand: logo + wordmark (RTL = first column on the right) */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, direction: "rtl" }}>
          <img src="feedmill-logo.png" alt="תערובות כפר יהושע" style={{
            display: "block",
            filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.45))",
            marginTop: -4, marginBottom: -4, objectFit: "fill", width: "71px", height: "96px"
          }} />
          <div style={{ lineHeight: 1.1, paddingRight: 6 }}>
            <div style={{
              fontWeight: 800, fontSize: 22, letterSpacing: "-0.02em", color: "white"
            }}>תערובות כפר יהושע</div>
            <div style={{
              fontSize: 13, fontWeight: 400, color: "rgba(255,255,255,0.72)",
              letterSpacing: "0.01em", marginTop: 4
            }}>פתרונות תזונה מתקדמים</div>
          </div>
        </div>

        {/* Centered nav — flat links */}
        <nav style={{
          display: "flex", justifyContent: "center", gap: 40,
          direction: "rtl", fontSize: "16px"
        }}>
          {v2Nav.map((item, i) =>
          <a key={i} href="#" style={{
            fontSize: 15, fontWeight: 500,
            color: "white",
            textDecoration: "none",
            letterSpacing: "-0.005em",
            transition: "opacity .2s"
          }}>{item}</a>
          )}
        </nav>

        {/* Phone CTA — outlined pill, far left */}
        <a href="tel:049831381" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "12px 22px",
          border: "1px solid rgba(255,255,255,0.45)",
          borderRadius: 4,
          color: "white", textDecoration: "none",
          fontFamily: "var(--f-mono)", fontWeight: 500, fontSize: 16,
          direction: "ltr",
          backdropFilter: "blur(6px)",
          background: "rgba(255,255,255,0.04)"
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M5 4h4l2 5-3 2c1.5 3 3.5 5 6.5 6.5l2-3 5 2v4c0 1-1 2-2 2C9 22 2 15 2 6c0-1 1-2 2-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          04-9831381
        </a>
      </header>

      {/* Hero copy block — RTL, anchored right */}
      <div style={{
        position: "relative", zIndex: 2,
        padding: "80px 56px 0",
        display: "flex", justifyContent: "flex-start",
        direction: "rtl"
      }}>
        <div style={{ maxWidth: 860, textAlign: "right" }}>
          <h1 style={{
            fontFamily: "var(--f-display)",
            fontWeight: 800,
            fontSize: 84, lineHeight: 1.04,
            letterSpacing: "-0.04em",
            margin: 0,
            color: "white",
            whiteSpace: "nowrap"
          }}>
            <span style={{ display: "block" }}>מזינים את</span>
            <span style={{ display: "block" }}>החקלאות הישראלית</span>
            <span style={{ display: "block", color: "var(--brand)" }}>כבר עשרות שנים</span>
          </h1>

          <p style={{
            marginTop: 28,
            lineHeight: 1.55,
            color: "rgba(255,255,255,0.88)",
            maxWidth: 580,
            fontWeight: 400,
            marginLeft: "auto",
            marginRight: 0, fontSize: "22px"
          }}>
            פתרונות תזונה מתקדמים לבקר, צאן ועופות עם מערך ייצור,
            לוגיסטיקה ושירות בפריסה ארצית.
          </p>

          <div style={{ display: "flex", gap: 14, marginTop: 40, justifyContent: "flex-start" }}>
            <button style={{
              background: "var(--brand)", color: "white", border: 0,
              padding: "16px 44px", borderRadius: 4,
              fontFamily: "var(--f-display)",
              fontSize: 17, fontWeight: 700, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: 14,
              boxShadow: "0 10px 28px oklch(0.45 0.18 28 / 0.45)"
            }}>
              צור קשר
              <span style={{ fontSize: 13, opacity: 0.85 }}>›</span>
            </button>
            <button style={{
              background: "transparent", color: "white",
              border: "1px solid rgba(255,255,255,0.55)",
              padding: "16px 44px", borderRadius: 4,
              fontSize: 17, fontWeight: 600, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: 14,
              backdropFilter: "blur(6px)"
            }}>
              קטלוג מוצרים
              <span style={{ fontSize: 13, opacity: 0.75 }}>›</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stat row — inline icons + text, no container */}
      <div style={{
        position: "absolute",
        bottom: 44, left: 56, right: 56,
        zIndex: 3,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 24,
        direction: "rtl", width: "900px"
      }}>
        {[
        { Icon: IconChart, v: "+250,000", l: "טון ייצור שנתי" },
        { Icon: IconMedal, v: "+60", l: "שנות ניסיון" },
        { Icon: IconTruck, big: "צי הובלה", l: "מתקדם" },
        { Icon: IconShield, big: "פיקוח ואיכות", l: "ללא פשרות" }].
        map(({ Icon, v, big, l }, i) =>
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 16,
          color: "white"
        }}>
            <div style={{
            color: "var(--brand)",
            flexShrink: 0,
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.4))"
          }}>
              <Icon />
            </div>
            <div style={{ lineHeight: 1.25 }}>
              {v ?
            <div style={{
              fontFamily: "var(--f-display)",
              fontWeight: 700, fontSize: 22,
              letterSpacing: "-0.02em",
              color: "white",
              direction: "ltr",
              textAlign: "right"
            }}>{v}</div> :

            <div style={{
              fontWeight: 700, fontSize: 19,
              letterSpacing: "-0.01em",
              color: "white"
            }}>{big}</div>
            }
              <div style={{
              fontSize: 14, color: "rgba(255,255,255,0.82)",
              marginTop: 2, fontWeight: 400
            }}>{l}</div>
            </div>
          </div>
        )}
      </div>
    </div>);

}

window.HeroV2 = HeroV2;