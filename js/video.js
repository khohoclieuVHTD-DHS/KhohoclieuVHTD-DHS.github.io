/**
 * VIDEO: nhận link YouTube, Google Drive, Vimeo hoặc tệp .mp4/.webm trực tiếp.
 * Mỗi mục (tác giả, giai đoạn) có trường "videos": mỗi dòng là "Tiêu đề | đường link" hoặc chỉ "đường link".
 */
const VideoPlayer = {
  parse(url) {
    url = String(url || '').trim();
    // tệp video đặt ngay trong web, ví dụ: assets/video/nguyen-trai.mp4
    if (/^(\.\/)?assets\/[^\s"'<>]+\.(mp4|webm|ogg|m4v)$/i.test(url)) return { kind: 'video', src: url };
    if (!/^https?:\/\//i.test(url)) return null;
    let m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i))) {
      const t = (url.match(/[?&]t=(\d+)/) || [])[1];
      return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0${t ? '&start=' + t : ''}`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` };
    }
    if ((m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]{20,})/i)))
      return { kind: 'iframe', src: `https://drive.google.com/file/d/${m[1]}/preview` };
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i)))
      return { kind: 'iframe', src: `https://player.vimeo.com/video/${m[1]}` };
    if (/\.(mp4|webm|ogg|m4v)(\?|#|$)/i.test(url)) return { kind: 'video', src: url };
    return { kind: 'link', src: url };
  },

  // "Tiêu đề | link" hoặc "link"  ->  [{title, url}]
  list(item) {
    const raw = Array.isArray(item && item.videos) ? item.videos : [];
    return raw.map((line, i) => {
      const s = String(line || '').trim(); if (!s) return null;
      const k = s.lastIndexOf('|');
      const title = k > 0 ? s.slice(0, k).trim() : '';
      const url = (k > 0 ? s.slice(k + 1) : s).trim();
      return this.parse(url) ? { title: title || `Video ${i + 1}`, url } : null;
    }).filter(Boolean);
  },

  // khối nút video đặt trong thẻ tác giả / giai đoạn
  block(coll, item) {
    const vs = this.list(item);
    if (!vs.length) return '';
    return `<div class="vid-list" onclick="event.stopPropagation()">
      ${vs.map((v, i) => {
        const p = this.parse(v.url);
        return `<button class="vid-btn" onclick="VideoPlayer.openItem('${coll}','${edEsc(item.id)}',${i})">
          ${p.thumb ? `<img src="${edEsc(p.thumb)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
          <span class="vid-play"><i class="fa-solid fa-circle-play"></i></span>
          <span class="vid-title">${edEsc(v.title)}</span></button>`;
      }).join('')}
    </div>`;
  },

  // trình phát đặt thẳng trong trang (video đầu tiên), các video khác thành nút bên dưới
  inline(coll, item) {
    const vs = this.list(item);
    if (!vs.length) return '';
    const p = this.parse(vs[0].url);
    const player = p.kind === 'video'
      ? `<video src="${edEsc(p.src)}" controls preload="none" playsinline${/^(\.\/)?assets\//.test(p.src) ? ` poster="${edEsc(p.src.replace(/\.[a-z0-9]+$/i, '.jpg'))}"` : ''}></video>`
      : p.kind === 'iframe'
        ? `<iframe src="${edEsc(p.src)}" title="${edEsc(vs[0].title)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
        : `<a class="btn btn-outline" href="${edEsc(vs[0].url)}" target="_blank" rel="noopener">Mở video</a>`;
    const more = vs.length > 1 ? `<div class="vid-more">${vs.slice(1).map((v, j) =>
      `<button class="pill-btn" onclick="VideoPlayer.openItem('${coll}','${edEsc(item.id)}',${j + 1})"><i class="fa-solid fa-circle-play"></i> ${edEsc(v.title)}</button>`).join('')}</div>` : '';
    return `<div class="vid-inline">${player}</div><div class="vid-cap"><i class="fa-solid fa-film"></i> ${edEsc(vs[0].title)}</div>${more}`;
  },

  openItem(coll, id, i) {
    const item = Store.items(coll).find(x => x.id === id);
    const vs = this.list(item);
    if (!vs[i]) return;
    this.open(vs[i].url, vs[i].title, (item && (item.name || item.title)) || '', vs, i, coll, id);
  },

  open(url, title, sub, all, idx, coll, id) {
    const p = this.parse(url);
    if (!p) return;
    if (p.kind === 'link') { window.open(url, '_blank', 'noopener'); return; }
    let ov = document.getElementById('vid-modal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'vid-modal';
      ov.className = 'modal-overlay';
      ov.addEventListener('click', e => { if (e.target === ov) VideoPlayer.close(); });
      document.body.appendChild(ov);
    }
    const player = p.kind === 'iframe'
      ? `<iframe src="${edEsc(p.src)}" title="${edEsc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
      : `<video src="${edEsc(p.src)}" controls autoplay playsinline></video>`;
    const others = (all || []).length > 1 ? `<div class="vid-others">${all.map((v, j) =>
      `<button class="pill-btn ${j === idx ? 'active' : ''}" onclick="VideoPlayer.openItem('${coll}','${edEsc(id)}',${j})">${edEsc(v.title)}</button>`).join('')}</div>` : '';
    ov.innerHTML = `<div class="vid-card animated-fade-in">
        <div class="vid-head"><div><b>${edEsc(title)}</b>${sub ? `<small>${edEsc(sub)}</small>` : ''}</div>
          <div style="display:flex; gap:8px;">
            <a class="btn btn-outline btn-sm" href="${edEsc(url)}" target="_blank" rel="noopener"><i class="fa-solid fa-up-right-from-square"></i> Mở trang gốc</a>
            <button class="btn btn-primary btn-sm" onclick="VideoPlayer.close()"><i class="fa-solid fa-xmark"></i> Đóng</button>
          </div></div>
        <div class="vid-frame">${player}</div>${others}
      </div>`;
    ov.style.display = 'flex';
  },

  close() { const ov = document.getElementById('vid-modal'); if (ov) { ov.innerHTML = ''; ov.style.display = 'none'; } }
};
window.VideoPlayer = VideoPlayer;
document.addEventListener('keydown', e => { if (e.key === 'Escape') VideoPlayer.close(); });
