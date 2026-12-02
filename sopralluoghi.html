<!DOCTYPE html> <html lang="it" translate="noo"> <head> <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0"> <meta name="google" content="notranslate"> <title>ENRI — Sopralluoghi</title> <script src="js/api-config.js"></script> <link href="https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<style>
  :root {
    --bg:#F7F8FA; --surface:#FFFFFF; --surface2:#EEF1F5;
    --border:#DFE4EB; --border2:#C4CDD8;
    --accent:#043F75; --accent2:#1A7D99;
    --teal:#1A7D99; --sky:#41BBD9;
    --ok:#1E9E6A; --warn:#D08A1A; --err:#C0392B;
    --text:#363D48; --text2:#363D48; --muted:#6B7685; --muted2:#9AA5B4;
    --retelit-blue:#043F75; --retelit-blue-75:#436A93; --retelit-blue-50:#819FB9; --retelit-blue-25:#C0CFDC;
    --retelit-sky:#41BBD9; --retelit-teal:#1A7D99; --retelit-mist:#ADCAD6; --retelit-ice:#D3DEEA;
    --sh-xs:0 1px 3px rgba(4,63,117,.06),0 1px 2px rgba(0,0,0,.04);
    --sh-sm:0 2px 8px rgba(4,63,117,.08),0 1px 4px rgba(0,0,0,.05);
    --sh-md:0 4px 20px rgba(4,63,117,.10),0 2px 8px rgba(0,0,0,.06);
  }
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:'Raleway',Calibri,sans-serif;background:var(--bg);color:var(--text);min-height:100vh;}

  .topbar{display:flex;align-items:center;justify-content:space-between;padding:0 28px;height:58px;background:var(--retelit-blue);position:sticky;top:0;z-index:50;}
  .topbar-left{display:flex;align-items:center;gap:16px;}
  .topbar-right{display:flex;align-items:center;gap:8px;}
  .logo{font-family:'Raleway',sans-serif;font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--retelit-ice);text-transform:uppercase;}
  .divider-v{width:1px;height:20px;background:var(--retelit-blue-50);}
  .page-title{font-size:13px;font-weight:600;letter-spacing:.04em;color:var(--retelit-ice);text-transform:uppercase;}
  .topbar-back{font-size:12px;color:var(--retelit-sky);font-weight:600;text-decoration:none;display:flex;align-items:center;gap:4px;padding:4px 10px;border-radius:8px;border:1px solid var(--retelit-sky);transition:background .15s;}
  .topbar-back:hover{background:rgba(65,187,217,.1);}
  .btn-sm{font-size:11px;padding:6px 14px;border-radius:6px;background:transparent;color:var(--muted);border:1px solid var(--border2);cursor:pointer;font-family:'Raleway',sans-serif;font-weight:600;transition:all .18s;text-decoration:none;display:inline-flex;align-items:center;}
  .btn-sm:hover{background:var(--surface2);color:var(--text);}

  .main{max-width:720px;margin:0 auto;padding:28px 24px;display:flex;flex-direction:column;gap:20px;}

  .page-header{display:flex;flex-direction:column;gap:3px;}
  .eyebrow{font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--teal);}
  .page-h1{font-family:'Raleway',sans-serif;font-size:22px;font-weight:700;letter-spacing:-.025em;color:var(--accent);line-height:1.2;}
  .page-sub{font-size:12px;color:var(--muted);margin-top:2px;}

  .form-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:26px 34px;box-shadow:var(--sh-sm);display:flex;flex-direction:column;gap:0;position:relative;overflow:hidden;}
  .form-card::before{content:'';position:absolute;top:0;left:0;bottom:0;width:3px;border-radius:14px 0 0 14px;background:linear-gradient(180deg,#1A7D99,#41BBD9);}

  .section-label{font-family:'Raleway',sans-serif;font-size:15px;font-weight:700;color:var(--accent);margin-top:24px;margin-bottom:12px;padding-bottom:6px;border-bottom:1px solid var(--border);}
  .section-label:first-child{margin-top:0;}
  .section-label:first-child{margin-top:0;}

  .field-group{display:flex;flex-direction:column;gap:5px;margin-bottom:12px;}
  .field-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  @media(max-width:500px){.field-row{grid-template-columns:1fr;}}

  /* ── Layout largo: KPI + colonna form / colonna archivio ── */
  .main-wide{max-width:1440px;margin:0 auto;padding:28px 24px 40px;display:flex;flex-direction:column;gap:18px;}

  .kpi-strip{display:grid;grid-template-columns:repeat(7,1fr);gap:12px;}
  @media(max-width:1100px){.kpi-strip{grid-template-columns:repeat(3,1fr);}}
  @media(max-width:640px){.kpi-strip{grid-template-columns:repeat(2,1fr);}}
  .kpi-card.is-click{cursor:pointer;transition:box-shadow .15s,transform .1s,border-color .15s;}
  .kpi-card.is-click:hover{box-shadow:var(--sh-sm);border-color:var(--accent);transform:translateY(-1px);}
  .kpi-card.is-click:active{transform:none;}
  /* ── Colonne aree checklist ── */
  .area-switch{display:flex;align-items:center;gap:6px;margin:0 0 8px;flex-wrap:wrap;}
  .area-switch span{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted2);}
  .area-switch button{font-size:10.5px;padding:4px 10px;border-radius:7px;border:1px solid var(--border);background:var(--surface);color:var(--text2);cursor:pointer;}
  .area-switch button.on{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:700;}
  .archive-table-scroll{overflow-x:auto;}
  .ac-head{display:flex;align-items:flex-end;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-height:150px;font-family:'Raleway',sans-serif;font-size:10.5px;font-weight:700;text-align:left;color:var(--text2);letter-spacing:0;text-transform:none;padding-bottom:2px;}
  .ac-cell{display:block;text-align:center;font-size:11px;font-weight:800;line-height:20px;height:20px;border-radius:5px;background:var(--surface2);color:var(--muted2);}
  .ac-cell.nc{background:#FDECEA;color:var(--err);box-shadow:inset 0 0 0 1px var(--err);}
  .ac-cell.ok{background:#E4F5EC;color:var(--ok);}
  .ac-cell.part{background:#FFF3E0;color:var(--warn);}
  /* ── Modale KPI ── */
  .kpi-modal{position:fixed;inset:0;background:rgba(4,63,117,.45);display:none;align-items:center;justify-content:center;z-index:900;padding:24px;}
  .kpi-modal.open{display:flex;}
  .kpi-modal-box{background:var(--surface);border-radius:14px;width:min(920px,100%);max-height:82vh;display:flex;flex-direction:column;box-shadow:0 12px 40px rgba(4,63,117,.25);overflow:hidden;}
  .kpi-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;border-bottom:1px solid var(--border);}
  .kpi-modal-title{font-size:15px;font-weight:700;color:var(--accent);}
  .kpi-modal-title small{display:block;font-size:11px;font-weight:500;color:var(--muted);margin-top:2px;}
  .kpi-modal-body{overflow-y:auto;padding:6px 20px 18px;}
  .kpi-modal-close{background:none;border:1px solid var(--border);color:var(--muted);border-radius:8px;font-size:12px;padding:5px 11px;cursor:pointer;}
  .ed-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;}
  .ed-sec{font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--accent);margin:10px 0 8px;padding-top:10px;border-top:1px solid var(--border);}
  .ed-tabs{display:flex;gap:6px;margin-bottom:8px;}
  .ed-tab{background:none;border:1px solid var(--border);border-radius:8px;font-size:12px;padding:5px 11px;cursor:pointer;color:var(--muted);}
  .ed-tab.on{background:var(--accent);border-color:var(--accent);color:#fff;}
  .ed-area{font-size:11px;font-weight:700;color:var(--muted);margin:10px 0 4px;}
  .ed-item{border:1px solid var(--border);border-radius:8px;padding:7px 9px;margin-bottom:6px;}
  .ed-item.nc{border-color:#C0392B;background:#FDF3F1;}
  .ed-top{display:flex;align-items:center;gap:8px;font-size:12px;}
  .ed-top .t{flex:1;}
  .ed-item select,.ed-item input{font-size:12px;padding:4px 6px;}
  .ed-item input[type=text]{width:100%;margin-top:5px;}
  .ed-nc{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:5px;}
  @media(max-width:700px){.ed-grid,.ed-nc{grid-template-columns:1fr;}}
  .km-row{display:grid;grid-template-columns:auto .8fr 1.6fr 1.4fr;gap:10px;align-items:center;padding:9px 6px;border-bottom:1px solid var(--border);font-size:12px;cursor:pointer;}
  .km-row:hover{background:var(--surface2);}
  .km-row.has-segn{background:#FFF7E6;box-shadow:inset 3px 0 0 var(--warn);}
  .km-row .vr-codice{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:11.5px;color:var(--accent);}
  .km-row small{display:block;color:var(--muted);font-size:10px;}
  .kpi-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px 16px;box-shadow:var(--sh-xs);display:flex;flex-direction:column;gap:2px;}
  .kpi-value{font-family:'Raleway',sans-serif;font-size:24px;font-weight:800;color:var(--accent);letter-spacing:-.02em;line-height:1.15;}
  .kpi-value-sm{font-size:14px;font-weight:700;font-family:'JetBrains Mono',monospace;}
  .kpi-label{font-size:10.5px;color:var(--muted);font-weight:600;letter-spacing:.02em;}
  .kpi-card.kpi-warn .kpi-value{color:var(--warn);}
  .kpi-card.kpi-ok .kpi-value{color:var(--ok);}

  .layout-grid{display:grid;grid-template-columns:minmax(480px,620px) 1fr;gap:20px;align-items:start;}
  .layout-grid.solo-archivio{grid-template-columns:1fr;}
  @media(max-width:980px){.layout-grid{grid-template-columns:1fr;}}
  .page-header-row{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;}
  .btn-nuovo{display:inline-flex;align-items:center;gap:8px;background:var(--accent);color:#fff;border:none;border-radius:10px;padding:10px 18px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;transition:background .15s,box-shadow .15s;box-shadow:var(--sh-sm);}
  .btn-nuovo:hover{background:#032E56;}
  .btn-nuovo.is-open{background:var(--surface2);color:var(--text2);border:1px solid var(--border);}
  .form-card-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
  .form-card-head .fch-title{font-size:15px;font-weight:700;color:var(--accent);}
  .btn-chiudi-form{background:none;border:1px solid var(--border);color:var(--muted);border-radius:8px;font-size:11px;padding:4px 10px;cursor:pointer;}
  .verbale-row.has-segn{background:#FFF7E6;box-shadow:inset 3px 0 0 var(--warn);}
  .verbale-row.has-segn:hover{background:#FFEFD1;}
  .verbale-row.has-segn.is-selected{background:#FBE7C4;}
  .flag-chip{display:inline-block;margin-left:5px;padding:2px 7px;border-radius:20px;font-size:9.5px;font-weight:800;background:#FFE7B8;color:#8A5A00;white-space:nowrap;}
  .check-inline{display:flex;align-items:center;gap:9px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);cursor:pointer;font-size:12.5px;font-weight:600;color:var(--text2);}
  .check-inline input{width:16px;height:16px;accent-color:var(--warn);cursor:pointer;}
  .check-inline.on{background:#FFF7E6;border-color:var(--warn);color:#8A5A00;}
  .segn-esito{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0;font-size:12px;font-weight:600;color:var(--text2);}
  .segn-esito label{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid var(--border);border-radius:8px;cursor:pointer;background:var(--surface2);white-space:nowrap;font-size:11.5px;}
  .segn-esito label input{width:14px;height:14px;min-height:0;padding:0;margin:0;flex:none;accent-color:var(--warn);cursor:pointer;box-shadow:none;}
  .field-group input.miss{border-color:var(--err)!important;background:#FDF3F1;}
  .poz-chk{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer;margin:2px 0 10px;} .poz-chk small{font-weight:400;color:var(--muted);} #pozzFields{margin-bottom:6px;} .poz-chk input{width:auto;flex:none;margin:0;padding:0;} .poz-chk-sm{margin:6px 0 0;font-size:12px;} #pozzetto_coord[readonly]{background:#f4f6fa;color:#555;} .poz-mode{display:flex;gap:16px;margin:0 0 10px;font-size:13px;font-weight:600;} .poz-mode label{display:flex;align-items:center;gap:6px;cursor:pointer;} .poz-mode input{width:auto;margin:0;} #pozzNewRow{margin-bottom:6px;} #pozz_new_codice{cursor:not-allowed;background:#f4f6fa;color:#043F75;font-weight:700;font-family:var(--font-mono);}
  .segn-esito.miss{outline:1.5px solid var(--err);outline-offset:3px;border-radius:8px;}
  .verif-chip{display:inline-block;margin-left:5px;padding:2px 7px;border-radius:20px;font-size:9.5px;font-weight:800;white-space:nowrap;background:#D3DEEA;color:#043F75;}
  .verif-chip.todo{background:#FFE7B8;color:#8A5A00;}
  .verif-chip.late{background:#FDECEA;color:var(--err);}
  .verif-chip.ok{background:#E4F5EC;color:var(--ok);}
  .verif-chip.cliente{background:#FFE7B8;color:#8A5A00;}
  .verif-chip.interno{background:#E6F1F8;color:#043F75;box-shadow:inset 0 0 0 1px #41BBD9;}
  .verbale-row.is-verifica{box-shadow:inset 3px 0 0 #1A7D99;}
  .verbale-row.is-verifica.has-segn{box-shadow:inset 3px 0 0 #1A7D99;}
  .vr-link{display:block;font-family:'Raleway',sans-serif;font-size:9.5px;font-weight:600;color:#1A7D99;margin-top:2px;}
  .verif-chip.pozz{background:#043F75;color:#fff;}
  .verif-chip.neutral{background:#EEF1F5;color:#5B6577;}
  .verifica-banner{margin:0 0 14px;padding:10px 14px;border-radius:10px;background:#E6F1F8;border:1px solid #41BBD9;color:#043F75;font-size:12.5px;align-items:center;justify-content:space-between;gap:10px;}
  .verifica-box{margin-top:12px;padding:10px 12px;border-radius:10px;font-size:12px;border:1px solid var(--border);background:var(--surface2);line-height:1.5;}
  .btn-verifica{margin-top:6px;padding:7px 12px;border-radius:8px;border:none;background:var(--accent);color:#fff;font-size:12px;font-weight:700;cursor:pointer;}
  .ck-prev{font-size:10.5px;color:var(--muted);margin-top:3px;line-height:1.4;font-weight:400;}
  .ck-nc-box .miss{border-color:var(--err)!important;background:#FDF3F1;}
  .segn-hint{font-size:11px;color:var(--muted);line-height:1.4;}
  #segnClienteNoteBox textarea{width:100%;min-height:60px;font-size:12.5px;padding:8px 10px;border:1px solid var(--warn);border-radius:8px;font-family:inherit;background:#FFFCF5;}

  .right-col{display:flex;flex-direction:column;gap:18px;min-width:0;}

  .archive-card,.preview-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:22px;box-shadow:var(--sh-sm);position:relative;overflow:hidden;}
  .archive-card::before,.preview-card::before{content:'';position:absolute;top:0;left:0;bottom:0;width:3px;border-radius:14px 0 0 14px;background:linear-gradient(180deg,#1A7D99,#41BBD9);}
  .archive-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
  .btn-export{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--border2);border-radius:8px;background:var(--surface);color:var(--accent2);font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;}
  .btn-export:hover{background:var(--surface2);}
  .btn-export:disabled{opacity:.55;cursor:wait;}
  .archive-title{font-family:'Raleway',sans-serif;font-weight:700;font-size:15px;color:var(--accent);}

  .archive-toolbar{display:flex;gap:8px;margin-bottom:8px;}
  .archive-search{flex:1;min-width:0;box-sizing:border-box;padding:8px 12px;border:1px solid var(--border2);border-radius:8px;font-size:12.5px;font-family:'Raleway',sans-serif;}
  .btn-filtri{position:relative;display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border:1px solid var(--border2);border-radius:8px;background:var(--surface);color:var(--text2);font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;}
  .btn-filtri:hover{background:var(--surface2);}
  .btn-filtri.on{background:var(--accent);border-color:var(--accent);color:#fff;}
  .filtri-badge{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;padding:0 4px;border-radius:20px;background:var(--warn);color:#fff;font-size:9.5px;font-weight:800;}
  .archive-filters{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px;padding:10px;background:var(--surface2);border-radius:10px;}
  .archive-filters select{padding:6px 8px;border:1px solid var(--border2);border-radius:7px;font-size:11.5px;font-family:'Raleway',sans-serif;color:var(--text2);background:var(--surface);}
  .archive-filter-wide{grid-column:1/-1;}
  .btn-azzera-filtri{padding:6px 8px;border:1px solid var(--border2);border-radius:7px;font-size:11px;font-weight:600;background:var(--surface);color:var(--muted);cursor:pointer;}
  .btn-azzera-filtri:hover{color:var(--err);border-color:var(--err);}
  @media(max-width:640px){.archive-filters{grid-template-columns:1fr;}}

  .archive-table-head{display:grid;grid-template-columns:.62fr .5fr 1.3fr 1fr .55fr;gap:6px;padding:0 10px 6px;align-items:end;font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--text2);border-bottom:1px solid var(--border);margin-bottom:2px;}
  .archive-table-head.has-areas{padding-bottom:6px;}
  @media(max-width:760px){.archive-table-head{display:none;}}

  .verbale-row{display:grid;grid-template-columns:.62fr .5fr 1.3fr 1fr .55fr;gap:6px;align-items:center;padding:9px 10px;border-bottom:1px solid var(--border);cursor:pointer;transition:background .12s;font-size:12px;}
  .verbale-row:hover{background:var(--surface2);}
  .verbale-row.is-selected{background:#EAF2F8;}
  .verbale-row .vr-codice{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:11.5px;color:var(--accent);}
  .verbale-row .vr-data{color:var(--muted);font-size:11px;}
  .verbale-row .vr-comune{color:var(--text2);}
  .verbale-row .vr-comune small{display:block;color:var(--muted);font-size:10px;}
  @media(max-width:760px){.verbale-row{grid-template-columns:1fr !important;gap:2px;padding:10px;}
    .ac-cell{display:inline-block;width:auto;min-width:34px;padding:0 4px;margin:2px 3px 0 0;}}


  /* ── Checklist DL ─────────────────────────────────────────────────────────── */
  .ck-wrap{border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--surface);}
  .ck-tabs{display:flex;gap:0;background:var(--surface2);border-bottom:1px solid var(--border);}
  .ck-tab{flex:1;padding:10px 14px;font-size:12px;font-weight:700;color:var(--muted);background:none;border:none;cursor:pointer;border-bottom:2px solid transparent;}
  .ck-tab.active{color:var(--accent);background:var(--surface);border-bottom-color:var(--accent);}
  .ck-tab .ck-tab-badge{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:20px;font-size:9.5px;background:var(--surface2);color:var(--muted);}
  .ck-tab.active .ck-tab-badge{background:#EAF2F8;color:var(--accent);}
  .ck-tab .ck-tab-badge.nc{background:#FDECEA;color:var(--err);}
  .ck-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 14px;border-bottom:1px solid var(--border);flex-wrap:wrap;}
  .ck-progress{font-size:11px;color:var(--muted);font-weight:600;}
  .ck-progress b{color:var(--accent);}
  .ck-bulk{display:flex;gap:6px;}
  .ck-bulk button{font-size:10.5px;padding:4px 9px;border-radius:7px;border:1px solid var(--border);background:var(--surface);color:var(--text2);cursor:pointer;}
  .ck-bulk button:hover{background:var(--surface2);}
  .ck-body{max-height:520px;overflow-y:auto;}
  .ck-area{padding:7px 14px;background:var(--surface2);font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:1;}
  .ck-item{padding:9px 14px;border-bottom:1px solid var(--border);display:grid;grid-template-columns:1fr auto;gap:10px;align-items:start;}
  .ck-item.is-nc{background:#FDF0EE;}
  .ck-item.is-na{opacity:.55;}
  .ck-txt{font-size:12px;color:var(--text2);line-height:1.4;}
  .ck-id{font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:700;color:var(--accent);margin-right:6px;}
  .ck-rif{display:block;font-size:10px;color:var(--muted);margin-top:2px;}
  .ck-esiti{display:flex;gap:4px;}
  .ck-b{border:1px solid var(--border);background:var(--surface);color:var(--muted);font-size:10px;font-weight:700;padding:4px 8px;border-radius:7px;cursor:pointer;white-space:nowrap;}
  .ck-b:hover{background:var(--surface2);}
  .ck-b.on.c{background:#E4F5EC;border-color:var(--ok);color:var(--ok);}
  .ck-b.on.nc{background:#FDECEA;border-color:var(--err);color:var(--err);}
  .ck-b.on.na{background:var(--surface2);border-color:var(--muted);color:var(--muted2);}
  .ck-b.nota{margin-left:auto;}
  .ck-b.nota.on{background:#FFF7E6;border-color:var(--warn);color:#8A5A00;}
  .ck-dim-wrap{display:flex;align-items:center;gap:8px;margin-top:7px;flex-wrap:wrap;}
  .ck-dim-lab{font-size:10px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);}
  .ck-dim-wrap select{flex:1 1 260px;max-width:420px;font-size:12px;padding:6px 10px;border:1px solid var(--border2);border-radius:8px;background:var(--surface);color:var(--text2);font-family:'Raleway',sans-serif;}
  .ck-dim-wrap select.empty{border-color:var(--warn);}
  .ck-note-box{grid-column:1/-1;margin-top:6px;padding-top:8px;border-top:1px dashed var(--border);}
  .ck-note-box textarea{width:100%;min-height:44px;font-size:11.5px;padding:7px 9px;border:1px solid var(--border);border-radius:8px;font-family:inherit;margin-top:6px;}
  .ck-nc-box{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;}
  .ck-nc-box textarea{min-height:44px;grid-column:1/-1;}
  .ck-nc-box input,.ck-nc-box textarea{width:100%;font-size:11.5px;padding:7px 9px;border:1px solid var(--border);border-radius:8px;font-family:inherit;}
  .ck-nc-box label{font-size:10px;font-weight:700;color:var(--muted);display:block;margin-bottom:3px;}
  .ck-chip{display:inline-block;padding:2px 7px;border-radius:20px;font-size:9.5px;font-weight:800;white-space:nowrap;margin-left:5px;}
  .ck-chip.nc{background:#FDECEA;color:var(--err);}
  .ck-chip.ok{background:#E4F5EC;color:var(--ok);}
  .ck-chip.todo{background:var(--surface2);color:var(--muted);}
  .pv-ck-item{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:start;padding:6px 0;border-bottom:1px solid var(--border);font-size:11.5px;}
  .pv-ck-item .ck-id{margin:0;}
  .pv-ck-nc{grid-column:1/-1;font-size:11px;color:var(--err);padding-left:2px;}
  .stato-chip{display:inline-block;padding:2px 9px;border-radius:20px;font-size:10px;font-weight:700;white-space:nowrap;}
  .stato-chip.ok{background:#E4F5EC;color:var(--ok);}
  .stato-chip.warn{background:#FFF3E0;color:var(--warn);}
  .stato-chip.err{background:#FDECEA;color:var(--err);}
  .stato-chip.neutral{background:var(--surface2);color:var(--muted);}

  .vr-actions{display:flex;justify-content:flex-end;gap:5px;}
  .vr-actions button{background:none;border:1px solid var(--border2);border-radius:6px;color:var(--accent2);cursor:pointer;padding:3px 6px;display:flex;align-items:center;}
  .vr-actions button:hover{background:var(--surface2);}

  .archive-pagination{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:12px;flex-wrap:wrap;}
  .archive-pagination button{min-width:26px;height:26px;padding:0 6px;border:1px solid var(--border2);background:var(--surface);border-radius:6px;font-size:11px;font-family:'JetBrains Mono',monospace;color:var(--text2);cursor:pointer;}
  .archive-pagination button:hover{background:var(--surface2);}
  .archive-pagination button.active{background:var(--accent);color:#fff;border-color:var(--accent);}
  .archive-pagination button:disabled{opacity:.4;cursor:default;}

  .preview-empty{color:var(--muted);font-size:12px;text-align:center;padding:30px 0;}
  .preview-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 20px;}
  @media(max-width:560px){.preview-grid{grid-template-columns:1fr;}}
  .preview-field{display:flex;flex-direction:column;gap:2px;padding:6px 0;border-bottom:1px solid #eef0f3;}
  .preview-field span.pf-label{font-size:9.5px;font-weight:700;letter-spacing:.08em;color:var(--muted);text-transform:uppercase;}
  .preview-field span.pf-val{font-size:12.5px;color:var(--text2);}
  .preview-photos{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px;}
  @media(max-width:560px){.preview-photos{grid-template-columns:repeat(2,1fr);}}
  .preview-photos img{width:100%;height:88px;object-fit:cover;border-radius:8px;border:1px solid var(--border);}

  label{font-size:11px;font-weight:600;color:var(--text2);letter-spacing:.02em;}
  input,textarea,select{
    width:100%;padding:9px 12px;
    border:1.5px solid var(--border2);border-radius:8px;
    font-family:'Raleway',sans-serif;font-size:13px;color:var(--text);
    background:var(--surface2);outline:none;transition:border-color .2s,box-shadow .2s,background .2s;
  }
  input:focus,textarea:focus,select:focus{border-color:var(--teal);background:var(--surface);box-shadow:0 0 0 3px rgba(26,125,153,.1);}
  textarea{resize:vertical;min-height:72px;line-height:1.6;}

  .divider-h{border:none;border-top:1px solid var(--border);margin:20px 0 4px;}

  /* RADIO GROUP */
  .radio-group{display:flex;gap:8px;flex-wrap:wrap;}
  .radio-pill input{display:none;}
  .radio-pill label{
    display:inline-flex;align-items:center;gap:5px;
    padding:6px 14px;border-radius:20px;
    font-size:11px;font-weight:600;cursor:pointer;
    border:1.5px solid var(--border2);background:var(--surface2);
    color:var(--muted);transition:all .18s;
  }
  .radio-pill input:checked + label{border-color:var(--teal);background:#1A7D991A;color:var(--teal);}
  .radio-pill.sev-alta input:checked + label{border-color:#C0392B;background:#C0392B1A;color:#C0392B;}
  .radio-pill.sev-media input:checked + label{border-color:#D08A1A;background:#D08A1A1A;color:#D08A1A;}

  /* LEGGENDA GRAVITÀ */
  .legend-hints{margin-top:8px;display:flex;flex-direction:column;gap:3px;}
  .legend-hint{font-size:11px;color:var(--muted2);display:flex;align-items:baseline;gap:5px;}
  .legend-hint .dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;position:relative;top:0px;}
  .legend-hint .dot.media{background:#D08A1A;}
  .legend-hint .dot.critica{background:#C0392B;}
  .legend-hint strong{font-weight:600;font-size:11px;}
  .legend-hint strong.media{color:#D08A1A;}
  .legend-hint strong.critica{color:#C0392B;}

  /* DOWNLOAD BTN */
  .btn-download{
    margin-top:24px;width:100%;padding:13px;
    background:var(--teal);color:#fff;border:none;border-radius:10px;
    font-family:'Raleway',sans-serif;font-size:14px;font-weight:700;cursor:pointer;
    display:flex;align-items:center;justify-content:center;gap:8px;
    box-shadow:0 3px 14px rgba(26,125,153,.28);
    transition:background .2s,transform .18s,box-shadow .18s;
  }
  .btn-download:hover{background:#14647A;transform:translateY(-1px);box-shadow:0 6px 22px rgba(26,125,153,.36);}
  .btn-download:active{transform:translateY(0);}

  #toast{
    position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(20px);
    background:#363D48;color:#fff;padding:10px 20px;border-radius:10px;
    font-size:13px;font-weight:600;opacity:0;transition:all .3s;pointer-events:none;
    display:flex;align-items:center;gap:8px;white-space:nowrap;
    box-shadow:0 8px 28px rgba(0,0,0,.22);
  }
  #toast.show{opacity:1;transform:translateX(-50%) translateY(0);}

  #authGuard{
    position:fixed;inset:0;background:rgba(11,25,70,.55);
    backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
    z-index:9999;display:flex;align-items:center;justify-content:center;
  }
  .guard-box{
    background:var(--surface);border-radius:16px;padding:36px 40px;
    text-align:center;max-width:340px;
    box-shadow:0 32px 80px rgba(4,63,117,.22);
  }
  .guard-box svg{color:var(--teal);margin-bottom:14px;}
  .guard-box h2{font-family:'Raleway',sans-serif;font-size:18px;font-weight:700;margin-bottom:8px;}
  .guard-box p{font-size:13px;color:var(--muted);margin-bottom:20px;line-height:1.6;}
  .guard-box a{
    display:inline-block;padding:10px 24px;border-radius:8px;
    background:var(--accent);color:#fff;text-decoration:none;
    font-size:13px;font-weight:700;
  }

  /* FOTO UPLOAD */
  .foto-upload-area{
    border:2px dashed var(--border2);border-radius:10px;
    padding:18px;text-align:center;cursor:pointer;
    background:var(--surface2);transition:border-color .2s,background .2s;
    position:relative;
  }
  .foto-upload-area:hover{border-color:var(--teal);background:#1A7D990A;}
  .foto-upload-area input[type=file]{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;}
  .foto-upload-icon{color:var(--muted2);margin-bottom:6px;}
  .foto-upload-text{font-size:12px;color:var(--muted);font-weight:500;}
  .foto-upload-text span{color:var(--teal);font-weight:700;}
  .foto-preview{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;}
  .foto-thumb{
    width:64px;height:64px;border-radius:8px;object-fit:cover;
    border:2px solid var(--border);position:relative;
  }
  .foto-thumb-wrap{position:relative;display:inline-block;}
  .foto-remove{
    position:absolute;top:-6px;right:-6px;
    width:18px;height:18px;border-radius:50%;
    background:#C0392B;color:#fff;border:none;cursor:pointer;
    font-size:11px;line-height:18px;text-align:center;font-weight:700;
    display:flex;align-items:center;justify-content:center;
  }
  .foto-count{font-size:11px;color:var(--muted);margin-top:6px;font-family:'JetBrains Mono',monospace;}

  /* BTN ROW */
  .btn-row{display:flex;gap:10px;margin-top:24px;}
  .btn-download{
    flex:1;padding:13px;
    background:var(--teal);color:#fff;border:none;border-radius:10px;
    font-family:'Raleway',sans-serif;font-size:13px;font-weight:700;cursor:pointer;
    display:flex;align-items:center;justify-content:center;gap:7px;
    box-shadow:0 3px 14px rgba(26,125,153,.28);
    transition:background .2s,transform .18s,box-shadow .18s;
  }
  .btn-download:hover{background:#14647A;transform:translateY(-1px);box-shadow:0 6px 22px rgba(26,125,153,.36);}
  .btn-download:active{transform:translateY(0);}
  .btn-download.excel{background:#1E9E6A;box-shadow:0 3px 14px rgba(30,158,106,.25);}
  .btn-download.excel:hover{background:#15805A;box-shadow:0 6px 22px rgba(30,158,106,.35);}
  .btn-download.pdf{background:var(--accent2);box-shadow:0 3px 14px rgba(26,125,153,.25);}
  .btn-download.pdf:hover{background:#14647A;box-shadow:0 6px 22px rgba(26,125,153,.35);}
  @media(max-width:500px){.btn-row{flex-direction:column;}}

  /* ── Restyle da mockup Designer (rev.373) ── */
  .main-wide{max-width:1600px;}
  .page-header-right{display:flex;align-items:center;gap:18px;}
  .last-upd{font-size:11px;color:var(--muted);}
  .kpi-card{display:flex;text-align:left;}
  .kpi-ico{flex:none;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#EAF2F8;color:var(--accent);}
  .kpi-ico.red{background:#FDECEA;color:var(--err);} .kpi-ico.amber{background:#FFF3E0;color:var(--warn);}
  .kpi-txt{min-width:0;}
  .kpi-card .kpi-value.red{color:var(--err);} .kpi-card .kpi-value.amber{color:var(--warn);}
  .kpi-label{font-size:11.5px;font-weight:600;color:var(--text2);line-height:1.25;}
  .kpi-sub{font-size:10.5px;font-weight:700;color:var(--err);margin-top:2px;min-height:0;}
  .kpi-sub:empty{display:none;}

  .attivita-bar{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding:11px 18px;border-radius:12px;background:#FDECEA;border:1px solid #F5C6C0;font-size:12.5px;color:var(--text2);}
  .attivita-bar.ok{background:#E8F6EF;border-color:#BFE4D2;}
  .ab-title{font-weight:800;color:var(--err);letter-spacing:.03em;font-size:12px;text-transform:uppercase;}
  .attivita-bar.ok .ab-title{color:var(--ok);}
  .ab-item{cursor:pointer;} .ab-item b{font-size:15px;color:var(--err);margin-right:3px;} .ab-item.amber b{color:var(--warn);} .ab-item:hover{text-decoration:underline;}
  .ab-hint{margin-left:auto;font-size:11px;color:var(--err);}

  .arch-split{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:18px;align-items:start;}
  .layout-grid:not(.solo-archivio) .arch-split{grid-template-columns:1fr;}
  @media(max-width:1180px){.arch-split{grid-template-columns:1fr;}}
  .arch-split .preview-card{position:sticky;top:72px;max-height:calc(100vh - 90px);overflow:auto;padding:18px;}
  .arch-sub{font-size:11.5px;color:var(--muted);margin-top:2px;}
  .archive-pagination{justify-content:space-between;}
  .pg-info{font-size:11px;color:var(--muted);} .pg-btns{display:flex;gap:4px;align-items:center;flex-wrap:wrap;}

  .filter-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:10px;}
  .filter-bar .fb-search{flex:1 1 220px;min-width:180px;}
  .fb-sel{display:flex;flex-direction:column;gap:3px;font-size:10.5px;font-weight:700;color:var(--muted);}
  .fb-sel select{padding:7px 8px;border:1px solid var(--border2);border-radius:8px;font-size:12px;font-family:'Raleway',sans-serif;color:var(--text2);background:var(--surface);min-width:112px;max-width:150px;}
  .fb-clear{background:none;border:none;color:var(--accent2);font-size:11.5px;font-weight:700;cursor:pointer;padding:8px 4px;}
  .fb-clear:hover{color:var(--err);}
  .chip-row{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 14px;}
  .fchip{border:1px solid var(--border2);background:var(--surface);color:var(--text2);border-radius:8px;padding:5px 11px;font-size:11.5px;font-weight:700;cursor:pointer;font-family:'Raleway',sans-serif;}
  .fchip.red{color:var(--err);border-color:#F0B9B2;background:#FEF5F4;} .fchip.amber{color:#8A5A00;border-color:#EBCB8F;background:#FFF9EC;} .fchip.blue{color:var(--accent2);border-color:#A9D3DE;background:#F1F9FB;}
  .fchip.on{background:var(--accent);border-color:var(--accent);color:#fff;}

  .verbale-row>span{min-width:0;}
  .archive-table-head .c,.verbale-row .c{text-align:center;justify-self:center;}
  .vr-comune{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;} .vr-comune small{overflow:hidden;text-overflow:ellipsis;}
  .es-pill{display:inline-block;padding:3px 9px;border-radius:20px;font-size:10.5px;font-weight:700;white-space:nowrap;}
  .es-pill.red{background:#FDECEA;color:var(--err);} .es-pill.green{background:#E3F5EC;color:var(--ok);} .es-pill.amber{background:#FFF3E0;color:var(--warn);} .es-pill.grey{background:var(--surface2);color:var(--muted);}
  .num-pill{display:inline-block;min-width:26px;text-align:center;padding:2px 7px;border-radius:7px;background:var(--surface2);color:var(--muted);font-size:11.5px;font-weight:800;}
  .num-pill.red{background:#FDECEA;color:var(--err);} .num-pill.amber{background:#FFF3E0;color:var(--warn);}
  .gg{font-weight:800;font-size:11.5px;color:var(--muted);} .gg.red{color:var(--err);} .gg.amber{color:var(--warn);}
  .cli-link{color:var(--accent2);font-weight:700;font-size:11.5px;} .cli-link.open{color:var(--warn);}
  .muted-d{color:var(--muted2);}

  .pv-head{display:flex;align-items:center;justify-content:space-between;gap:8px;}
  .pv-code{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:15px;color:var(--accent);}
  .pv-x{background:none;border:none;font-size:16px;color:var(--muted);cursor:pointer;line-height:1;}
  .pv-meta{font-size:10.5px;color:var(--muted);margin:2px 0 8px;}
  .pv-btns{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;}
  .pv-tabs{display:flex;border-bottom:1px solid var(--border);margin:6px 0 12px;}
  .pv-tab{flex:1;background:none;border:none;border-bottom:2px solid transparent;padding:8px 4px;font-size:12px;font-weight:700;color:var(--muted);cursor:pointer;font-family:'Raleway',sans-serif;}
  .pv-tab.on{color:var(--accent);border-bottom-color:var(--accent);}
  .pv-sec{font-size:12.5px;font-weight:800;color:var(--accent);margin:4px 0 8px;}
  .pv-kv{display:grid;grid-template-columns:118px 1fr;gap:8px;padding:5px 0;font-size:12px;border-bottom:1px solid #eef0f3;}
  .pv-kv>span:first-child{color:var(--muted);font-size:11px;} .pv-kv>span:last-child{color:var(--text);word-break:break-word;}
  .pv-prog{font-size:11.5px;color:var(--muted);margin-bottom:5px;}
  .pv-bar{height:7px;border-radius:6px;background:var(--surface2);overflow:hidden;margin-bottom:12px;} .pv-bar i{display:block;height:100%;background:var(--ok);border-radius:6px;}
  .pv-area{display:grid;grid-template-columns:22px 1fr auto;gap:8px;align-items:center;padding:7px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;font-size:12px;}
  .pv-area small{color:var(--muted);margin-left:4px;font-size:10px;}
  .pv-area.nc{border-color:#F0B9B2;background:#FEF8F7;} .pv-area.nc .pv-area-r{color:var(--err);font-weight:800;} .pv-area-r{color:var(--muted);font-size:11px;font-weight:700;}
  .pv-ico{width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#fff;background:var(--ok);}
  .pv-ico.nc{background:var(--err);} .pv-ico.part{background:var(--warn);}
  .pv-photos{grid-template-columns:repeat(2,1fr);} .pv-photos img{width:100%;border-radius:8px;}

  /* Riga alta compatta: 8 card KPI (7 + Pozzetti) e sotto anzianità · checklist · attività da gestire */
  .top-row{display:flex;flex-direction:column;gap:8px;}
  .kpi-strip{grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;}
  .kpi-card{position:relative;flex-direction:row;align-items:center;gap:9px;padding:8px 26px 8px 11px;border-radius:12px;}
  .kpi-ico{width:30px;height:30px;} .kpi-ico svg{width:15px;height:15px;}
  .kpi-card .kpi-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:0;}
  .kpi-card .kpi-value{font-size:20px;margin:0;line-height:1.1;} .kpi-card .kpi-value .sep{color:var(--muted2);font-weight:600;margin:0 3px;font-size:15px;} .kpi-card .kpi-value .red{color:var(--err);}
  .kpi-card .kpi-label{font-size:10.5px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .kpi-bar{height:4px;border-radius:4px;background:var(--surface2);overflow:hidden;margin:3px 0 0;} .kpi-bar i{display:block;height:100%;border-radius:4px;background:var(--accent2);} .kpi-bar.red i{background:var(--err);}
  .kpi-card .kpi-sub{font-size:9.5px;font-weight:600;color:var(--muted);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .kpi-card .kpi-sub.red{color:var(--err);font-weight:700;} .kpi-card .kpi-sub.amber{color:var(--warn);}
  .kpi-chev{position:absolute;right:9px;top:50%;transform:translateY(-50%);font-size:15px;font-weight:700;line-height:1;color:var(--accent2);} .kpi-chev.red{color:var(--err);} .kpi-chev.amber{color:var(--warn);}
  .kpi-ico.violet{background:#EEEAFB;color:#5B3FD0;}
  .row2{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.3fr) minmax(0,.8fr) minmax(0,.9fr);gap:8px;align-items:stretch;}
  .widgets-row{display:contents;}
  .widgets-row .w-card{padding:8px 14px;min-height:0;display:flex;flex-direction:column;border-radius:12px;}
  .w-head{display:flex;align-items:center;gap:8px;margin-bottom:6px;} .w-head .w-title{margin:0;font-size:12px;}
  .w-hico{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#E4F5EC;color:var(--ok);} .w-hico svg{width:13px;height:13px;}
  .w-chev{margin-left:auto;background:none;border:none;color:var(--accent2);font-size:16px;font-weight:700;cursor:pointer;line-height:1;padding:0 2px;}
  .widgets-row .w-aging{gap:0;align-items:flex-end;justify-content:center;} .widgets-row .w-col{padding:0 12px;} .widgets-row .w-col+.w-col{border-left:1px solid var(--border);}
  .widgets-row .w-total{background:var(--surface2);border-radius:8px;padding:5px 14px;margin-right:6px;} .widgets-row .w-total b{font-size:18px;} .widgets-row .w-col b{font-size:14px;}
  .widgets-row .w-donut{width:62px;height:62px;} .widgets-row .w-donut::after{inset:9px;} .widgets-row .w-donut-c b{font-size:12px;} .widgets-row .w-donut-c small{display:none;}
  .widgets-row .w-donut-row{gap:14px;justify-content:center;} .widgets-row .w-leg{gap:2px;font-size:11px;}
  .w-hico.blue{background:#EAF2F8;color:var(--accent);}
  .seg-nums.three{grid-template-columns:repeat(3,1fr);} .seg-nums .red b{color:var(--err);} .poz-card{cursor:pointer;} .poz-card:hover{box-shadow:var(--sh-sm);border-color:var(--accent);}
  .row2 .w-card{min-height:0;height:auto;}
  .row2 .seg-card{padding:8px 14px;border-radius:12px;} .seg-nums{display:grid;grid-template-columns:1fr 1fr;margin:auto 0;} .seg-nums>div{display:flex;flex-direction:column;align-items:center;gap:1px;cursor:pointer;} .seg-nums>div+div{border-left:1px solid var(--border);}
  .seg-nums b{font-size:22px;font-weight:800;color:var(--accent);line-height:1.1;} .seg-nums .amber b{color:var(--warn);} .seg-nums small{font-size:10.5px;color:var(--muted);font-weight:600;}
  @media(max-width:1300px){.row2{grid-template-columns:repeat(2,minmax(0,1fr));}}
  @media(max-width:760px){.row2{grid-template-columns:1fr;}}
  .km-row.poz{grid-template-columns:auto .7fr 1.1fr 1.1fr 1.25fr 1.25fr auto;cursor:default;} .km-row.poz.head{position:sticky;top:0;z-index:1;background:var(--surface);font-size:9.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);padding:6px;} .poz-mis{font-size:11px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-width:0;} .poz-mis.na{color:var(--muted);font-style:italic;} .btn-poz-prev{background:none;border:1px solid var(--border);color:var(--accent);border-radius:8px;font-size:11px;font-weight:700;padding:4px 10px;cursor:pointer;} .btn-poz-prev:hover{border-color:var(--accent);background:var(--surface2);}
  
  .w-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:16px 18px;box-shadow:var(--sh-sm);min-height:180px;}
  .w-title{font-weight:800;font-size:13px;color:var(--accent);margin-bottom:12px;}
  .w-aging{display:flex;align-items:flex-end;gap:22px;}
  .w-total{display:flex;flex-direction:column;align-items:center;} .w-total b{font-size:22px;color:var(--accent);} .w-total small,.w-col small{font-size:10.5px;color:var(--muted);}
  .w-col{display:flex;flex-direction:column;align-items:center;gap:3px;flex:1;} .w-col b{font-size:18px;} .w-col.ok b{color:var(--ok);} .w-col.amber b{color:var(--warn);} .w-col.red b{color:var(--err);}
  .w-bar{width:100%;max-width:38px;border-radius:3px 3px 0 0;} .w-col.ok .w-bar{background:#7FD1AE;} .w-col.amber .w-bar{background:#F2B33D;} .w-col.red .w-bar{background:var(--err);}
  .w-donut-row{display:flex;align-items:center;gap:22px;}
  .w-donut{width:128px;height:128px;border-radius:50%;position:relative;flex:none;}
  .w-donut::after{content:'';position:absolute;inset:18px;border-radius:50%;background:var(--surface);}
  .w-donut-c{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;} .w-donut-c b{font-size:20px;color:var(--accent);} .w-donut-c small{font-size:10px;color:var(--muted);}
  .w-leg{display:flex;flex-direction:column;gap:7px;font-size:12px;} .w-leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;} .w-leg b{margin-left:10px;}
  .w-top{display:grid;grid-template-columns:minmax(0,150px) 1fr 24px;gap:8px;align-items:center;font-size:11.5px;padding:4px 0;cursor:pointer;} .w-top:hover span:first-child{text-decoration:underline;}
  .w-top span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;} .w-top .tb{height:9px;border-radius:5px;background:#F0A8A0;} .w-top b{text-align:right;color:var(--text2);}
  .w-empty{color:var(--muted);font-size:12px;padding:20px 0;text-align:center;}
  .deeplink-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 16px;border-radius:12px;background:#EAF2F8;border:1px solid #BFD6E8;font-size:12.5px;font-weight:600;color:var(--accent);}
  .deeplink-bar .dl-open{background:var(--accent);color:#fff;border:none;border-radius:8px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;}
  .deeplink-bar .dl-x{background:none;border:none;color:var(--muted);font-size:12px;cursor:pointer;margin-left:auto;}
</style>
</head>
<body>

<div id="authGuard" style="display:none">
  <div class="guard-box">
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    <h2>Accesso richiesto</h2>
    <p>Devi effettuare l'accesso al portale per utilizzare questa pagina.</p>
    <a href="hub.html">Vai al portale</a>
  </div>
</div>

<div class="topbar">
  <div class="topbar-left">
    <img src="data:image/png;base64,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" alt="Retelit" style="height:50px;display:block">
    <div class="divider-v"></div>
    <span class="page-title">Sopralluoghi</span>
  </div>
  <div class="topbar-right">
    <span id="topbarUser" style="font-size:11px;color:var(--retelit-ice);font-family:'JetBrains Mono',monospace;"></span>
    <a href="hub.html" class="topbar-back">&larr; Hub</a>
  </div>
</div>

<div class="main-wide">

  <div class="page-header-row">
    <div class="page-header">
      <div class="eyebrow">Cantieri</div>
      <div class="page-h1">Sopralluoghi</div>
      <div class="page-sub">Monitora, filtra e gestisci i verbali di sopralluogo.</div>
    </div>
    <div class="page-header-right"><span class="last-upd" id="lastUpd"></span>
    <button class="btn-nuovo" id="btnNuovoVerbale" onclick="toggleNuovoVerbale()">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      Nuovo verbale
    </button>
    </div>
  </div>

  <div class="deeplink-bar" id="deepLinkBar" style="display:none">
    <span id="deepLinkTxt"></span>
    <button type="button" class="dl-open" onclick="document.getElementById('deepLinkBar').style.display='none';toggleNuovoVerbale(true)">Apri nuovo verbale</button>
    <button type="button" class="dl-x" onclick="document.getElementById('deepLinkBar').style.display='none';window._pozzettoDL='';_pozReset(true)">Ignora</button>
  </div>

  <div class="top-row">
  <div class="kpi-strip">
    <div class="kpi-card is-click" onclick="openKpiModal('anomalie','Verbali con anomalie (totali)')">
      <div class="kpi-ico red"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
      <div class="kpi-txt"><div class="kpi-value red" id="kpi-anomalie">0</div><div class="kpi-label">Verbali con anomalie</div><div class="kpi-bar red"><i id="kpi-anomalie-bar" style="width:0"></i></div><div class="kpi-sub" id="kpi-sub-anomalie"></div></div>
      <span class="kpi-chev red">›</span>
    </div>
    <div class="kpi-card is-click" onclick="openKpiModal('anomalie_aperte','Verbali con anomalie aperte')">
      <div class="kpi-ico red"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg></div>
      <div class="kpi-txt"><div class="kpi-value red" id="kpi-anomalie-aperte">0</div><div class="kpi-label">Anomalie aperte</div><div class="kpi-sub" id="kpi-sub-anomalie-aperte"></div></div>
      <span class="kpi-chev red">›</span>
    </div>
    <div class="kpi-card is-click" onclick="openKpiModal('verifiche','Verifiche da eseguire')">
      <div class="kpi-ico amber"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
      <div class="kpi-txt"><div class="kpi-value amber" id="kpi-verifiche">0</div><div class="kpi-label">Verifiche da eseguire</div><div class="kpi-sub" id="kpi-sub-verifiche"></div></div>
      <span class="kpi-chev amber">›</span>
    </div>
    <div class="kpi-card is-click" onclick="openKpiModal('oggi','Verbali di oggi')">
      <div class="kpi-ico "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
      <div class="kpi-txt"><div class="kpi-value " id="kpi-oggi">0</div><div class="kpi-label">Verbali oggi</div><div class="kpi-sub" id="kpi-sub-oggi"></div></div>
      <span class="kpi-chev ">›</span>
    </div>
    <div class="kpi-card is-click" onclick="openKpiModal('tutti','Tutti i verbali')">
      <div class="kpi-ico "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
      <div class="kpi-txt"><div class="kpi-value " id="kpi-totale">0</div><div class="kpi-label">Verbali totali</div><div class="kpi-bar "><i id="kpi-totale-bar" style="width:0"></i></div><div class="kpi-sub" id="kpi-sub-totale"></div></div>
      <span class="kpi-chev ">›</span>
    </div>
  </div>
  <div class="row2">
    <div class="widgets-row" id="widgetsRow"></div>
    <div class="w-card seg-card">
      <div class="w-head"><div class="w-hico blue"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><div class="w-title">Segnalazioni cliente</div><button class="w-chev" onclick="openKpiModal('segncliente','Verbali con segnalazione cliente')" title="Apri elenco">›</button></div>
      <div class="seg-nums"><div onclick="openKpiModal('segncliente','Verbali con segnalazione cliente')"><b id="kpi-segn-cliente">0</b><small>Totali</small></div><div class="amber" onclick="openKpiModal('segn_aperte','Segnalazioni cliente aperte')"><b id="kpi-segn-aperte">0</b><small>Aperte</small></div></div>
    </div>
    <div class="w-card seg-card poz-card" onclick="openPozzettiModal()" title="Verbali dei pozzetti">
      <div class="w-head"><div class="w-hico violet"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg></div><div class="w-title">Pozzetti</div><button class="w-chev" onclick="event.stopPropagation();openPozzettiModal()" title="Apri elenco">›</button></div>
      <div class="seg-nums three"><div><b id="poz-verificati">0</b><small>Conformi</small></div><div class="red"><b id="poz-anomalie">0</b><small>Con anomalie</small></div><div><b id="poz-totale">0</b><small>Totale</small></div></div>
    </div>
  </div>
  </div>

  <div class="layout-grid solo-archivio" id="layoutGrid">

  <div class="form-card" id="formCard" style="display:none">

    <div class="form-card-head">
      <span class="fch-title">Nuovo verbale di sopralluogo</span>
      <button class="btn-chiudi-form" onclick="toggleNuovoVerbale(false)">Chiudi ✕</button>
    </div>

    <div class="verifica-banner" id="pozzBanner" style="display:none"><span id="pozzBannerTxt"></span></div>

    <div class="verifica-banner" id="verificaBanner" style="display:none">
      <span id="verificaBannerTxt"></span>
      <button type="button" class="btn-chiudi-form" onclick="resetVerbaleForm()">Annulla verifica</button>
    </div>

    <div class="section-label">Identificazione</div>

    <div class="field-row">
      <div class="field-group">
        <label for="codice_verbale">Codice Verbale</label>
        <input type="text" id="codice_verbale" readonly placeholder="Generato all'invio"
               style="background:#f4f6fa;color:#888;cursor:not-allowed;font-family:'JetBrains Mono',monospace;font-weight:600">
      </div>
      <div class="field-group">
        <label for="data">Data Sopralluogo</label>
        <input type="date" id="data">
      </div>
    </div>

    <div id="pozzWrap">
      <label class="poz-chk"><input type="checkbox" id="chkPozz" onchange="onPozzToggle()"> Verbale pozzetto</label>
      <div class="poz-mode" id="pozzMode" style="display:none">
        <label><input type="radio" name="pozzMode" value="esistente" checked onchange="onPozzModeChange()"> Esistente</label>
        <label><input type="radio" name="pozzMode" value="nuovo" onchange="onPozzModeChange()"> Nuovo</label>
      </div>
      <div class="field-row" id="pozzNewRow" style="display:none">
        <div class="field-group"><label for="pozz_new_codice">Codice (assegnato dal sistema)</label><input type="text" id="pozz_new_codice" disabled placeholder="assegnato al salvataggio"></div>
        <div class="field-group" id="pozzLottoGrp" style="display:none"><label for="pozz_new_lotto">Lotto (dal cantiere) *</label><input type="text" id="pozz_new_lotto" readonly placeholder="scegli il cantiere"></div>
        <div class="field-group" id="pozzClusterGrp" style="display:none"><label for="pozz_new_cluster">Cluster (dal cantiere) *</label><select id="pozz_new_cluster" disabled onchange="this.classList.remove('miss')"><option value="">— scegli —</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option></select></div>
        <div class="field-group"><label for="pozz_new_tipo">Tipo *</label><select id="pozz_new_tipo" onchange="this.classList.remove('miss')"><option value="">— scegli —</option><option value="125x80">125x80</option><option value="224x124">224x124</option></select></div>
      </div>
      <div class="field-row" id="pozzFields" style="display:none">
        <div class="field-group" id="pozzNomeGrp">
          <label for="pozzetto_nome">Pozzetto *</label>
          <input type="text" id="pozzetto_nome" list="pozzettiList" autocomplete="off" placeholder="Scegli o scrivi il codice del pozzetto" oninput="onPozzNomeInput()">
          <datalist id="pozzettiList"></datalist>
        </div>
        <div class="field-group">
          <label for="pozzetto_coord">Coordinate pozzetto verificato *</label>
          <input type="text" id="pozzetto_coord" inputmode="decimal" autocomplete="off" readonly placeholder="Si compilano scegliendo il pozzetto" oninput="this.classList.remove('miss')">
          <label class="poz-chk poz-chk-sm" id="pozCoordModLbl"><input type="checkbox" id="chkPozCoordMod" onchange="onPozzCoordModToggle()"> Modifica coordinate <small>(diverse da quelle in archivio)</small></label>
        </div>
      </div>
    </div>

    <div class="field-row">
      <div class="field-group">
        <label for="lotto">Lotto</label>
        <select id="lotto" onchange="onLottoChange()">
          <option value="">— seleziona —</option>
        </select>
      </div>
      <div class="field-group">
        <label for="n_cantiere">N° Cantiere</label>
        <select id="n_cantiere">
          <option value="">— seleziona prima il lotto —</option>
        </select>
      </div>
    </div>

    <div class="field-group">
      <label for="indirizzo">Indirizzo / Località</label>
      <input type="text" id="indirizzo" placeholder="Via Roma 12, Pavia (PV)">
    </div>

    <div class="field-row">
      <div class="field-group">
        <label for="impresa">Impresa esecutrice</label>
        <input type="text" id="impresa" readonly placeholder="Seleziona prima il lotto"
               style="background:#f4f6fa;color:#888;cursor:not-allowed">
      </div>
      <div class="field-group">
        <label for="ruolo">Ruolo redattore</label>
        <select id="ruolo">
          <option value="Direttore Lavori">Direttore Lavori</option>
          <option value="Field Manager">Field Manager</option>
        </select>
      </div>
      <div class="field-group">
        <label for="redattore">Redatto da</label>
        <input type="text" id="redattore" placeholder="Nome Cognome">
      </div>
    </div>

    <div class="field-group">
      <label>Foto allegate</label>
      <div class="foto-upload-area" id="fotoArea">
        <input type="file" id="fotoInput" accept="image/*" multiple onchange="handleFoto(this)">
        <div class="foto-upload-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </div>
        <div class="foto-upload-text"><span>Clicca</span> per aggiungere foto · max 8</div>
      </div>
      <div class="foto-preview" id="fotoPreview"></div>
      <div class="foto-count" id="fotoCount"></div>
    </div>

    <div class="field-group" id="segnClienteGroup">
      <div id="segnClienteWrap">
        <div class="segn-esito" id="segnSiNo">
          <span>Segnalazione cliente *</span>
          <label><input type="radio" name="segn_cli_sino" value="SI" onchange="onSegnSiNo()"> SI</label>
          <label><input type="radio" name="segn_cli_sino" value="NO" onchange="onSegnSiNo()"> NO</label>
        </div>
        <input type="checkbox" id="segnalazione_cliente" style="display:none" tabindex="-1" aria-hidden="true">
      </div>
      <div class="segn-hint">SI solo se il sopralluogo è stato richiesto a seguito di una segnalazione ricevuta dal cliente.</div>
      <div id="segnClienteNoteBox" style="display:none">
        <div class="segn-esito" id="segnEsito">
          <span>Esito verifica sul posto *</span>
          <label><input type="radio" name="esito_segnalazione" value="confermata" onchange="document.getElementById('segnEsito').classList.remove('miss')"> Confermata (anomalia)</label>
          <label><input type="radio" name="esito_segnalazione" value="non_confermata" onchange="document.getElementById('segnEsito').classList.remove('miss')"> Non confermata</label>
        </div>
        <textarea id="segnalazione_cliente_note" maxlength="2000" placeholder="Note sulla segnalazione cliente (oggetto, data, riferimento…)"></textarea>
      </div>
    </div>

    <hr class="divider-h">
    <div class="section-label">Checklist Direzione Lavori</div>

    <div class="ck-wrap">
      <div class="ck-tabs">
        <button type="button" class="ck-tab active" id="ck-tab-qualita" onclick="setChecklistTab('qualita')">Qualità <span class="ck-tab-badge" id="ck-badge-qualita">0/0</span></button>
        <button type="button" class="ck-tab" id="ck-tab-sicurezza" onclick="setChecklistTab('sicurezza')">Sicurezza <span class="ck-tab-badge" id="ck-badge-sicurezza">0/0</span></button>
        <button type="button" class="ck-tab" id="ck-tab-collaudo" onclick="setChecklistTab('collaudo')">Collaudo <span class="ck-tab-badge" id="ck-badge-collaudo">0/0</span></button>
      </div>
      <div class="ck-toolbar">
        <span class="ck-progress" id="ck-progress">—</span>
        <span class="ck-bulk">
          <button type="button" onclick="ckBulk('C')">Tutti conformi</button>
          <button type="button" onclick="ckBulk('NA')">Tutti N.A.</button>
          <button type="button" onclick="ckBulk('')">Azzera</button>
        </span>
      </div>
      <div class="ck-body" id="ck-body"></div>
    </div>

    <div class="field-group" style="margin-top:12px">
      <label for="ck-note-generali">Note generali checklist</label>
      <textarea id="ck-note-generali" placeholder="Indicazioni di carattere generale o specifiche sul sopralluogo..." oninput="ckGeneralNoteInput()"></textarea>
    </div>

    <div class="field-group" id="segnSystemGroup" style="margin-top:12px">
      <label>Segnalazione al System *</label>
      <div class="segn-hint">Obbligatoria in ogni verbale, verifiche comprese.</div>
      <div class="field-row">
        <div class="field-group">
          <label for="subsystem">SubSystem (subappalto) *</label>
          <input type="text" id="subsystem" maxlength="200" autocomplete="off" oninput="this.classList.remove('miss')">
        </div>
        <div class="field-group">
          <label for="data_invio_system">Data invio segnalazione al System *</label>
          <input type="date" id="data_invio_system" oninput="this.classList.remove('miss')">
        </div>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label for="metodo_invio">Metodo di invio *</label>
          <input type="text" id="metodo_invio" list="dlMetodoV" maxlength="100" autocomplete="off" oninput="this.classList.remove('miss')">
          <datalist id="dlMetodoV"><option value="PEC"><option value="Email"><option value="Telefono"><option value="WhatsApp"><option value="Di persona"></datalist>
        </div>
        <div class="field-group">
          <label for="rif_system_invio">Riferimento System invio *</label>
          <input type="text" id="rif_system_invio" maxlength="300" autocomplete="off" oninput="this.classList.remove('miss')">
        </div>
      </div>
    </div>

    <div class="btn-row">
      <button class="btn-download" id="btn-invia" onclick="inviaVerbale()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        Invia verbale
      </button>
      <button class="btn-download pdf" onclick="generatePdf()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Scarica PDF
      </button>
    </div>

  </div>

    <div class="right-col">
    <div class="arch-split">

      <div class="archive-card">
        <div class="archive-header">
          <div><span class="archive-title">Verbali di sopralluogo</span><div class="arch-sub" id="archCount"></div></div>
          <button type="button" class="btn-export" id="btnExportCsv" onclick="exportVerbaliCsv()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Esporta Excel
          </button>
        </div>

        <div class="filter-bar">
          <input type="text" id="verbali-search" placeholder="Cerca per codice, comune, cantiere…" oninput="applyVerbaliFilters()" class="archive-search fb-search">
          <label class="fb-sel">Comune<select id="filtro-comune" onchange="applyVerbaliFilters()"><option value="">Tutti</option></select></label>
          <label class="fb-sel">Lotto<select id="filtro-lotto" onchange="applyVerbaliFilters()"><option value="">Tutti</option></select></label>
          <label class="fb-sel">Impresa<select id="filtro-impresa" onchange="applyVerbaliFilters()"><option value="">Tutte</option></select></label>
          <label class="fb-sel">Anomalie<select id="filtro-stato" onchange="applyVerbaliFilters()">
            <option value="">Tutte</option><option value="Nessuna anomalia">Nessuna anomalia</option><option value="anom">Con anomalia</option></select></label>
          <label class="fb-sel">Periodo<select id="filtro-mese" onchange="applyVerbaliFilters()"><option value="">Tutti</option></select></label>
          <button type="button" class="btn-filtri" id="btnFiltri" onclick="toggleFiltri()">Altri filtri <span class="filtri-badge" id="filtriBadge" style="display:none">0</span></button>
          <button type="button" class="fb-clear" onclick="azzeraFiltri()">Pulisci filtri</button>
        </div>

        <div class="archive-filters" id="archiveFilters" style="display:none">
          <select id="filtro-nc" onchange="applyVerbaliFilters()">
            <option value="">Checklist: tutte</option><option value="nc">Con non conformità</option><option value="ok">Senza non conformità</option><option value="incompleta">Checklist incompleta</option></select>
          <select id="filtro-segn-cliente" onchange="applyVerbaliFilters()">
            <option value="">Segnalazione cliente: tutte</option><option value="si">Solo con segnalazione</option><option value="no">Solo senza segnalazione</option></select>
          <select id="filtro-verifica" onchange="applyVerbaliFilters()" class="archive-filter-wide">
            <option value="">Verifiche: tutte</option><option value="da_fare">Verifiche da eseguire</option><option value="scaduta">Verifiche scadute</option><option value="risolto">Verifiche risolte</option><option value="non_risolto">Non risolte</option><option value="figli">Solo sopralluoghi di verifica</option></select>
        </div>

        <div class="chip-row" id="chipRow"></div>

        <div class="archive-table-scroll">
          <div class="archive-table-head" id="archive-table-head"></div>
          <div id="verbali-list"></div>
        </div>

        <div id="verbali-pagination" class="archive-pagination"></div>
      </div>

      <div class="preview-card" id="preview-card">
        <div id="preview-body" class="preview-empty">Seleziona un verbale dall'archivio per vederne il dettaglio.</div>
      </div>

    </div>
    </div>
  </div>

</div>

<div class="kpi-modal" id="kpiModal" onclick="if(event.target===this)closeKpiModal()">
  <div class="kpi-modal-box">
    <div class="kpi-modal-head">
      <div class="kpi-modal-title" id="kpiModalTitle">—<small id="kpiModalSub"></small></div>
      <div style="display:flex;gap:8px;align-items:center"><span id="kpiModalActions"></span><button class="kpi-modal-close" onclick="closeKpiModal()">Chiudi ✕</button></div>
    </div>
    <div class="kpi-modal-body" id="kpiModalBody"></div>
  </div>
</div>

<div class="kpi-modal" id="sysModal" onclick="if(event.target===this)closeSysModal()">
  <div class="kpi-modal-box" style="width:min(520px,100%)">
    <div class="kpi-modal-head">
      <div class="kpi-modal-title" id="sysModalTitle">Segnalazione al System<small id="sysModalSub"></small></div>
      <button class="kpi-modal-close" onclick="closeSysModal()">Chiudi ✕</button>
    </div>
    <div class="kpi-modal-body" style="display:grid;gap:12px;padding-top:14px">
      <div class="field-group"><label for="sm_subsystem">SubSystem (subappalto) *</label><input type="text" id="sm_subsystem" maxlength="200" autocomplete="off" oninput="this.classList.remove('miss')"></div>
      <div class="field-group"><label for="sm_data">Data invio segnalazione al System *</label><input type="date" id="sm_data" oninput="this.classList.remove('miss')"></div>
      <div class="field-group"><label for="sm_metodo">Metodo di invio *</label><input type="text" id="sm_metodo" list="dlMetodoV" maxlength="100" autocomplete="off" oninput="this.classList.remove('miss')"></div>
      <div class="field-group"><label for="sm_rif">Riferimento System invio *</label><input type="text" id="sm_rif" maxlength="300" autocomplete="off" oninput="this.classList.remove('miss')"></div>
      <div id="sm_segn_box" style="border-top:1px solid var(--border,#e2e8f0);padding-top:10px">
        <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-bottom:8px"><input type="checkbox" id="sm_segn" onchange="smSegnToggle()"> Segnalazione cliente</label>
        <div id="sm_segn_wrap" style="display:none">
          <div id="sm_segn_esito" style="display:flex;gap:16px;font-size:13px;margin-bottom:8px">
            <label><input type="radio" name="sm_segn_esito" value="confermata" onchange="document.getElementById('sm_segn_esito').classList.remove('miss')"> Confermata (anomalia)</label>
            <label><input type="radio" name="sm_segn_esito" value="non_confermata" onchange="document.getElementById('sm_segn_esito').classList.remove('miss')"> Non confermata</label>
          </div>
          <textarea id="sm_segn_note" maxlength="2000" placeholder="Nota sulla segnalazione cliente *" oninput="this.classList.remove('miss')" style="width:100%;min-height:60px"></textarea>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px">
        <button class="kpi-modal-close" onclick="closeSysModal()">Annulla</button>
        <button class="kpi-modal-close" id="sysModalSave" onclick="saveSysModal()" style="background:var(--accent);color:#fff;border-color:var(--accent)">Salva</button>
      </div>
    </div>
  </div>
</div>

<div class="kpi-modal" id="editModal" onclick="if(event.target===this)closeEditModal()">
  <div class="kpi-modal-box" style="width:min(860px,100%);max-height:92vh">
    <div class="kpi-modal-head">
      <div class="kpi-modal-title">Modifica verbale<small id="editModalSub"></small></div>
      <button class="kpi-modal-close" onclick="closeEditModal()">Chiudi ✕</button>
    </div>
    <div class="kpi-modal-body" id="editModalBody" style="padding-top:14px">
      <div class="ed-grid">
        <div class="field-group"><label for="ed_data">Data sopralluogo *</label><input type="date" id="ed_data"></div>
        <div class="field-group"><label for="ed_lotto">Lotto *</label><input type="text" id="ed_lotto" maxlength="50"></div>
        <div class="field-group" style="grid-column:1/-1"><label for="ed_tratta">N° Cantiere *</label><input type="text" id="ed_tratta" maxlength="300"></div>
        <div class="field-group"><label for="ed_impresa">Impresa esecutrice *</label><input type="text" id="ed_impresa" maxlength="200"></div>
        <div class="field-group"><label for="ed_comune">Indirizzo / Località</label><input type="text" id="ed_comune" maxlength="300"></div>
        <div class="field-group"><label for="ed_redattore">Redatto da</label><input type="text" id="ed_redattore" maxlength="200"></div>
        <div class="field-group"><label for="ed_ruolo">Ruolo redattore</label><input type="text" id="ed_ruolo" maxlength="200"></div>
      </div>
      <div id="ed_segn_box">
        <div class="ed-sec">Segnalazione cliente</div>
        <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-bottom:8px"><input type="checkbox" id="ed_segn" onchange="edSegnToggle()"> Il sopralluogo nasce da una segnalazione del cliente</label>
        <div id="ed_segn_wrap" style="display:none">
          <div style="display:flex;gap:16px;font-size:13px;margin-bottom:8px">
            <label><input type="radio" name="ed_segn_esito" value="confermata"> Confermata (anomalia)</label>
            <label><input type="radio" name="ed_segn_esito" value="non_confermata"> Non confermata</label>
          </div>
          <textarea id="ed_segn_note" maxlength="2000" placeholder="Note sulla segnalazione cliente (oggetto, data, riferimento…)" style="width:100%;min-height:60px"></textarea>
        </div>
      </div>
      <div class="ed-sec">Checklist</div>
      <div class="ed-tabs" id="ed_tabs"></div>
      <div id="ed_ck_body"></div>
      <div class="field-group" style="margin-top:10px"><label for="ed_ck_note">Note generali checklist</label><textarea id="ed_ck_note" maxlength="4000" style="min-height:60px"></textarea></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
        <button class="kpi-modal-close" onclick="closeEditModal()">Annulla</button>
        <button class="kpi-modal-close" id="editModalSave" onclick="saveEditModal()" style="background:var(--accent);color:#fff;border-color:var(--accent)">Salva modifiche</button>
      </div>
      <div style="font-size:11px;color:var(--muted);margin-top:8px">I dati "Segnalazione al System" si modificano dal bottone dedicato nell'anteprima. Le issue già generate dal verbale non vengono ricalcolate: eventuali nuove NC ne creano di nuove.</div>
    </div>
  </div>
</div>

<div id="toast">✓ Verbale scaricato</div>

<script>
const _DL = new URLSearchParams(location.search);   // deep-link (es. da mappa.html): letto una volta, poi l'URL viene ripulito
window.addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload();
});
window.addEventListener('DOMContentLoaded', () => {
  const u = localStorage.getItem('_enri_user');
  if (!u) { document.getElementById('authGuard').style.display='flex'; return; }
  const tok = localStorage.getItem('_enri_session');
  if (!tok) {
    document.getElementById('authGuard').style.display='flex';
    document.getElementById('authGuard').querySelector('p').textContent = 'Sessione scaduta. Effettua di nuovo il login.';
    return;
  }
  // Pre-compila redattore con utente corrente
  const redEl = document.getElementById('redattore');
  if (redEl && !redEl.value) redEl.value = u;

  // Carica lotti e cantieri dal backend
  _loadLottiCantieri();
  // Carica archivio verbali (dashboard, sempre visibile)
  loadVerbali();

  renderChecklist();

  // Deep link (es. bottone "Sopralluogo" della mappa): il form NON si apre da solo. Lotto/cantiere vengono
  // precompilati (vedi _loadLottiCantieriImpl) e una barra propone di aprire il nuovo verbale.
  if (_DL.get('nuovo') === '1' || _DL.get('lotto') || _DL.get('cantiere') || _DL.get('pozzetto')) {
    window._pozzettoDL = (_DL.get('pozzetto') || '').trim();   // collegamento verbale↔pozzetto (campo `pozzetto` del verbale)
    if (window._pozzettoDL) _pozPrefill(window._pozzettoDL);
    const bits = [_DL.get('lotto') ? 'Lotto ' + _DL.get('lotto') : '', window._pozzettoDL ? 'Pozzetto ' + window._pozzettoDL : '', _DL.get('indirizzo') || ''].filter(Boolean).join(' · ');
    document.getElementById('deepLinkTxt').textContent = 'Nuovo sopralluogo richiesto' + (bits ? ' — ' + bits : '') + '.';
    document.getElementById('deepLinkBar').style.display = '';
    history.replaceState(null, '', location.pathname);   // un reload/ritorno alla pagina non lo ripropone
  }

  document.getElementById('topbarUser').textContent = u;
  document.getElementById('redattore').value = u;
  document.getElementById('data').value = new Date().toISOString().split('T')[0];

  // Deep-link da mappa.html (bottone "Sopralluogo" nel popup tratta)
  const dlIndirizzo = _DL.get('indirizzo');
  if (dlIndirizzo) document.getElementById('indirizzo').value = dlIndirizzo;
});

function v(id){ return document.getElementById(id).value.trim()||'—'; }
function fmtDate(id){ const val=document.getElementById(id).value; return val?new Date(val).toLocaleDateString('it-IT'):'—'; }
function gravita(){ return document.querySelector('input[name="gravita"]:checked')?.value||'—'; }
function esc(s){ return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function showToast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2800); }

/* ── FOTO (max 8) ── */
const MAX_FOTO = 8;
const FOTO_MAX_PX = 1600, FOTO_QUALITY = 0.8, FOTO_SKIP_BYTES = 400 * 1024;   // sotto i 400 KB e 1600px la foto resta originale
const RETELIT_B64 = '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AAAkIAAAAABAAgIAAACABAQAAAAASEAAAAAAkIAAAAAAIAEBAAAAABIQAAAAACQgAAAAAEACAgAAAIAEBAAAAAAJCAAAAACQgAAAAAAgAQEAAAAAEhAAAAAAJCAAAAAASEAAAAAAgAQEAAAAAAkIAAAAAJCAAAAAACABAQAAAAASEAAAAAAkIAAAAABIQAAAAACABAQAAAAACQgAAAAAkIAAAAAAIAEBAAAAQAICAAAAACQgAAAAAEhAAAAAAIAEBAAAAAAJCAAAAAASEAAAAAAgAQEAAABAAgIAAAAAJCAAAAAASEAAAAAAkIAAAAAAAAkIAAAAABIQAAAAACABAQAAAEACAgAAAIAEBAAAAABIQAAAAACQgAAAAAAACQgAAAAAEhAAAAAAJCAAAAAAQAICAAAAgAQEAAAAAEhAAAAAAJCAAAAAAAAJCAAAAAASEAAAAAAkIAAAAABAAgIAAACABAQAAAAASEAAAAAAkIAAAAAAIAEBAAAAABIQAAAAACQgAAAAAEACAgAAAIAEBAAAAAAJCAAAAACQgAAAAAAgAQEAAAAAEhAAAAAAJCAAAAAASEAAAAAAgAQEAAAAAAkIAAAAAJCAAAAAACABAQAAAEACAgAAAAAkIAAAAACW5P8DpUmn9J8Qru0AAAAASUVORK5CYII=';
let uploadedPhotos = []; // {dataUrl, name, ext, nw, nh}

function handleFoto(input) {
  const remaining = MAX_FOTO - uploadedPhotos.length;
  if (remaining <= 0) { input.value=''; return; }
  Array.from(input.files).slice(0, remaining).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        // Ridimensiona/ricomprime (max 1600px, JPEG 0.8): le foto da telefono pesano 3-8 MB e ogni invio le ripassa da Render a GitHub (banda in uscita)
        let dataUrl = e.target.result, w = img.naturalWidth, h = img.naturalHeight, ext = file.type.includes('png') ? 'png' : 'jpeg';
        try {
          const k = Math.min(1, FOTO_MAX_PX / Math.max(w, h));
          if (k < 1 || file.size > FOTO_SKIP_BYTES) {
            const cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
            const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
            const out = cv.toDataURL('image/jpeg', FOTO_QUALITY);
            if (out.length < dataUrl.length) { dataUrl = out; w = cv.width; h = cv.height; ext = 'jpeg'; }
          }
        } catch (err) { console.warn('Compressione foto non riuscita, uso originale:', err); }
        uploadedPhotos.push({ dataUrl, name:file.name, ext, nw:w, nh:h });
        renderPreviews();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
  input.value = '';
}

function removeFoto(idx){ uploadedPhotos.splice(idx,1); renderPreviews(); }

function renderPreviews(){
  const preview=document.getElementById('fotoPreview');
  const count=document.getElementById('fotoCount');
  const input=document.getElementById('fotoInput');
  const area=document.getElementById('fotoArea');
  const full = uploadedPhotos.length >= MAX_FOTO;
  input.disabled=full; area.style.opacity=full?'0.55':'1'; area.style.pointerEvents=full?'none':'auto';
  preview.innerHTML = uploadedPhotos.map((p,i)=>
    `<div class="foto-thumb-wrap"><img class="foto-thumb" src="${p.dataUrl}" title="${p.name}">
     <button class="foto-remove" onclick="removeFoto(${i})">✕</button></div>`).join('');
  count.textContent = !uploadedPhotos.length ? '' :
    full ? `${MAX_FOTO}/${MAX_FOTO} · massimo raggiunto` : `${uploadedPhotos.length}/${MAX_FOTO} foto`;
}

/* Campi "Segnalazione al System" (obbligatori in ogni verbale, verifiche comprese) */
function _segnSystemVals() {
  const g = id => (document.getElementById(id)?.value || '').trim();
  return { subsystem: g('subsystem'), data_invio_system: g('data_invio_system'), metodo_invio: g('metodo_invio'), rif_system_invio: g('rif_system_invio') };
}

/* ── DATI CONDIVISI ── */
function getF(){
  const selCantiere = document.getElementById('n_cantiere');
  const cantLabel = selCantiere?.options[selCantiere.selectedIndex]?.text || selCantiere?.value || '—';
  return {
    codice_verbale:v('codice_verbale'),
    n_cantiere: cantLabel !== '— seleziona cantiere —' ? cantLabel : '—',
    data:fmtDate('data'), indirizzo:v('indirizzo'),
    lotto:v('lotto'), impresa:v('impresa'), ruolo:v('ruolo'), redattore:v('redattore'),
    n_foto:String(uploadedPhotos.length),
    checklist: ckPayload(),
    segnalazione_cliente: document.getElementById('segnalazione_cliente')?.checked ? 'SI' : 'NO',
    segnalazione_cliente_note: document.getElementById('segnalazione_cliente')?.checked ? (document.getElementById('segnalazione_cliente_note')?.value || '').trim() : '',
    esito_segnalazione: document.getElementById('segnalazione_cliente')?.checked ? (document.querySelector('input[name="esito_segnalazione"]:checked')?.value || '') : '',
    subsystem:v('subsystem'), data_invio_system:fmtDate('data_invio_system'), metodo_invio:v('metodo_invio'), rif_system_invio:v('rif_system_invio'),
    verbale_origine: _verificaDi ? _verificaDi.codice : '',
    verifica_tipo: _verificaDi ? _verificaDi.tipo : '',
    // Resto della vecchia sezione "Segnalazioni" (gravità/testo/azioni/date/note)
    // rimosso dal form di compilazione — resta solo in lettura sui verbali già
    // esistenti, sostituito dalla checklist DL. Campi mantenuti vuoti per
    // compatibilità payload.
    gravita:'—', segnalazioni:'—', azioni:'—',
    scadenza_azioni:'—', prossimo_sopr:'—', note:'—',
  };
}

function onSegnSiNo() {
  const val = document.querySelector('input[name="segn_cli_sino"]:checked')?.value;
  const cb = document.getElementById('segnalazione_cliente'); if (cb) cb.checked = val === 'SI';
  document.getElementById('segnSiNo')?.classList.remove('miss');
  onSegnClienteChange();
}
function onSegnClienteChange() {
  const on = document.getElementById('segnalazione_cliente')?.checked;
  document.getElementById('segnClienteWrap')?.classList.toggle('on', !!on);
  const nb = document.getElementById('segnClienteNoteBox');
  if (nb) nb.style.display = on ? '' : 'none';
}

// Griglia foto: 1→full, 2→[0,1], 3→[0,1]+[2], 4→[0,1]+[2,3]
/* ══ EXCEL — riga singola da incollare nel master ══ */
// ── Lotti e cantieri dinamici ────────────────────────────────────────────────
let _lottiData = {};
let _lottoImpresa = {};
let _deepLinkApplied = false;

// Single-flight: all'avvio e all'apertura del form (deep-link da mappa) la funzione partiva due volte
// in parallelo e la seconda ricostruiva il menu cantieri cancellando quello preselezionato.
let _lottiPromise = null;
function _loadLottiCantieri() {
  if (!_lottiPromise) _lottiPromise = _loadLottiCantieriImpl().finally(() => { _lottiPromise = null; });
  return _lottiPromise;
}
async function _loadLottiCantieriImpl() {
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token   = localStorage.getItem('_enri_session') || '';
    const res = await fetch(apiBase + '/api/lotti-cantieri', {
      headers: { 'x-session-token': token }
    });
    if (!res.ok) return;
    const data = await res.json();
    _lottiData    = data.lotti || {};
    _lottoImpresa = data.lotto_impresa || {};
    const sel = document.getElementById('lotto');
    const params = _DL;
    const preLotto = params.get('lotto');
    const current = (preLotto && !_deepLinkApplied) ? preLotto : sel.value;
    sel.innerHTML = '<option value="">— seleziona —</option>' +
      Object.keys(_lottiData).map(l => `<option value="${l}"${l===current?' selected':''}>${l}</option>`).join('');
    if (current) onLottoChange();
    if (preLotto && !_deepLinkApplied) {
      _deepLinkApplied = true;
      const preCantiere = params.get('cantiere');
      if (preCantiere) {
        const selCant = document.getElementById('n_cantiere');
        const opts = [...selCant.options];
        const num = String(preCantiere).split('|')[0].trim();
        const hit = opts.find(o => o.value === preCantiere) || (num ? opts.find(o => o.value.split('|')[0].trim() === num) : null);
        if (hit) selCant.value = hit.value;
      }
    }
  } catch(e) { console.warn('Lotti non caricati:', e); }
}

function onLottoChange() {
  const lotto = document.getElementById('lotto').value;
  const sel   = document.getElementById('n_cantiere');
  const cantieri = _lottiData[lotto] || [];
  if (!cantieri.length) {
    sel.innerHTML = '<option value="">— nessun cantiere disponibile —</option>';
  } else {
    sel.innerHTML = '<option value="">— seleziona cantiere —</option>' +
      cantieri.map(c => `<option value="${c.value}">${c.label}</option>`).join('');
  }

  // Imposta impresa esecutrice in base al lotto (campo non editabile)
  const impField = document.getElementById('impresa');
  const impresa  = _lottoImpresa[lotto];
  if (impField) {
    impField.value = impresa || '';
    impField.placeholder = impresa ? '' : 'Nessuna impresa assegnata a questo lotto';
  }
}


// ── Pannello "Nuovo verbale" (nascosto di default) ───────────────────────────
// Verbale categoria POZZETTO (da mappa.html): solo le voci checklist area "Pozzetti" restano da compilare,
// tutte le altre partono N.A. (modificabili a mano come sempre).
function _applyPozzettoMode() {
  const bn = document.getElementById('pozzBanner');
  const w = document.getElementById('pozzWrap'); if (w) w.style.display = _verificaDi ? 'none' : '';
  if (!_pozOn() || _verificaDi) { if (bn) bn.style.display = 'none'; return; }
  if (!window._pozzDefaultsApplied) {
    window._pozzDefaultsApplied = true;
    _pozAutoNA = [];
    CK_CATS.forEach(k => CHECKLIST_DEF[k].items.forEach(it => {
      if (it.area === 'Pozzetti') return;
      const st = _ckGet(k, it.id);
      if (!st.e) { st.e = 'NA'; _pozAutoNA.push([k, it.id]); }
    }));
    setChecklistTab('qualita');
  }
  if (bn) {
    const n = (document.getElementById('pozzetto_nome')?.value || '').trim();
    document.getElementById('pozzBannerTxt').innerHTML = '<b>VERBALE POZZETTO' + (n ? ' ' + esc(n) : '') + '</b> — checklist precompilata: da compilare solo le voci Pozzetti, le altre sono N.A. (modificabili).';
    bn.style.display = 'flex';
  }
}

// ── Verbale pozzetto: flag + nome (tra i pozzetti esistenti, con scrittura manuale) + coordinate verificate ──
var _pozList, _pozListP, _pozAutoNA;   // var: l'init (deep-link) può girare prima di questo punto
const _pozOn = () => !!document.getElementById('chkPozz')?.checked;
const _pozNorm = s => String(s || '').trim().toUpperCase();
const _pozNuovo = () => _pozOn() && (document.querySelector('input[name=pozzMode]:checked')?.value === 'nuovo');
var _pozMetaP;
function _loadPozMeta(force) {
  if (_pozMetaP && !force) return _pozMetaP;
  const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
  _pozMetaP = fetch(apiBase + '/api/pozzetti/meta', { headers: { 'x-session-token': localStorage.getItem('_enri_session') || '' } })
    .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(m => {
      document.getElementById('pozz_new_codice').value = m.codice || '';
      const opt = (v, t) => '<option value="' + esc(v).replace(/"/g, '&quot;') + '">' + esc(t) + '</option>';
      if ((m.tipi || []).length) document.getElementById('pozz_new_tipo').innerHTML = opt('', '— scegli —') + m.tipi.map(x => opt(x, x)).join('');
    })
    .catch(e => { console.warn('Meta pozzetti non disponibile:', e.message); _pozMetaP = null; document.getElementById('pozz_new_codice').value = ''; });
  return _pozMetaP;
}
// Cluster del nuovo pozzetto = cluster del cantiere scelto nel verbale (campo `cluster` di /api/lotti-cantieri)
function _pozSyncCluster(keep) {
  const el = document.getElementById('pozz_new_cluster'); if (!el || !_pozNuovo()) return;
  const lotto = document.getElementById('lotto').value, key = document.getElementById('n_cantiere').value;
  const c = key ? ((typeof _lottiData !== 'undefined' && _lottiData[lotto]) || []).find(x => x.value === key) : null;
  const cl = c ? String(c.cluster || '').trim() : '';
  const le = document.getElementById('pozz_new_lotto'); if (le) { le.value = c ? lotto : ''; le.classList.remove('miss'); }
  if (cl && ![...el.options].some(o => o.value === cl)) el.insertAdjacentHTML('beforeend', '<option value="' + esc(cl).replace(/"/g, '&quot;') + '">' + esc(cl) + '</option>');
  if (!(keep && c && !cl)) el.value = cl;   // keep: in invio non perde la scelta manuale
  el.classList.remove('miss');
  el.disabled = !(c && !cl);   // scelta manuale solo se il cantiere scelto non ha il cluster
  const cg = document.getElementById('pozzClusterGrp'); if (cg) cg.style.display = (c && !cl) ? '' : 'none';   // campo visibile solo se manca sul cantiere
}
document.addEventListener('change', e => { if (e.target && (e.target.id === 'n_cantiere' || e.target.id === 'lotto')) _pozSyncCluster(); });
function onPozzModeChange() {
  const nuovo = _pozNuovo(), ce = document.getElementById('pozzetto_coord');
  document.getElementById('pozzNewRow').style.display = nuovo ? '' : 'none';
  document.getElementById('pozzNomeGrp').style.display = nuovo ? 'none' : '';
  document.getElementById('pozCoordModLbl').style.display = nuovo ? 'none' : '';
  document.getElementById('pozzetto_nome').value = ''; ce.value = ''; delete ce.dataset.poz; ce.classList.remove('miss');
  document.getElementById('chkPozCoordMod').checked = false;
  ce.readOnly = !nuovo;
  ce.placeholder = nuovo ? 'lat, lng (es. 45.123456, 9.123456)' : 'Si compilano scegliendo il pozzetto';
  if (nuovo) { _loadPozMeta(true); _pozSyncCluster(); }
  _applyPozzettoMode();
}
function _loadPozList() {
  if (_pozListP) return _pozListP;
  const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
  const token = localStorage.getItem('_enri_session') || '';
  _pozListP = fetch(apiBase + '/api/data-text/pozzetti_merged.geojson', { headers: { 'x-session-token': token } })
    .then(r => r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(t => {
      const m = new Map();
      (JSON.parse(t).features || []).forEach(f => {
        const p = f.properties || {}, lab = p.codice || (p.id ? 'ID ' + p.id : '');   // stessa etichetta usata da mappa.html
        const g = f.geometry && f.geometry.type === 'Point' ? f.geometry.coordinates : null;   // GeoJSON: [lng, lat]
        if (lab) m.set(_pozNorm(lab), { lab, lotto: p.Lotto || '', tipo: p.Tipo || '', lat: g ? +g[1] : null, lng: g ? +g[0] : null });
      });
      _pozList = m;
      document.getElementById('pozzettiList').innerHTML = [...m.values()]
        .sort((a, b) => a.lab.localeCompare(b.lab, 'it', { numeric: true }))
        .map(x => '<option value="' + esc(x.lab).replace(/"/g, '&quot;') + '">' + esc([x.lotto && 'Lotto ' + x.lotto, x.tipo].filter(Boolean).join(' · ')) + '</option>').join('');
    })
    .catch(e => { console.warn('Elenco pozzetti non disponibile:', e.message); _pozListP = null; });
  return _pozListP;
}
function _pozPrefill(nome) {
  const c = document.getElementById('chkPozz'); if (!c) return;
  c.checked = true;
  document.getElementById('pozzetto_nome').value = nome;
  document.getElementById('pozzFields').style.display = '';
  document.getElementById('pozzMode').style.display = '';
  Promise.resolve(_loadPozList()).then(_pozSyncCoord);
}
function onPozzToggle() {
  const on = _pozOn();
  document.getElementById('pozzFields').style.display = on ? '' : 'none';
  document.getElementById('pozzMode').style.display = on ? '' : 'none';
  if (on) Promise.resolve(_loadPozList()).then(_pozSyncCoord); else _pozReset(true);
  _applyPozzettoMode();
}
function onPozzNomeInput() { document.getElementById('pozzetto_nome').classList.remove('miss'); _pozSyncCoord(); if (_pozOn()) _applyPozzettoMode(); }
const _pozFmt = (lat, lng) => lat.toFixed(6) + ', ' + lng.toFixed(6);
// Precompila le coordinate dal pozzetto scelto (da elenco); modificabili solo con il flag "Modifica coordinate"
function _pozSyncCoord() {
  const nEl = document.getElementById('pozzetto_nome'), ce = document.getElementById('pozzetto_coord'), mod = document.getElementById('chkPozCoordMod');
  if (!nEl || !ce || !mod || _pozNuovo()) return;
  const hit = _pozList && _pozList.get(_pozNorm(nEl.value));
  if (hit) {
    if (ce.dataset.poz !== hit.lab) {   // pozzetto cambiato: ricarica le coordinate d'archivio e azzera il flag
      ce.dataset.poz = hit.lab; mod.checked = false;
      ce.value = hit.lat != null ? _pozFmt(hit.lat, hit.lng) : '';
    }
  } else if (ce.dataset.poz) { ce.dataset.poz = ''; mod.checked = false; ce.value = ''; }
  const noOrig = !!hit && hit.lat == null;   // pozzetto senza geometria: coordinate da inserire a mano
  if (noOrig) mod.checked = true;
  ce.readOnly = !mod.checked;
  ce.classList.remove('miss');
}
function onPozzCoordModToggle() {
  const ce = document.getElementById('pozzetto_coord'), mod = document.getElementById('chkPozCoordMod');
  const hit = _pozList && _pozList.get(_pozNorm(document.getElementById('pozzetto_nome').value));
  if (!mod.checked && hit && hit.lat != null) ce.value = _pozFmt(hit.lat, hit.lng);   // annulla la modifica: torna all'archivio
  ce.readOnly = !mod.checked;
  if (mod.checked) ce.focus();
}
// Azzera il blocco pozzetto; revertChecklist=true ripristina i N.A. messi in automatico (non quelli modificati a mano)
function _pozReset(revertChecklist) {
  const c = document.getElementById('chkPozz'); if (c) c.checked = false;
  ['pozzetto_nome', 'pozzetto_coord'].forEach(i => { const el = document.getElementById(i); if (el) { el.value = ''; el.classList.remove('miss'); delete el.dataset.poz; } });
  const _cm = document.getElementById('chkPozCoordMod'); if (_cm) _cm.checked = false;
  const _ce = document.getElementById('pozzetto_coord'); if (_ce) _ce.readOnly = true;
  const _r = document.querySelector('input[name=pozzMode][value=esistente]'); if (_r) _r.checked = true;
  ['pozzNewRow', 'pozzMode', 'pozzFields'].forEach(i => { const e = document.getElementById(i); if (e) e.style.display = 'none'; });
  const _ng = document.getElementById('pozzNomeGrp'); if (_ng) _ng.style.display = '';
  const _cl = document.getElementById('pozCoordModLbl'); if (_cl) _cl.style.display = '';
  ['pozz_new_lotto', 'pozz_new_cluster', 'pozz_new_tipo'].forEach(i => { const e = document.getElementById(i); if (e) { e.value = ''; e.classList.remove('miss'); } });
  const _cle = document.getElementById('pozz_new_cluster'); if (_cle) _cle.disabled = true;
  const _cg = document.getElementById('pozzClusterGrp'); if (_cg) _cg.style.display = 'none';
  const _pc = document.getElementById('pozzetto_coord'); if (_pc) _pc.placeholder = 'Si compilano scegliendo il pozzetto';
  const b = document.getElementById('pozzBanner'); if (b) b.style.display = 'none';
  if (revertChecklist && window._pozzDefaultsApplied) {
    (_pozAutoNA || []).forEach(([k, id]) => { const st = _ckGet(k, id); if (st.e === 'NA' && !st.nota) st.e = ''; });
    renderChecklist();
  }
  _pozAutoNA = []; window._pozzDefaultsApplied = false;
}
function _pozParseCoord(s) {
  const m = String(s || '').trim().match(/^(-?\d{1,2}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)$/);
  if (!m) return null;
  const lat = +m[1], lng = +m[2];
  return (lat >= 35 && lat <= 48 && lng >= 6 && lng <= 19) ? { lat, lng } : null;   // bbox Italia: intercetta anche lat/lng invertiti
}
// Ritorna { err } oppure { nome, lat, lng } (null se il verbale non è di tipo pozzetto)
async function _pozValida() {
  if (!_pozOn() || _verificaDi) return null;
  const nomeEl = document.getElementById('pozzetto_nome'), coordEl = document.getElementById('pozzetto_coord');
  const fail = (el, err) => { el.classList.add('miss'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); return { err }; };
  if (_pozNuovo()) { _pozSyncCluster(true);   // nuovo pozzetto: codice assegnato dal server al salvataggio, qui servono lotto/cluster/tipo + coordinate
    const g = id => document.getElementById(id), nv = { lotto: g('pozz_new_lotto').value.trim(), cluster: g('pozz_new_cluster').value.trim(), tipo: g('pozz_new_tipo').value.trim() };
    for (const [k, id] of [['lotto', 'pozz_new_lotto'], ['cluster', 'pozz_new_cluster'], ['tipo', 'pozz_new_tipo']]) if (!nv[k]) return fail(g(id), k !== 'tipo' && !nv.lotto ? 'Nuovo pozzetto: seleziona il cantiere (lotto e cluster sono presi da lì)' : (k === 'cluster' ? 'Nuovo pozzetto: il cantiere scelto non ha il cluster, inseriscilo' : 'Nuovo pozzetto: compila ' + k));
    const c = _pozParseCoord(coordEl.value);
    if (!c) return fail(coordEl, 'Coordinate del nuovo pozzetto obbligatorie nel formato lat, lng (es. 45.123456, 9.123456)');
    return { nome: '', nuovo: nv, ...c, modificate: false, olat: null, olng: null };
  }
  let nome = nomeEl.value.trim();
  if (!nome) return fail(nomeEl, 'Verbale pozzetto: scegli il pozzetto');
  await _loadPozList();
  if (!_pozList) return fail(nomeEl, 'Elenco pozzetti non disponibile: riprova tra poco');
  const hit = _pozList.get(_pozNorm(nome));
  if (!hit) return fail(nomeEl, 'Pozzetto "' + nome + '" non presente nell\'elenco: scegline uno esistente');
  nome = hit.lab; nomeEl.value = nome; _pozSyncCoord();
  const c = _pozParseCoord(coordEl.value);
  if (!c) return fail(coordEl, 'Coordinate pozzetto verificato obbligatorie nel formato lat, lng (es. 45.123456, 9.123456)');
  const orig = hit.lat != null ? { lat: hit.lat, lng: hit.lng } : null;
  const modificate = !!orig && (Math.abs(c.lat - orig.lat) > 1e-6 || Math.abs(c.lng - orig.lng) > 1e-6);
  return { nome, ...c, modificate, olat: orig ? orig.lat : null, olng: orig ? orig.lng : null };
}

function toggleNuovoVerbale(force) {
  const card = document.getElementById('formCard');
  const grid = document.getElementById('layoutGrid');
  const btn  = document.getElementById('btnNuovoVerbale');
  const open = (force === undefined) ? (card.style.display === 'none') : !!force;
  card.style.display = open ? '' : 'none';
  grid.classList.toggle('solo-archivio', !open);
  btn.classList.toggle('is-open', open);
  if (open) {
    _applyPozzettoMode();
    if (!document.getElementById('lotto').options.length || document.getElementById('lotto').options.length <= 1) _loadLottiCantieri();
    card.scrollIntoView({behavior:'smooth', block:'start'});
  }
}

async function inviaVerbale(){
  const btn = document.getElementById('btn-invia');
  const f = getF();

  // Validazione campi obbligatori
  if (!document.getElementById('data').value) { showToast('✗ Inserisci la data del sopralluogo'); return; }
  if (!document.getElementById('n_cantiere').value.trim()) { showToast('✗ Inserisci il numero cantiere'); return; }
  if (!document.getElementById('impresa').value.trim()) { showToast('✗ Inserisci il nome impresa'); return; }
  const _poz = await _pozValida();
  if (_poz && _poz.err) { showToast('✗ ' + _poz.err); return; }
  const errV = _validaVerbale();
  if (errV) { showToast('✗ ' + errV); return; }
  if (!_verificaDi) {   // sopralluogo radice: avvisa se restano punti senza esito (altrimenti il verbale risulta es. 84/85)
    const _lab = { qualita:'Qualità', sicurezza:'Sicurezza', collaudo:'Collaudo' };
    const _miss = CK_CATS.map(k => ({ k, ids: CHECKLIST_DEF[k].items.filter(it => !(_ckState[k][it.id] || {}).e).map(it => it.id) })).filter(m => m.ids.length);
    if (_miss.length) {
      const _n = _miss.reduce((a, m) => a + m.ids.length, 0);
      const _det = _miss.map(m => '• ' + _lab[m.k] + ': ' + m.ids.length + ' senza esito' + (m.ids.length <= 6 ? ' (' + m.ids.join(', ') + ')' : '')).join('\n');
      if (!confirm('Checklist incompleta: ' + _n + ' punti senza esito.\n\n' + _det + '\n\nOK = invia comunque\nAnnulla = torna a compilare')) { setChecklistTab(_miss[0].k); return; }
    }
  }

  // Impedisce doppio invio
  if (document.getElementById('codice_verbale').value) {
    showToast('✗ Verbale già inviato — codice: ' + document.getElementById('codice_verbale').value);
    return;
  }

  const SVG_INVIA = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
  if (btn) { btn.disabled = true; btn.innerHTML = SVG_INVIA + ' Invio in corso…'; }
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token   = localStorage.getItem('_enri_session') || '';
    if (!apiBase) throw new Error('API endpoint non configurato — torna all\'hub e riaccedi');
    if (!token) {
      showToast('✗ Sessione scaduta — riaccedi dall\'hub');
      setTimeout(() => { window.location.href = 'hub.html'; }, 2000);
      return;
    }
    const res = await fetch(apiBase + '/api/sopralluoghi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-session-token': token },
      body: JSON.stringify({
        data_sopralluogo:  document.getElementById('data').value || '',
        lotto:             f.lotto,
        tratta_id:         f.n_cantiere,
        impresa:           f.impresa,
        referente_impresa: f.redattore,
        referente_retelit: f.ruolo,
        comune:            f.indirizzo,
        tipo_intervento:   '',
        esito:             '',
        segnalazione_cliente: document.getElementById('segnalazione_cliente')?.checked || false,
        segnalazione_cliente_note: f.segnalazione_cliente_note,
        esito_segnalazione: f.esito_segnalazione,
        verbale_origine:   f.verbale_origine,
        pozzetto:          _poz ? _poz.nome : '',
        categoria:         _poz ? 'pozzetto' : '',
        pozzetto_nuovo:    _poz && _poz.nuovo ? _poz.nuovo : null,
        pozzetto_lat:      _poz ? _poz.lat : null,
        pozzetto_lng:      _poz ? _poz.lng : null,
        pozzetto_coord_modificate: _poz ? _poz.modificate : false,
        pozzetto_lat_orig: _poz ? _poz.olat : null,
        pozzetto_lng_orig: _poz ? _poz.olng : null,
        ..._segnSystemVals(),
        checklist:         ckPayload(),
        note:              '',
        segnalazioni:      '',
        azioni_richieste:  '',
        scadenza_azioni:   '',
        prossimo_sopralluogo: '',
        foto:              uploadedPhotos.map(p => ({ dataUrl: p.dataUrl, name: p.name })),
      })
    });
    if (!res.ok) {
      let det = ''; try { det = (await res.json()).detail || ''; } catch(_) {}
      throw new Error(det || ('HTTP ' + res.status));
    }
    const data = await res.json();
    showToast('✓ Verbale inviato — ' + data.codice_verbale);
    if (_poz && _poz.nuovo) { _pozListP = null; _pozList = null; _pozMetaP = null; }   // il nuovo pozzetto è ora nel geojson
    await loadVerbali();
    resetVerbaleForm();
  } catch(e) {
    showToast('✗ Errore invio: ' + e.message);
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = SVG_INVIA + ' Invia verbale'; }
  }
}

function resetVerbaleForm() {
  window._pozzettoDL = '';
  _pozReset(false);   // lo stato checklist viene azzerato da ckReset() più sotto
  document.getElementById('codice_verbale').value = '';
  document.getElementById('data').value = '';
  document.getElementById('lotto').value = '';
  document.getElementById('n_cantiere').innerHTML = '<option value="">— seleziona prima il lotto —</option>';
  document.getElementById('indirizzo').value = '';
  document.getElementById('impresa').value = '';
  document.getElementById('impresa').placeholder = 'Seleziona prima il lotto';
  document.getElementById('ruolo').value = 'Direttore Lavori';
  const u = localStorage.getItem('_enri_user');
  document.getElementById('redattore').value = u || '';
  const segnCli = document.getElementById('segnalazione_cliente');
  if (segnCli) { segnCli.checked = false; onSegnClienteChange(); }
  document.querySelectorAll('input[name="segn_cli_sino"]').forEach(r => r.checked = false);
  document.getElementById('segnSiNo')?.classList.remove('miss');
  const segnNote = document.getElementById('segnalazione_cliente_note'); if (segnNote) segnNote.value = '';
  document.querySelectorAll('input[name="esito_segnalazione"]').forEach(r => r.checked = false);
  document.getElementById('segnEsito')?.classList.remove('miss');
  ['subsystem', 'data_invio_system', 'metodo_invio', 'rif_system_invio'].forEach(i => { const el = document.getElementById(i); if (el) { el.value = ''; el.classList.remove('miss'); } });
  _verificaDi = null; _ckShowMissing = false;
  uploadedPhotos = [];
  ckReset();
  _applyVerificaUI();
  const fotoInput = document.getElementById('fotoInput');
  if (fotoInput) fotoInput.value = '';
  renderPreviews();
}

/* ══ PDF via html2canvas ══ */
async function _generatePdfCore(f, photos){
  const nc = f.n_cantiere !== '—' ? f.n_cantiere.replace(/\s/g,'_') : 'cantiere';

  // ── helpers ──────────────────────────────────────────────
  function makePrintDiv(innerHTML){
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:-9999px;top:0;z-index:-1;width:794px;background:#F7F8FA;font-family:"Raleway",sans-serif;color:#363D48;padding:0;';
    d.innerHTML = innerHTML;
    document.body.appendChild(d);
    return d;
  }

  async function capture(el){
    return html2canvas(el, {
      scale: 2, useCORS: true, allowTaint: true,
      backgroundColor: '#F7F8FA', logging: false,
      width: 794,
    });
  }

  function addCanvasToPdf(pdf, canvas, addPage){
    const pW = 210, pH = 297;
    const mmPerPx = pW / canvas.width;
    const totalH = canvas.height * mmPerPx;
    const pages = Math.ceil(totalH / pH);
    for (let p = 0; p < pages; p++){
      if (addPage || p > 0) pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.93), 'JPEG', 0, -p * pH, pW, totalH);
    }
  }

  // ── campi e sezioni ──────────────────────────────────────
  const fields = [
    ['Codice Verbale', f.codice_verbale || '—'],
    ['N° Cantiere', f.n_cantiere], ['Data Sopralluogo', f.data],
    ['Indirizzo / Località', f.indirizzo], ['Impresa esecutrice', f.impresa],
    ['Lotto', f.lotto], ['Ruolo redattore', f.ruolo],
    ['Redatto da', f.redattore], ['Gravità anomalie', f.gravita],
    ['Segnalazione cliente', f.segnalazione_cliente || 'NO'],
    ...(f.segnalazione_cliente === 'SI' ? [['Esito verifica segnalazione', ({confermata:'Confermata',non_confermata:'Non confermata'})[f.esito_segnalazione] || '—']] : []),
    ...(f.verbale_origine ? [[_verifNCod(f.verbale_origine) + '° sopralluogo — verifica del verbale', esc(f.verbale_origine) + (f.verifica_tipo ? ' (verifica ' + (f.verifica_tipo === 'cliente' ? 'cliente' : 'interna') + ')' : '')]] : []),
    ['N° Foto allegate', f.n_foto],
    ...[['SubSystem', f.subsystem], ['Data invio al System', f.data_invio_system], ['Metodo di invio', f.metodo_invio], ['Riferimento System invio', f.rif_system_invio]].filter(([, x]) => x && x !== '—'),
  ];
  const extraSections = [
    ['Segnalazioni / Anomalie rilevate', f.segnalazioni],
    ["Azioni richieste all'impresa", f.azioni],
    ['Scadenza azioni', f.scadenza_azioni],
    ['Prossimo sopralluogo', f.prossimo_sopr],
    ['Note libere', f.note],
  ].filter(([,v]) => v && v !== '—');
  if (f.segnalazione_cliente === 'SI' && f.segnalazione_cliente_note) extraSections.unshift(['Note segnalazione cliente', esc(f.segnalazione_cliente_note)]);

  const gravColor = f.gravita === 'Anomalia critica' ? '#C0392B'
                  : f.gravita === 'Anomalia alta'    ? '#E07B1A'
                  : f.gravita === 'Anomalia media'   ? '#D08A1A' : '#1A7D99';

  const tableRows = fields.map(([lbl, val], i) => `
    <tr style="background:${i%2===0?'#D3DEEA':'#ffffff'}">
      <td style="padding:6px 12px;font-size:10px;font-weight:700;color:#1A7D99;width:200px;border:1px solid #DFE4EB;">${lbl}</td>
      <td style="padding:6px 12px;font-size:10.5px;color:#363D48;border:1px solid #DFE4EB;">${val}</td>
    </tr>`).join('');

  const sectHtml = extraSections.map(([title, val]) => `
    <div style="margin-bottom:12px;">
      <div style="font-size:8px;font-weight:700;color:#1A7D99;letter-spacing:.14em;text-transform:uppercase;margin-bottom:5px;font-family:'JetBrains Mono',monospace;">${title}</div>
      <div style="font-size:10px;color:#363D48;line-height:1.6;background:#fff;border:1.5px solid #C4CDD8;border-radius:8px;padding:8px 12px;white-space:pre-wrap;">${val}</div>
    </div>`).join('');

  const ckHtml = _ckPdfHtml(f.checklist);

  const cardStyle = 'background:#fff;border:1px solid #DFE4EB;border-radius:14px;padding:16px 20px 14px 24px;box-shadow:0 2px 8px rgba(4,63,117,.07);position:relative;margin-bottom:14px;';
  const stripeStyle = 'position:absolute;top:0;left:0;bottom:0;width:3px;border-radius:14px 0 0 14px;background:linear-gradient(180deg,#1A7D99,#41BBD9);';
  const secLabel = 'font-family:"JetBrains Mono",monospace;font-size:8px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#1A7D99;margin-bottom:10px;';

  // ── pagina 1: form ────────────────────────────────────────
  const mainHtml = `
    <div style="background:#043F75;padding:14px 36px;display:flex;align-items:center;justify-content:space-between;">
      <div>
        <div style="font-size:9px;color:rgba(255,255,255,.6);letter-spacing:.18em;text-transform:uppercase;margin-bottom:3px;">Progetto ENRI · Infrastruttura Fibra Ottica</div>
        <div style="font-size:20px;font-weight:700;color:#fff;letter-spacing:-.025em;">Verbale di Sopralluogo</div>
      </div>
      <img src="data:image/png;base64,${RETELIT_B64}" style="height:52px;object-fit:contain;">
    </div>
    <div style="padding:18px 28px;">

      <div style="${cardStyle}">
        <div style="${stripeStyle}"></div>
        <div style="${secLabel}">Identificazione</div>
        <table style="width:100%;border-collapse:collapse;">${tableRows}</table>
      </div>

      ${extraSections.length ? `
      <div style="${cardStyle.replace('margin-bottom:22px','margin-bottom:22px').replace('#1A7D99,#41BBD9',gravColor+','+gravColor+'99')}">
        <div style="position:absolute;top:0;left:0;bottom:0;width:3px;border-radius:14px 0 0 14px;background:linear-gradient(180deg,${gravColor},${gravColor}99);"></div>
        <div style="${secLabel}">Segnalazioni</div>
        ${sectHtml}
      </div>` : ''}

      ${ckHtml}

      <div style="${cardStyle}">
        <div style="${stripeStyle}"></div>
        <div style="${secLabel}">Firme</div>
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="width:33%;padding:6px 10px;font-size:10px;font-weight:700;color:#1A7D99;background:#D3DEEA;border:1px solid #DFE4EB;">Ruolo</td>
            <td style="width:33%;padding:6px 10px;font-size:10px;font-weight:700;color:#1A7D99;background:#D3DEEA;border:1px solid #DFE4EB;">Nome</td>
            <td style="width:33%;padding:6px 10px;font-size:10px;font-weight:700;color:#1A7D99;background:#D3DEEA;border:1px solid #DFE4EB;">Firma</td>
          </tr>
          <tr>
            <td style="padding:8px 10px;font-size:11px;border:1px solid #DFE4EB;">${f.ruolo}</td>
            <td style="padding:8px 10px;font-size:11px;border:1px solid #DFE4EB;">${f.redattore}</td>
            <td style="padding:8px 10px;height:46px;border:1px solid #DFE4EB;"></td>
          </tr>
        </table>
      </div>

    </div>`;

  // ── pagina foto: una card per immagine, nessun taglio ─────
  const photoCardHtml = photos.length ? `
    <div style="padding:28px 36px;">
      <div style="${cardStyle}">
        <div style="${stripeStyle}"></div>
        <div style="${secLabel}">Foto allegate</div>
        <div style="display:flex;flex-direction:column;gap:20px;">
          ${photos.map((p,i) => `
            <div style="display:flex;flex-direction:column;gap:6px;">
              <img src="${p.dataUrl}" style="width:100%;height:auto;border-radius:8px;border:1px solid #DFE4EB;display:block;">
              <span style="font-size:10px;color:#9AA5B4;font-family:'JetBrains Mono',monospace;">Foto ${i+1}</span>
            </div>`).join('')}
        </div>
      </div>
    </div>` : '';

  await document.fonts.ready;
  await new Promise(r => setTimeout(r, 280));
  showToast('⏳ Generazione PDF…');

  let mainDiv, photoDiv;
  try {
    const {jsPDF} = window.jspdf;
    const pdf = new jsPDF({ unit:'mm', format:'a4', orientation:'portrait' });

    // Cattura pagina 1 (form)
    mainDiv = makePrintDiv(mainHtml);
    await new Promise(r => setTimeout(r, 120));
    const mainCanvas = await capture(mainDiv);
    addCanvasToPdf(pdf, mainCanvas, false);

    // Cattura pagine foto — 4 foto per pagina (griglia 2x2), tante pagine quante servono
    for (let start = 0; start < photos.length; start += 4) {
      const chunk = photos.slice(start, start + 4);
      const n = chunk.length;
      // Griglia: 1=full, 2=affiancate, 3=2+1, 4=2x2
      const rows = n===1 ? [[0]]
                 : n===2 ? [[0,1]]
                 : n===3 ? [[0,1],[2]]
                 :         [[0,1],[2,3]];

      const imgStyle = (full) =>
        `width:100%;height:auto;max-height:${full?'500px':'420px'};object-fit:contain;background:#EEF1F5;border-radius:8px;border:1px solid #DFE4EB;display:block;`;

      const rowsHtml = rows.map(row => `
        <div style="display:flex;gap:10px;margin-bottom:12px;">
          ${row.map(i => `
            <div style="display:flex;flex-direction:column;gap:5px;${row.length===1?'width:100%':'flex:1;'}">
              <img src="${chunk[i].dataUrl}" style="${imgStyle(row.length===1)}">
              <span style="font-size:10px;color:#9AA5B4;font-family:'JetBrains Mono',monospace;">Foto ${start+i+1}</span>
            </div>`).join('')}
        </div>`).join('');

      const allPhotosHtml = `
        <div style="padding:18px 28px;">
          <div style="${cardStyle}margin-bottom:0;">
            <div style="${stripeStyle}"></div>
            <div style="${secLabel}">Foto allegate · ${start+1}–${start+n} di ${photos.length}</div>
            ${rowsHtml}
          </div>
        </div>`;

      photoDiv = makePrintDiv(allPhotosHtml);
      await new Promise(r => setTimeout(r, 120));
      const photoCanvas = await capture(photoDiv);
      addCanvasToPdf(pdf, photoCanvas, true);
      document.body.removeChild(photoDiv);
      photoDiv = null;
    }

    const dt = f.data !== '—' ? f.data.replace(/\//g,'-') : 'data';
    pdf.save(`Verbale_Sopralluogo_${nc}_${dt}.pdf`);
    showToast('✓ PDF scaricato');
  } catch(e) {
    console.error(e);
    showToast('✗ Errore generazione PDF');
  } finally {
    if (mainDiv && mainDiv.parentNode) mainDiv.parentNode.removeChild(mainDiv);
    if (photoDiv && photoDiv.parentNode) photoDiv.parentNode.removeChild(photoDiv);
  }
}

async function generatePdf(){
  await _generatePdfCore(getF(), uploadedPhotos);
}

// Rigenera il PDF a partire da un verbale già archiviato (record Mongo),
// riusando lo stesso motore html2canvas/jsPDF di generatePdf(). Le foto sono
// caricate dagli URL GitHub raw (CORS aperto, come già avviene per le anteprime).
async function generatePdfForRecord(id){
  const v = _verbaliAll.find(x => x._id === id);
  if (!v) { showToast('✗ Verbale non trovato'); return; }
  const fmtIt = iso => iso ? new Date(iso).toLocaleDateString('it-IT') : '—';
  const urls = String(Array.isArray(v.foto_urls) ? v.foto_urls.join(',') : (v.foto_urls || '')).split(',').map(u => u.trim()).filter(Boolean);
  const f = {
    codice_verbale: v.codice_verbale || '—',
    n_cantiere: v.tratta_id || '—',
    data: _soprDateDisplay(v.data_sopralluogo),
    indirizzo: v.comune || '—',
    lotto: v.lotto || '—',
    impresa: v.impresa || '—',
    ruolo: v.referente_retelit || '—',
    redattore: v.referente_impresa || '—',
    n_foto: String(urls.length),
    gravita: _anomaliaStato(v) || '—',
    segnalazione_cliente: _isSegnCliente(v) ? 'SI' : 'NO',
    segnalazione_cliente_note: _isSegnCliente(v) ? (v.segnalazione_cliente_note || '') : '',
    esito_segnalazione: _isSegnCliente(v) ? (v.esito_segnalazione || '') : '',
    subsystem: v.subsystem || '', data_invio_system: v.data_invio_system ? new Date(v.data_invio_system).toLocaleDateString('it-IT') : '',
    metodo_invio: v.metodo_invio || '', rif_system_invio: v.rif_system_invio || '',
    verbale_origine: v.verbale_origine || '',
    verifica_tipo: v.verbale_origine ? _verifRootTipo(v) : '',
    checklist: _ckOf(v),
    segnalazioni: v.segnalazioni || '—',
    azioni: v.azioni_richieste || '—',
    scadenza_azioni: fmtIt(v.scadenza_azioni),
    prossimo_sopr: fmtIt(v.prossimo_sopralluogo),
    note: v.note || '—',
  };
  await _generatePdfCore(f, urls.map(u => ({ dataUrl: u })));
}</script>
<!-- ── TRACKING ACCESSI (sopralluoghi) — usa proxy backend sicuro (no secret in chiaro) ── -->
<script>
(function(){
  const _apiBase = () => (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
  const _sessionToken = () => localStorage.getItem('_enri_session') || '';
  const LOG_BIN_ID   = '69c8fbdced015c742bc8e978';
  const ACCESSI_MAX  = 500;

  const utente = localStorage.getItem('_enri_user');
  const ruolo  = localStorage.getItem('_enri_role') || 'user';
  if (!utente) return;

  let _sessionStart = Date.now();
  let _sessionTs    = null;
  let _logCache     = null;

  async function _proxyGet(binId) {
    const res = await fetch(_apiBase() + '/api/logs/get', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-session-token': _sessionToken() },
      body: JSON.stringify({ binId })
    });
    const json = await res.json();
    return { utenti:  Array.isArray(json.record?.utenti)  ? json.record.utenti  : [],
             accessi: Array.isArray(json.record?.accessi) ? json.record.accessi : [] };
  }

  async function _proxyPut(binId, data, keepalive) {
    return fetch(_apiBase() + '/api/logs/put', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-session-token': _sessionToken() },
      body: JSON.stringify({ binId, data }),
      ...(keepalive ? { keepalive: true } : {})
    });
  }

  async function _getIP() {
    try { const r = await fetch('https://api.ipify.org?format=json', { cache: 'no-store' });
          return (await r.json()).ip || null; } catch(_) { return null; }
  }

  // Log accesso all'apertura
  Promise.all([_proxyGet(LOG_BIN_ID), _getIP()]).then(([data, ip]) => {
    const entry = { ts: new Date().toISOString(), utente, ruolo, ip,
      ua: navigator.userAgent.substring(0, 120),
      durata: 0, lotti: [], nAperture: 0, pagina: 'sopralluoghi' };
    data.accessi.push(entry);
    if (data.accessi.length > ACCESSI_MAX) data.accessi.splice(0, data.accessi.length - ACCESSI_MAX);
    if (!data.utenti.includes(utente)) data.utenti.push(utente);
    _sessionTs = entry.ts;
    _logCache  = data;
    _proxyPut(LOG_BIN_ID, data).catch(() => {});
  }).catch(() => {});

  // beforeunload: aggiorna durata usando cache locale
  window.addEventListener('beforeunload', () => {
    if (!_sessionTs) return;
    const durataMin = Math.round((Date.now() - _sessionStart) / 60000);
    if (_logCache) {
      const entry = _logCache.accessi.find(a => a.ts === _sessionTs);
      if (entry) {
        entry.durata = durataMin;
        _proxyPut(LOG_BIN_ID, _logCache, true);
        return;
      }
    }
    // fallback senza cache
    _proxyGet(LOG_BIN_ID).then(data => {
      const entry = data.accessi.find(a => a.ts === _sessionTs);
      if (!entry) return;
      entry.durata = durataMin;
      _proxyPut(LOG_BIN_ID, data, true);
    }).catch(() => {});
  });
})();
</script>

<script>
// ── Storico verbali ──────────────────────────────────────────────────────────
let _verbaliAll = [];

// data_sopralluogo è ISO (yyyy-mm-dd) sui verbali nuovi, ma i record salvati
// prima del fix erano in formato it-IT (dd/mm/yyyy) — gestiamo entrambi.
function _soprDateISO(str) {
  if (!str) return '';
  str = String(str);
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const m = str.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
}
function _soprDateDisplay(str) {
  const iso = _soprDateISO(str);
  if (!iso) return str || '—';
  const [y,mo,d] = iso.split('-');
  return `${d}/${mo}/${y}`;
}

// ── Esportazione Excel (tutti i verbali, 3 fogli: Verbali / Checklist dettaglio / Non conformità) ──
async function exportVerbaliCsv() {
  const btn = document.getElementById('btnExportCsv');
  const orig = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = 'Esportazione…';
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token   = localStorage.getItem('_enri_session') || '';
    if (!apiBase) throw new Error('API endpoint non configurato');
    if (!token) throw new Error('Sessione scaduta — riaccedi dall\'hub');
    const res = await fetch(apiBase + '/api/sopralluoghi/export.xlsx', {
      headers: { 'x-session-token': token }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const blob = await res.blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sopralluoghi_' + new Date().toISOString().slice(0,10) + '.xlsx';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    showToast('✓ Esportazione avviata');
  } catch(e) {
    showToast('✗ Errore esportazione: ' + e.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = orig;
  }
}

async function loadVerbali() {
  const list = document.getElementById('verbali-list');
  list.innerHTML = '<div style="color:#888;font-size:12px;padding:20px 0;text-align:center">Caricamento…</div>';
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token   = localStorage.getItem('_enri_session') || '';
    const res = await fetch(apiBase + '/api/sopralluoghi', {
      headers: { 'x-session-token': token }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    _verbaliAll = (data.verbali || []).sort((a,b) => b.codice_verbale.localeCompare(a.codice_verbale));
    _populateVerbaliFilterOptions();
    _populateKpis();
    _currentPage = 1;
    applyVerbaliFilters();
    // Deep-link da mappa.html (pozzetto → verbale): apre l'anteprima del verbale richiesto
    const dlV = _DL.get('verbale');
    if (dlV && !window._dlVerbaleDone) {
      window._dlVerbaleDone = true;
      const hit = _verbaliAll.find(x => x._id === dlV || x.codice_verbale === dlV);
      if (hit) _selectVerbale(hit._id);
    }
  } catch(e) {
    list.innerHTML = `<div style="color:#c0392b;font-size:12px;padding:20px 0;text-align:center">Errore: ${e.message}</div>`;
  }
}

// ── KPI ───────────────────────────────────────────────────────────────────
function _populateKpis() {
  const set = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
  const nAp = _kpiFilter('anomalie_aperte').length;
  const n14 = _verbaliAll.filter(_CHIP_PRED.anomalie14).length;
  const nVer = _kpiFilter('verifiche').length;
  const nScad = _verbaliAll.filter(v => { const s = _verifState(v); return s && s.stato === 'scaduta'; }).length;
  const nInc = _verbaliAll.filter(_CHIP_PRED.incompleti).length;
  set('kpi-anomalie',        _kpiFilter('anomalie').length);
  set('kpi-anomalie-aperte', nAp);
  set('kpi-verifiche',       nVer);
  set('kpi-segn-cliente',    _kpiFilter('segncliente').length);
  set('kpi-segn-aperte',     _kpiFilter('segn_aperte').length);
  set('kpi-oggi',            _kpiFilter('oggi').length);
  set('kpi-totale',          _verbaliAll.length);
  const ps = _pozStats();
  set('poz-verificati', ps.verificati); set('poz-anomalie', ps.anomalie); set('poz-totale', ps.totale);
  const tot = _verbaliAll.length, nAn = _kpiFilter('anomalie').length, nOggi = _kpiFilter('oggi').length;
  const pct = (n, d) => d ? Math.round(n * 100 / d) : 0;
  const setBar = (id, w) => { const e = document.getElementById(id); if (e) e.style.width = w + '%'; };
  setBar('kpi-anomalie-bar', pct(nAn, tot));
  set('kpi-sub-anomalie', tot ? pct(nAn, tot) + '% del totale' : '');
  const nSeg = _kpiFilter('segncliente').length, nSegAp = _kpiFilter('segn_aperte').length;
  set('kpi-sub-segn',        nSeg ? nSegAp + ' apert' + (nSegAp === 1 ? 'a' : 'e') : 'Nessuna');
  set('kpi-sub-segn-aperte', nSegAp ? 'da gestire' : 'Nessuna');
  set('kpi-sub-oggi',        tot ? (Math.round(nOggi * 1000 / tot) / 10).toLocaleString('it-IT') + '% del totale' : '');
  const nCompl = tot - _verbaliAll.filter(_CHIP_PRED.incompleti).length;
  setBar('kpi-totale-bar', pct(nCompl, tot));
  set('kpi-sub-totale', tot ? pct(nCompl, tot) + '% checklist complete' : '');
  set('kpi-sub-anomalie-aperte', n14 ? `↑ ${n14} da >14 giorni` : '');
  set('kpi-sub-verifiche',       nScad ? `↑ ${nScad} scadute` : '');
  const now = new Date();
  set('lastUpd', 'Ultimo aggiornamento: ' + now.toLocaleDateString('it-IT') + ' ' + now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }));

  _renderChips();
  _renderWidgets();
}

function _renderWidgets() {
  const el = document.getElementById('widgetsRow'); if (!el) return;
  // 1) Anomalie aperte per anzianità
  const open = _verbaliAll.filter(_isAnomaliaAperta);
  const b = [0, 0, 0];
  open.forEach(v => { const g = _giorniDa(v); if (g === null) return; b[g <= 7 ? 0 : (g <= 14 ? 1 : 2)]++; });
  const mx = Math.max(1, ...b);
  const col = (n, l, c, k) => `<div class="w-col ${c}" ${k ? `style="cursor:pointer" onclick="setChip('${k}')"` : ''}><div class="w-bar" style="height:${Math.max(3, Math.round(n * 20 / mx))}px"></div><b>${n}</b><small>${l}</small></div>`;
  const w1 = `<div class="w-card"><div class="w-head"><div class="w-hico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="20" x2="6" y2="12"/><line x1="12" y1="20" x2="12" y2="5"/><line x1="18" y1="20" x2="18" y2="9"/></svg></div><div class="w-title">Anomalie aperte per anzianità</div><button class="w-chev" onclick="setChip('anomalie_aperte')" title="Apri">›</button></div>
    <div class="w-aging"><div class="w-total"><b>${open.length}</b><small>Totale</small></div>${col(b[0], '0-7 giorni', 'ok')}${col(b[1], '8-14 giorni', 'amber')}${col(b[2], '>14 giorni', 'red', 'anomalie14')}</div></div>`;
  // 2) Stato checklist (ultimi 30 giorni)
  const rec = _verbaliAll.filter(v => { const g = _giorniDa(v); return g !== null && g >= 0 && g <= 30; });
  let w2;
  if (!rec.length) w2 = `<div class="w-card"><div class="w-head"><div class="w-hico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg></div><div class="w-title">Stato checklist (ultimi 30 giorni)</div><button class="w-chev" onclick="setChip('incompleti')" title="Apri">›</button></div><div class="w-empty">Nessun verbale negli ultimi 30 giorni</div></div>`;
  else {
    const nA = rec.filter(_isAnomalia).length;
    const nD = rec.filter(v => !_isAnomalia(v) && _isIncompleto(v)).length;
    const nC = rec.length - nA - nD;
    const p = n => Math.round(n * 100 / rec.length);
    const pc = p(nC), pa = p(nA), pd = Math.max(0, 100 - pc - pa);
    w2 = `<div class="w-card"><div class="w-head"><div class="w-hico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg></div><div class="w-title">Stato checklist (ultimi 30 giorni)</div><button class="w-chev" onclick="setChip('incompleti')" title="Apri">›</button></div><div class="w-donut-row">
      <div class="w-donut" style="background:conic-gradient(#1E9E6A 0 ${pc}%,#C0392B ${pc}% ${pc + pa}%,#D08A1A ${pc + pa}% 100%)"><div class="w-donut-c"><b>${pc}%</b><small>Complete</small></div></div>
      <div class="w-leg"><div><i style="background:#1E9E6A"></i>Completate<b>${pc}%</b></div><div><i style="background:#C0392B"></i>Con anomalie<b>${pa}%</b></div><div><i style="background:#D08A1A"></i>Da verificare<b>${pd}%</b></div></div></div></div>`;
  }
  el.innerHTML = w1 + w2;
}

// ── Filtri (impresa/lotto/comune/stato/mese) ─────────────────────────────────
function _populateVerbaliFilterOptions() {
  const fill = (id, values, placeholder) => {
    const sel = document.getElementById(id);
    const current = sel.value;
    sel.innerHTML = `<option value="">${placeholder}</option>` +
      values.map(v => `<option value="${v}">${v}</option>`).join('');
    if (values.includes(current)) sel.value = current;
  };
  const distinct = key => [...new Set(_verbaliAll.map(v => (v[key] || '').trim()).filter(Boolean))].sort();
  fill('filtro-impresa', distinct('impresa'), 'Tutte le imprese');
  fill('filtro-lotto',   distinct('lotto'),   'Tutti i lotti');
  fill('filtro-comune',  distinct('comune'),  'Tutti i comuni');

  const mesiIt = ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'];
  const mesi = [...new Set(_verbaliAll.map(v => _soprDateISO(v.data_sopralluogo).slice(0,7)).filter(m => /^\d{4}-\d{2}$/.test(m)))]
    .sort().reverse();
  const selMese = document.getElementById('filtro-mese');
  const currentMese = selMese.value;
  selMese.innerHTML = '<option value="">Tutti</option>' +
    mesi.map(m => `<option value="${m}">${mesiIt[+m.slice(5,7)-1]} ${m.slice(0,4)}</option>`).join('');
  if (mesi.includes(currentMese)) selMese.value = currentMese;
}

let _currentPage = 1;
const _PAGE_SIZE = 10;

function applyVerbaliFilters() {
  _updateFiltriBadge();
  const q       = (document.getElementById('verbali-search')?.value || '').toLowerCase().trim();
  const impresa = document.getElementById('filtro-impresa')?.value || '';
  const lotto   = document.getElementById('filtro-lotto')?.value || '';
  const comune  = document.getElementById('filtro-comune')?.value || '';
  const stato   = document.getElementById('filtro-stato')?.value || '';
  const mese    = document.getElementById('filtro-mese')?.value || '';
  const segnCli = document.getElementById('filtro-segn-cliente')?.value || '';
  const fNc     = document.getElementById('filtro-nc')?.value || '';
  const fVer    = document.getElementById('filtro-verifica')?.value || '';

  const rows = _verbaliAll.filter(v => {
    if (_chip && _CHIP_PRED[_chip] && !_CHIP_PRED[_chip](v)) return false;
    if (impresa && v.impresa !== impresa) return false;
    if (lotto && v.lotto !== lotto) return false;
    if (comune && v.comune !== comune) return false;
    if (stato === 'anom' ? !_isAnomalia(v) : (stato && _anomaliaStato(v) !== stato)) return false;
    if (mese && _soprDateISO(v.data_sopralluogo).slice(0,7) !== mese) return false;
    if (segnCli === 'si' && !_isSegnCliente(v)) return false;
    if (segnCli === 'no' && _isSegnCliente(v)) return false;
    if (fVer) {
      const vs = _verifState(v);
      if (fVer === 'da_fare' && !(vs && (vs.stato === 'aperta' || vs.stato === 'scaduta'))) return false;
      if (fVer === 'figli' && !v.verbale_origine) return false;
      if (['scaduta','risolto','non_risolto'].includes(fVer) && !(vs && vs.stato === fVer)) return false;
    }
    if (fNc) {
      const cs = _ckStatsOf(v);
      if (fNc === 'nc' && cs.nc === 0) return false;
      if (fNc === 'ok' && cs.nc > 0) return false;
      if (fNc === 'incompleta' && cs.compilati >= cs.tot) return false;
    }
    if (q && ![v.codice_verbale, v.tratta_id, v.lotto, v.impresa, v.data_sopralluogo, v.comune, v.segnalazioni, v.azioni_richieste, v.segnalazione_cliente_note, v.verbale_origine]
              .join(' ').toLowerCase().includes(q)) return false;
    return true;
  });

  _currentPage = Math.min(_currentPage, Math.max(1, Math.ceil(rows.length / _PAGE_SIZE)));
  _renderVerbaliList(rows);
}

function filterVerbali(q) { applyVerbaliFilters(); }

function _isSegnCliente(v) {
  const x = v && v.segnalazione_cliente;
  return x === true || x === 'SI' || x === 'si' || x === 'true' || x === 1 || x === '1';
}

function _ckChip(v) {
  const st = _ckStatsOf(v);
  if (st.nc > 0) return `<span class="ck-chip nc">${st.nc} NC</span>`;
  if (st.compilati === 0) return '<span class="ck-chip todo">checklist vuota</span>';
  if (st.compilati < st.tot) return `<span class="ck-chip todo">${st.compilati}/${st.tot}</span>`;
  return '<span class="ck-chip ok">checklist OK</span>';
}

function _esitoPill(v) {
  const a = _anomaliaStato(v), vs = _verifState(v);
  if (_isAnomalia(v) && vs && vs.stato === 'risolto') return '<span class="es-pill green">Risolta</span>';
  if (a === 'Anomalia critica' || a === 'Anomalia alta' || a === 'Anomalia media') return '<span class="es-pill red">Con anomalia</span>';
  if (_isVerifDaFare(v)) return '<span class="es-pill amber">Da verificare</span>';
  if (a === 'Nessuna anomalia') return '<span class="es-pill green">OK</span>';
  return '<span class="es-pill grey">Da compilare</span>';
}

function _statoChip(esito) {
  if (esito === 'Anomalia critica' || esito === 'Anomalia alta' || esito === 'Anomalia media') return '<span class="stato-chip err">Con anomalia</span>';
  if (esito === 'Nessuna anomalia') return '<span class="stato-chip ok">Nessuna anomalia</span>';
  return '';
}

function _sysMancano(v) { return !(v.subsystem && v.data_invio_system && v.metodo_invio && v.rif_system_invio); }
function _sysMancaChip(v) { return _sysMancano(v) ? '<span class="ck-chip nc" title="Segnalazione al System incompleta">Dati System mancanti</span>' : ''; }

function _renderVerbaliList(rows) {
  const list = document.getElementById('verbali-list');
  const ac = document.getElementById('archCount'); if (ac) ac.textContent = rows.length + ' verbali trovati';
  _renderTableHead();
  if (!rows.length) {
    list.innerHTML = '<div style="color:#888;font-size:12px;padding:20px 0;text-align:center">Nessun verbale trovato</div>';
    document.getElementById('verbali-pagination').innerHTML = '';
    return;
  }

  const totalPages = Math.max(1, Math.ceil(rows.length / _PAGE_SIZE));
  _currentPage = Math.min(Math.max(1, _currentPage), totalPages);
  const pageRows = rows.slice((_currentPage - 1) * _PAGE_SIZE, _currentPage * _PAGE_SIZE);

  list.innerHTML = pageRows.map(v => `
    <div data-id="${v._id}" style="grid-template-columns:${_gridCols()};${_gridMinWidth() ? 'min-width:'+_gridMinWidth()+';' : ''}" class="verbale-row${v._id === _selectedVerbaleId ? ' is-selected' : ''}${_isSegnCliente(v) ? ' has-segn' : ''}${v.verbale_origine ? ' is-verifica' : ''}">
      <span class="vr-codice">${v.codice_verbale}${_verifLinkHtml(v)}</span>
      <span class="vr-data">${_soprDateDisplay(v.data_sopralluogo)}</span>
      <span class="vr-comune" title="${escA(v.comune || '')}">${v.comune || '—'}<small>${v.tratta_id || '—'}</small></span>
      <span>${v.lotto || '—'}</span>
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${escA(v.impresa || '')}">${v.impresa || '—'}</span>
      <span>${_esitoPill(v)}${_sysMancaChip(v)}</span>
      <span class="c"><span class="num-pill ${_ckStatsOf(v).nc ? (_isAnomaliaAperta(v) ? 'red' : '') : ''}">${_ckStatsOf(v).nc}</span></span>
      <span class="c"><span class="num-pill ${_isVerifDaFare(v) ? 'amber' : ''}">${_isVerifDaFare(v) ? _ckStatsOf(v).nc : 0}</span></span>
      <span class="c">${_isSegnCliente(v) ? `<span class="cli-link ${_isSegnAperta(v) ? 'open' : ''}">Cliente</span>` : '<span class="muted-d">–</span>'}</span>
      <span class="c">${(() => { const g = _giorniApertura(v); return g === null ? '<span class="muted-d">–</span>' : `<span class="gg ${g > 14 ? 'red' : (g > 7 ? 'amber' : '')}">${g} gg</span>`; })()}</span>
      <span class="vr-actions">
        <button title="Scarica PDF" onclick="event.stopPropagation();generatePdfForRecord('${v._id}')">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </button>
      </span>
    </div>`).join('');

  list.querySelectorAll('.verbale-row').forEach(row => {
    row.addEventListener('click', () => _selectVerbale(row.dataset.id));
  });

  // Paginazione
  const pag = document.getElementById('verbali-pagination');
  const info = `<span class="pg-info">Mostra ${pageRows.length} di ${rows.length} risultati</span>`;
  if (totalPages <= 1) { pag.innerHTML = info; return; }
  let html = `<button ${_currentPage===1?'disabled':''} onclick="_goToPage(${_currentPage-1})">&lsaquo;</button>`;
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - _currentPage) <= 1) {
      html += `<button class="${p===_currentPage?'active':''}" onclick="_goToPage(${p})">${p}</button>`;
    } else if (p === 2 || p === totalPages - 1) {
      html += `<span style="padding:0 2px;color:var(--muted2);font-size:11px">…</span>`;
    }
  }
  html += `<button ${_currentPage===totalPages?'disabled':''} onclick="_goToPage(${_currentPage+1})">&rsaquo;</button>`;
  pag.innerHTML = info + '<span class="pg-btns">' + html + '</span>';
}

function _goToPage(p) { _currentPage = p; applyVerbaliFilters(); }

// ── Anteprima inline (colonna destra, sotto l'archivio) ──────────────────────
let _selectedVerbaleId = null;

function _selectVerbale(id) {
  _selectedVerbaleId = id;
  const v = _verbaliAll.find(x => x._id === id);
  document.querySelectorAll('.verbale-row').forEach(r => r.classList.toggle('is-selected', r.dataset.id === id));
  if (!v) return;
  try { _renderPreview(v); }
  catch (e) {
    console.error('Anteprima verbale:', e);
    document.getElementById('preview-body').outerHTML = `<div id="preview-body" class="preview-empty" style="color:var(--err)">Impossibile mostrare ${esc(String(v.codice_verbale || ''))}: ${esc(String(e.message || e))}</div>`;
  }
  _revealPreview();
}

// Con il form "Nuovo verbale" aperto l'anteprima va sotto la tabella (fuori schermo): portala in vista.
function _revealPreview() {
  const c = document.getElementById('preview-card');
  if (!c || !c.scrollIntoView) return;
  const r = c.getBoundingClientRect();
  if (r.top > window.innerHeight * 0.7 || r.bottom < 100) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function _renderPreview(v) {
  const isAdmin = ['admin', 'admin2'].includes((localStorage.getItem('_enri_role') || '').toLowerCase());
  const urls = String(Array.isArray(v.foto_urls) ? v.foto_urls.join(',') : (v.foto_urls || '')).split(',').map(u => u.trim()).filter(Boolean);
  const segn = _isSegnCliente(v);
  const _d = d => d ? new Date(d).toLocaleDateString('it-IT') : '';
  // [label, valore, opzionale]: i campi base si vedono sempre ("—" se vuoti), quelli opzionali solo se valorizzati
  const campi = [
    ['Data sopralluogo', _soprDateDisplay(v.data_sopralluogo)],
    ['N° Cantiere', v.tratta_id],
    ['Lotto', v.lotto],
    ['Comune / Località', [v.comune, v.localita].filter(Boolean).join(' — ')],
    ['Pozzetto', v.pozzetto, true],
    ['Coordinate pozzetto verificato', (typeof v.pozzetto_lat === 'number' && typeof v.pozzetto_lng === 'number') ? v.pozzetto_lat.toFixed(6) + ', ' + v.pozzetto_lng.toFixed(6) + (v.pozzetto_coord_modificate ? ' (modificate rispetto all\'archivio)' : '') : '', true],
    ['Impresa esecutrice', v.impresa],
    ['Ruolo redattore', v.referente_retelit],
    ['Redatto da', v.referente_impresa],
    ['Gravità / Esito', _anomaliaStato(v) || (_ckStatsOf(v).compilati ? '' : 'Checklist non compilata')],
    ['Segnalazione cliente', segn ? 'SÌ' : 'NO'],
    ['Esito verifica segnalazione', segn ? (({confermata:'Confermata',non_confermata:'Non confermata'})[v.esito_segnalazione] || 'Da valutare') : '', true],
    ['Note segnalazione cliente', segn ? v.segnalazione_cliente_note : '', true],
    ['N° Foto allegate', String(urls.length)],
    ['SubSystem', v.subsystem],
    ['Data invio segnalazione al System', _d(v.data_invio_system)],
    ['Metodo di invio', v.metodo_invio],
    ['Riferimento System invio', v.rif_system_invio],
    ['Segnalazioni', v.segnalazioni, true], ['Azioni richieste', v.azioni_richieste, true],
    ['Scadenza azioni', _d(v.scadenza_azioni), true],
    ['Prossimo sopralluogo', _d(v.prossimo_sopralluogo), true],
    ['Note', v.note, true],
  ].map(([l, val, opt]) => [l, String(val ?? '').trim(), opt])
   .filter(([, val, opt]) => !opt || val)
   .map(([l, val]) => [l, esc(val) || '—']);
  const st = _ckStatsOf(v), nNc = st.nc, gg = _giorniApertura(v);
  const tabs = [['dett', 'Dettagli'], ['check', 'Checklist'], ['anom', 'Anomalie' + (nNc ? ` (${nNc})` : '')], ['foto', 'Foto' + (urls.length ? ` (${urls.length})` : '')]];
  let pane = '';
  if (_pvTab === 'check') {
    const pct = st.tot ? Math.round(st.compilati * 100 / st.tot) : 0;
    pane = `<div class="pv-sec">Checklist</div><div class="pv-prog">${st.compilati} / ${st.tot} completate</div>
      <div class="pv-bar"><i style="width:${pct}%"></i></div>${_pvAreasHtml(v)}${_ckPreviewHtml(v)}`;
  } else if (_pvTab === 'anom') {
    const ncs = _ckAllItems(v).filter(x => x.e === 'NC');
    pane = `<div class="pv-sec">Anomalie</div>` + (ncs.length ? ncs.map(_pvCkItemHtml).join('') : '<div class="preview-empty">Nessuna non conformità rilevata.</div>');
  } else if (_pvTab === 'foto') {
    pane = `<div class="pv-sec">Foto allegate</div>` + (urls.length
      ? `<div class="preview-photos pv-photos">${urls.map(u => `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" loading="lazy"></a>`).join('')}</div>`
      : '<div class="preview-empty">Nessuna foto allegata.</div>');
  } else {
    pane = `<div class="pv-sec">Informazioni generali</div>
      <div class="pv-kv"><span>Stato</span><span>${_esitoPill(v)}</span></div>
      ${gg !== null ? `<div class="pv-kv"><span>Giorni apertura</span><span><b class="gg ${gg > 14 ? 'red' : (gg > 7 ? 'amber' : '')}">${gg} gg</b></span></div>` : ''}
      ${campi.map(([label, val]) => `<div class="pv-kv"><span>${label}</span><span>${val}</span></div>`).join('')}
      ${_verifPreviewHtml(v)}`;
  }

  document.getElementById('preview-body').outerHTML = `
    <div id="preview-body">
      <div class="pv-head"><span class="pv-code">${v.codice_verbale}</span><button class="pv-x" title="Chiudi" onclick="_closePreview()">✕</button></div>
      <div class="pv-meta">${v.created_at ? new Date(v.created_at).toLocaleString('it-IT') : ''}</div>
      <div class="pv-btns">
        <button onclick="openSysModal('${v._id}')" style="background:none;border:1px solid var(--accent);color:var(--accent);border-radius:6px;font-size:10.5px;padding:3px 8px;cursor:pointer">${_sysMancano(v) ? 'Completa dati System' : 'Modifica dati System/Cliente'}</button>
        ${isAdmin ? `<button onclick="openEditModal('${v._id}')" style="background:none;border:1px solid var(--accent);color:var(--accent);border-radius:6px;font-size:10.5px;padding:3px 8px;cursor:pointer">Modifica</button>` : ''}
        ${isAdmin ? `<button onclick="deleteVerbale('${v._id}')" style="background:none;border:1px solid #ef4444;color:#ef4444;border-radius:6px;font-size:10.5px;padding:3px 8px;cursor:pointer">Elimina</button>` : ''}
      </div>
      <div class="pv-tabs">${tabs.map(([k, l]) => `<button class="pv-tab ${_pvTab === k ? 'on' : ''}" onclick="_setPvTab('${k}')">${l}</button>`).join('')}</div>
      ${pane}
    </div>`;
}

let _pvTab = 'dett';
function _setPvTab(t) { _pvTab = t; if (_selectedVerbaleId) _selectVerbale(_selectedVerbaleId); }   // passa da _selectVerbale: errori mostrati nel pannello
function _closePreview() {
  _selectedVerbaleId = null;
  document.querySelectorAll('.verbale-row.is-selected').forEach(r => r.classList.remove('is-selected'));
  document.getElementById('preview-body').outerHTML = '<div id="preview-body" class="preview-empty">Seleziona un verbale dall\'archivio per vederne il dettaglio.</div>';
}
function _pvAreasHtml(v) {
  let h = '';
  CK_CATS.forEach(k => _ckAreas(k).forEach(a => {
    const x = _ckAreaStat(v, k, a.ids);
    if (!x.comp) return;
    const cls = x.nc ? 'nc' : (x.comp < x.tot ? 'part' : '');
    h += `<div class="pv-area ${x.nc ? 'nc' : ''}"><span class="pv-ico ${cls}">${x.nc ? '!' : (x.comp < x.tot ? '·' : '✓')}</span><span>${esc(a.area)}<small>${esc(CHECKLIST_DEF[k].label)}</small></span><span class="pv-area-r">${x.nc ? x.nc + (x.nc === 1 ? ' anomalia' : ' anomalie') : x.comp + '/' + x.tot}</span></div>`;
  }));
  return h;
}
function _pvCkItemHtml(x) {
  return `
        <div class="pv-ck-item">
          <span class="ck-id">${x.id}</span>
          <span>${esc(x.t)}${x.segnCliente ? '<span class="ck-chip todo">CLIENTE</span>' : ''}<br><small style="color:var(--muted)">${esc(x.area || '')}${x.rif ? ' · ' + esc(x.rif) : ''}</small></span>
          <span class="ck-chip ${x.e === 'NC' ? 'nc' : (x.e === 'C' ? 'ok' : 'todo')}">${x.e === 'NC' ? 'NC' : (x.e === 'C' ? 'Conforme' : (x.e === 'NA' ? 'N.A.' : '—'))}</span>
          ${(x.rilievo || x.azione || x.resp || x.scad || x.nota || x.dim) ? `<div class="pv-ck-nc" style="${x.e === 'NC' ? '' : 'color:var(--text2)'}">
            ${x.dim ? '<b>Dimensione:</b> '+esc(x.dim)+'<br>' : ''}
            ${x.rilievo ? '<b>Rilievo:</b> '+esc(x.rilievo)+'<br>' : ''}
            ${x.azione ? '<b>Azione:</b> '+esc(x.azione)+'<br>' : ''}
            ${x.resp ? '<b>Responsabile:</b> '+esc(x.resp)+' ' : ''}
            ${x.scad ? '<b>Scadenza:</b> '+_soprDateDisplay(x.scad) : ''}
            ${x.nota ? '<br><b>Nota:</b> '+esc(x.nota) : ''}
          </div>` : ''}
        </div>`;
}

function _ckPdfHtml(ck) {
  if (!ck) return '';
  const cardStyle = 'background:#fff;border:1px solid #DFE4EB;border-radius:14px;padding:16px 20px 14px 24px;position:relative;margin-bottom:14px;';
  const secLabel = 'font-family:"JetBrains Mono",monospace;font-size:8px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#1A7D99;margin-bottom:10px;';
  let any = false, blocks = '';
  CK_CATS.forEach(k => {
    const map = ck[k] || {};
    const rows = CHECKLIST_DEF[k].items.filter(it => map[it.id] && (map[it.id].e || map[it.id].nota || map[it.id].dim));
    if (!rows.length) return;
    any = true;
    const tr = rows.map((it, i) => {
      const st = map[it.id];
      const col = st.e === 'NC' ? '#C0392B' : (st.e === 'C' ? '#1E8E4E' : '#7A8598');
      let det = '';
      if (st.e === 'NC' && (st.rilievo || st.azione || st.resp || st.scad)) {
        det += `<div style="font-size:8.5px;color:#C0392B;margin-top:3px;line-height:1.45;">
             ${st.rilievo ? '<b>Rilievo:</b> ' + esc(st.rilievo) + '<br>' : ''}
             ${st.azione ? '<b>Azione:</b> ' + esc(st.azione) + '<br>' : ''}
             ${st.resp ? '<b>Resp.:</b> ' + esc(st.resp) + ' ' : ''}
             ${st.scad ? '<b>Scad.:</b> ' + _soprDateDisplay(st.scad) : ''}
           </div>`;
      }
      if (st.dim) det += `<div style="font-size:8.5px;color:#363D48;margin-top:3px;line-height:1.45;"><b>Dimensione:</b> ${esc(st.dim)}</div>`;
      if (st.nota) det += `<div style="font-size:8.5px;color:#363D48;margin-top:3px;line-height:1.45;"><b>Nota:</b> ${esc(st.nota)}</div>`;
      return `<tr style="background:${i%2===0?'#F2F5F9':'#ffffff'}">
        <td style="padding:4px 8px;font-size:8.5px;font-family:'JetBrains Mono',monospace;font-weight:700;color:#1A7D99;border:1px solid #DFE4EB;white-space:nowrap;vertical-align:top;">${it.id}</td>
        <td style="padding:4px 8px;font-size:9px;color:#363D48;border:1px solid #DFE4EB;">${esc(it.t)}${det}</td>
        <td style="padding:4px 8px;font-size:8.5px;font-weight:700;color:${col};border:1px solid #DFE4EB;white-space:nowrap;vertical-align:top;">${CK_ESITI[st.e] || st.e}</td>
      </tr>`;
    }).join('');
    const nNc = rows.filter(it => map[it.id].e === 'NC').length;
    blocks += `<div style="${cardStyle}">
      <div style="position:absolute;top:0;left:0;bottom:0;width:3px;border-radius:14px 0 0 14px;background:linear-gradient(180deg,${nNc?'#C0392B,#C0392B99':'#1A7D99,#41BBD9'});"></div>
      <div style="${secLabel}">Checklist ${CHECKLIST_DEF[k].label} — ${rows.length}/${CHECKLIST_DEF[k].items.length} verificati · ${nNc} non conformità</div>
      <table style="width:100%;border-collapse:collapse;">${tr}</table>
    </div>`;
  });
  if (ck.note_generali) {
    any = true;
    blocks += `<div style="${cardStyle}">
      <div style="${secLabel}">Note generali checklist</div>
      <div style="font-size:9px;color:#363D48;line-height:1.5;white-space:pre-wrap;">${esc(ck.note_generali)}</div>
    </div>`;
  }
  return any ? blocks : '';
}

function _ckPreviewHtml(v) {
  const st = _ckStatsOf(v);
  if (!st.compilati) return '<div style="margin-top:10px;font-size:11.5px;color:var(--muted)">Checklist non compilata.</div>';
  const nc = _ckNcList(v);
  return `
    <div style="margin-top:12px">
      <div class="archive-title" style="margin-bottom:6px">Checklist DL
        <span class="ck-chip ${nc.length?'nc':'ok'}">${st.compilati}/${st.tot} compilati · ${st.nc} NC</span>
      </div>
      <div style="font-size:11.5px;color:var(--muted);margin-bottom:6px">
        Conformi ${st.c} · Non conformi ${st.nc} · N.A. ${st.na} · Da verificare ${st.tot - st.compilati}
      </div>
      ${nc.length ? '' : '<div style="font-size:11.5px;color:var(--ok);font-weight:600;margin-bottom:4px">Nessuna non conformità rilevata.</div>'}
      ${_ckAllItems(v).map(_pvCkItemHtml).join('')}
      ${_ckOf(v).note_generali ? `
      <div style="margin-top:10px;font-size:11px;font-weight:700;color:var(--accent)">Note generali checklist</div>
      <div style="font-size:11.5px;color:var(--text2);white-space:pre-wrap;">${esc(_ckOf(v).note_generali)}</div>` : ''}
    </div>`;
}

async function deleteVerbale(id, cascade) {
  if (!cascade && !confirm('Eliminare definitivamente questo verbale?\n(Le issue già generate nel registro non vengono eliminate.)')) return;
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token   = localStorage.getItem('_enri_session') || '';
    const res = await fetch(apiBase + '/api/sopralluoghi/' + id + (cascade ? '?cascade=true' : ''), {
      method: 'DELETE', headers: { 'x-session-token': token }
    });
    if (res.status === 409) {
      let det = ''; try { det = (await res.json()).detail || ''; } catch(_) {}
      if (confirm(det)) return deleteVerbale(id, true);
      return;
    }
    if (!res.ok) { let det = ''; try { det = (await res.json()).detail || ''; } catch(_) {} throw new Error(det || ('HTTP ' + res.status)); }
    const r = await res.json();
    _selectedVerbaleId = null;
    document.getElementById('preview-body').outerHTML = '<div id="preview-body" class="preview-empty">Seleziona un verbale dall\'archivio per vederne l\'anteprima.</div>';
    await loadVerbali();
    showToast('✓ Eliminato' + (r.issues_collegate ? ' · ' + r.issues_collegate + ' issue collegate restano nel registro' : ''));
  } catch(e) {
    alert('Errore eliminazione: ' + e.message);
  }
}


// ══ CHECKLIST DL (Qualità + Sicurezza) ═══════════════════════════════════════
const CHECKLIST_DEF = {
  qualita: { label: 'Qualità', items: [{"id": "PRE-01", "area": "Verifiche preliminari", "t": "Autorizzazione valida e disponibile per il tratto in lavorazione", "rif": "Cap. 5"},
    {"id": "PRE-02", "area": "Verifiche preliminari", "t": "Tracciato conforme al progetto autorizzato; eventuali varianti approvate", "rif": "Cap. 5"},
    {"id": "PRE-03", "area": "Verifiche preliminari", "t": "Tracciato su suolo pubblico o diritto di passaggio pubblico", "rif": "Cap. 5.7"},
    {"id": "PRE-04", "area": "Verifiche preliminari", "t": "Impresa esecutrice e subappaltatori preventivamente autorizzati", "rif": "Cap. 9.2"},
    {"id": "PRE-05", "area": "Verifiche preliminari", "t": "Prescrizioni degli enti recepite nelle lavorazioni", "rif": "Cap. 5.5"},
    {"id": "INF-01", "area": "Infrastruttura", "t": "Pacco Tubi 1 conforme: 2 monotubi vuoti Ø63 mm e 1 bundle con 7 minitubi 16/13,5 mm", "rif": "Cap. 6.1"},
    {"id": "INF-02", "area": "Infrastruttura", "t": "Pacco Tubi 2 conforme: 1 bundle Ø63 mm con 9 minitubi 14/12 mm, salvo tratte Lotto 2", "rif": "Cap. 6.1"},
    {"id": "INF-03", "area": "Infrastruttura", "t": "Pacchi tubi separati con pozzetti dedicati", "rif": "Cap. 6.1"},
    {"id": "INF-04", "area": "Infrastruttura", "t": "Tubi e microdotti integri, puliti e privi di deformazioni o ostruzioni", "rif": "Cap. 7"},
    {"id": "INF-05", "area": "Infrastruttura", "t": "Cordino di tiro presente nei tubi Ø63 mm vuoti", "rif": "Cap. 6.4"},
    {"id": "INF-06", "area": "Infrastruttura", "t": "Tappi idonei presenti su tubi e microdotti nei pozzetti", "rif": "Cap. 6.4"},
    {"id": "DIV-01", "area": "Diversificazione", "t": "Separazione fisica minima di 8 m tra percorsi dello stesso cluster", "rif": "Cap. 6.3"},
    {"id": "POZ-01", "area": "Pozzetti", "t": "Distanza media circa 475 m e passo massimo 500 m", "rif": "Cap. 6.2"},
    {"id": "POZ-02", "area": "Pozzetti", "t": "Pozzetti presenti agli incroci con curva ≥45°", "rif": "Cap. 6.2"},
    {"id": "POZ-03A", "area": "Pozzetti", "t": "Pozzetto Cliente: dimensione conforme come da contratto", "rif": "Cap. 6.2", "dim": ["125 × 80 × 133 cm · luce interna 120 × 60 × 123 cm", "224 × 124 cm · interna 200 × 100 × 150 cm"]},
    {"id": "POZ-03B", "area": "Pozzetti", "t": "Pozzetto Retelit: dimensione conforme come da contratto", "rif": "Cap. 6.2", "dim": ["125 × 80 × 133 cm · luce interna 120 × 60 × 123 cm", "90 × 70 × 133 cm · luce interna 90 × 70 × 123 cm"]},
    {"id": "POZ-04", "area": "Pozzetti", "t": "Pozzetti 224 × 124 cm · interna 200 × 100 × 150 cm fronte Data Center e nelle interconnessioni, ove previsti", "rif": "Cap. 6.2"},
    {"id": "POZ-05", "area": "Pozzetti", "t": "Foro di drenaggio vicino al centro", "rif": "Cap. 6.2"},
    {"id": "POZ-06", "area": "Pozzetti", "t": "Chiusino in ghisa, dimensionato e con logo Retelit", "rif": "Cap. 6.2"},
    {"id": "POZ-07", "area": "Pozzetti", "t": "Pozzetto pulito, accessibile e adeguato", "rif": "Cap. 6.2"},
    {"id": "MIC-01", "area": "Microdotti e giunzioni", "t": "Colori distinti e continuità cromatica nelle giunzioni", "rif": "Cap. 6.4"},
    {"id": "MIC-02", "area": "Microdotti e giunzioni", "t": "Microdotti tagliati a 600 mm dall’ingresso del pozzetto", "rif": "Cap. 6.4"},
    {"id": "MIC-03", "area": "Microdotti e giunzioni", "t": "Coupler e tappi approvati con tenuta ermetica", "rif": "Cap. 6.4"},
    {"id": "MIC-04", "area": "Microdotti e giunzioni", "t": "Coupler non sepolti in incroci, ponti o aree difficili", "rif": "Cap. 6.4"},
    {"id": "MIC-05", "area": "Microdotti e giunzioni", "t": "Giunzioni incapsulate e sigillate ai due estremi", "rif": "Cap. 6.4"},
    {"id": "MIC-06", "area": "Microdotti e giunzioni", "t": "Buca riempita con materiale vagliato e microdotti sostenuti", "rif": "Cap. 6.4"},
    {"id": "MIC-07", "area": "Microdotti e giunzioni", "t": "Ball Marker sui giunti a profondità ≤1 m", "rif": "Cap. 6.4"},
    {"id": "COL-01", "area": "Codifica cromatica", "t": "Tubi RDS identificati in blu", "rif": "Cap. 6.5.1"},
    {"id": "COL-02", "area": "Codifica cromatica", "t": "Tubi Cliente identificati in rosso, giallo e verde", "rif": "Cap. 6.5.1"},
    {"id": "COL-03", "area": "Codifica cromatica", "t": "Marcatura visibile, continua e resistente", "rif": "Cap. 6.5.2"}] },
  sicurezza: { label: 'Sicurezza', items: [{"id": "SIC-01", "area": "Autorizzazioni personale", "t": "Presenza in cantiere di personale autorizzato"},
    {"id": "SIC-02", "area": "Autorizzazioni personale", "t": "Presenza dei tesserini identificativi"},
    {"id": "SIC-03", "area": "Documentazione sicurezza", "t": "Presenza di POS, PSC, eventuale PIMUS, notifica preliminare aggiornata e piano di emergenza"},
    {"id": "SIC-04", "area": "Programmazione lavori", "t": "Rispetto del programma lavori settimanale"},
    {"id": "SIC-05", "area": "Programmazione lavori", "t": "Presenza del preposto indicato dall’impresa"},
    {"id": "SIC-06", "area": "DPI", "t": "Presenza e corretto utilizzo dei DPI previsti dal POS e formazione specifica"},
    {"id": "SIC-07", "area": "Macchine e attrezzature", "t": "Utilizzo corretto delle attrezzature rispetto al POS e formazione richiesta"},
    {"id": "SIC-08", "area": "Macchine e attrezzature", "t": "Documentazione sicurezza e libretti uso/manutenzione disponibili"},
    {"id": "SIC-09", "area": "Macchine e attrezzature", "t": "Fasce di sollevamento idonee e prive di usura"},
    {"id": "SIC-10", "area": "Macchine e attrezzature", "t": "Specchietti retrovisori e cicalino funzionanti"},
    {"id": "SIC-11", "area": "Stoccaggio materiali", "t": "Bombole identificate, separate, verticali e distinte tra piene e vuote"},
    {"id": "SIC-12", "area": "Stoccaggio materiali", "t": "Materiali stoccati in modo idoneo e stabile"},
    {"id": "SIC-13", "area": "Protezione scavi", "t": "Protezioni contro il rischio di seppellimento"},
    {"id": "SIC-14", "area": "Lavori in quota", "t": "Protezioni collettive contro le cadute dall’alto"},
    {"id": "SIC-15", "area": "Cadute sotto 2 m", "t": "Protezioni contro le cadute, anche negli scavi"},
    {"id": "SIC-16", "area": "Caduta materiali", "t": "Protezioni contro la caduta di materiali"},
    {"id": "SIC-17", "area": "Viabilità e pulizia", "t": "Pulizia della sede stradale adiacente"},
    {"id": "SIC-18", "area": "Viabilità e pulizia", "t": "Movieri e segnaletica per regolazione traffico"},
    {"id": "SIC-19", "area": "Viabilità e pulizia", "t": "Ordine e pulizia delle aree di cantiere"},
    {"id": "SIC-20", "area": "Segnaletica", "t": "Segnaletica di cantiere, emergenza e stradale conforme"},
    {"id": "SIC-43", "area": "Segnaletica", "t": "Cartello di cantiere presente, anche in formato ridotto, posizionato in prossimità dei cantieri mobili", "rif": ""},
    {"id": "SIC-21", "area": "Recinzioni e delimitazioni", "t": "Area di intervento correttamente delimitata"},
    {"id": "SIC-22", "area": "Recinzioni e delimitazioni", "t": "Accessi di cantiere correttamente chiusi"},
    {"id": "SIC-23", "area": "Apprestamenti igienico-sanitari", "t": "Apprestamenti conformi al POS"},
    {"id": "SIC-24", "area": "Presidi emergenza", "t": "Cassetta primo soccorso o pacchetto medicazione idoneo"},
    {"id": "SIC-25", "area": "Presidi emergenza", "t": "Estintori presenti"},
    {"id": "SIC-26", "area": "Presidi emergenza", "t": "Addetti primo soccorso e antincendio presenti"},
    {"id": "SIC-27", "area": "Gestione rifiuti", "t": "Rifiuti identificati con corretto codice CER"},
    {"id": "SIC-28", "area": "Gestione rifiuti", "t": "Rifiuti separati per tipologie omogenee"},
    {"id": "SIC-29", "area": "Gestione rifiuti", "t": "Deposito temporaneo delimitato e protetto da sversamenti"},
    {"id": "SIC-30", "area": "Gestione rifiuti", "t": "Contenitori rifiuti pericolosi integri ed etichettati"},
    {"id": "SIC-31", "area": "Gestione rifiuti", "t": "Formulari rifiuti completi e conservati"},
    {"id": "SIC-32", "area": "Gestione rifiuti", "t": "Kit antiversamento presente e pronto"},
    {"id": "SIC-33", "area": "Rumore", "t": "Prescrizioni POS per il rumore rispettate"},
    {"id": "SIC-34", "area": "Rumore", "t": "Autorizzazione o deroga acustica presente, se richiesta"},
    {"id": "SIC-35", "area": "Rumore", "t": "Orari e limiti delle lavorazioni rumorose rispettati"},
    {"id": "SIC-36", "area": "Rumore", "t": "Silenziatori e carter in buono stato"},
    {"id": "SIC-37", "area": "Rumore", "t": "Barriere antirumore presso recettori sensibili, se previste"},
    {"id": "SIC-38", "area": "Illuminazione", "t": "Illuminazione adeguata e conforme al POS"},
    {"id": "SIC-39", "area": "Altro", "t": "Assenza di focolai"},
    {"id": "SIC-40", "area": "Altro", "t": "Spezzoni e tondini adeguatamente protetti"},
    {"id": "SIC-41", "area": "Altro", "t": "Ordinanze stradali disponibili e personale formato"},
    {"id": "SIC-42", "area": "Altro", "t": "Schede sicurezza sostanze disponibili e contenitori etichettati"}] },
  collaudo: { label: 'Collaudo', items: [{"id": "TST-01", "area": "Collaudi", "t": "Mandrinatura su ogni tratta pozzetto-pozzetto dei Ø63 mm non bundle", "rif": "Cap. 7.1 e 7.3"},
    {"id": "TST-02", "area": "Collaudi", "t": "Verbale mandrinatura completo", "rif": "Cap. 7.1"},
    {"id": "TST-03", "area": "Collaudi", "t": "Test pressione su condotti e microdotti previsti", "rif": "Cap. 7.2 e 7.3"},
    {"id": "TST-04", "area": "Collaudi", "t": "Nessun calo pressione, perdita, deformazione o cedimento", "rif": "Cap. 7.2"},
    {"id": "TST-05", "area": "Collaudi", "t": "Verbale pressione completo", "rif": "Cap. 7.2"},
    {"id": "RIP-01", "area": "Ripristini", "t": "Ripristino provvisorio sicuro e senza cedimenti", "rif": "Cap. 9.1"},
    {"id": "RIP-02", "area": "Ripristini", "t": "Ripristino definitivo conforme alle prescrizioni", "rif": "Cap. 5.5 e 9.1"},
    {"id": "DOC-01", "area": "Documentazione", "t": "Checklist conformità disponibile", "rif": "Cap. 8.1"},
    {"id": "DOC-02", "area": "Documentazione", "t": "Butterfly diagram disponibile e coerente", "rif": "Cap. 8.1"},
    {"id": "DOC-03", "area": "Documentazione", "t": "Permessi, autorizzazioni e test disponibili", "rif": "Cap. 8.1"},
    {"id": "DOC-04", "area": "Documentazione", "t": "As-built GIS e DWG completi", "rif": "Cap. 8.1"},
    {"id": "DOC-05", "area": "Documentazione", "t": "Due foto georeferenziate per ogni giunto", "rif": "Cap. 8.1"},
    {"id": "DOC-06", "area": "Documentazione", "t": "Foto nuovi pozzetti e aggiornamento One GIS completati", "rif": "Cap. 9.1"}] }
};

const CK_ESITI = { 'C':'Conforme', 'NC':'Non conforme', 'NA':'N.A.', '':'Da verificare' };
const CK_CATS = ['qualita', 'sicurezza', 'collaudo'];
let _ckTab = 'qualita';
let _ckState = { qualita:{}, sicurezza:{}, collaudo:{} };   // id -> {e, rilievo, azione, resp, scad, nota}
let _verificaDi = null;       // {codice, ids:Set('k:id'), info:{'k:id':{rilievo,azione,scad}}} se si sta compilando un 2° sopralluogo
let _ckShowMissing = false;   // evidenzia azione/scadenza mancanti sulle NC
let _ckNoteOpen = new Set();   // "k:id" — pannello nota espanso (solo UI, si auto-espande se c'è già un contenuto)
let _ckGeneralNote = '';

function _ckGet(k, id) {
  if (!_ckState[k][id]) _ckState[k][id] = { e:'', rilievo:'', azione:'', resp:'', scad:'', nota:'', dim:'' };
  return _ckState[k][id];
}

function setChecklistTab(k) {
  _ckTab = k;
  CK_CATS.forEach(x => document.getElementById('ck-tab-'+x)?.classList.toggle('active', x===k));
  renderChecklist();
}

function renderChecklist() {
  const k = _ckTab;
  const body = document.getElementById('ck-body');
  if (!body) return;
  let html = '', lastArea = null;
  _ckItemsOf(k).forEach(it => {
    if (it.area !== lastArea) { html += `<div class="ck-area">${esc(it.area)}</div>`; lastArea = it.area; }
    const st = _ckGet(k, it.id);
    const noteOpen = _ckNoteOpen.has(k+':'+it.id) || !!st.nota;
    const cls = (st.e==='NC' ? ' is-nc' : (st.e==='NA' ? ' is-na' : ''));
    html += `<div class="ck-item${cls}" data-id="${it.id}">
      <div class="ck-txt"><span class="ck-id">${it.id}</span>${esc(it.t)}${it.rif?`<span class="ck-rif">${esc(it.rif)}</span>`:''}${_ckPrevHtml(k, it.id)}${_ckDimSel(it, st, `setCkField('${k}','${it.id}','dim',this.value)`, 'ck-dim')}</div>
      <div class="ck-esiti">
        <button type="button" class="ck-b c${st.e==='C'?' on':''}" onclick="setCk('${k}','${it.id}','C')">Conforme</button>
        <button type="button" class="ck-b nc${st.e==='NC'?' on':''}" onclick="setCk('${k}','${it.id}','NC')">NC</button>
        <button type="button" class="ck-b na${st.e==='NA'?' on':''}" onclick="setCk('${k}','${it.id}','NA')">N.A.</button>
        <button type="button" class="ck-b nota${noteOpen?' on':''}" onclick="toggleCkNote('${k}','${it.id}')" title="Nota">🗒 Nota</button>
      </div>
      ${st.e==='NC' ? `<div class="ck-nc-box">
        <div style="grid-column:1/-1"><label>Rilievo / Non conformità</label>
          <textarea oninput="setCkField('${k}','${it.id}','rilievo',this.value)">${esc(st.rilievo||'')}</textarea></div>
        <div style="grid-column:1/-1"><label>Azione correttiva *</label>
          <textarea class="${_ckMiss(st.azione)}" oninput="setCkField('${k}','${it.id}','azione',this.value)">${esc(st.azione||'')}</textarea></div>
        <div><label>Responsabile</label>
          <input type="text" value="${esc(st.resp||'')}" oninput="setCkField('${k}','${it.id}','resp',this.value)"></div>
        <div><label>Scadenza *</label>
          <input type="date" class="${_ckMiss(st.scad)}" value="${st.scad||''}" oninput="setCkField('${k}','${it.id}','scad',this.value)"></div>
      </div>` : ''}
      ${noteOpen ? `<div class="ck-note-box">
        <textarea placeholder="Nota su questo punto..." oninput="setCkField('${k}','${it.id}','nota',this.value)">${esc(st.nota||'')}</textarea>
      </div>` : ''}
    </div>`;
  });
  body.innerHTML = html;
  _ckUpdateCounters();
}

function setCk(k, id, val) {
  const st = _ckGet(k, id);
  st.e = (st.e === val) ? '' : val;     // ri-click = azzera
  if (st.e !== 'NC') { st.rilievo=''; st.azione=''; st.resp=''; st.scad=''; }
  if (k === _ckTab) renderChecklist(); else _ckUpdateCounters();
}

function _ckDimSel(it, st, onch, cls) {
  if (!it.dim || st.e === 'NA') return '';
  return `<div class="ck-dim-wrap"><span class="ck-dim-lab">Dimensione</span><select class="${st.dim ? '' : 'empty'}" onchange="${onch};this.classList.toggle('empty',!this.value)"><option value="">Seleziona…</option>${it.dim.map(d => `<option value="${escA(d)}"${st.dim === d ? ' selected' : ''}>${esc(d)}</option>`).join('')}</select></div>`;
}

function setCkField(k, id, field, val) { _ckGet(k, id)[field] = val; }

function toggleCkNote(k, id) {
  const key = k + ':' + id;
  if (_ckNoteOpen.has(key)) _ckNoteOpen.delete(key); else _ckNoteOpen.add(key);
  renderChecklist();
}

function ckGeneralNoteInput() {
  _ckGeneralNote = document.getElementById('ck-note-generali')?.value || '';
}

function ckBulk(val) {
  const k = _ckTab;
  _ckItemsOf(k).forEach(it => {
    const st = _ckGet(k, it.id);
    st.e = val;
    if (val !== 'NC') { st.rilievo=''; st.azione=''; st.resp=''; st.scad=''; }
    if (val === '') { st.nota=''; st.dim=''; _ckNoteOpen.delete(k+':'+it.id); }
  });
  renderChecklist();
}

function _ckStats(k) {
  const items = _ckItemsOf(k);
  let c=0, nc=0, na=0;
  items.forEach(it => { const e=(_ckState[k][it.id]||{}).e; if(e==='C')c++; else if(e==='NC')nc++; else if(e==='NA')na++; });
  return { tot:items.length, c, nc, na, compilati:c+nc+na, todo:items.length-(c+nc+na) };
}

function _ckUpdateCounters() {
  CK_CATS.forEach(k => {
    const st = _ckStats(k);
    const b = document.getElementById('ck-badge-'+k);
    if (b) { b.textContent = st.nc ? `${st.compilati}/${st.tot} · ${st.nc} NC` : `${st.compilati}/${st.tot}`;
             b.classList.toggle('nc', st.nc>0); }
  });
  const st = _ckStats(_ckTab);
  const p = document.getElementById('ck-progress');
  if (p) p.innerHTML = `Compilati <b>${st.compilati}/${st.tot}</b> · Conformi ${st.c} · Non conformi ${st.nc} · N.A. ${st.na} · Da verificare ${st.todo}`;
}

function ckPayload() {
  const out = { note_generali: _ckGeneralNote || '' };
  CK_CATS.forEach(k => {
    out[k] = {};
    CHECKLIST_DEF[k].items.forEach(it => {
      const st = _ckState[k][it.id];
      if (!st || (!st.e && !st.nota && !st.dim)) return;
      out[k][it.id] = { e:st.e||'', rilievo:st.rilievo||'', azione:st.azione||'', resp:st.resp||'', scad:st.scad||'', nota:st.nota||'', dim:st.dim||'' };
    });
  });
  return out;
}

function ckReset() {
  _ckState = { qualita:{}, sicurezza:{}, collaudo:{} };
  _ckNoteOpen = new Set();
  _ckGeneralNote = '';
  const gn = document.getElementById('ck-note-generali'); if (gn) gn.value = '';
  _ckTab = 'qualita';
  setChecklistTab('qualita');
}

// ── Letture su un verbale salvato ───────────────────────────────────────────
function _ckOf(v) { return (v && v.checklist) || { qualita:{}, sicurezza:{}, collaudo:{} }; }

function _ckStatsOf(v) {
  const ck = _ckOf(v);
  let tot=0, c=0, nc=0, na=0;
  CK_CATS.forEach(k => {
    tot += (v && v.verbale_origine) ? Object.keys(ck[k] || {}).length : CHECKLIST_DEF[k].items.length - (((ck[k] || {})['POZ-03'] && !(ck[k] || {})['POZ-03A']) ? 1 : 0);  // legacy: POZ-03 poi diviso in 03A/03B
    Object.values(ck[k] || {}).forEach(x => {
      if (x.e==='C') c++; else if (x.e==='NC') nc++; else if (x.e==='NA') na++;
    });
  });
  return { tot, c, nc, na, compilati:c+nc+na };
}

function _ckNcList(v) {
  const ck = _ckOf(v); const out = [];
  CK_CATS.forEach(k => {
    CHECKLIST_DEF[k].items.forEach(it => {
      const st = (ck[k]||{})[it.id];
      if (st && st.e === 'NC') { const { dim: _opts, ...base } = it; out.push({ k, ...base, ...st, dim: st.dim || '' }); }
    });
  });
  return out;
}

// Tutti i punti con esito/nota/dimensione (NC per primi), per l'anteprima.
function _ckAllItems(v) {
  const ck = _ckOf(v), out = [];
  CK_CATS.forEach(k => {
    CHECKLIST_DEF[k].items.forEach(it => {
      const st = (ck[k] || {})[it.id];
      // it.dim nella definizione è l'elenco delle misure ammesse (array): non deve finire nel valore scelto st.dim
      if (st && (st.e || st.nota || st.dim)) { const { dim: _opts, ...base } = it; out.push({ k, ...base, ...st, dim: st.dim || '' }); }
    });
  });
  return out.sort((a, b) => (b.e === 'NC') - (a.e === 'NC'));
}

// Classificazione unica dell'anomalia, usata da KPI, filtro "stato" e modale KPI.
// Verbali storici: vale l'esito salvato. Verbali nuovi (esito vuoto): derivata dalla checklist
// (NC>0 → media, critica se segnalazione cliente non esclusa o NC su SIC-21/SIC-22, come la priority issue lato backend;
// 0 NC con almeno un punto compilato → nessuna anomalia; checklist vuota → '' = non valutato, non conteggiato).
const _ESITI_LEGACY = ['Anomalia critica', 'Anomalia alta', 'Anomalia media', 'Nessuna anomalia'];
function _anomaliaStato(v) {
  if (v && _ESITI_LEGACY.includes(v.esito)) return v.esito;
  const st = _ckStatsOf(v);
  if (st.nc > 0) {
    const ck = _ckOf(v);   // NC su verbale pozzetto → 'Anomalia alta' (come la priority Alta delle issue), salvo critica
    const critNc = CK_CATS.some(k => ['SIC-21', 'SIC-22'].some(id => ((ck[k] || {})[id] || {}).e === 'NC'));
    const segnAttiva = _isSegnCliente(v) && String(v.esito_segnalazione || '').toLowerCase() !== 'non_confermata';
    return (critNc || segnAttiva) ? 'Anomalia critica' : (v && v.categoria === 'pozzetto' ? 'Anomalia alta' : 'Anomalia media');
  }
  return st.compilati > 0 ? 'Nessuna anomalia' : '';
}
const _isAnomalia = v => { const a = _anomaliaStato(v); return a === 'Anomalia media' || a === 'Anomalia alta' || a === 'Anomalia critica'; };
// Chiusa = verifica risolta, oppure superata da un verbale di verifica (l'eventuale NC residua vive nel figlio, evita doppio conteggio).
const _verifChiusa = v => { const s = _verifState(v); return !!s && (s.stato === 'risolto' || s.stato === 'non_risolto'); };
const _isVerifDaFare = v => { const s = _verifState(v); return !!s && (s.stato === 'aperta' || s.stato === 'scaduta'); };
const _isAnomaliaAperta = v => _isAnomalia(v) && !_verifChiusa(v);
const _isSegnAperta = v => _isSegnCliente(v) && String(v.esito_segnalazione || '').toLowerCase() !== 'non_confermata' && !_verifChiusa(v);
const _giorniDa = v => { const d = new Date(_soprDateISO(v.data_sopralluogo) + 'T00:00:00'); return isNaN(d) ? null : Math.floor((Date.now() - d.getTime()) / 864e5); };
const _giorniApertura = v => _isAnomaliaAperta(v) ? _giorniDa(v) : null;
const _isIncompleto = v => { const c = _ckStatsOf(v); return c.compilati < c.tot; };
const _CHIP_PRED = {
  anomalie: v => _isAnomalia(v), anomalie_aperte: v => _isAnomaliaAperta(v), verifiche: v => _isVerifDaFare(v),
  cliente: v => _isSegnCliente(v), segn_aperte: v => _isSegnAperta(v), incompleti: v => _isIncompleto(v),
  ultimi7: v => { const g = _giorniDa(v); return g !== null && g >= 0 && g <= 7; },
  anomalie14: v => { const g = _giorniApertura(v); return g !== null && g > 14; },
};
let _chip = '';
function setChip(k) { _chip = (_chip === k) ? '' : k; _currentPage = 1; _renderChips(); applyVerbaliFilters(); }
function _renderChips() {
  const el = document.getElementById('chipRow'); if (!el) return;
  const defs = [['', 'Tutti', ''], ['anomalie', 'Con anomalie', 'red'], ['verifiche', 'Da verificare', 'amber'], ['cliente', 'Cliente', 'red'], ['ultimi7', 'Ultimi 7 giorni', 'blue']];
  el.innerHTML = defs.map(([k, l, c]) => {
    const n = k ? _verbaliAll.filter(_CHIP_PRED[k]).length : _verbaliAll.length;
    return `<button type="button" class="fchip ${c} ${_chip === k ? 'on' : ''}" onclick="setChip('${k}')">${l} (${n})</button>`;
  }).join('');
}
function filtraCantiere(k) { document.getElementById('verbali-search').value = k; _currentPage = 1; applyVerbaliFilters(); }

// ══ COLONNE AREE CHECKLIST ═══════════════════════════════════════════════════
const CK_AREA_CODE = {
  'Verifiche preliminari':'PRE','Infrastruttura':'INF','Diversificazione':'DIV','Pozzetti':'POZ',
  'Microdotti e giunzioni':'MIC','Codifica cromatica':'COL','Collaudi':'TST','Ripristini':'RIP',
  'Documentazione':'DOC','Autorizzazioni personale':'AUT','Documentazione sicurezza':'DSI',
  'Programmazione lavori':'PRG','DPI':'DPI','Macchine e attrezzature':'MAC','Stoccaggio materiali':'STO',
  'Protezione scavi':'SCA','Lavori in quota':'QUO','Cadute sotto 2 m':'CAD','Caduta materiali':'CDM',
  'Viabilità e pulizia':'VIA','Segnaletica':'SEG','Recinzioni e delimitazioni':'REC',
  'Apprestamenti igienico-sanitari':'IGN','Presidi emergenza':'EMG','Gestione rifiuti':'RIF',
  'Rumore':'RUM','Illuminazione':'ILL','Altro':'ALT',
};
function _ckAreaCode(a) { return CK_AREA_CODE[a] || a.slice(0,3).toUpperCase(); }

let _areaCols = 'none';   // 'qualita' | 'sicurezza' | 'none'

function _ckAreas(k) {
  if (k === 'none') return [];
  const seen = [];
  CHECKLIST_DEF[k].items.forEach(it => { if (!seen.includes(it.area)) seen.push(it.area); });
  return seen.map(a => ({ area:a, code:_ckAreaCode(a), ids: CHECKLIST_DEF[k].items.filter(i => i.area===a).map(i => i.id) }));
}

function _ckAreaStat(v, k, ids) {
  const map = _ckOf(v)[k] || {};
  let nc=0, comp=0;
  ids.forEach(id => { const st = map[id]; if (st && st.e) { comp++; if (st.e==='NC') nc++; } });
  return { nc, comp, tot: ids.length };
}

function _gridCols() { return '94px 66px minmax(150px,1.5fr) 40px minmax(70px,.8fr) 108px 62px 66px 60px 76px 34px'; }
function _gridMinWidth() { return '880px'; }

// ── Pannello filtri a comparsa ────────────────────────────────────────────────
function toggleFiltri(force) {
  const panel = document.getElementById('archiveFilters');
  const btn   = document.getElementById('btnFiltri');
  const open  = (force === undefined) ? (panel.style.display === 'none') : !!force;
  panel.style.display = open ? '' : 'none';
  btn.classList.toggle('on', open);
}

function azzeraFiltri() {
  ['filtro-impresa','filtro-lotto','filtro-comune','filtro-stato','filtro-nc','filtro-segn-cliente','filtro-verifica','filtro-mese'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  document.getElementById('verbali-search').value = '';
  _chip = ''; _renderChips();
  applyVerbaliFilters();
}

function _updateFiltriBadge() {
  const ids = ['filtro-nc','filtro-segn-cliente','filtro-verifica'];
  const n = ids.reduce((a,id) => a + (document.getElementById(id)?.value ? 1 : 0), 0);
  const b = document.getElementById('filtriBadge');
  if (!b) return;
  b.textContent = n;
  b.style.display = n ? '' : 'none';
}

function setAreaCols(k) {
  _areaCols = k;
  ['qualita','sicurezza','collaudo','none'].forEach(x => document.getElementById('as-'+x)?.classList.toggle('on', x===k));
  applyVerbaliFilters();
}

function _renderTableHead() {
  const head = document.getElementById('archive-table-head');
  if (!head) return;
  const areas = _ckAreas(_areaCols);
  head.style.gridTemplateColumns = _gridCols();
  const mw = _gridMinWidth();
  head.style.minWidth = mw || '';
  head.classList.toggle('has-areas', areas.length > 0);
  head.innerHTML = '<span>Verbale</span><span>Data</span><span>Cantiere / Comune</span><span>Lotto</span><span>Impresa</span><span>Esito</span><span class="c">Anomalie</span><span class="c">Verifiche</span><span class="c">Cliente</span><span class="c">Gg apertura</span><span></span>';
}

function _areaCellsHtml(v) {
  const areas = _ckAreas(_areaCols);
  if (!areas.length) return '';
  return areas.map(a => {
    const st = _ckAreaStat(v, _areaCols, a.ids);
    const cls = st.nc ? 'nc' : (st.comp === 0 ? '' : (st.comp < st.tot ? 'part' : 'ok'));
    const txt = st.nc ? st.nc : (st.comp === 0 ? '·' : (st.comp < st.tot ? st.comp : '✓'));
    const tip = `${a.area} — ${st.comp}/${st.tot} verificati${st.nc ? ', ' + st.nc + ' non conformità' : ''}`;
    return `<span class="ac-cell ${cls}" title="${esc(tip)}">${txt}</span>`;
  }).join('');
}

// ══ SEGNALAZIONE CLIENTE → VERIFICA → 2° SOPRALLUOGO ═════════════════════════
function _ckItemsOf(k) {
  const all = CHECKLIST_DEF[k].items;
  return _verificaDi ? all.filter(it => _verificaDi.ids.has(k + ':' + it.id)) : all;
}
function _ckMiss(v) { return (_ckShowMissing && !String(v || '').trim()) ? 'miss' : ''; }
function _ckPrevHtml(k, id) {
  const i = _verificaDi && _verificaDi.info[k + ':' + id];
  if (!i) return '';
  return `<div class="ck-prev">↩ ${esc(_verificaDi.codice)}: NC — ${esc(i.rilievo || '—')}${i.azione ? ' · Azione: ' + esc(i.azione) : ''}${i.scad ? ' · Scad. ' + _soprDateDisplay(i.scad) : ''}</div>`;
}

// Numero d'ordine del sopralluogo nella catena di verifiche: 1 = radice, 2 = prima verifica, 3 = verifica della verifica…
function _verifN(v) {
  let n = 1, cur = v;
  while (cur && cur.verbale_origine && n < 21) { n++; cur = _verbaliAll.find(x => x.codice_verbale === cur.verbale_origine); }
  return n;
}
// N° del verbale che verifica `codice` (usato nel form di creazione, prima che il verbale esista)
function _verifNCod(codice) {
  const p = _verbaliAll.find(x => x.codice_verbale === codice);
  return p ? _verifN(p) + 1 : 2;
}

// Tipo di verifica risalendo la catena fino al verbale radice: 'cliente' se la radice ha una segnalazione cliente, altrimenti 'interno'
function _verifRootTipo(v) {
  let cur = v, n = 0;
  while (cur && cur.verbale_origine && n++ < 20) cur = _verbaliAll.find(x => x.codice_verbale === cur.verbale_origine);
  return (cur && _isSegnCliente(cur)) ? 'cliente' : 'interno';
}

function _verifLinkHtml(v) {
  const _pz = v.categoria === 'pozzetto' ? '<span class="verif-chip pozz" style="margin:0 4px 0 0" title="Verbale tipologia pozzetto' + (v.pozzetto ? ' ' + escA(v.pozzetto) : '') + '">POZZETTO</span>' : '';
  if (v.verbale_origine) return _pz + `<span class="vr-link">↳ verifica di ${esc(v.verbale_origine.replace(/^VBS-/, ''))}</span>`;
  const k = _verbaliAll.filter(x => x.verbale_origine === v.codice_verbale).sort((a, b) => a.codice_verbale.localeCompare(b.codice_verbale));
  return _pz + (k.length ? `<span class="vr-link">→ verificato in ${esc(k[k.length - 1].codice_verbale.replace(/^VBS-/, ''))}</span>` : '');
}

// Stato di un verbale che richiede verifica (qualunque verbale, semplice o con segnalazione cliente, con almeno una NC).
// null = non richiede verifica. Lo stato è calcolato al volo dai verbali collegati.
function _verifState(v, _depth) {
  const ncs = _ckNcList(v);
  if (!ncs.length) return null;
  const kids = _verbaliAll.filter(x => x.verbale_origine === v.codice_verbale)
                          .sort((a, b) => a.codice_verbale.localeCompare(b.codice_verbale));
  if (kids.length) {
    const k = kids[kids.length - 1];
    // Risolto se nessuna delle NC di questo verbale è ancora NC nel verbale successivo (eventuali NC nuove e diverse vivono nel figlio, che resta da ricontrollare).
    const kNc = new Set(_ckNcList(k).map(n => n.id));
    if (!ncs.some(n => kNc.has(n.id))) return { stato: 'risolto', figlio: k };
    // Il 2° verbale ha ancora NC: se la catena a valle le risolve (es. 3° verbale senza NC)
    // anche questo verbale è risolto, altrimenti resta 'non_risolto'.
    const d = _depth || 0;
    const sk = d < 20 ? _verifState(k, d + 1) : null;
    return { stato: (sk && sk.stato === 'risolto') ? 'risolto' : 'non_risolto', figlio: k };
  }
  const scad = ncs.map(x => x.scad).filter(Boolean).sort().pop() || '';
  const oggi = new Date().toISOString().slice(0, 10);
  return { stato: (scad && scad < oggi) ? 'scaduta' : 'aperta', scad };
}

function _verifStateChip(s) {
  if (!s) return '';
  const m = { aperta:['todo','VERIFICA DA FARE'], scaduta:['late','VERIFICA SCADUTA'], risolto:['ok','RISOLTO'], non_risolto:['late','NON RISOLTO'] }[s.stato];
  return `<span class="verif-chip ${m[0]}">${m[1]}</span>`;
}

function _verifChips(v) {
  let h = v.categoria === 'pozzetto' ? `<span class="verif-chip pozz" title="Verbale tipologia pozzetto">POZZETTO${v.pozzetto ? ' ' + esc(v.pozzetto) : ''}</span>` : '';
  if (v.verbale_origine) {
    const t = _verifRootTipo(v);
    h += `<span class="verif-chip" title="Verifica di ${esc(v.verbale_origine)}">${_verifN(v)}° SOPRALLUOGO</span><span class="verif-chip ${t}">${t === 'cliente' ? 'CLIENTE' : 'INTERNO'}</span>`;
  }
  if (_isSegnCliente(v) && v.esito_segnalazione === 'non_confermata') h += '<span class="verif-chip neutral">NON CONFERMATA</span>';
  return h + _verifStateChip(_verifState(v));
}

function _verifPreviewHtml(v) {
  let h = '';
  const link = c => { const x = _verbaliAll.find(y => y.codice_verbale === c);
    return x ? `<a href="#" onclick="event.preventDefault();_selectVerbale('${x._id}')">${esc(c)}</a>` : esc(c); };
  if (v.verbale_origine) h += `<div class="verifica-box"><b>${_verifN(v)}° SOPRALLUOGO</b> — verifica ${_verifRootTipo(v) === 'cliente' ? 'della segnalazione cliente' : 'interna'} · verbale ${link(v.verbale_origine)}</div>`;
  const s = _verifState(v);
  if (s && s.figlio) {
    h += `<div class="verifica-box">Verifica eseguita: ${link(s.figlio.codice_verbale)} ${_verifStateChip(s)}</div>`;
  } else if (s) {
    h += `<div class="verifica-box">${s.stato === 'scaduta' ? '⚠ <b>Verifica scaduta</b>' : '<b>Verifica da eseguire</b>'}${s.scad ? ' — entro ' + _soprDateDisplay(s.scad) : ''}
      <div><button type="button" class="btn-verifica" onclick="creaVerifica('${v._id}')">Crea sopralluogo di verifica</button></div></div>`;
  }
  return h;
}

async function creaVerifica(id) {
  const p = _verbaliAll.find(x => x._id === id);
  if (!p) return;
  const nc = _ckNcList(p);
  if (!nc.length) { showToast('✗ Nessuna non conformità da verificare'); return; }
  resetVerbaleForm();
  _verificaDi = { codice: p.codice_verbale, ids: new Set(nc.map(x => x.k + ':' + x.id)), info: {}, tipo: _verifRootTipo(p) };
  nc.forEach(x => { _verificaDi.info[x.k + ':' + x.id] = { rilievo: x.rilievo, azione: x.azione, scad: x.scad }; });
  toggleNuovoVerbale(true);
  const selL = document.getElementById('lotto');
  if (selL.options.length <= 1) await _loadLottiCantieri();
  document.getElementById('data').value = new Date().toISOString().split('T')[0];
  selL.value = p.lotto || '';
  if (selL.value) onLottoChange();
  const selC = document.getElementById('n_cantiere');
  const opt = [...selC.options].find(o => o.text === p.tratta_id || o.value === p.tratta_id);
  if (opt) selC.value = opt.value;
  document.getElementById('indirizzo').value = p.comune || '';
  const imp = document.getElementById('impresa');
  if (!imp.value) imp.value = p.impresa || '';
  _applyVerificaUI();
}

function _applyVerificaUI() {
  const on = !!_verificaDi;
  const b = document.getElementById('verificaBanner');
  if (b) {
    b.style.display = on ? 'flex' : 'none';
    if (on) document.getElementById('verificaBannerTxt').innerHTML = `<b>${_verifNCod(_verificaDi.codice)}° SOPRALLUOGO</b> — verifica ${_verificaDi.tipo === 'cliente' ? 'della segnalazione cliente' : 'interna'} di <b>${esc(_verificaDi.codice)}</b> · ${_verificaDi.ids.size} punti da riverificare`;
  }
  const g = document.getElementById('segnClienteGroup'); if (g) g.style.display = on ? 'none' : '';
  const t = document.querySelector('#formCard .fch-title'); if (t) t.textContent = on ? 'Sopralluogo di verifica (' + _verifNCod(_verificaDi.codice) + '°)' : 'Nuovo verbale di sopralluogo';
  CK_CATS.forEach(k => { const el = document.getElementById('ck-tab-' + k); if (el) el.style.display = (!on || _ckItemsOf(k).length) ? '' : 'none'; });
  if (on) { const first = CK_CATS.find(k => _ckItemsOf(k).length); if (first) setChecklistTab(first); }
  else renderChecklist();
}

function _validaVerbale() {
  _ckShowMissing = false;
  const _sysCampi = [['subsystem', 'SubSystem'], ['data_invio_system', 'data invio'], ['metodo_invio', 'metodo di invio'], ['rif_system_invio', 'riferimento invio']];
  const _sysMiss = _sysCampi.filter(([id]) => !(document.getElementById(id)?.value || '').trim());
  _sysCampi.forEach(([id]) => document.getElementById(id)?.classList.toggle('miss', _sysMiss.some(m => m[0] === id)));
  if (_sysMiss.length) {
    document.getElementById(_sysMiss[0][0])?.scrollIntoView({behavior:'smooth', block:'center'});
    return 'Segnalazione al System: compila ' + _sysMiss.map(m => m[1]).join(', ');
  }
  if (!_verificaDi && !document.querySelector('input[name="segn_cli_sino"]:checked')) {
    document.getElementById('segnSiNo')?.classList.add('miss');
    document.getElementById('segnClienteWrap')?.scrollIntoView({behavior:'smooth', block:'center'});
    return 'Segnalazione cliente: indica SI o NO';
  }
  const segn = !!document.getElementById('segnalazione_cliente')?.checked && !_verificaDi;
  const esito = document.querySelector('input[name="esito_segnalazione"]:checked')?.value || '';
  if (segn && !esito) {
    document.getElementById('segnEsito')?.classList.add('miss');
    document.getElementById('segnClienteWrap')?.scrollIntoView({behavior:'smooth', block:'center'});
    return 'Segnalazione cliente: indica se è confermata o non confermata';
  }
  const p = ckPayload(); let nNc = 0, bad = null;
  CK_CATS.forEach(k => Object.entries(p[k]).forEach(([id, st]) => {
    if (st.e === 'NC') { nNc++; if (!bad && (!st.azione.trim() || !st.scad)) bad = { k, id }; }
  }));
  if (bad) { _ckShowMissing = true; setChecklistTab(bad.k); return `Non conformità ${bad.id}: azione correttiva e scadenza sono obbligatorie`; }
  if (segn && esito === 'confermata' && !nNc) return 'Segnalazione confermata: almeno un punto della checklist deve essere non conforme';
  if (_verificaDi) {
    const miss = [..._verificaDi.ids].filter(key => { const [k, id] = key.split(':'); return !(p[k] || {})[id]?.e; });
    if (miss.length) { setChecklistTab(miss[0].split(':')[0]); return `Compila l'esito di tutti i punti da verificare (${miss.length} mancanti)`; }
  }
  return null;
}

// ══ MODALE KPI ═══════════════════════════════════════════════════════════════
function _kpiFilter(key) {
  const oggi = new Date().toISOString().slice(0,10);
  switch (key) {
    case 'oggi':        return _verbaliAll.filter(v => _soprDateISO(v.data_sopralluogo) === oggi);
    case 'anomalie':    return _verbaliAll.filter(_isAnomalia);
    case 'nessuna':     return _verbaliAll.filter(v => _anomaliaStato(v) === 'Nessuna anomalia');
    case 'segncliente': return _verbaliAll.filter(_isSegnCliente);
    case 'nc':          return _verbaliAll.filter(v => _ckStatsOf(v).nc > 0);
    case 'verifiche':   return _verbaliAll.filter(_isVerifDaFare);
    case 'anomalie_aperte': return _verbaliAll.filter(_isAnomaliaAperta);
    case 'segn_aperte': return _verbaliAll.filter(_isSegnAperta);
    default:            return _verbaliAll.slice();
  }
}

function openKpiModal(key, titolo) {
  const _ka = document.getElementById('kpiModalActions'); if (_ka) _ka.innerHTML = '';
  const rows = _kpiFilter(key);
  document.getElementById('kpiModalTitle').innerHTML =
    `${esc(titolo)}<small>${rows.length} verbal${rows.length===1?'e':'i'}</small>`;
  const body = document.getElementById('kpiModalBody');
  body.innerHTML = rows.length ? rows.map(v => {
    const st = _ckStatsOf(v);
    return `<div class="km-row${_isSegnCliente(v)?' has-segn':''}" onclick="_kpiPick('${v._id}')">
      <span class="vr-codice">${v.codice_verbale}</span>
      <span>${_soprDateDisplay(v.data_sopralluogo)}<small>${esc(v.impresa||'—')}</small></span>
      <span>${esc(v.comune||'—')}<small>${esc(v.tratta_id||'—')} · ${esc(v.lotto||'—')}</small></span>
      <span>${_statoChip(v.esito)}${_isSegnCliente(v)?'<span class="flag-chip">SEGN. CLIENTE</span>':''}${st.nc?`<span class="ck-chip nc">${st.nc} NC</span>`:''}${_verifChips(v)}</span>
    </div>`;
  }).join('') : '<div style="padding:22px 0;text-align:center;color:var(--muted);font-size:12px">Nessun verbale in questo stato.</div>';
  document.getElementById('kpiModal').classList.add('open');
}

let _sysModalId = null;
function openSysModal(id) {
  const v = _verbaliAll.find(x => x._id === id); if (!v) return;
  _sysModalId = id;
  document.getElementById('sysModalSub').textContent = v.codice_verbale + (v.verbale_origine ? ' · verifica' : '');
  const iso = /^\d{4}-\d{2}-\d{2}/.test(v.data_invio_system || '') ? v.data_invio_system.slice(0, 10) : '';
  document.getElementById('sm_subsystem').value = v.subsystem || '';
  document.getElementById('sm_data').value = iso;
  document.getElementById('sm_metodo').value = v.metodo_invio || '';
  document.getElementById('sm_rif').value = v.rif_system_invio || '';
  ['sm_subsystem', 'sm_data', 'sm_metodo', 'sm_rif', 'sm_segn_note'].forEach(i => document.getElementById(i).classList.remove('miss'));
  document.getElementById('sm_segn_esito').classList.remove('miss');
  const _isRoot = !v.verbale_origine;
  document.getElementById('sm_segn_box').style.display = _isRoot ? '' : 'none';
  document.getElementById('sm_segn').checked = _isRoot && _isSegnCliente(v);
  document.querySelectorAll('input[name="sm_segn_esito"]').forEach(r => { r.checked = r.value === (v.esito_segnalazione || ''); });
  document.getElementById('sm_segn_note').value = v.segnalazione_cliente_note || '';
  smSegnToggle();
  document.getElementById('sysModal').classList.add('open');
}
function smSegnToggle() { document.getElementById('sm_segn_wrap').style.display = document.getElementById('sm_segn').checked ? '' : 'none'; }
function closeSysModal() { document.getElementById('sysModal').classList.remove('open'); _sysModalId = null; }
async function saveSysModal() {
  const g = i => (document.getElementById(i).value || '').trim();
  const body = { subsystem: g('sm_subsystem'), data_invio_system: g('sm_data'), metodo_invio: g('sm_metodo'), rif_system_invio: g('sm_rif') };
  const miss = ['sm_subsystem', 'sm_data', 'sm_metodo', 'sm_rif'].filter(i => !g(i));
  ['sm_subsystem', 'sm_data', 'sm_metodo', 'sm_rif'].forEach(i => document.getElementById(i).classList.toggle('miss', miss.includes(i)));
  if (miss.length) { showToast('✗ Compila tutti e 4 i campi'); return; }
  const id = _sysModalId, btn = document.getElementById('sysModalSave');
  const _v = _verbaliAll.find(x => x._id === id);
  if (_v && !_v.verbale_origine) {
    const on = document.getElementById('sm_segn').checked;
    const esito = document.querySelector('input[name="sm_segn_esito"]:checked')?.value || '';
    const nota = g('sm_segn_note');
    if (on) {
      document.getElementById('sm_segn_esito').classList.toggle('miss', !esito);
      document.getElementById('sm_segn_note').classList.toggle('miss', !nota);
      if (!esito) { showToast('✗ Segnalazione cliente: indica se è confermata o non confermata'); return; }
      if (!nota) { showToast('✗ Segnalazione cliente: la nota è obbligatoria'); return; }
      if (esito === 'confermata' && !_ckStatsOf(_v).nc) { showToast('✗ Confermata: almeno un punto della checklist deve essere NC (usa "Modifica")'); return; }
    }
    body.segnalazione_cliente = on; body.esito_segnalazione = on ? esito : ''; body.segnalazione_cliente_note = on ? nota : '';
  }
  btn.disabled = true;
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token = localStorage.getItem('_enri_session') || '';
    const res = await fetch(apiBase + '/api/sopralluoghi/' + id + '/system', {
      method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-session-token': token }, body: JSON.stringify(body) });
    if (!res.ok) { let det = ''; try { det = (await res.json()).detail || ''; } catch (_) {} throw new Error(det || ('HTTP ' + res.status)); }
    const r = await res.json();
    closeSysModal();
    showToast(r.changed ? '✓ Dati aggiornati' + (r.issues_aggiornate ? ' · ' + r.issues_aggiornate + ' issue riallineate' : '') : 'Nessuna modifica');
    await loadVerbali();
    _selectVerbale(id);
  } catch (e) { showToast('✗ ' + e.message); }
  finally { btn.disabled = false; }
}

// ══ MODIFICA VERBALE (admin/admin2) ═════════════════════════════════════════
let _edId = null, _edTab = 'qualita', _edCk = {}, _edIsVerifica = false;
const _ED_LAB = { qualita:'Qualità', sicurezza:'Sicurezza', collaudo:'Collaudo' };

function _edFind(v, id) {   // cerca l'item in tutte le categorie (i verbali vecchi hanno TST/RIP/DOC sotto "qualita")
  const ck = _ckOf(v);
  for (const k of CK_CATS) if (ck[k] && ck[k][id]) return ck[k][id];
  return null;
}
function openEditModal(id) {
  const v = _verbaliAll.find(x => x._id === id); if (!v) return;
  _edId = id; _edIsVerifica = !!v.verbale_origine; _edTab = 'qualita';
  document.getElementById('editModalSub').textContent = v.codice_verbale + (_edIsVerifica ? ' · verifica di ' + v.verbale_origine : '');
  const set = (i, val) => { document.getElementById(i).value = val || ''; };
  set('ed_data', _soprDateISO(v.data_sopralluogo) || (v.data_sopralluogo || '').slice(0, 10));
  set('ed_lotto', v.lotto); set('ed_tratta', v.tratta_id); set('ed_impresa', v.impresa); set('ed_comune', v.comune);
  set('ed_redattore', v.referente_impresa); set('ed_ruolo', v.referente_retelit);   // campi Mongo storicamente invertiti
  set('ed_ck_note', _ckOf(v).note_generali);
  document.getElementById('ed_segn_box').style.display = _edIsVerifica ? 'none' : '';
  document.getElementById('ed_segn').checked = _isSegnCliente(v);
  document.querySelectorAll('input[name="ed_segn_esito"]').forEach(r => { r.checked = r.value === (v.esito_segnalazione || ''); });
  set('ed_segn_note', v.segnalazione_cliente_note);
  edSegnToggle();
  _edCk = {};
  CK_CATS.forEach(k => {
    _edCk[k] = {};
    CHECKLIST_DEF[k].items.forEach(it => {
      const s = _edFind(v, it.id);
      if (s) _edCk[k][it.id] = { e: s.e || '', rilievo: s.rilievo || '', azione: s.azione || '', resp: s.resp || '', scad: _soprDateISO(s.scad) || '', nota: s.nota || '', dim: s.dim || '' };
    });
  });
  _edRender();
  document.getElementById('editModal').classList.add('open');
}
function closeEditModal() { document.getElementById('editModal').classList.remove('open'); _edId = null; }
function edSegnToggle() { document.getElementById('ed_segn_wrap').style.display = document.getElementById('ed_segn').checked ? '' : 'none'; }
function edTab(k) { _edTab = k; _edRender(); }
function edSet(k, id, f, val, rerender) {
  if (!_edCk[k][id]) _edCk[k][id] = { e:'', rilievo:'', azione:'', resp:'', scad:'', nota:'', dim:'' };
  const st = _edCk[k][id]; st[f] = val;
  if (f === 'e' && val !== 'NC') { st.rilievo = ''; st.azione = ''; st.resp = ''; st.scad = ''; }
  if (rerender) _edRender();
}
function _edItems(k) { return CHECKLIST_DEF[k].items.filter(it => !_edIsVerifica || _edCk[k][it.id]); }
const escA = x => esc(String(x ?? '')).replace(/"/g, '&quot;');
function _edRender() {
  const wrap = document.getElementById('editModalBody'), top = wrap.scrollTop;
  document.getElementById('ed_tabs').innerHTML = CK_CATS.map(k => {
    const it = _edItems(k), done = it.filter(x => (_edCk[k][x.id] || {}).e).length;
    return it.length ? `<button type="button" class="ed-tab${k === _edTab ? ' on' : ''}" onclick="edTab('${k}')">${_ED_LAB[k]} ${done}/${it.length}</button>` : '';
  }).join('');
  if (!_edItems(_edTab).length) _edTab = CK_CATS.find(k => _edItems(k).length) || 'qualita';
  const k = _edTab; let html = '', last = null;
  _edItems(k).forEach(it => {
    if (it.area !== last) { html += `<div class="ed-area">${esc(it.area)}</div>`; last = it.area; }
    const st = _edCk[k][it.id] || { e:'', rilievo:'', azione:'', resp:'', scad:'', nota:'', dim:'' };
    const opt = (v, l) => `<option value="${v}"${st.e === v ? ' selected' : ''}>${l}</option>`;
    html += `<div class="ed-item${st.e === 'NC' ? ' nc' : ''}">
      <div class="ed-top"><span class="ck-id">${it.id}</span><span class="t">${esc(it.t)}</span>
        <select onchange="edSet('${k}','${it.id}','e',this.value,true)">${opt('', '—')}${opt('C', 'Conforme')}${opt('NC', 'NC')}${opt('NA', 'N.A.')}</select></div>
      ${_ckDimSel(it, st, `edSet('${k}','${it.id}','dim',this.value)`, '')}
      <input type="text" placeholder="Nota" value="${escA(st.nota)}" oninput="edSet('${k}','${it.id}','nota',this.value)">
      ${st.e === 'NC' ? `<div class="ed-nc">
        <input type="text" placeholder="Rilievo / non conformità" value="${escA(st.rilievo)}" oninput="edSet('${k}','${it.id}','rilievo',this.value)">
        <input type="text" placeholder="Azione correttiva *" value="${escA(st.azione)}" oninput="edSet('${k}','${it.id}','azione',this.value)">
        <input type="text" placeholder="Responsabile" value="${escA(st.resp)}" oninput="edSet('${k}','${it.id}','resp',this.value)">
        <input type="date" title="Scadenza *" value="${escA(st.scad)}" oninput="edSet('${k}','${it.id}','scad',this.value)">
      </div>` : ''}
    </div>`;
  });
  document.getElementById('ed_ck_body').innerHTML = html;
  wrap.scrollTop = top;
}
async function saveEditModal() {
  const g = i => (document.getElementById(i).value || '').trim();
  const body = { data_sopralluogo: g('ed_data'), lotto: g('ed_lotto'), tratta_id: g('ed_tratta'), impresa: g('ed_impresa'),
                 comune: g('ed_comune'), referente_impresa: g('ed_redattore'), referente_retelit: g('ed_ruolo') };
  if (!body.data_sopralluogo || !body.lotto || !body.tratta_id || !body.impresa) { showToast('✗ Data, lotto, cantiere e impresa sono obbligatori'); return; }
  if (!_edIsVerifica) {
    const on = document.getElementById('ed_segn').checked;
    const esito = document.querySelector('input[name="ed_segn_esito"]:checked')?.value || '';
    if (on && !esito) { showToast('✗ Segnalazione cliente: indica se è confermata o non confermata'); return; }
    body.segnalazione_cliente = on; body.esito_segnalazione = on ? esito : ''; body.segnalazione_cliente_note = on ? g('ed_segn_note') : '';
  }
  const ck = { note_generali: g('ed_ck_note') };
  for (const k of CK_CATS) {
    ck[k] = {};
    for (const [id, st] of Object.entries(_edCk[k])) {
      if (st.e === 'NC' && (!st.azione.trim() || !st.scad)) { _edTab = k; _edRender(); showToast('✗ Non conformità ' + id + ': azione correttiva e scadenza obbligatorie'); return; }
      if (st.e || st.nota || st.dim) ck[k][id] = st;
    }
  }
  body.checklist = ck;
  const id = _edId, btn = document.getElementById('editModalSave');
  btn.disabled = true;
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token = localStorage.getItem('_enri_session') || '';
    const res = await fetch(apiBase + '/api/sopralluoghi/' + id, { method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-session-token': token }, body: JSON.stringify(body) });
    if (!res.ok) { let det = ''; try { det = (await res.json()).detail || ''; } catch (_) {} throw new Error(det || ('HTTP ' + res.status)); }
    const r = await res.json();
    closeEditModal();
    showToast(r.changed ? '✓ Verbale aggiornato (' + r.changed + ' modifiche)' : 'Nessuna modifica');
    await loadVerbali();
    _selectVerbale(id);
  } catch (e) { showToast('✗ ' + e.message); }
  finally { btn.disabled = false; }
}

function closeKpiModal() { document.getElementById('kpiModal').classList.remove('open'); const a = document.getElementById('kpiModalActions'); if (a) a.innerHTML = ''; }

// ══ POZZETTI: card in alto + elenco verbali + Excel ═════════════════════════
const _pozVerbali = () => _verbaliAll.filter(v => v.categoria === 'pozzetto');
// Misura rilevata: SOLO il numero in cm, estratto dal testo del campo Rilievo (in mancanza Nota) di POZ-03A (Cliente) / POZ-03B (Retelit).
// Conta solo il numero legato a «cm» (le sigle tipo 125x80 sono ignorate); nessun numero o più numeri diversi → vuoto. Stessa logica di _misura_cm (server.py).
function _pozMisuraCm(st) {
  const s = String((st && (st.rilievo || st.nota)) || '').replace(/\d+\s*[x×]\s*\d+(\s*[x×]\s*\d+)?/gi, ' ');
  const vals = new Set();
  for (const m of s.matchAll(/cm\.?\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*cm/gi)) vals.add(parseFloat((m[1] || m[2]).replace(',', '.')));
  return vals.size === 1 ? [...vals][0] : null;
}
function _pozMisura(v, id) {
  const st = ((v.checklist || {}).qualita || {})[id] || {};
  const n = _pozMisuraCm(st), t = String(st.rilievo || st.nota || '').trim();
  return n !== null
    ? `<span class="poz-mis" title="${escA(t)}"><b>${n.toLocaleString('it-IT')}</b> cm</span>`
    : `<span class="poz-mis" style="color:var(--muted)"${t ? ` title="${escA(t)}"` : ''}>—</span>`;
}
function _pozStats() {
  const g = {};
  _pozVerbali().forEach(v => { const k = String(v.pozzetto || v.codice_verbale).trim().toUpperCase(); (g[k] = g[k] || []).push(v); });
  const keys = Object.keys(g), an = keys.filter(k => g[k].some(_isAnomaliaAperta)).length;
  return { verbali: _pozVerbali().length, totale: keys.length, anomalie: an, verificati: keys.length - an };
}
function openPozzettiModal() {
  const rows = _pozVerbali().sort((a, b) => String(b.codice_verbale).localeCompare(String(a.codice_verbale)));
  document.getElementById('kpiModalTitle').innerHTML = `Verbali pozzetti<small>${rows.length} verbal${rows.length === 1 ? 'e' : 'i'}</small>`;
  document.getElementById('kpiModalActions').innerHTML = '<button class="kpi-modal-close" id="btnPozXlsx" onclick="exportPozzettiXlsx()">⬇ Excel</button>';
  const head = '<div class="km-row poz head"><span>Verbale</span><span>Pozzetto</span><span>Comune</span><span>Esito</span><span>Misura Cliente</span><span>Misura Retelit</span><span></span></div>';
  document.getElementById('kpiModalBody').innerHTML = rows.length ? head + rows.map(v => {
    const st = _ckStatsOf(v);
    return `<div class="km-row poz">
      <span class="vr-codice">${esc(v.codice_verbale)}</span>
      <span>${esc(v.pozzetto || '—')}<small>${_soprDateDisplay(v.data_sopralluogo)}</small></span>
      <span>${esc(v.comune || '—')}<small>${esc(v.tratta_id || '—')} · ${esc(v.lotto || '—')}</small></span>
      <span>${_statoChip(v.esito)}${st.nc ? `<span class="ck-chip nc">${st.nc} NC</span>` : ''}<small>${esc(v.impresa || '—')}</small></span>
      ${_pozMisura(v, 'POZ-03A')}${_pozMisura(v, 'POZ-03B')}
      <button class="btn-poz-prev" onclick="_kpiPick('${v._id}')">Anteprima</button>
    </div>`;
  }).join('') : '<div style="padding:22px 0;text-align:center;color:var(--muted);font-size:12px">Nessun verbale pozzetto.</div>';
  document.getElementById('kpiModal').classList.add('open');
}
async function exportPozzettiXlsx() {
  const btn = document.getElementById('btnPozXlsx'), orig = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = 'Esportazione…'; }
  try {
    const apiBase = (window.ENRI && window.ENRI.apiBase) || localStorage.getItem('enri_api_base') || '';
    const token = localStorage.getItem('_enri_session') || '';
    if (!apiBase) throw new Error('API endpoint non configurato');
    if (!token) throw new Error('Sessione scaduta — riaccedi dall\'hub');
    const res = await fetch(apiBase + '/api/sopralluoghi/export.xlsx?categoria=pozzetto', { headers: { 'x-session-token': token } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(await res.blob());
    a.download = 'sopralluoghi_pozzetti_' + new Date().toISOString().slice(0, 10) + '.xlsx';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    showToast('✓ Esportazione avviata');
  } catch (e) { showToast('✗ Errore esportazione: ' + e.message); }
  finally { if (btn) { btn.disabled = false; btn.innerHTML = orig; } }
}

function _kpiPick(id) {
  closeKpiModal();
  const v = _verbaliAll.find(x => x._id === id);
  _selectedVerbaleId = id;
  if (v) _renderPreview(v);
  document.getElementById('preview-card')?.scrollIntoView({behavior:'smooth', block:'center'});
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeKpiModal(); });

</script>
</body>
</html>
