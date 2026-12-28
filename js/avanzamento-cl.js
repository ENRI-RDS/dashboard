/* Popup «Avanzamento Executive» — condiviso da index.html e scavi.html */
(function () {
  const INVIATI = ['INVIO PRELIMINARE','IN FIRMA RDS','INVIATO','PROTOCOLLATO','NECESSARIA INTEGRAZIONE','IN REDAZIONE INTEGRAZIONE','PROTOCOLLATA INTEGRAZIONE','PROTOCOLLATO INTEGRAZIONE','OTTENUTO'];
  const cmp = (a, b) => a.localeCompare(b, 'it', { numeric: true });
  const num = s => { s = String(s || '0').trim(); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); return parseFloat(s) || 0; };
  const normCl = s => String(s || '').trim().replace(/^c/i, '');

  function split(line, sep) {
    const out = []; let cur = '', q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === sep && !q) { out.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    out.push(cur.trim()); return out;
  }

  function aggrega(csv, cantieri) {
    const lines = csv.trim().split(/\r?\n/);
    const sep = lines[0].includes('\t') ? '\t' : lines[0].includes(';') ? ';' : ',';
    const h = split(lines[0], sep).map(x => x.toUpperCase());
    const col = (...n) => h.findIndex(x => n.includes(x));
    const iL = col('LOTTO'), iC = col('CLUSTER'), iS = col('STATO_AUTORIZZAZIONE', 'STATO_LEGENDA'), iM = col('LUNGHEZZA', 'LENGTH'), iN = col('STATO_NULLAOSTA');
    const noOk = ['', 'OTTENUTO', 'NON NECESSARIO', 'NO COMPETENZA'];
    const map = {};
    lines.slice(1).forEach(l => {
      const c = split(l, sep), lotto = c[iL], cl = normCl(c[iC]), m = num(c[iM]), st = (c[iS] || '').toUpperCase();
      if (!lotto || !cl || m <= 0 || st === 'NO COMPETENZA') return;
      const r = map[cl + '|' + lotto] = map[cl + '|' + lotto] || { cl, lotto, len: 0, inv: 0, ott: 0, sca: 0 };
      r.len += m;
      if (INVIATI.includes(st)) r.inv += m;
      // ottenuto = autorizzazione e, se richiesto, anche nulla osta
      if (st === 'OTTENUTO' && noOk.includes((c[iN] || '').toUpperCase())) r.ott += m;
    });
    (cantieri || []).forEach(x => {
      const r = map[normCl(x.cluster) + '|' + String(x.lotto || '').trim()];
      if (r) r.sca += x.metri_scavati || 0;
    });
    return Object.values(map).sort((a, b) => cmp(a.cl, b.cl) || cmp(a.lotto, b.lotto));
  }

  const km = m => (m / 1000).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  function tabella(rows, conScavi, focus) {
    const hl = focus === 'scavi' ? ['sca'] : focus === 'permessi' ? ['inv', 'ott'] : [];
    const cls = Object.keys(rows.reduce((o, r) => (o[r.cl] = 1, o), {})).sort(cmp);
    const tint = (c, i) => 'c' + (cls.indexOf(c) % 7) + (i === 0 || rows[i - 1].cl !== c ? ' b' : '');
    const perCl = {};
    rows.forEach(r => perCl[r.cl] = (perCl[r.cl] || 0) + 1);
    const riga = (label, key, ok) => ['km', '%'].map((u, i) =>
      '<tr class="' + (i ? '' : 'sep') + (hl.includes(key) ? ' hl' : '') + '">' + (i ? '' : '<th class="k" rowspan="2">' + label + '</th>') + '<th class="u">' + u + '</th>' +
      rows.map((r, n) => '<td class="' + tint(r.cl, n) + '">' + (!ok ? '—' : i ? Math.round(r[key] / r.len * 100) + '%' : km(r[key])) + '</td>').join('') + '</tr>').join('');
    return '<table><thead><tr><th class="k" colspan="2"></th>' +
      cls.map((c, n) => '<th class="h' + (n % 7) + ' b" colspan="' + perCl[c] + '">Cluster ' + esc(c) + '</th>').join('') +
      '</tr><tr class="l"><th class="k" colspan="2"></th>' + rows.map((r, n) => '<th class="' + tint(r.cl, n) + '">Lotto ' + esc(r.lotto) + '</th>').join('') +
      '</tr></thead><tbody><tr class="sep"><th class="k">Lunghezza</th><th class="u">km</th>' + rows.map((r, n) => '<td class="' + tint(r.cl, n) + '">' + km(r.len) + '</td>').join('') + '</tr>' +
      riga('Permessi presentati', 'inv', true) + riga('Permessi ottenuti', 'ott', true) + riga('Scavi eseguiti', 'sca', conScavi) + '</tbody></table>';
  }

  const CSS = '#avzOv{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '#avzOv .box{background:var(--surface,#fff);color:var(--text,#1a1a2e);border-radius:12px;max-width:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden}' +
    '#avzOv .hd{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 16px;font-weight:800}' +
    '#avzOv .hd button{border:0;background:none;color:inherit;font-size:22px;cursor:pointer}' +
    '#avzOv .bd{overflow:auto;padding:0 16px 16px}#avzOv table{border-collapse:collapse;font-size:12px;white-space:nowrap}' +
    '#avzOv th,#avzOv td{border:1px solid rgba(128,128,128,.3);padding:5px 9px;text-align:center}' +
    '#avzOv thead th{background:#3a5f91;color:#fff}#avzOv thead tr.l th{background:#8db3e2;color:#10233f}' +
    '#avzOv tbody th{background:#3b5778;color:#fff;text-align:left}#avzOv tbody tr.sep>*{border-top:2px solid rgba(128,128,128,.6)}' +
    '#avzOv .k{position:sticky;left:0;min-width:130px;z-index:1}' +
    // un colore per cluster: header pieno (h*), celle in tinta (c*)
    ['37,99,235', '234,88,12', '22,163,74', '147,51,234', '219,39,119', '13,148,136', '202,138,4'].map((c, i) =>
      '#avzOv thead th.h' + i + '{background:rgb(' + c + ')}' +
      '#avzOv td.c' + i + ',#avzOv thead tr.l th.c' + i + '{background:rgba(' + c + ',.17);color:inherit}' +
      '#avzOv tr.hl td.c' + i + '{background:rgba(' + c + ',.38)}').join('') +
    '#avzOv table .b{border-left:3px solid var(--text,#1a1a2e)}' +
    '#avzOv tbody tr.hl th{background:#ffc526;color:#10233f}' +
    '#avzOv tbody tr.hl td{font-weight:800;font-size:13px}';

  window.openAvanzamentoCL = async function (ev, focus) {
    if (ev) ev.stopPropagation();
    if (document.getElementById('avzOv')) return;
    const ov = document.createElement('div');
    ov.id = 'avzOv';
    ov.innerHTML = '<style>' + CSS + '</style><div class="box"><div class="hd">Avanzamento Executive<button aria-label="Chiudi">×</button></div><div class="bd">Caricamento…</div></div>';
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    ov.onclick = e => { e.stopPropagation(); if (e.target === ov) close(); };
    ov.querySelector('button').onclick = close;
    document.addEventListener('keydown', onKey);
    document.body.appendChild(ov);

    const bd = ov.querySelector('.bd');
    const opt = { cache: 'no-cache', headers: { 'x-session-token': localStorage.getItem('_enri_session') || '' } };
    const base = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const get = async url => { const r = await fetch(url, opt); if (!r.ok) throw new Error('HTTP ' + r.status); return r; };
    try {
      const [csv, cant] = await Promise.all([
        get('Riepilogo_progettazione.csv').then(r => r.text()),
        get(base + '/api/cantieri').then(r => r.json()).catch(() => null)
      ]);
      const rows = aggrega(csv, cant && cant.cantieri);
      bd.innerHTML = rows.length ? tabella(rows, !!cant, focus) : 'Nessun dato.';
    } catch (e) {
      bd.textContent = 'Errore nel caricamento dei dati (' + e.message + ').';
    }
  };
  if (typeof module !== 'undefined') module.exports = { aggrega, tabella };
})();
