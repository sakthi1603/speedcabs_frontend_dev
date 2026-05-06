import AnimatedSection from '../components/AnimatedSection';
import MarqueeStrip from '../components/MarqueeStrip';
import { SERVICES_DATA, FLEET_DATA } from '../data/content';
import { HOURLY_PACKAGES, SEATER_OPTIONS, OWN_USAGE, DRIVER_RATES, calcHourlyPrice, getSeaterMultiplier, TAX_RATE, TOLL_BASE } from '../data/pricing';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function SectionTag({children}) {
  return <div style={{display:'inline-block',background:'rgba(255,214,0,0.1)',border:'1px solid rgba(255,214,0,0.25)',color:'#FFD600',fontSize:12,fontWeight:600,letterSpacing:2,textTransform:'uppercase',padding:'5px 16px',borderRadius:100,marginBottom:16}}>{children}</div>;
}

function HourlyTable() {
  const [seats, setSeats] = useState(4);
  const mult = getSeaterMultiplier(seats);
  return (
    <div>
      <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:20,flexWrap:'wrap'}}>
        <span style={{fontSize:14,color:'rgba(255,255,255,0.55)'}}>Select seater:</span>
        <select value={seats} onChange={e=>setSeats(+e.target.value)} style={{background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.14)',borderRadius:8,padding:'9px 14px',color:'#fff',fontSize:14,outline:'none',cursor:'pointer'}}>
          {SEATER_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span style={{fontSize:12,color:'#FFD600'}}>Rate multiplier: {mult}×</span>
      </div>
      <div style={{overflowX:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:14}}>
          <thead>
            <tr style={{background:'rgba(255,214,0,0.08)'}}>
              {['Package','Km Limit','Base Fare','GST (5%)','Total'].map(h=>(
                <th key={h} style={{padding:'12px 16px',textAlign:'left',color:'#FFD600',fontWeight:600,borderBottom:'1px solid rgba(255,214,0,0.2)',whiteSpace:'nowrap'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURLY_PACKAGES.map((p,i)=>{
              const base = calcHourlyPrice(p, seats);
              const tax  = Math.round(base * TAX_RATE);
              return (
                <tr key={i} style={{borderBottom:'1px solid rgba(255,255,255,0.06)',transition:'background 0.2s'}}
                  onMouseEnter={e=>e.currentTarget.style.background='rgba(255,214,0,0.04)'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                  <td style={{padding:'14px 16px',fontWeight:600}}>{p.label}</td>
                  <td style={{padding:'14px 16px',color:'rgba(255,255,255,0.55)'}}>{p.km} km</td>
                  <td style={{padding:'14px 16px'}}>₹{base.toLocaleString()}</td>
                  <td style={{padding:'14px 16px',color:'rgba(255,255,255,0.55)'}}>₹{tax.toLocaleString()}</td>
                  <td style={{padding:'14px 16px',color:'#FFD600',fontWeight:700}}>₹{(base+tax).toLocaleString()}</td>
                </tr>
              );
            })}
            <tr style={{background:'rgba(255,100,0,0.06)',borderBottom:'1px solid rgba(255,255,255,0.06)'}}>
              <td style={{padding:'14px 16px',fontWeight:600}}>5+ Hours</td>
              <td style={{padding:'14px 16px',color:'rgba(255,255,255,0.55)'}}>Per km</td>
              <td style={{padding:'14px 16px',fontSize:13,color:'rgba(255,255,255,0.6)'}}>₹{Math.round(14*mult)}/km</td>
              <td style={{padding:'14px 16px',color:'rgba(255,255,255,0.55)'}}>+5%</td>
              <td style={{padding:'14px 16px',color:'#FF6B35',fontWeight:700}}>Calculated by km</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{fontSize:12,color:'rgba(255,255,255,0.35)',marginTop:12}}>* Outstation trips include ₹{TOLL_BASE} estimated toll (adjusted on actuals)</p>
    </div>
  );
}

export default function Services() {
  return (
    <>
      <style>{`
        .srv-hero { min-height:42vh; display:flex; align-items:flex-end; padding:120px 5% 60px;
          background: radial-gradient(ellipse 60% 70% at 50% 0%, rgba(255,214,0,0.12) 0%, transparent 70%), #080808; }
        .srv-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:32px 28px; transition:all 0.3s; }
        .srv-card:hover { border-color:rgba(255,214,0,0.35); transform:translateY(-4px); background:rgba(255,214,0,0.04); }
        .fleet-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); border-radius:14px; padding:22px; text-align:center; transition:all 0.25s; }
        .fleet-card:hover { border-color:#FFD600; transform:scale(1.03); }
        .box-section { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.07); border-radius:16px; padding:36px; margin-bottom:20px; }
      `}</style>

      <div className="srv-hero">
        <div style={{maxWidth:1400,margin:'0 auto',width:'100%'}}>
          <SectionTag>Our Services</SectionTag>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(48px,7vw,90px)',letterSpacing:3,lineHeight:0.95}}>
            ALL <span style={{color:'#FFD600'}}>SERVICES</span><br/>&amp; PRICING
          </h1>
        </div>
      </div>

      <MarqueeStrip />

      <section style={{padding:'80px 5%',background:'#080808'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{marginBottom:48}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,4vw,50px)',letterSpacing:2}}>WHAT WE <span style={{color:'#FFD600'}}>OFFER</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:24}}>
            {SERVICES_DATA.map((s,i)=>(
              <AnimatedSection key={s.id} delay={i*0.1}>
                <div className="srv-card">
                  <div style={{fontSize:48,marginBottom:16}}>{s.icon}</div>
                  <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:1,color:s.color,marginBottom:10}}>{s.title}</h3>
                  <p style={{fontSize:14,color:'rgba(255,255,255,0.52)',lineHeight:1.7,marginBottom:20}}>{s.desc}</p>
                  <Link to="/book" style={{background:s.color,color:'#080808',padding:'10px 22px',borderRadius:7,fontWeight:700,fontSize:13,textDecoration:'none',display:'inline-block'}}>Book Now →</Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:'80px 5%',background:'#0c0c0c'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{marginBottom:48}}>
            <SectionTag>Transparent Pricing</SectionTag>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,4vw,50px)',letterSpacing:2}}>HOURLY PACKAGES — <span style={{color:'#FFD600'}}>LOCAL STATION</span></h2>
            <p style={{color:'rgba(255,255,255,0.45)',marginTop:10,fontSize:14}}>Select your seater size below. All prices include 5% GST. Toll extra for outstation.</p>
          </AnimatedSection>
          <div className="box-section">
            <HourlyTable />
          </div>

          <AnimatedSection style={{marginTop:60,marginBottom:28}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(28px,3.5vw,44px)',letterSpacing:2}}>OWN USAGE <span style={{color:'#00D4AA'}}>PACKAGES</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:20}}>
            {OWN_USAGE.map((o,i)=>(
              <AnimatedSection key={i} delay={i*0.08}>
                <div className="srv-card" style={{textAlign:'center'}}>
                  <div style={{fontSize:36,marginBottom:12}}>🔑</div>
                  <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:1,marginBottom:8}}>{o.label}</h3>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,color:'#00D4AA'}}>₹{o.basePrice.toLocaleString()}</div>
                  <p style={{fontSize:12,color:'rgba(255,255,255,0.4)',marginTop:4}}>base (4-seater) + 5% GST</p>
                  <Link to="/book" style={{display:'block',marginTop:16,background:'#00D4AA',color:'#080808',padding:'9px 0',borderRadius:7,fontWeight:700,fontSize:13,textDecoration:'none'}}>Book →</Link>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection style={{marginTop:60,marginBottom:28}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(28px,3.5vw,44px)',letterSpacing:2}}>ACTING DRIVER <span style={{color:'#B794F4'}}>RATES</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:20}}>
            {DRIVER_RATES.map((d,i)=>(
              <AnimatedSection key={i} delay={i*0.08}>
                <div className="srv-card" style={{textAlign:'center'}}>
                  <div style={{fontSize:36,marginBottom:12}}>🧑‍✈️</div>
                  <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:1,marginBottom:8}}>{d.label}</h3>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,color:'#B794F4'}}>₹{d.basePrice.toLocaleString()}</div>
                  <p style={{fontSize:12,color:'rgba(255,255,255,0.4)',marginTop:4}}>+ 5% GST</p>
                  <Link to="/book" style={{display:'block',marginTop:16,background:'#B794F4',color:'#080808',padding:'9px 0',borderRadius:7,fontWeight:700,fontSize:13,textDecoration:'none'}}>Book →</Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:'80px 5%',background:'#080808'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{marginBottom:48}}>
            <SectionTag>Our Fleet</SectionTag>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,4vw,50px)',letterSpacing:2}}>CHOOSE YOUR <span style={{color:'#FFD600'}}>SEATER</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:18}}>
            {FLEET_DATA.map((f,i)=>(
              <AnimatedSection key={f.seats} delay={i*0.07}>
                <div className="fleet-card">
                  <div style={{fontSize:48,marginBottom:10}}>{f.emoji}</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:1,color:'#FFD600'}}>{f.seats} Seater</div>
                  <div style={{fontSize:13,fontWeight:600,marginTop:4}}>{f.name}</div>
                  <div style={{fontSize:12,color:'rgba(255,255,255,0.4)',marginTop:4}}>{f.examples}</div>
                  <div style={{marginTop:10,background:'rgba(255,214,0,0.1)',color:'#FFD600',fontSize:11,fontWeight:700,padding:'4px 10px',borderRadius:100,display:'inline-block'}}>×{f.multiplier} rate</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
