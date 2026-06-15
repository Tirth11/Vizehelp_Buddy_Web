import React, { useState, useEffect, useCallback } from 'react';
import {
  Shield, User, MapPin, Briefcase, Wallet, Bell, Clock, LogOut,
  ChevronRight, Camera, Phone, ArrowRight, HelpCircle, Activity,
  Power, Check, Star, TrendingUp, Zap, ChevronLeft, BarChart2,
  MessageSquare, AlertCircle, CheckCircle, Info, Lock, FileText,
  Home, List, Search, Calendar, Settings, X
} from 'lucide-react';

// =====================================================
// CONSTANTS & MOCKS
// =====================================================
const OB_STEPS = [
  { id:'terms',       label:'Terms & Consent',    sub:'Legal agreements' },
  { id:'profile',     label:'Basic Profile',       sub:'Personal details' },
  { id:'address',     label:'USA Address',         sub:'Location & service area' },
  { id:'identity',    label:'Identity Docs',       sub:'Government ID upload' },
  { id:'background',  label:'Background Check',    sub:'FCRA authorization' },
  { id:'tax',         label:'Tax Info (W-9)',       sub:'IRS tax details' },
  { id:'payout',      label:'Payout Setup',        sub:'Bank direct deposit' },
  { id:'emergency',   label:'Emergency Contact',   sub:'Safety escalation' },
  { id:'availability',label:'Availability',        sub:'Working hours' },
  { id:'services',    label:'Service Preferences', sub:'Buddy service types' },
  { id:'review',      label:'Review & Submit',     sub:'Final submission' },
];
const OB_IDS = OB_STEPS.map(s => s.id);

const JOBS = [
  { id:'JOB-2001', type:'EV Charging',      customer:'Sarah Miller',  phone:'+1(214)555-0187', loc:'2100 McKinney Ave, Dallas TX 75201',   area:'Uptown Dallas',    dist:'2.1 mi', earn:45, dur:'45 min', status:'new',         sla:'10:30 AM', date:'Jun 7, 2026',  instr:'Tesla Model Y Level-2. Space #14. Code 4521.',              pay:'Stripe Credit Card',   images:[] },
  { id:'JOB-2002', type:'Parking Assist',   customer:'James Richards', phone:'+1(972)555-0245', loc:'500 Commerce St, Dallas TX 75202',     area:'Downtown Dallas',  dist:'3.4 mi', earn:35, dur:'30 min', status:'new',         sla:'2:00 PM',  date:'Jun 7, 2026',  instr:'Corporate event valet. Main foyer. Formal attire.',         pay:'Enterprise Contract',  images:[] },
  { id:'JOB-2003', type:'Shop Buddy',       customer:'Anna Williams', phone:'+1(214)555-0390', loc:'8687 N Central Expy, Dallas TX 75225', area:'North Dallas',     dist:'4.2 mi', earn:28, dur:'40 min', status:'new',         sla:'3:00 PM',  date:'Jun 7, 2026',  instr:'Grocery pickup from Whole Foods. List provided in app.',    pay:'In-App Wallet',        images:[] },
  { id:'JOB-1005', type:'Home Cleaning',    customer:'Emily K.',       phone:'+1(469)555-0312', loc:'1800 Main St, Dallas TX 75201',        area:'Deep Ellum',       dist:'1.8 mi', earn:85, dur:'2 hrs',  status:'completed',   sla:'9:00 AM',  date:'Jun 6, 2026',  completedAt:'11:15 AM', rating:5, pay:'In-App Wallet' },
  { id:'JOB-1004', type:'Parcel Delivery',  customer:'Robert P.',      phone:'+1(214)555-0089', loc:'8687 N Central Expy, Dallas TX',       area:'North Dallas',     dist:'5.2 mi', earn:30, dur:'1 hr',   status:'cancelled',   date:'Jun 6, 2026', cancelReason:'Customer unavailable', pay:'In-App Wallet' },
  { id:'JOB-1003', type:'EV Charging',      customer:'David L.',       phone:'+1(214)555-0412', loc:'2500 Ross Ave, Dallas TX',             area:'Greenville Ave',   dist:'1.2 mi', earn:25, dur:'40 min', status:'rejected',    date:'Jun 5, 2026', rejectReason:'Too far from home area', pay:'Stripe Instant' },
  { id:'JOB-1002', type:'EV Charging',      customer:'Linda K.',       phone:'+1(972)555-0591', loc:'3000 Turtle Creek Blvd, Dallas TX',    area:'Oak Lawn',         dist:'3.1 mi', earn:50, dur:'50 min', status:'issueRaised', date:'Jun 4, 2026', issueDesc:'Charging unit malfunction — awaiting admin verification.', pay:'Enterprise Contract' },
  { id:'JOB-1001', type:'Senior Care',      customer:'Margaret T.',    phone:'+1(214)555-0733', loc:'1400 Elm St, Dallas TX 75202',         area:'Downtown Dallas',  dist:'2.8 mi', earn:60, dur:'1.5 hrs',status:'completed',   date:'Jun 4, 2026', completedAt:'9:34 AM', rating:4, pay:'In-App Wallet' },
];

const NOTIFS = [
  { id:1, title:'Job Dispatched',    body:'JOB-2001 assigned. Accept within 30 seconds.',                    time:'2 min ago',   type:'job',    read:false },
  { id:2, title:'Document Approved', body:'Background check verified successfully.',                         time:'1 hr ago',    type:'system', read:false },
  { id:3, title:'Payout Processed',  body:'$420.00 transferred to Chase Bank ending 7823.',                  time:'1 day ago',   type:'payout', read:true  },
  { id:4, title:'Profile Approved',  body:'Buddy profile approved by ABC Home Services.',                    time:'3 days ago',  type:'system', read:true  },
  { id:5, title:'New Job Available', body:'EV Charging job in Uptown Dallas — $45, 2.1 mi away.',           time:'4 days ago',  type:'job',    read:true  },
];

// =====================================================
// MAIN APP
// =====================================================
export default function App() {
  // ── routing ──
  const [screen, setScreen] = useState('login'); // invite|login|otp|suspended|rejection|onboarding|pending|dashboard
  const [step,   setStep  ] = useState('terms');
  const [tab,    setTab   ] = useState('home');

  // ── simulator ──
  const [simStatus, setSimStatus] = useState('new');
  const [inviteFlow,setInviteFlow] = useState(true);

  // ── auth ──
  const [inviteId, setInviteId] = useState('ABC123');
  const [phone,    setPhone   ] = useState('');
  const [otp,      setOtp     ] = useState('');

  // ── forms ──
  const [pf, setPf] = useState({ firstName:'Marcus', middleName:'', lastName:'Johnson', email:'marcus.j@vizehelp.com', dob:'1995-03-15', lang:'English' });
  const [af, setAf] = useState({ street:'4521 Oak Lawn Ave', apt:'Suite 200', city:'Dallas', state:'TX', zip:'75219', area:'Uptown Dallas', miles:'25' });
  const [idf,setIdf] = useState({ type:"Driver's License", front:false, back:false, selfie:false, expiry:'12/31/2029', istate:'TX' });
  const [bgOk, setBgOk] = useState(false);
  const [tf, setTf] = useState({ class:'Individual / Sole Proprietor', name:'Marcus Johnson', biz:'', tin:'', addr:'4521 Oak Lawn Ave, Dallas TX 75219', cert:false });
  const [payf,setPayf] = useState({ holder:'Marcus Johnson', bank:'Chase Bank U.S.', routing:'', account:'', confirm:'', type:'Checking', debit:'' });
  const [emf, setEmf ] = useState({ name:'Sarah Johnson', rel:'Spouse', phone:'+1(512)555-0814', email:'sarah.j@example.com' });
  const [avf, setAvf ] = useState({ days:['Mon','Tue','Wed','Thu','Fri'], start:'08:00', end:'17:00', brk:'12:00–13:00', instant:true, sched:true });
  const [svcs,setSvcs] = useState(['ev','clean','parking']);

  // ── dashboard ──
  const [online,   setOnline  ] = useState(false);
  const [histTab,  setHistTab ] = useState('All');
  const [jobs,     setJobs    ] = useState(JOBS);
  const [notifs,   setNotifs  ] = useState(NOTIFS);
  const [ticket,   setTicket  ] = useState({ cat:'Customer not available', id:'', desc:'', done:false });
  const [earnings, setEarnings] = useState({ today:125, week:680, month:2850, total:8420, pending:420, paid:8000, tips:180, bonus:95, deduct:25, count:42 });

  // ── active job ──
  const [aJob,  setAJob  ] = useState(null);
  const [jStep, setJStep ] = useState(null); // dispatched|accepted|onway|arrived|otp|started|waiting
  const [otpV,  setOtpV  ] = useState('');
  const [otpE,  setOtpE  ] = useState('');
  const [proof, setProof ] = useState({ before:false, after:false, notes:'', sig:'' });
  const [cl,    setCl    ] = useState({ loc:false, check:false, assist:false, photo:false, notes:false });
  
  // ── modals ──
  const [showDecline, setShowDecline] = useState(false);
  const [declineReason, setDeclineReason] = useState('');
  const [showSafety, setShowSafety] = useState(false);
  const [showOffline, setShowOffline] = useState(false);
  const [offlineReason, setOfflineReason] = useState('');

  const unread = notifs.filter(n=>!n.read).length;

  const verifyOtp = () => {
    if(otp.length < 4){ alert('Enter a 4-digit OTP code.'); return; }
    if(simStatus==='new')       { setStep('terms'); setScreen('onboarding'); }
    else if(simStatus==='review')    setScreen('pending');
    else if(simStatus==='approved')  { setScreen('dashboard'); setTab('home'); setOnline(true); }
    else if(simStatus==='rejected')  setScreen('rejection');
    else if(simStatus==='resubmit')  setScreen('rejection');
    else if(simStatus==='suspended') setScreen('suspended');
  };

  const dispatchJob = useCallback(() => {
    const j = { id:'JOB-9001', type:'EV Buddy (Charging)', customer:'Sarah Miller', phone:'+1(214)555-0187', loc:'2100 McKinney Ave, Dallas TX 75201', area:'Uptown Dallas', dist:'2.1 mi', earn:45, dur:'45 min', sla:'10:30 AM', date:'Jun 7, 2026', instr:'Tesla Model Y – Level-2 charge. Space #14. Access code 4521.', pay:'Stripe Credit Card', images:[] };
    setAJob(j); setJStep('dispatched'); setTab('jobs');
  }, []);

  const nextStep = cur => { const i=OB_IDS.indexOf(cur); if(i<OB_IDS.length-1) setStep(OB_IDS[i+1]); };
  const prevStep = cur => { const i=OB_IDS.indexOf(cur); if(i>0) setStep(OB_IDS[i-1]); else setScreen('login'); };

  // ─────────────────────────────────────────
  // UI HELPERS
  // ─────────────────────────────────────────
  const UB = ({ done, label, onClick }) => (
    <div className="card" onClick={onClick} style={{flex: 1, textAlign:'center', background:done?'var(--status-success-bg)':'var(--bg-app)', border:done?'1px solid var(--status-success)':'1px dashed var(--border-medium)', cursor:'pointer', padding:'24px 16px', borderRadius:'var(--radius-md)', transition:'var(--transition)'}}>
      <Camera size={28} style={{margin:'0 auto 12px', color:done?'var(--status-success)':'var(--brand-blue)'}}/>
      <div style={{fontWeight:600, fontSize:14, color:done?'var(--status-success)':'var(--text-primary)'}}>{done?`✓ ${label}`:label}</div>
    </div>
  );

  const SimDock = () => (
    <div className="simulator-dock">
      <div style={{fontWeight: 700, color: 'var(--brand-blue)', letterSpacing: 1, textTransform: 'uppercase', fontSize: 13}}>⚡ Developer Simulator</div>
      <div style={{display:'flex', gap: 12, alignItems:'center'}}>
        <label style={{display:'flex', alignItems:'center', gap: 6, fontSize: 13}}><input type="radio" checked={inviteFlow} onChange={()=>{setInviteFlow(true);setScreen('invite');}}/> Invite Link</label>
        <label style={{display:'flex', alignItems:'center', gap: 6, fontSize: 13}}><input type="radio" checked={!inviteFlow} onChange={()=>{setInviteFlow(false);setScreen('login');}}/> Direct Login</label>
        <div style={{width: 1, height: 24, background:'rgba(255,255,255,0.2)', margin:'0 8px'}}/>
        <select value={simStatus} onChange={e=>setSimStatus(e.target.value)} style={{padding:'8px 12px', borderRadius:'var(--radius-sm)', background:'#333', color:'white', border:'1px solid rgba(255,255,255,0.2)', fontSize: 13}}>
          <option value="new">New → Onboarding</option>
          <option value="review">Under Review</option>
          <option value="approved">Approved → Dashboard</option>
          <option value="rejected">Rejected / Action Req</option>
          <option value="suspended">Suspended</option>
        </select>
        <button className="btn btn-primary" style={{padding:'8px 16px', fontSize: 13, background:'rgba(255,255,255,0.1)'}} onClick={()=>setScreen('otp')}>Go to OTP →</button>
        {screen === 'dashboard' && online && !aJob && (
          <button className="btn btn-primary" style={{padding:'8px 16px', fontSize: 13, background:'var(--status-success)', color:'white'}} onClick={dispatchJob}>Dispatch Test Job</button>
        )}
        {jStep === 'waiting' && (
          <>
            <button className="btn btn-primary" style={{padding:'8px 16px', fontSize: 13, background:'var(--brand-blue)', color:'white'}} onClick={() => { 
              setEarnings(p=>({...p,today:p.today+45,pending:p.pending+45})); 
              setJobs(p=>[{...aJob,status:'completed'},...p]); 
              setAJob(null); setJStep(null); setTab('home'); 
            }}>Customer Confirms</button>
            <button className="btn btn-primary" style={{padding:'8px 16px', fontSize: 13, background:'var(--status-danger)', color:'white'}} onClick={() => { 
              setJobs(p=>[{...aJob,status:'issueRaised',issueDesc:'Dispute filed.'},...p]); 
              setAJob(null); setJStep(null); setTab('home'); 
            }}>Raise Dispute</button>
          </>
        )}
      </div>
    </div>
  );

  // ─────────────────────────────────────────
  // SCREEN: AUTH & INVITE
  // ─────────────────────────────────────────

  if (screen === 'login') return (
    <div className="split-layout animate-fade">
      <SimDock />
      <div className="split-left">
        <div><div style={{fontSize:24, fontWeight:800, letterSpacing:-1}}>Vizehelp</div></div>
        <div>
          <h1 className="hero-title">Welcome Back,<br/>Buddy.</h1>
          <p className="hero-subtitle">Sign in to manage your profile,<br/>track earnings, and accept incoming jobs.</p>
        </div>
        <div style={{color:'rgba(255,255,255,0.5)', fontSize: 13}}>© 2026 Vizehelp Inc.</div>
      </div>
      <div className="split-right">
        <div className="form-container">
          <h2 style={{fontSize: 32, marginBottom: 16}}>Sign In</h2>
          <p style={{color:'var(--text-secondary)', marginBottom: 40, fontSize: 16, lineHeight:1.6}}>Enter your Enterprise ID and phone number. We'll text you a secure verification code.</p>
          
          <div className="form-group">
            <label className="form-label">Enterprise Invite ID</label>
            <input className="form-input" placeholder="e.g. ABC123" value={inviteId} onChange={e=>setInviteId(e.target.value)} />
          </div>
          <div className="form-group" style={{marginBottom: 40}}>
            <label className="form-label">Mobile Phone Number</label>
            <input className="form-input" type="tel" placeholder="+1 (555) 000-0000" value={phone} onChange={e=>setPhone(e.target.value)} />
          </div>

          <button className="btn btn-primary btn-full" onClick={() => setScreen('otp')} style={{padding: 20, fontSize: 16, marginBottom: 16}}>Send Verification Code <ArrowRight size={18}/></button>
          <button className="btn btn-secondary btn-full" style={{padding: 16, fontSize: 15}} onClick={()=>alert('Opening support chat...')}><HelpCircle size={16}/> Need Help?</button>
        </div>
      </div>
    </div>
  );

  if (screen === 'otp') return (
    <div className="split-layout animate-fade">
      <SimDock />
      <div className="split-left">
        <div><div style={{fontSize:24, fontWeight:800, letterSpacing:-1}}>Vizehelp</div></div>
        <div>
          <h1 className="hero-title">Verify Identity.</h1>
          <p className="hero-subtitle">We've sent a 4-digit security code<br/>to your registered device.</p>
        </div>
        <div style={{color:'rgba(255,255,255,0.5)', fontSize: 13}}>© 2026 Vizehelp Inc.</div>
      </div>
      <div className="split-right">
        <div className="form-container">
          <div style={{width:64, height:64, borderRadius:16, background:'var(--brand-blue-light)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:32, color:'var(--brand-blue)'}}><Shield size={32}/></div>
          <h2 style={{fontSize: 32, marginBottom: 16}}>Enter Code</h2>
          <p style={{color:'var(--text-secondary)', marginBottom: 40, fontSize: 16}}>A verification code has been sent to +1 {phone || '(555) 000-0000'}.</p>
          
          <div className="form-group" style={{marginBottom: 40}}>
            <input className="form-input" placeholder="0  0  0  0" style={{fontSize: 32, letterSpacing: 24, textAlign:'center', fontWeight: 700, padding: '24px 0'}} value={otp} onChange={e=>setOtp(e.target.value)} maxLength={4} />
            <div style={{display:'flex', justifyContent:'space-between', marginTop: 16, fontSize: 14}}>
              <span style={{color:'var(--text-tertiary)'}}>Code expires in 05:00</span>
              <span style={{color:'var(--brand-blue)', fontWeight:600, cursor:'pointer'}} onClick={()=>alert('Resent!')}>Resend Code</span>
            </div>
          </div>

          <button className="btn btn-primary btn-full" onClick={verifyOtp} style={{padding: 20, fontSize: 16, marginBottom: 16}}>Verify & Continue</button>
          <button className="btn btn-outline btn-full" onClick={() => setScreen('login')} style={{padding: 16, fontSize: 15}}>Change Phone Number</button>
        </div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────
  // SCREEN: STATUS SCREENS
  // ─────────────────────────────────────────
  if (['suspended', 'rejection', 'pending'].includes(screen)) {
    const isWarn = screen === 'rejection' || screen === 'pending';
    const isErr = screen === 'suspended';
    return (
      <div className="split-layout animate-fade" style={{background:'var(--bg-app)'}}>
        <SimDock />
        <div style={{margin:'auto', width:'100%', maxWidth: 640, background:'var(--bg-surface)', padding: 64, borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-lg)', textAlign:'center', border:'1px solid var(--border-light)'}}>
          <div style={{width:96, height:96, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 32px', background: isErr ? 'var(--status-danger-bg)' : 'var(--status-warning-bg)', color: isErr ? 'var(--status-danger)' : 'var(--status-warning)'}}>
            {screen === 'pending' ? <Clock size={48}/> : <AlertCircle size={48}/>}
          </div>
          <h1 style={{fontSize: 36, marginBottom: 16}}>
            {screen==='suspended' ? 'Account Suspended' : screen==='rejection' ? 'Action Required' : 'Profile Under Review'}
          </h1>
          <p style={{fontSize: 16, color:'var(--text-secondary)', lineHeight: 1.6, marginBottom: 40}}>
            {screen==='suspended' && "Your Buddy account has been temporarily suspended. You cannot access the dashboard or accept job assignments at this time."}
            {screen==='rejection' && "Your application was reviewed and flagged for a correction. Please update the requested section and resubmit."}
            {screen==='pending' && "Your application has been submitted. The enterprise admin is reviewing your credentials. You'll be notified once approved."}
          </p>
          
          {screen==='rejection' && (
            <div className="card" style={{background:'var(--bg-app)', borderLeft:'4px solid var(--status-warning)', textAlign:'left', marginBottom: 40}}>
              <div style={{fontSize:12, fontWeight:700, textTransform:'uppercase', color:'var(--status-warning)', marginBottom:8, letterSpacing:1}}>Admin Comment — Identity Documents</div>
              <p style={{fontSize:15, lineHeight:1.6}}>"Your Driver's License image is unclear. Please re-upload a clear, well-lit front and back image."</p>
            </div>
          )}
          
          {screen==='suspended' && (
            <div className="card" style={{background:'var(--bg-app)', borderLeft:'4px solid var(--status-danger)', textAlign:'left', marginBottom: 40}}>
              <div style={{fontSize:12, fontWeight:700, textTransform:'uppercase', color:'var(--status-danger)', marginBottom:8, letterSpacing:1}}>Reason for Suspension</div>
              <p style={{fontSize:15, lineHeight:1.6}}>Expired driver's license documentation detected during routine compliance audit. Please contact admin.</p>
            </div>
          )}

          <div className="grid-2">
            {screen==='rejection' ? (
              <button className="btn btn-primary btn-full" onClick={()=>{setStep('identity');setScreen('onboarding');}}>Re-upload Docs</button>
            ) : screen==='pending' ? (
              <button className="btn btn-primary btn-full" onClick={()=>{setScreen('dashboard');setOnline(true);}}>Preview Dashboard</button>
            ) : (
              <button className="btn btn-primary btn-full" onClick={()=>alert('Opening chat')}>Contact Support</button>
            )}
            <button className="btn btn-outline btn-full" onClick={()=>setScreen('login')}>Logout</button>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // SCREEN: ONBOARDING (11 STEPS)
  // ─────────────────────────────────────────
  if (screen === 'onboarding') {
    const idx = OB_IDS.indexOf(step);
    const pct = Math.round((idx / (OB_IDS.length - 1)) * 100);

    return (
      <div className="split-layout animate-fade" style={{background:'var(--bg-app)'}}>
        <SimDock />
        {/* Left Step Navigation */}
        <div style={{width: 340, background:'var(--bg-surface)', borderRight:'1px solid var(--border-light)', display:'flex', flexDirection:'column', height:'100vh', position:'sticky', top:0, padding: 40}}>
          <div style={{fontSize:20, fontWeight:700, marginBottom: 48, display:'flex', alignItems:'center', gap:12}}>
            <div style={{width:32, height:32, borderRadius:8, background:'var(--text-primary)', color:'white', display:'flex', alignItems:'center', justifyContent:'center'}}>V</div>
            Buddy Onboarding
          </div>
          <div style={{flex: 1, display:'flex', flexDirection:'column', gap: 8, overflowY:'auto'}}>
            {OB_STEPS.map((s, i) => {
              const isPast = i < idx;
              const isCurr = i === idx;
              return (
                <div key={s.id} style={{display:'flex', alignItems:'center', gap: 16, padding: '12px', borderRadius: 'var(--radius-md)', background: isCurr ? 'var(--bg-app)' : 'transparent', opacity: isPast ? 0.6 : 1}}>
                  <div style={{width:28, height:28, borderRadius:'50%', border: `2px solid ${isPast ? 'var(--status-success)' : isCurr ? 'var(--brand-blue)' : 'var(--border-medium)'}`, background: isPast ? 'var(--status-success)' : isCurr ? 'var(--brand-blue)' : 'transparent', color: isPast || isCurr ? 'white' : 'var(--text-tertiary)', display:'flex', alignItems:'center', justifyContent:'center', fontSize: 12, fontWeight: 700}}>
                    {isPast ? <Check size={14}/> : (i+1)}
                  </div>
                  <div>
                    <div style={{fontSize: 14, fontWeight: isCurr ? 700 : 500, color: isCurr ? 'var(--brand-blue)' : 'var(--text-primary)'}}>{s.label}</div>
                    <div style={{fontSize: 12, color:'var(--text-secondary)'}}>{s.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{marginTop: 40}}>
            <div style={{display:'flex', justifyContent:'space-between', fontSize: 13, fontWeight:600, color:'var(--text-secondary)', marginBottom: 12}}><span>Overall Progress</span><span>{pct}%</span></div>
            <div style={{height: 6, background:'var(--bg-input)', borderRadius: 3, overflow:'hidden'}}>
              <div style={{height:'100%', width:`${pct}%`, background:'var(--brand-blue)', transition:'var(--transition)'}}/>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div style={{flex: 1, padding: 64, overflowY:'auto', paddingBottom: 120}}>
          <div style={{maxWidth: 800, margin:'0 auto'}}>
            
            {step === 'terms' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Terms & Consent</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Review and acknowledge the legal agreements required to operate on the Vizehelp platform.</p>
                
                <div className="card" style={{background:'var(--brand-blue-light)', border:'none', marginBottom: 32}}>
                  <p style={{color:'var(--brand-blue)', fontSize: 15, fontWeight: 500}}>By continuing, you authorize background screening, compliance mapping, GPS telemetry during active assignments, and digital consent processes under applicable US law.</p>
                </div>

                <div className="grid-2" style={{marginBottom: 48}}>
                  {['Terms of Service','Privacy Policy','Non-Disclosure Agreement','E-Signature Authorization'].map(t => (
                    <div key={t} className="card" style={{display:'flex', gap:16, cursor:'pointer', border:'1px solid var(--brand-blue)'}}>
                      <div style={{width:24, height:24, borderRadius:6, background:'var(--brand-blue)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}><Check size={14}/></div>
                      <div>
                        <div style={{fontWeight:600, fontSize:15, marginBottom:4}}>{t}</div>
                        <p style={{fontSize:13, color:'var(--text-secondary)'}}>Acknowledged and agreed.</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-primary" style={{padding:'16px 40px'}} onClick={() => nextStep('terms')}>Accept All & Continue <ArrowRight size={18}/></button>
                  <button className="btn btn-outline" style={{padding:'16px 32px'}} onClick={() => setScreen('login')}>Cancel</button>
                </div>
              </div>
            )}

            {step === 'profile' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Basic Profile</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Enter your personal details exactly as they appear on your government documents.</p>
                
                <div style={{display:'flex', gap: 40, marginBottom: 32}}>
                  <div style={{textAlign:'center'}}>
                    <div style={{width:120, height:120, borderRadius:'50%', background:'var(--bg-app)', border:'2px dashed var(--border-medium)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', color:'var(--text-tertiary)', marginBottom: 12, cursor:'pointer'}}>
                      <Camera size={32}/>
                    </div>
                    <div style={{fontSize:13, fontWeight:600}}>Upload Photo</div>
                  </div>
                  <div style={{flex: 1}} className="grid-2">
                    <div className="form-group"><label className="form-label">First Name</label><input className="form-input" value={pf.firstName} onChange={e=>setPf({...pf,firstName:e.target.value})}/></div>
                    <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" value={pf.lastName} onChange={e=>setPf({...pf,lastName:e.target.value})}/></div>
                    <div className="form-group" style={{gridColumn:'span 2'}}><label className="form-label">Email Address</label><input className="form-input" value={pf.email} onChange={e=>setPf({...pf,email:e.target.value})}/></div>
                    <div className="form-group"><label className="form-label">Date of Birth</label><input className="form-input" type="date" value={pf.dob} onChange={e=>setPf({...pf,dob:e.target.value})}/></div>
                    <div className="form-group"><label className="form-label">Language</label><select className="form-input" value={pf.lang} onChange={e=>setPf({...pf,lang:e.target.value})}><option>English</option><option>Spanish</option></select></div>
                  </div>
                </div>

                <div style={{display:'flex', gap: 16, marginTop: 32}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('profile')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('profile')}>Save Profile & Continue</button>
                </div>
              </div>
            )}

            {step === 'address' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>USA Address</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Your service dispatch radius is based on this location.</p>
                <div className="grid-2" style={{marginBottom: 32}}>
                  <div className="form-group" style={{gridColumn:'span 2'}}><label className="form-label">Street Address</label><input className="form-input" value={af.street} onChange={e=>setAf({...af,street:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">Apartment / Unit</label><input className="form-input" value={af.apt} onChange={e=>setAf({...af,apt:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">City</label><input className="form-input" value={af.city} onChange={e=>setAf({...af,city:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">State</label><input className="form-input" value={af.state} onChange={e=>setAf({...af,state:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">ZIP Code</label><input className="form-input" value={af.zip} onChange={e=>setAf({...af,zip:e.target.value})}/></div>
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('address')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('address')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'identity' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Identity Documents</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Upload your government-issued ID to verify your identity.</p>
                <div className="form-group" style={{marginBottom: 32}}>
                  <label className="form-label">Document Type</label>
                  <select className="form-input" value={idf.type} onChange={e=>setIdf({...idf,type:e.target.value})}>
                    <option>Driver's License</option>
                    <option>State ID</option>
                    <option>US Passport</option>
                  </select>
                </div>
                <div className="grid-2" style={{marginBottom: 32}}>
                  <UB done={idf.front} label="Front of ID" onClick={()=>setIdf({...idf,front:true})}/>
                  <UB done={idf.back} label="Back of ID" onClick={()=>setIdf({...idf,back:true})}/>
                  <UB done={idf.selfie} label="Selfie Verification" onClick={()=>setIdf({...idf,selfie:true})}/>
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('identity')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('identity')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'background' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Background Check</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Provide consent for standard enterprise screening.</p>
                <div className="card" style={{borderLeft:'4px solid var(--brand-blue)', marginBottom: 32}}>
                  <label style={{display:'flex', gap: 16, cursor:'pointer'}}>
                    <input type="checkbox" checked={bgOk} onChange={e=>setBgOk(e.target.checked)} style={{width:20,height:20,marginTop:2}}/>
                    <div>
                      <div style={{fontWeight:600, fontSize:16, marginBottom:4}}>FCRA Background Check Consent</div>
                      <p style={{fontSize:14, color:'var(--text-secondary)'}}>I authorize ABC Home Services and Vizehelp to obtain consumer reports and/or investigative consumer reports regarding me in connection with my application to operate as an independent contractor on the platform.</p>
                    </div>
                  </label>
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('background')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('background')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'tax' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Tax Info (W-9)</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Complete your taxpayer identification details for 1099 processing.</p>
                <div className="grid-2" style={{marginBottom: 32}}>
                  <div className="form-group" style={{gridColumn:'span 2'}}><label className="form-label">Federal Tax Classification</label><select className="form-input" value={tf.class} onChange={e=>setTf({...tf,class:e.target.value})}><option>Individual / Sole Proprietor</option><option>LLC</option><option>C Corporation</option></select></div>
                  <div className="form-group" style={{gridColumn:'span 2'}}><label className="form-label">Social Security Number (SSN) / EIN</label><input className="form-input" type="password" value={tf.tin} onChange={e=>setTf({...tf,tin:e.target.value})} placeholder="XXX-XX-XXXX"/></div>
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('tax')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('tax')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'payout' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Payout Details</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Enter your US bank account for direct deposit of earnings.</p>
                <div className="grid-2" style={{marginBottom: 32}}>
                  <div className="form-group" style={{gridColumn:'span 2'}}><label className="form-label">Account Holder Name</label><input className="form-input" value={payf.holder} onChange={e=>setPayf({...payf,holder:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">Routing Number</label><input className="form-input" value={payf.routing} onChange={e=>setPayf({...payf,routing:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">Account Number</label><input className="form-input" type="password" value={payf.account} onChange={e=>setPayf({...payf,account:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">Account Type</label><select className="form-input" value={payf.type} onChange={e=>setPayf({...payf,type:e.target.value})}><option>Checking</option><option>Savings</option></select></div>
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('payout')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('payout')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'emergency' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Emergency Contact</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Who should we contact in the event of an emergency during a job?</p>
                <div className="grid-2" style={{marginBottom: 32}}>
                  <div className="form-group"><label className="form-label">Contact Name</label><input className="form-input" value={emf.name} onChange={e=>setEmf({...emf,name:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">Relationship</label><input className="form-input" value={emf.rel} onChange={e=>setEmf({...emf,rel:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">Phone Number</label><input className="form-input" value={emf.phone} onChange={e=>setEmf({...emf,phone:e.target.value})}/></div>
                  <div className="form-group"><label className="form-label">Alternate Phone (Optional)</label><input className="form-input" /></div>
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('emergency')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('emergency')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'availability' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Availability</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Set your typical working hours.</p>
                <div className="card" style={{marginBottom: 32}}>
                  <div className="form-group"><label className="form-label">Standard Working Hours</label>
                    <div style={{display:'flex', gap: 16, alignItems:'center'}}>
                      <input className="form-input" type="time" value={avf.start} onChange={e=>setAvf({...avf,start:e.target.value})}/>
                      <span>to</span>
                      <input className="form-input" type="time" value={avf.end} onChange={e=>setAvf({...avf,end:e.target.value})}/>
                    </div>
                  </div>
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('availability')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('availability')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'services' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Assigned Services</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>Review the services your enterprise has approved you to perform.</p>
                <div className="grid-2" style={{marginBottom: 32}}>
                  {[
                    {id:'ev', label:'EV Charging', desc:'Mobile level-2 charging.'},
                    {id:'clean', label:'Home Cleaning', desc:'Standard residential cleaning.'},
                    {id:'parking', label:'Parking Assist', desc:'Valet and event parking.'}
                  ].map(s=>(
                    <div key={s.id} className="card" style={{border: svcs.includes(s.id)?'2px solid var(--brand-blue)':'1px solid var(--border-medium)', cursor:'pointer'}} onClick={()=>{
                      if(svcs.includes(s.id)) setSvcs(svcs.filter(x=>x!==s.id)); else setSvcs([...svcs, s.id]);
                    }}>
                      <div style={{display:'flex', justifyContent:'space-between'}}>
                        <div style={{fontWeight:600, fontSize:16, marginBottom:4}}>{s.label}</div>
                        {svcs.includes(s.id) && <CheckCircle size={20} style={{color:'var(--brand-blue)'}}/>}
                      </div>
                      <p style={{fontSize:14, color:'var(--text-secondary)'}}>{s.desc}</p>
                    </div>
                  ))}
                </div>
                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('services')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => nextStep('services')}>Save & Continue</button>
                </div>
              </div>
            )}

            {step === 'review' && (
              <div className="animate-fade">
                <h1 className="hero-title" style={{fontSize: 40, marginBottom: 16}}>Review & Submit 🎉</h1>
                <p className="hero-subtitle" style={{marginBottom: 48}}>All required sections have been completed. Please review your details before submitting to ABC Home Services.</p>

                <div className="grid-2" style={{marginBottom: 48}}>
                  {OB_STEPS.slice(0, 10).map(s => (
                    <div key={s.id} className="card" style={{padding: 24, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                      <div>
                        <div style={{fontWeight:600, fontSize:16, marginBottom:4}}>{s.label}</div>
                        <div style={{fontSize:13, color:'var(--text-secondary)'}}>Completed successfully</div>
                      </div>
                      <span className="badge badge-success"><Check size={12} style={{marginRight:4}}/> Verified</span>
                    </div>
                  ))}
                </div>

                <div className="card" style={{background:'var(--status-success-bg)', border:'none', marginBottom: 32}}>
                  <div style={{display:'flex', gap: 16, alignItems:'center', color:'var(--status-success)'}}>
                    <CheckCircle size={24}/>
                    <div style={{fontWeight: 500}}>Upon submission, your enterprise admin will review your profile within 24–48 hours.</div>
                  </div>
                </div>

                <div style={{display:'flex', gap: 16}}>
                  <button className="btn btn-secondary" onClick={() => prevStep('review')}><ChevronLeft size={18}/> Back</button>
                  <button className="btn btn-primary" onClick={() => setScreen('pending')} style={{padding: '16px 40px', fontSize: 16}}>Submit Application</button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // SCREEN: DASHBOARD
  // ─────────────────────────────────────────
  if (screen === 'dashboard') {
    return (
      <div className="app-layout animate-fade">
        <SimDock />
        <div className="sidebar">
          <div className="sidebar-header">
            <div style={{fontWeight: 800, fontSize: 20, letterSpacing: -0.5}}>Vizehelp Portal</div>
          </div>
          <div className="sidebar-content">
            <div className="nav-section">Main</div>
            <button className={`nav-item ${tab==='home'?'active':''}`} onClick={()=>setTab('home')}><Home size={18}/> Dashboard</button>
            <button className={`nav-item ${tab==='jobs'?'active':''}`} onClick={()=>setTab('jobs')}><Briefcase size={18}/> Active Job {aJob && <span style={{width:8,height:8,background:'var(--status-danger)',borderRadius:4,marginLeft:'auto'}}/>}</button>
            <button className={`nav-item ${tab==='available'?'active':''}`} onClick={()=>setTab('available')}><Search size={18}/> Available Jobs</button>
            <button className={`nav-item ${tab==='earnings'?'active':''}`} onClick={()=>setTab('earnings')}><Wallet size={18}/> Earnings</button>
            <button className={`nav-item ${tab==='history'?'active':''}`} onClick={()=>setTab('history')}><Clock size={18}/> Job History</button>
            
            <div className="nav-section">Account</div>
            <button className={`nav-item ${tab==='profile'?'active':''}`} onClick={()=>setTab('profile')}><User size={18}/> My Profile</button>
            <button className={`nav-item ${tab==='notifs'?'active':''}`} onClick={()=>setTab('notifs')}><Bell size={18}/> Notifications {unread>0 && <span className="badge badge-danger" style={{marginLeft:'auto'}}>{unread}</span>}</button>
            <button className={`nav-item ${tab==='support'?'active':''}`} onClick={()=>setTab('support')}><HelpCircle size={18}/> Support</button>
          </div>
          <div className="sidebar-footer">
            <div style={{display:'flex', alignItems:'center', gap: 12}}>
              <div className="avatar">MJ</div>
              <div style={{flex: 1}}>
                <div style={{fontWeight: 600, fontSize: 14}}>{pf.firstName} {pf.lastName}</div>
                <div style={{fontSize: 12, color:'var(--text-secondary)'}}>Approved Buddy</div>
              </div>
              <button style={{color:'var(--text-secondary)', cursor:'pointer'}} onClick={()=>setScreen('login')}><LogOut size={18}/></button>
            </div>
          </div>
        </div>
        
        <div className="main-content">
          <div className="topbar">
            <div>
              <h2 style={{fontSize: 18, fontWeight: 600}}>ABC Home Services</h2>
              <div style={{fontSize: 12, color:'var(--text-secondary)'}}>Dallas, TX</div>
            </div>
            <div style={{display:'flex', alignItems:'center', gap: 24}}>
              <div style={{display:'flex', alignItems:'center', gap: 12}}>
                <span style={{fontSize: 14, fontWeight: 600, color: online ? 'var(--status-success)' : 'var(--text-secondary)'}}>{online ? 'Online' : 'Offline'}</span>
                <div className={`toggle-switch ${online ? 'on' : ''}`} onClick={() => setOnline(!online)}>
                  <div className="toggle-knob" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="page-content">

            {/* TAB: HOME */}
            {tab === 'home' && (
              <div className="animate-fade">
                <h1 style={{fontSize: 32, marginBottom: 8}}>Good Morning, {pf.firstName}.</h1>
                <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 40}}>Here is your performance summary for today.</p>
                
                <div className="grid-3" style={{marginBottom: 40}}>
                  <div className="stat-card">
                    <div className="stat-icon" style={{background:'var(--status-success-bg)', color:'var(--status-success)'}}><Wallet size={24}/></div>
                    <div><div className="stat-value">${earnings.today}.00</div><div className="stat-label">Today's Earnings</div></div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{background:'var(--brand-blue-light)', color:'var(--brand-blue)'}}><Briefcase size={24}/></div>
                    <div><div className="stat-value">{earnings.count}</div><div className="stat-label">Jobs Completed</div></div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{background:'var(--status-warning-bg)', color:'var(--status-warning)'}}><Star size={24}/></div>
                    <div><div className="stat-value">4.9 ★</div><div className="stat-label">Average Rating</div></div>
                  </div>
                </div>
                
                <div className="grid-2-1">
                  <div className="card">
                    <div className="card-header"><div className="card-title">Recent Activity</div><button className="btn btn-outline" style={{padding:'8px 16px', fontSize:13}} onClick={()=>setTab('history')}>View All</button></div>
                    {jobs.slice(0, 5).map((j, i) => (
                      <div key={j.id} style={{padding: '16px 0', borderBottom: i<4?'1px solid var(--border-light)':'none', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                        <div style={{display:'flex', gap:16, alignItems:'center'}}>
                          <div style={{width:40, height:40, borderRadius:10, background:'var(--bg-app)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--brand-blue)'}}><CheckCircle size={20}/></div>
                          <div>
                            <div style={{fontWeight: 600, fontSize: 15}}>{j.type}</div>
                            <div style={{fontSize: 13, color:'var(--text-secondary)'}}>{j.date} · {j.id}</div>
                          </div>
                        </div>
                        <div style={{textAlign:'right'}}>
                          <div style={{fontWeight: 700, fontSize: 16, color: 'var(--status-success)'}}>${j.earn}.00</div>
                          <div className={`badge ${j.status==='completed'?'badge-success':j.status==='issueRaised'?'badge-warning':'badge-neutral'}`} style={{marginTop: 4, textTransform:'capitalize'}}>{j.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="card" style={{background: online ? 'var(--text-primary)' : 'var(--bg-surface)', color: online ? 'white' : 'var(--text-primary)', border: online ? 'none' : '1px solid var(--border-light)'}}>
                    <div className="card-header"><div className="card-title" style={{color: online ? 'white' : 'var(--text-primary)'}}>System Status</div></div>
                    <div style={{textAlign:'center', padding: '40px 0'}}>
                      <div style={{width:24,height:24,borderRadius:12,background:online?'var(--status-success)':'var(--status-danger)', margin:'0 auto 24px', boxShadow:online?'0 0 0 12px rgba(52,199,89,0.2)':'0 0 0 12px rgba(255,59,48,0.2)'}}/>
                      <h3 style={{color: online ? 'white' : 'var(--text-primary)', marginBottom: 12, fontSize: 24}}>{online ? 'You are Online' : 'You are Offline'}</h3>
                      <p style={{color: online ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)', fontSize: 15, lineHeight:1.6, padding:'0 20px'}}>
                        {online ? 'Ready to receive job dispatches in your service area.' : 'Go online to start receiving job assignments.'}
                      </p>
                      <button className="btn" style={{marginTop: 32, background: online ? 'rgba(255,255,255,0.1)' : 'var(--bg-input)', color: online ? 'white' : 'var(--text-primary)', width:'80%'}} onClick={()=>setOnline(!online)}>
                        {online ? 'Go Offline' : 'Go Online'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: JOBS (ACTIVE JOB LIFECYCLE) */}
            {tab === 'jobs' && (
              <div className="animate-fade">
                <h1 style={{fontSize: 32, marginBottom: 40}}>Active Assignment</h1>
                
                {!aJob ? (
                  <div className="card" style={{textAlign:'center', padding: '120px 40px'}}>
                    <Briefcase size={64} style={{color:'var(--border-medium)', margin:'0 auto 24px'}} />
                    <h2 style={{fontSize: 24, marginBottom: 12}}>No Active Jobs</h2>
                    <p style={{color:'var(--text-secondary)', fontSize: 16}}>You are currently not assigned to any jobs. Go online and wait for a dispatch.</p>
                  </div>
                ) : (
                  <div className="grid-2-1">
                    <div>
                      {jStep === 'dispatched' && (
                        <div className="card" style={{border: '2px solid var(--brand-blue)', padding: 48}}>
                          <div style={{display:'flex', justifyContent:'space-between', marginBottom: 32}}>
                            <h2 style={{fontSize: 28, color:'var(--brand-blue)', display:'flex', alignItems:'center', gap:12}}><Zap size={28}/> New Dispatch!</h2>
                            <span className="badge badge-warning" style={{padding:'8px 16px', fontSize:14}}>Action Required</span>
                          </div>
                          <div style={{fontSize: 64, fontWeight: 800, textAlign:'center', marginBottom: 48, color:'var(--status-danger)', letterSpacing: -2}}>00:29</div>
                          
                          <div style={{background:'var(--bg-app)', borderRadius:'var(--radius-md)', padding: 32, marginBottom: 40}}>
                            <div className="grid-2" style={{rowGap: 24}}>
                              <div><div className="form-label">Service Type</div><div style={{fontWeight:600, fontSize:16}}>{aJob.type}</div></div>
                              <div><div className="form-label">Estimated Earnings</div><div style={{fontWeight:800, fontSize:20, color:'var(--status-success)'}}>${aJob.earn}.00</div></div>
                              <div><div className="form-label">Distance & Duration</div><div style={{fontWeight:600, fontSize:16}}>{aJob.dist} · {aJob.dur}</div></div>
                              <div><div className="form-label">Service Location</div><div style={{fontWeight:600, fontSize:16}}>{aJob.loc}</div></div>
                            </div>
                          </div>
                          
                          <div style={{display:'flex', gap: 16}}>
                            <button className="btn btn-primary" style={{flex:2, padding: 20, fontSize: 16}} onClick={() => setJStep('accepted')}><Check size={20}/> Accept Job</button>
                            <button className="btn btn-outline" style={{flex:1, padding: 20, fontSize: 16, color:'var(--status-danger)', borderColor:'var(--status-danger-bg)'}} onClick={() => setShowDecline(true)}>Decline</button>
                          </div>
                        </div>
                      )}

                      {showDecline && (
                        <div className="card" style={{padding: 48, marginTop: 24, border: '2px solid var(--status-danger)'}}>
                          <h2 style={{fontSize: 24, marginBottom: 16, color:'var(--status-danger)'}}>Select Reason to Decline</h2>
                          <div style={{display:'flex', flexDirection:'column', gap: 12, marginBottom: 24}}>
                            {['Too far', 'Not available', 'Wrong service type', 'Low payout', 'Safety concern', 'Do not have required tools', 'Other'].map(r=>(
                              <label key={r} style={{display:'flex', alignItems:'center', gap: 12, padding: 12, background:'var(--bg-app)', borderRadius:'var(--radius-sm)', cursor:'pointer'}}>
                                <input type="radio" name="decline" value={r} onChange={e=>setDeclineReason(e.target.value)} />
                                <span style={{fontSize: 15, fontWeight:500}}>{r}</span>
                              </label>
                            ))}
                          </div>
                          <div style={{display:'flex', gap: 16}}>
                            <button className="btn btn-outline" style={{flex:1}} onClick={() => setShowDecline(false)}>Cancel</button>
                            <button className="btn btn-primary" style={{flex:2, background:'var(--status-danger)'}} disabled={!declineReason} onClick={() => {setShowDecline(false); setAJob(null); setJStep(null); setTab('home'); alert('Job declined: ' + declineReason);}}>Confirm Decline</button>
                          </div>
                        </div>
                      )}

                      {showSafety && (
                        <div className="card" style={{padding: 48, marginTop: 24, border: '2px solid var(--status-danger)'}}>
                          <h2 style={{fontSize: 24, marginBottom: 16, color:'var(--status-danger)', display:'flex', alignItems:'center', gap:8}}><AlertCircle size={24}/> Safety Toolkit</h2>
                          <p style={{marginBottom:24, color:'var(--text-secondary)'}}>If you are in immediate danger, call 911. Your location will be shared automatically.</p>
                          <div className="grid-2" style={{gap: 16, marginBottom: 24}}>
                            <button className="btn btn-primary" style={{padding:20, background:'var(--status-danger)'}} onClick={()=>alert('Calling 911...')}>Call 911</button>
                            <button className="btn btn-primary" style={{padding:20, background:'var(--status-danger)'}} onClick={()=>alert('Triggering SOS Alert...')}>SOS Alert</button>
                            <button className="btn btn-outline" style={{padding:20}} onClick={()=>alert('Calling Vizehelp Support...')}>Call Support</button>
                            <button className="btn btn-outline" style={{padding:20}} onClick={()=>alert('Live location shared with Enterprise.')}>Share Location</button>
                          </div>
                          <button className="btn btn-secondary btn-full" onClick={() => setShowSafety(false)}>Close Toolkit</button>
                        </div>
                      )}

                      {jStep === 'accepted' && (
                        <div className="card" style={{padding: 48}}>
                          <div style={{display:'flex', alignItems:'center', gap: 20, marginBottom: 32}}>
                            <div style={{width:56, height:56, borderRadius:'50%', background:'var(--status-success-bg)', color:'var(--status-success)', display:'flex', alignItems:'center', justifyContent:'center'}}><Check size={28}/></div>
                            <div><h2 style={{fontSize: 28, marginBottom: 4}}>Job Accepted</h2><p style={{color:'var(--text-secondary)', fontSize: 15}}>Review details before navigating to the customer.</p></div>
                          </div>
                          <div className="map-placeholder" style={{marginBottom: 32, height: 300, display:'flex', alignItems:'center', justifyContent:'center'}}>
                            <div style={{background:'white', padding:'12px 24px', borderRadius:24, boxShadow:'var(--shadow-sm)', fontWeight:600}}>Map Preview</div>
                          </div>
                          <div style={{display:'flex', gap: 16}}>
                            <button className="btn btn-primary" style={{flex: 1, padding: 18}} onClick={() => setJStep('onway')}><MapPin size={18}/> Start Navigation</button>
                            <button className="btn btn-outline" style={{padding: 18}}><Phone size={18}/> Call Customer</button>
                          </div>
                        </div>
                      )}

                      {jStep === 'onway' && (
                        <div className="card" style={{padding: 48}}>
                          <h2 style={{fontSize: 28, marginBottom: 12}}>Navigating to Customer</h2>
                          <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 32}}>{aJob.customer} has been notified of your ETA.</p>
                          <div className="map-placeholder" style={{marginBottom: 32, height: 340, background:'#1D1D1F'}}>
                            {/* Dummy Map Route */}
                            <div style={{position:'absolute', top:'50%', left:'20%', width:'60%', height:4, background:'var(--brand-blue)', transform:'rotate(-10deg)', borderRadius:2}}/>
                            <div style={{position:'absolute', top:'58%', left:'20%', width:16, height:16, borderRadius:'50%', background:'white', boxShadow:'0 0 0 4px var(--brand-blue)', transform:'translate(-50%, -50%)'}}/>
                            <div style={{position:'absolute', top:'42%', left:'80%', width:16, height:16, borderRadius:'50%', background:'var(--status-danger)', border:'3px solid white', transform:'translate(-50%, -50%)'}}/>
                            <div style={{position:'absolute', top:24, left:24, background:'rgba(255,255,255,0.9)', padding:'12px 20px', borderRadius:12, fontWeight:700, fontSize:20}}>12 min ETA</div>
                          </div>
                          <button className="btn btn-primary btn-full" style={{padding: 18, fontSize: 16}} onClick={() => setJStep('arrived')}>Mark as Arrived</button>
                        </div>
                      )}

                      {jStep === 'arrived' && (
                        <div className="card" style={{padding: 64, textAlign:'center'}}>
                          <div style={{fontSize: 64, marginBottom: 24}}>📍</div>
                          <h2 style={{fontSize: 32, marginBottom: 16}}>Arrived at Destination</h2>
                          <p style={{color:'var(--text-secondary)', fontSize: 16, maxWidth: 400, margin:'0 auto 48px', lineHeight: 1.6}}>Ask the customer for their 4-digit start PIN to confirm arrival and begin the service.</p>
                          <div className="form-group" style={{maxWidth: 320, margin:'0 auto 40px'}}>
                            <input className="form-input" placeholder="0 0 0 0" style={{fontSize: 32, letterSpacing: 24, textAlign:'center', fontWeight: 700, padding:'24px 0', border:'2px solid var(--brand-blue)'}} />
                            <div style={{fontSize: 13, color:'var(--text-tertiary)', marginTop: 12}}>Test PIN: 1234</div>
                          </div>
                          <button className="btn btn-primary btn-full" style={{maxWidth: 320, padding: 18}} onClick={() => setJStep('started')}><Lock size={16}/> Verify PIN & Start</button>
                        </div>
                      )}

                      {jStep === 'started' && (
                        <div className="card" style={{padding: 48}}>
                          <h2 style={{fontSize: 28, marginBottom: 8}}>Service In Progress</h2>
                          <p style={{color:'var(--text-secondary)', marginBottom: 40}}>Complete the mandatory SOP checklist and upload proof photos.</p>
                          
                          <div style={{background:'var(--bg-app)', borderRadius:'var(--radius-md)', padding: 24, marginBottom: 40}}>
                            <div style={{fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color:'var(--text-secondary)', marginBottom: 20}}>SOP Checklist</div>
                            {['Checked charging port', 'Assisted customer connection', 'Captured Before/After photos'].map((task, i) => (
                              <div key={i} style={{display:'flex', alignItems:'center', gap: 16, padding: '12px 0', borderBottom: i<2?'1px solid var(--border-light)':'none', cursor:'pointer'}}>
                                <div style={{width:24, height:24, borderRadius:6, border:'2px solid var(--border-medium)'}}/>
                                <div style={{fontSize: 15, fontWeight: 500}}>{task}</div>
                              </div>
                            ))}
                          </div>

                          <div style={{display:'flex', gap: 20, marginBottom: 48}}>
                            <UB done={false} label="Before Photo" onClick={()=>{}}/>
                            <UB done={false} label="After Photo" onClick={()=>{}}/>
                          </div>

                          <button className="btn btn-primary btn-full" style={{padding: 20, fontSize: 16}} onClick={() => setJStep('waiting')}><CheckCircle size={20}/> Mark Service Completed</button>
                        </div>
                      )}

                      {jStep === 'waiting' && (
                        <div className="card" style={{padding: 80, textAlign:'center', background:'var(--bg-surface)'}}>
                          <div style={{width:100, height:100, borderRadius:'50%', background:'var(--status-success-bg)', color:'var(--status-success)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 32px'}}>
                            <CheckCircle size={56} />
                          </div>
                          <h2 style={{fontSize: 32, marginBottom: 16}}>Awaiting Customer Confirmation</h2>
                          <p style={{color:'var(--text-secondary)', fontSize: 16, maxWidth: 480, margin:'0 auto 40px', lineHeight: 1.6}}>
                            Service has been marked complete. Waiting for the customer to confirm on their device. (Use the ⚡ Developer Console to simulate the customer's response).
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <div className="card" style={{position:'sticky', top: 100}}>
                        <div className="card-header"><div className="card-title">Job Reference</div></div>
                        <div style={{display:'flex', flexDirection:'column', gap: 16}}>
                          <div><div className="form-label">Booking ID</div><div style={{fontWeight:600}}>{aJob.id}</div></div>
                          <div><div className="form-label">Customer</div><div style={{fontWeight:600}}>{aJob.customer}</div></div>
                          <div><div className="form-label">Phone Number</div><div style={{fontWeight:600}}>{aJob.phone}</div></div>
                          <div><div className="form-label">Location</div><div style={{fontWeight:600, lineHeight:1.5}}>{aJob.loc}</div></div>
                          <hr style={{border:'none', borderTop:'1px solid var(--border-light)', margin:'8px 0'}}/>
                          <div><div className="form-label">Expected Earnings</div><div style={{fontWeight:700, color:'var(--status-success)', fontSize: 32, letterSpacing:-1}}>${aJob.earn}.00</div></div>
                        </div>
                        {jStep !== 'dispatched' && jStep !== 'waiting' && (
                          <div style={{marginTop: 32}}>
                            <button className="btn btn-outline btn-full" style={{marginBottom: 12, color:'var(--status-danger)', borderColor:'var(--status-danger-bg)'}} onClick={() => setShowSafety(true)}><AlertCircle size={18} style={{marginRight:8}}/> Safety Toolkit</button>
                            <button className="btn btn-outline btn-full" style={{borderColor:'var(--border-light)'}}>Report Issue</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: AVAILABLE JOBS */}
            {tab === 'available' && (
              <div className="animate-fade">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom: 40}}>
                  <div>
                    <h1 style={{fontSize: 32, marginBottom: 8}}>Available Jobs</h1>
                    <p style={{color:'var(--text-secondary)', fontSize: 16}}>Open assignments in your service area.</p>
                  </div>
                  <div style={{display:'flex', gap: 12}}>
                    <button className="btn btn-outline"><Search size={16}/> Search</button>
                    <button className="btn btn-outline">Filter Area</button>
                  </div>
                </div>

                {!online ? (
                  <div className="card" style={{textAlign:'center', padding: '120px 40px'}}>
                    <Power size={64} style={{color:'var(--border-medium)', margin:'0 auto 24px'}} />
                    <h2 style={{fontSize: 24, marginBottom: 12}}>You are Offline</h2>
                    <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 32}}>You must be online to view and accept available jobs in your area.</p>
                    <button className="btn btn-primary" onClick={()=>setOnline(true)} style={{padding: '16px 40px'}}>Go Online</button>
                  </div>
                ) : (
                  <div className="grid-2">
                    {jobs.filter(j=>j.status==='new').map(j=>(
                      <div key={j.id} className="card" style={{display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
                        <div>
                          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 16}}>
                            <span className="badge badge-blue">{j.type}</span>
                            <span style={{fontWeight:700, fontSize:24, color:'var(--status-success)'}}>${j.earn}</span>
                          </div>
                          <h3 style={{fontSize: 18, marginBottom: 8, lineHeight:1.4}}>{j.loc}</h3>
                          <div style={{color:'var(--text-secondary)', fontSize:14, marginBottom: 24}}>Distance: {j.dist} · SLA: {j.sla}</div>
                        </div>
                        <button className="btn btn-primary btn-full" onClick={()=>{setAJob({...j, status:'accepted'}); setJStep('accepted'); setTab('jobs');}}>Accept Assignment</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: EARNINGS */}
            {tab === 'earnings' && (
              <div className="animate-fade">
                <h1 style={{fontSize: 32, marginBottom: 8}}>Earnings</h1>
                <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 40}}>Track your payouts, tips, and bonuses.</p>
                
                <div className="grid-4" style={{marginBottom: 40}}>
                  <div className="stat-card"><div className="stat-icon" style={{background:'var(--status-success-bg)', color:'var(--status-success)'}}><Wallet size={24}/></div><div><div className="stat-value">${earnings.today}</div><div className="stat-label">Today</div></div></div>
                  <div className="stat-card"><div className="stat-icon" style={{background:'var(--brand-blue-light)', color:'var(--brand-blue)'}}><TrendingUp size={24}/></div><div><div className="stat-value">${earnings.week}</div><div className="stat-label">This Week</div></div></div>
                  <div className="stat-card"><div className="stat-icon" style={{background:'var(--status-warning-bg)', color:'var(--status-warning)'}}><Clock size={24}/></div><div><div className="stat-value">${earnings.pending}</div><div className="stat-label">Pending Payout</div></div></div>
                  <div className="stat-card"><div className="stat-icon" style={{background:'var(--bg-input)', color:'var(--text-secondary)'}}><CheckCircle size={24}/></div><div><div className="stat-value">${earnings.paid}</div><div className="stat-label">Total Paid</div></div></div>
                </div>

                <div className="card" style={{marginBottom: 32}}>
                  <div className="card-header"><div className="card-title">Payout History</div></div>
                  <div className="table-container">
                    <table>
                      <thead><tr><th>Payout Date</th><th>Account</th><th>Status</th><th style={{textAlign:'right'}}>Amount</th></tr></thead>
                      <tbody>
                        <tr><td style={{fontWeight:600}}>Jun 7, 2026</td><td>Chase Checking ...7823</td><td><span className="badge badge-warning">Processing</span></td><td style={{textAlign:'right', fontWeight:700}}>$420.00</td></tr>
                        <tr><td style={{fontWeight:600}}>May 31, 2026</td><td>Chase Checking ...7823</td><td><span className="badge badge-success">Paid</span></td><td style={{textAlign:'right', fontWeight:700, color:'var(--status-success)'}}>$640.00</td></tr>
                        <tr><td style={{fontWeight:600}}>May 24, 2026</td><td>Chase Checking ...7823</td><td><span className="badge badge-success">Paid</span></td><td style={{textAlign:'right', fontWeight:700, color:'var(--status-success)'}}>$515.00</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header"><div className="card-title">Earnings Breakdown</div><button className="btn btn-outline" style={{padding:'8px 16px'}}><FileText size={14}/> Export CSV</button></div>
                  <div className="table-container">
                    <table>
                      <thead><tr><th>Job ID</th><th>Type</th><th>Date</th><th>Status</th><th style={{textAlign:'right'}}>Amount</th></tr></thead>
                      <tbody>
                        {jobs.filter(j=>['completed','issueRaised'].includes(j.status)).map(j=>(
                          <tr key={j.id}>
                            <td style={{fontWeight:600}}>{j.id}</td>
                            <td>{j.type}</td>
                            <td style={{color:'var(--text-secondary)'}}>{j.date}</td>
                            <td><span className={`badge ${j.status==='completed'?'badge-success':'badge-warning'}`}>{j.status==='completed'?'Paid':'Pending Review'}</span></td>
                            <td style={{textAlign:'right', fontWeight:700, color: j.status==='completed'?'var(--status-success)':'var(--text-primary)'}}>${j.earn}.00</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {tab === 'history' && (
              <div className="animate-fade">
                <h1 style={{fontSize: 32, marginBottom: 8}}>Job History</h1>
                <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 40}}>Review your completed and cancelled jobs.</p>
                <div className="card">
                  <div className="card-header"><div className="card-title">All Jobs</div></div>
                  <div className="table-container">
                    <table>
                      <thead><tr><th>Job ID</th><th>Type</th><th>Customer Area</th><th>Date</th><th>Status</th></tr></thead>
                      <tbody>
                        {jobs.filter(j=>['completed','cancelled','rejected','issueRaised'].includes(j.status)).map(j=>(
                          <tr key={j.id}>
                            <td style={{fontWeight:600}}>{j.id}</td>
                            <td>{j.type}</td>
                            <td>{j.area}</td>
                            <td style={{color:'var(--text-secondary)'}}>{j.date}</td>
                            <td>
                              <span className={`badge ${j.status==='completed'?'badge-success':j.status==='cancelled'?'badge-error':'badge-warning'}`}>
                                {j.status==='completed'?'Completed':j.status==='cancelled'?'Cancelled':j.status==='rejected'?'Declined':'Disputed'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {tab === 'profile' && (
              <div className="animate-fade">
                <h1 style={{fontSize: 32, marginBottom: 8}}>Profile & Settings</h1>
                <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 40}}>Manage your enterprise Buddy account.</p>
                
                <div className="grid-2-1" style={{marginBottom: 32}}>
                  <div style={{display:'flex', flexDirection:'column', gap: 24}}>
                    <div className="card">
                      <div className="card-header"><div className="card-title">Personal Details</div></div>
                      <div className="grid-2" style={{gap: 16}}>
                        <div><div className="form-label">Name</div><div style={{fontWeight:600}}>{pf.firstName} {pf.lastName}</div></div>
                        <div><div className="form-label">Enterprise ID</div><div style={{fontWeight:600}}>ABC123</div></div>
                        <div><div className="form-label">Email</div><input className="form-input" value={pf.email} readOnly/></div>
                        <div><div className="form-label">Phone</div><input className="form-input" value={phone || '+1 (555) 000-0000'} readOnly/></div>
                      </div>
                    </div>
                    
                    <div className="card">
                      <div className="card-header"><div className="card-title">Document Status</div></div>
                      <div style={{display:'flex', flexDirection:'column', gap: 16}}>
                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom:16, borderBottom:'1px solid var(--border-light)'}}>
                          <div style={{fontWeight:600}}>Driver's License</div>
                          <span className="badge badge-success">Verified</span>
                        </div>
                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                          <div style={{fontWeight:600}}>Background Check (FCRA)</div>
                          <span className="badge badge-success">Cleared</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div style={{display:'flex', flexDirection:'column', gap: 24}}>
                    <div className="card">
                      <div className="card-header"><div className="card-title">App Settings</div></div>
                      <div style={{display:'flex', flexDirection:'column', gap: 16}}>
                        <label style={{display:'flex', justifyContent:'space-between', alignItems:'center', cursor:'pointer'}}>
                          <span style={{fontWeight:500}}>Push Notifications</span>
                          <input type="checkbox" defaultChecked />
                        </label>
                        <label style={{display:'flex', justifyContent:'space-between', alignItems:'center', cursor:'pointer'}}>
                          <span style={{fontWeight:500}}>Location Tracking (Active Jobs)</span>
                          <input type="checkbox" defaultChecked />
                        </label>
                        <label style={{display:'flex', justifyContent:'space-between', alignItems:'center', cursor:'pointer'}}>
                          <span style={{fontWeight:500}}>Instant Job Offers</span>
                          <input type="checkbox" defaultChecked />
                        </label>
                      </div>
                    </div>
                    <button className="btn btn-outline btn-full" style={{color:'var(--status-danger)', borderColor:'var(--status-danger)'}} onClick={() => setScreen('login')}>Log Out Securely</button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'notifs' && (
              <div className="animate-fade">
                <h1 style={{fontSize: 32, marginBottom: 8}}>Notifications</h1>
                <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 40}}>Stay updated on jobs and account status.</p>
                <div style={{display:'flex', flexDirection:'column', gap: 16}}>
                  {notifs.map(n=>(
                    <div key={n.id} className="card" style={{display:'flex', gap: 20, alignItems:'flex-start', opacity: n.read ? 0.7 : 1}}>
                      <div style={{width:48, height:48, borderRadius:'50%', background: n.read ? 'var(--bg-input)' : 'var(--brand-blue-light)', color: n.read ? 'var(--text-secondary)' : 'var(--brand-blue)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                        {n.type==='job' ? <Briefcase size={24}/> : n.type==='payout' ? <Wallet size={24}/> : <Info size={24}/>}
                      </div>
                      <div style={{flex:1}}>
                        <div style={{display:'flex', justifyContent:'space-between', marginBottom: 4}}>
                          <div style={{fontWeight:700, fontSize:18}}>{n.title}</div>
                          <div style={{fontSize:13, color:'var(--text-secondary)'}}>{n.time}</div>
                        </div>
                        <p style={{color:'var(--text-secondary)', fontSize:15, lineHeight:1.5}}>{n.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'support' && (
              <div className="animate-fade">
                <h1 style={{fontSize: 32, marginBottom: 8}}>Help Center</h1>
                <p style={{color:'var(--text-secondary)', fontSize: 16, marginBottom: 40}}>Get assistance with jobs, payouts, or your account.</p>
                <div className="grid-2-1" style={{gap: 32}}>
                  <div className="card">
                    <h2 style={{fontSize: 24, marginBottom: 24}}>Submit a Support Ticket</h2>
                    <div className="form-group">
                      <label className="form-label">Issue Category</label>
                      <select className="form-input"><option>Payment Missing</option><option>Job Cancellation Issue</option><option>Customer Dispute</option><option>App Glitch</option></select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Related Job ID (Optional)</label>
                      <input className="form-input" placeholder="e.g. JOB-1002" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Description</label>
                      <textarea className="form-input" style={{height: 120, resize:'none'}} placeholder="Please describe the issue in detail..."></textarea>
                    </div>
                    <button className="btn btn-primary" onClick={()=>alert('Ticket submitted successfully to Enterprise Support.')}>Submit Ticket</button>
                  </div>
                  <div>
                    <div className="card" style={{background:'var(--bg-app)', border:'none'}}>
                      <h3 style={{fontSize: 18, marginBottom: 16}}>Recent Tickets</h3>
                      <div style={{display:'flex', flexDirection:'column', gap: 16}}>
                        <div style={{background:'var(--bg-surface)', padding: 16, borderRadius:'var(--radius-sm)'}}>
                          <div style={{display:'flex', justifyContent:'space-between', marginBottom: 8}}>
                            <span style={{fontWeight:600}}>TKT-9942</span>
                            <span className="badge badge-warning">In Review</span>
                          </div>
                          <div style={{fontSize:13, color:'var(--text-secondary)'}}>Submitted 2 days ago regarding JOB-1002 payment holdup.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    );
  }

  return null;
}
