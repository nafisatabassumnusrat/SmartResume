/**
 * Smart Resume Builder — script.js  v6.0 FINAL
 * ✅ PDF fixed: html2pdf with 100% inline-styled HTML (no CSS vars)
 * ✅ All 6 templates complete
 * ✅ Skills chips, Social links, Achievements, References
 * ✅ Live preview, dark mode, accent color, font, photo upload
 */

/* ─────────────────────────────────────────
   STATE
───────────────────────────────────────── */
const state = {
  template: 'modern',
  accentColor: '#6C63FF',
  photoDataURL: null,
  skills: [],
  eduCount: 1, expCount: 1, projCount: 1, refCount: 1, achCount: 1,
};

const SOCIALS = [
  { id:'linkedin',  label:'LinkedIn',  color:'#0077B5' },
  { id:'twitter',   label:'Twitter',   color:'#1DA1F2' },
  { id:'facebook',  label:'Facebook',  color:'#1877F2' },
  { id:'github',    label:'GitHub',    color:'#24292e' },
  { id:'gitlab',    label:'GitLab',    color:'#FC6D26' },
  { id:'youtube',   label:'YouTube',   color:'#FF0000' },
  { id:'instagram', label:'Instagram', color:'#E4405F' },
  { id:'website',   label:'Website',   color:'#0A66C2' },
];

/* ─────────────────────────────────────────
   THEME
───────────────────────────────────────── */
function initTheme() {
  const s = localStorage.getItem('srb-theme') || 'light';
  document.documentElement.setAttribute('data-theme', s);
}
document.getElementById('themeToggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const nxt = cur === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', nxt);
  localStorage.setItem('srb-theme', nxt);
});
initTheme();

/* ─────────────────────────────────────────
   ACCENT COLOR
───────────────────────────────────────── */
function setAccentColor(color, el) {
  state.accentColor = color;
  const r = parseInt(color.slice(1,3),16);
  const g = parseInt(color.slice(3,5),16);
  const b = parseInt(color.slice(5,7),16);
  document.documentElement.style.setProperty('--accent', color);
  document.documentElement.style.setProperty('--accent-light', `rgba(${r},${g},${b},0.12)`);
  document.documentElement.style.setProperty('--accent-glow',  `rgba(${r},${g},${b},0.35)`);
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  if (el) el.classList.add('active');
  updatePreview();
}

/* ─────────────────────────────────────────
   FONT
───────────────────────────────────────── */
function setFont(font) {
  document.documentElement.style.setProperty('--font-main', font);
  updatePreview();
}

/* ─────────────────────────────────────────
   PHOTO UPLOAD
───────────────────────────────────────── */
function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    state.photoDataURL = e.target.result;
    document.getElementById('photoPreview').innerHTML =
      `<img src="${state.photoDataURL}" alt="Photo" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"/>`;
    updatePreview();
  };
  reader.readAsDataURL(file);
}

/* ─────────────────────────────────────────
   SKILLS CHIPS
───────────────────────────────────────── */
function handleSkillKeydown(e) { if (e.key === 'Enter') { e.preventDefault(); addSkillFromInput(); } }

function addSkillFromInput() {
  const input = document.getElementById('skillInput');
  const raw = input.value.trim();
  if (!raw) return;
  raw.split(',').map(s => s.trim()).filter(Boolean).forEach(sk => {
    if (!state.skills.includes(sk)) state.skills.push(sk);
  });
  input.value = '';
  renderSkillChips();
  updatePreview();
}

function removeSkill(i) { state.skills.splice(i, 1); renderSkillChips(); updatePreview(); }

function renderSkillChips() {
  const d = document.getElementById('skillTagsDisplay');
  if (!d) return;
  d.innerHTML = state.skills.map((s, i) => `
    <span class="skill-chip">${esc(s)}
      <button class="skill-chip-remove" onclick="removeSkill(${i})">
        <i class="fas fa-times"></i>
      </button>
    </span>`).join('');
}

/* ─────────────────────────────────────────
   ADD DYNAMIC ENTRIES
───────────────────────────────────────── */
function addBlock(containerId, label, fieldsHTML) {
  const c = document.getElementById(containerId);
  const div = document.createElement('div');
  div.className = 'entry-block';
  div.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <span style="font-size:.75rem;font-weight:600;color:var(--text-muted);font-family:var(--font-main)">${label}</span>
      <button onclick="this.closest('.entry-block').remove();updatePreview()"
        style="background:none;border:none;color:#EF4444;cursor:pointer;font-size:.75rem;padding:4px 8px;">
        <i class="fas fa-trash"></i> Remove
      </button>
    </div>
    <div class="form-grid">${fieldsHTML}</div>`;
  c.appendChild(div);
}

function addEducation() {
  addBlock('educationContainer', `Education #${++state.eduCount}`, `
    <div class="input-group"><label><i class="fas fa-university"></i> Institution</label>
      <input type="text" class="edu-inst" placeholder="MIT" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-book"></i> Degree</label>
      <input type="text" class="edu-degree" placeholder="B.Sc. Computer Science" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-calendar-alt"></i> Year</label>
      <input type="text" class="edu-year" placeholder="2018 – 2022" oninput="updatePreview()"/></div>`);
}

function addExperience() {
  addBlock('experienceContainer', `Experience #${++state.expCount}`, `
    <div class="input-group"><label><i class="fas fa-building"></i> Company</label>
      <input type="text" class="exp-company" placeholder="Google" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-id-badge"></i> Role</label>
      <input type="text" class="exp-role" placeholder="Software Engineer" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-calendar"></i> Duration</label>
      <input type="text" class="exp-duration" placeholder="Jan 2022 – Present" oninput="updatePreview()"/></div>
    <div class="input-group full-width"><label><i class="fas fa-list-ul"></i> Description</label>
      <textarea class="exp-desc" rows="2" placeholder="Describe your responsibilities..." oninput="updatePreview()"></textarea></div>`);
}

function addProject() {
  addBlock('projectsContainer', `Project #${++state.projCount}`, `
    <div class="input-group"><label><i class="fas fa-project-diagram"></i> Project Name</label>
      <input type="text" class="proj-name" placeholder="Portfolio Website" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-link"></i> URL (optional)</label>
      <input type="text" class="proj-url" placeholder="github.com/you/project" oninput="updatePreview()"/></div>
    <div class="input-group full-width"><label><i class="fas fa-info-circle"></i> Description</label>
      <textarea class="proj-desc" rows="2" placeholder="Brief project description..." oninput="updatePreview()"></textarea></div>`);
}

function addAchievement() {
  addBlock('achievementsContainer', `Achievement #${++state.achCount}`, `
    <div class="input-group"><label><i class="fas fa-certificate"></i> Title / Award</label>
      <input type="text" class="ach-title" placeholder="AWS Certified Developer" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-building"></i> Organization</label>
      <input type="text" class="ach-org" placeholder="Amazon Web Services" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-calendar-alt"></i> Date</label>
      <input type="text" class="ach-date" placeholder="March 2024" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-link"></i> Certificate URL</label>
      <input type="url" class="ach-url" placeholder="https://credential.link" oninput="updatePreview()"/></div>`);
}

function addReference() {
  const c = document.getElementById('referencesContainer');
  if (c.querySelectorAll('.entry-block').length >= 4) {
    document.getElementById('refWarning').style.display = 'flex';
    setTimeout(() => { document.getElementById('refWarning').style.display = 'none'; }, 3000);
    showToast('Maximum 4 references allowed.', 'error');
    return;
  }
  addBlock('referencesContainer', `Reference #${++state.refCount}`, `
    <div class="input-group"><label><i class="fas fa-user-tie"></i> Name</label>
      <input type="text" class="ref-name" placeholder="Jane Smith" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-briefcase"></i> Job Title</label>
      <input type="text" class="ref-title" placeholder="Engineering Manager" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-building"></i> Company</label>
      <input type="text" class="ref-company" placeholder="Google" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-envelope"></i> Email</label>
      <input type="email" class="ref-email" placeholder="jane@company.com" oninput="updatePreview()"/></div>
    <div class="input-group"><label><i class="fas fa-phone"></i> Phone</label>
      <input type="tel" class="ref-phone" placeholder="+1 (555) 000-0000" oninput="updatePreview()"/></div>`);
}

/* ─────────────────────────────────────────
   TEMPLATE SWITCHER
───────────────────────────────────────── */
function setTemplate(name) {
  state.template = name;
  const tags  = { modern:'Pro', minimal:'Clean', creative:'Bold', professional:'Corporate', compact:'Dense', elegant:'Classic' };
  const names = { modern:'Modern', minimal:'Minimal', creative:'Creative', professional:'Professional', compact:'Compact', elegant:'Elegant' };
  document.querySelectorAll('.template-card').forEach(card => {
    card.classList.remove('active');
    const b = card.querySelector('.active-badge,.template-tag,.template-badge');
    if (b) { b.className = 'template-tag'; b.textContent = tags[card.dataset.template] || ''; }
  });
  const activeCard = document.querySelector(`[data-template="${name}"]`);
  if (activeCard) {
    activeCard.classList.add('active');
    const b = activeCard.querySelector('.template-tag,.active-badge,.template-badge');
    if (b) { b.className = 'active-badge'; b.textContent = 'Active'; }
  }
  document.getElementById('currentTemplateBadge').textContent = names[name] || name;
  updatePreview();
}

/* ─────────────────────────────────────────
   DATA COLLECTION
───────────────────────────────────────── */
function collectData() {
  const g  = id  => (document.getElementById(id) || {value:''}).value.trim();
  const fv = (b, sel) => (b.querySelector(sel) || {value:''}).value.trim();

  const data = {
    fullName: g('fullName'), jobTitle: g('jobTitle'),
    email: g('email'), phone: g('phone'), location: g('location'),
    summary: g('summary'),
    skills: [...state.skills],
    photo: state.photoDataURL,
    socials:[], education:[], experience:[], projects:[], achievements:[], references:[],
  };

  SOCIALS.forEach(p => {
    const val = g(`social-${p.id}`);
    if (val) data.socials.push({ ...p, url: val });
  });

  document.querySelectorAll('#educationContainer .entry-block').forEach(b => {
    const inst=fv(b,'.edu-inst'), degree=fv(b,'.edu-degree'), year=fv(b,'.edu-year');
    if (inst||degree) data.education.push({inst,degree,year});
  });
  document.querySelectorAll('#experienceContainer .entry-block').forEach(b => {
    const company=fv(b,'.exp-company'), role=fv(b,'.exp-role'), duration=fv(b,'.exp-duration'), desc=fv(b,'.exp-desc');
    if (company||role) data.experience.push({company,role,duration,desc});
  });
  document.querySelectorAll('#projectsContainer .entry-block').forEach(b => {
    const name=fv(b,'.proj-name'), url=fv(b,'.proj-url'), desc=fv(b,'.proj-desc');
    if (name) data.projects.push({name,url,desc});
  });
  document.querySelectorAll('#achievementsContainer .entry-block').forEach(b => {
    const title=fv(b,'.ach-title'), org=fv(b,'.ach-org'), date=fv(b,'.ach-date'), url=fv(b,'.ach-url');
    if (title) data.achievements.push({title,org,date,url});
  });
  document.querySelectorAll('#referencesContainer .entry-block').forEach(b => {
    const name=fv(b,'.ref-name'), title=fv(b,'.ref-title'), company=fv(b,'.ref-company'),
          email=fv(b,'.ref-email'), phone=fv(b,'.ref-phone');
    if (name) data.references.push({name,title,company,email,phone});
  });
  return data;
}

/* ─────────────────────────────────────────
   INLINE HTML HELPERS
   ALL styles hardcoded — zero CSS vars — safe for PDF
───────────────────────────────────────── */
function esc(s) {
  if (!s) return '';
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

function photoCircle(photo, size, borderColor, bg) {
  const style = `width:${size}px;height:${size}px;border-radius:50%;overflow:hidden;flex-shrink:0;` +
                `border:3px solid ${borderColor};display:flex;align-items:center;justify-content:center;` +
                `font-size:${Math.floor(size*0.4)}px;font-weight:bold;background:${photo?'#eee':bg};`;
  if (photo) return `<div style="${style}"><img src="${photo}" style="width:100%;height:100%;object-fit:cover;display:block;" alt=""/></div>`;
  return `<div style="${style}color:${borderColor};">&#128100;</div>`;
}

function secHead(text, ac, variant) {
  // variant: 'color-bar' | 'dark-bar' | 'double' | 'italic' | 'white'
  if (variant === 'color-bar') return `<div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:${ac};margin:14px 0 6px;padding-bottom:4px;border-bottom:2.5px solid ${ac};">${text}</div>`;
  if (variant === 'dark-bar')  return `<div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:#1a1040;margin:14px 0 6px;padding-bottom:4px;border-bottom:1px solid #dde;">${text}</div>`;
  if (variant === 'double')    return `<div style="font-family:Georgia,serif;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#1a1040;margin:14px 0 6px;padding-bottom:4px;border-bottom:2px solid ${ac};">${text}</div>`;
  if (variant === 'italic')    return `<div style="font-family:Georgia,serif;font-size:15px;font-weight:700;font-style:italic;color:${ac};margin:14px 0 6px;padding-bottom:4px;border-bottom:1px solid ${ac};">${text}</div>`;
  if (variant === 'white')     return `<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:rgba(255,255,255,.65);margin:12px 0 5px;padding-bottom:3px;border-bottom:1px solid rgba(255,255,255,.25);">${text}</div>`;
  return `<div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${ac};margin:12px 0 5px;">${text}</div>`;
}

function contactItems(d, light) {
  const col = light ? 'rgba(255,255,255,.9)' : '#5B5478';
  const bg  = light ? 'rgba(255,255,255,.18)' : `rgba(108,99,255,.08)`;
  const items = [];
  if (d.email)    items.push(`<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:${col};background:${bg};padding:3px 10px;border-radius:100px;">&#9993;&nbsp;${esc(d.email)}</span>`);
  if (d.phone)    items.push(`<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:${col};background:${bg};padding:3px 10px;border-radius:100px;">&#128222;&nbsp;${esc(d.phone)}</span>`);
  if (d.location) items.push(`<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:${col};background:${bg};padding:3px 10px;border-radius:100px;">&#128205;&nbsp;${esc(d.location)}</span>`);
  return items.length ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;">${items.join('')}</div>` : '';
}

function socialPills(socials) {
  if (!socials.length) return '';
  return `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;">${
    socials.map(s=>`<span style="display:inline-flex;align-items:center;background:${s.color};color:#fff;padding:3px 10px;border-radius:100px;font-size:10px;font-weight:700;">${esc(s.label)}</span>`).join('')
  }</div>`;
}

function skillsRow(skills, bg, color, radius) {
  return skills.map(s=>`<span style="display:inline-block;background:${bg};color:${color};padding:3px 11px;border-radius:${radius||'100px'};font-size:11px;font-weight:600;margin:2px 3px 3px 0;">${esc(s)}</span>`).join('');
}

function renderEdu(edu) {
  if (!edu.length) return `<p style="font-size:12px;color:#aaa;font-style:italic;">—</p>`;
  return edu.map(e=>`<div style="margin-bottom:10px;">
    <div style="font-size:13px;font-weight:700;color:#1a1040;">${esc(e.inst)}</div>
    <div style="font-size:12px;color:#5B5478;margin-top:2px;">${esc(e.degree)}${e.year?' &middot; '+esc(e.year):''}</div>
  </div>`).join('');
}

function renderExp(exp) {
  if (!exp.length) return `<p style="font-size:12px;color:#aaa;font-style:italic;">—</p>`;
  return exp.map(e=>`<div style="margin-bottom:13px;">
    <div style="font-size:13px;font-weight:700;color:#1a1040;">${esc(e.role)}${e.company?`<span style="font-weight:400;color:#888;"> &mdash; ${esc(e.company)}</span>`:''}</div>
    <div style="font-size:11px;color:#5B5478;font-style:italic;margin:2px 0;">${esc(e.duration)}</div>
    ${e.desc?`<div style="font-size:12px;color:#555;line-height:1.65;margin-top:4px;">${esc(e.desc)}</div>`:''}
  </div>`).join('');
}

function renderProj(proj, ac) {
  return proj.map(p=>`<div style="margin-bottom:11px;">
    <div style="font-size:13px;font-weight:700;color:#1a1040;">${esc(p.name)}${p.url?`<span style="font-size:10px;color:${ac};font-weight:400;margin-left:7px;">${esc(p.url)}</span>`:''}</div>
    ${p.desc?`<div style="font-size:12px;color:#555;line-height:1.65;margin-top:3px;">${esc(p.desc)}</div>`:''}
  </div>`).join('');
}

function renderAch(ach, ac) {
  return ach.map(a=>`<div style="display:flex;gap:10px;margin-bottom:11px;padding:9px 12px;border-left:3px solid ${ac};background:${ac}18;border-radius:0 6px 6px 0;">
    <span style="color:${ac};font-size:16px;flex-shrink:0;margin-top:1px;">&#9733;</span>
    <div>
      <div style="font-size:13px;font-weight:700;color:#1a1040;">${esc(a.title)}</div>
      <div style="font-size:11px;color:#5B5478;margin-top:2px;">${esc(a.org)}${a.date?' &middot; '+esc(a.date):''}</div>
      ${a.url?`<div style="font-size:10px;color:${ac};margin-top:3px;">&#128279; ${esc(a.url)}</div>`:''}
    </div>
  </div>`).join('');
}

function renderRef(refs, ac) {
  if (!refs.length) return '';
  const cols = refs.length > 1 ? '1fr 1fr' : '1fr';
  return `<div style="display:grid;grid-template-columns:${cols};gap:10px;">${
    refs.map(r=>`<div style="border:1px solid #e0ddff;border-radius:8px;padding:10px 12px;">
      <div style="font-size:13px;font-weight:700;color:#1a1040;">${esc(r.name)}</div>
      ${(r.title||r.company)?`<div style="font-size:11px;color:${ac};margin:3px 0;">${esc(r.title)}${r.company?' &middot; '+esc(r.company):''}</div>`:''}
      ${r.email?`<div style="font-size:11px;color:#777;">&#9993; ${esc(r.email)}</div>`:''}
      ${r.phone?`<div style="font-size:11px;color:#777;">&#128222; ${esc(r.phone)}</div>`:''}
    </div>`).join('')
  }</div>`;
}

/* ─────────────────────────────────────────
   RESUME RENDERERS — 6 templates
   100% inline styles, works in both preview & PDF
───────────────────────────────────────── */

function renderModern(d, ac) {
  return `<div style="font-family:Georgia,'Times New Roman',serif;background:#fff;color:#1a1040;display:flex;flex-direction:column;">
  <div style="background:${ac};color:#fff;padding:26px 28px;display:flex;gap:20px;align-items:flex-start;">
    ${photoCircle(d.photo,72,'rgba(255,255,255,.5)','rgba(255,255,255,.2)')}
    <div style="flex:1;">
      <div style="font-size:28px;font-weight:800;line-height:1.15;">${esc(d.fullName)||'Your Name'}</div>
      <div style="font-size:13px;opacity:.88;margin-top:4px;font-style:italic;">${esc(d.jobTitle)||'Job Title'}</div>
      ${contactItems(d,true)}
      ${socialPills(d.socials)}
    </div>
  </div>
  <div style="display:flex;">
    <div style="width:36%;background:#f7f5ff;padding:20px 16px;border-right:1px solid #e8e4ff;">
      ${d.skills.length ? secHead('Skills',ac,'color-bar')+'<div>'+skillsRow(d.skills,ac+'22',ac)+'</div>' : ''}
      ${secHead('Education',ac,'color-bar')}${renderEdu(d.education)}
      ${d.achievements.length ? secHead('Achievements',ac,'color-bar')+renderAch(d.achievements,ac) : ''}
    </div>
    <div style="flex:1;padding:20px 22px;">
      ${d.summary ? secHead('Summary',ac,'color-bar')+`<div style="font-size:13px;color:#5B5478;line-height:1.7;margin-bottom:10px;">${esc(d.summary)}</div>` : ''}
      ${secHead('Experience',ac,'color-bar')}${renderExp(d.experience)}
      ${d.projects.length ? secHead('Projects',ac,'color-bar')+renderProj(d.projects,ac) : ''}
      ${d.references.length ? secHead('References',ac,'color-bar')+renderRef(d.references,ac) : ''}
    </div>
  </div>
</div>`;
}

function renderMinimal(d, ac) {
  return `<div style="font-family:Georgia,'Times New Roman',serif;background:#fff;padding:34px;color:#1a1040;">
  <div style="overflow:hidden;">
    ${d.photo
      ? `<div style="width:68px;height:68px;border-radius:50%;overflow:hidden;float:right;margin-left:16px;border:3px solid ${ac};"><img src="${d.photo}" style="width:100%;height:100%;object-fit:cover;" alt=""/></div>`
      : `<div style="width:68px;height:68px;border-radius:50%;float:right;margin-left:16px;border:3px solid ${ac};background:${ac}22;display:flex;align-items:center;justify-content:center;font-size:28px;color:${ac};">&#128100;</div>`}
    <div style="border-left:5px solid ${ac};padding-left:16px;">
      <div style="font-size:30px;font-weight:800;line-height:1.1;">${esc(d.fullName)||'Your Name'}</div>
      <div style="color:${ac};font-size:14px;font-weight:600;margin-top:4px;">${esc(d.jobTitle)||'Job Title'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:8px;">
        ${d.email?`<span style="font-size:12px;color:#5B5478;">&#9993; ${esc(d.email)}</span>`:''}
        ${d.phone?`<span style="font-size:12px;color:#5B5478;">&#128222; ${esc(d.phone)}</span>`:''}
        ${d.location?`<span style="font-size:12px;color:#5B5478;">&#128205; ${esc(d.location)}</span>`:''}
      </div>
      ${socialPills(d.socials)}
    </div>
  </div>
  <div style="height:1px;background:#e8e4ff;margin:18px 0;clear:both;"></div>
  ${d.summary ? secHead('Profile',ac,'dark-bar')+`<div style="font-size:13px;color:#5B5478;line-height:1.7;margin-bottom:8px;">${esc(d.summary)}</div>` : ''}
  ${d.skills.length ? secHead('Skills',ac,'dark-bar')+'<div style="margin-bottom:8px;">'+skillsRow(d.skills,ac+'22',ac)+'</div>' : ''}
  ${secHead('Experience',ac,'dark-bar')}${renderExp(d.experience)}
  ${secHead('Education',ac,'dark-bar')}${renderEdu(d.education)}
  ${d.achievements.length ? secHead('Achievements',ac,'dark-bar')+renderAch(d.achievements,ac) : ''}
  ${d.projects.length ? secHead('Projects',ac,'dark-bar')+renderProj(d.projects,ac) : ''}
  ${d.references.length ? secHead('References',ac,'dark-bar')+renderRef(d.references,ac) : ''}
</div>`;
}

function renderCreative(d, ac) {
  return `<div style="font-family:Georgia,'Times New Roman',serif;background:#fff;display:flex;color:#1a1040;">
  <div style="width:38%;background:${ac};color:#fff;padding:26px 18px;">
    <div style="text-align:center;margin-bottom:16px;">
      ${d.photo
        ? `<div style="width:80px;height:80px;border-radius:50%;overflow:hidden;margin:0 auto 10px;border:3px solid rgba(255,255,255,.5);"><img src="${d.photo}" style="width:100%;height:100%;object-fit:cover;" alt=""/></div>`
        : `<div style="width:80px;height:80px;border-radius:50%;margin:0 auto 10px;border:3px solid rgba(255,255,255,.45);background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:34px;">&#128100;</div>`}
      <div style="font-size:18px;font-weight:800;line-height:1.2;">${esc(d.fullName)||'Your Name'}</div>
      <div style="font-size:12px;opacity:.85;margin-top:4px;">${esc(d.jobTitle)||'Job Title'}</div>
    </div>
    ${secHead('Contact',ac,'white')}
    ${d.email?`<div style="font-size:11px;color:rgba(255,255,255,.9);margin-bottom:5px;">&#9993; ${esc(d.email)}</div>`:''}
    ${d.phone?`<div style="font-size:11px;color:rgba(255,255,255,.9);margin-bottom:5px;">&#128222; ${esc(d.phone)}</div>`:''}
    ${d.location?`<div style="font-size:11px;color:rgba(255,255,255,.9);margin-bottom:5px;">&#128205; ${esc(d.location)}</div>`:''}
    ${d.socials.length ? secHead('Links',ac,'white')+d.socials.map(s=>`<div style="font-size:11px;color:rgba(255,255,255,.9);margin-bottom:4px;">&#8594; ${esc(s.label)}</div>`).join('') : ''}
    ${d.skills.length ? secHead('Skills',ac,'white')+'<div>'+skillsRow(d.skills,'rgba(255,255,255,.18)','#fff')+'</div>' : ''}
    ${d.education.length ? secHead('Education',ac,'white')+d.education.map(e=>`<div style="margin-bottom:9px;"><div style="font-size:12px;font-weight:700;color:rgba(255,255,255,.95);">${esc(e.inst)}</div><div style="font-size:10px;color:rgba(255,255,255,.75);">${esc(e.degree)}${e.year?' &middot; '+esc(e.year):''}</div></div>`).join('') : ''}
  </div>
  <div style="flex:1;padding:26px 22px;">
    ${d.summary ? secHead('About Me',ac,'color-bar')+`<div style="font-size:13px;color:#5B5478;line-height:1.7;margin-bottom:10px;">${esc(d.summary)}</div>` : ''}
    ${secHead('Experience',ac,'color-bar')}${renderExp(d.experience)}
    ${d.achievements.length ? secHead('Achievements',ac,'color-bar')+renderAch(d.achievements,ac) : ''}
    ${d.projects.length ? secHead('Projects',ac,'color-bar')+renderProj(d.projects,ac) : ''}
    ${d.references.length ? secHead('References',ac,'color-bar')+renderRef(d.references,ac) : ''}
  </div>
</div>`;
}

function renderProfessional(d, ac) {
  return `<div style="font-family:Georgia,'Times New Roman',serif;background:#fff;color:#1a1040;">
  <div style="text-align:center;padding:30px 32px 18px;border-bottom:3px double ${ac};">
    ${d.photo
      ? `<div style="width:76px;height:76px;border-radius:50%;overflow:hidden;margin:0 auto 12px;border:2.5px solid ${ac};"><img src="${d.photo}" style="width:100%;height:100%;object-fit:cover;" alt=""/></div>`
      : `<div style="width:76px;height:76px;border-radius:50%;margin:0 auto 12px;border:2.5px solid ${ac};background:${ac}22;display:flex;align-items:center;justify-content:center;font-size:32px;color:${ac};">&#128100;</div>`}
    <div style="font-size:30px;font-weight:800;">${esc(d.fullName)||'Your Name'}</div>
    <div style="font-size:14px;color:${ac};font-style:italic;margin:5px 0 12px;">${esc(d.jobTitle)||'Job Title'}</div>
    <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:16px;">
      ${d.email?`<span style="font-size:12px;color:#5B5478;">&#9993; ${esc(d.email)}</span>`:''}
      ${d.phone?`<span style="font-size:12px;color:#5B5478;">&#128222; ${esc(d.phone)}</span>`:''}
      ${d.location?`<span style="font-size:12px;color:#5B5478;">&#128205; ${esc(d.location)}</span>`:''}
    </div>
    ${socialPills(d.socials)}
  </div>
  <div style="padding:20px 32px;display:grid;grid-template-columns:1fr 1fr;gap:0 32px;">
    ${d.summary?`<div style="grid-column:1/-1;">${secHead('Professional Summary',ac,'double')}<div style="font-size:13px;color:#5B5478;line-height:1.7;margin-bottom:10px;">${esc(d.summary)}</div></div>`:''}
    <div>
      ${secHead('Experience',ac,'double')}${renderExp(d.experience)}
      ${d.projects.length?secHead('Projects',ac,'double')+renderProj(d.projects,ac):''}
    </div>
    <div>
      ${d.skills.length?secHead('Skills',ac,'double')+'<div style="margin-bottom:10px;">'+skillsRow(d.skills,'transparent',ac,'4px')+'</div>':''}
      ${secHead('Education',ac,'double')}${renderEdu(d.education)}
      ${d.achievements.length?secHead('Achievements',ac,'double')+renderAch(d.achievements,ac):''}
      ${d.references.length?secHead('References',ac,'double')+renderRef(d.references,ac):''}
    </div>
  </div>
</div>`;
}

function renderCompact(d, ac) {
  return `<div style="font-family:Georgia,'Times New Roman',serif;background:#fff;color:#1a1040;">
  <div style="height:6px;background:${ac};"></div>
  <div style="display:flex;align-items:center;padding:16px 22px 14px;border-bottom:1px solid #eee;gap:16px;">
    ${photoCircle(d.photo,58,ac,ac+'22')}
    <div style="flex:1;">
      <div style="font-size:26px;font-weight:800;line-height:1.15;">${esc(d.fullName)||'Your Name'}</div>
      <div style="font-size:12px;color:${ac};font-style:italic;margin:3px 0;">${esc(d.jobTitle)||'Job Title'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:5px;">
        ${d.email?`<span style="font-size:11px;color:#5B5478;">&#9993; ${esc(d.email)}</span>`:''}
        ${d.phone?`<span style="font-size:11px;color:#5B5478;">&#128222; ${esc(d.phone)}</span>`:''}
        ${d.location?`<span style="font-size:11px;color:#5B5478;">&#128205; ${esc(d.location)}</span>`:''}
      </div>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:36% 1fr;">
    <div style="padding:16px 14px 16px 22px;border-right:1px solid #eee;">
      ${d.skills.length?secHead('Skills',ac,'color-bar')+'<div>'+skillsRow(d.skills,ac+'22',ac,'4px')+'</div>':''}
      ${secHead('Education',ac,'color-bar')}${renderEdu(d.education)}
      ${d.socials.length?secHead('Links',ac,'color-bar')+d.socials.map(s=>`<div style="font-size:11px;color:#5B5478;margin-bottom:4px;">&#8594; ${esc(s.label)}</div>`).join(''):''}
      ${d.references.length?secHead('References',ac,'color-bar')+d.references.map(r=>`<div style="margin-bottom:9px;"><div style="font-size:12px;font-weight:700;">${esc(r.name)}</div><div style="font-size:11px;color:${ac};">${esc(r.title)}${r.company?' &middot; '+esc(r.company):''}</div>${r.email?`<div style="font-size:11px;color:#777;">&#9993; ${esc(r.email)}</div>`:''}</div>`).join(''):''}
    </div>
    <div style="padding:16px 22px 16px 16px;">
      ${d.summary?secHead('Summary',ac,'color-bar')+`<div style="font-size:13px;color:#5B5478;line-height:1.7;margin-bottom:10px;">${esc(d.summary)}</div>`:''}
      ${secHead('Experience',ac,'color-bar')}${renderExp(d.experience)}
      ${d.achievements.length?secHead('Achievements',ac,'color-bar')+renderAch(d.achievements,ac):''}
      ${d.projects.length?secHead('Projects',ac,'color-bar')+renderProj(d.projects,ac):''}
    </div>
  </div>
</div>`;
}

function renderElegant(d, ac) {
  return `<div style="font-family:Georgia,'Times New Roman',serif;background:#fff;color:#1a1040;">
  <div style="padding:30px 34px 20px;display:flex;align-items:flex-start;gap:22px;background:${ac}10;border-bottom:2.5px solid ${ac};">
    ${photoCircle(d.photo,82,ac,'#fff')}
    <div style="flex:1;">
      <div style="font-size:32px;font-weight:800;letter-spacing:.01em;line-height:1.1;">${esc(d.fullName)||'Your Name'}</div>
      <div style="width:55px;height:2.5px;background:${ac};margin:8px 0;"></div>
      <div style="font-size:14px;color:${ac};font-style:italic;margin-bottom:10px;">${esc(d.jobTitle)||'Job Title'}</div>
      <div style="display:flex;flex-wrap:wrap;gap:16px;">
        ${d.email?`<span style="font-size:12px;color:#5B5478;">&#9993; ${esc(d.email)}</span>`:''}
        ${d.phone?`<span style="font-size:12px;color:#5B5478;">&#128222; ${esc(d.phone)}</span>`:''}
        ${d.location?`<span style="font-size:12px;color:#5B5478;">&#128205; ${esc(d.location)}</span>`:''}
      </div>
      ${socialPills(d.socials)}
    </div>
  </div>
  <div style="padding:22px 34px;">
    ${d.summary?secHead('Profile',ac,'italic')+`<div style="font-size:13px;color:#5B5478;line-height:1.7;margin-bottom:10px;">${esc(d.summary)}</div>`:''}
    ${d.skills.length?secHead('Expertise',ac,'italic')+'<div style="margin-bottom:14px;">'+skillsRow(d.skills,'transparent',ac,'100px')+'</div>':''}
    ${d.achievements.length?secHead('Achievements &amp; Certificates',ac,'italic')+renderAch(d.achievements,ac):''}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 30px;">
      <div>
        ${secHead('Experience',ac,'italic')}${renderExp(d.experience)}
        ${d.projects.length?secHead('Projects',ac,'italic')+renderProj(d.projects,ac):''}
      </div>
      <div>
        ${secHead('Education',ac,'italic')}${renderEdu(d.education)}
        ${d.references.length?secHead('References',ac,'italic')+renderRef(d.references,ac):''}
      </div>
    </div>
  </div>
</div>`;
}

/* ─────────────────────────────────────────
   DISPATCH
───────────────────────────────────────── */
const TEMPLATES = {
  modern: renderModern, minimal: renderMinimal, creative: renderCreative,
  professional: renderProfessional, compact: renderCompact, elegant: renderElegant,
};

function buildResumeHTML(data, ac) {
  return (TEMPLATES[state.template] || renderModern)(data, ac);
}

/* ─────────────────────────────────────────
   LIVE PREVIEW
───────────────────────────────────────── */
function updatePreview() {
  const data = collectData();
  const ac   = state.accentColor;
  const box  = document.getElementById('resumePreview');
  if (!data.fullName && !data.jobTitle && !data.email) {
    box.innerHTML = `<div class="preview-placeholder"><i class="fas fa-file-alt"></i><p>Start filling the form to see your resume</p></div>`;
    return;
  }
  box.innerHTML = buildResumeHTML(data, ac);
}

/* ─────────────────────────────────────────
   PDF DOWNLOAD
   Opens a clean print window with all styles
   inlined → user clicks Save as PDF.
   This is the ONLY approach that reliably
   preserves colors, backgrounds and layout.
───────────────────────────────────────── */
function downloadPDF() {
  const data = collectData();
  if (!data.fullName && !data.jobTitle) {
    showToast('Please fill in your name or job title first.', 'error');
    return;
  }

  const ac      = state.accentColor;
  const resume  = buildResumeHTML(data, ac);
  const fname   = esc(data.fullName || 'My Resume');

  const printDoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>${fname} — Resume</title>
  <style>
    @page { size: A4; margin: 12mm 10mm; }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      width: 100%;
      background: #fff;
      font-family: Georgia, 'Times New Roman', serif;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      color-adjust: exact !important;
    }

    img { display: block; }
    a   { text-decoration: none; color: inherit; }

    /* hide print button when printing */
    @media print {
      #_printbar { display: none !important; }
    }
  </style>
</head>
<body>

  <!-- Top bar (hidden when printing) -->
  <div id="_printbar" style="
    position: fixed; top: 0; left: 0; right: 0; z-index: 9999;
    background: #6C63FF; color: #fff;
    padding: 12px 24px;
    display: flex; align-items: center; justify-content: space-between;
    font-family: Arial, sans-serif; font-size: 14px;
    box-shadow: 0 2px 12px rgba(0,0,0,.2);
  ">
    <span>📄 <strong>${fname} — Resume</strong> &nbsp;|&nbsp; Click <strong>Save as PDF</strong> in the print dialog</span>
    <button onclick="window.print()" style="
      background: #fff; color: #6C63FF; border: none; border-radius: 8px;
      padding: 8px 20px; font-weight: 700; font-size: 14px; cursor: pointer;
    ">🖨 Print / Save as PDF</button>
  </div>

  <!-- Resume content -->
  <div style="margin-top: 52px; width: 100%;">
    ${resume}
  </div>

  <script>
    // Auto-trigger print after small delay so page renders fully
    window.addEventListener('load', function() {
      setTimeout(function() { window.print(); }, 800);
    });
  </script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=900,height=700,scrollbars=yes');
  if (!win) {
    showToast('⚠ Popup blocked! Please allow popups for this site.', 'error');
    return;
  }
  win.document.open();
  win.document.write(printDoc);
  win.document.close();

  showToast('✅ Print window opened — choose "Save as PDF"', 'success');
}

/* ─────────────────────────────────────────
   TOAST
───────────────────────────────────────── */
function showToast(msg, type) {
  document.querySelectorAll('.srb-toast').forEach(t => t.remove());
  const bg = { info:'#6C63FF', success:'#10B981', error:'#EF4444' }[type] || '#6C63FF';
  const t  = document.createElement('div');
  t.className = 'srb-toast';
  t.textContent = msg;
  t.style.cssText = `position:fixed;bottom:28px;right:28px;background:${bg};color:#fff;` +
    `padding:13px 22px;border-radius:12px;font-family:var(--font-main);font-size:.875rem;` +
    `font-weight:600;box-shadow:0 6px 28px rgba(0,0,0,.22);z-index:99999;` +
    `animation:_tin .3s ease;pointer-events:none;`;
  if (!document.getElementById('_ts')) {
    const s = document.createElement('style'); s.id = '_ts';
    s.textContent = '@keyframes _tin{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}';
    document.head.appendChild(s);
  }
  document.body.appendChild(t);
  setTimeout(() => { t.style.transition='opacity .3s'; t.style.opacity='0'; setTimeout(()=>t.remove(),320); }, 3600);
}

/* ─────────────────────────────────────────
   SMOOTH SCROLL
───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const tgt = document.querySelector(this.getAttribute('href'));
    if (tgt) { e.preventDefault(); tgt.scrollIntoView({ behavior:'smooth', block:'start' }); }
  });
});

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
updatePreview();

const _obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity='1'; e.target.style.transform='none'; }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.templates-section,.builder-section').forEach(el => {
  el.style.opacity='0'; el.style.transform='translateY(28px)';
  el.style.transition='opacity .55s ease,transform .55s ease';
  _obs.observe(el);
});

console.log('%cSmartResume v6.0 — PDF Fixed ✅', 'color:#6C63FF;font-weight:bold;font-size:13px;');
