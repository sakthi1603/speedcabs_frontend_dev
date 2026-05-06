import AnimatedSection from '../components/AnimatedSection';
import MarqueeStrip from '../components/MarqueeStrip';
import { STATS, FLEET_DATA } from '../data/content';

const TEAM = [
  { name:'Rajesh Kumar',  role:'Founder & CEO',       emoji:'👨‍💼', bio:'15 years in logistics. Built SpeedCabs to redefine affordable premium travel.' },
  { name:'Anjali Menon',  role:'COO',                  emoji:'👩‍💼', bio:'Operations expert. Ensures every ride is on-time and every driver is verified.' },
  { name:'Dev Sharma',    role:'Head of Technology',   emoji:'👨‍💻', bio:'Ex-Googler. Powers our real-time tracking and intelligent fare engine.' },
  { name:'Preethi Nair',  role:'Customer Experience',  emoji:'👩‍💻', bio:'Makes sure your ride is not just a trip but a great experience.' },
];

const VALUES = [
  { icon:'🛡', title:'Safety First',        desc:'Every driver undergoes background verification, training, and monthly safety audits.' },
  { icon:'💡', title:'Transparent Pricing', desc:'Full fare breakdown before you book — base fare, GST, toll. No surprises.' },
  { icon:'⚡', title:'Speed & Reliability',  desc:'Strict punctuality standards. Late arrivals are tracked and penalized.' },
  { icon:'🌱', title:'Eco Commitment',      desc:'Transitioning 30% of fleet to CNG and EVs by 2026.' },
];

export default function About() {
  return (
    <>
      <style>{`
        .about-hero { min-height:44vh; display:flex; align-items:flex-end; padding:120px 5% 60px;
          background:radial-gradient(ellipse 60% 70% at 50% 0%, rgba(255,100,0,0.1) 0%, transparent 65%), #080808; }
        .team-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:28px; text-align:center; transition:all 0.3s; }
        .team-card:hover { border-color:rgba(255,214,0,0.4); transform:translateY(-5px); }
        .value-card { display:flex; gap:20px; align-items:flex-start; background:rgba(255,255,255,0.025); border:1px solid rgba(255,255,255,0.07); border-radius:14px; padding:24px; transition:all 0.3s; }
        .value-card:hover { border-color:rgba(255,214,0,0.3); background:rgba(255,214,0,0.03); }
      `}</style>

      <div className="about-hero">
        <div style={{maxWidth:1400,margin:'0 auto',width:'100%'}}>
          <div style={{display:'inline-block',background:'rgba(255,100,0,0.12)',border:'1px solid rgba(255,100,0,0.3)',color:'#FF6B35',fontSize:12,fontWeight:600,letterSpacing:2,textTransform:'uppercase',padding:'5px 16px',borderRadius:100,marginBottom:16}}>Our Story</div>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(48px,7vw,90px)',letterSpacing:3,lineHeight:0.95}}>
            WHO WE <span style={{color:'#FFD600'}}>ARE</span>
          </h1>
        </div>
      </div>

      <MarqueeStrip bg="#FF6B35" color="#fff" />

      <section style={{padding:'80px 5%',background:'#080808'}}>
        <div style={{maxWidth:1400,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center'}}>
          <AnimatedSection>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,4vw,52px)',letterSpacing:2,marginBottom:24}}>
              DRIVING <span style={{color:'#FFD600'}}>INDIA</span><br/>FORWARD
            </h2>
            <p style={{fontSize:15,color:'rgba(255,255,255,0.55)',lineHeight:1.8,marginBottom:20}}>
              Founded in 2018, SpeedCabs started with 5 cabs and one mission: to make reliable, transparent cab service accessible to everyone — from solo city commuters to wedding convoys of 500+ guests.
            </p>
            <p style={{fontSize:15,color:'rgba(255,255,255,0.55)',lineHeight:1.8,marginBottom:20}}>
              Today, with 200+ verified drivers and a fleet ranging from 4-seater sedans to 60-seater luxury coaches, we serve thousands of rides every day across Tamil Nadu and beyond.
            </p>
            <p style={{fontSize:15,color:'rgba(255,255,255,0.55)',lineHeight:1.8}}>
              Our pricing engine shows you <strong style={{color:'#fff'}}>base fare + GST + toll</strong> before you confirm. What you see is exactly what you pay.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
              {STATS.map(s=>(
                <div key={s.label} style={{background:'rgba(255,214,0,0.06)',border:'1px solid rgba(255,214,0,0.2)',borderRadius:14,padding:'32px 20px',textAlign:'center'}}>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:42,color:'#FFD600',letterSpacing:1}}>{s.num}</div>
                  <div style={{fontSize:13,color:'rgba(255,255,255,0.5)',marginTop:4}}>{s.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section style={{padding:'80px 5%',background:'#0c0c0c'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{marginBottom:44}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,4vw,52px)',letterSpacing:2}}>OUR <span style={{color:'#FFD600'}}>VALUES</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:20}}>
            {VALUES.map((v,i)=>(
              <AnimatedSection key={v.title} delay={i*0.1}>
                <div className="value-card">
                  <div style={{fontSize:36,flexShrink:0}}>{v.icon}</div>
                  <div>
                    <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:1,marginBottom:8}}>{v.title}</h3>
                    <p style={{fontSize:14,color:'rgba(255,255,255,0.5)',lineHeight:1.65}}>{v.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:'80px 5%',background:'#080808'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{textAlign:'center',marginBottom:48}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(32px,4vw,52px)',letterSpacing:2}}>MEET THE <span style={{color:'#FFD600'}}>TEAM</span></h2>
          </AnimatedSection>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:24}}>
            {TEAM.map((t,i)=>(
              <AnimatedSection key={t.name} delay={i*0.1}>
                <div className="team-card">
                  <div style={{fontSize:60,marginBottom:14}}>{t.emoji}</div>
                  <h3 style={{fontFamily:"'Syne',sans-serif",fontSize:17,fontWeight:700,marginBottom:5}}>{t.name}</h3>
                  <div style={{fontSize:12,color:'#FFD600',fontWeight:600,marginBottom:12,letterSpacing:0.5}}>{t.role}</div>
                  <p style={{fontSize:13,color:'rgba(255,255,255,0.45)',lineHeight:1.65}}>{t.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:'70px 5%',background:'#0c0c0c'}}>
        <div style={{maxWidth:1400,margin:'0 auto'}}>
          <AnimatedSection style={{textAlign:'center',marginBottom:40}}>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(28px,3.5vw,46px)',letterSpacing:2}}>OUR FLEET — <span style={{color:'#FFD600'}}>8 SIZES</span></h2>
          </AnimatedSection>
          <div style={{display:'flex',gap:12,flexWrap:'wrap',justifyContent:'center'}}>
            {FLEET_DATA.map(f=>(
              <div key={f.seats} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:12,padding:'14px 20px',textAlign:'center',minWidth:110,transition:'all 0.25s',cursor:'default'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='#FFD600';e.currentTarget.style.background='rgba(255,214,0,0.07)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.08)';e.currentTarget.style.background='rgba(255,255,255,0.04)';}}>
                <div style={{fontSize:30}}>{f.emoji}</div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:'#FFD600',marginTop:6}}>{f.seats} Seater</div>
                <div style={{fontSize:11,color:'rgba(255,255,255,0.4)',marginTop:2}}>{f.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns:1fr !important; gap:40px !important; }
        }
      `}</style>
    </>
  );
}
