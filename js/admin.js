/* ============================================================
   js/admin.js  —  Blog admin dashboard
   The Igoe Score  |  igoscore.com
============================================================ */

const ADMIN_PASSWORD = 'igoscore2026';
const AUTH_KEY = 'igs_admin_auth';

let posts = [];
let deleteTarget = null;

function isAuthed() { return sessionStorage.getItem(AUTH_KEY) === '1'; }

function showDashboard() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('adminDashboard').classList.remove('hidden');
  loadPosts();
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  var pw = document.getElementById('adminPass').value;
  if (pw === ADMIN_PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, '1');
    showDashboard();
  } else {
    document.getElementById('loginError').classList.remove('hidden');
    document.getElementById('adminPass').value = '';
    document.getElementById('adminPass').focus();
  }
});

document.getElementById('adminLogout').addEventListener('click', function() {
  sessionStorage.removeItem(AUTH_KEY);
  location.reload();
});

if (isAuthed()) showDashboard();

document.querySelectorAll('.admin-nav-item').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.admin-nav-item').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    switchView(btn.dataset.view);
  });
});

function switchView(view) {
  document.querySelectorAll('.admin-view').forEach(function(v) { v.classList.add('hidden'); });
  if (view === 'new') {
    document.getElementById('viewNew').classList.remove('hidden');
    var editId = document.getElementById('editId').value;
    document.getElementById('adminViewTitle').textContent = editId ? 'Edit Post' : 'New Post';
  } else {
    document.getElementById('viewPosts').classList.remove('hidden');
    document.getElementById('adminViewTitle').textContent = 'All Posts';
    loadPosts();
  }
}

async function loadPosts() {
  var tbody = document.getElementById('postsTableBody');
  tbody.innerHTML = '<tr><td colspan="6" class="admin-loading"><i class="fas fa-spinner fa-spin"></i> Loading posts...</td></tr>';
  try {
    var res = await fetch('tables/blog_posts?limit=100');
    var json = await res.json();
    posts = (json.data || []).sort(function(a, b) {
      return new Date(b.publish_date || b.created_at) - new Date(a.publish_date || a.created_at);
    });
    renderPostsTable();
  } catch(err) {
    tbody.innerHTML = '<tr><td colspan="6" class="admin-loading" style="color:#ef4444">Error loading posts.</td></tr>';
  }
}

function renderPostsTable() {
  var tbody = document.getElementById('postsTableBody');
  if (!posts.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="admin-loading">No posts yet. Create your first post!</td></tr>';
    return;
  }
  tbody.innerHTML = posts.map(function(p) {
    var date = new Date(p.publish_date || p.created_at).toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'});
    var status = p.published !== false
      ? '<span class="admin-status-badge status-published">Published</span>'
      : '<span class="admin-status-badge status-draft">Draft</span>';
    var score = p.igoe_score ? '<span style="color:#C9A84C;font-weight:700">' + p.igoe_score + '</span>' : '-';
    return '<tr>' +
      '<td class="td-title"><a href="post.html?slug=' + encodeURIComponent(p.slug) + '" target="_blank">' + p.title + '</a></td>' +
      '<td>' + (p.category || '-') + '</td>' +
      '<td>' + score + '</td>' +
      '<td>' + status + '</td>' +
      '<td>' + date + '</td>' +
      '<td><div class="admin-action-btns">' +
        '<button class="admin-edit-btn" data-id="' + p.id + '"><i class="fas fa-edit"></i> Edit</button>' +
        '<button class="admin-delete-btn" data-id="' + p.id + '"><i class="fas fa-trash"></i> Delete</button>' +
      '</div></td>' +
    '</tr>';
  }).join('');

  tbody.querySelectorAll('.admin-edit-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { editPost(btn.dataset.id); });
  });
  tbody.querySelectorAll('.admin-delete-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { confirmDelete(btn.dataset.id); });
  });
}

function editPost(id) {
  var post = posts.find(function(p) { return p.id === id; });
  if (!post) return;
  document.getElementById('editId').value = post.id;
  document.getElementById('fTitle').value = post.title || '';
  document.getElementById('fSlug').value = post.slug || '';
  document.getElementById('fExcerpt').value = post.excerpt || '';
  document.getElementById('fContent').value = post.content || '';
  document.getElementById('fCategory').value = post.category || '';
  document.getElementById('fScore').value = post.igoe_score || '';
  document.getElementById('fTier').value = post.score_tier || '';
  document.getElementById('fFeaturedImage').value = post.featured_image || '';
  document.getElementById('fBadgeImage').value = post.badge_image || '';
  document.getElementById('fAuthor').value = post.author || 'Jeff Igoe';
  document.getElementById('fPublished').checked = post.published !== false;
  document.getElementById('fTags').value = Array.isArray(post.tags) ? post.tags.join(', ') : (post.tags || '');
  if (post.publish_date) {
    document.getElementById('fPublishDate').value = new Date(post.publish_date).toISOString().slice(0,16);
  }
  updatePreview();
  document.querySelectorAll('.admin-nav-item').forEach(function(b) { b.classList.remove('active'); });
  document.querySelector('[data-view="new"]').classList.add('active');
  switchView('new');
  document.getElementById('adminViewTitle').textContent = 'Edit Post';
  window.scrollTo({top:0});
}

function clearForm() {
  document.getElementById('editId').value = '';
  document.getElementById('fTitle').value = '';
  document.getElementById('fSlug').value = '';
  document.getElementById('fExcerpt').value = '';
  document.getElementById('fContent').value = '';
  document.getElementById('fCategory').value = '';
  document.getElementById('fScore').value = '';
  document.getElementById('fTier').value = '';
  document.getElementById('fFeaturedImage').value = '';
  document.getElementById('fBadgeImage').value = '';
  document.getElementById('fAuthor').value = 'Jeff Igoe';
  document.getElementById('fPublished').checked = true;
  document.getElementById('fTags').value = '';
  document.getElementById('fPublishDate').value = new Date().toISOString().slice(0,16);
  document.getElementById('adminViewTitle').textContent = 'New Post';
  updatePreview();
}

document.getElementById('genSlug').addEventListener('click', function() {
  document.getElementById('fSlug').value = slugify(document.getElementById('fTitle').value);
});

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9\s-]/g,'').trim().replace(/\s+/g,'-').replace(/-+/g,'-');
}

document.getElementById('fTitle').addEventListener('blur', function() {
  if (!document.getElementById('fSlug').value && document.getElementById('fTitle').value) {
    document.getElementById('fSlug').value = slugify(document.getElementById('fTitle').value);
  }
  updatePreview();
});

['fTitle','fCategory','fScore','fTier','fFeaturedImage'].forEach(function(id) {
  document.getElementById(id).addEventListener('input', updatePreview);
});

function updatePreview() {
  var title = document.getElementById('fTitle').value || 'Post title preview...';
  var cat   = document.getElementById('fCategory').value || 'Category';
  var score = document.getElementById('fScore').value;
  var tier  = document.getElementById('fTier').value;
  var img   = document.getElementById('fFeaturedImage').value;
  document.getElementById('previewTitle').textContent = title.slice(0,80);
  document.getElementById('previewCat').textContent = cat;
  if (img) document.getElementById('previewImg').style.backgroundImage = "url('" + img + "')";
  if (score) {
    var color = tier.includes('Approved') ? '#22c55e' : tier.includes('Caution') ? '#eab308' : tier.includes('Avoid') ? '#ef4444' : '#C9A84C';
    document.getElementById('previewScore').innerHTML = '<span style="color:' + color + ';font-weight:700">' + score + '</span> ' + tier;
  } else {
    document.getElementById('previewScore').innerHTML = '';
  }
}

document.getElementById('postForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  var btn = document.getElementById('savePostBtn');
  var msg = document.getElementById('saveMsg');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
  msg.className = 'admin-save-msg hidden';

  var tagsRaw = document.getElementById('fTags').value;
  var tags = tagsRaw ? tagsRaw.split(',').map(function(t){return t.trim();}).filter(Boolean) : [];
  var publishDateVal = document.getElementById('fPublishDate').value;

  var data = {
    title:          document.getElementById('fTitle').value.trim(),
    slug:           document.getElementById('fSlug').value.trim() || slugify(document.getElementById('fTitle').value),
    excerpt:        document.getElementById('fExcerpt').value.trim(),
    content:        document.getElementById('fContent').value,
    category:       document.getElementById('fCategory').value,
    igoe_score:     parseFloat(document.getElementById('fScore').value) || null,
    score_tier:     document.getElementById('fTier').value,
    featured_image: document.getElementById('fFeaturedImage').value.trim(),
    badge_image:    document.getElementById('fBadgeImage').value,
    author:         document.getElementById('fAuthor').value.trim() || 'Jeff Igoe',
    published:      document.getElementById('fPublished').checked,
    tags:           tags,
    publish_date:   publishDateVal ? new Date(publishDateVal).toISOString() : new Date().toISOString()
  };

  var editId = document.getElementById('editId').value;
  var url    = editId ? 'tables/blog_posts/' + editId : 'tables/blog_posts';
  var method = editId ? 'PUT' : 'POST';

  try {
    var res = await fetch(url, {
      method: method,
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Save failed');
    msg.textContent = editId ? 'Post updated successfully!' : 'Post created successfully!';
    msg.className = 'admin-save-msg success';
    setTimeout(function() {
      clearForm();
      document.querySelectorAll('.admin-nav-item').forEach(function(b){b.classList.remove('active');});
      document.querySelector('[data-view="posts"]').classList.add('active');
      switchView('posts');
    }, 1400);
  } catch(err) {
    msg.textContent = 'Error saving post. Please try again.';
    msg.className = 'admin-save-msg error';
  }
  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-save"></i> Save Post';
});

document.getElementById('cancelEdit').addEventListener('click', function() {
  clearForm();
  document.querySelectorAll('.admin-nav-item').forEach(function(b){b.classList.remove('active');});
  document.querySelector('[data-view="posts"]').classList.add('active');
  switchView('posts');
});

function confirmDelete(id) {
  deleteTarget = id;
  document.getElementById('deleteModal').classList.remove('hidden');
}

document.getElementById('deleteCancel').addEventListener('click', function() {
  deleteTarget = null;
  document.getElementById('deleteModal').classList.add('hidden');
});

document.getElementById('deleteConfirm').addEventListener('click', async function() {
  if (!deleteTarget) return;
  try {
    await fetch('tables/blog_posts/' + deleteTarget, {method:'DELETE'});
    document.getElementById('deleteModal').classList.add('hidden');
    deleteTarget = null;
    loadPosts();
  } catch(err) {
    alert('Error deleting post. Please try again.');
  }
});
