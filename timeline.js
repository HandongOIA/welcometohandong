/* Welcome to Handong — "Next stop: Handong" timeline.
   Each step shows Done / Now / Upcoming from today's date, so the page stays current. */
(function (root) {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function steps() {
    const blue = '#1C3D78';
    const raw = [
{ title: 'Admission announced', day: 'Oct 30, 2026', until: '2026-10-30' },
{ title: 'Tuition payment', day: 'Dec 15, 2026', until: '2026-12-15' },
{ title: 'Apply for your D\u20112 visa', when: 'As soon as your visa packet arrives', until: '2027-02-21', href: 'visa.html', cta: 'Open Step 01' },
{ title: 'Submit MMR & TB documents', when: 'MMR by Feb 1 · TB by Feb 15, 2027', until: '2027-02-15', href: 'health-documents.html', cta: 'Open Step 02' },
{ title: 'Pay the dormitory fee', when: 'Separate account · deadline by e-mail', until: '2027-02-21', href: 'payments.html', cta: 'Open Step 03' },
{ title: 'Arrive on campus', when: 'Mon, Feb 22, 2027, by 9:00 a.m.', until: '2027-02-22', href: 'arrival.html', cta: 'Open Step 04' },
{ title: 'i-HanST orientation', when: 'Feb 22–26, 2027', until: '2027-02-26', href: 'i-hanst.html', cta: 'About i-HanST' },
{ title: 'Spring semester begins', when: 'Tue, Mar 2, 2027', until: '2027-03-02', href: 'studying.html', cta: 'How classes work' }
];
const now = Date.now();
const passed = (d) => now > new Date(d + 'T23:59:59+09:00').getTime();
const firstOpen = raw.findIndex((r) => !passed(r.until));
let n = 0;
const steps = raw.map((r, i) => {
const done = passed(r.until);
const isNow = i === firstOpen && !!r.href;
const last = i === raw.length - 1 && !done;
if (r.href) n += 1;
const num = 'Step ' + (n < 10 ? '0' : '') + n;
return {
title: r.title,
when: r.when || '',
href: r.href || '',
cta: r.cta || '',
isRow: !!r.href,
isPlain: !r.href,
tag: !r.href ? 'Done · ' + r.day : num + ' · ' + (done ? 'Done' : isNow ? 'Now' : 'Upcoming'),
border: done ? '1.5px dashed #A9BED6' : '1.5px solid ' + (last ? blue : '#FFFFFF'),
cardBg: done ? 'transparent' : (last ? blue : '#FFFFFF'),
tagFg: done ? '#5E504A' : (last ? '#DCE6F2' : blue),
titleFg: done ? '#5E504A' : (last ? '#FFFFFF' : '#2B2420'),
whenFg: last ? '#DCE6F2' : '#5E504A',
btnLine: last ? '#FFFFFF' : (done ? '#5E504A' : blue),
btnBg: last ? '#FFFFFF' : 'transparent',
btnFg: done ? '#5E504A' : blue,
dotLine: done ? blue : '#8FA9C8',
dotBg: done ? blue : '#FFFFFF'
};
});
    return steps;
  }
  function row(s) {
    return `<div class="tl-row">
${s.isRow ? `<a class="tl-card" href="${esc(s.href)}" style="padding: 14px 16px 14px 22px; border-radius: 16px; border: ${esc(s.border)}; background: ${esc(s.cardBg)}; text-decoration: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px">
<span style="min-width: 0; display: flex; flex-direction: column; gap: 3px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: ${esc(s.tagFg)}">${esc(s.tag)}</span>
<span style="font-family: 'Bricolage Grotesque', Inter, sans-serif; font-weight: 800; font-size: 20px; line-height: 1.15; letter-spacing: -0.01em; color: ${esc(s.titleFg)}">${esc(s.title)}</span>
<span style="font-size: 14px; line-height: 1.4; color: ${esc(s.whenFg)}">${esc(s.when)}</span>
</span>
<span style="display: inline-flex; align-items: center; gap: 6px; min-height: 44px; box-sizing: border-box; padding: 0 16px; border-radius: 999px; border: 1.5px solid ${esc(s.btnLine)}; font-size: 14px; font-weight: 700; color: ${esc(s.btnFg)}; background: ${esc(s.btnBg)}">${esc(s.cta)}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span>
</a>` : ``}
${s.isPlain ? `<div class="tl-card" style="padding: 14px 22px; border-radius: 16px; border: 1.5px dashed #A9BED6; display: flex; flex-direction: column; gap: 3px">
<span style="font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #5E504A">${esc(s.tag)}</span>
<span style="font-family: 'Bricolage Grotesque', Inter, sans-serif; font-weight: 800; font-size: 20px; line-height: 1.15; letter-spacing: -0.01em; color: #5E504A">${esc(s.title)}</span>
</div>` : ``}
<div class="tl-dot" aria-hidden="true" style="width: 16px; height: 16px; border-radius: 50%; box-sizing: border-box; border: 3px solid ${esc(s.dotLine)}; background: ${esc(s.dotBg)}"></div>
</div>`;
  }
  function html() { return steps().map(row).join('\n'); }
  if (typeof module !== 'undefined') { module.exports = html; return; }
  var host = document.getElementById('tl-rows');
  if (host) host.innerHTML = html();
})(this);
