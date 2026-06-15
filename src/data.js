// =====================================================
// VIZEHELP BUDDY — STATIC DATA & CONSTANTS
// (Demo / UI-prototype data; no backend wired)
// =====================================================

export const ENTERPRISE = {
  name: 'ABC Home Services',
  code: 'ABC123',
  city: 'Dallas, TX',
  support: '+1 (800) 555-0149',
};

// ── Onboarding steps (US-005 → US-012) ──
export const OB_STEPS = [
  { id: 'terms',        label: 'Terms & Consent',     sub: 'Legal agreements',      icon: 'FileCheck' },
  { id: 'profile',      label: 'Basic Profile',        sub: 'Personal details',      icon: 'User' },
  { id: 'address',      label: 'USA Address',          sub: 'Service location',      icon: 'MapPin' },
  { id: 'identity',     label: 'Identity Docs',        sub: 'Government ID',         icon: 'CreditCard' },
  { id: 'background',   label: 'Background Check',      sub: 'FCRA authorization',    icon: 'ShieldCheck' },
  { id: 'training',     label: 'Training',             sub: 'Required modules',      icon: 'GraduationCap' },
  { id: 'tax',          label: 'Tax Info (W-9)',       sub: 'IRS tax details',       icon: 'FileText' },
  { id: 'payout',       label: 'Payout Setup',         sub: 'Bank direct deposit',   icon: 'Banknote' },
  { id: 'emergency',    label: 'Emergency Contact',    sub: 'Safety escalation',     icon: 'PhoneCall' },
  { id: 'availability', label: 'Availability',         sub: 'Working hours',         icon: 'Clock' },
  { id: 'services',     label: 'Service Preferences',  sub: 'Assigned services',     icon: 'Briefcase' },
  { id: 'review',       label: 'Review & Submit',      sub: 'Final submission',      icon: 'Check' },
];
export const OB_IDS = OB_STEPS.map((s) => s.id);

// ── Services catalogue (US-009) ──
export const SERVICES = [
  { id: 'ev',      label: 'EV Charging',     desc: 'Mobile Level-2 vehicle charging assistance.', icon: 'Zap',        rate: '$35–55' },
  { id: 'clean',   label: 'Home Cleaning',   desc: 'Standard residential cleaning visits.',       icon: 'Sparkles',   rate: '$60–95' },
  { id: 'parking', label: 'Parking Assist',  desc: 'Valet and corporate event parking.',          icon: 'Navigation', rate: '$30–45' },
  { id: 'shop',    label: 'Shop Buddy',      desc: 'Grocery & retail pickup and delivery.',       icon: 'Briefcase',  rate: '$25–40' },
  { id: 'senior',  label: 'Senior Care',     desc: 'Companion visits and errand support.',        icon: 'HeartPulse', rate: '$45–70' },
  { id: 'parcel',  label: 'Parcel Delivery', desc: 'Last-mile parcel pickup and drop-off.',       icon: 'Package',    rate: '$20–35' },
];

// ── Training modules (US-010) ──
export const TRAINING = [
  { id: 't1', title: 'Platform Orientation',        mins: 12, desc: 'How Vizehelp dispatch, jobs and payouts work.',     done: true },
  { id: 't2', title: 'Customer Safety & Conduct',   mins: 18, desc: 'Professional conduct and on-site safety rules.',    done: true },
  { id: 't3', title: 'EV Charging Certification',   mins: 25, desc: 'Required to perform EV Charging assignments.',      done: false },
  { id: 't4', title: 'Emergency & Incident Response', mins: 15, desc: 'What to do during an unsafe situation.',          done: false },
];

// ── Decline / skip / cancel reasons (US-023, US-033) ──
export const DECLINE_REASONS = [
  'Too far from my area', 'Not available right now', 'Wrong service type',
  'Payout too low', 'Safety concern', 'Missing required tools', 'Other',
];
export const CANCEL_REASONS = [
  'Vehicle breakdown', 'Personal emergency', 'Customer requested cancellation',
  'Unsafe location', 'Could not access site', 'Other',
];

// ── Jobs (available + history) (US-020, US-037) ──
export const JOBS = [
  { id:'JOB-2001', type:'EV Charging',     svc:'ev',      customer:'Sarah Miller',   phone:'+1 (214) 555-0187', loc:'2100 McKinney Ave, Dallas TX 75201',   area:'Uptown Dallas',   dist:'2.1 mi', earn:45, dur:'45 min', status:'new',         priority:'high', sla:'10:30 AM', date:'Jun 7, 2026', instr:'Tesla Model Y · Level-2 charge. Parking space #14. Access code 4521. Customer will meet you in the lobby.', pay:'Stripe Credit Card',  tools:['Level-2 cable','Adapter kit'] },
  { id:'JOB-2002', type:'Parking Assist',  svc:'parking', customer:'James Richards', phone:'+1 (972) 555-0245', loc:'500 Commerce St, Dallas TX 75202',      area:'Downtown Dallas', dist:'3.4 mi', earn:35, dur:'30 min', status:'new',         priority:'med',  sla:'2:00 PM',  date:'Jun 7, 2026', instr:'Corporate event valet at the main foyer. Formal attire required.', pay:'Enterprise Contract', tools:['Hi-vis vest'] },
  { id:'JOB-2003', type:'Shop Buddy',      svc:'shop',    customer:'Anna Williams',  phone:'+1 (214) 555-0390', loc:'8687 N Central Expy, Dallas TX 75225',  area:'North Dallas',    dist:'4.2 mi', earn:28, dur:'40 min', status:'new',         priority:'low',  sla:'3:00 PM',  date:'Jun 7, 2026', instr:'Grocery pickup from Whole Foods. Item list provided in app. Keep receipt.', pay:'In-App Wallet', tools:['Insulated bag'] },
  { id:'JOB-1005', type:'Home Cleaning',   svc:'clean',   customer:'Emily K.',       phone:'+1 (469) 555-0312', loc:'1800 Main St, Dallas TX 75201',         area:'Deep Ellum',      dist:'1.8 mi', earn:85, dur:'2 hrs',  status:'completed',   sla:'9:00 AM',  date:'Jun 6, 2026', completedAt:'11:15 AM', rating:5, pay:'In-App Wallet' },
  { id:'JOB-1004', type:'Parcel Delivery', svc:'parcel',  customer:'Robert P.',      phone:'+1 (214) 555-0089', loc:'8687 N Central Expy, Dallas TX',         area:'North Dallas',    dist:'5.2 mi', earn:30, dur:'1 hr',   status:'cancelled',   date:'Jun 6, 2026', cancelReason:'Customer unavailable', pay:'In-App Wallet' },
  { id:'JOB-1003', type:'EV Charging',     svc:'ev',      customer:'David L.',       phone:'+1 (214) 555-0412', loc:'2500 Ross Ave, Dallas TX',               area:'Greenville Ave',  dist:'1.2 mi', earn:25, dur:'40 min', status:'declined',    date:'Jun 5, 2026', rejectReason:'Too far from home area', pay:'Stripe Instant' },
  { id:'JOB-1002', type:'EV Charging',     svc:'ev',      customer:'Linda K.',       phone:'+1 (972) 555-0591', loc:'3000 Turtle Creek Blvd, Dallas TX',      area:'Oak Lawn',        dist:'3.1 mi', earn:50, dur:'50 min', status:'disputed',    date:'Jun 4, 2026', issueDesc:'Charging unit malfunction — awaiting admin verification.', pay:'Enterprise Contract' },
  { id:'JOB-1001', type:'Senior Care',     svc:'senior',  customer:'Margaret T.',    phone:'+1 (214) 555-0733', loc:'1400 Elm St, Dallas TX 75202',           area:'Downtown Dallas', dist:'2.8 mi', earn:60, dur:'1.5 hrs',status:'completed',   date:'Jun 4, 2026', completedAt:'9:34 AM', rating:4, pay:'In-App Wallet' },
];

// ── Notifications (US-038) ──
export const NOTIFS = [
  { id:1, title:'Job Dispatched',    body:'JOB-2001 assigned. Accept within 30 seconds.',          time:'2 min ago',  type:'job',     read:false },
  { id:2, title:'Document Approved', body:'Background check verified successfully.',                time:'1 hr ago',   type:'system',  read:false },
  { id:3, title:'Payout Processed',  body:'$420.00 transferred to Chase Bank ending 7823.',         time:'1 day ago',  type:'payout',  read:true  },
  { id:4, title:'Profile Approved',  body:'Buddy profile approved by ABC Home Services.',           time:'3 days ago', type:'system',  read:true  },
  { id:5, title:'New Job Available', body:'EV Charging job in Uptown Dallas — $45, 2.1 mi away.',   time:'4 days ago', type:'job',     read:true  },
];

// ── Payout history (US-036) ──
export const PAYOUTS = [
  { date:'Jun 7, 2026',  acct:'Chase Checking ••7823', status:'processing', amount:420 },
  { date:'May 31, 2026', acct:'Chase Checking ••7823', status:'paid',       amount:640 },
  { date:'May 24, 2026', acct:'Chase Checking ••7823', status:'paid',       amount:515 },
  { date:'May 17, 2026', acct:'Chase Checking ••7823', status:'paid',       amount:480 },
  { date:'May 10, 2026', acct:'Chase Checking ••7823', status:'failed',     amount:95  },
];

// ── Documents (US-043) ──
export const DOCUMENTS = [
  { id:'dl',   name:"Driver's License",        sub:'Front, back & selfie', status:'verified', exp:'Dec 31, 2029' },
  { id:'fcra', name:'Background Check (FCRA)',  sub:'Consumer report',      status:'verified', exp:'—' },
  { id:'w9',   name:'W-9 Tax Form',            sub:'Taxpayer ID',          status:'verified', exp:'—' },
  { id:'ins',  name:'Auto Insurance',          sub:'Proof of coverage',    status:'expiring', exp:'Jul 2, 2026' },
  { id:'cert', name:'EV Charging Certificate',  sub:'Service eligibility',  status:'pending',  exp:'—' },
];

// ── Help / FAQ topics (US-039) ──
export const HELP_TOPICS = [
  { q:'When do I get paid?',            a:'Payouts are processed weekly to your linked bank account. Pending earnings clear after customer confirmation.' },
  { q:'How is my job area decided?',    a:'Jobs are dispatched based on your saved USA address, service radius and availability schedule.' },
  { q:'What if a customer disputes a job?', a:'Disputed jobs are held for enterprise admin review. You can add notes and proof from Job History.' },
  { q:'How do I update my documents?',  a:'Open Documents from the sidebar to view status and re-upload any expiring or rejected files.' },
];

export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
