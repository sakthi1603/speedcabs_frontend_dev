import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MarqueeStrip from '../components/MarqueeStrip';
import AnimatedSection from '../components/AnimatedSection';
import { STATS, SERVICES_DATA, FAQ } from '../data/content';
import { SEATER_OPTIONS, HOURLY_PACKAGES, calcHourlyPrice, calcTotal } from '../data/pricing';

function Particles() {
  const dots = Array.from({length:28},(_,i)=>({
    id:i, x:Math.random()*100, y:Math.random()*100,
    size:Math.random()*3+1, dur:Math.random()*6+4, delay:Math.random()*5,
  }));
  return (
    <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
      {dots.map(d=>(
        <div key={d.id} style={{
          position:'absolute', left:`${d.x}%`, top:`${d.y}%`,
          width:d.size, height:d.size, borderRadius:'50%', background:'rgba(255,214,0,0.35)',
          animation:`floatDot ${d.dur}s ease-in-out ${d.delay}s infinite alternate`,
        }}/>
      ))}
    </div>
  );
}

function QuickCalc() {
  const [seats, setSeats] = useState(4);
  const [pkg, setPkg]   = useState(0);
  const p   = HOURLY_PACKAGES[pkg];
  const base = calcHourlyPrice(p, seats);
  const { tax, total } = calcTotal(base);
  return (
    <div style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,214,0,0.22)',borderRadius:16,padding:'28px 28px 24px'}}>
      <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:2,marginBottom:20,color:'#FFD600'}}>QUICK FARE ESTIMATE</h3>
      <label style={{fontSize:12,color:'rgba(255,255,255,0.5)',letterSpacing:1,textTransform:'uppercase'}}>Seater</label>
      <select value={seats} onChange={e=>setSeats(+e.target.value)} style={selStyle}>
        {SEATER_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label} — {o.description}</option>)}
      </select>
      <label style={{fontSize:12,color:'rgba(255,255,255,0.5)',letterSpacing:1,textTransform:'uppercase',marginTop:14,display:'block'}}>Package</label>
      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:6,marginBottom:18}}>
        {HOURLY_PACKAGES.map((p2,i)=>(
          <button key={i} onClick={()=>setPkg(i)} style={{
            padding:'8px 14px',borderRadius:7,border:'1px solid',fontSize:12,fontWeight:600,cursor:'pointer',transition:'all 0.2s',
            background: pkg===i ? '#FFD600' : 'transparent',
            color:       pkg===i ? '#080808' : 'rgba(255,255,255,0.6)',
            borderColor: pkg===i ? '#FFD600' : 'rgba(255,255,255,0.15)',
          }}>{p2.label}</button>
        ))}
      </div>
      <div style={{background:'rgba(255,214,0,0.07)',borderRadius:10,padding:'16px 18px'}}>
        <Row label="Base Fare"  val={`₹${base.toLocaleString()}`} />
        <Row label="GST (5%)"   val={`₹${tax.toLocaleString()}`} />
        <div style={{borderTop:'1px solid rgba(255,214,0,0.2)',marginTop:10,paddingTop:10}}>
          <Row label="Total"    val={`₹${total.toLocaleString()}`} bold />
        </div>
      </div>
      <Link to="/book" style={{display:'block',textAlign:'center',marginTop:18,background:'#FFD600',color:'#080808',borderRadius:8,padding:'12px 0',fontWeight:700,fontSize:15,textDecoration:'none',animation:'blinkBtnHome 1.6s ease infinite'}}>
        Book This Ride →
      </Link>
    </div>
  );
}

function Row({label,val,bold=false}) {
  return <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
    <span style={{fontSize:13,color:'rgba(255,255,255,0.5)'}}>{label}</span>
    <span style={{fontSize:bold?16:13,fontWeight:bold?700:500,color:bold?'#FFD600':'#fff'}}>{val}</span>
  </div>;
}

const selStyle = {
  display:'block',width:'100%',marginTop:6,marginBottom:14,
  background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',
  borderRadius:8,padding:'11px 14px',color:'#fff',fontSize:14,outline:'none',cursor:'pointer',
};

function TypeWriter() {
  const words = ['OUTSTATION', 'LOCAL TRIPS', 'OWN USAGE', 'ACTING DRIVER'];
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    const target = words[idx];
    const speed  = del ? 50 : 100;
    const timer  = setTimeout(() => {
      if (!del && txt === target)      { setTimeout(()=>setDel(true), 1400); return; }
      if (del  && txt === '')          { setDel(false); setIdx(i=>(i+1)%words.length); return; }
      setTxt(t => del ? t.slice(0,-1) : target.slice(0, t.length+1));
    }, speed);
    return () => clearTimeout(timer);
  }, [txt, del, idx]); // eslint-disable-line

  return (
    <span style={{color:'#FFD600'}}>{txt}<span style={{animation:'blink 0.8s step-end infinite',borderRight:'3px solid #FFD600'}}>&nbsp;</span></span>
  );
}

export default function Home() {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      <style>{`
        @keyframes floatDot { from{opacity:0.2;transform:translateY(0)} to{opacity:0.8;transform:translateY(-20px)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes blinkBtnHome { 0%,100%{box-shadow:0 0 0 rgba(255,214,0,0)} 50%{box-shadow:0 0 18px 5px rgba(255,214,0,0.45)} }
        @keyframes carSlide { 0%{transform:translateX(-120%)} 100%{transform:translateX(120vw)} }
        .stat-card { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.09); border-radius:14px; padding:28px 24px; text-align:center; transition:all 0.3s; }
        .stat-card:hover { border-color:rgba(255,214,0,0.4); transform:translateY(-4px); background:rgba(255,214,0,0.06); }
        .service-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:32px 28px; transition:all 0.3s; cursor:pointer; }
        .service-card:hover { transform:translateY(-6px); }
        .faq-item { border:1px solid rgba(255,255,255,0.08); border-radius:10px; overflow:hidden; margin-bottom:12px; }
        .faq-q { padding:18px 22px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; font-weight:500; font-size:15px; background:rgba(255,255,255,0.03); transition:background 0.2s; }
        .faq-q:hover { background:rgba(255,214,0,0.06); }
        .faq-a { padding:0 22px; max-height:0; overflow:hidden; transition:max-height 0.4s ease, padding 0.3s; font-size:14px; color:rgba(255,255,255,0.55); line-height:1.7; }
        .faq-a.open { max-height:200px; padding:14px 22px 20px; }
      `}</style>

      {/* HERO */}
      <section style={{minHeight:'100vh',position:'relative',display:'flex',alignItems:'center',overflow:'hidden',
        background:'radial-gradient(ellipse 70% 55% at 65% 45%, rgba(255,214,0,0.09) 0%, transparent 65%), #080808'}}>
        <Particles />
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,214,0,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,214,0,0.035) 1px,transparent 1px)',backgroundSize:'55px 55px',pointerEvents:'none'}}/>
        <div style={{position:'absolute',right:'-3%',top:'50%',transform:'translateY(-50%)',fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(100px,18vw,260px)',color:'rgba(255,214,0,0.035)',letterSpacing:8,userSelect:'none',pointerEvents:'none',lineHeight:1}}>SPEED</div>
        <div style={{position:'absolute',bottom:80,left:0,fontSize:48,animation:'carSlide 8s linear infinite',pointerEvents:'none'}}>🚕</div>

        <div style={{padding:'120px 5% 80px',maxWidth:1400,margin:'0 auto',width:'100%',display:'grid',gridTemplateColumns:'1fr 420px',gap:64,alignItems:'center'}}>
          <div style={{animation:'fadeUp 0.9s ease both'}}>
            <div style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(255,214,0,0.1)',border:'1px solid rgba(255,214,0,0.28)',color:'#FFD600',fontSize:12,fontWeight:600,letterSpacing:2,textTransform:'uppercase',padding:'6px 16px',borderRadius:100,marginBottom:24}}>
              ⚡ Fast · Safe · Reliable
            </div>
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(52px,7.5vw,96px)',lineHeight:0.93,letterSpacing:3,marginBottom:28}}>
              YOUR RIDE,<br/>
              YOUR WAY —<br/>
              <TypeWriter />
            </h1>
            <p style={{fontSize:16,color:'rgba(255,255,255,0.55)',lineHeight:1.75,maxWidth:500,marginBottom:40}}>
              SpeedCabs delivers premium cab services across city and outstation routes. Transparent pricing with taxes &amp; tolls shown upfront. Book in seconds.
            </p>
            <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
              <Link to="/book" style={{background:'#FFD600',color:'#080808',padding:'14px 34px',borderRadius:7,fontWeight:700,fontSize:15,textDecoration:'none',animation:'blinkBtnHome 1.5s ease infinite',display:'inline-block'}}>
                ⚡ Book Now
              </Link>
              <Link to="/services" style={{background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.25)',padding:'13px 32px',borderRadius:7,fontWeight:500,fontSize:15,textDecoration:'none',display:'inline-block'}}>
                Our Services →
              </Link>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,marginTop:52}}>
              {STATS.map(s=>(
                <div key={s.label} className="stat-card">
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,color:'#FFD600',letterSpacing:1}}>{s.num}</div>
                  <div style={{fontSize:12,color:'rgba(255,255,255,0.45)',marginTop:3}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{animation:'fadeUp 0.9s ease 0.2s both'}}>
            <QuickCalc />
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {/* SERVICES PREVIEW */}
      <section style={{padding:'90px 5%',background:'#080808'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{textAlign:'center',marginBottom:52}}>
            <div style={{display:'inline-block',background:'rgba(255,214,0,0.1)',border:'1px solid rgba(255,214,0,0.25)',color:'#FFD600',fontSize:12,fontWeight:600,letterSpacing:2,textTransform:'uppercase',padding:'5px 16px',borderRadius:100,marginBottom:16}}>What We Offer</div>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(36px,5vw,60px)',letterSpacing:2}}>OUR <span style={{color:'#FFD600'}}>SERVICES</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:24}}>
            {SERVICES_DATA.map((s,i)=>(
              <AnimatedSection key={s.id} delay={i*0.1}>
                <div className="service-card" style={{borderColor:`${s.color}22`}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=s.color+'55';e.currentTarget.style.background=s.color+'0a';}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=s.color+'22';e.currentTarget.style.background='rgba(255,255,255,0.03)';}}>
                  <div style={{fontSize:44,marginBottom:16}}>{s.icon}</div>
                  <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,letterSpacing:1,color:s.color,marginBottom:10}}>{s.title}</h3>
                  <p style={{fontSize:14,color:'rgba(255,255,255,0.52)',lineHeight:1.7,marginBottom:18}}>{s.desc}</p>
                  <Link to="/services" style={{color:s.color,fontSize:13,fontWeight:600,textDecoration:'none'}}>Learn More →</Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{padding:'80px 5%',background:'#0c0c0c'}}>
        <div style={{maxWidth:820,margin:'0 auto'}}>
          <AnimatedSection style={{textAlign:'center',marginBottom:44}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,4vw,52px)',letterSpacing:2}}>FREQUENTLY ASKED <span style={{color:'#FFD600'}}>QUESTIONS</span></h2>
          </AnimatedSection>
          {FAQ.map((f,i)=>(
            <div key={i} className="faq-item">
              <div className="faq-q" onClick={()=>setFaqOpen(faqOpen===i?null:i)}>
                <span>{f.q}</span>
                <span style={{color:'#FFD600',fontSize:20,transform:faqOpen===i?'rotate(45deg)':'rotate(0)',transition:'transform 0.3s'}}>+</span>
              </div>
              <div className={`faq-a${faqOpen===i?' open':''}`}>{f.a}</div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
        @media(max-width:900px){
          section > div[style*="grid-template-columns: 1fr 420px"] { grid-template-columns:1fr !important; }
        }
        @media(max-width:600px){
          section > div > div[style*="grid-template-columns: repeat(4"] { grid-template-columns:repeat(2,1fr) !important; }
        }
      `}</style>
    </>
  );
}
