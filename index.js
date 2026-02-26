export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // --- BACKEND LOGIC (API PROXY) ---
    if (url.pathname === "/api/analyze") {
      const targetUrl = url.searchParams.get("url");
      if (!targetUrl) return new Response(JSON.stringify({ error: "URL missing" }), { status: 400 });

      try {
        const response = await fetch(targetUrl, {
          headers: { 
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,webp,*/*;q=0.8"
          },
          redirect: "follow"
        });
        
        const html = await response.text();
        const finalUrl = response.url;
        const status = response.status;

        return new Response(JSON.stringify({ 
          contents: html, 
          finalUrl: finalUrl, 
          status: status 
        }), {
          headers: { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*" 
          }
        });
      } catch (e) {
        return new Response(JSON.stringify({ error: "Gagal mengakses URL: " + e.message }), { status: 500 });
      }
    }

    // --- FRONTEND LOGIC (UI) ---
    return new Response(HTML_CONTENT, {
      headers: { "Content-Type": "text/html" }
    });
  }
};

const HTML_CONTENT = `
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>SEO Core Pro - Final Cloudflare Edition</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css">
    <style>
        :root { --primary: #0d6efd; --dark: #111827; --light: #f9fafb; }
        body { background-color: var(--light); font-family: 'Inter', sans-serif; }
        @media (min-width: 992px) {
            .sidebar { position: fixed; top: 0; left: 0; height: 100vh; width: 280px; background: var(--dark); padding: 20px; z-index: 1000; }
            .content-wrapper { margin-left: 280px; padding: 40px; }
            .navbar-mobile { display: none; }
            .nav-link { color: #9ca3af; margin-bottom: 8px; border-radius: 10px; display: flex; align-items: center; border: none; background: transparent; width: 100%; text-align: left; text-decoration: none; cursor: pointer; }
            .nav-link.active { background: var(--primary); color: white !important; }
        }
        @media (max-width: 991.98px) {
            .sidebar { display: none; }
            .navbar-mobile { background: var(--dark); color: white; padding: 10px 15px; position: sticky; top: 0; z-index: 1001; }
            .content-wrapper { padding: 20px; }
            .mobile-menu-box { background: var(--dark); padding: 15px; border-top: 1px solid #374151; }
            .nav-link { color: #9ca3af; padding: 12px; border-radius: 8px; display: block; margin-bottom: 5px; border: none; background: transparent; width: 100%; text-align: left; text-decoration: none; }
            .nav-link.active { background: var(--primary); color: white !important; }
        }
        .card { border-radius: 16px; border: none; box-shadow: 0 4px 12px rgba(0,0,0,0.05); margin-bottom: 20px; }
        .result-area { margin-top: 20px; display: none; }
        .redirect-item { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 15px; margin-bottom: 10px; }
        code { word-break: break-all; color: #db2777; font-size: 0.85rem; }
    </style>
</head>
<body>

<nav class="navbar-mobile">
    <div class="d-flex justify-content-between align-items-center">
        <span class="fw-bold"><i class="bi bi-cpu"></i> SEO CORE</span>
        <button class="btn text-white border-0" type="button" data-bs-toggle="collapse" data-bs-target="#seoNavbar"><i class="bi bi-list fs-2"></i></button>
    </div>
    <div class="collapse" id="seoNavbar">
        <div class="mobile-menu-box mt-2">
            <div class="nav flex-column nav-pills" role="tablist">
                <button class="nav-link active menu-item" data-bs-toggle="pill" data-bs-target="#t-redirect">Redirect Tracker</button>
                <button class="nav-link menu-item" data-bs-toggle="pill" data-bs-target="#t-canonical">Canonical Check</button>
                <button class="nav-link menu-item" data-bs-toggle="pill" data-bs-target="#t-density">Keyword Density</button>
                <button class="nav-link menu-item" data-bs-toggle="pill" data-bs-target="#t-broken">Broken Links</button>
            </div>
        </div>
    </div>
</nav>

<div class="sidebar">
    <h4 class="text-white fw-bold mb-4 p-2"><i class="bi bi-cpu"></i> SEO CORE</h4>
    <div class="nav flex-column nav-pills" role="tablist">
        <button class="nav-link active" data-bs-toggle="pill" data-bs-target="#t-redirect"><i class="bi bi-arrow-repeat me-2"></i> Redirect Tracker</button>
        <button class="nav-link" data-bs-toggle="pill" data-bs-target="#t-canonical"><i class="bi bi-link-45deg me-2"></i> Canonical Check</button>
        <button class="nav-link" data-bs-toggle="pill" data-bs-target="#t-density"><i class="bi bi-bar-chart me-2"></i> Keyword Density</button>
        <button class="nav-link" data-bs-toggle="pill" data-bs-target="#t-broken"><i class="bi bi-exclamation-triangle me-2"></i> Broken Links</button>
    </div>
</div>

<div class="content-wrapper">
    <div class="tab-content">
        <div class="tab-pane fade show active" id="t-redirect" role="tabpanel">
            <div class="card p-4">
                <h5 class="fw-bold mb-3">Redirect Chain Tracker</h5>
                <div class="input-group mb-3">
                    <input type="url" id="url-redirect" class="form-control" placeholder="https://example.com">
                    <button class="btn btn-primary" onclick="analyze('redirect')">Analisis</button>
                </div>
                <div id="loader-redirect" class="text-center d-none mt-3"><div class="spinner-border text-primary"></div></div>
                <div id="res-redirect" class="result-area"><div id="data-redirect"></div></div>
            </div>
        </div>

        <div class="tab-pane fade" id="t-canonical" role="tabpanel">
            <div class="card p-4">
                <h5 class="fw-bold mb-3">Canonical Check</h5>
                <div class="input-group mb-3">
                    <input type="url" id="url-canonical" class="form-control" placeholder="https://example.com">
                    <button class="btn btn-primary" onclick="analyze('canonical')">Analisis</button>
                </div>
                <div id="loader-canonical" class="text-center d-none mt-3"><div class="spinner-border text-primary"></div></div>
                <div id="res-canonical" class="result-area"><div id="data-canonical" class="alert alert-info"></div></div>
            </div>
        </div>

        <div class="tab-pane fade" id="t-density" role="tabpanel">
            <div class="card p-4">
                <h5 class="fw-bold mb-3">Keyword Density</h5>
                <div class="input-group mb-3">
                    <input type="url" id="url-density" class="form-control" placeholder="https://example.com">
                    <button class="btn btn-primary" onclick="analyze('density')">Analisis</button>
                </div>
                <div id="loader-density" class="text-center d-none mt-3"><div class="spinner-border text-primary"></div></div>
                <div id="res-density" class="result-area"><div id="data-density"></div></div>
            </div>
        </div>

        <div class="tab-pane fade" id="t-broken" role="tabpanel">
            <div class="card p-4">
                <h5 class="fw-bold mb-3">Internal Link Checker</h5>
                <div class="input-group mb-3">
                    <input type="url" id="url-broken" class="form-control" placeholder="https://example.com">
                    <button class="btn btn-primary" onclick="analyze('broken')">Analisis</button>
                </div>
                <div id="loader-broken" class="text-center d-none mt-3"><div class="spinner-border text-primary"></div></div>
                <div id="res-broken" class="result-area"><ul id="data-broken" class="list-group list-group-flush"></ul></div>
            </div>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
    async function analyze(type) {
        const urlInput = document.getElementById('url-' + type).value;
        const loader = document.getElementById('loader-' + type);
        const resArea = document.getElementById('res-' + type);
        const output = document.getElementById('data-' + type);

        if (!urlInput) return alert("Masukkan URL!");
        
        loader.classList.remove('d-none');
        resArea.style.display = 'none';

        try {
            const response = await fetch('/api/analyze?url=' + encodeURIComponent(urlInput));
            const data = await response.json();
            if (data.error) throw new Error(data.error);

            const parser = new DOMParser();
            const doc = parser.parseFromString(data.contents, 'text/html');

            if (type === 'redirect') {
                output.innerHTML = '<div class="redirect-item border"><strong>Final URL:</strong><br><code>' + data.finalUrl + '</code><br><br><strong>Status:</strong> <span class="badge bg-success">' + data.status + '</span></div>';
            } else if (type === 'canonical') {
                const canon = doc.querySelector('link[rel="canonical"]');
                output.innerText = canon ? "Canonical Found: " + canon.href : "Tag Canonical Tidak Ditemukan";
            } else if (type === 'density') {
                const text = doc.body.innerText.toLowerCase().match(/\\w+/g).filter(w => w.length > 3);
                const counts = {};
                text.forEach(w => counts[w] = (counts[w] || 0) + 1);
                const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 10);
                let table = '<table class="table"><thead><tr><th>Kata</th><th>Jumlah</th></tr></thead><tbody>';
                sorted.forEach(([w, c]) => table += '<tr><td>'+w+'</td><td>'+c+'</td></tr>');
                output.innerHTML = table + '</tbody></table>';
            } else if (type === 'broken') {
                const links = Array.from(doc.querySelectorAll('a[href]')).slice(0, 15);
                output.innerHTML = links.map(l => '<li class="list-group-item px-0 small text-truncate">' + l.href + '</li>').join('');
            }
            
            resArea.style.display = 'block';
        } catch (err) {
            alert("Error: " + err.message);
        } finally {
            loader.classList.add('d-none');
        }
    }
</script>
</body>
</html>
`;