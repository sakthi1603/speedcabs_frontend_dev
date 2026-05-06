import { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import MarqueeStrip from '../components/MarqueeStrip';

const inp = {
  display:'block', width:'100%', background:'rgba(255,255,255,0.06)',
  border:'1px solid rgba(255,255,255,0.1)', borderRadius:9, padding:'13px 16px',
  color:'#fff', fontSize:14, outline:'none', fontFamily:"'DM Sans',sans-serif",
  marginTop:7, transition:'border-color 0.2s',
};

function Field({label, children}) {
  return (
    <div style={{marginBottom:18}}>
      <label style={{fontSize:12,color:'rgba(255,255,255,0.45)',letterSpacing:1,textTransform:'uppercase'}}>{label}</label>
      {children}
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({name:'',phone:'',email:'',service:'',message:''});
  const handle = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const submit = e => { e.preventDefault(); setSent(true); };

  return (
    <>
      <style>{`
        .contact-hero { min-height:42vh; display:flex; align-items:flex-end; padding:120px 5% 60px;
          background:radial-gradient(ellipse 60% 70% at 50% 0%, rgba(183,148,244,0.1) 0%, transparent 65%), #080808; }
        .contact-info-item { display:flex; gap:18px; align-items:flex-start; margin-bottom:28px; }
        .contact-icon { width:46px;height:46px;background:rgba(255,214,0,0.1);border:1px solid rgba(255,214,0,0.2);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0; }
        .inp-focus:focus { border-color: rgba(255,214,0,0.5) !important; }
      `}</style>

      <div className="contact-hero">
        <div style={{maxWidth:1400,margin:'0 auto',width:'100%'}}>
          <div style={{display:'inline-block',background:'rgba(183,148,244,0.1)',border:'1px solid rgba(183,148,244,0.3)',color:'#B794F4',fontSize:12,fontWeight:600,letterSpacing:2,textTransform:'uppercase',padding:'5px 16px',borderRadius:100,marginBottom:16}}>Get In Touch</div>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(48px,7vw,90px)',letterSpacing:3,lineHeight:0.95}}>
            CONTACT <span style={{color:'#FFD600'}}>US</span>
          </h1>
        </div>
      </div>

      <MarqueeStrip bg="#B794F4" color="#080808" />

      <section style={{padding:'80px 5%',background:'#080808'}}>
        <div style={{maxWidth:1400,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'start'}}>
          <AnimatedSection>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(28px,3.5vw,46px)',letterSpacing:2,marginBottom:32}}>WE'RE <span style={{color:'#FFD600'}}>HERE</span> FOR YOU</h2>
            {[
              ['📞','Call Us','+91 98765 43210','Available 24 × 7'],
              ['📧','Email','hello@speedcabs.in','Reply within 2 hours'],
              ['📍','Head Office','42 MG Road, Chennai','Tamil Nadu, India'],
              ['🕐','Working Hours','24 × 7 × 365','Including all holidays'],
            ].map(([icon,label,val,sub])=>(
              <div key={label} className="contact-info-item">
                <div className="contact-icon">{icon}</div>
                <div>
                  <div style={{fontSize:12,color:'rgba(255,255,255,0.4)',marginBottom:4,letterSpacing:0.5}}>{label}</div>
                  <div style={{fontSize:16,fontWeight:600}}>{val}</div>
                  <div style={{fontSize:13,color:'rgba(255,255,255,0.45)',marginTop:2}}>{sub}</div>
                </div>
              </div>
            ))}
            <div style={{marginTop:32,background:'rgba(255,214,0,0.06)',border:'1px solid rgba(255,214,0,0.2)',borderRadius:14,padding:24}}>
              <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:1,marginBottom:12}}>QUICK DIAL</h3>
              <p style={{fontSize:13,color:'rgba(255,255,255,0.5)',marginBottom:16}}>For immediate bookings, call us directly:</p>
              <a href="tel:+919876543210" style={{display:'block',background:'#FFD600',color:'#080808',padding:'12px 0',borderRadius:8,fontWeight:700,fontSize:15,textDecoration:'none',textAlign:'center',animation:'blinkContactBtn 1.5s ease infinite'}}>
                📞 Call Now
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            {sent ? (
              <div style={{background:'rgba(0,212,170,0.08)',border:'1px solid rgba(0,212,170,0.3)',borderRadius:18,padding:48,textAlign:'center'}}>
                <div style={{fontSize:60,marginBottom:16}}>✅</div>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,letterSpacing:2,color:'#00D4AA',marginBottom:12}}>MESSAGE SENT!</h3>
                <p style={{color:'rgba(255,255,255,0.55)',fontSize:15}}>We'll get back to you within 2 hours. Thank you!</p>
                <button onClick={()=>setSent(false)} style={{marginTop:24,background:'#FFD600',color:'#080808',border:'none',padding:'12px 28px',borderRadius:8,fontWeight:700,cursor:'pointer',fontSize:14}}>Send Another</button>
              </div>
            ) : (
              <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:18,padding:36}}>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:2,marginBottom:28}}>SEND A MESSAGE</h3>
                <form onSubmit={submit}>
                  <Field label="Your Name">
                    <input className="inp-focus" name="name" required value={form.name} onChange={handle} placeholder="Ramesh Kumar" style={inp} />
                  </Field>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
                    <Field label="Phone">
                      <input className="inp-focus" name="phone" required value={form.phone} onChange={handle} placeholder="+91 98765..." style={inp} />
                    </Field>
                    <Field label="Email">
                      <input className="inp-focus" name="email" type="email" value={form.email} onChange={handle} placeholder="you@email.com" style={inp} />
                    </Field>
                  </div>
                  <Field label="Service Needed">
                    <select className="inp-focus" name="service" value={form.service} onChange={handle} style={{...inp,cursor:'pointer'}}>
                      <option value="">Select service...</option>
                      <option>Local Station</option>
                      <option>Outstation</option>
                      <option>Own Usage</option>
                      <option>Acting Driver</option>
                      <option>Group / Bus Booking</option>
                      <option>Corporate Account</option>
                    </select>
                  </Field>
                  <Field label="Message">
                    <textarea className="inp-focus" name="message" value={form.message} onChange={handle} rows={4} placeholder="Tell us about your trip..." style={{...inp,resize:'vertical'}} />
                  </Field>
                  <button type="submit" style={{width:'100%',background:'#FFD600',color:'#080808',border:'none',borderRadius:9,padding:'14px 0',fontWeight:700,fontSize:15,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",marginTop:4,animation:'blinkContactBtn 1.5s ease infinite'}}>
                    Send Message →
                  </button>
                </form>
              </div>
            )}
          </AnimatedSection>
        </div>
      </section>

      <style>{`
        @keyframes blinkContactBtn { 0%,100%{box-shadow:0 0 0 rgba(255,214,0,0)}50%{box-shadow:0 0 18px 5px rgba(255,214,0,0.4)} }
        @media(max-width:768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns:1fr !important; gap:40px !important; }
        }
      `}</style>
    </>
  );
}
