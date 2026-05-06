import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <>
      <style>{`
        .footer { background:#040404; border-top:1px solid rgba(255,214,0,0.12); padding:60px 5% 28px; }
        .footer-grid { display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:48px; margin-bottom:48px; }
        .footer-logo { display:flex; align-items:center; gap:10px; margin-bottom:18px; }
        .footer-logo-box { width:36px;height:36px;background:#FFD600;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:18px; }
        .footer-logo-text { font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:2px;color:#fff; }
        .footer-logo-text span { color:#FFD600; }
        .footer-desc { color:rgba(255,255,255,0.38); font-size:14px; line-height:1.7; max-width:280px; }
        .footer-heading { font-family:'Bebas Neue',sans-serif; letter-spacing:2px; font-size:15px; color:#FFD600; margin-bottom:18px; }
        .footer-link { display:block; font-size:14px; color:rgba(255,255,255,0.42); margin-bottom:11px; text-decoration:none; transition:color 0.2s; }
        .footer-link:hover { color:#FFD600; }
        .footer-bottom { border-top:1px solid rgba(255,255,255,0.06); padding-top:22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
        .footer-copy { color:rgba(255,255,255,0.28); font-size:13px; }
        .footer-socials { display:flex; gap:12px; }
        .social-btn { width:36px;height:36px;background:rgba(255,255,255,0.06);border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:15px;cursor:pointer;transition:background 0.2s;text-decoration:none;color:#fff; }
        .social-btn:hover { background:rgba(255,214,0,0.18); }
        @media(max-width:768px){
          .footer-grid { grid-template-columns:1fr 1fr; gap:32px; }
        }
        @media(max-width:480px){
          .footer-grid { grid-template-columns:1fr; }
        }
      `}</style>
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <div className="footer-logo-box">🚕</div>
              <span className="footer-logo-text">SPEED<span>CABS</span></span>
            </div>
            <p className="footer-desc">Trusted by 50,000+ riders. Fast, safe and reliable cab service with transparent pricing — no hidden fees, ever.</p>
            <div className="footer-socials" style={{marginTop:20}}>
              {['𝕏','f','in','▶'].map(i=>(
                <a key={i} href="#!" className="social-btn">{i}</a>
              ))}
            </div>
          </div>
          <div>
            <div className="footer-heading">Services</div>
            {['Local Station','Outstation','Own Usage','Acting Driver','Airport Transfer','Night Rides'].map(s=>(
              <Link key={s} to="/services" className="footer-link">{s}</Link>
            ))}
          </div>
          <div>
            <div className="footer-heading">Company</div>
            {['About Us','Our Fleet','Careers','Blog','Press','Partners'].map(s=>(
              <Link key={s} to="/about" className="footer-link">{s}</Link>
            ))}
          </div>
          <div>
            <div className="footer-heading">Contact</div>
            <p style={{color:'rgba(255,255,255,0.42)',fontSize:14,marginBottom:10}}>📞 +91 98765 43210</p>
            <p style={{color:'rgba(255,255,255,0.42)',fontSize:14,marginBottom:10}}>📧 hello@speedcabs.in</p>
            <p style={{color:'rgba(255,255,255,0.42)',fontSize:14,marginBottom:10}}>📍 42 MG Road, Chennai</p>
            <p style={{color:'rgba(255,255,255,0.42)',fontSize:14}}>🕐 24 × 7 × 365</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2025 SpeedCabs. All rights reserved.</span>
          <span className="footer-copy">Made with ⚡ in India</span>
        </div>
      </footer>
    </>
  );
}
