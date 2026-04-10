import { useState, useEffect, useRef } from "react";

const C = {
  clay: "#c8a97e",
  clayLight: "#dfc4a0",
  clayDark: "#a8834a",
  sage: "#8a9e7c",
  cream: "#f7f3ed",
  dark: "#1a1612",
  charcoal: "#2e2a24",
  smoke: "#6b6358",
  bone: "#ede8df",
};

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=DM+Sans:wght@300;400;500;600&family=Cinzel:wght@400;500;600&display=swap');`;

const CSS = `
${FONTS}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:${C.cream};color:${C.dark};overflow-x:hidden}
.cg{font-family:'Cormorant Garamond',serif}
.cn{font-family:'Cinzel',serif}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}

::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:${C.cream}}
::-webkit-scrollbar-thumb{background:${C.clay}}

.nav{position:fixed;top:0;left:0;right:0;z-index:900;padding:24px 0;transition:all .4s}
.nav.sc{background:rgba(247,243,237,.97);padding:14px 0;box-shadow:0 1px 30px rgba(26,22,18,.08)}
.nlink{font-size:.78rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.85);transition:color .25s;position:relative}
.nlink::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1px;background:${C.clay};transition:width .3s}
.nlink:hover{color:${C.clay}}
.nlink:hover::after{width:100%}
.nav.sc .nlink{color:${C.charcoal}}
.nav.sc .nlink:hover{color:${C.clay}}

/* HERO — heavy left gradient, light right */
.hero{height:100svh;min-height:680px;position:relative;display:flex;align-items:flex-end;overflow:hidden}
.heroText{padding:0 0 clamp(60px,10vw,120px) clamp(32px,8vw,140px);position:relative;z-index:5;max-width:700px}

.marqueeWrap{overflow:hidden;white-space:nowrap;border-top:1px solid rgba(200,169,126,.2);border-bottom:1px solid rgba(200,169,126,.2);padding:14px 0;background:${C.dark}}
@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.marqueeInner{display:inline-flex;animation:marquee 22s linear infinite;gap:0}

@keyframes fiu{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes scaleIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
.aFU{animation:fiu .9s cubic-bezier(.16,1,.3,1) forwards;opacity:0}
.aSI{animation:scaleIn .8s ease forwards;opacity:0}
.d1{animation-delay:.1s}.d2{animation-delay:.25s}.d3{animation-delay:.4s}.d4{animation-delay:.6s}.d5{animation-delay:.8s}

.grain::after{content:'';position:fixed;inset:0;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.025'/%3E%3C/svg%3E");opacity:.4;z-index:9999;mix-blend-mode:overlay}

.propCard{position:relative;overflow:hidden;cursor:pointer;border-radius:2px}
.propCard img{transition:transform .7s cubic-bezier(.25,.46,.45,.94);width:100%;height:100%;object-fit:cover;display:block}
.propCard:hover img{transform:scale(1.07)}
.propCard .overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.92) 0%,rgba(0,0,0,.45) 50%,rgba(0,0,0,.15) 100%);transition:opacity .4s}
.propCard:hover .overlay{opacity:1;background:linear-gradient(to top,rgba(0,0,0,.95) 0%,rgba(0,0,0,.65) 50%,rgba(0,0,0,.3) 100%)}
.propCard .enqBtn{position:absolute;bottom:24px;right:24px;background:${C.clay};color:#fff;border:none;padding:9px 22px;font-family:'DM Sans',sans-serif;font-size:.75rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:all .3s;opacity:0;transform:translateY(10px)}
.propCard:hover .enqBtn{opacity:1;transform:translateY(0)}

.btnClay{background:${C.clay};color:#fff;border:none;padding:14px 36px;font-family:'DM Sans',sans-serif;font-size:.78rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:all .35s;display:inline-flex;align-items:center;gap:10px}
.btnClay:hover{background:${C.clayDark};transform:translateY(-2px);box-shadow:0 12px 40px rgba(200,169,126,.35)}
.btnOut{background:transparent;color:${C.clay};border:1.5px solid ${C.clay};padding:13px 34px;font-family:'DM Sans',sans-serif;font-size:.78rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:all .3s;display:inline-flex;align-items:center;gap:10px}
.btnOut:hover{background:${C.clay};color:#fff}

.popBg{position:fixed;inset:0;background:rgba(26,22,18,.75);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(6px);animation:fiu .3s ease forwards}
.popBox{background:#fff;max-width:560px;width:100%;max-height:90vh;overflow-y:auto;position:relative;animation:scaleIn .4s cubic-bezier(.16,1,.3,1) forwards}
.popClose{position:absolute;top:18px;right:20px;background:none;border:none;font-size:1.5rem;cursor:pointer;color:${C.smoke};line-height:1;transition:color .2s}
.popClose:hover{color:${C.dark}}
.fInp{width:100%;padding:12px 14px;border:1.5px solid ${C.bone};background:${C.cream};font-family:'DM Sans',sans-serif;font-size:.875rem;color:${C.dark};outline:none;transition:border-color .2s;border-radius:0}
.fInp:focus{border-color:${C.clay}}
textarea.fInp{resize:vertical;min-height:100px}
select.fInp{appearance:none;cursor:pointer;color:${C.dark}}

.gline{height:1px;background:linear-gradient(90deg,transparent,${C.clay},transparent)}
.vline{width:1px;height:80px;background:linear-gradient(to bottom,transparent,${C.clay},transparent);margin:0 auto}

.sec{padding:clamp(70px,10vw,120px) 0}
.wrap{max-width:1260px;margin:0 auto;padding:0 clamp(20px,5vw,60px)}
.wideWrap{max-width:1440px;margin:0 auto;padding:0 clamp(20px,4vw,48px)}
.sTag{font-size:.7rem;font-weight:600;letter-spacing:.25em;text-transform:uppercase;color:${C.clay}}

.propGrid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3px}
.propGrid .big{grid-column:1/3;grid-row:1/3;height:680px}
.propGrid .sm{height:338px}
.featureGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:${C.bone}}
.featureCell{background:${C.cream};padding:40px 32px;text-align:center}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}

/* BLOG GRID — teeno same size */
.gBlog{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:start}

.footGrid{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:48px}

.mMenu{position:fixed;inset:0;background:${C.dark};z-index:950;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2rem;transform:translateX(100%);transition:transform .45s cubic-bezier(.7,0,.3,1)}
.mMenu.open{transform:translateX(0)}

.sideLabel{position:absolute;left:-48px;top:50%;transform:translateY(-50%) rotate(-90deg);font-size:.65rem;letter-spacing:.28em;text-transform:uppercase;color:${C.clay};white-space:nowrap}

@media(max-width:1024px){
  .propGrid{grid-template-columns:1fr 1fr!important}.propGrid .big{grid-column:1/3;height:480px!important}.propGrid .sm{height:280px!important}
  .featureGrid{grid-template-columns:1fr 1fr!important}
  .g2{grid-template-columns:1fr!important;gap:40px!important}
  .g3{grid-template-columns:1fr 1fr!important}
  .gBlog{grid-template-columns:1fr 1fr!important}
  .gBlog > div:last-child{display:none}
  .footGrid{grid-template-columns:1fr 1fr!important;gap:32px!important}
  .hideM{display:none!important}.showM{display:flex!important}
  .sideLabel{display:none!important}
  .heroText{padding-left:24px!important;padding-right:24px!important}
}
@media(max-width:640px){
  .propGrid{grid-template-columns:1fr!important}.propGrid .big{grid-column:1!important;height:380px!important}.propGrid .sm{height:240px!important}
  .g3{grid-template-columns:1fr!important}
  .gBlog{grid-template-columns:1fr!important}
  .footGrid{grid-template-columns:1fr!important}
  .featureGrid{grid-template-columns:1fr!important}
  .heroBtns{flex-direction:column!important;align-items:flex-start!important}
}
@media(min-width:1025px){.showM{display:none!important}}
`;

const PROPERTIES = [
  { 
    id:1, 
    tag:"Studio Living", 
    title:"The Arbour Studio", 
    sub:"Sector 128, Noida", 
    area:"1,200 sq ft", 
    price:"₹62 L onwards", 
    img:"/img/m2.jpeg", 
    isBig:true 
  },
  { 
    id:2, 
    tag:"Farmhouse", 
    title:"Verdana Retreat", 
    sub:"Greater Noida West", 
    area:"4,800 sq ft", 
    price:"₹2.4 Cr onwards", 
    img:"/img/m1.jpg", 
    isBig:false 
  },
  { 
    id:3, 
    tag:"Studio Villa", 
    title:"Maison Blanche", 
    sub:"Yamuna Expressway", 
    area:"900 sq ft", 
    price:"₹48 L onwards", 
    img:"/img/m6.jpeg", 
    isBig:false 
  },
  { 
    id:4, 
    tag:"Eco Farmhouse", 
    title:"The Forest Clearing", 
    sub:"Sector 150, Noida", 
    area:"6,200 sq ft", 
    price:"₹3.8 Cr onwards", 
    img:"/img/m7.jpeg", 
    isBig:false 
  },
  { 
    id:5, 
    tag:"Luxury Villa", 
    title:"Palm Horizon Villa", 
    sub:"Sector 137, Noida", 
    area:"3,500 sq ft", 
    price:"₹1.9 Cr onwards", 
    img:"/img/m4.jpeg", 
    isBig:false 
  },
  { 
    id:6, 
    tag:"Modern Apartment", 
    title:"Skyline Residency", 
    sub:"Sector 76, Noida", 
    area:"1,750 sq ft", 
    price:"₹95 L onwards", 
    img:"/img/m5.jpeg", 
    isBig:false 
  }
];

const FEATURES = [
  { n: "350+", l: "Projects Delivered", icon: "◈" },
  { n: "25K+", l: "Happy Families", icon: "◉" },
  { n: "15 Yrs", l: "Of Excellence", icon: "◎" },
  { n: "18", l: "National Awards", icon: "✦" },
];

const BLOGS = [
  {
    tag: "Design",
    date: "Mar 5, 2026",
    title: "How Studio Living is Redefining Luxury in Noida",
    desc: "Minimalist studio apartments along Noida Expressway are merging raw concrete aesthetics with warm organic materials — creating homes that breathe.",
    img: "/img/im1.jpeg",
  },
  {
    tag: "Farmhouse",
    date: "Feb 18, 2026",
    title: "The Rise of Weekend Farmhouse Culture Around Delhi NCR",
    desc: "Curated farm retreats with open courtyards and forest canopies are redefining what urban escape looks like in 2026.",
    img: "/img/im2.jpeg",
  },
  {
    tag: "Investment",
    date: "Feb 1, 2026",
    title: "Why Yamuna Expressway Is NCR's Biggest Property Bet",
    desc: "Proximity to Jewar Airport and metro expansion makes Yamuna Expressway the most watched investment corridor.",
    img: "/img/im3.jpeg",
  },
];

const TESTIMONIALS = [
  {
    name: "Rohit Kapoor",
    role: "Owner, Verdana Retreat",
    text: "PVR didn't just build our farmhouse — they sculpted an experience. Every morning here feels like a private resort.",
    img: "/img/r.jpeg",
  },
  {
    name: "Shreya Mehra",
    role: "Resident, Arbour Studio",
    text: "I walked in looking for a studio and left with a lifestyle. The craftsmanship here is genuinely world-class.",
    img: "/img/s.jpeg",
  },
  {
    name: "Vikram Singh",
    role: "Director, Singh Capital",
    text: "Three investments with PVR. All three have outperformed every benchmark. The brand speaks for itself.",
    img: "/img/v.jpeg",
  },
];

const NAV = ["Home", "Properties", "About", "Blog", "Contact"];

function EnquiryPopup({ property, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", msg: "" });
  const [sent, setSent] = useState(false);
  const inp = (f) => ({
    className: "fInp",
    value: form[f],
    onChange: (e) => setForm({ ...form, [f]: e.target.value }),
  });

  return (
    <div
      className="popBg"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="popBox">
        <button className="popClose" onClick={onClose}>
          ✕
        </button>
        <div style={{ background: C.dark, padding: "32px 36px 28px" }}>
          <div className="sTag" style={{ color: C.clay, marginBottom: 8 }}>
            Enquire Now
          </div>
          <div
            className="cg"
            style={{
              fontSize: "1.6rem",
              fontWeight: 500,
              color: "#fff",
              lineHeight: 1.3,
            }}
          >
            {property ? property.title : "PVR Real Estate"}
          </div>
          {property && (
            <div
              style={{
                fontSize: ".8rem",
                color: "rgba(255,255,255,.5)",
                marginTop: 6,
                letterSpacing: ".05em",
              }}
            >
              {property.sub} · {property.price}
            </div>
          )}
        </div>
        {!sent ? (
          <div style={{ padding: "28px 36px 36px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                marginBottom: 14,
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: ".7rem",
                    fontWeight: 600,
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    color: C.smoke,
                    marginBottom: 6,
                  }}
                >
                  Full Name *
                </label>
                <input {...inp("name")} placeholder="Your name" />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: ".7rem",
                    fontWeight: 600,
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    color: C.smoke,
                    marginBottom: 6,
                  }}
                >
                  Phone *
                </label>
                <input {...inp("phone")} placeholder="+91 00000 00000" />
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label
                style={{
                  display: "block",
                  fontSize: ".7rem",
                  fontWeight: 600,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: C.smoke,
                  marginBottom: 6,
                }}
              >
                Email
              </label>
              <input
                {...inp("email")}
                type="email"
                placeholder="you@email.com"
              />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label
                style={{
                  display: "block",
                  fontSize: ".7rem",
                  fontWeight: 600,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: C.smoke,
                  marginBottom: 6,
                }}
              >
                Message
              </label>
              <textarea
                {...inp("msg")}
                placeholder="Tell us what you're looking for..."
              />
            </div>
            <button
              className="btnClay"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "15px",
              }}
              onClick={() => setSent(true)}
            >
              Send Enquiry →
            </button>
            <p
              style={{
                fontSize: ".72rem",
                color: C.smoke,
                textAlign: "center",
                marginTop: 14,
              }}
            >
              Our advisor will call you within 2 hours.
            </p>
          </div>
        ) : (
          <div style={{ padding: "48px 36px", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 16 }}>✦</div>
            <div
              className="cg"
              style={{
                fontSize: "1.5rem",
                fontWeight: 500,
                color: C.dark,
                marginBottom: 10,
              }}
            >
              Thank You!
            </div>
            <p style={{ fontSize: ".9rem", color: C.smoke, lineHeight: 1.8 }}>
              We've received your enquiry. A PVR advisor will reach out to you
              shortly.
            </p>
            <button
              className="btnClay"
              style={{ marginTop: 28 }}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PVR() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [testiIdx, setTestiIdx] = useState(0);
  const [popup, setPopup] = useState(null);
  const [statsVis, setStatsVis] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setStatsVis(true);
      },
      { threshold: 0.3 },
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const t = setInterval(
      () => setTestiIdx((p) => (p + 1) % TESTIMONIALS.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || popup ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, popup]);

  return (
    <div className="grain">
      <style>{CSS}</style>

      {popup && (
        <EnquiryPopup
          property={popup.id ? popup : null}
          onClose={() => setPopup(null)}
        />
      )}

      {/* NAV */}
      <nav className={`nav${scrolled ? " sc" : ""}`}>
        <div
          className="wrap"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#home"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <span
              className="cn"
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                color: scrolled ? C.dark : "#fff",
                letterSpacing: ".18em",
                lineHeight: 1,
              }}
            >
              PVR
            </span>
            <span
              style={{
                fontSize: ".52rem",
                fontWeight: 500,
                letterSpacing: ".35em",
                textTransform: "uppercase",
                color: C.clay,
                marginTop: 2,
              }}
            >
              Real Estate
            </span>
          </a>
          <div
            className="hideM"
            style={{ display: "flex", gap: "2.4rem", alignItems: "center" }}
          >
            {NAV.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="nlink">
                {l}
              </a>
            ))}
            <button
              className="btnClay"
              style={{ padding: "10px 26px", fontSize: ".72rem" }}
              onClick={() => setPopup({})}
            >
              Enquire Now
            </button>
          </div>
          <button
            className="showM"
            onClick={() => setMenuOpen(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: scrolled ? C.dark : "#fff",
              fontSize: "1.5rem",
              padding: 4,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mMenu${menuOpen ? " open" : ""}`}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            top: 22,
            right: 24,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#fff",
            fontSize: "1.5rem",
          }}
        >
          ✕
        </button>
        <span
          className="cn"
          style={{ fontSize: "2rem", color: C.clay, letterSpacing: ".2em" }}
        >
          PVR
        </span>
        {NAV.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            className="cg"
            style={{
              fontSize: "2rem",
              color: "#fff",
              fontWeight: 400,
              letterSpacing: ".04em",
            }}
          >
            {l}
          </a>
        ))}
        <button
          className="btnClay"
          onClick={() => {
            setMenuOpen(false);
            setPopup({});
          }}
        >
          Enquire Now
        </button>
      </div>

      {/* HERO — left heavy gradient, right light */}
      <section id="home" className="hero">
        <img
          src="/img/8.png"
          alt="PVR Hero"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        {/* Left-heavy gradient: dark on left, almost transparent on right */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(100deg, rgba(26,22,18,.92) 0%, rgba(26,22,18,.75) 35%, rgba(26,22,18,.35) 65%, rgba(26,22,18,.08) 100%)",
          }}
        />
        <div
          className="hideM"
          style={{
            position: "absolute",
            right: 40,
            top: "50%",
            transform: "translateY(-50%) rotate(90deg)",
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: ".62rem",
              letterSpacing: ".28em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.4)",
            }}
          >
            PVR REAL ESTATE · NOIDA
          </span>
        </div>
        <div className="heroText">
          <div
            className="aFU d1 sTag"
            style={{ color: C.clayLight, marginBottom: 20 }}
          >
            ✦ Curated Spaces · Crafted Lives
          </div>
          <h1
            className="cg aFU d2"
            style={{
              fontSize: "clamp(2.8rem,7vw,6.5rem)",
              fontWeight: 300,
              color: "#fff",
              lineHeight: 1.0,
              letterSpacing: "-.01em",
              marginBottom: 10,
            }}
          >
            Studios &
          </h1>
          <h1
            className="cg aFU d3"
            style={{
              fontSize: "clamp(2.8rem,7vw,6.5rem)",
              fontWeight: 600,
              color: C.clay,
              lineHeight: 1.0,
              letterSpacing: "-.01em",
              fontStyle: "italic",
              marginBottom: 28,
            }}
          >
            Farmhouses
          </h1>
          <p
            className="aFU d4"
            style={{
              fontSize: "1rem",
              color: "rgba(255,255,255,.68)",
              lineHeight: 1.95,
              maxWidth: 460,
              marginBottom: 40,
              fontWeight: 300,
            }}
          >
            Where raw earth meets refined luxury. PVR crafts intimate studio
            apartments and expansive farmhouse retreats across Noida & Delhi
            NCR.
          </p>
          <div
            className="aFU d5 heroBtns"
            style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
          >
            <button className="btnClay" onClick={() => setPopup({})}>
              Schedule Visit →
            </button>
            <a
              href="#properties"
              className="btnOut"
              style={{
                color: "rgba(255,255,255,.85)",
                borderColor: "rgba(255,255,255,.4)",
              }}
            >
              View Properties
            </a>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: ".62rem",
              letterSpacing: ".2em",
              color: "rgba(255,255,255,.4)",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: 1,
              height: 48,
              background:
                "linear-gradient(to bottom,rgba(255,255,255,.4),transparent)",
            }}
          />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marqueeWrap">
        <div className="marqueeInner">
          {[...Array(2)].map((_, ri) => (
            <span key={ri} style={{ display: "inline-flex", gap: 0 }}>
              {[
                "Studio Apartments",
                "Luxury Farmhouses",
                "Eco Retreats",
                "Premium Villas",
                "Weekend Getaways",
                "Noida · Greater Noida · Yamuna Expressway",
              ].map((t, i) => (
                <span
                  key={i}
                  style={{ display: "inline-flex", alignItems: "center" }}
                >
                  <span
                    className="cn"
                    style={{
                      fontSize: ".72rem",
                      letterSpacing: ".2em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,.45)",
                      padding: "0 24px",
                    }}
                  >
                    {t}
                  </span>
                  <span style={{ color: C.clay, fontSize: ".5rem" }}>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* PROPERTIES */}
      <section
        id="properties"
        style={{ padding: "clamp(70px,10vw,120px) 0", background: C.dark }}
      >
        <div className="wideWrap">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 40,
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <div className="sTag" style={{ marginBottom: 12 }}>
                Our Portfolio
              </div>
              <h2
                className="cg"
                style={{
                  fontSize: "clamp(2rem,5vw,3.5rem)",
                  fontWeight: 300,
                  color: "#fff",
                  lineHeight: 1.1,
                }}
              >
                Curated{" "}
                <em style={{ color: C.clay, fontStyle: "italic" }}>
                  Properties
                </em>
              </h2>
            </div>
            <a href="#contact" className="btnOut" style={{ marginBottom: 4 }}>
              Get In Touch →
            </a>
          </div>
          <div className="propGrid">
            {PROPERTIES.map((p) => (
              <div
                key={p.id}
                className={`propCard${p.isBig ? " big" : ""}`}
                onClick={() => setPopup(p)}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div className="overlay" />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    padding: "26px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontSize: ".65rem",
                        fontWeight: 600,
                        letterSpacing: ".14em",
                        textTransform: "uppercase",
                        color: C.clay,
                        background: "rgba(200,169,126,.15)",
                        padding: "4px 12px",
                        border: `1px solid rgba(200,169,126,.3)`,
                      }}
                    >
                      {p.tag}
                    </span>
                    <span
                      style={{
                        fontSize: ".7rem",
                        color: "rgba(255,255,255,.5)",
                        letterSpacing: ".06em",
                      }}
                    >
                      {p.area}
                    </span>
                  </div>
                  <div
                    className="cg"
                    style={{
                      fontSize: p.isBig ? "2rem" : "1.4rem",
                      fontWeight: 500,
                      color: "#fff",
                      lineHeight: 1.2,
                      marginBottom: 4,
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{
                      fontSize: ".78rem",
                      color: "rgba(255,255,255,.5)",
                      marginBottom: 10,
                      letterSpacing: ".04em",
                    }}
                  >
                    {p.sub}
                  </div>
                  <div
                    className="cg"
                    style={{
                      fontSize: "1.1rem",
                      color: C.clay,
                      fontWeight: 600,
                    }}
                  >
                    {p.price}
                  </div>
                </div>
                <button
                  className="enqBtn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPopup(p);
                  }}
                >
                  Enquire →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <div ref={statsRef} className="featureGrid">
        {FEATURES.map(({ n, l, icon }, i) => (
          <div
            key={i}
            className="featureCell"
            style={{
              animation: statsVis
                ? `fiu .7s ease forwards ${i * 0.15}s`
                : "none",
              opacity: 0,
            }}
          >
            <div
              style={{ fontSize: "1.4rem", color: C.clay, marginBottom: 12 }}
            >
              {icon}
            </div>
            <div
              className="cg"
              style={{
                fontSize: "clamp(2rem,4vw,3rem)",
                fontWeight: 600,
                color: C.dark,
                lineHeight: 1,
              }}
            >
              {n}
            </div>
            <div
              style={{
                width: 30,
                height: 1,
                background: C.clay,
                margin: "12px auto",
              }}
            />
            <div
              style={{
                fontSize: ".78rem",
                color: C.smoke,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>

      {/* ABOUT */}
      <section id="about" className="sec" style={{ background: C.cream }}>
        <div className="wrap">
          <div className="g2">
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  height: "clamp(420px,55vw,680px)",
                  overflow: "hidden",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900&q=85"
                  alt="About PVR"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg,rgba(26,22,18,.05),rgba(200,169,126,.08))",
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: -24,
                  right: -24,
                  background: C.dark,
                  padding: "24px 28px",
                  minWidth: 180,
                }}
              >
                <div
                  className="cg"
                  style={{
                    fontSize: "2.2rem",
                    fontWeight: 600,
                    color: C.clay,
                    lineHeight: 1,
                  }}
                >
                  15+
                </div>
                <div
                  style={{
                    fontSize: ".7rem",
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.5)",
                    marginTop: 6,
                  }}
                >
                  Years of Trust
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: -24,
                  width: 80,
                  height: 80,
                  border: `1.5px solid ${C.clay}30`,
                }}
              />
            </div>
            <div style={{ paddingLeft: 24 }}>
              <div className="sTag" style={{ marginBottom: 16 }}>
                Our Story
              </div>
              <h2
                className="cg"
                style={{
                  fontSize: "clamp(2rem,4.5vw,3.2rem)",
                  fontWeight: 300,
                  color: C.dark,
                  lineHeight: 1.15,
                  marginBottom: 8,
                }}
              >
                Where Every Space
                <br />
                Tells a{" "}
                <em style={{ color: C.clay, fontStyle: "italic" }}>Story</em>
              </h2>
              <div
                style={{
                  width: 48,
                  height: 1.5,
                  background: C.clay,
                  marginBottom: 28,
                }}
              />
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 2,
                  color: C.smoke,
                  marginBottom: 18,
                  fontWeight: 300,
                }}
              >
                PVR was founded on a single belief: that where you live shapes
                who you become. We specialize in two distinct experiences — the
                intimate urban studio and the expansive weekend farmhouse.
              </p>
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 2,
                  color: C.smoke,
                  marginBottom: 36,
                  fontWeight: 300,
                }}
              >
                Across Noida, Greater Noida, and the Yamuna Expressway corridor,
                we've delivered over 350 spaces that balance raw natural
                materials with precision-crafted design.
              </p>
              {[
                "RERA Registered & Verified Projects",
                "Eco-certified Sustainable Construction",
                "Transparent Pricing, Zero Hidden Costs",
                "Dedicated Post-Handover Concierge",
              ].map((w, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  <span style={{ color: C.clay, fontSize: ".7rem" }}>✦</span>
                  <span
                    style={{
                      fontSize: ".9rem",
                      color: C.charcoal,
                      fontWeight: 500,
                      letterSpacing: ".02em",
                    }}
                  >
                    {w}
                  </span>
                </div>
              ))}
              <div style={{ marginTop: 36 }}>
                <button className="btnClay" onClick={() => setPopup({})}>
                  Book a Consultation →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section
        style={{ background: C.dark, padding: "clamp(60px,8vw,100px) 0" }}
      >
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="sTag" style={{ marginBottom: 14, color: C.clay }}>
              Our Foundation
            </div>
            <h2
              className="cg"
              style={{
                fontSize: "clamp(1.8rem,4vw,3rem)",
                fontWeight: 300,
                color: "#fff",
              }}
            >
              Vision &{" "}
              <em style={{ color: C.clay, fontStyle: "italic" }}>Mission</em>
            </h2>
          </div>
          <div className="g2" style={{ gap: 1 }}>
            <div
              style={{
                background: "rgba(255,255,255,.03)",
                border: `1px solid rgba(200,169,126,.12)`,
                padding: "48px 44px",
              }}
            >
              <div
                style={{
                  fontSize: ".65rem",
                  letterSpacing: ".28em",
                  textTransform: "uppercase",
                  color: C.clay,
                  marginBottom: 18,
                }}
              >
                ✦ Vision
              </div>
              <div
                className="cg"
                style={{
                  fontSize: "clamp(1.4rem,3vw,2rem)",
                  fontWeight: 400,
                  color: "#fff",
                  lineHeight: 1.4,
                  marginBottom: 20,
                  fontStyle: "italic",
                }}
              >
                "To be Asia's most celebrated architect of intimate luxury
                living."
              </div>
              <p
                style={{
                  fontSize: ".9rem",
                  lineHeight: 1.95,
                  color: "rgba(255,255,255,.45)",
                  fontWeight: 300,
                }}
              >
                Every PVR project aspires to become a quiet landmark — a place
                where families create their most cherished memories, and where
                investors see decade-long returns.
              </p>
            </div>
            <div
              style={{
                background: `linear-gradient(135deg,rgba(200,169,126,.06),rgba(200,169,126,.12))`,
                border: `1px solid rgba(200,169,126,.25)`,
                padding: "48px 44px",
              }}
            >
              <div
                style={{
                  fontSize: ".65rem",
                  letterSpacing: ".28em",
                  textTransform: "uppercase",
                  color: C.clay,
                  marginBottom: 18,
                }}
              >
                ◉ Mission
              </div>
              <div
                className="cg"
                style={{
                  fontSize: "clamp(1.4rem,3vw,2rem)",
                  fontWeight: 400,
                  color: "#fff",
                  lineHeight: 1.4,
                  marginBottom: 20,
                  fontStyle: "italic",
                }}
              >
                "To design spaces that respect the earth and elevate the human
                spirit."
              </div>
              <p
                style={{
                  fontSize: ".9rem",
                  lineHeight: 1.95,
                  color: "rgba(255,255,255,.45)",
                  fontWeight: 300,
                }}
              >
                We combine natural materials, passive design, and
                community-first planning to create farmhouses and studios that
                are as sustainable as they are luxurious.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        style={{ background: C.cream, padding: "clamp(60px,8vw,100px) 0" }}
      >
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="sTag" style={{ marginBottom: 14 }}>
              Client Voices
            </div>
            <h2
              className="cg"
              style={{
                fontSize: "clamp(1.8rem,4vw,3rem)",
                fontWeight: 300,
                color: C.dark,
              }}
            >
              What They{" "}
              <em style={{ color: C.clay, fontStyle: "italic" }}>Say</em>
            </h2>
            <div className="vline" style={{ marginTop: 20 }} />
          </div>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                style={{
                  display: i === testiIdx ? "block" : "none",
                  animation: "fiu .7s ease forwards",
                  textAlign: "center",
                }}
              >
                <div
                  className="cg"
                  style={{
                    fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
                    fontWeight: 400,
                    color: C.charcoal,
                    lineHeight: 1.8,
                    fontStyle: "italic",
                    marginBottom: 36,
                  }}
                >
                  "{t.text}"
                </div>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    overflow: "hidden",
                    margin: "0 auto 14px",
                    border: `2px solid ${C.clay}`,
                  }}
                >
                  <img
                    src={t.img}
                    alt={t.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: ".9rem",
                    fontWeight: 600,
                    color: C.dark,
                    letterSpacing: ".04em",
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontSize: ".75rem",
                    color: C.clay,
                    marginTop: 4,
                    letterSpacing: ".08em",
                  }}
                >
                  {t.role}
                </div>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 10,
                marginTop: 36,
              }}
            >
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestiIdx(i)}
                  style={{
                    width: i === testiIdx ? 32 : 8,
                    height: 8,
                    borderRadius: 4,
                    border: "none",
                    cursor: "pointer",
                    background: i === testiIdx ? C.clay : C.bone,
                    transition: "all .3s",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" className="sec" style={{ background: C.bone }}>
        <div className="wrap">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 48,
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <div className="sTag" style={{ marginBottom: 12 }}>
                Insights
              </div>
              <h2
                className="cg"
                style={{
                  fontSize: "clamp(1.8rem,4vw,3rem)",
                  fontWeight: 300,
                  color: C.dark,
                }}
              >
                Stories &{" "}
                <em style={{ color: C.clay, fontStyle: "italic" }}>Insights</em>
              </h2>
            </div>
      
          </div>
          <div className="gBlog">
            {BLOGS.map((b, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                }}
                className="propCard"
              >
                <div style={{ height: 240, overflow: "hidden", flexShrink: 0 }}>
                  <img
                    src={b.img}
                    alt={b.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform .6s ease",
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: "24px 24px 28px",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      marginBottom: 12,
                    }}
                  >
                    <span
                      style={{
                        fontSize: ".62rem",
                        fontWeight: 700,
                        letterSpacing: ".14em",
                        textTransform: "uppercase",
                        color: C.clay,
                        background: `${C.clay}15`,
                        padding: "3px 10px",
                      }}
                    >
                      {b.tag}
                    </span>
                    <span style={{ fontSize: ".72rem", color: C.smoke }}>
                      {b.date}
                    </span>
                  </div>
                  <div
                    className="cg"
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 500,
                      color: C.dark,
                      lineHeight: 1.35,
                      marginBottom: 10,
                    }}
                  >
                    {b.title}
                  </div>
                  <p
                    style={{
                      fontSize: ".83rem",
                      color: C.smoke,
                      lineHeight: 1.85,
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="sec" style={{ background: C.dark }}>
        <div className="wrap">
          <div className="g2" style={{ gap: 80 }}>
            <div>
              <div className="sTag" style={{ marginBottom: 16 }}>
                Get In Touch
              </div>
              <h2
                className="cg"
                style={{
                  fontSize: "clamp(2rem,5vw,3.5rem)",
                  fontWeight: 300,
                  color: "#fff",
                  lineHeight: 1.1,
                  marginBottom: 8,
                }}
              >
                Start Your
                <br />
                <em style={{ color: C.clay, fontStyle: "italic" }}>
                  PVR Journey
                </em>
              </h2>
              <div
                style={{
                  width: 48,
                  height: 1.5,
                  background: C.clay,
                  marginBottom: 32,
                }}
              />
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 2,
                  color: "rgba(255,255,255,.45)",
                  marginBottom: 40,
                  fontWeight: 300,
                }}
              >
                Whether you're drawn to a compact studio retreat or a sprawling
                weekend farmhouse, our advisors will match you with the perfect
                PVR property.
              </p>
              {[
                { icon: "📞", t: "+91 9999999999" },
                { icon: "✉", t: "hello@pvrestate.in" },
                { icon: "📍", t: "Sector 63, Noida, UP 201301" },
                { icon: "🕐", t: "Mon–Sat: 9 AM – 6 PM" },
              ].map(({ icon, t }, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    marginBottom: 16,
                  }}
                >
                  <span style={{ fontSize: "1rem" }}>{icon}</span>
                  <span
                    style={{
                      fontSize: ".9rem",
                      color: "rgba(255,255,255,.6)",
                      fontWeight: 300,
                    }}
                  >
                    {t}
                  </span>
                </div>
              ))}
              <div
                style={{
                  marginTop: 32,
                  borderRadius: 0,
                  overflow: "hidden",
                  border: `1px solid rgba(200,169,126,.2)`,
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.3414880842183!2d77.43110949999999!3d28.589530600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ceff6ef2459c5%3A0x4cdf16a9ad1bd4ef!2sAU!5e0!3m2!1sen!2sin!4v1772027669158!5m2!1sen!2sin"
                  width="100%"
                  height="200"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  title="PVR Location"
                />
              </div>
            </div>
            {/* Form */}
            <div
              style={{
                background: "rgba(255,255,255,.04)",
                border: `1px solid rgba(200,169,126,.15)`,
                padding: "44px 40px",
              }}
            >
              <div
                className="cg"
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 400,
                  color: "#fff",
                  marginBottom: 6,
                }}
              >
                Send Us a Message
              </div>
              <p
                style={{
                  fontSize: ".78rem",
                  color: "rgba(255,255,255,.35)",
                  marginBottom: 28,
                  letterSpacing: ".04em",
                }}
              >
                Our team responds within 2 hours.
              </p>
              {[
                { label: "Full Name *", ph: "Your full name", type: "text" },
                { label: "Email *", ph: "you@email.com", type: "email" },
                { label: "Phone *", ph: "+91 00000 00000", type: "tel" },
              ].map(({ label, ph, type }) => (
                <div key={label} style={{ marginBottom: 14 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: ".68rem",
                      fontWeight: 600,
                      letterSpacing: ".14em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,.35)",
                      marginBottom: 6,
                    }}
                  >
                    {label}
                  </label>
                  <input
                    className="fInp"
                    type={type}
                    placeholder={ph}
                    style={{
                      background: "rgba(255,255,255,.05)",
                      border: `1.5px solid rgba(200,169,126,.2)`,
                      color: "#fff",
                    }}
                  />
                </div>
              ))}
              <div style={{ marginBottom: 14 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: ".68rem",
                    fontWeight: 600,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.35)",
                    marginBottom: 6,
                  }}
                >
                  Interest
                </label>
                <select
                  className="fInp"
                  style={{
                    background: "rgba(30,25,20,.95)",
                    border: `1.5px solid rgba(200,169,126,.2)`,
                    color: "rgba(255,255,255,.85)",
                    WebkitAppearance: "none",
                  }}
                >
                  {["Studio Apartment", "Luxury Farmhouse"].map((o) => (
                    <option
                      key={o}
                      style={{ background: "#1a1612", color: "#fff" }}
                    >
                      {o}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: ".68rem",
                    fontWeight: 600,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.35)",
                    marginBottom: 6,
                  }}
                >
                  Message
                </label>
                <textarea
                  className="fInp"
                  placeholder="Tell us your vision..."
                  style={{
                    background: "rgba(255,255,255,.05)",
                    border: `1.5px solid rgba(200,169,126,.2)`,
                    color: "#fff",
                  }}
                />
              </div>
              <button
                className="btnClay"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  padding: "15px",
                  fontSize: ".8rem",
                }}
                onClick={() =>
                  setPopup({
                    id: "thanks",
                    title: "Thank you!",
                    sub: "We'll call you within 2 hours.",
                  })
                }
              >
                Send Message →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#080604",
          padding: "clamp(48px,6vw,72px) 0 24px",
        }}
      >
        <div className="wrap">
          <div className="footGrid" style={{ marginBottom: 48 }}>
            <div>
              <div
                className="cn"
                style={{
                  fontSize: "1.8rem",
                  color: C.clay,
                  letterSpacing: ".18em",
                  marginBottom: 6,
                }}
              >
                PVR
              </div>
              <div
                style={{
                  fontSize: ".6rem",
                  letterSpacing: ".3em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.25)",
                  marginBottom: 20,
                }}
              >
                Real Estate · Noida
              </div>
              <p
                style={{
                  fontSize: ".83rem",
                  color: "rgba(255,255,255,.3)",
                  lineHeight: 1.9,
                  maxWidth: 260,
                  fontWeight: 300,
                }}
              >
                Crafting studios and farmhouses that stand as quiet testaments
                to exceptional living.
              </p>
              <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                {["f", "in", "tw", "yt"].map((s, i) => (
                  <a
                    key={i}
                    href="#"
                    style={{
                      width: 34,
                      height: 34,
                      border: `1px solid rgba(200,169,126,.25)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: C.clay,
                      fontSize: ".7rem",
                      fontWeight: 600,
                      letterSpacing: ".06em",
                      transition: "all .3s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = C.clay;
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = C.clay;
                    }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
            {[
              {
                title: "Properties",
                links: [
                  "Studio Apartments",
                  "Luxury Farmhouses",
                  "Eco Retreats",
                  "Weekend Villas",
                  "Commercial Spaces",
                ],
              },
              {
                title: "Contact",
                links: [
                  "+91 9999999999",
                  "hello@pvrestate.in",
                  "Sector 63, Noida",
                  "Mon–Sat 9am–6pm",
                ],
              },
            ].map((col, i) => (
              <div key={i}>
                <div
                  style={{
                    fontSize: ".65rem",
                    fontWeight: 600,
                    letterSpacing: ".24em",
                    textTransform: "uppercase",
                    color: C.clay,
                    marginBottom: 20,
                  }}
                >
                  {col.title}
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  {col.links.map((l, j) => (
                    <a
                      key={j}
                      href="#"
                      style={{
                        fontSize: ".83rem",
                        color: "rgba(255,255,255,.3)",
                        transition: "color .2s",
                        fontWeight: 300,
                      }}
                      onMouseEnter={(e) => (e.target.style.color = C.clayLight)}
                      onMouseLeave={(e) =>
                        (e.target.style.color = "rgba(255,255,255,.3)")
                      }
                    >
                      {l}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,.06)",
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <p style={{ fontSize: ".72rem", color: "rgba(255,255,255,.18)" }}>
              © 2026 PVR Real Estate. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: 20 }}>
              {["Privacy", "Terms", "RERA"].map((l, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    fontSize: ".72rem",
                    color: "rgba(255,255,255,.18)",
                    transition: "color .2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = C.clay)}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,.18)")
                  }
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}