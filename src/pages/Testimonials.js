import { useState, useEffect } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import MarqueeStrip from '../components/MarqueeStrip';
import { TESTIMONIALS } from '../data/content';
import { Link } from 'react-router-dom';

function StarRating({n}) {
  return <span style={{color:'#FFD600',fontSize:16,letterSpacing:1}}>{'★'.repeat(n)}</span>;
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true);
      setTimeout(() => { setActive(a=>(a+1)%TESTIMONIALS.length); setAnimating(false); }, 300);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <>
      <style>{`
        .test-hero { min-height:42vh; display:flex; align-items:flex-end; padding:120px 5% 60px;
          background:radial-gradient(ellipse 60% 70% at 50% 0%, rgba(0,212,170,0.1) 0%, transparent 65%), #080808; }
        .test-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:28px; transition:all 0.3s; cursor:pointer; }
        .test-card:hover, .test-card.active { border-color:rgba(255,214,0,0.4); background:rgba(255,214,0,0.05); }
        .avatar { width:48px;height:48px;border-radius:50%;background:#FFD600;color:#080808;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;flex-shrink:0; }
        .featured-card {
          background:rgba(255,214,0,0.07);border:1px solid rgba(255,214,0,0.3);border-radius:20px;padding:40px 44px;transition:opacity 0.3s,transform 0.3s;
        }
        .featured-card.fade { opacity:0; transform:translateY(10px); }
        .dot { width:10px;height:10px;border-radius:50%;border:1.5px solid rgba(255,214,0,0.5);cursor:pointer;transition:all 0.2s; }
        .dot.active { background:#FFD600; border-color:#FFD600; }
      `}</style>

      <div className="test-hero">
        <div style={{maxWidth:1400,margin:'0 auto',width:'100%'}}>
          <div style={{display:'inline-block',background:'rgba(0,212,170,0.1)',border:'1px solid rgba(0,212,170,0.3)',color:'#00D4AA',fontSize:12,fontWeight:600,letterSpacing:2,textTransform:'uppercase',padding:'5px 16px',borderRadius:100,marginBottom:16}}>Social Proof</div>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(48px,7vw,90px)',letterSpacing:3,lineHeight:0.95}}>
            REAL <span style={{color:'#FFD600'}}>REVIEWS</span>
          </h1>
        </div>
      </div>

      <MarqueeStrip bg="#00D4AA" color="#080808" />

      <section style={{padding:'80px 5%',background:'#080808'}}>
        <div style={{maxWidth:860,margin:'0 auto'}}>
          <AnimatedSection>
            <div className={`featured-card${animating?' fade':''}`}>
              <div style={{fontSize:48,color:'rgba(255,214,0,0.3)',fontFamily:'Georgia,serif',lineHeight:1,marginBottom:16}}>"</div>
              <p style={{fontSize:'clamp(16px,2.5vw,22px)',lineHeight:1.65,color:'rgba(255,255,255,0.85)',marginBottom:28,fontStyle:'italic'}}>{t.text}</p>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:16}}>
                <div style={{display:'flex',alignItems:'center',gap:14}}>
                  <div className="avatar">{t.name.split(' ').map(n=>n[0]).join('')}</div>
                  <div>
                    <div style={{fontWeight:600,fontSize:16}}>{t.name}</div>
                    <div style={{fontSize:13,color:'rgba(255,255,255,0.45)'}}>{t.role} · {t.city}</div>
                  </div>
                </div>
                <StarRating n={t.rating} />
              </div>
            </div>
            <div style={{display:'flex',gap:10,justifyContent:'center',marginTop:24}}>
              {TESTIMONIALS.map((_,i)=>(
                <div key={i} className={`dot${active===i?' active':''}`} onClick={()=>setActive(i)} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section style={{padding:'60px 5% 90px',background:'#0c0c0c'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{marginBottom:40}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(28px,3.5vw,46px)',letterSpacing:2}}>ALL <span style={{color:'#FFD600'}}>REVIEWS</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:22}}>
            {TESTIMONIALS.map((r,i)=>(
              <AnimatedSection key={i} delay={i*0.09}>
                <div className={`test-card${active===i?' active':''}`} onClick={()=>setActive(i)}>
                  <StarRating n={r.rating} />
                  <p style={{fontSize:14,color:'rgba(255,255,255,0.65)',lineHeight:1.7,margin:'12px 0 18px',fontStyle:'italic'}}>"{r.text}"</p>
                  <div style={{display:'flex',alignItems:'center',gap:12}}>
                    <div className="avatar" style={{width:40,height:40,fontSize:13}}>{r.name.split(' ').map(n=>n[0]).join('')}</div>
                    <div>
                      <div style={{fontSize:14,fontWeight:600}}>{r.name}</div>
                      <div style={{fontSize:12,color:'rgba(255,255,255,0.4)'}}>{r.role} · {r.city}</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:'70px 5%',background:'linear-gradient(135deg,rgba(255,214,0,0.1) 0%,transparent 60%), #080808',textAlign:'center'}}>
        <AnimatedSection>
          <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,5vw,64px)',letterSpacing:3,marginBottom:20}}>JOIN 50,000+ <span style={{color:'#FFD600'}}>HAPPY RIDERS</span></h2>
          <p style={{color:'rgba(255,255,255,0.5)',marginBottom:32,fontSize:15}}>Experience the difference. Book your first ride today.</p>
          <Link to="/book" style={{background:'#FFD600',color:'#080808',padding:'15px 40px',borderRadius:8,fontWeight:700,fontSize:16,textDecoration:'none',display:'inline-block',animation:'blinkBtn 1.5s ease infinite'}}>
            ⚡ Book Now
          </Link>
        </AnimatedSection>
      </section>

      <style>{`@keyframes blinkBtn{0%,100%{box-shadow:0 0 0 rgba(255,214,0,0)}50%{box-shadow:0 0 20px 6px rgba(255,214,0,0.45)}}`}</style>
    </>
  );
}
