import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { path: '/',             label: 'Home' },
  { path: '/services',     label: 'Services' },
  { path: '/about',        label: 'About' },
  { path: '/testimonials', label: 'Testimonials' },
  { path: '/contact',      label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 9000;
          height: 70px; padding: 0 5%;
          display: flex; align-items: center; justify-content: space-between;
          transition: all 0.35s cubic-bezier(.4,0,.2,1);
          background: ${scrolled ? 'rgba(8,8,8,0.95)' : 'transparent'};
          backdrop-filter: ${scrolled ? 'blur(16px)' : 'none'};
          border-bottom: ${scrolled ? '1px solid rgba(255,214,0,0.15)' : 'none'};
        }
        .nav-logo { display:flex; align-items:center; gap:10px; text-decoration:none; }
        .nav-logo-icon {
          width:40px; height:40px; background:#FFD600; border-radius:8px;
          display:flex; align-items:center; justify-content:center; font-size:22px;
          box-shadow: 0 0 20px rgba(255,214,0,0.4);
        }
        .nav-logo-text {
          font-family:'Bebas Neue',sans-serif; font-size:26px; letter-spacing:3px; color:#fff;
        }
        .nav-logo-text span { color:#FFD600; }
        .nav-links { display:flex; gap:32px; align-items:center; }
        .nav-link {
          font-size:14px; font-weight:500; color:rgba(255,255,255,0.7);
          text-decoration:none; transition:color 0.2s; letter-spacing:0.3px; position:relative;
        }
        .nav-link::after {
          content:''; position:absolute; bottom:-4px; left:0; right:0; height:2px;
          background:#FFD600; transform:scaleX(0); transition:transform 0.25s;
        }
        .nav-link:hover, .nav-link.active { color:#FFD600; }
        .nav-link:hover::after, .nav-link.active::after { transform:scaleX(1); }
        .btn-book-now {
          background: #FFD600; color: #080808; border: none;
          padding: 11px 26px; border-radius: 6px; font-weight:700; font-size:14px;
          font-family:'DM Sans',sans-serif; cursor:pointer; letter-spacing:0.5px;
          animation: blinkGlow 1.4s ease-in-out infinite;
          text-decoration:none; display:inline-block;
        }
        @keyframes blinkGlow {
          0%,100% { box-shadow: 0 0 0 rgba(255,214,0,0); background:#FFD600; }
          50%      { box-shadow: 0 0 22px 6px rgba(255,214,0,0.55); background:#ffe033; }
        }
        .burger { display:none; flex-direction:column; gap:5px; cursor:pointer; background:none; border:none; padding:4px; }
        .burger span { width:26px; height:2px; background:#fff; border-radius:2px; transition:all 0.3s; display:block; }
        .mobile-menu {
          display:none; position:fixed; top:70px; left:0; right:0; background:rgba(8,8,8,0.98);
          backdrop-filter:blur(20px); border-bottom:1px solid rgba(255,214,0,0.2);
          flex-direction:column; padding:24px 5%; gap:20px; z-index:8999;
        }
        .mobile-menu.open { display:flex; animation:slideDown 0.3s ease; }
        .mobile-link { font-size:18px; font-weight:600; color:rgba(255,255,255,0.8); text-decoration:none; letter-spacing:1px; }
        .mobile-link.active, .mobile-link:hover { color:#FFD600; }
        @keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
        @media(max-width:800px){
          .nav-links { display:none; }
          .burger { display:flex; }
        }
      `}</style>
      <nav className="navbar">
        <Link to="/" className="nav-logo">
          <div className="nav-logo-icon">🚕</div>
          <span className="nav-logo-text">SPEED<span>CABS</span></span>
        </Link>
        <div className="nav-links">
          {NAV_LINKS.map(l => (
            <Link key={l.path} to={l.path} className={`nav-link${location.pathname===l.path?' active':''}`}>
              {l.label}
            </Link>
          ))}
          <Link to="/book" className="btn-book-now">⚡ Book Now</Link>
        </div>
        <button className="burger" onClick={() => setMenuOpen(o=>!o)} aria-label="menu">
          <span style={menuOpen?{transform:'rotate(45deg) translate(5px,5px)'}:{}} />
          <span style={menuOpen?{opacity:0}:{}} />
          <span style={menuOpen?{transform:'rotate(-45deg) translate(5px,-5px)'}:{}} />
        </button>
      </nav>
      <div className={`mobile-menu${menuOpen?' open':''}`}>
        {NAV_LINKS.map(l => (
          <Link key={l.path} to={l.path} className={`mobile-link${location.pathname===l.path?' active':''}`}>{l.label}</Link>
        ))}
        <Link to="/book" className="btn-book-now" style={{textAlign:'center',marginTop:8}}>⚡ Book Now</Link>
      </div>
    </>
  );
}
