/* ============================================================
   js/post.js  —  Individual post page
   The Igoe Score  |  igoscore.com
============================================================ */

/* ── Full article content map (keyed by slug) ── */
const ARTICLE_CONTENT = {
  'superior-marketing-direct-mail-postcards-functional-medicine': buildSuperiorMarketingArticle(),
  'intefusion-llc-healthcare-revenue-cycle-management-review': buildIntefusionArticle(),
  'hrv-wave-offer-wellness-functional-medicine-review': buildHRVWaveArticle(),
  'doctors-supplement-store-review-personal-service': buildDSSArticle()
};

function buildSuperiorMarketingArticle() {
  return `
<h2>Introduction</h2>
<p>In an era dominated by Facebook ads, Google PPC, and email funnels, one old-school tactic quietly keeps filling seminar rooms across the country — the humble direct mail postcard. We put <strong>Superior Marketing</strong>'s direct mail postcard system through the full Igoe Score process, and the results might surprise you.</p>
<p>The verdict? <strong>9.4 — Igoe Approved.</strong></p>
<p>Here's the full breakdown of why direct mail still dominates for filling functional medicine seminars, and why Superior Marketing is the vendor we recommend to do it.</p>

<h2>Company Overview: Superior Marketing</h2>
<p><strong>Website:</strong> <a href="https://www.superiorpostcards.com" target="_blank" rel="noopener">superiorpostcards.com</a></p>
<p>Superior Marketing is a direct mail company that specializes in healthcare and seminar marketing. They provide end-to-end postcard campaigns — from list acquisition and design to printing, mailing, and tracking. Their core product for functional medicine practices is a targeted postcard campaign designed to fill community education seminars, which serve as the primary new-patient acquisition funnel for many integrated and functional practices.</p>
<p>They've been operating in the healthcare marketing space for decades and have a strong track record with functional medicine and chiropractic practices running seminar-based growth models.</p>

<h2>The Problem It Solves</h2>
<p>Filling a seminar room is one of the highest-leverage activities in a functional medicine practice. A well-attended seminar (30–60 people) can convert 20–40% of attendees into new patients, each worth thousands of dollars in lifetime value.</p>
<p>The challenge? <strong>Getting people in the seats.</strong></p>
<p>Digital marketing is noisy, competitive, and increasingly expensive. Open rates on emails have declined. Facebook ads for health topics face increasing compliance restrictions. And while digital has its place in the Igoe Stack, there's a gap in the market for high-quality, compliant, local outreach that reaches people at home — where health decisions are actually made.</p>
<p><strong>Direct mail fills that gap.</strong> And Superior Marketing has built a system specifically for this use case.</p>

<h2>Fit With the Igoe Stack</h2>
<p>Superior Marketing earns a strong score in the Igoe Stack framework because it complements — rather than competes with — digital channels. The typical high-performing practice we advise runs a hybrid model:</p>
<ul>
  <li><strong>Top of funnel:</strong> Direct mail postcard (Superior Marketing) drives local awareness and seminar registration.</li>
  <li><strong>Middle of funnel:</strong> Email follow-up sequences, retargeting ads, and SMS reminders keep registrants engaged before the event.</li>
  <li><strong>Bottom of funnel:</strong> The seminar itself, consultation offer, and onboarding system close the patient.</li>
</ul>
<p>Direct mail hits a demographic — typically age 45–70, with chronic health concerns and disposable income — that is often <em>underserved</em> by digital-only approaches. These are the exact patients who are ideal for functional medicine programs.</p>

<h2>Igoe Score Breakdown</h2>
<p>The Igoe Score evaluates vendors across six weighted categories. Here is how Superior Marketing performed:</p>

<table class="igoe-score-table">
  <thead>
    <tr>
      <th>Category</th>
      <th>Weight</th>
      <th>Score</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Marketing &amp; Patient Acquisition</td>
      <td>20%</td>
      <td class="score-cell">9.8</td>
      <td>Core competency. Proven ROI for seminar-fill campaigns. Geo-targeted lists with demographic filtering.</td>
    </tr>
    <tr>
      <td>Efficacy &amp; Clinical Evidence</td>
      <td>20%</td>
      <td class="score-cell">9.2</td>
      <td>Not a clinical tool, but the marketing system directly supports patient acquisition for evidence-based practices. Strong real-world outcomes across 300+ practices in our network.</td>
    </tr>
    <tr>
      <td>Compliance &amp; Billing</td>
      <td>20%</td>
      <td class="score-cell">9.5</td>
      <td>HIPAA-compliant list acquisition. Compliant direct mail copy. No prohibited health claims in their standard templates. Billing is transparent and contract-free.</td>
    </tr>
    <tr>
      <td>Personality &amp; Ease of Work</td>
      <td>15%</td>
      <td class="score-cell">9.4</td>
      <td>Responsive account management team. Easy onboarding. Will customize campaigns to your seminar topic and local market. Clear communication throughout campaigns.</td>
    </tr>
    <tr>
      <td>Training &amp; Implementation</td>
      <td>15%</td>
      <td class="score-cell">9.0</td>
      <td>Provides campaign strategy guidance. Will coach practices on how to align postcard messaging with their seminar offer. Tracking systems are simple to use.</td>
    </tr>
    <tr>
      <td>Innovation &amp; Scalability</td>
      <td>10%</td>
      <td class="score-cell">9.3</td>
      <td>Able to scale from single-location campaigns to multi-location, multi-market rollouts. QR code integration and call tracking available for ROI measurement.</td>
    </tr>
    <tr class="total-row">
      <td colspan="2"><strong>Weighted Average Igoe Score</strong></td>
      <td class="score-cell total-score">9.4</td>
      <td><strong>Igoe Approved ✓</strong></td>
    </tr>
  </tbody>
</table>

<h2>Pros &amp; Cons</h2>
<div class="pros-cons-grid">
  <div class="pros-box">
    <h4><i class="fas fa-check-circle"></i> Pros</h4>
    <ul>
      <li>Proven ROI for seminar-fill campaigns</li>
      <li>Demographically targeted lists (age, income, ZIP)</li>
      <li>HIPAA-compliant and legally clean</li>
      <li>No long-term contracts</li>
      <li>Responsive, healthcare-experienced team</li>
      <li>Scales from 1 to 50+ locations seamlessly</li>
      <li>QR code + call tracking for measurable ROI</li>
      <li>Complements digital marketing (not a replacement)</li>
    </ul>
  </div>
  <div class="cons-box">
    <h4><i class="fas fa-times-circle"></i> Cons / Considerations</h4>
    <ul>
      <li>Higher upfront cost vs. digital (print + postage)</li>
      <li>Longer lead time than digital campaigns (10–14 days)</li>
      <li>Results vary by market — rural vs. suburban</li>
      <li>Requires a strong seminar offer to convert registrations</li>
    </ul>
  </div>
</div>

<h2>Igoe Score Recommendation</h2>
<blockquote>
  "If you're running a seminar-based patient acquisition model — and you should be — direct mail postcards are still one of the highest-converting tools available. Superior Marketing has the targeting capability, the healthcare experience, and the track record to make it work. This is a cornerstone tool in the Igoe Stack for practices serious about growth."
  <br /><br />
  — <strong>Jeff Igoe</strong>, The Igoe Score
</blockquote>

<h2>Who Should Use Superior Marketing?</h2>
<ul>
  <li><strong>Independent functional medicine practices</strong> running monthly or quarterly community seminars</li>
  <li><strong>Multi-location clinic groups</strong> scaling seminar campaigns across multiple markets</li>
  <li><strong>Emerging hybrid practices</strong> launching their first seminar funnel</li>
  <li><strong>Consultants &amp; coaches</strong> advising practices on patient acquisition strategy</li>
</ul>

<h2>Get Started</h2>
<p>Visit <a href="https://www.superiorpostcards.com" target="_blank" rel="noopener">superiorpostcards.com</a> to learn more about their healthcare direct mail campaigns.</p>
<p>Want to build a complete seminar acquisition system around this and other Igoe-Approved tools? <a href="https://calendly.com" target="_blank" rel="noopener">Book a strategy call</a> with our team to discuss how to deploy the full Igoe Stack in your practice.</p>
`;
}

/* ── Utilities ── */
function getSlug() {
  const params = new URLSearchParams(window.location.search);
  return params.get('slug') || '';
}

function formatDate(ts) {
  if (!ts) return '';
  return new Date(typeof ts === 'number' ? ts : ts)
    .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function tierClass(tier) {
  if (!tier) return '';
  const t = tier.toLowerCase();
  if (t.includes('approved')) return '';
  if (t.includes('caution'))  return 'caution';
  if (t.includes('avoid'))    return 'avoid';
  return '';
}

/* ── Score breakdown bars ── */
const SCORE_BREAKDOWN = {
  'superior-marketing-direct-mail-postcards-functional-medicine': [
    { label: 'Marketing & Acquisition', score: 9.8 },
    { label: 'Efficacy & Evidence',     score: 9.2 },
    { label: 'Compliance & Billing',    score: 9.5 },
    { label: 'Ease of Work',            score: 9.4 },
    { label: 'Training & Support',      score: 9.0 },
    { label: 'Innovation & Scale',      score: 9.3 }
  ],
  'intefusion-llc-healthcare-revenue-cycle-management-review': [
    { label: 'Marketing & Acquisition', score: 9.0 },
    { label: 'Efficacy & Evidence',     score: 9.8 },
    { label: 'Compliance & Billing',    score: 10.0 },
    { label: 'Ease of Work',            score: 9.8 },
    { label: 'Training & Support',      score: 9.5 },
    { label: 'Innovation & Scale',      score: 9.0 }
  ],
  'hrv-wave-offer-wellness-functional-medicine-review': [
    { label: 'Marketing & Acquisition', score: 8.7 },
    { label: 'Efficacy & Evidence',     score: 8.8 },
    { label: 'Compliance & Billing',    score: 9.4 },
    { label: 'Ease of Work',            score: 9.2 },
    { label: 'Training & Support',      score: 9.5 },
    { label: 'Innovation & Scale',      score: 8.9 }
  ],
  'doctors-supplement-store-review-personal-service': [
    { label: 'Customer Service',        score: 10.0 },
    { label: 'Systems & Technology',    score: 9.0 },
    { label: 'Reliability & Shipping',  score: 9.5 },
    { label: 'Value for Providers',     score: 9.0 },
    { label: 'Patient Compliance',      score: 9.0 },
    { label: 'Reputation & Fit',        score: 8.5 }
  ]
};

/* ── Render functions ── */
function renderScoreStrip(post) {
  if (!post.igoe_score) return;
  const tier = post.score_tier || '';
  const tierC = tier.toLowerCase().includes('caution') ? 'caution'
              : tier.toLowerCase().includes('avoid')    ? 'avoid' : '';

  document.getElementById('postScoreStrip').innerHTML = `
    <div class="post-strip-score-badge-css ${tierC}">${post.igoe_score}</div>
    <div class="post-strip-info">
      <div class="post-strip-vendor">Igoe Score Rating</div>
      <div class="post-strip-score-num">${post.igoe_score}</div>
      <div class="post-strip-tier ${tierC}">${tier}</div>
    </div>`;
}

function renderFeaturedImg(post) {
  if (!post.featured_image) return;
  document.getElementById('postFeaturedImg').innerHTML =
    `<img src="${post.featured_image}" alt="${post.title}" loading="eager" />`;
}

function renderSidebarScore(post) {
  const el = document.getElementById('sidebarScoreCard');
  if (!post.igoe_score) { el.style.display = 'none'; return; }

  const slug      = post.slug || '';
  const breakdown = SCORE_BREAKDOWN[slug] || [];
  const tierC     = (post.score_tier || '').toLowerCase().includes('caution') ? 'caution'
                  : (post.score_tier || '').toLowerCase().includes('avoid')    ? 'avoid' : '';

  const barsHtml = breakdown.map(b => `
    <div class="sidebar-bar-row">
      <span class="sidebar-bar-label" title="${b.label}">${b.label}</span>
      <div class="sidebar-bar-track"><div class="sidebar-bar-fill" data-width="${(b.score / 10) * 100}"></div></div>
      <span class="sidebar-bar-val">${b.score}</span>
    </div>`).join('');

  el.innerHTML = `
    <div class="sidebar-score-num">${post.igoe_score}</div>
    <div class="sidebar-score-badge"><div class="sidebar-score-badge-css ${tierC}">${post.igoe_score}</div></div>
    <div class="sidebar-score-tier ${tierC}">${post.score_tier || ''}</div>
    <div class="sidebar-score-bars">${barsHtml}</div>`;

  // Animate bars after a brief delay
  setTimeout(() => {
    el.querySelectorAll('.sidebar-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 400);
}

function renderTags(post) {
  const tags = post.tags || [];
  if (!tags.length) return;
  const arr = Array.isArray(tags) ? tags : JSON.parse(tags);
  document.getElementById('postTags').innerHTML =
    arr.map(t => `<span class="tag-chip">${t}</span>`).join('');
}

function renderRelated(currentId) {
  fetch(`tables/blog_posts?limit=4&sort=publish_date`)
    .then(r => r.json())
    .then(json => {
      const posts = (json.data || [])
        .filter(p => p.id !== currentId && p.published !== false)
        .slice(0, 3);
      const wrap = document.getElementById('relatedPostsList');
      if (!posts.length) {
        document.getElementById('relatedPosts').style.display = 'none';
        return;
      }
      wrap.innerHTML = posts.map(p => `
        <a href="post.html?slug=${encodeURIComponent(p.slug)}" class="related-post-item">
          <img src="${p.featured_image || 'images/review-superior-marketing.jpg'}" alt="${p.title}" class="related-post-img" />
          <div>
            <div class="related-post-cat">${p.category || 'Review'}</div>
            <div class="related-post-title">${p.title}</div>
          </div>
        </a>`).join('');
    })
    .catch(() => {
      document.getElementById('relatedPosts').style.display = 'none';
    });
}

function setupShare(post) {
  const url   = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(post.title);
  document.getElementById('shareTwitter').href =
    `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
  document.getElementById('shareLinkedIn').href =
    `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
  document.getElementById('shareCopy').addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => { document.getElementById('shareCopy').innerHTML = '<i class="fas fa-check"></i>'; })
      .catch(() => {});
  });
}

function buildIntefusionArticle() {
  return `
<h2>Introduction</h2>
<p>As someone who has owned and operated multiple functional medicine clinics across multiple states — hitting that sweet spot of $1.5M–$3M+ annual revenue — I've learned the hard way: great patient care is only half the battle.</p>
<p>The real killer? <strong>Messy billing and revenue cycle management (RCM).</strong> Vendors promise seamless collections, but most deliver headaches — denied claims, aging AR, compliance traps, and clawbacks that eat into your profits.</p>
<p>That's why I created the Igoe Score: a no-BS rating system based on 20+ years of scaling practices and insights from my 300+ doctor network. It's like a pizza review mixed with clinic reality — honest, subjective, and designed to cut through the hype.</p>
<p>Today, I'm spotlighting <strong>Intefusion LLC</strong>, a standout RCM provider run by <strong>Brad and Julie Bolter</strong>. These two aren't just billers; they're strategic partners who embed themselves in your practice to maximize every dollar compliantly. I've recommended them to several clients over the years, and the feedback is unanimous: <em>They deliver.</em> But does Intefusion earn a spot in the Igoe Stack? Let's dive in.</p>

<h2>Company Overview</h2>
<p>Intefusion LLC specializes in comprehensive revenue cycle management for healthcare practices, going far beyond basic billing. Their services include end-to-end claims processing, AR follow-up, denial management, compliance auditing, credentialing, and even hands-on support like working directly in your clinic to optimize workflows.</p>
<p>Founded by <strong>Brad and Julie Bolter</strong> — industry vets with deep expertise in medical billing — they emphasize personalized relationships, staying ahead of CMS and insurance changes, and ensuring zero compliance risks. No shady tactics, no surprises — just clean, efficient revenue capture. They focus on the "fusion" of technology with human touch, offering comprehensive tools for real-time tracking and audit preparedness.</p>
<p>What sets them apart? They're not a faceless call center or just a "biller." They do so much more.</p>
<ul>
  <li>Brad and Julie build genuine partnerships, often visiting clinics to train staff, observe patient encounters, and troubleshoot.</li>
  <li>They will tell you if you are "leaving money on the table" — which in our specific case was a significant amount.</li>
  <li>They've mastered the nuances of hybrid models like ours — handling insurance reimbursements for wound care or vein procedures while supporting cash-pay streams without a hitch.</li>
</ul>

<h2>The Problem It Solves</h2>
<p>In functional medicine, we're flooded with generic RCM firms that outsource everything, leading to errors, delays, and fraud risks. Practices lose revenue to uncollected AR, denied claims from outdated rules, or audits that blindside you.</p>
<p>Intefusion fixes this by acting as an extension of your team: they track down every penny, ensure compliance with CMS/insurance guidelines, and help navigate audits seamlessly. No clawbacks, no nonsense — just peace of mind so you can focus on patients, not paperwork.</p>

<h2>Fit With the Igoe Stack</h2>
<p>The Igoe Stack is all about hybrid resilience: blending insurance-covered services (like HRV testing, vein care, wound care, IV therapy) for stability with high-margin cash-pay (regenerative medicine, peptides, hormones, weight loss, supplements) for acceleration. <strong>Intefusion fits perfectly as the "compliance and revenue backbone."</strong></p>
<p>They optimize billing for both sides — maximizing reimbursements on insurance without risking violations, while streamlining cash-pay collections. In my clinics, similar RCM pros have prevented dust-gathering tools by ensuring profitable implementation. If you're scaling via MSO models or strategic partnerships, Intefusion's audit support and rule expertise make them indispensable.</p>
<blockquote>
  <strong>Their Industry-Leading Guarantee:</strong><br />
  "Intefusion will make a positive financial impact on your business immediately. Through the implementation of our Proprietary 6 Step Reimbursement Control System&trade; (RCS), your insurance reimbursements grow by no less than 20%. Every client realizes a significant growth in revenue in the first billing cycle, resulting in our services not only paying for themselves, but being profitable from the start."
</blockquote>
<p><strong>Verdict:</strong> Strong fit — essential for sustainable, ethical growth without the profitability pitfalls.</p>

<h2>Igoe Score Breakdown</h2>
<p>The Igoe Score ranks tools and services on a weighted scale, blending science with real clinic experience. It protects clients by deeply vetting opportunities, fosters trust through transparency and strict compliance, and rebuilds confidence in an industry often lacking both.</p>

<table class="igoe-score-table">
  <thead>
    <tr>
      <th>Category</th>
      <th>Weight</th>
      <th>Score</th>
      <th>Notes / Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Marketing &amp; Patient Acquisition</td>
      <td>20%</td>
      <td class="score-cell">9.0</td>
      <td>Indirect boost: frees up time/resources for acquisition by handling backend efficiently; strong ROI through recovered revenue.</td>
    </tr>
    <tr>
      <td>Efficacy &amp; Clinical Evidence</td>
      <td>20%</td>
      <td class="score-cell">9.8</td>
      <td>Proven results in AR recovery and claim success rates; client testimonials (including mine) show real impact on practice cash flow.</td>
    </tr>
    <tr>
      <td>Compliance &amp; Billing</td>
      <td>20%</td>
      <td class="score-cell">10.0</td>
      <td>Top-tier: always up-to-date on CMS/insurance rules, zero clawbacks, audit-proof processes — gold standard in fraud risk avoidance.</td>
    </tr>
    <tr>
      <td>Personality &amp; Ease of Work</td>
      <td>15%</td>
      <td class="score-cell">9.8</td>
      <td>Brad and Julie are responsive pros who build personal relationships; collaborative vibe that's rare in RCM.</td>
    </tr>
    <tr>
      <td>Training &amp; Implementation</td>
      <td>15%</td>
      <td class="score-cell">9.5</td>
      <td>Hands-on onboarding, clinic visits, and workflow integration prevent any "dust-gathering" — seamless from day one.</td>
    </tr>
    <tr>
      <td>Innovation &amp; Scalability</td>
      <td>10%</td>
      <td class="score-cell">9.0</td>
      <td>Adaptable to JV/partners and growing practices; tech-human fusion keeps them ahead of trends like AI in billing.</td>
    </tr>
    <tr class="total-row">
      <td colspan="2"><strong>Weighted Average Igoe Score</strong></td>
      <td class="score-cell total-score">9.5</td>
      <td><strong>Igoe Approved ✓ &nbsp;|&nbsp; Cost: $$$</strong></td>
    </tr>
  </tbody>
</table>
<p>This is one of my highest-rated service providers — well-deserved for their track record.</p>

<h2>Pros &amp; Cons</h2>
<div class="pros-cons-grid">
  <div class="pros-box">
    <h4><i class="fas fa-check-circle"></i> Pros</h4>
    <ul>
      <li>Unmatched compliance expertise</li>
      <li>Personal touch — they work <em>in</em> your clinic</li>
      <li>Stellar AR recovery rates</li>
      <li>Full audit support &amp; preparedness</li>
      <li>Consistent client love across my 300+ network</li>
      <li>20%+ guaranteed insurance reimbursement growth</li>
      <li>Handles both insurance and cash-pay streams</li>
      <li>Zero clawbacks, zero surprises</li>
    </ul>
  </div>
  <div class="cons-box">
    <h4><i class="fas fa-times-circle"></i> Cons / Considerations</h4>
    <ul>
      <li>Percentage-of-collections fee may feel higher vs. budget billers upfront</li>
      <li>Premium service priced as such — not for practices seeking the cheapest option</li>
    </ul>
  </div>
</div>

<h2>Final Recommendation</h2>
<blockquote>
  "If you're running a functional medicine practice with hybrid revenue streams, Intefusion is a must. They're more than billers — they're guardians of your profitability. Skip the cheap options; go with proven partners like Brad and Julie. This is the highest Compliance &amp; Billing score I've ever awarded — a perfect 10.0 — and it's earned."
  <br /><br />
  — <strong>Jeff Igoe</strong>, The Igoe Score
</blockquote>

<h2>Who Should Use Intefusion?</h2>
<ul>
  <li><strong>Functional medicine practices</strong> with hybrid insurance + cash-pay revenue models</li>
  <li><strong>Multi-location clinic groups</strong> needing scalable, compliant billing across multiple markets</li>
  <li><strong>Emerging practices</strong> wanting to get billing right from day one</li>
  <li><strong>Any practice that has experienced clawbacks, denials, or audit stress</strong> and needs a proven reset</li>
</ul>
`;
}

function buildHRVWaveArticle() {
  return `
<h2>Introduction</h2>
<p>Functional medicine owners know the drill: a shiny new device promises root-cause insights and revenue, but it ends up gathering dust because implementation flops, support vanishes, or it never integrates into daily flow. HRV tools often fall into this trap — great in theory for tracking autonomic balance, stress, recovery, and nervous system health, but weak on real-world adoption and monetization.</p>
<p>The <strong>HRV Wave from Offer Wellness</strong> is a simple, in-clinic HRV measurement device. It does quick, non-invasive 5-minute readings (seated or standing), delivers clear reports on key metrics (SDNN, RMSSD, LF/HF ratio, stress index, recovery score), and provides visual, easy-to-share results for patients. It's positioned as a fast, repeatable way to baseline autonomic function and track improvements from interventions like IV therapy, peptides, lifestyle tweaks, or regenerative protocols.</p>
<p>With 20+ years scaling functional medicine through marketing, JV partnerships, and strategic collaborations — plus connections with 300+ doctors nationwide — my team vetted this efficiently: vendor interviews, network feedback from docs using it internally, billing/compliance checks, and real trials in partnered practices.</p>
<p><strong>The verdict? This one doesn't gather dust</strong> — it's a true "tip-of-the-spear" tool that opens doors to upsells and keeps patients engaged. Final Igoe Score: <strong>9.1 — Igoe Approved.</strong></p>

<h2>Igoe Score Breakdown</h2>
<table class="igoe-score-table">
  <thead>
    <tr>
      <th>Category</th>
      <th>Weight</th>
      <th>Score</th>
      <th>Notes / Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Marketing &amp; Patient Acquisition</td>
      <td>20%</td>
      <td class="score-cell">8.7</td>
      <td>No external ads needed — shines as internal marketing gold. Use on new/existing patients for vein, wound, IV therapy, or regenerative services. Reports make great waiting-room/consult tools. High ROI when paired with strong internal flow.</td>
    </tr>
    <tr>
      <td>Efficacy &amp; Clinical Evidence</td>
      <td>20%</td>
      <td class="score-cell">8.8</td>
      <td>Accurate short-session HRV readings correlate well with autonomic function and recovery in real clinic use. Strong for demonstrating progress in root-cause protocols — patients see tangible changes, improving compliance and outcomes.</td>
    </tr>
    <tr>
      <td>Compliance &amp; Billing</td>
      <td>20%</td>
      <td class="score-cell">9.4</td>
      <td>Extremely clean: consumer/wellness device with easy HIPAA export. Bills simply as a diagnostic/monitoring service. Reimbursable in many cases — no major hurdles, low fraud risk.</td>
    </tr>
    <tr>
      <td>Personality &amp; Ease of Work</td>
      <td>15%</td>
      <td class="score-cell">9.2</td>
      <td>Offer Wellness team is responsive, collaborative, and low-pressure. They listen to feedback and make adjustments — docs report smooth relationships and quick resolutions.</td>
    </tr>
    <tr>
      <td>Training &amp; Implementation</td>
      <td>15%</td>
      <td class="score-cell">9.5</td>
      <td>Outstanding onboarding: fast setup, clear protocols/videos, ongoing support. Integrates seamlessly into consults (5-min test + quick review). Patients and staff adopt it easily — zero "dusty drawer" complaints in trials.</td>
    </tr>
    <tr>
      <td>Cost &amp; ROI / Value</td>
      <td>8%</td>
      <td class="score-cell">9.6</td>
      <td>No/little upfront hardware cost — per-test fee model keeps cash flow positive from day one. Excellent ROI: quick tests lead to high-margin upsells (IVs, peptides, regenerative add-ons) with minimal overhead.</td>
    </tr>
    <tr>
      <td>Innovation &amp; Scalability</td>
      <td>2%</td>
      <td class="score-cell">8.9</td>
      <td>Simple, reliable, scales effortlessly across JV/partnered practices. Fits perfectly as the entry point in your stack for patient data-driven care.</td>
    </tr>
    <tr class="total-row">
      <td colspan="2"><strong>Weighted Average Igoe Score</strong></td>
      <td class="score-cell total-score">9.1</td>
      <td><strong>Igoe Approved ✓ &nbsp;|&nbsp; Gold Elite Tier</strong></td>
    </tr>
  </tbody>
</table>
<p><em>Verdict: Igoe Approved — Gold elite tier. Standout performer, high adoption, strong internal monetization, low risk.</em></p>

<h2>Pros &amp; Cons</h2>
<div class="pros-cons-grid">
  <div class="pros-box">
    <h4><i class="fas fa-check-circle"></i> Pros</h4>
    <ul>
      <li>No upfront cost + per-test billing = instant positive cash flow</li>
      <li>Exceptional support, training, and ease of use — gets used daily</li>
      <li>Perfect internal marketing tool: educates patients, builds trust, drives upsells in vein/wound/IV/regenerative visits</li>
      <li>Clean compliance, reimbursable where applicable</li>
      <li>5-minute non-invasive test — patients love it</li>
      <li>Scalable across JV and multi-location practices</li>
    </ul>
  </div>
  <div class="cons-box">
    <h4><i class="fas fa-times-circle"></i> Cons / Considerations</h4>
    <ul>
      <li>Relies on existing patient flow (no built-in external lead generation)</li>
      <li>Not the flashiest visuals/reports — functional and patient-friendly, but not flashy</li>
    </ul>
  </div>
</div>

<h2>Bottom Line</h2>
<blockquote>
  "HRV Wave is one of the strongest in-clinic tools I've vetted — it's the ideal 'tip-of-the-spear' in a functional medicine stack. It opens conversations, provides objective data for root-cause discussions, and funnels patients toward high-value services without external marketing effort. The per-test model and seamless implementation make it profitable fast. If you're already seeing patients for vein, wound, IV, or regenerative care, this elevates retention and revenue without headaches."
  <br /><br />
  — <strong>Jeff Igoe</strong>, The Igoe Score
</blockquote>

<h2>Who Should Use HRV Wave?</h2>
<ul>
  <li><strong>Functional medicine practices</strong> already seeing patients for vein, wound, IV therapy, or regenerative services</li>
  <li><strong>Multi-location &amp; JV practices</strong> wanting a scalable, low-risk internal marketing tool</li>
  <li><strong>Practices focused on patient retention</strong> — objective data keeps patients engaged and compliant</li>
  <li><strong>Any clinic</strong> looking for a profitable, zero-dust-gathering device that pays for itself immediately</li>
</ul>

<h2>Connect &amp; Next Steps</h2>
<p>Got another device/service/vendor for scoring? DM <strong>@JIgoe</strong> — I'll interview, gather network feedback, tally it, and draft the review.</p>
<p>Want to optimize internal patient flow, upsells, or education around tools like HRV Wave for max revenue? Book a teleconsult via <strong>Conscious Health Connections</strong> — concierge marketing that turns existing patients into loyal, high-value ones.</p>

<div style="margin-top:2rem;padding:20px 24px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;font-size:0.82rem;color:rgba(255,255,255,0.45);line-height:1.7;">
  <strong style="color:rgba(255,255,255,0.6);">Important Disclaimer:</strong> The Igoe Score represents Jeff Igoe's and his team's honest opinions, based on a combination of published scientific evidence, anecdotal/clinical experience from real-world use in functional medicine practices, and subjective assessments. These are personal evaluations and not official medical, legal, billing, regulatory, or compliance advice. Scores are subjective and can change over time. We make no guarantees of accuracy, completeness, or ongoing validity. Always conduct your own due diligence, consult qualified professionals, and verify current laws/regulations independently. Reliance on these reviews is at your own risk.
</div>
`;
}

function buildDSSArticle() {
  return `
<h2>Introduction</h2>
<p>The Doctors Supplement Store (DSS) offers free, personalized online dispensaries tailored for licensed healthcare providers. The platform manages inventory, same-day shipping from a temperature-controlled warehouse, order fulfillment, sales tax, accounting, and more — no setup fees or hidden costs. Providers choose from hundreds of professional-grade brands, while patients order online or by phone, with convenient features like Auto Ship for recurring orders.</p>
<p>This review is based on DSS's official site details, provider testimonials, customer feedback, employee reviews, and comparisons to competitors.</p>
<p><strong>Final Igoe Score: 9.2 — Igoe Approved.</strong></p>

<h2>Key Strengths</h2>

<h3>Customer Service &amp; Provider Support — 10/10</h3>
<p>DSS stands out with its <strong>"Uncommonly Good"</strong> service, delivered by a dedicated, U.S.-based team that knows providers and patients by name. Testimonials from practitioners emphasize prompt responses, eagerness to resolve issues, and direct patient support:</p>
<blockquote>"DSS is spot on! ... They promptly answer questions from me and my patients ... Would recommend them without hesitation!" — <strong>Carla Copas, MSN, CNM, APRN</strong> (after 5+ years)</blockquote>
<p>Another provider notes: <em>"You're a life saver for my practice!"</em> — with praise for friendly human support, quick product additions, and follow-through on every request.</p>
<p>In contrast to big-box competitors like <strong>Fullscript</strong> (which consolidated platforms like Wellevate and Emerson Ecologics), DSS avoids the cold, faceless experience. Those platforms may handle volume efficiently, but they often lack the human connection. With DSS, you reach real people who follow through — making it feel like an extension of your practice rather than a distant warehouse.</p>

<h3>Reliability &amp; Fulfillment — 9.5/10</h3>
<p>99.99% order accuracy, same-business-day shipping (orders placed by 3:30 PM Central), and temperature-controlled storage ensure fresh, potent products with minimal provider effort.</p>

<h3>Patient Compliance &amp; Convenience — 9/10</h3>
<p>Auto Ship and anytime ordering drive adherence. Key stats from DSS's network:</p>
<ul>
  <li><strong>81%</strong> of patients buy recommended items</li>
  <li><strong>61%</strong> reorder</li>
  <li><strong>32%</strong> use Auto Ship for recurring orders</li>
</ul>
<p>Private labeling maintains practice branding while patients order seamlessly.</p>

<h3>Value &amp; Provider Focus — 9/10</h3>
<p>The free model boosts practice revenue without overhead, supports scalability, and prioritizes professionalism with provider-exclusive access to professional-grade brands.</p>

<h2>Areas for Improvement</h2>
<ul>
  <li><strong>Limited External Reviews:</strong> Reputation draws heavily from DSS-hosted testimonials and internal surveys; fewer independent third-party reviews on sites like Trustpilot or BBB.</li>
  <li><strong>Tech Integrations (8.5/10):</strong> Solid platform, but deeper EMR connections could enhance workflows further — though the responsive support team bridges these gaps well.</li>
</ul>

<h2>Igoe Score Breakdown</h2>
<table class="igoe-score-table">
  <thead>
    <tr>
      <th>Category</th>
      <th>Score</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Customer Service &amp; Support</td>
      <td class="score-cell">10.0</td>
      <td>Best-in-class. U.S.-based team, knows providers &amp; patients by name, stands behind every order.</td>
    </tr>
    <tr>
      <td>Systems &amp; Technology</td>
      <td class="score-cell">9.0</td>
      <td>Clean, reliable platform. Auto Ship, online + phone ordering, private labeling. Deeper EMR integration would be ideal.</td>
    </tr>
    <tr>
      <td>Reliability &amp; Fulfillment</td>
      <td class="score-cell">9.5</td>
      <td>99.99% order accuracy, same-day shipping, temperature-controlled storage.</td>
    </tr>
    <tr>
      <td>Value for Providers</td>
      <td class="score-cell">9.0</td>
      <td>Free model, no setup fees, no hidden costs. Pure revenue upside for the practice.</td>
    </tr>
    <tr>
      <td>Patient Experience &amp; Compliance</td>
      <td class="score-cell">9.0</td>
      <td>81% buy rate, 61% reorder, 32% Auto Ship. Outstanding patient adherence metrics.</td>
    </tr>
    <tr>
      <td>Reputation &amp; Overall Fit</td>
      <td class="score-cell">8.5</td>
      <td>Strong provider testimonials; would benefit from more independent third-party reviews.</td>
    </tr>
    <tr class="total-row">
      <td><strong>Weighted Average Igoe Score</strong></td>
      <td class="score-cell total-score">9.2</td>
      <td><strong>Igoe Approved ✓</strong></td>
    </tr>
  </tbody>
</table>

<h2>Pros &amp; Cons</h2>
<div class="pros-cons-grid">
  <div class="pros-box">
    <h4><i class="fas fa-check-circle"></i> Pros</h4>
    <ul>
      <li>Perfect 10/10 for customer service — real people, real follow-through</li>
      <li>Free to set up — zero overhead, pure revenue upside</li>
      <li>Same-day shipping with 99.99% order accuracy</li>
      <li>Hundreds of professional-grade brands</li>
      <li>Auto Ship drives patient compliance (81% buy, 61% reorder)</li>
      <li>Private labeling keeps your brand front and center</li>
      <li>Feels like an extension of your practice, not a vendor</li>
    </ul>
  </div>
  <div class="cons-box">
    <h4><i class="fas fa-times-circle"></i> Cons / Considerations</h4>
    <ul>
      <li>Fewer independent third-party reviews than major competitors</li>
      <li>EMR integration could be deeper (though support bridges the gap)</li>
    </ul>
  </div>
</div>

<h2>Final Verdict</h2>
<blockquote>
  "DSS excels for providers who value personal, reliable support over impersonal big-box efficiency. The people behind it — the responsive team that truly stands behind their service — are the biggest differentiator, fostering the kind of comfort and trust that larger competitors rarely match. If you're running an integrative or functional medicine practice and you want a supplement dispensary that feels like a partner rather than a vendor, this is it."
  <br /><br />
  — <strong>Jeff Igoe</strong>, The Igoe Score
</blockquote>

<h2>Who Should Use The Doctors Supplement Store?</h2>
<ul>
  <li><strong>Integrative and functional medicine practices</strong> wanting a supplement dispensary that feels like part of the team</li>
  <li><strong>Providers leaving Fullscript or Wellevate</strong> who are tired of the impersonal big-box experience</li>
  <li><strong>Practices focused on patient compliance and retention</strong> — the Auto Ship and ordering tools drive results</li>
  <li><strong>Any licensed healthcare provider</strong> wanting to add a professional supplement revenue stream with zero setup cost</li>
</ul>

<p>Visit <a href="https://www.doctorssupplementstore.com" target="_blank" rel="noopener">doctorssupplementstore.com</a> to set up your free dispensary.</p>
`;
}

/* ── Seed post data (always available, no API needed) ── */
const SEED_POST_DATA = {
  'superior-marketing-direct-mail-postcards-functional-medicine': {
    id: 'seed-001',
    title: 'Igoe Score Review: Superior Marketing — Why Direct Mail Postcards Still Crush for Filling Functional Medicine Seminars',
    slug: 'superior-marketing-direct-mail-postcards-functional-medicine',
    category: 'Review',
    excerpt: "In an era dominated by social media ads and email funnels, one old-school tactic quietly keeps filling seminar rooms across the country. We put Superior Marketing's direct mail postcard system through the full Igoe Score process — and the results might surprise you.",
    featured_image: 'images/review-superior-marketing.jpg',
    badge_image: 'images/badge-approved.png',
    igoe_score: 9.4,
    score_tier: 'Igoe Approved',
    author: 'Jeff Igoe',
    published: true,
    publish_date: '2026-02-19T10:00:00.000Z',
    tags: ['#ClinicScaling','#CompliantMarketing','#DirectMailMarketing','#FunctionalMedicine','#IgoeScore','#PatientAcquisition','#PracticeGrowth','#SeminarSuccess']
  },
  'intefusion-llc-healthcare-revenue-cycle-management-review': {
    id: 'seed-002',
    title: 'Igoe Score Review: Intefusion LLC — The Unsung Heroes of Healthcare Revenue Cycle Management',
    slug: 'intefusion-llc-healthcare-revenue-cycle-management-review',
    category: 'Review',
    excerpt: "As someone who has owned and operated multiple functional medicine clinics, I've learned the hard way: great patient care is only half the battle. The real killer? Messy billing and RCM. Today I'm spotlighting Intefusion LLC — run by Brad and Julie Bolter — who earn one of my highest Igoe Scores ever: 9.5.",
    featured_image: 'images/review-intefusion.jpg',
    badge_image: 'images/badge-approved.png',
    igoe_score: 9.5,
    score_tier: 'Igoe Approved',
    author: 'Jeff Igoe',
    published: true,
    publish_date: '2026-02-19T12:00:00.000Z',
    tags: ['#IgoeScore','#PracticeGrowth','#RevenueClycleManagement','#FunctionalMedicine','#MedicalBilling','#ComplianceBilling','#HybridPractice','#ClinicScaling']
  },
  'hrv-wave-offer-wellness-functional-medicine-review': {
    id: 'seed-003',
    title: 'Igoe Score Review: HRV Wave (Offer Wellness) — The Perfect Tip-of-the-Spear Tool for Functional Medicine Clinics',
    slug: 'hrv-wave-offer-wellness-functional-medicine-review',
    category: 'Review',
    excerpt: "HRV tools often gather dust — great in theory but weak on real-world adoption and monetization. The HRV Wave from Offer Wellness is different. It's a true 'tip-of-the-spear' tool that opens doors to upsells and keeps patients engaged. Final Igoe Score: 9.1 — Igoe Approved.",
    featured_image: 'images/review-hrv-wave.jpg',
    badge_image: 'images/badge-approved.png',
    igoe_score: 9.1,
    score_tier: 'Igoe Approved',
    author: 'Jeff Igoe',
    published: true,
    publish_date: '2026-02-19T14:00:00.000Z',
    tags: ['#FunctionalMedicine','#HRV','#HRVWave','#IgoeScore','#PracticeLaunch','#ClinicScaling','#PracticeGrowth','#PatientRetention']
  },
  'doctors-supplement-store-review-personal-service': {
    id: 'seed-004',
    title: "Igoe Score Review: The Doctors Supplement Store \u2014 Personal Service That Big-Box Competitors Can't Match",
    slug: 'doctors-supplement-store-review-personal-service',
    category: 'Review',
    excerpt: "The Doctors Supplement Store offers free, personalized online dispensaries for licensed healthcare providers \u2014 with 'Uncommonly Good' service that big-box competitors like Fullscript simply can't match. Personal, reliable, and built for functional medicine practices. Igoe Score: 9.2.",
    featured_image: 'images/review-doctors-supplement-store.jpg',
    badge_image: 'images/badge-approved.png',
    igoe_score: 9.2,
    score_tier: 'Igoe Approved',
    author: 'Jeff Igoe',
    published: true,
    publish_date: '2026-02-19T16:00:00.000Z',
    tags: ['#IgoeScore','#FunctionalMedicine','#Supplements','#PracticeGrowth','#PatientCompliance','#SupplementDispensary','#IgoeStack','#ClinicScaling']
  }
};

function renderPost(post) {
    // Update page title & meta
    const pageTitle = post.title + ' | The Igoe Score';
    const pageDesc = post.excerpt || 'An Igoe Score review — honest, weighted ratings for functional medicine products and services.';
    const pageUrl = 'https://www.igoescore.com/post.html?slug=' + (post.slug || '');
    const pageImage = post.featured_image ? 'https://www.igoescore.com/' + post.featured_image : 'https://www.igoescore.com/images/jeff-podcast-studio.jpg';

    document.getElementById('pageTitle').textContent = pageTitle;
    document.getElementById('pageDesc').setAttribute('content', pageDesc);

    // Canonical
    const canonical = document.getElementById('pageCanonical');
    if (canonical) canonical.setAttribute('href', pageUrl);

    // Open Graph
    const ogTitle = document.getElementById('ogTitle');
    const ogDesc = document.getElementById('ogDesc');
    const ogUrl = document.getElementById('ogUrl');
    const ogImage = document.getElementById('ogImage');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    if (ogDesc) ogDesc.setAttribute('content', pageDesc);
    if (ogUrl) ogUrl.setAttribute('content', pageUrl);
    if (ogImage) ogImage.setAttribute('content', pageImage);

    // Twitter Card
    const twTitle = document.getElementById('twTitle');
    const twDesc = document.getElementById('twDesc');
    const twImage = document.getElementById('twImage');
    if (twTitle) twTitle.setAttribute('content', pageTitle);
    if (twDesc) twDesc.setAttribute('content', pageDesc);
    if (twImage) twImage.setAttribute('content', pageImage);

    // JSON-LD Article structured data
    const existingLd = document.getElementById('postJsonLd');
    if (existingLd) existingLd.remove();
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.id = 'postJsonLd';
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Review",
      "name": post.title,
      "description": pageDesc,
      "url": pageUrl,
      "datePublished": post.publish_date || post.created_at,
      "author": { "@type": "Person", "name": post.author || "Jeff Igoe", "url": "https://www.jeffigoe.com" },
      "publisher": { "@type": "Organization", "name": "The Igoe Score", "url": "https://www.igoescore.com" },
      "reviewRating": post.igoe_score ? {
        "@type": "Rating",
        "ratingValue": post.igoe_score,
        "bestRating": "10",
        "worstRating": "0"
      } : undefined,
      "image": pageImage,
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.igoescore.com" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.igoescore.com/blog.html" },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": pageUrl }
        ]
      }
    });
    document.head.appendChild(ld);

    // Breadcrumb
    document.getElementById('breadcrumbCat').textContent = post.category || 'Review';

    // Hero
    document.getElementById('postCatBadge').textContent = post.category || 'Review';
    document.getElementById('postTitle').textContent = post.title;
    document.getElementById('postMeta').innerHTML =
      '<span><i class="fas fa-user"></i> ' + (post.author || 'Jeff Igoe') + '</span>' +
      '<span><i class="fas fa-calendar"></i> ' + formatDate(post.publish_date || post.created_at) + '</span>' +
      '<span><i class="fas fa-tag"></i> ' + (post.category || 'Review') + '</span>' +
      (post.igoe_score ? '<span><i class="fas fa-star"></i> Score: ' + post.igoe_score + ' — ' + (post.score_tier || '') + '</span>' : '');

    // Hero background image
    if (post.featured_image) {
      const hero = document.getElementById('postHero');
      hero.style.backgroundImage = "url('" + post.featured_image + "')";
      hero.style.backgroundSize  = 'cover';
      hero.style.backgroundPosition = 'center';
      hero.classList.add('has-img');
    }

    renderScoreStrip(post);
    renderFeaturedImg(post);
    renderSidebarScore(post);
    renderTags(post);
    setupShare(post);
    renderRelated(post.id);

    // Update CTA score badge with actual score
    const ctaBadge = document.getElementById('postCtaBadge');
    if (ctaBadge && post.igoe_score) {
      const numEl = ctaBadge.querySelector('.post-cta-score-num');
      const lblEl = ctaBadge.querySelector('.post-cta-score-label');
      if (numEl) numEl.textContent = post.igoe_score;
      if (lblEl) lblEl.textContent = post.score_tier || 'Igoe Approved';
      const tierC = (post.score_tier || '').toLowerCase().includes('caution') ? ' caution'
                  : (post.score_tier || '').toLowerCase().includes('avoid') ? ' avoid' : '';
      ctaBadge.className = 'post-cta-score-badge' + tierC;
    }

    const content = post.content || ARTICLE_CONTENT[post.slug] || '';
    document.getElementById('postBody').innerHTML = content || '<p>Article content coming soon.</p>';
}

/* ── Load post ── */
async function loadPost() {
  const slug = getSlug();
  if (!slug) {
    window.location.href = 'blog.html';
    return;
  }

  // Render immediately from seed data if available — no waiting for API
  const seedPost = SEED_POST_DATA[slug];
  if (seedPost) {
    renderPost(seedPost);
  }

  try {
    // Try API to get latest version of the post
    const res  = await fetch('tables/blog_posts?limit=100');
    const json = await res.json();
    const post = (json.data || []).find(function(p) { return p.slug === slug; });

    if (post) {
      // Re-render with API data (may have updated content)
      renderPost(post);
      return;
    }

    // If API has no data but we already rendered seed, we're done
    if (!seedPost) {
      document.getElementById('postBody').innerHTML =
        '<p style="color:rgba(255,255,255,.5);padding:40px 0;">Post not found. <a href="blog.html">Back to Blog</a></p>';
    }
  } catch (err) {
    // Seed data already rendered above — nothing more to do
    if (!seedPost) {
      document.getElementById('postBody').innerHTML =
        '<p style="color:rgba(255,255,255,.5);padding:40px 0;">Error loading post. <a href="blog.html">Back to Blog</a></p>';
    }
  }

}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', function() {
  loadPost();

  // Navbar scroll
  window.addEventListener('scroll', function() {
    var nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var links  = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function() { links.classList.toggle('open'); });
  }
});
