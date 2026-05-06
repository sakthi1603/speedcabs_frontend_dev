import { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import {
  SERVICE_TYPES, SEATER_OPTIONS, HOURLY_PACKAGES,
  OWN_USAGE, DRIVER_RATES,
  calcHourlyPrice, calcOutstationPrice, calcTotal,
  getSeaterMultiplier, TAX_RATE, TOLL_BASE, PER_KM_RATE
} from '../data/pricing';

const inp = {
  display:'block', width:'100%', background:'rgba(255,255,255,0.06)',
  border:'1px solid rgba(255,255,255,0.1)', borderRadius:9, padding:'13px 16px',
  color:'#fff', fontSize:14, outline:'none', fontFamily:"'DM Sans',sans-serif", marginTop:7,
};

function Label({children}) {
  return <label style={{fontSize:12,color:'rgba(255,255,255,0.45)',letterSpacing:1,textTransform:'uppercase'}}>{children}</label>;
}

function Field({label, children}) {
  return <div style={{marginBottom:18}}><Label>{label}</Label>{children}</div>;
}

function SummaryRow({label, val, bold, accent}) {
  return (
    <div style={{display:'flex',justifyContent:'space-between',marginBottom:bold?0:8,paddingTop:bold?12:0,borderTop:bold?'1px solid rgba(255,214,0,0.25)':undefined,marginTop:bold?10:0}}>
      <span style={{fontSize:bold?16:13,color:bold?'#fff':'rgba(255,255,255,0.5)',fontWeight:bold?600:400}}>{label}</span>
      <span style={{fontSize:bold?18:13,fontWeight:bold?700:500,color:accent||'#fff'}}>{val}</span>
    </div>
  );
}

export default function Book() {
  const [step, setStep]       = useState(1);
  const [service, setService] = useState('local');
  const [seats, setSeats]     = useState(4);
  const [pkgIdx, setPkgIdx]   = useState(0);
  const [km, setKm]           = useState(50);
  const [ownIdx, setOwnIdx]   = useState(0);
  const [drvIdx, setDrvIdx]   = useState(0);
  const [form, setForm]       = useState({name:'',phone:'',email:'',pickup:'',drop:'',date:'',time:''});
  const [booked, setBooked]   = useState(false);

  const handle = e => setForm(f=>({...f,[e.target.name]:e.target.value}));

  const mult = getSeaterMultiplier(seats);
  let base=0, includeToll=false;
  if (service==='local') {
    base = calcHourlyPrice(HOURLY_PACKAGES[pkgIdx], seats);
  } else if (service==='outstation') {
    base = calcOutstationPrice(km, seats);
    includeToll = true;
  } else if (service==='own') {
    base = Math.round(OWN_USAGE[ownIdx].basePrice * mult);
  } else if (service==='driver') {
    base = Math.round(DRIVER_RATES[drvIdx].basePrice * mult);
  }

  const { tax, toll, total } = calcTotal(base, includeToll);
  const nextStep = () => setStep(s=>s+1);
  const prevStep = () => setStep(s=>s-1);
  const submit   = () => setBooked(true);

  if (booked) return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#080808',padding:'80px 5%',flexDirection:'column',textAlign:'center'}}>
      <div style={{fontSize:80,marginBottom:24,animation:'bounceIn 0.6s ease'}}>✅</div>
      <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(40px,6vw,72px)',letterSpacing:3,color:'#FFD600',marginBottom:16}}>BOOKING CONFIRMED!</h1>
      <p style={{color:'rgba(255,255,255,0.55)',fontSize:16,maxWidth:440,lineHeight:1.7,marginBottom:12}}>
        Thank you, <strong style={{color:'#fff'}}>{form.name||'valued rider'}</strong>! Your ride has been booked.
      </p>
      <div style={{background:'rgba(255,214,0,0.07)',border:'1px solid rgba(255,214,0,0.25)',borderRadius:14,padding:'20px 32px',marginBottom:28}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:'#FFD600'}}>Total Paid: ₹{total.toLocaleString()}</div>
        <div style={{fontSize:13,color:'rgba(255,255,255,0.4)',marginTop:4}}>incl. 5% GST {includeToll?`+ ₹${TOLL_BASE} toll`:''}</div>
      </div>
      <p style={{color:'rgba(255,255,255,0.4)',fontSize:13}}>You'll receive a confirmation SMS at {form.phone||'your number'}. Driver details shared 30 mins before pickup.</p>
      <button onClick={()=>{setBooked(false);setStep(1);setForm({name:'',phone:'',email:'',pickup:'',drop:'',date:'',time:'',});}}
        style={{marginTop:28,background:'#FFD600',color:'#080808',border:'none',padding:'13px 32px',borderRadius:8,fontWeight:700,fontSize:15,cursor:'pointer'}}>
        Book Another Ride
      </button>
      <style>{`@keyframes bounceIn{0%{transform:scale(0.3);opacity:0}60%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}`}</style>
    </div>
  );

  return (
    <>
      <style>{`
        .book-hero { min-height:36vh; display:flex; align-items:flex-end; padding:110px 5% 48px;
          background:radial-gradient(ellipse 60% 70% at 50% 0%, rgba(255,214,0,0.12) 0%, transparent 65%), #080808; }
        .step-dot { width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;transition:all 0.3s; }
        .book-panel { background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:36px; }
        .summary-box { background:rgba(255,214,0,0.06);border:1px solid rgba(255,214,0,0.2);border-radius:14px;padding:24px; }
        @keyframes blinkBookBtn { 0%,100%{box-shadow:0 0 0 rgba(255,214,0,0)}50%{box-shadow:0 0 20px 6px rgba(255,214,0,0.45)} }
      `}</style>

      <div className="book-hero">
        <div style={{maxWidth:900,margin:'0 auto',width:'100%'}}>
          <div style={{display:'inline-block',background:'rgba(255,214,0,0.1)',border:'1px solid rgba(255,214,0,0.28)',color:'#FFD600',fontSize:12,fontWeight:600,letterSpacing:2,textTransform:'uppercase',padding:'5px 16px',borderRadius:100,marginBottom:16}}>Step-by-step</div>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(44px,6vw,80px)',letterSpacing:3,lineHeight:0.95}}>
            BOOK YOUR <span style={{color:'#FFD600'}}>RIDE</span>
          </h1>
        </div>
      </div>

      <section style={{padding:'48px 5% 100px',background:'#080808'}}>
        <div style={{maxWidth:900,margin:'0 auto'}}>
          {/* Steps indicator */}
          <div style={{display:'flex',alignItems:'center',gap:0,marginBottom:44,justifyContent:'center'}}>
            {['Service','Seater','Details','Confirm'].map((s,i)=>{
              const n=i+1; const done=step>n; const curr=step===n;
              return (
                <div key={s} style={{display:'flex',alignItems:'center'}}>
                  <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
                    <div className="step-dot" style={{
                      background: done?'#FFD600':curr?'rgba(255,214,0,0.2)':'rgba(255,255,255,0.06)',
                      color: done?'#080808':curr?'#FFD600':'rgba(255,255,255,0.35)',
                      border: `2px solid ${done||curr?'#FFD600':'rgba(255,255,255,0.1)'}`,
                    }}>{done?'✓':n}</div>
                    <span style={{fontSize:11,color:curr?'#FFD600':'rgba(255,255,255,0.35)',fontWeight:curr?600:400,letterSpacing:0.5}}>{s}</span>
                  </div>
                  {i<3 && <div style={{width:60,height:2,background:step>n?'#FFD600':'rgba(255,255,255,0.08)',margin:'0 4px',marginBottom:20,transition:'background 0.3s'}}/>}
                </div>
              );
            })}
          </div>

          {/* STEP 1 */}
          {step===1 && (
            <AnimatedSection>
              <div className="book-panel">
                <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:2,marginBottom:24,color:'#FFD600'}}>SELECT SERVICE TYPE</h2>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16}}>
                  {SERVICE_TYPES.map(s=>(
                    <div key={s.id} onClick={()=>setService(s.id)} style={{
                      background: service===s.id?'rgba(255,214,0,0.1)':'rgba(255,255,255,0.03)',
                      border:`2px solid ${service===s.id?'#FFD600':'rgba(255,255,255,0.08)'}`,
                      borderRadius:12, padding:'22px 16px', textAlign:'center', cursor:'pointer', transition:'all 0.2s',
                    }}>
                      <div style={{fontSize:40,marginBottom:10}}>{s.emoji}</div>
                      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:1,color:service===s.id?'#FFD600':'#fff'}}>{s.label}</div>
                      <div style={{fontSize:12,color:'rgba(255,255,255,0.4)',marginTop:6,lineHeight:1.4}}>{s.desc}</div>
                    </div>
                  ))}
                </div>

                {service==='local' && (
                  <div style={{marginTop:32}}>
                    <Label>Select Package</Label>
                    <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:8}}>
                      {HOURLY_PACKAGES.map((p,i)=>(
                        <button key={i} onClick={()=>setPkgIdx(i)} style={{
                          padding:'10px 18px',borderRadius:8,border:'1px solid',fontSize:13,fontWeight:600,cursor:'pointer',transition:'all 0.2s',fontFamily:"'DM Sans',sans-serif",
                          background:pkgIdx===i?'#FFD600':'transparent',
                          color:pkgIdx===i?'#080808':'rgba(255,255,255,0.6)',
                          borderColor:pkgIdx===i?'#FFD600':'rgba(255,255,255,0.15)',
                        }}>{p.label}</button>
                      ))}
                    </div>
                  </div>
                )}

                {service==='outstation' && (
                  <div style={{marginTop:32}}>
                    <Label>Approximate Distance (km)</Label>
                    <div style={{marginTop:10,display:'flex',alignItems:'center',gap:16}}>
                      <input type="range" min="20" max="1000" step="10" value={km} onChange={e=>setKm(+e.target.value)}
                        style={{flex:1,accentColor:'#FFD600'}} />
                      <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:'#FFD600',minWidth:70}}>{km} km</span>
                    </div>
                    <p style={{fontSize:12,color:'rgba(255,255,255,0.35)',marginTop:6}}>Estimated toll ₹{TOLL_BASE} charged at actuals.</p>
                  </div>
                )}

                {service==='own' && (
                  <div style={{marginTop:32}}>
                    <Label>Select Package</Label>
                    <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:8}}>
                      {OWN_USAGE.map((o,i)=>(
                        <button key={i} onClick={()=>setOwnIdx(i)} style={{
                          padding:'10px 20px',borderRadius:8,border:'1px solid',fontSize:13,fontWeight:600,cursor:'pointer',transition:'all 0.2s',fontFamily:"'DM Sans',sans-serif",
                          background:ownIdx===i?'#00D4AA':'transparent',
                          color:ownIdx===i?'#080808':'rgba(255,255,255,0.6)',
                          borderColor:ownIdx===i?'#00D4AA':'rgba(255,255,255,0.15)',
                        }}>{o.label}</button>
                      ))}
                    </div>
                  </div>
                )}

                {service==='driver' && (
                  <div style={{marginTop:32}}>
                    <Label>Select Rate</Label>
                    <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:8}}>
                      {DRIVER_RATES.map((d,i)=>(
                        <button key={i} onClick={()=>setDrvIdx(i)} style={{
                          padding:'10px 20px',borderRadius:8,border:'1px solid',fontSize:13,fontWeight:600,cursor:'pointer',transition:'all 0.2s',fontFamily:"'DM Sans',sans-serif",
                          background:drvIdx===i?'#B794F4':'transparent',
                          color:drvIdx===i?'#080808':'rgba(255,255,255,0.6)',
                          borderColor:drvIdx===i?'#B794F4':'rgba(255,255,255,0.15)',
                        }}>{d.label}</button>
                      ))}
                    </div>
                  </div>
                )}

                <button onClick={nextStep} style={{marginTop:28,background:'#FFD600',color:'#080808',border:'none',padding:'13px 36px',borderRadius:9,fontWeight:700,fontSize:15,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",animation:'blinkBookBtn 1.5s ease infinite'}}>
                  Next: Choose Seater →
                </button>
              </div>
            </AnimatedSection>
          )}

          {/* STEP 2 */}
          {step===2 && (
            <AnimatedSection>
              <div className="book-panel">
                <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:2,marginBottom:8,color:'#FFD600'}}>SELECT SEATER SIZE</h2>
                <p style={{color:'rgba(255,255,255,0.4)',fontSize:14,marginBottom:24}}>Larger seaters have a rate multiplier applied to the base fare.</p>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:14}}>
                  {SEATER_OPTIONS.map(o=>(
                    <div key={o.value} onClick={()=>setSeats(o.value)} style={{
                      background: seats===o.value?'rgba(255,214,0,0.12)':'rgba(255,255,255,0.03)',
                      border:`2px solid ${seats===o.value?'#FFD600':'rgba(255,255,255,0.08)'}`,
                      borderRadius:12, padding:'18px 14px', textAlign:'center', cursor:'pointer', transition:'all 0.2s',
                    }}>
                      <div style={{fontSize:32}}>{o.emoji}</div>
                      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:1,color:seats===o.value?'#FFD600':'#fff',marginTop:6}}>{o.label}</div>
                      <div style={{fontSize:11,color:'rgba(255,255,255,0.4)',marginTop:3}}>{o.description}</div>
                      <div style={{marginTop:8,fontSize:12,fontWeight:700,color:seats===o.value?'#FFD600':'rgba(255,255,255,0.35)'}}>×{o.multiplier}</div>
                    </div>
                  ))}
                </div>
                <div className="summary-box" style={{marginTop:28}}>
                  <div style={{fontSize:13,color:'rgba(255,255,255,0.5)',marginBottom:6}}>Estimated fare:</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,color:'#FFD600'}}>₹{total.toLocaleString()}</div>
                  <div style={{fontSize:12,color:'rgba(255,255,255,0.35)',marginTop:4}}>incl. 5% GST {includeToll?`+ ₹${TOLL_BASE} toll est.`:''}</div>
                </div>
                <div style={{display:'flex',gap:14,marginTop:24}}>
                  <button onClick={prevStep} style={{background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.2)',padding:'12px 28px',borderRadius:9,fontWeight:600,fontSize:14,cursor:'pointer',fontFamily:"'DM Sans',sans-serif"}}>← Back</button>
                  <button onClick={nextStep} style={{background:'#FFD600',color:'#080808',border:'none',padding:'13px 36px',borderRadius:9,fontWeight:700,fontSize:15,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",animation:'blinkBookBtn 1.5s ease infinite'}}>
                    Next: Your Details →
                  </button>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* STEP 3 */}
          {step===3 && (
            <AnimatedSection>
              <div className="book-panel">
                <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:2,marginBottom:24,color:'#FFD600'}}>YOUR TRIP DETAILS</h2>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
                  <Field label="Your Name">
                    <input name="name" required value={form.name} onChange={handle} placeholder="Ramesh Kumar" style={inp} />
                  </Field>
                  <Field label="Phone Number">
                    <input name="phone" required value={form.phone} onChange={handle} placeholder="+91 98765 43210" style={inp} />
                  </Field>
                  <Field label="Email (optional)">
                    <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@email.com" style={inp} />
                  </Field>
                  <Field label="Pickup Date">
                    <input name="date" type="date" required value={form.date} onChange={handle} style={inp} />
                  </Field>
                  <Field label="Pickup Time">
                    <input name="time" type="time" required value={form.time} onChange={handle} style={inp} />
                  </Field>
                  <div/>
                </div>
                <Field label="Pickup Location">
                  <input name="pickup" required value={form.pickup} onChange={handle} placeholder="Enter pickup address" style={inp} />
                </Field>
                {(service==='outstation'||service==='local') && (
                  <Field label="Drop Location">
                    <input name="drop" value={form.drop} onChange={handle} placeholder="Enter drop address" style={inp} />
                  </Field>
                )}
                <div style={{display:'flex',gap:14,marginTop:8}}>
                  <button onClick={prevStep} style={{background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.2)',padding:'12px 28px',borderRadius:9,fontWeight:600,fontSize:14,cursor:'pointer',fontFamily:"'DM Sans',sans-serif"}}>← Back</button>
                  <button onClick={nextStep} style={{background:'#FFD600',color:'#080808',border:'none',padding:'13px 36px',borderRadius:9,fontWeight:700,fontSize:15,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",animation:'blinkBookBtn 1.5s ease infinite'}}>
                    Review & Confirm →
                  </button>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* STEP 4 */}
          {step===4 && (
            <AnimatedSection>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:28}}>
                <div className="book-panel">
                  <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,letterSpacing:2,marginBottom:20,color:'#FFD600'}}>TRIP SUMMARY</h2>
                  {[
                    ['Service',  SERVICE_TYPES.find(s=>s.id===service)?.label],
                    ['Seater',   SEATER_OPTIONS.find(s=>s.value===seats)?.label],
                    ['Name',     form.name||'—'],
                    ['Phone',    form.phone||'—'],
                    ['Date',     form.date||'—'],
                    ['Time',     form.time||'—'],
                    ['Pickup',   form.pickup||'—'],
                    form.drop?['Drop', form.drop]:null,
                  ].filter(Boolean).map(([k,v])=>(
                    <div key={k} style={{display:'flex',justifyContent:'space-between',borderBottom:'1px solid rgba(255,255,255,0.05)',padding:'10px 0',fontSize:14}}>
                      <span style={{color:'rgba(255,255,255,0.45)'}}>{k}</span>
                      <span style={{fontWeight:500,textAlign:'right',maxWidth:200}}>{v}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="summary-box" style={{marginBottom:20}}>
                    <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:2,marginBottom:18,color:'#FFD600'}}>FARE BREAKDOWN</h3>
                    <SummaryRow label="Base Fare"  val={`₹${base.toLocaleString()}`} />
                    <SummaryRow label="GST (5%)"   val={`₹${tax.toLocaleString()}`} />
                    {includeToll && <SummaryRow label="Toll (est.)" val={`₹${toll.toLocaleString()}`} />}
                    <SummaryRow label="Total"  val={`₹${total.toLocaleString()}`} bold accent="#FFD600" />
                    <p style={{fontSize:11,color:'rgba(255,255,255,0.3)',marginTop:14,lineHeight:1.5}}>* Toll adjusted to actuals post-trip. Extra km billed at ₹{Math.round(PER_KM_RATE*mult)}/km.</p>
                  </div>
                  <div style={{display:'flex',flexDirection:'column',gap:12}}>
                    <button onClick={submit} style={{background:'#FFD600',color:'#080808',border:'none',borderRadius:10,padding:'15px 0',fontWeight:700,fontSize:16,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",animation:'blinkBookBtn 1.5s ease infinite',width:'100%'}}>
                      ✅ Confirm Booking — ₹{total.toLocaleString()}
                    </button>
                    <button onClick={prevStep} style={{background:'transparent',color:'rgba(255,255,255,0.5)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:10,padding:'12px 0',fontWeight:500,fontSize:14,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",width:'100%'}}>
                      ← Edit Details
                    </button>
                  </div>
                </div>
              </div>
              <style>{`
                @media(max-width:700px){
                  section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns:1fr !important; }
                }
              `}</style>
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  );
}
