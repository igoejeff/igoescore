/* ============================================================
   js/blog.js  —  Blog listing page
   The Igoe Score  |  igoscore.com
============================================================ */

const POSTS_PER_PAGE = 9;
let allPosts   = [];
let filtered   = [];
let currentPage = 1;
let activeFilter = 'all';

/* ── Hardcoded seed posts (always visible even before API loads) ── */
const SEED_POSTS = [
  {
    id: 'seed-001',
    title: 'Igoe Score Review: Superior Marketing — Why Direct Mail Postcards Still Crush for Filling Functional Medicine Seminars',
    slug: 'superior-marketing-direct-mail-postcards-functional-medicine',
    category: 'Review',
    excerpt: 'In an era dominated by social media ads and email funnels, one old-school tactic quietly keeps filling seminar rooms across the country. We put Superior Marketing\'s direct mail postcard system through the full Igoe Score process — and the results might surprise you.',
    featured_image: 'images/review-superior-marketing.jpg',
    badge_image: 'images/badge-approved.png',
    igoe_score: 9.4,
    score_tier: 'Igoe Approved',
    author: 'Jeff Igoe',
    published: true,
    publish_date: '2026-02-19T10:00:00.000Z',
    tags: ['#ClinicScaling','#CompliantMarketing','#DirectMailMarketing','#FunctionalMedicine','#IgoeScore','#PatientAcquisition','#PracticeGrowth','#SeminarSuccess']
  },
  {
    id: 'seed-002',
    title: 'Igoe Score Review: Intefusion LLC — The Unsung Heroes of Healthcare Revenue Cycle Management',
    slug: 'intefusion-llc-healthcare-revenue-cycle-management-review',
    category: 'Review',
    excerpt: 'As someone who has owned and operated multiple functional medicine clinics, I\'ve learned the hard way: great patient care is only half the battle. The real killer? Messy billing and RCM. Today I\'m spotlighting Intefusion LLC — run by Brad and Julie Bolter — who earn one of my highest Igoe Scores ever: 9.5.',
    featured_image: 'images/review-intefusion.jpg',
    badge_image: 'images/badge-approved.png',
    igoe_score: 9.5,
    score_tier: 'Igoe Approved',
    author: 'Jeff Igoe',
    published: true,
    publish_date: '2026-02-19T12:00:00.000Z',
    tags: ['#IgoeScore','#PracticeGrowth','#RevenueClycleManagement','#FunctionalMedicine','#MedicalBilling','#ComplianceBilling','#HybridPractice','#ClinicScaling']
  },
  {
    id: 'seed-003',
    title: 'Igoe Score Review: HRV Wave (Offer Wellness) — The Perfect Tip-of-the-Spear Tool for Functional Medicine Clinics',
    slug: 'hrv-wave-offer-wellness-functional-medicine-review',
    category: 'Review',
    excerpt: 'HRV tools often gather dust — great in theory but weak on real-world adoption and monetization. The HRV Wave from Offer Wellness is different. It\'s a true "tip-of-the-spear" tool that opens doors to upsells and keeps patients engaged. Final Igoe Score: 9.1 — Igoe Approved.',
    featured_image: 'images/review-hrv-wave.jpg',
    badge_image: 'images/badge-approved.png',
    igoe_score: 9.1,
    score_tier: 'Igoe Approved',
    author: 'Jeff Igoe',
    published: true,
    publish_date: '2026-02-19T14:00:00.000Z',
    tags: ['#FunctionalMedicine','#HRV','#HRVWave','#IgoeScore','#PracticeLaunch','#ClinicScaling','#PracticeGrowth','#PatientRetention']
  },
  {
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
];

/* ── Utility ── */
function formatDate(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function tierClass(tier) {
  if (!tier) return '';
  const t = tier.toLowerCase();
  if (t.includes('approved')) return 'score-pill-approved';
  if (t.includes('caution'))  return 'score-pill-caution';
  if (t.includes('avoid'))    return 'score-pill-avoid';
  return '';
}

function tierIcon(tier) {
  if (!tier) return 'fa-star';
  const t = tier.toLowerCase();
  if (t.includes('approved')) return 'fa-check-circle';
  if (t.includes('caution'))  return 'fa-exclamation-triangle';
  if (t.includes('avoid'))    return 'fa-times-circle';
  return 'fa-star';
}

function postUrl(post) {
  return 'post.html?slug=' + encodeURIComponent(post.slug);
}

/* ── Build dynamic score corner pill ── */
function buildScorePill(score, tier) {
  if (!score) return '';
  var tierClass = '';
  var icon = 'fa-check-circle" style="color:#22c55e';
  if (tier && tier.toLowerCase().includes('caution')) {
    tierClass = ' caution';
    icon = 'fa-exclamation-triangle" style="color:#eab308';
  } else if (tier && tier.toLowerCase().includes('avoid')) {
    tierClass = ' avoid';
    icon = 'fa-times-circle" style="color:#ef4444';
  }
  var label = tier ? tier.replace('Igoe ', '') : 'Approved';
  return '<span class="card-score-pill' + tierClass + '">' +
    '<i class="fas ' + icon + '"></i>' +
    '<span class="pill-num">' + score + '</span> ' + label +
  '</span>';
}

/* ── Featured card ── */
function renderFeatured(post) {
  const wrap = document.getElementById('featuredPost');
  if (!post) { wrap.innerHTML = ''; return; }

  const scoreHtml = post.igoe_score
    ? '<div class="featured-score-pill ' + tierClass(post.score_tier) + '">' +
        '<i class="fas ' + tierIcon(post.score_tier) + '"></i> ' +
        post.igoe_score + ' &mdash; ' + (post.score_tier || '') +
      '</div>'
    : '';

  const badgeHtml = buildScorePill(post.igoe_score, post.score_tier);

  wrap.innerHTML =
    '<div class="featured-card">' +
      '<div class="featured-card-img" style="position:relative">' +
        '<img src="' + (post.featured_image || 'images/review-superior-marketing.jpg') + '" alt="' + post.title + '" loading="eager" />' +
        badgeHtml +
      '</div>' +
      '<div class="featured-card-body">' +
        '<div class="featured-label"><i class="fas fa-star"></i> Featured Review</div>' +
        '<h2 class="featured-card-title"><a href="' + postUrl(post) + '">' + post.title + '</a></h2>' +
        '<p class="featured-card-excerpt">' + (post.excerpt || '') + '</p>' +
        scoreHtml +
        '<div class="featured-meta">' +
          '<span><i class="fas fa-user"></i> ' + (post.author || 'Jeff Igoe') + '</span>' +
          '<span><i class="fas fa-calendar"></i> ' + formatDate(post.publish_date || post.created_at) + '</span>' +
          '<span><i class="fas fa-tag"></i> ' + (post.category || 'Review') + '</span>' +
        '</div>' +
        '<a href="' + postUrl(post) + '" class="featured-read-btn">Read Full Review <i class="fas fa-arrow-right"></i></a>' +
      '</div>' +
    '</div>';
}

/* ── Post card ── */
function buildCard(post) {
  const scoreHtml = post.igoe_score
    ? '<span class="blog-card-score ' + tierClass(post.score_tier) + '">' + post.igoe_score + ' ' + (post.score_tier || '') + '</span>'
    : '';

  const badgeHtml = buildScorePill(post.igoe_score, post.score_tier);

  const imgSrc = post.featured_image || 'images/review-superior-marketing.jpg';
  const excerpt = (post.excerpt || '').slice(0, 150) + ((post.excerpt || '').length > 150 ? '&hellip;' : '');

  return '<article class="blog-card">' +
    '<div class="blog-card-img" style="position:relative">' +
      '<img src="' + imgSrc + '" alt="' + post.title + '" loading="lazy" />' +
      badgeHtml +
    '</div>' +
    '<div class="blog-card-body">' +
      '<div class="blog-card-cat">' + (post.category || 'Review') + '</div>' +
      '<h3 class="blog-card-title"><a href="' + postUrl(post) + '">' + post.title + '</a></h3>' +
      '<p class="blog-card-excerpt">' + excerpt + '</p>' +
      '<div class="blog-card-footer">' +
        '<span class="blog-card-meta"><i class="fas fa-calendar"></i> ' + formatDate(post.publish_date || post.created_at) + '</span>' +
        scoreHtml +
      '</div>' +
    '</div>' +
  '</article>';
}

/* ── Render page ── */
function renderPage() {
  const grid    = document.getElementById('postsGrid');
  const empty   = document.getElementById('blogEmpty');
  const pagDiv  = document.getElementById('blogPagination');
  const featDiv = document.getElementById('featuredPost');
  const loader  = document.getElementById('blogLoading');

  if (loader) loader.classList.add('hidden');

  if (!filtered.length) {
    featDiv.innerHTML = '';
    grid.innerHTML    = '';
    pagDiv.innerHTML  = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  const searchVal = document.getElementById('blogSearch');
  const searching = searchVal && searchVal.value.trim();

  if (activeFilter === 'all' && !searching) {
    renderFeatured(filtered[0]);
    const rest  = filtered.slice(1);
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    grid.innerHTML = rest.slice(start, start + POSTS_PER_PAGE).map(buildCard).join('');
    renderPagination(Math.ceil(rest.length / POSTS_PER_PAGE));
  } else {
    featDiv.innerHTML = '';
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    grid.innerHTML = filtered.slice(start, start + POSTS_PER_PAGE).map(buildCard).join('');
    renderPagination(Math.ceil(filtered.length / POSTS_PER_PAGE));
  }
}

/* ── Pagination ── */
function renderPagination(totalPages) {
  const pag = document.getElementById('blogPagination');
  if (totalPages <= 1) { pag.innerHTML = ''; return; }
  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += '<button class="page-btn ' + (i === currentPage ? 'active' : '') + '" data-page="' + i + '">' + i + '</button>';
  }
  pag.innerHTML = html;
  pag.querySelectorAll('.page-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      currentPage = parseInt(btn.dataset.page);
      renderPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ── Merge posts: combine API posts with seed, deduplicate by slug ── */
function mergePosts(apiPosts) {
  const slugsSeen = new Set();
  const merged = [];
  // API posts first (they override seed)
  apiPosts.forEach(function(p) {
    if (p.published !== false) {
      slugsSeen.add(p.slug);
      merged.push(p);
    }
  });
  // Add any seed posts not already returned by API
  SEED_POSTS.forEach(function(p) {
    if (!slugsSeen.has(p.slug)) {
      merged.push(p);
    }
  });
  // Sort newest first
  merged.sort(function(a, b) {
    return new Date(b.publish_date || b.created_at || 0) - new Date(a.publish_date || a.created_at || 0);
  });
  return merged;
}

/* ── Filter + search ── */
function applyFilters() {
  const searchEl = document.getElementById('blogSearch');
  const q = searchEl ? searchEl.value.trim().toLowerCase() : '';
  filtered = allPosts.filter(function(p) {
    const catMatch = activeFilter === 'all' || p.category === activeFilter;
    const qMatch   = !q || p.title.toLowerCase().includes(q) || (p.excerpt || '').toLowerCase().includes(q);
    return catMatch && qMatch && p.published !== false;
  });
  currentPage = 1;
  renderPage();
}

/* ── Load posts from API, fall back to seed data ── */
async function loadPosts() {
  // Show seed posts immediately so the page is never blank
  allPosts = [...SEED_POSTS];
  filtered = [...allPosts];
  renderPage();

  // Then try to load from API and merge
  try {
    const res  = await fetch('tables/blog_posts?limit=100');
    const json = await res.json();
    if (json.data && json.data.length > 0) {
      allPosts = mergePosts(json.data);
      filtered = [...allPosts];
      renderPage();
    }
  } catch (err) {
    // Seed data already shown, nothing to do
    console.log('API unavailable — showing seed posts.');
  }
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', function() {
  loadPosts();

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  // Search input
  var searchTimer;
  var searchEl = document.getElementById('blogSearch');
  if (searchEl) {
    searchEl.addEventListener('input', function() {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(applyFilters, 280);
    });
  }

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
