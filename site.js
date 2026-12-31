/* Welcome to Handong — site search (header) */
(function () {
  var INDEX = [
['Visa application (D-2)', 'come1', 'visa packet embassy consulate passport apostille financial statement d2 apply'],
['Visa packet documents', 'come1', 'certificate of admission business registration university registration number scholarship'],
['MMR vaccination record', 'come2', 'measles vaccine immunization health documents deadline'],
['TB test (chest X-ray)', 'come2', 'tuberculosis xray x-ray health documents deadline'],
['TB certificate upload (RC website)', 'come2b', 'tuberculosis rc dormitory website upload certificate login re-register'],
['Korean course survey', 'come2', 'korean class language level'],
['Dormitory fee', 'come3', 'dorm housing payment pay account wise sentbe transfer receipt 837000 form'],
['Wise payment guide', 'come3b', 'dormitory fee dorm pay transfer send money abroad remittance krw 837000 recipient'],
['i-HanST on Instagram', 'ihanst', 'instagram hguihanst sns social photos news orientation'],
['Summary of payments', 'come3', 'tuition i-hanst fee cost money pay how much'],
['Bedding', 'come3', 'blanket pillow bed order'],
['Health insurance', 'come3', 'national private nhis hospital premium'],
['Money to bring', 'come3', 'cash living costs budget exchange card won'],
['Arrival day', 'come4', 'arrive february 22 move in check-in schedule campus early'],
['Airport to campus', 'come4', 'incheon gimhae busan ktx train bus taxi transport route pohang'],
['What to pack', 'come4', 'carry-on packing bring adapter medicine documents luggage'],
['SIM card and first hours', 'come4', 'phone sim papago taxi kakao'],
['i-HanST orientation', 'ihanst', 'orientation freshman first week hanst schedule required'],
['Placement tests and course registration', 'ihanst', 'english korean test register courses'],
['ARC application', 'ihanst', 'alien registration card residence card immigration office'],
['Bank account', 'ihanst', 'bank debit card student id'],
['About Korea', 'ch1', 'capital seoul population area map'],
['Weather and what to wear', 'ch1', 'season clothes winter summer wind'],
['Cost of living', 'ch1', 'price prices bus taxi food groceries'],
['Pohang: food, places and churches', 'ch1', 'city beach yeongildae church mulhoe city hall public offices'],
['Residence card (ARC)', 'ch2', 'alien registration immigration id'],
['Visa extension', 'ch2', 'extend renew expiry'],
['Part-time work', 'ch2', 'job work permit hours'],
['Leave of absence and leaving Korea', 'ch2', 'withdraw re-entry d-10 graduation'],
['Housing', 'ch2', 'dormitory off campus rent room'],
['Insurance', 'ch3', 'national private health hospital'],
['Banking', 'ch3', 'bank account atm card'],
['Mobile phone', 'ch3', 'sim plan number'],
['Post office and parcels', 'ch3', 'mail ems dhl fedex'],
['Medical care', 'ch3', 'clinic doctor hospital pharmacy sick'],
['Getting around Pohang', 'ch3', 'bus 302 ktx station terminal airport'],
['Course registration', 'ch4', 'register class add drop sugang'],
['Grading and graduation', 'ch4', 'gpa pass fail credits requirements'],
['Majors', 'ch4', 'major change department'],
['HISNet, LMS, Wi-Fi and e-mail', 'ch5', 'hisnet lms wifi internet email smart campus app'],
['Eating on campus', 'ch5', 'cafeteria restaurant food points cafe cooking meal'],
['Library and study spots', 'ch5', 'books study textbook'],
['Printing and laundry', 'ch5', 'print laundry certificate documents'],
['Gym, clubs and fellowship', 'ch5', 'sports club church worship fitness'],
['Emergency numbers', 'ch6', '119 112 1345 police ambulance fire help'],
['Hospitals and clinics', 'ch6', 'emergency room dentist eye doctor'],
['Earthquake and fire', 'ch6', 'safety disaster'],
['Useful apps', 'ch6', 'kakaotalk kakao map naver coupang baemin'],
['Handong terms', 'ch6', 'glossary words babgo hakgwan slang'],
['Senior videos', 'seniors', 'video youtube life community message'],
['Ask a senior', 'seniors', 'question form contact'],
['Student communities (ISU)', 'seniors', 'community country international student union'],
['FAQ and contact', 'faq', 'questions email iadmissions office']
];
  var PLACES = {
come1: ['Before you come · Step 01', 'visa.html'],
come2: ['Before you come · Step 02', 'health-documents.html'],
come2b: ['Before you come · Step 02 guide', 'tb-upload-guide.html'],
come3: ['Before you come · Step 03', 'payments.html'],
come3b: ['Before you come · Step 03 guide', 'wise-payment-guide.html'],
come4: ['Before you come · Step 04', 'arrival.html'],
ihanst: ['Before you come · i-HanST', 'i-hanst.html'],
ch1: ['About Handong · Korea & Pohang', 'korea-pohang.html'],
ch2: ['About Handong · Immigration & settling in', 'immigration.html'],
ch3: ['About Handong · Living in Korea', 'living-in-korea.html'],
ch4: ['About Handong · Studying at HGU', 'studying.html'],
ch5: ['About Handong · Life on campus', 'campus-life.html'],
ch6: ['About Handong · Help & emergencies', 'help-emergencies.html'],
seniors: ['Meet your seniors · Home', '#seniors'],
faq: ['Home', '#faq']
};
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function find(q, home) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var out = [];
    INDEX.forEach(function (e, i) {
      var title = e[0].toLowerCase();
      var place = PLACES[e[1]];
      var hay = title + ' ' + e[2] + ' ' + place[0].toLowerCase();
      var score = 0;
      for (var k = 0; k < words.length; k++) {
        var w = words[k];
        if (hay.indexOf(w) < 0) return;
        score += title.indexOf(w) === 0 ? 3 : title.indexOf(w) > 0 ? 2 : 1;
      }
      var href = place[1].charAt(0) === '#' && !home ? 'index.html' + place[1] : place[1];
      out.push({ title: e[0], where: place[0], href: href, score: score, i: i });
    });
    out.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    return out.slice(0, 6);
  }
  var input = document.getElementById('site-search');
  var panel = document.getElementById('site-search-results');
  if (!input || !panel) return;
  var home = document.querySelector('header[data-home]').getAttribute('data-home') === '1';
  function render() {
    var q = input.value;
    if (!q.trim()) { panel.style.display = 'none'; panel.innerHTML = ''; return; }
    var results = find(q, home);
    panel.innerHTML = results.map(function (r, i) {
      r.bg = i === 0 ? '#EAF2F8' : 'transparent';
      return `<a href="${esc(r.href)}" data-result="1" style="min-height: 44px; box-sizing: border-box; padding: 8px 12px; border-radius: 10px; background: ${esc(r.bg)}; text-decoration: none; color: #2B2420; display: flex; flex-direction: column; justify-content: center; gap: 2px">
<span style="font-size: 15px; font-weight: 700; line-height: 1.3">${esc(r.title)}</span>
<span style="font-size: 13px; line-height: 1.35; color: #5E504A">${esc(r.where)}</span>
</a>`;
    }).join('') + (results.length ? `<div style="padding: 8px 12px 4px; font-size: 12.5px; line-height: 1.4; color: #5E504A">Press Enter to open the first result.</div>` : `<div style="padding: 12px; font-size: 14.5px; line-height: 1.5; color: #3D3632">No match. Try another word, such as “visa” or “dormitory”, or read the FAQ.</div>`);
    panel.style.display = 'flex';
  }
  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; render(); return; }
    if (e.key !== 'Enter') return;
    var first = panel.querySelector('a[data-result]');
    if (first) { e.preventDefault(); first.click(); }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[role="search"]')) panel.style.display = 'none';
  });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a[data-result]')) { panel.style.display = 'none'; input.value = ''; }
  });
})();
