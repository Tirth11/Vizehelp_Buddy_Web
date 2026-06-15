import { useState, useEffect, useCallback } from 'react';
import {
  Shield, ShieldCheck, User, MapPin, MapPinned, Briefcase, Wallet, Bell, BellRing,
  Clock, LogOut, ChevronRight, ChevronLeft, ChevronDown, Camera, Phone,
  ArrowRight, HelpCircle, Power, Check, CheckCircle, Star, TrendingUp, Zap,
  MessageSquare, AlertCircle, Info, Lock, FileText, FileCheck, LayoutDashboard,
  Search, Calendar, Settings, X, QrCode, Navigation, Upload, PhoneCall,
  Crosshair, PlayCircle, XCircle, GraduationCap, Banknote, Sparkles, CreditCard,
  Download, Pencil, RefreshCw, Headphones, Siren, LocateFixed, Building2,
  ClipboardList, Menu, CircleDot, Eye, Filter, HeartPulse, Package,
} from 'lucide-react';
import {
  ENTERPRISE, OB_STEPS, OB_IDS, SERVICES, TRAINING, DECLINE_REASONS, CANCEL_REASONS,
  JOBS, NOTIFS, PAYOUTS, DOCUMENTS, HELP_TOPICS, WEEK_DAYS,
} from './data.js';

// =====================================================
// ICON RESOLUTION (string → component, used by data.js)
// =====================================================
const ICONS = {
  FileCheck, User, MapPin, CreditCard, ShieldCheck, GraduationCap, FileText,
  Banknote, PhoneCall, Clock, Briefcase, Check, Zap, Sparkles, Navigation,
  HeartPulse, Package,
};
const Ic = ({ name, ...p }) => { const C = ICONS[name] || Info; return <C {...p} />; };

// =====================================================
// REUSABLE PRESENTATIONAL COMPONENTS (module scope = stable)
// =====================================================
function UploadTile({ done, label, sub, onClick }) {
  return (
    <div className={`upload-tile ${done ? 'done' : ''}`} onClick={onClick}>
      <div style={{ width: 44, height: 44, borderRadius: 12, margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: done ? 'var(--success)' : 'var(--brand-light)', color: done ? '#fff' : 'var(--brand)' }}>
        {done ? <Check size={22} /> : <Camera size={22} />}
      </div>
      <div style={{ fontWeight: 700, fontSize: 14, color: done ? 'var(--success)' : 'var(--text-primary)' }}>{done ? `${label} uploaded` : label}</div>
      {sub && <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function Toggle({ on, onClick }) {
  return <div className={`toggle ${on ? 'on' : ''}`} onClick={onClick}><div className="toggle-knob" /></div>;
}

function Modal({ title, sub, icon, onClose, children, max = 540, accent = 'var(--brand)' }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: max, position: 'relative' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>
        {(title || icon) && (
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 22, paddingRight: 30 }}>
            {icon && <div style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--brand-light)', color: accent }}>{icon}</div>}
            <div><h2 style={{ fontSize: 21 }}>{title}</h2>{sub && <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>{sub}</p>}</div>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

function StatCard({ icon, bg, color, value, label }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: bg, color }}>{icon}</div>
      <div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
    </div>
  );
}

function KV({ label, value, big, color }) {
  return <div><div className="kv-label">{label}</div><div style={{ fontWeight: 700, fontSize: big ? 28 : 15, color: color || 'var(--text-primary)', lineHeight: 1.3, letterSpacing: big ? '-0.02em' : 0 }}>{value}</div></div>;
}

function EmptyState({ icon, title, text, action }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '80px 32px' }}>
      <div className="empty-ic">{icon}</div>
      <h2 style={{ fontSize: 22, marginBottom: 10 }}>{title}</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: 15, maxWidth: 420, margin: '0 auto 24px', lineHeight: 1.6 }}>{text}</p>
      {action}
    </div>
  );
}

// Decorative QR pattern (deterministic, no library)
function QrPattern() {
  const cells = [];
  const grid = 11;
  for (let y = 0; y < grid; y++) for (let x = 0; x < grid; x++) {
    const corner = (x < 3 && y < 3) || (x > grid - 4 && y < 3) || (x < 3 && y > grid - 4);
    const on = corner || ((x * 7 + y * 5 + x * y) % 3 === 0);
    if (on) cells.push(<rect key={`${x}-${y}`} x={x * 9 + 2} y={y * 9 + 2} width={8} height={8} rx={1.5} fill="#14152B" />);
  }
  return (
    <div className="qr-box">
      <svg viewBox="0 0 103 103">{cells}</svg>
    </div>
  );
}

function Logo({ light }) {
  return (
    <div className="brand-wordmark" style={{ color: light ? '#fff' : 'var(--text-primary)' }}>
      <div className="brand-logo">V</div> Vizehelp <span style={{ fontWeight: 600, color: light ? 'rgba(255,255,255,0.6)' : 'var(--text-secondary)', fontSize: 15 }}>Buddy</span>
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    completed: ['badge-success', 'Completed'], paid: ['badge-success', 'Paid'], verified: ['badge-success', 'Verified'],
    new: ['badge-blue', 'Available'], processing: ['badge-warning', 'Processing'], pending: ['badge-warning', 'Pending Review'],
    expiring: ['badge-warning', 'Expiring Soon'], cancelled: ['badge-neutral', 'Cancelled'], declined: ['badge-neutral', 'Declined'],
    disputed: ['badge-danger', 'Disputed'], failed: ['badge-danger', 'Failed'],
  };
  const [cls, txt] = map[status] || ['badge-neutral', status];
  return <span className={`badge ${cls}`}>{txt}</span>;
}

// =====================================================
// MAIN APP
// =====================================================
export default function App() {
  // routing
  const [screen, setScreen] = useState('login'); // login|otp|pending|rejection|suspended|onboarding|dashboard
  const [step, setStep] = useState('terms');
  const [tab, setTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // simulator
  const [simStatus, setSimStatus] = useState('new');

  // auth
  const [inviteId, setInviteId] = useState('ABC123');
  const [phone, setPhone] = useState('(214) 555-0187');
  const [otp, setOtp] = useState('');
  const [otpErr, setOtpErr] = useState('');
  const [authErr, setAuthErr] = useState('');
  const [otpTimer, setOtpTimer] = useState(300);

  // onboarding forms
  const [pf, setPf] = useState({ firstName: 'Marcus', lastName: 'Johnson', email: 'marcus.j@vizehelp.com', dob: '1995-03-15', lang: 'English' });
  const [af, setAf] = useState({ street: '4521 Oak Lawn Ave', apt: 'Suite 200', city: 'Dallas', state: 'TX', zip: '75219', area: 'Uptown Dallas', miles: '25' });
  const [idf, setIdf] = useState({ type: "Driver's License", front: false, back: false, selfie: false, expiry: '12/31/2029', istate: 'TX' });
  const [consents, setConsents] = useState({ tos: true, privacy: true, nda: true, esign: true });
  const [bgOk, setBgOk] = useState(true);
  const [training, setTraining] = useState(() => Object.fromEntries(TRAINING.map((t) => [t.id, t.done])));
  const [tf, setTf] = useState({ cls: 'Individual / Sole Proprietor', tin: '', certify: true });
  const [payf, setPayf] = useState({ holder: 'Marcus Johnson', bank: 'Chase Bank U.S.', routing: '', account: '', type: 'Checking' });
  const [emf, setEmf] = useState({ name: 'Sarah Johnson', rel: 'Spouse', phone: '(512) 555-0814' });
  const [avf, setAvf] = useState({ days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], start: '08:00', end: '17:00', instant: true, sched: true });
  const [svcs, setSvcs] = useState(['ev', 'clean', 'parking']);

  // dashboard
  const [online, setOnline] = useState(true);
  const [locationOn, setLocationOn] = useState(false);
  const [jobs, setJobs] = useState(JOBS);
  const [notifs, setNotifs] = useState(NOTIFS);
  const [histFilter, setHistFilter] = useState('all');
  const [earnings] = useState({ today: 125, week: 680, month: 2850, total: 8420, pending: 420, paid: 8000, tips: 180, bonus: 95, deduct: 25, count: 42 });
  const [settings, setSettings] = useState({ push: true, locTrack: true, instant: true, marketing: false });
  const [editProfile, setEditProfile] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // active job
  const [aJob, setAJob] = useState(null);
  const [jStep, setJStep] = useState(null); // dispatched|accepted|onway|arrived|started|waiting
  const [startMode, setStartMode] = useState('otp'); // otp|qr
  const [checklist, setChecklist] = useState({});
  const [proof, setProof] = useState({ before: false, after: false });
  const [jobTimer, setJobTimer] = useState(30);

  // modals
  const [detailJob, setDetailJob] = useState(null);
  const [showDecline, setShowDecline] = useState(false);
  const [declineReason, setDeclineReason] = useState('');
  const [showCancel, setShowCancel] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [showSafety, setShowSafety] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [toast, setToast] = useState('');

  const unread = notifs.filter((n) => !n.read).length;

  // ── timers ──
  useEffect(() => {
    if (screen !== 'otp') return undefined;
    const id = setInterval(() => setOtpTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [screen]);

  useEffect(() => {
    if (jStep !== 'dispatched') return undefined;
    const id = setInterval(() => setJobTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [jStep]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const flash = (m) => setToast(m);
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // ── handlers ──
  const sendCode = () => {
    if (!inviteId.trim()) { setAuthErr('Enterprise invite code is required.'); return; }
    if (phone.replace(/\D/g, '').length < 10) { setAuthErr('Enter a valid 10-digit US phone number.'); return; }
    setAuthErr(''); setOtp(''); setOtpErr(''); setOtpTimer(300); setScreen('otp');
  };

  const verifyOtp = () => {
    if (otp.replace(/\D/g, '').length < 4) { setOtpErr('Enter the 4-digit verification code.'); return; }
    setOtpErr('');
    if (simStatus === 'new') { setStep('terms'); setScreen('onboarding'); }
    else if (simStatus === 'review') setScreen('pending');
    else if (simStatus === 'approved') { setScreen('dashboard'); setTab('home'); }
    else if (simStatus === 'rejected') setScreen('rejection');
    else if (simStatus === 'suspended') setScreen('suspended');
  };

  const goLogout = () => { setScreen('login'); setOtp(''); setTab('home'); setAJob(null); setJStep(null); };

  const idx = OB_IDS.indexOf(step);
  const obPct = Math.round((idx / (OB_IDS.length - 1)) * 100);
  const nextStep = () => { if (idx < OB_IDS.length - 1) setStep(OB_IDS[idx + 1]); };
  const prevStep = () => { if (idx > 0) setStep(OB_IDS[idx - 1]); else setScreen('login'); };

  const dispatchJob = useCallback(() => {
    const j = JOBS.find((x) => x.id === 'JOB-2001');
    setAJob({ ...j }); setJobTimer(30); setJStep('dispatched'); setStartMode('otp'); setChecklist({}); setProof({ before: false, after: false });
    setTab('active'); setShowDecline(false);
  }, []);

  const acceptFromList = (j) => { setAJob({ ...j }); setJStep('accepted'); setStartMode('otp'); setChecklist({}); setProof({ before: false, after: false }); setDetailJob(null); setTab('active'); flash(`Accepted ${j.id}`); };

  const toggleOnline = () => {
    if (online) { setOnline(false); return; }
    if (!locationOn) { setShowLocation(true); return; }
    setOnline(true); flash('You are now online');
  };

  const completeJob = (confirmed) => {
    if (!aJob) return;
    setJobs((p) => [{ ...aJob, status: confirmed ? 'completed' : 'disputed', date: 'Jun 7, 2026', issueDesc: confirmed ? undefined : 'Dispute filed by customer — under review.' }, ...p]);
    setAJob(null); setJStep(null); setTab('home');
    flash(confirmed ? 'Job completed — earnings updated' : 'Dispute filed — under review');
  };

  const SVC = (id) => SERVICES.find((s) => s.id === id);

  // =====================================================
  // SIMULATOR DOCK (JSX value — avoids remount/focus loss)
  // =====================================================
  const simDock = (
    <div className="sim-dock">
      <span className="sim-tag"><Zap size={13} /> Demo Console</span>
      <span className="vline" />
      <select value={simStatus} onChange={(e) => setSimStatus(e.target.value)}>
        <option value="new">New → Onboarding</option>
        <option value="review">Under Review</option>
        <option value="approved">Approved → Dashboard</option>
        <option value="rejected">Action Required</option>
        <option value="suspended">Suspended</option>
      </select>
      <button className="sim-btn" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff' }} onClick={() => { setScreen('login'); }}>Login</button>
      {screen === 'dashboard' && online && !aJob && (
        <button className="sim-btn" style={{ background: 'var(--success)', color: '#fff' }} onClick={dispatchJob}>Dispatch Job</button>
      )}
      {jStep === 'waiting' && (
        <>
          <button className="sim-btn" style={{ background: 'var(--brand)', color: '#fff' }} onClick={() => completeJob(true)}>Customer Confirms</button>
          <button className="sim-btn" style={{ background: 'var(--danger)', color: '#fff' }} onClick={() => completeJob(false)}>Raise Dispute</button>
        </>
      )}
    </div>
  );

  const toastEl = toast && (
    <div style={{ position: 'fixed', bottom: 78, left: '50%', transform: 'translateX(-50%)', background: 'var(--text-primary)', color: '#fff', padding: '13px 22px', borderRadius: 'var(--radius-full)', fontSize: 14, fontWeight: 600, zIndex: 9998, boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', gap: 9 }}>
      <CheckCircle size={17} /> {toast}
    </div>
  );

  // =====================================================
  // SCREEN: LOGIN (US-001, US-002)
  // =====================================================
  if (screen === 'login') return (
    <div className="split-layout animate-fade">
      {simDock}
      <div className="split-left">
        <Logo light />
        <div>
          <h1 className="hero-title">Work that<br />moves with you.</h1>
          <p className="hero-subtitle" style={{ marginBottom: 40 }}>Sign in with your enterprise code to accept jobs, track earnings in USD, and manage your Buddy profile — all in one place.</p>
          {[
            { ic: <Briefcase size={18} />, b: 'Enterprise-dispatched jobs', p: 'Accept assignments matched to your area & skills.' },
            { ic: <Wallet size={18} />, b: 'Weekly USD payouts', p: 'Direct deposit with full earnings breakdown.' },
            { ic: <ShieldCheck size={18} />, b: 'Verified & secure', p: 'Background-checked, audited, enterprise-isolated.' },
          ].map((f, i) => (
            <div className="hero-feature" key={i}><div className="hero-feature-ic">{f.ic}</div><div><b>{f.b}</b><p>{f.p}</p></div></div>
          ))}
        </div>
        <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>© 2026 Vizehelp Inc. · USA Enterprise Platform</div>
      </div>
      <div className="split-right">
        <div className="form-container animate-fade">
          <h2 style={{ fontSize: 30, marginBottom: 10 }}>Sign in to your account</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: 15.5 }}>We'll text a secure verification code to your registered phone.</p>
          {authErr && <div className="card card-pad-sm" style={{ background: 'var(--danger-bg)', border: 'none', marginBottom: 20, display: 'flex', gap: 10, color: 'var(--danger)', alignItems: 'center', fontSize: 14, fontWeight: 600 }}><AlertCircle size={18} /> {authErr}</div>}
          <div className="form-group">
            <label className="form-label">Enterprise Invite Code</label>
            <input className="form-input" placeholder="e.g. ABC123" value={inviteId} onChange={(e) => setInviteId(e.target.value.toUpperCase())} />
          </div>
          <div className="form-group" style={{ marginBottom: 28 }}>
            <label className="form-label">Mobile Phone Number</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', fontWeight: 600, color: 'var(--text-secondary)', fontSize: 15 }}>🇺🇸 +1</span>
              <input className="form-input" type="tel" style={{ paddingLeft: 64 }} placeholder="(555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>
          <button className="btn btn-primary btn-full btn-lg" onClick={sendCode} style={{ marginBottom: 14 }}>Send verification code <ArrowRight size={18} /></button>
          <button className="btn btn-ghost btn-full" onClick={() => flash('Opening support…')}><HelpCircle size={16} /> Need help signing in?</button>
          <p style={{ fontSize: 12.5, color: 'var(--text-tertiary)', textAlign: 'center', marginTop: 28, lineHeight: 1.6 }}>By continuing you agree to Vizehelp's Terms of Service & Privacy Policy and to receive SMS verification messages.</p>
        </div>
      </div>
    </div>
  );

  // =====================================================
  // SCREEN: OTP (US-003, US-004)
  // =====================================================
  if (screen === 'otp') return (
    <div className="split-layout animate-fade">
      {simDock}
      <div className="split-left">
        <Logo light />
        <div>
          <h1 className="hero-title">Verify it's<br />really you.</h1>
          <p className="hero-subtitle">A one-time 4-digit code keeps your enterprise account and earnings secure.</p>
        </div>
        <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>© 2026 Vizehelp Inc.</div>
      </div>
      <div className="split-right">
        <div className="form-container animate-fade">
          <div style={{ width: 60, height: 60, borderRadius: 16, background: 'var(--grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 26, color: '#fff', boxShadow: 'var(--shadow-brand)' }}><Lock size={28} /></div>
          <h2 style={{ fontSize: 30, marginBottom: 10 }}>Enter your code</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 30, fontSize: 15.5 }}>Sent to <b style={{ color: 'var(--text-primary)' }}>+1 {phone || '(555) 000-0000'}</b> for <b style={{ color: 'var(--text-primary)' }}>{inviteId}</b>.</p>
          <div className="form-group">
            <input className="form-input input-pin" placeholder="0000" maxLength={4} inputMode="numeric" value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); setOtpErr(''); }} style={{ borderColor: otpErr ? 'var(--danger)' : undefined }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 13.5 }}>
              <span style={{ color: otpErr ? 'var(--danger)' : 'var(--text-tertiary)', fontWeight: otpErr ? 600 : 400 }}>{otpErr || `Code expires in ${mmss(otpTimer)}`}</span>
              <span style={{ color: otpTimer === 0 ? 'var(--brand)' : 'var(--text-tertiary)', fontWeight: 600, cursor: otpTimer === 0 ? 'pointer' : 'default' }} onClick={() => { if (otpTimer === 0) { setOtpTimer(300); flash('New code sent'); } }}>Resend code</span>
            </div>
          </div>
          <button className="btn btn-primary btn-full btn-lg" onClick={verifyOtp} style={{ margin: '14px 0' }}>Verify & continue</button>
          <button className="btn btn-outline btn-full" onClick={() => setScreen('login')}><ChevronLeft size={16} /> Change phone number</button>
          <p style={{ fontSize: 12.5, color: 'var(--text-tertiary)', textAlign: 'center', marginTop: 22 }}>Demo tip: any 4 digits work. Pick a status in the console below.</p>
        </div>
      </div>
    </div>
  );

  // =====================================================
  // SCREEN: STATUS (pending / rejection / suspended) — US-013/014/015
  // =====================================================
  if (['pending', 'rejection', 'suspended'].includes(screen)) {
    const cfg = {
      pending: { ic: <Clock size={42} />, tone: 'var(--warning)', toneBg: 'var(--warning-bg)', title: 'Application under review', text: 'Your profile has been submitted to ABC Home Services. Most applications are reviewed within 24–48 hours. We\'ll notify you the moment a decision is made.' },
      rejection: { ic: <AlertCircle size={42} />, tone: 'var(--brand)', toneBg: 'var(--brand-light)', title: 'Action required', text: 'Your application was reviewed and one section needs a correction. Update the requested item and resubmit for approval.' },
      suspended: { ic: <Lock size={42} />, tone: 'var(--danger)', toneBg: 'var(--danger-bg)', title: 'Account suspended', text: 'Your Buddy account is temporarily suspended. You can\'t access the dashboard or accept jobs until it is reactivated by your enterprise.' },
    }[screen];
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'var(--bg-app)' }} className="animate-fade">
        {simDock}
        <div className="card" style={{ maxWidth: 600, width: '100%', padding: 48, textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
          <Logo />
          <div style={{ width: 92, height: 92, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '36px auto 24px', background: cfg.toneBg, color: cfg.tone }}>{cfg.ic}</div>
          <h1 style={{ fontSize: 30, marginBottom: 14 }}>{cfg.title}</h1>
          <p style={{ fontSize: 15.5, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 28, maxWidth: 460, marginInline: 'auto' }}>{cfg.text}</p>

          {screen === 'pending' && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 30, flexWrap: 'wrap' }}>
              {['Submitted', 'In review', 'Decision'].map((s, i) => (
                <span key={s} className={`badge ${i === 1 ? 'badge-warning' : i === 0 ? 'badge-success' : 'badge-neutral'}`} style={{ padding: '7px 14px' }}>{i === 0 && <Check size={12} />}{i === 1 && <Clock size={12} />}{s}</span>
              ))}
            </div>
          )}
          {screen === 'rejection' && (
            <div className="card" style={{ background: 'var(--bg-surface-2)', borderLeft: '4px solid var(--brand)', textAlign: 'left', marginBottom: 28 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand)', marginBottom: 8, letterSpacing: 1 }}>Admin note · Identity Documents</div>
              <p style={{ fontSize: 14.5, lineHeight: 1.6 }}>"Your driver's license image is blurry. Please re-upload a clear, well-lit photo of the front and back."</p>
            </div>
          )}
          {screen === 'suspended' && (
            <div className="card" style={{ background: 'var(--bg-surface-2)', borderLeft: '4px solid var(--danger)', textAlign: 'left', marginBottom: 28 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--danger)', marginBottom: 8, letterSpacing: 1 }}>Reason for suspension</div>
              <p style={{ fontSize: 14.5, lineHeight: 1.6 }}>Expired driver's license detected during a routine compliance audit. Contact your enterprise admin to reactivate.</p>
            </div>
          )}

          <div className="grid-2">
            {screen === 'rejection' ? (
              <button className="btn btn-primary btn-full" onClick={() => { setStep('identity'); setScreen('onboarding'); }}><Upload size={16} /> Re-upload documents</button>
            ) : screen === 'pending' ? (
              <button className="btn btn-primary btn-full" onClick={() => { setSimStatus('approved'); setScreen('dashboard'); }}><Eye size={16} /> Preview dashboard</button>
            ) : (
              <button className="btn btn-primary btn-full" onClick={() => flash('Connecting to support…')}><Headphones size={16} /> Contact support</button>
            )}
            <button className="btn btn-outline btn-full" onClick={goLogout}><LogOut size={16} /> Log out</button>
          </div>
        </div>
        {toastEl}
      </div>
    );
  }

  // =====================================================
  // SCREEN: ONBOARDING (US-005 → US-012)
  // =====================================================
  if (screen === 'onboarding') {
    const navBtns = (
      <div style={{ display: 'flex', gap: 12, marginTop: 36 }}>
        <button className="btn btn-secondary" onClick={prevStep}><ChevronLeft size={18} /> Back</button>
        <button className="btn btn-primary" onClick={nextStep}>Save & continue <ArrowRight size={16} /></button>
      </div>
    );
    return (
      <div className="app-layout animate-fade" style={{ background: 'var(--bg-app)' }}>
        {simDock}
        {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}
        <div className={`sidebar ${sidebarOpen ? 'open' : ''}`} style={{ width: 320 }}>
          <div className="sidebar-header"><Logo light /></div>
          <div className="sidebar-content">
            <div className="nav-section">Application steps</div>
            {OB_STEPS.map((s, i) => (
              <div key={s.id} className={`step-rail ${i === idx ? 'curr' : ''}`} style={{ opacity: i > idx ? 0.55 : 1, cursor: i <= idx ? 'pointer' : 'default' }} onClick={() => { if (i <= idx) setStep(s.id); }}>
                <div className={`step-num ${i < idx ? 'past' : i === idx ? 'curr' : ''}`}>{i < idx ? <Check size={14} /> : i + 1}</div>
                <div><div style={{ fontSize: 14, fontWeight: i === idx ? 700 : 600, color: '#fff' }}>{s.label}</div><div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{s.sub}</div></div>
              </div>
            ))}
          </div>
          <div className="sidebar-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 8 }}><span>Overall progress</span><span>{obPct}%</span></div>
            <div className="progress-track" style={{ background: 'rgba(255,255,255,0.15)' }}><div className="progress-fill" style={{ width: `${obPct}%` }} /></div>
          </div>
        </div>

        <div className="main-content">
          <div className="topbar">
            <button className="menu-btn icon-btn" onClick={() => setSidebarOpen(true)}><Menu size={18} /></button>
            <div><div style={{ fontWeight: 700, fontSize: 15 }}>{ENTERPRISE.name}</div><div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>Buddy onboarding · Step {idx + 1} of {OB_STEPS.length}</div></div>
            <button className="btn btn-ghost btn-sm" onClick={goLogout}><LogOut size={15} /> Exit</button>
          </div>
          <div className="page-content">
            <div style={{ maxWidth: 760, margin: '0 auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
                <div style={{ width: 50, height: 50, borderRadius: 14, background: 'var(--brand-light)', color: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic name={OB_STEPS[idx].icon} size={24} /></div>
                <span className="badge badge-blue">Step {idx + 1} / {OB_STEPS.length}</span>
              </div>

              {/* TERMS & CONSENT (US-008) */}
              {step === 'terms' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Terms & consent</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Review and acknowledge the agreements required to operate on the Vizehelp platform.</p>
                  <div className="card card-pad-sm" style={{ background: 'var(--grad-soft)', border: 'none', marginBottom: 24 }}>
                    <p style={{ color: 'var(--brand-strong)', fontSize: 14.5, fontWeight: 600, lineHeight: 1.6 }}>By continuing you authorize background screening, GPS telemetry during active jobs, and electronic consent under applicable US law.</p>
                  </div>
                  <div className="grid-2" style={{ marginBottom: 8 }}>
                    {[['tos', 'Terms of Service'], ['privacy', 'Privacy Policy'], ['nda', 'Non-Disclosure Agreement'], ['esign', 'E-Signature Authorization']].map(([k, t]) => (
                      <label key={k} className={`tile ${consents[k] ? 'selected' : ''}`} style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
                        <input type="checkbox" checked={consents[k]} onChange={(e) => setConsents({ ...consents, [k]: e.target.checked })} style={{ width: 18, height: 18, marginTop: 2, accentColor: 'var(--brand)' }} />
                        <div><div style={{ fontWeight: 700, fontSize: 14.5 }}>{t}</div><p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Read & acknowledge</p></div>
                      </label>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                    <button className="btn btn-outline" onClick={() => setScreen('login')}>Cancel</button>
                    <button className="btn btn-primary" disabled={!Object.values(consents).every(Boolean)} onClick={nextStep}>Accept all & continue <ArrowRight size={16} /></button>
                  </div>
                </div>
              )}

              {/* PROFILE (US-005) */}
              {step === 'profile' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Basic profile</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Enter your details exactly as they appear on your government ID.</p>
                  <div style={{ display: 'flex', gap: 28, alignItems: 'center', marginBottom: 24 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ width: 104, height: 104, borderRadius: '50%', background: 'var(--grad-soft)', border: '2px dashed var(--brand)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--brand)', cursor: 'pointer' }}><Camera size={28} /></div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 8 }}>Add photo</div>
                    </div>
                    <div style={{ flex: 1 }} className="grid-2">
                      <div className="form-group" style={{ marginBottom: 0 }}><label className="form-label">First name</label><input className="form-input" value={pf.firstName} onChange={(e) => setPf({ ...pf, firstName: e.target.value })} /></div>
                      <div className="form-group" style={{ marginBottom: 0 }}><label className="form-label">Last name</label><input className="form-input" value={pf.lastName} onChange={(e) => setPf({ ...pf, lastName: e.target.value })} /></div>
                    </div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group span-2"><label className="form-label">Email address</label><input className="form-input" value={pf.email} onChange={(e) => setPf({ ...pf, email: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Date of birth</label><input className="form-input" type="date" value={pf.dob} onChange={(e) => setPf({ ...pf, dob: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Preferred language</label><select className="form-input" value={pf.lang} onChange={(e) => setPf({ ...pf, lang: e.target.value })}><option>English</option><option>Spanish</option><option>Vietnamese</option></select></div>
                  </div>
                  {navBtns}
                </div>
              )}

              {/* ADDRESS (US-005) */}
              {step === 'address' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>USA address</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Your dispatch radius is calculated from this location.</p>
                  <div className="grid-2">
                    <div className="form-group span-2"><label className="form-label">Street address</label><input className="form-input" value={af.street} onChange={(e) => setAf({ ...af, street: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Apartment / unit</label><input className="form-input" value={af.apt} onChange={(e) => setAf({ ...af, apt: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">City</label><input className="form-input" value={af.city} onChange={(e) => setAf({ ...af, city: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">State</label><input className="form-input" value={af.state} onChange={(e) => setAf({ ...af, state: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">ZIP code</label><input className="form-input" value={af.zip} onChange={(e) => setAf({ ...af, zip: e.target.value })} /></div>
                    <div className="form-group span-2"><label className="form-label">Service radius — {af.miles} miles</label><input type="range" min="5" max="50" value={af.miles} onChange={(e) => setAf({ ...af, miles: e.target.value })} style={{ width: '100%', accentColor: 'var(--brand)' }} /></div>
                  </div>
                  {navBtns}
                </div>
              )}

              {/* IDENTITY (US-007) */}
              {step === 'identity' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Identity documents</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Upload a government-issued ID to verify your identity.</p>
                  <div className="form-group"><label className="form-label">Document type</label><select className="form-input" value={idf.type} onChange={(e) => setIdf({ ...idf, type: e.target.value })}><option>Driver's License</option><option>State ID</option><option>US Passport</option></select></div>
                  <div className="grid-3" style={{ marginBottom: 8 }}>
                    <UploadTile done={idf.front} label="Front of ID" sub="JPG/PNG" onClick={() => setIdf({ ...idf, front: true })} />
                    <UploadTile done={idf.back} label="Back of ID" sub="JPG/PNG" onClick={() => setIdf({ ...idf, back: true })} />
                    <UploadTile done={idf.selfie} label="Selfie check" sub="Liveness" onClick={() => setIdf({ ...idf, selfie: true })} />
                  </div>
                  {navBtns}
                </div>
              )}

              {/* BACKGROUND (US-008) */}
              {step === 'background' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Background check</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Provide consent for standard enterprise screening (FCRA).</p>
                  <label className="card" style={{ display: 'flex', gap: 16, cursor: 'pointer', borderLeft: '4px solid var(--brand)' }}>
                    <input type="checkbox" checked={bgOk} onChange={(e) => setBgOk(e.target.checked)} style={{ width: 20, height: 20, marginTop: 2, accentColor: 'var(--brand)' }} />
                    <div><div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>FCRA Background Check Consent</div><p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>I authorize {ENTERPRISE.name} and Vizehelp to obtain consumer reports and/or investigative consumer reports about me in connection with my application to operate as an independent contractor.</p></div>
                  </label>
                  <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                    <button className="btn btn-secondary" onClick={prevStep}><ChevronLeft size={18} /> Back</button>
                    <button className="btn btn-primary" disabled={!bgOk} onClick={nextStep}>Authorize & continue <ArrowRight size={16} /></button>
                  </div>
                </div>
              )}

              {/* TRAINING (US-010) — NEW */}
              {step === 'training' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Required training</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 24 }}>Complete these modules to become eligible for your assigned services.</p>
                  {(() => { const done = Object.values(training).filter(Boolean).length; const pct = Math.round((done / TRAINING.length) * 100); return (
                    <div className="card card-pad-sm" style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 16 }}>
                      <div style={{ flex: 1 }}><div style={{ fontWeight: 700, marginBottom: 8 }}>{done} of {TRAINING.length} modules complete</div><div className="progress-track"><div className="progress-fill" style={{ width: `${pct}%` }} /></div></div>
                      <span className="badge badge-blue" style={{ fontSize: 14, padding: '8px 14px' }}>{pct}%</span>
                    </div>
                  ); })()}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {TRAINING.map((t) => (
                      <div key={t.id} className="card card-pad-sm" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ width: 46, height: 46, borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: training[t.id] ? 'var(--success-bg)' : 'var(--brand-light)', color: training[t.id] ? 'var(--success)' : 'var(--brand)' }}>{training[t.id] ? <Check size={22} /> : <PlayCircle size={22} />}</div>
                        <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 15 }}>{t.title}</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t.desc} · {t.mins} min</div></div>
                        {training[t.id] ? <span className="badge badge-success"><Check size={12} /> Done</span> : <button className="btn btn-outline btn-sm" onClick={() => setTraining({ ...training, [t.id]: true })}>Start</button>}
                      </div>
                    ))}
                  </div>
                  {navBtns}
                </div>
              )}

              {/* TAX (US-011) */}
              {step === 'tax' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Tax information (W-9)</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Provide your taxpayer details for annual 1099 processing.</p>
                  <div className="grid-2">
                    <div className="form-group span-2"><label className="form-label">Federal tax classification</label><select className="form-input" value={tf.cls} onChange={(e) => setTf({ ...tf, cls: e.target.value })}><option>Individual / Sole Proprietor</option><option>Single-member LLC</option><option>C Corporation</option><option>S Corporation</option></select></div>
                    <div className="form-group span-2"><label className="form-label">SSN / EIN</label><input className="form-input" type="password" value={tf.tin} onChange={(e) => setTf({ ...tf, tin: e.target.value })} placeholder="XXX-XX-XXXX" /></div>
                  </div>
                  <label style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}><input type="checkbox" checked={tf.certify} onChange={(e) => setTf({ ...tf, certify: e.target.checked })} style={{ width: 18, height: 18, accentColor: 'var(--brand)' }} /> I certify the information above is correct under penalty of perjury.</label>
                  <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
                    <button className="btn btn-secondary" onClick={prevStep}><ChevronLeft size={18} /> Back</button>
                    <button className="btn btn-primary" disabled={!tf.certify} onClick={nextStep}>Save & continue <ArrowRight size={16} /></button>
                  </div>
                </div>
              )}

              {/* PAYOUT (US-011) */}
              {step === 'payout' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Payout setup</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Link your US bank account for direct deposit of earnings in USD.</p>
                  <div className="grid-2">
                    <div className="form-group span-2"><label className="form-label">Account holder name</label><input className="form-input" value={payf.holder} onChange={(e) => setPayf({ ...payf, holder: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Routing number</label><input className="form-input" value={payf.routing} onChange={(e) => setPayf({ ...payf, routing: e.target.value })} placeholder="9 digits" /></div>
                    <div className="form-group"><label className="form-label">Account number</label><input className="form-input" type="password" value={payf.account} onChange={(e) => setPayf({ ...payf, account: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Account type</label><select className="form-input" value={payf.type} onChange={(e) => setPayf({ ...payf, type: e.target.value })}><option>Checking</option><option>Savings</option></select></div>
                    <div className="form-group"><label className="form-label">Bank</label><input className="form-input" value={payf.bank} onChange={(e) => setPayf({ ...payf, bank: e.target.value })} /></div>
                  </div>
                  <div className="card card-pad-sm" style={{ background: 'var(--sky-soft)', border: 'none', display: 'flex', gap: 10, alignItems: 'center', color: 'var(--sky)', fontSize: 13.5, fontWeight: 600 }}><Lock size={16} /> Bank details are encrypted and never shared with customers.</div>
                  {navBtns}
                </div>
              )}

              {/* EMERGENCY (US-006) */}
              {step === 'emergency' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Emergency contact</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Who should we reach during a safety-related situation on a job?</p>
                  <div className="grid-2">
                    <div className="form-group"><label className="form-label">Contact name</label><input className="form-input" value={emf.name} onChange={(e) => setEmf({ ...emf, name: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Relationship</label><input className="form-input" value={emf.rel} onChange={(e) => setEmf({ ...emf, rel: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Phone number</label><input className="form-input" value={emf.phone} onChange={(e) => setEmf({ ...emf, phone: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">Alternate phone (optional)</label><input className="form-input" placeholder="(555) 000-0000" /></div>
                  </div>
                  {navBtns}
                </div>
              )}

              {/* AVAILABILITY (US-019) */}
              {step === 'availability' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Availability</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Set the days and hours you're open to receiving scheduled jobs.</p>
                  <div className="form-group"><label className="form-label">Working days</label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{WEEK_DAYS.map((d) => (
                      <div key={d} className={`pill pill-day ${avf.days.includes(d) ? 'active' : ''}`} onClick={() => setAvf({ ...avf, days: avf.days.includes(d) ? avf.days.filter((x) => x !== d) : [...avf.days, d] })}>{d[0]}</div>
                    ))}</div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group"><label className="form-label">Start time</label><input className="form-input" type="time" value={avf.start} onChange={(e) => setAvf({ ...avf, start: e.target.value })} /></div>
                    <div className="form-group"><label className="form-label">End time</label><input className="form-input" type="time" value={avf.end} onChange={(e) => setAvf({ ...avf, end: e.target.value })} /></div>
                  </div>
                  {navBtns}
                </div>
              )}

              {/* SERVICES (US-009) */}
              {step === 'services' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Service preferences</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Choose the enterprise-approved services you'd like to perform.</p>
                  <div className="grid-2">
                    {SERVICES.map((s) => (
                      <div key={s.id} className={`tile ${svcs.includes(s.id) ? 'selected' : ''}`} onClick={() => setSvcs(svcs.includes(s.id) ? svcs.filter((x) => x !== s.id) : [...svcs, s.id])}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--brand-light)', color: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}><Ic name={s.icon} size={20} /></div>
                          {svcs.includes(s.id) && <CheckCircle size={20} style={{ color: 'var(--brand)' }} />}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{s.label}</div>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '4px 0 8px' }}>{s.desc}</p>
                        <span className="badge badge-sky">{s.rate} / job</span>
                      </div>
                    ))}
                  </div>
                  {navBtns}
                </div>
              )}

              {/* REVIEW (US-012) */}
              {step === 'review' && (
                <div className="animate-fade">
                  <h1 style={{ fontSize: 34, margin: '12px 0 10px' }}>Review & submit 🎉</h1>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Everything's complete. Review your sections, then submit to {ENTERPRISE.name}.</p>
                  <div className="grid-2" style={{ marginBottom: 24 }}>
                    {OB_STEPS.slice(0, 11).map((s) => (
                      <div key={s.id} className="card card-pad-sm" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => setStep(s.id)}>
                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--brand-light)', color: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic name={s.icon} size={18} /></div><div style={{ fontWeight: 600, fontSize: 14.5 }}>{s.label}</div></div>
                        <span className="badge badge-success"><Check size={12} /> Done</span>
                      </div>
                    ))}
                  </div>
                  <div className="card" style={{ background: 'var(--success-bg)', border: 'none', display: 'flex', gap: 14, alignItems: 'center', color: 'var(--success)', marginBottom: 24 }}><CheckCircle size={24} /><div style={{ fontWeight: 600, fontSize: 14.5 }}>Your enterprise admin will review your application within 24–48 hours of submission.</div></div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn btn-secondary" onClick={prevStep}><ChevronLeft size={18} /> Back</button>
                    <button className="btn btn-primary btn-lg" onClick={() => setScreen('pending')}><Check size={18} /> Submit application</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {toastEl}
      </div>
    );
  }

  // =====================================================
  // DASHBOARD (approved) — US-016+
  // =====================================================
  const NAV = [
    { sec: 'Main' },
    { id: 'home', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'available', label: 'Available Jobs', icon: <Search size={18} /> },
    { id: 'active', label: 'Active Job', icon: <Briefcase size={18} />, dot: !!aJob },
    { id: 'schedule', label: 'Availability', icon: <Calendar size={18} /> },
    { sec: 'Earnings' },
    { id: 'earnings', label: 'Earnings', icon: <Wallet size={18} /> },
    { id: 'history', label: 'Job History', icon: <Clock size={18} /> },
    { sec: 'Account' },
    { id: 'profile', label: 'My Profile', icon: <User size={18} /> },
    { id: 'documents', label: 'Documents', icon: <FileText size={18} /> },
    { id: 'notifs', label: 'Notifications', icon: <Bell size={18} />, badge: unread },
    { id: 'support', label: 'Help & Support', icon: <HelpCircle size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  const go = (t) => { setTab(t); setSidebarOpen(false); };

  return (
    <div className="app-layout animate-fade">
      {simDock}
      {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header"><Logo light /></div>
        <div className="sidebar-content">
          {NAV.map((n, i) => n.sec ? <div key={i} className="nav-section">{n.sec}</div> : (
            <button key={n.id} className={`nav-item ${tab === n.id ? 'active' : ''}`} onClick={() => go(n.id)}>
              {n.icon} {n.label}
              {n.dot && <span className="nav-dot" />}
              {n.badge > 0 && <span className="badge badge-danger" style={{ marginLeft: 'auto' }}>{n.badge}</span>}
            </button>
          ))}
        </div>
        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="avatar">{pf.firstName[0]}{pf.lastName[0]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pf.firstName} {pf.lastName}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>Approved Buddy</div>
            </div>
            <button style={{ color: 'rgba(255,255,255,0.6)' }} onClick={goLogout}><LogOut size={18} /></button>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="menu-btn icon-btn" onClick={() => setSidebarOpen(true)}><Menu size={18} /></button>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Building2 size={16} style={{ color: 'var(--brand)' }} /> {ENTERPRISE.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{ENTERPRISE.city}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="pill" style={{ background: locationOn ? 'var(--success-bg)' : 'var(--bg-input)', color: locationOn ? 'var(--success)' : 'var(--text-secondary)' }} onClick={() => setShowLocation(true)}>
              <LocateFixed size={15} /> <span style={{ display: window.innerWidth < 560 ? 'none' : 'inline' }}>{locationOn ? 'Location on' : 'Location off'}</span>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 6px 6px 14px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: online ? 'var(--success)' : 'var(--text-secondary)' }}>{online ? 'Online' : 'Offline'}</span>
              <Toggle on={online} onClick={toggleOnline} />
            </div>
            <button className="icon-btn" style={{ color: 'var(--danger)' }} onClick={() => setShowSafety(true)} title="Safety toolkit"><Shield size={18} /></button>
            <button className="icon-btn" onClick={() => go('notifs')}><Bell size={18} />{unread > 0 && <span className="dot" />}</button>
          </div>
        </div>

        <div className="page-content">
          <div className="page-narrow">
            {tab === 'home' && renderHome()}
            {tab === 'available' && renderAvailable()}
            {tab === 'active' && renderActive()}
            {tab === 'schedule' && renderSchedule()}
            {tab === 'earnings' && renderEarnings()}
            {tab === 'history' && renderHistory()}
            {tab === 'profile' && renderProfile()}
            {tab === 'documents' && renderDocuments()}
            {tab === 'notifs' && renderNotifs()}
            {tab === 'support' && renderSupport()}
            {tab === 'settings' && renderSettings()}
          </div>
        </div>
      </div>

      {/* ===== GLOBAL MODALS ===== */}
      {detailJob && renderDetailModal()}
      {showDecline && (
        <Modal title="Decline this job" sub="Tell your enterprise why you can't take it." icon={<XCircle size={22} />} accent="var(--danger)" onClose={() => setShowDecline(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 22 }}>
            {DECLINE_REASONS.map((r) => (
              <label key={r} className={`tile ${declineReason === r ? 'selected' : ''}`} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 14 }}>
                <input type="radio" name="dec" checked={declineReason === r} onChange={() => setDeclineReason(r)} style={{ accentColor: 'var(--brand)' }} /><span style={{ fontWeight: 600, fontSize: 14.5 }}>{r}</span>
              </label>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-outline btn-full" onClick={() => setShowDecline(false)}>Cancel</button>
            <button className="btn btn-danger btn-full" disabled={!declineReason} onClick={() => { setShowDecline(false); setAJob(null); setJStep(null); setTab('available'); flash(`Declined: ${declineReason}`); setDeclineReason(''); }}>Confirm decline</button>
          </div>
        </Modal>
      )}
      {showCancel && (
        <Modal title="Cancel accepted job" sub="Cancellations may affect your reliability score." icon={<AlertCircle size={22} />} accent="var(--danger)" onClose={() => setShowCancel(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 22 }}>
            {CANCEL_REASONS.map((r) => (
              <label key={r} className={`tile ${cancelReason === r ? 'selected' : ''}`} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 14 }}>
                <input type="radio" name="can" checked={cancelReason === r} onChange={() => setCancelReason(r)} style={{ accentColor: 'var(--brand)' }} /><span style={{ fontWeight: 600, fontSize: 14.5 }}>{r}</span>
              </label>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-outline btn-full" onClick={() => setShowCancel(false)}>Keep job</button>
            <button className="btn btn-danger btn-full" disabled={!cancelReason} onClick={() => { setJobs((p) => [{ ...aJob, status: 'cancelled', cancelReason }, ...p]); setShowCancel(false); setAJob(null); setJStep(null); setTab('home'); flash(`Job cancelled: ${cancelReason}`); setCancelReason(''); }}>Confirm cancellation</button>
          </div>
        </Modal>
      )}
      {showSafety && (
        <Modal title="Safety toolkit" sub="Immediate help during a job. In danger? Call 911." icon={<Siren size={22} />} accent="var(--danger)" onClose={() => setShowSafety(false)}>
          <div className="grid-2" style={{ marginBottom: 16 }}>
            <button className="btn btn-danger" style={{ padding: 18 }} onClick={() => flash('Calling 911…')}><Phone size={18} /> Call 911</button>
            <button className="btn btn-danger" style={{ padding: 18 }} onClick={() => flash('SOS alert sent to enterprise')}><Siren size={18} /> SOS alert</button>
            <button className="btn btn-outline" style={{ padding: 18 }} onClick={() => flash('Calling Vizehelp support…')}><Headphones size={18} /> Call support</button>
            <button className="btn btn-outline" style={{ padding: 18 }} onClick={() => flash('Live location shared')}><MapPinned size={18} /> Share location</button>
          </div>
          <div className="card card-pad-sm" style={{ background: 'var(--bg-surface-2)', border: 'none', fontSize: 13.5, color: 'var(--text-secondary)' }}>Emergency contact on file: <b style={{ color: 'var(--text-primary)' }}>{emf.name}</b> ({emf.rel}) · {emf.phone}</div>
        </Modal>
      )}
      {showLocation && (
        <Modal title="Enable location" sub="Required for job allocation, navigation & arrival proof." icon={<Crosshair size={22} />} onClose={() => setShowLocation(false)}>
          <div className="map map-light" style={{ height: 170, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--brand)', boxShadow: '0 0 0 8px var(--brand-soft)', position: 'relative', zIndex: 1 }} />
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
            {['Receive nearby job dispatches', 'Turn-by-turn navigation to customers', 'GPS arrival verification & live trip safety'].map((t) => (
              <li key={t} style={{ display: 'flex', gap: 10, fontSize: 14, alignItems: 'center' }}><CheckCircle size={17} style={{ color: 'var(--success)' }} /> {t}</li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-outline btn-full" onClick={() => setShowLocation(false)}>Not now</button>
            <button className="btn btn-primary btn-full" onClick={() => { setLocationOn(true); setShowLocation(false); setOnline(true); flash('Location enabled — you are online'); }}>Enable location</button>
          </div>
        </Modal>
      )}
      {toastEl}
    </div>
  );

  // =====================================================
  // DASHBOARD TAB RENDERERS
  // =====================================================
  function renderHome() {
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Good morning, {pf.firstName} 👋</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Here's your snapshot for today, {ENTERPRISE.city.split(',')[0]}.</p>

        {!locationOn && online && (
          <div className="card card-pad-sm" style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14, background: 'var(--warning-bg)', border: 'none' }}>
            <Crosshair size={22} style={{ color: 'var(--warning)' }} />
            <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--warning)' }}>Location is off</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Enable location to receive job dispatches and navigate.</div></div>
            <button className="btn btn-sm" style={{ background: 'var(--warning)', color: '#fff' }} onClick={() => setShowLocation(true)}>Enable</button>
          </div>
        )}

        <div className="grid-4" style={{ marginBottom: 24 }}>
          <StatCard icon={<Wallet size={24} />} bg="var(--success-bg)" color="var(--success)" value={`$${earnings.today}`} label="Today's earnings" />
          <StatCard icon={<Briefcase size={24} />} bg="var(--brand-light)" color="var(--brand)" value={earnings.count} label="Jobs completed" />
          <StatCard icon={<Star size={24} />} bg="var(--warning-bg)" color="var(--warning)" value="4.9" label="Avg. rating" />
          <StatCard icon={<TrendingUp size={24} />} bg="var(--sky-soft)" color="var(--sky)" value={`$${earnings.week}`} label="This week" />
        </div>

        <div className="grid-21">
          <div className="card">
            <div className="card-header"><div><div className="card-title">Recent activity</div><div className="card-sub">Your latest jobs</div></div><button className="btn btn-ghost btn-sm" onClick={() => go('history')}>View all <ChevronRight size={15} /></button></div>
            {jobs.slice(0, 5).map((j, i) => (
              <div key={j.id} style={{ padding: '14px 0', borderBottom: i < 4 ? '1px solid var(--border-light)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center', minWidth: 0 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 11, flexShrink: 0, background: 'var(--brand-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand)' }}><Ic name={SVC(j.svc)?.icon || 'Briefcase'} size={19} /></div>
                  <div style={{ minWidth: 0 }}><div style={{ fontWeight: 700, fontSize: 14.5 }}>{j.type}</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{j.date} · {j.id}</div></div>
                </div>
                <div style={{ textAlign: 'right' }}><div style={{ fontWeight: 800, fontSize: 16, color: 'var(--success)' }}>${j.earn}</div><StatusPill status={j.status} /></div>
              </div>
            ))}
          </div>

          <div className="hero-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>AVAILABILITY</span>
              {online ? <div className="live-dot" /> : <Power size={18} style={{ color: 'rgba(255,255,255,0.6)' }} />}
            </div>
            <h3 style={{ color: '#fff', fontSize: 24, marginBottom: 8 }}>{online ? "You're online" : "You're offline"}</h3>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>{online ? 'Ready to receive dispatches across your service area.' : 'Go online to start receiving job assignments.'}</p>
            <button className="btn btn-full" style={{ background: '#fff', color: 'var(--brand-strong)' }} onClick={toggleOnline}>{online ? 'Go offline' : 'Go online'}</button>
            <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.15)', margin: '22px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}><span style={{ color: 'rgba(255,255,255,0.65)' }}>Pending payout</span><b>${earnings.pending}.00</b></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginTop: 10 }}><span style={{ color: 'rgba(255,255,255,0.65)' }}>This month</span><b>${earnings.month}.00</b></div>
          </div>
        </div>
      </div>
    );
  }

  function renderAvailable() {
    const open = jobs.filter((j) => j.status === 'new');
    return (
      <div className="animate-fade">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
          <div><h1 style={{ fontSize: 30, marginBottom: 6 }}>Available jobs</h1><p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Open assignments matched to your area & services.</p></div>
          <button className="btn btn-outline btn-sm"><Filter size={15} /> Filter area</button>
        </div>
        {!online ? (
          <EmptyState icon={<Power size={36} />} title="You're offline" text="Go online to view and accept jobs available in your service area." action={<button className="btn btn-primary" onClick={toggleOnline}>Go online</button>} />
        ) : open.length === 0 ? (
          <EmptyState icon={<Search size={36} />} title="No open jobs right now" text="New dispatches will appear here automatically. Keep your status online to get matched." />
        ) : (
          <div className="grid-2">
            {open.map((j) => (
              <div key={j.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--brand-light)', color: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic name={SVC(j.svc)?.icon || 'Briefcase'} size={22} /></div>
                    <div><div style={{ fontWeight: 700, fontSize: 16 }}>{j.type}</div><span className={`badge ${j.priority === 'high' ? 'badge-danger' : j.priority === 'med' ? 'badge-warning' : 'badge-neutral'}`} style={{ marginTop: 2 }}>{j.priority === 'high' ? 'High priority' : j.priority === 'med' ? 'Standard' : 'Low priority'}</span></div>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 24, color: 'var(--success)' }}>${j.earn}</div>
                </div>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 6, display: 'flex', gap: 7, alignItems: 'center' }}><MapPin size={15} /> {j.loc}</div>
                <div style={{ display: 'flex', gap: 16, fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 18 }}><span><b style={{ color: 'var(--text-primary)' }}>{j.dist}</b> away</span><span>⏱ {j.dur}</span><span>SLA {j.sla}</span></div>
                <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                  <button className="btn btn-outline btn-full btn-sm" onClick={() => setDetailJob(j)}>View details</button>
                  <button className="btn btn-primary btn-full btn-sm" onClick={() => acceptFromList(j)}>Accept</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function renderDetailModal() {
    const j = detailJob;
    return (
      <Modal title={j.type} sub={`${j.id} · ${j.area}`} icon={<Ic name={SVC(j.svc)?.icon || 'Briefcase'} size={22} />} onClose={() => setDetailJob(null)} max={580}>
        <div className="map map-light" style={{ height: 150, marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="badge" style={{ background: '#fff', boxShadow: 'var(--shadow-sm)', position: 'relative', zIndex: 1, padding: '8px 14px' }}><MapPin size={14} style={{ color: 'var(--brand)' }} /> {j.dist} away</div>
        </div>
        <div className="grid-2" style={{ gap: 16, marginBottom: 18 }}>
          <KV label="Estimated earnings" value={`$${j.earn}.00`} color="var(--success)" />
          <KV label="Duration" value={j.dur} />
          <KV label="Arrival SLA" value={j.sla} />
          <KV label="Payment" value={j.pay} />
          <div className="span-2"><KV label="Customer" value={`${j.customer} · ${j.phone}`} /></div>
          <div className="span-2"><KV label="Location" value={j.loc} /></div>
        </div>
        <div className="card card-pad-sm" style={{ background: 'var(--bg-surface-2)', border: 'none', marginBottom: 14 }}><div className="kv-label">Instructions</div><p style={{ fontSize: 14, lineHeight: 1.6 }}>{j.instr}</p></div>
        {j.tools && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>{j.tools.map((t) => <span key={t} className="badge badge-sky"><ClipboardList size={12} /> {t}</span>)}</div>}
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-outline btn-full" onClick={() => { setDetailJob(null); setShowDecline(true); }}>Decline</button>
          <button className="btn btn-primary btn-full" onClick={() => acceptFromList(j)}><Check size={16} /> Accept job</button>
        </div>
      </Modal>
    );
  }

  function renderActive() {
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 24 }}>Active assignment</h1>
        {!aJob ? (
          <EmptyState icon={<Briefcase size={36} />} title="No active job" text="You're not currently on a job. Accept one from Available Jobs or wait for a dispatch while online." action={<button className="btn btn-primary" onClick={() => go('available')}>Browse available jobs</button>} />
        ) : (
          <div className="grid-21">
            <div>{renderActivePanel()}</div>
            <div>
              <div className="card" style={{ position: 'sticky', top: 96 }}>
                <div className="card-header"><div className="card-title">Job reference</div><span className="badge badge-blue">{aJob.id}</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <KV label="Service" value={aJob.type} />
                  <KV label="Customer" value={aJob.customer} />
                  <KV label="Phone" value={aJob.phone} />
                  <KV label="Location" value={aJob.loc} />
                  <hr className="divider" />
                  <KV label="Estimated earnings" value={`$${aJob.earn}.00`} big color="var(--success)" />
                </div>
                {jStep && !['dispatched', 'waiting'].includes(jStep) && (
                  <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <button className="btn btn-outline btn-full" onClick={() => flash(`Calling ${aJob.customer}…`)}><Phone size={16} /> Call customer</button>
                    <button className="btn btn-danger-soft btn-full" onClick={() => setShowSafety(true)}><Shield size={16} /> Safety toolkit</button>
                    <button className="btn btn-ghost btn-full" style={{ color: 'var(--danger)' }} onClick={() => setShowCancel(true)}>Cancel job</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  function renderActivePanel() {
    // DISPATCHED (US-021/022/023)
    if (jStep === 'dispatched') return (
      <div className="card" style={{ border: '2px solid var(--brand)', boxShadow: 'var(--shadow-md)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: 24, color: 'var(--brand)', display: 'flex', alignItems: 'center', gap: 10 }}><Zap size={24} /> New dispatch</h2>
          <span className="badge badge-warning" style={{ padding: '7px 14px' }}>Action required</span>
        </div>
        <div className="countdown" style={{ color: jobTimer <= 10 ? 'var(--danger)' : 'var(--brand)', marginBottom: 8 }}>{mmss(jobTimer)}</div>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 24 }}>{jobTimer === 0 ? 'Offer expired — releasing to other Buddies.' : 'Respond before the timer runs out.'}</p>
        <div className="card card-pad-sm" style={{ background: 'var(--bg-surface-2)', border: 'none', marginBottom: 22 }}>
          <div className="grid-2" style={{ rowGap: 18 }}>
            <KV label="Service type" value={aJob.type} />
            <KV label="Earnings" value={`$${aJob.earn}.00`} color="var(--success)" />
            <KV label="Distance · duration" value={`${aJob.dist} · ${aJob.dur}`} />
            <KV label="Arrival SLA" value={aJob.sla} />
            <div className="span-2"><KV label="Location" value={aJob.loc} /></div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-primary" style={{ flex: 2 }} disabled={jobTimer === 0} onClick={() => setJStep('accepted')}><Check size={18} /> Accept job</button>
          <button className="btn btn-outline" style={{ flex: 1, color: 'var(--danger)' }} onClick={() => setShowDecline(true)}>Decline</button>
        </div>
      </div>
    );

    // ACCEPTED (US-024) + NAVIGATION (US-025)
    if (jStep === 'accepted' || jStep === 'onway') {
      const onway = jStep === 'onway';
      return (
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
            <div style={{ width: 50, height: 50, borderRadius: 14, background: onway ? 'var(--sky-soft)' : 'var(--success-bg)', color: onway ? 'var(--sky)' : 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{onway ? <Navigation size={24} /> : <Check size={24} />}</div>
            <div><h2 style={{ fontSize: 22 }}>{onway ? 'En route to customer' : 'Job accepted'}</h2><p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{onway ? `${aJob.customer} has been notified of your ETA.` : 'Review the route, then start navigation.'}</p></div>
          </div>
          <div className="map" style={{ height: 320, marginBottom: 20 }}>
            <div style={{ position: 'absolute', top: '52%', left: '18%', width: '64%', height: 4, background: 'var(--sky)', transform: 'rotate(-9deg)', borderRadius: 2, zIndex: 1 }} />
            <div style={{ position: 'absolute', top: '60%', left: '18%', width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 0 0 4px var(--brand)', transform: 'translate(-50%,-50%)', zIndex: 2 }} />
            <div style={{ position: 'absolute', top: '44%', left: '82%', transform: 'translate(-50%,-100%)', zIndex: 2, color: 'var(--danger)' }}><MapPin size={30} fill="var(--danger)" stroke="#fff" /></div>
            <div style={{ position: 'absolute', top: 18, left: 18, background: 'rgba(255,255,255,0.95)', padding: '10px 16px', borderRadius: 12, fontWeight: 800, fontSize: 18, zIndex: 2 }}>12 min · {aJob.dist}</div>
          </div>
          {onway ? (
            <button className="btn btn-primary btn-full btn-lg" onClick={() => setJStep('arrived')}><MapPinned size={18} /> Mark as arrived</button>
          ) : (
            <div style={{ display: 'flex', gap: 12 }}><button className="btn btn-primary btn-full" onClick={() => setJStep('onway')}><Navigation size={18} /> Start navigation</button><button className="btn btn-outline" onClick={() => flash(`Calling ${aJob.customer}…`)}><Phone size={18} /></button></div>
          )}
        </div>
      );
    }

    // ARRIVED + START (US-026/027)
    if (jStep === 'arrived') return (
      <div className="card" style={{ textAlign: 'center', padding: 40 }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}><MapPinned size={34} /></div>
        <h2 style={{ fontSize: 26, marginBottom: 10 }}>Arrived at location</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15, maxWidth: 380, margin: '0 auto 24px', lineHeight: 1.6 }}>Verify with the customer to securely start the service.</p>
        <div style={{ display: 'inline-flex', background: 'var(--bg-input)', borderRadius: 'var(--radius-full)', padding: 4, marginBottom: 24 }}>
          <button className={`btn btn-sm ${startMode === 'otp' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setStartMode('otp')}><Lock size={15} /> Enter PIN</button>
          <button className={`btn btn-sm ${startMode === 'qr' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setStartMode('qr')}><QrCode size={15} /> Scan QR</button>
        </div>
        {startMode === 'otp' ? (
          <div style={{ maxWidth: 300, margin: '0 auto' }}>
            <input className="form-input input-pin" placeholder="0000" maxLength={4} inputMode="numeric" style={{ borderColor: 'var(--brand)', marginBottom: 8 }} />
            <p style={{ fontSize: 12.5, color: 'var(--text-tertiary)', marginBottom: 18 }}>Ask the customer for their 4-digit start PIN (demo: 1234)</p>
            <button className="btn btn-primary btn-full btn-lg" onClick={() => setJStep('started')}><Lock size={16} /> Verify & start service</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <QrPattern />
            <p style={{ fontSize: 12.5, color: 'var(--text-tertiary)', maxWidth: 280 }}>Point at the customer's QR code shown in their Vizehelp app.</p>
            <button className="btn btn-primary btn-lg" style={{ maxWidth: 300, width: '100%' }} onClick={() => setJStep('started')}><QrCode size={16} /> Simulate scan & start</button>
          </div>
        )}
      </div>
    );

    // IN PROGRESS — checklist (US-028/029) + proof (US-030) + complete (US-031)
    if (jStep === 'started') {
      const tasks = [{ k: 'arrive', t: 'Confirmed customer & site' }, { k: 'inspect', t: 'Inspected charging port / setup' }, { k: 'assist', t: 'Performed the service' }, { k: 'photo', t: 'Captured before & after photos' }];
      const allDone = tasks.every((x) => checklist[x.k]) && proof.before && proof.after;
      return (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <h2 style={{ fontSize: 24 }}>Service in progress</h2>
            <span className="badge badge-sky"><CircleDot size={12} /> Live</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 15 }}>Complete the enterprise SOP checklist and upload proof.</p>
          <div className="card card-pad-sm" style={{ background: 'var(--bg-surface-2)', border: 'none', marginBottom: 22 }}>
            <div className="kv-label" style={{ marginBottom: 14 }}>SOP checklist</div>
            {tasks.map((task, i) => (
              <div key={task.k} onClick={() => setChecklist({ ...checklist, [task.k]: !checklist[task.k] })} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '11px 0', borderBottom: i < tasks.length - 1 ? '1px solid var(--border-light)' : 'none', cursor: 'pointer' }}>
                <div style={{ width: 24, height: 24, borderRadius: 7, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: checklist[task.k] ? 'none' : '2px solid var(--border-medium)', background: checklist[task.k] ? 'var(--success)' : 'transparent', color: '#fff' }}>{checklist[task.k] && <Check size={14} />}</div>
                <div style={{ fontSize: 14.5, fontWeight: 500, textDecoration: checklist[task.k] ? 'line-through' : 'none', color: checklist[task.k] ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>{task.t}</div>
              </div>
            ))}
          </div>
          <div className="grid-2" style={{ marginBottom: 24 }}>
            <UploadTile done={proof.before} label="Before photo" onClick={() => setProof({ ...proof, before: true })} />
            <UploadTile done={proof.after} label="After photo" onClick={() => setProof({ ...proof, after: true })} />
          </div>
          <button className="btn btn-success btn-full btn-lg" disabled={!allDone} onClick={() => setJStep('waiting')}><CheckCircle size={18} /> {allDone ? 'Mark service completed' : 'Complete all steps to finish'}</button>
        </div>
      );
    }

    // WAITING for customer confirmation (US-032)
    if (jStep === 'waiting') return (
      <div className="card" style={{ textAlign: 'center', padding: 48 }}>
        <div style={{ width: 92, height: 92, borderRadius: '50%', background: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><CheckCircle size={48} /></div>
        <h2 style={{ fontSize: 26, marginBottom: 12 }}>Awaiting customer confirmation</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15, maxWidth: 460, margin: '0 auto 24px', lineHeight: 1.6 }}>Service marked complete. Once {aJob.customer} confirms on their device, earnings of <b style={{ color: 'var(--success)' }}>${aJob.earn}.00</b> are released. Use the demo console below to simulate the response.</p>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-tertiary)', fontSize: 13.5 }}><RefreshCw size={15} className="spin" /> Waiting for confirmation…</div>
      </div>
    );

    return null;
  }

  function renderSchedule() {
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Availability schedule</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Control when the enterprise can assign you scheduled jobs.</p>
        <div className="grid-21">
          <div className="card">
            <div className="card-header"><div className="card-title">Working days & hours</div></div>
            <div className="form-group"><label className="form-label">Active days</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{WEEK_DAYS.map((d) => (
                <div key={d} className={`pill pill-day ${avf.days.includes(d) ? 'active' : ''}`} onClick={() => setAvf({ ...avf, days: avf.days.includes(d) ? avf.days.filter((x) => x !== d) : [...avf.days, d] })}>{d[0]}</div>
              ))}</div>
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Start time</label><input className="form-input" type="time" value={avf.start} onChange={(e) => setAvf({ ...avf, start: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">End time</label><input className="form-input" type="time" value={avf.end} onChange={(e) => setAvf({ ...avf, end: e.target.value })} /></div>
            </div>
            <button className="btn btn-primary" onClick={() => flash('Availability saved')}>Save schedule</button>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card-title">Job preferences</div>
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14.5 }}>Instant job offers</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Receive on-demand dispatches</div></div>
              <Toggle on={avf.instant} onClick={() => setAvf({ ...avf, instant: !avf.instant })} />
            </label>
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14.5 }}>Scheduled jobs</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Accept pre-booked assignments</div></div>
              <Toggle on={avf.sched} onClick={() => setAvf({ ...avf, sched: !avf.sched })} />
            </label>
          </div>
        </div>
      </div>
    );
  }

  function renderEarnings() {
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Earnings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Track payouts, tips and bonuses — all in USD.</p>
        <div className="grid-21" style={{ marginBottom: 24 }}>
          <div className="hero-card">
            <span style={{ fontSize: 13.5, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>TOTAL EARNED</span>
            <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.03em', margin: '6px 0 18px' }}>${earnings.total.toLocaleString()}.00</div>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              <div><div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.6)' }}>Tips</div><b style={{ fontSize: 18 }}>${earnings.tips}</b></div>
              <div><div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.6)' }}>Bonuses</div><b style={{ fontSize: 18 }}>${earnings.bonus}</b></div>
              <div><div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.6)' }}>Deductions</div><b style={{ fontSize: 18 }}>-${earnings.deduct}</b></div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <StatCard icon={<Wallet size={24} />} bg="var(--success-bg)" color="var(--success)" value={`$${earnings.today}`} label="Today" />
            <StatCard icon={<Clock size={24} />} bg="var(--warning-bg)" color="var(--warning)" value={`$${earnings.pending}`} label="Pending payout" />
            <StatCard icon={<CheckCircle size={24} />} bg="var(--brand-light)" color="var(--brand)" value={`$${earnings.paid.toLocaleString()}`} label="Total paid out" />
          </div>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header"><div className="card-title">Payout history</div></div>
          <div className="table-container"><table>
            <thead><tr><th>Date</th><th>Account</th><th>Status</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
            <tbody>{PAYOUTS.map((p, i) => (
              <tr key={i}><td style={{ fontWeight: 600 }}>{p.date}</td><td style={{ color: 'var(--text-secondary)' }}>{p.acct}</td><td><StatusPill status={p.status} /></td><td style={{ textAlign: 'right', fontWeight: 700, color: p.status === 'paid' ? 'var(--success)' : p.status === 'failed' ? 'var(--danger)' : 'var(--text-primary)' }}>${p.amount}.00</td></tr>
            ))}</tbody>
          </table></div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Job-wise breakdown</div><button className="btn btn-outline btn-sm" onClick={() => flash('Exporting CSV…')}><Download size={14} /> Export CSV</button></div>
          <div className="table-container"><table>
            <thead><tr><th>Job ID</th><th>Type</th><th>Date</th><th>Status</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
            <tbody>{jobs.filter((j) => ['completed', 'disputed'].includes(j.status)).map((j) => (
              <tr key={j.id}><td style={{ fontWeight: 600 }}>{j.id}</td><td>{j.type}</td><td style={{ color: 'var(--text-secondary)' }}>{j.date}</td><td><StatusPill status={j.status === 'completed' ? 'paid' : 'pending'} /></td><td style={{ textAlign: 'right', fontWeight: 700, color: j.status === 'completed' ? 'var(--success)' : 'var(--text-primary)' }}>${j.earn}.00</td></tr>
            ))}</tbody>
          </table></div>
        </div>
      </div>
    );
  }

  function renderHistory() {
    const filters = [['all', 'All'], ['completed', 'Completed'], ['cancelled', 'Cancelled'], ['declined', 'Declined'], ['disputed', 'Disputed']];
    const rows = jobs.filter((j) => ['completed', 'cancelled', 'declined', 'disputed'].includes(j.status)).filter((j) => histFilter === 'all' || j.status === histFilter);
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Job history</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 22 }}>Review completed, cancelled, declined and disputed jobs.</p>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>{filters.map(([k, l]) => (
          <div key={k} className={`pill ${histFilter === k ? 'active' : ''}`} onClick={() => setHistFilter(k)}>{l}</div>
        ))}</div>
        <div className="card">
          <div className="table-container"><table>
            <thead><tr><th>Job ID</th><th>Type</th><th>Area</th><th>Date</th><th>Status</th><th style={{ textAlign: 'right' }}>Earned</th></tr></thead>
            <tbody>{rows.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>No jobs in this category.</td></tr>
            ) : rows.map((j) => (
              <tr key={j.id}><td style={{ fontWeight: 600 }}>{j.id}</td><td>{j.type}</td><td style={{ color: 'var(--text-secondary)' }}>{j.area}</td><td style={{ color: 'var(--text-secondary)' }}>{j.date}</td><td><StatusPill status={j.status} /></td><td style={{ textAlign: 'right', fontWeight: 700, color: j.status === 'completed' ? 'var(--success)' : 'var(--text-tertiary)' }}>{j.status === 'completed' ? `$${j.earn}.00` : '—'}</td></tr>
            ))}</tbody>
          </table></div>
        </div>
      </div>
    );
  }

  function renderProfile() {
    return (
      <div className="animate-fade">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
          <div><h1 style={{ fontSize: 30, marginBottom: 6 }}>My profile</h1><p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Your Buddy account & enterprise mapping.</p></div>
          <button className={`btn ${editProfile ? 'btn-primary' : 'btn-outline'}`} onClick={() => { if (editProfile) flash('Profile updated'); setEditProfile(!editProfile); }}>{editProfile ? <><Check size={16} /> Save changes</> : <><Pencil size={16} /> Edit profile</>}</button>
        </div>

        <div className="card" style={{ marginBottom: 20, display: 'flex', gap: 20, alignItems: 'center', background: 'var(--grad-soft)', border: 'none', flexWrap: 'wrap' }}>
          <div className="avatar" style={{ width: 72, height: 72, fontSize: 26 }}>{pf.firstName[0]}{pf.lastName[0]}</div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <h2 style={{ fontSize: 22 }}>{pf.firstName} {pf.lastName}</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              <span className="badge badge-success"><ShieldCheck size={12} /> Verified Buddy</span>
              <span className="badge badge-blue"><Building2 size={12} /> {ENTERPRISE.code}</span>
              <span className="badge badge-warning"><Star size={12} /> 4.9 rating</span>
            </div>
          </div>
        </div>

        <div className="grid-21">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div className="card-header"><div className="card-title">Contact details</div></div>
              <div className="grid-2" style={{ gap: 16 }}>
                <div><div className="kv-label">Full name</div><div style={{ fontWeight: 700 }}>{pf.firstName} {pf.lastName}</div></div>
                <div><div className="kv-label">Date of birth</div><div style={{ fontWeight: 700 }}>{pf.dob}</div></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label className="form-label">Email</label><input className="form-input" value={pf.email} readOnly={!editProfile} onChange={(e) => setPf({ ...pf, email: e.target.value })} style={{ background: editProfile ? 'var(--bg-surface)' : 'var(--bg-input)' }} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label className="form-label">Phone</label><input className="form-input" value={phone} readOnly={!editProfile} onChange={(e) => setPhone(e.target.value)} style={{ background: editProfile ? 'var(--bg-surface)' : 'var(--bg-input)' }} /></div>
                <div className="form-group span-2" style={{ marginBottom: 0 }}><label className="form-label">Service address</label><input className="form-input" value={`${af.street}, ${af.city} ${af.state} ${af.zip}`} readOnly={!editProfile} onChange={(e) => setAf({ ...af, street: e.target.value })} style={{ background: editProfile ? 'var(--bg-surface)' : 'var(--bg-input)' }} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label className="form-label">Language</label><select className="form-input" value={pf.lang} disabled={!editProfile} onChange={(e) => setPf({ ...pf, lang: e.target.value })} style={{ background: editProfile ? 'var(--bg-surface)' : 'var(--bg-input)' }}><option>English</option><option>Spanish</option><option>Vietnamese</option></select></div>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">Emergency contact</div></div>
              <div className="grid-2" style={{ gap: 16 }}>
                <div className="form-group" style={{ marginBottom: 0 }}><label className="form-label">Name</label><input className="form-input" value={emf.name} readOnly={!editProfile} onChange={(e) => setEmf({ ...emf, name: e.target.value })} style={{ background: editProfile ? 'var(--bg-surface)' : 'var(--bg-input)' }} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label className="form-label">Phone</label><input className="form-input" value={emf.phone} readOnly={!editProfile} onChange={(e) => setEmf({ ...emf, phone: e.target.value })} style={{ background: editProfile ? 'var(--bg-surface)' : 'var(--bg-input)' }} /></div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div className="card-header"><div className="card-title">Assigned services</div></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {svcs.map((id) => { const s = SVC(id); return (
                  <div key={id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}><div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--brand-light)', color: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic name={s.icon} size={17} /></div><div style={{ fontWeight: 600, fontSize: 14.5 }}>{s.label}</div></div>
                ); })}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">Verification</div></div>
              {[['Identity', 'verified'], ['Background (FCRA)', 'verified'], ['Payout method', 'verified'], ['Training', 'pending']].map(([l, s]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0' }}><span style={{ fontWeight: 600, fontSize: 14 }}>{l}</span><StatusPill status={s} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderDocuments() {
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Documents</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Keep your documents current to stay compliant and eligible.</p>
        <div className="grid-2">
          {DOCUMENTS.map((d) => (
            <div key={d.id} className="card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: d.status === 'verified' ? 'var(--success-bg)' : d.status === 'expiring' ? 'var(--warning-bg)' : 'var(--brand-light)', color: d.status === 'verified' ? 'var(--success)' : d.status === 'expiring' ? 'var(--warning)' : 'var(--brand)' }}><FileText size={22} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{d.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{d.sub}{d.exp !== '—' && ` · expires ${d.exp}`}</div>
                <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}><StatusPill status={d.status} />{(d.status === 'expiring' || d.status === 'pending') && <button className="btn btn-outline btn-sm" onClick={() => flash(`Re-upload started for ${d.name}`)}><Upload size={13} /> Re-upload</button>}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderNotifs() {
    return (
      <div className="animate-fade">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
          <div><h1 style={{ fontSize: 30, marginBottom: 6 }}>Notifications</h1><p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Jobs, approvals, payments & alerts.</p></div>
          {unread > 0 && <button className="btn btn-outline btn-sm" onClick={() => setNotifs(notifs.map((n) => ({ ...n, read: true })))}><Check size={15} /> Mark all read</button>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {notifs.map((n) => (
            <div key={n.id} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start', borderLeft: n.read ? '1px solid var(--border-light)' : '4px solid var(--brand)' }} onClick={() => setNotifs(notifs.map((x) => x.id === n.id ? { ...x, read: true } : x))}>
              <div style={{ width: 46, height: 46, borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: n.type === 'payout' ? 'var(--success-bg)' : n.type === 'job' ? 'var(--brand-light)' : 'var(--sky-soft)', color: n.type === 'payout' ? 'var(--success)' : n.type === 'job' ? 'var(--brand)' : 'var(--sky)' }}>{n.type === 'job' ? <Briefcase size={22} /> : n.type === 'payout' ? <Wallet size={22} /> : <BellRing size={22} />}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 3 }}><div style={{ fontWeight: 700, fontSize: 15.5 }}>{n.title}{!n.read && <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 4, background: 'var(--brand)', marginLeft: 8, verticalAlign: 'middle' }} />}</div><div style={{ fontSize: 12.5, color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>{n.time}</div></div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.5 }}>{n.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderSupport() {
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Help & support</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Get help with onboarding, jobs, payments, the app or safety.</p>
        <div className="grid-3" style={{ marginBottom: 24 }}>
          {[{ ic: <MessageSquare size={22} />, t: 'Live chat', s: 'Avg. reply 2 min' }, { ic: <Phone size={22} />, t: 'Call support', s: ENTERPRISE.support }, { ic: <Shield size={22} />, t: 'Safety center', s: 'Emergency tools' }].map((c, i) => (
            <div key={i} className="card card-hover" style={{ cursor: 'pointer', textAlign: 'center' }} onClick={() => i === 2 ? setShowSafety(true) : flash(`Opening ${c.t}…`)}>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: 'var(--brand-light)', color: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>{c.ic}</div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{c.t}</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{c.s}</div>
            </div>
          ))}
        </div>
        <div className="grid-21">
          <div className="card">
            <div className="card-header"><div className="card-title">Raise a support ticket</div></div>
            <div className="form-group"><label className="form-label">Issue category</label><select className="form-input"><option>Onboarding / approval</option><option>Payment missing</option><option>Job cancellation issue</option><option>Customer dispute</option><option>App glitch</option><option>Safety concern</option></select></div>
            <div className="form-group"><label className="form-label">Related job ID (optional)</label><input className="form-input" placeholder="e.g. JOB-1002" /></div>
            <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" placeholder="Describe the issue in detail…" /></div>
            <button className="btn btn-primary" onClick={() => flash('Ticket submitted to enterprise support')}>Submit ticket</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div className="card-title" style={{ marginBottom: 14 }}>FAQs</div>
              {HELP_TOPICS.map((f, i) => (
                <div key={i} style={{ borderBottom: i < HELP_TOPICS.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <div onClick={() => setOpenFaq(openFaq === i ? -1 : i)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0', cursor: 'pointer', gap: 10 }}><span style={{ fontWeight: 600, fontSize: 14 }}>{f.q}</span><ChevronDown size={17} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'var(--t)', color: 'var(--text-tertiary)', flexShrink: 0 }} /></div>
                  {openFaq === i && <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, paddingBottom: 14 }}>{f.a}</p>}
                </div>
              ))}
            </div>
            <div className="card" style={{ background: 'var(--bg-surface-2)', border: 'none' }}>
              <div className="card-title" style={{ marginBottom: 14, fontSize: 15 }}>Recent tickets</div>
              <div style={{ background: 'var(--bg-surface)', padding: 14, borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ fontWeight: 700, fontSize: 14 }}>TKT-9942</span><span className="badge badge-warning">In review</span></div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Submitted 2 days ago · JOB-1002 payment holdup.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderSettings() {
    const Row = ({ label, sub, k }) => (
      <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
        <div><div style={{ fontWeight: 600, fontSize: 14.5 }}>{label}</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{sub}</div></div>
        <Toggle on={settings[k]} onClick={() => setSettings({ ...settings, [k]: !settings[k] })} />
      </label>
    );
    return (
      <div className="animate-fade">
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Settings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 28 }}>Notifications, permissions, privacy and session.</p>
        <div className="grid-2">
          <div className="card">
            <div className="card-header"><div className="card-title">Notifications & permissions</div></div>
            <Row label="Push notifications" sub="Jobs, payouts & approvals" k="push" />
            <Row label="Location tracking" sub="Active jobs only" k="locTrack" />
            <Row label="Instant job offers" sub="On-demand dispatches" k="instant" />
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', padding: '12px 0' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14.5 }}>Marketing emails</div><div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Tips & promotions</div></div>
              <Toggle on={settings.marketing} onClick={() => setSettings({ ...settings, marketing: !settings.marketing })} />
            </label>
            <div className="form-group" style={{ marginTop: 12, marginBottom: 0 }}><label className="form-label">App language</label><select className="form-input"><option>English (US)</option><option>Español</option><option>Tiếng Việt</option></select></div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ borderLeft: '4px solid var(--brand)' }}>
              <div className="card-header"><div><div className="card-title">Security & data</div><div className="card-sub">Enterprise isolation & audit (US-045)</div></div><ShieldCheck size={22} style={{ color: 'var(--brand)' }} /></div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                {['Your data is isolated to ' + ENTERPRISE.name, 'All profile & job actions are audit-logged', 'Bank & tax details are encrypted at rest', 'Two-factor login via SMS OTP'].map((t) => (
                  <li key={t} style={{ display: 'flex', gap: 9, fontSize: 13.5, alignItems: 'flex-start' }}><Lock size={15} style={{ color: 'var(--brand)', flexShrink: 0, marginTop: 2 }} /> {t}</li>
                ))}
              </ul>
              <button className="btn btn-outline btn-full btn-sm" style={{ marginTop: 16 }} onClick={() => flash('Opening audit log…')}><ClipboardList size={14} /> View my activity log</button>
            </div>
            <button className="btn btn-danger-soft btn-full" onClick={goLogout}><LogOut size={16} /> Log out securely</button>
          </div>
        </div>
      </div>
    );
  }
}
