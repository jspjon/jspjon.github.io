---
layout: null
permalink: /cv/
footer-label: "Curriculum Vitae"
redirect_from:
  - /resume
---
{% include base_path %}
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Curriculum Vitae — Jonathan Simon P. · Field Notes</title>
<meta name="description" content="Comprehensive professional dossier documenting academic credentials, research experience, and achievements.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📝</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/fieldnotes.css">
<script defer src="https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js"></script>

<style>
/* ---- Estilos específicos del CV ---- */
.cv-wrap{ max-width:1180px; margin:0 auto; padding: clamp(50px,8vh,90px) clamp(16px,5vw,56px) clamp(60px,9vh,100px); }
.cv-section{ margin-top: clamp(44px, 7vh, 76px); scroll-margin-top: 96px; }
.cv-section:first-of-type{ margin-top: 0; }

/* 01 · Education */
.cv-entry{
  display:grid; grid-template-columns: 1fr auto; gap:22px; align-items:center;
  padding:22px 20px; border:1px solid var(--line); border-radius:10px;
  background:var(--bg-2); margin-bottom:14px;
  transition:border-color .25s, transform .25s;
}
.cv-entry:hover{ border-color:var(--gold); transform:translateY(-2px); }
.cv-entry .cv-info{ display:flex; flex-direction:column; gap:6px; }
.cv-entry .cv-date{ color:var(--gold); font-size:.66rem; font-weight:700; letter-spacing:.14em; text-transform:uppercase; }
.cv-entry h3{ margin:0; font-family:var(--f-disp); font-weight:600; font-size:1.05rem; line-height:1.4; }
.cv-institution{ margin:0; font-size:.74rem; color:var(--ink); opacity:.85; }
.cv-abbr{ margin-left:8px; padding:2px 8px; border:1px solid var(--line); border-radius:3px; color:var(--gold); font-size:.58rem; letter-spacing:.12em; white-space:nowrap; }
.cv-detail{ margin:4px 0 0; font-size:.74rem; line-height:1.9; color:var(--muted); }
/* Logos: fondo blanco SIEMPRE (son SVG/PNG para fondo claro) */
.cv-logo-box{
  width:110px; height:110px; display:flex; align-items:center; justify-content:center;
  padding:12px; border:1px solid var(--line); border-radius:10px;
  background:#f7f3ea; transition:border-color .25s;
}
.cv-entry:hover .cv-logo-box{ border-color:var(--gold); }
.cv-university-logo{ max-width:100%; max-height:100%; width:auto; height:auto; object-fit:contain; display:block; }

/* 02 · Experience + tarjetas */
.cv-experience-list{ display:grid; gap:14px; }
.cv-card{ padding:22px 20px; border:1px solid var(--line); border-radius:10px; background:var(--bg-2); transition:border-color .25s, transform .25s; }
.cv-card:hover{ border-color:var(--gold); transform:translateY(-2px); }
.cv-card-top{ display:flex; justify-content:space-between; align-items:baseline; gap:15px; }
.cv-card h3{ margin:0 0 10px; font-family:var(--f-disp); font-weight:600; font-size:1.02rem; line-height:1.45; }
.cv-card-date{ color:var(--muted); font-size:.58rem; letter-spacing:.16em; text-transform:uppercase; white-space:nowrap; }
.cv-org{ margin:0 0 14px; color:var(--muted); font-size:.74rem; }
.cv-label{ display:block; margin:15px 0 8px; color:var(--gold); font-size:.56rem; letter-spacing:.24em; text-transform:uppercase; }
.cv-list{ margin:0; padding-left:20px; font-size:.76rem; line-height:1.9; list-style:disc; color:#cdc3ac; }
.cv-list li::marker{ color:var(--gold); }
.cv-list li{ margin-bottom:6px; }
.cv-supervisor{ margin:15px 0 0; padding-top:12px; border-top:1px solid var(--line); color:var(--muted); font-size:.66rem; }

/* 03/04 · Grids */
.cv-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
.cv-skill{ padding:22px 20px; border:1px solid var(--line); border-radius:10px; background:var(--bg-2); transition:border-color .25s; }
.cv-skill:hover{ border-color:var(--gold); }
.cv-skill h3{ margin:0 0 8px; font-family:var(--f-disp); font-weight:600; font-size:1rem; }
.cv-skill p{ margin:0; font-size:.75rem; line-height:1.9; color:var(--muted); }

/* 05 · Languages */
.cv-language-list{ display:flex; flex-wrap:wrap; gap:14px; }
.cv-language{ flex:1 1 180px; display:flex; justify-content:space-between; align-items:center; gap:14px; padding:16px 18px; border:1px solid var(--line); border-radius:10px; background:var(--bg-2); transition:border-color .25s; }
.cv-language:hover{ border-color:var(--gold); }
.cv-language>div{ display:flex; flex-direction:column; }
.cv-language strong{ font-family:var(--f-disp); font-size:.95rem; margin-bottom:2px; }
.cv-language span{ color:var(--muted); font-size:.62rem; letter-spacing:.16em; text-transform:uppercase; }
.cv-language-flag{ width:44px; height:44px; border-radius:50%; object-fit:cover; border:1px solid var(--line); }

/* 07 · Certification Archive */
.ca-chips{ display:flex; flex-wrap:wrap; gap:10px; margin:0 0 6px; }
.ca-chips span{ font-size:.56rem; letter-spacing:.22em; text-transform:uppercase; color:var(--gold); padding:5px 12px; border:1px solid rgba(223,181,106,.25); border-radius:999px; background:rgba(223,181,106,.06); }
.ca-controls{ display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:18px; }
.ca-search{ flex:1 1 240px; font-family:inherit; font-size:.68rem; color:var(--ink); background:transparent; border:1px solid var(--line); padding:10px 12px; border-radius:6px; }
.ca-search::placeholder{ color:var(--muted); }
.ca-search:focus{ outline:none; border-color:var(--gold); }
.ca-chip{ font-family:inherit; font-size:.55rem; letter-spacing:.14em; text-transform:uppercase; padding:8px 13px; background:transparent; color:var(--muted); border:1px solid var(--line); border-radius:999px; cursor:pointer; transition:all .2s; }
.ca-chip:hover{ color:var(--gold-2); border-color:var(--gold); }
.ca-chip.active{ color:#12100c; background:var(--gold); border-color:var(--gold); }
.ca-count{ font-size:.58rem; letter-spacing:.14em; color:var(--muted); margin-left:auto; font-variant-numeric:tabular-nums; white-space:nowrap; }
.ca-tbl-wrap{ overflow-x:auto; margin-top:16px; border:1px solid var(--line); border-radius:10px; }
.ca-tbl{ width:100%; border-collapse:collapse; min-width:640px; }
.ca-tbl thead th{ font-size:.52rem; letter-spacing:.2em; text-transform:uppercase; color:var(--muted); font-weight:500; text-align:left; padding:12px 14px; border-bottom:1px solid rgba(233,223,199,.3); }
.ca-tbl td{ padding:10px 14px; border-bottom:1px solid var(--line); font-size:.7rem; color:#cdc3ac; }
.ca-tbl tbody tr:last-child td{ border-bottom:0; }
.ca-tbl tbody tr{ transition:background .15s, box-shadow .15s; }
.ca-tbl tbody tr:hover{ background:rgba(223,181,106,.06); box-shadow:inset 2px 0 0 var(--gold); }
.ca-no{ font-size:.62rem; font-weight:700; letter-spacing:.08em; color:var(--gold); font-variant-numeric:tabular-nums; white-space:nowrap; }
.ca-rg{ font-size:.55rem; letter-spacing:.14em; text-transform:uppercase; color:var(--muted); white-space:nowrap; }
.ca-ins{ font-size:.66rem; color:var(--muted); white-space:nowrap; }
.ca-tp{ display:inline-block; font-size:.52rem; letter-spacing:.16em; text-transform:uppercase; padding:3px 9px; white-space:nowrap; border-radius:999px; border:1px solid var(--line); color:var(--muted); }
.ca-tp-diploma{ background:rgba(223,181,106,.12); color:var(--gold-2); border-color:rgba(223,181,106,.4); }
.ca-tp-simulation{ background:rgba(223,181,106,.07); color:var(--gold); border-color:rgba(223,181,106,.25); }
.ca-tp-course{ color:var(--muted); }
.ca-pn{ color:var(--ink); font-size:.72rem; }
.ca-ps{ display:block; font-size:.56rem; letter-spacing:.06em; color:var(--muted); margin-top:2px; }
.ca-empty td{ text-align:center; color:var(--muted); padding:22px; font-size:.68rem; }
@media (max-width:640px){ .ca-ins{ display:none; } }

/* 10 · PDF */
.cv-btn{
  display:inline-flex; align-items:center; gap:8px; font-size:.6rem; letter-spacing:.18em;
  text-transform:uppercase; padding:11px 18px; border:1px solid var(--line); border-radius:999px;
  color:var(--ink); transition:all .25s;
}
.cv-btn:hover{ border-color:var(--gold); color:var(--gold-2); }
.cv-details{ margin-top:14px; }
.cv-details summary{
  cursor:pointer; display:inline-block; font-size:.6rem; letter-spacing:.18em;
  text-transform:uppercase; color:var(--muted); padding:11px 16px;
  border:1px solid var(--line); border-radius:999px; transition:all .25s;
}
.cv-details summary:hover{ color:var(--gold-2); border-color:var(--gold); }
.cv-details[open] summary{ color:var(--gold-2); border-color:var(--gold); }
.pdf-frame{ border:1px solid var(--line); border-radius:10px; overflow:hidden; margin-top:12px; background:#fff; }
#cv-pdf iframe{ display:block; width:100%; min-height:800px; border:0; }
.cv-footer{ margin-top:50px; padding-top:20px; border-top:1px solid var(--line); color:var(--muted); font-size:.64rem; letter-spacing:.14em; }

@media (max-width:768px){
  .cv-entry{ grid-template-columns:1fr; }
  .cv-logo-box{ width:84px; height:84px; }
  .cv-grid{ grid-template-columns:1fr; }
  .cv-card-top{ flex-direction:column; gap:4px; }
  #cv-pdf iframe{ min-height:550px; }
}
</style>
</head>
<body>

<a class="skip" href="#cv-edu">Skip to content</a>
<div class="grain" aria-hidden="true"></div>

{% include fieldnotes-nav.html %}

<!-- ============ HERO ============ -->
<header class="hero" id="top">
  <p class="hero-eyebrow"><b>Field Notes</b> — Primary Access · Updated 2026</p>
  <h1 class="hero-title" aria-label="Curriculum Vitae">
    <span class="line line-1">Curriculum</span>
    <span class="line line-2">Vitae.</span>
  </h1>
  <p class="hero-sub">
    Comprehensive professional dossier documenting <b>academic credentials</b>,
    <b>research experience</b>, and <b>achievements</b>.
  </p>
  <div class="hero-meta">
    <span><b>10</b> Sections</span>
    <span><b>04</b> Degrees</span>
    <span><b>42</b> Certifications</span>
    <span><b>2026</b> Updated</span>
  </div>
  <div class="fn-jump">
    <a href="#cv-edu">Education ↓</a>
    <a href="#cv-exp">Experience ↓</a>
    <a href="#cv-ca">Archive ↓</a>
    <a href="#cv-pdf">CV · PDF ↓</a>
  </div>
  <div class="scroll-cue">Scroll ↓</div>
</header>

<!-- ============ MARQUEE ============ -->
<div class="marquee" aria-hidden="true">
  <div class="marquee-track">
    <span class="m-seq">Law <i>✦</i> Economics <i>✦</i> Finance <i>✦</i> Accounting <i>✦</i> Public Policy <i>✦</i> Research <i>✦</i>&nbsp;</span>
    <span class="m-seq">Law <i>✦</i> Economics <i>✦</i> Finance <i>✦</i> Accounting <i>✦</i> Public Policy <i>✦</i> Research <i>✦</i>&nbsp;</span>
  </div>
</div>

<main class="cv-wrap">

  <!-- ============ 01 · EDUCATION ============ -->
  <section class="cv-section" id="cv-edu" data-reveal>
    <p class="sec-label" data-rv><b>01</b> — Education</p>
    <h2 class="sec-title fn-type" aria-label="Academic Credentials">
      <span class="fn-type-text" data-type="Academic Credentials"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>

    <div class="cv-entry" data-rv>
      <div class="cv-info">
        <div class="cv-date">2026</div>
        <h3>Bachelor of Laws (LL.B.)</h3>
        <p class="cv-institution">Autonomous University of Chihuahua <span class="cv-abbr">UACH</span></p>
        <p class="cv-detail">Legal Specializations · Corporate, International &amp; Tax Law</p>
      </div>
      <div class="cv-logo-box">
        <img src="{{ base_path }}/images/uach-logo.png" alt="UACH Logo" class="cv-university-logo" loading="lazy">
      </div>
    </div>

    <div class="cv-entry" data-rv>
      <div class="cv-info">
        <div class="cv-date">2022</div>
        <h3>Bachelor of Business Administration (BBA)</h3>
        <p class="cv-institution">Tecmilenio University <span class="cv-abbr">UTM</span></p>
        <p class="cv-detail">Major in Finance.</p>
      </div>
      <div class="cv-logo-box">
        <img src="{{ base_path }}/images/tecmilenio-logo.png" alt="Tecmilenio Logo" class="cv-university-logo" loading="lazy">
      </div>
    </div>

    <div class="cv-entry" data-rv>
      <div class="cv-info">
        <div class="cv-date">2017</div>
        <h3>Bachelor of Accounting (BAcc)</h3>
        <p class="cv-institution">National Polytechnic Institute <span class="cv-abbr">IPN</span></p>
        <p class="cv-detail">Major in Taxation.</p>
      </div>
      <div class="cv-logo-box">
        <img src="{{ base_path }}/images/ipn-logo.png" alt="IPN Logo" class="cv-university-logo" loading="lazy">
      </div>
    </div>

    <div class="cv-entry" data-rv>
      <div class="cv-info">
        <div class="cv-date">Until 2014 · Incomplete</div>
        <h3>Bachelor of Science in Financial Economics Engineering</h3>
        <p class="cv-institution">University <span class="cv-abbr">UNIVERSITY</span></p>
        <p class="cv-detail">Completed 4 of 8 semesters, plus part of the fifth.</p>
      </div>
      <div class="cv-logo-box">
        <img src="sin_letras.svg" alt="Universidad Logo" class="cv-university-logo" loading="lazy">
      </div>
    </div>
  </section>

  <!-- ============ 02 · EXPERIENCE ============ -->
  <section class="cv-section" id="cv-exp" data-reveal>
    <p class="sec-label" data-rv><b>02</b> — Professional Experience</p>
    <h2 class="sec-title fn-type" aria-label="Professional Journey">
      <span class="fn-type-text" data-type="Professional Journey"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <div class="cv-experience-list">

      <article class="cv-card" data-rv>
        <div class="cv-card-top">
          <h3>Academic Pages Collaborator</h3>
          <span class="cv-card-date">Spring 2024</span>
        </div>
        <p class="cv-org">GitHub University</p>
        <span class="cv-label">Responsibilities</span>
        <ul class="cv-list">
          <li>Updated and improved academic website templates.</li>
          <li>Reviewed website structure, content organization, and usability.</li>
          <li>Contributed to documentation and template maintenance.</li>
        </ul>
        <p class="cv-supervisor">Supervisor: The Users</p>
      </article>

      <article class="cv-card" data-rv>
        <div class="cv-card-top">
          <h3>Research Assistant</h3>
          <span class="cv-card-date">Fall 2015</span>
        </div>
        <p class="cv-org">GitHub University</p>
        <span class="cv-label">Responsibilities</span>
        <ul class="cv-list">
          <li>Reviewed research materials and organized project documentation.</li>
          <li>Assisted with collaborative review workflows and pull requests.</li>
          <li>Supported the maintenance of shared research resources.</li>
        </ul>
        <p class="cv-supervisor">Supervisor: Professor Hub</p>
      </article>

      <article class="cv-card" data-rv>
        <div class="cv-card-top">
          <h3>Research Assistant</h3>
          <span class="cv-card-date">Summer 2015</span>
        </div>
        <p class="cv-org">GitHub University</p>
        <span class="cv-label">Responsibilities</span>
        <ul class="cv-list">
          <li>Organized and categorized project issues.</li>
          <li>Maintained project tracking records and research resources.</li>
          <li>Supported collaborative project coordination.</li>
        </ul>
        <p class="cv-supervisor">Supervisor: Professor Git</p>
      </article>

    </div>
  </section>

  <!-- ============ 03 · RESEARCH INTERESTS ============ -->
  <section class="cv-section" id="cv-int" data-reveal>
    <p class="sec-label" data-rv><b>03</b> — Research Interests</p>
    <h2 class="sec-title fn-type" aria-label="Lines of Inquiry">
      <span class="fn-type-text" data-type="Lines of Inquiry"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <div class="cv-grid">
      <article class="cv-skill" data-rv><h3>Political Economy &amp; Institutions</h3><p>Economic theory, public choice, institutional economics, classical liberalism, and economic freedom.</p></article>
      <article class="cv-skill" data-rv><h3>Macroeconomics &amp; Monetary Policy</h3><p>Inflation, monetary stabilization, fiscal-monetary interactions, and macroeconomic performance.</p></article>
      <article class="cv-skill" data-rv><h3>Public Finance &amp; Taxation</h3><p>Tax policy, fiscal sustainability, public expenditure, and international taxation.</p></article>
      <article class="cv-skill" data-rv><h3>Law &amp; Institutions</h3><p>Property rights, corporate law, constitutional frameworks, and regulatory institutions.</p></article>
      <article class="cv-skill" data-rv><h3>Finance &amp; Accounting</h3><p>Financial analysis, corporate finance, accounting standards, and financial reporting.</p></article>
      <article class="cv-skill" data-rv><h3>Economic History &amp; Development</h3><p>Adam Smith, the Enlightenment, comparative institutions, and long-term prosperity.</p></article>
    </div>
  </section>

  <!-- ============ 04 · SKILLS ============ -->
  <section class="cv-section" id="cv-skills" data-reveal>
    <p class="sec-label" data-rv><b>04</b> — Skills &amp; Competencies</p>
    <h2 class="sec-title fn-type" aria-label="The Toolkit">
      <span class="fn-type-text" data-type="The Toolkit"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <div class="cv-grid">
      <article class="cv-skill" data-rv><h3>Legal Research</h3><p>Legal research, statutory interpretation, regulatory analysis, and corporate law.</p></article>
      <article class="cv-skill" data-rv><h3>Economic Analysis</h3><p>Macroeconomic indicators, fiscal policy assessment, and comparative analysis.</p></article>
      <article class="cv-skill" data-rv><h3>Finance &amp; Accounting</h3><p>Financial statement analysis, taxation, accounting principles, and reporting.</p></article>
      <article class="cv-skill" data-rv><h3>Research &amp; Communication</h3><p>Literature reviews, academic writing, critical analysis, and research synthesis.</p></article>
    </div>
  </section>

  <!-- ============ 05 · LANGUAGES ============ -->
  <section class="cv-section" id="cv-lang" data-reveal>
    <p class="sec-label" data-rv><b>05</b> — Languages</p>
    <h2 class="sec-title fn-type" aria-label="Fluent In">
      <span class="fn-type-text" data-type="Fluent In"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <div class="cv-language-list">
      <div class="cv-language" data-rv>
        <div><strong>Spanish</strong><span>Fluent</span></div>
        <img src="{{ base_path }}/images/flag-spain.svg" alt="Spanish flag" class="cv-language-flag" loading="lazy">
      </div>
      <div class="cv-language" data-rv>
        <div><strong>Italian</strong><span>Fluent</span></div>
        <img src="{{ base_path }}/images/flag-italy.svg" alt="Italian flag" class="cv-language-flag" loading="lazy">
      </div>
      <div class="cv-language" data-rv>
        <div><strong>English</strong><span>Fluent</span></div>
        <img src="{{ base_path }}/images/flag-uk.svg" alt="English flag" class="cv-language-flag" loading="lazy">
      </div>
    </div>
  </section>

  <!-- ============ 06 · PUBLICATIONS ============ -->
  <section class="cv-section" id="cv-pub" data-reveal>
    <p class="sec-label" data-rv><b>06</b> — Publications</p>
    <h2 class="sec-title fn-type" aria-label="Written Work">
      <span class="fn-type-text" data-type="Written Work"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <article class="cv-card" data-rv>
      <div class="cv-card-top">
        <h3>Macroeconomic Effects of Fiscal Consolidation and Monetary Stabilization: Evidence from Argentina, 2023–2026</h3>
        <span class="cv-card-date">2023–2026</span>
      </div>
      <p class="cv-org"><span class="cv-abbr" style="margin-left:0;">Ongoing Research</span> · Working Paper</p>
      <p class="cv-detail">
        This paper examines Argentina's fiscal and monetary adjustment during 2023–2025, evaluating
        whether fiscal consolidation, elimination of deficit monetization, and regulatory reform reversed
        a decades-long pattern of chronic inflation, recurrent deficits, and elevated poverty. Using official
        data, before-and-after comparisons, growth accounting, and sectoral decomposition, the analysis
        documents annual inflation falling from 211% in December 2023 to 31.8% by September 2025, alongside
        Argentina's first primary fiscal surplus in fourteen years (1.8% of GDP, 2024) and 4.4% GDP growth
        in 2025. Poverty, which rose to 52.9% during the initial contraction, fell to 28.2% by late 2025 —
        its lowest level since 2018 — equivalent to roughly 11.4 million people crossing the poverty line
        in eighteen months. Because this design does not support strict causal identification, the findings
        are interpreted through the lens of fiscal dominance in economies marked by chronic debt intolerance,
        where credible consolidation may restore price stability more durably than sustained monetization.
      </p>
    </article>
  </section>

  <!-- ============ 07 · CERTIFICATION ARCHIVE ============ -->
  <section class="cv-section" id="cv-ca" data-reveal>
    <p class="sec-label" data-rv><b>07</b> — Diplomas, Courses &amp; Certifications</p>
    <h2 class="sec-title fn-type" aria-label="Certification Archive">
      <span class="fn-type-text" data-type="Certification Archive"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>

    <div class="ca-chips" data-rv>
      <span>42 Programs</span>
      <span>4 Diplomas</span>
      <span>32 Courses</span>
      <span>6 Simulations</span>
      <span>10 Institutions</span>
      <span>Worldwide</span>
      <span>Archive Operational</span>
    </div>

    <div class="ca-controls" data-rv>
      <input class="ca-search" id="ca-q" type="text" placeholder="Buscar programa, institución, país…">
      <button class="ca-chip active" data-f="All">All</button>
      <button class="ca-chip" data-f="Diploma">Diploma</button>
      <button class="ca-chip" data-f="Course">Course</button>
      <button class="ca-chip" data-f="Simulation">Simulation</button>
      <span class="ca-count" id="ca-count">42 / 42</span>
    </div>

    <div class="ca-tbl-wrap">
      <table class="ca-tbl">
        <thead><tr><th>No.</th><th>Program</th><th>Institution</th><th>Type</th><th>Region</th></tr></thead>
        <tbody id="ca-b"></tbody>
      </table>
    </div>

    <script>
    var CA_DATA=[
    {n:"C.01",t:"Investment Banking Job Simulation",i:"Forage",type:"Simulation",p:"JPMorganChase",r:"Global"},
    {n:"C.02",t:"Tax Job Simulation",i:"Forage",type:"Simulation",p:"PwC US",r:"Global"},
    {n:"C.03",t:"Litigation Job Simulation",i:"Forage",type:"Simulation",p:"Morrison Foerster",r:"Global"},
    {n:"C.04",t:"UK Law 101 Job Simulation",i:"Forage",type:"Simulation",p:"BCLP",r:"Global"},
    {n:"C.05",t:"US Capital Markets Job Simulation",i:"Forage",type:"Simulation",p:"Freshfields",r:"Global"},
    {n:"C.06",t:"Alternative Dispute Resolution Job Simulation",i:"Forage",type:"Simulation",p:"CIArb — Chartered Institute of Arbitrators",r:"Global"},
    {n:"C.07",t:"All About Arbitration",i:"Hunt ADR",type:"Course",r:"United Kingdom"},
    {n:"C.08",t:"All About Mediation",i:"Hunt ADR",type:"Course",r:"United Kingdom"},
    {n:"C.09",t:"Introduction to Behavioral Science in Public Policy",i:"World Bank Group",type:"Course",r:"Washington, D.C."},
    {n:"C.10",t:"Documenting Development Data Using Metadata Standards",i:"World Bank Group",type:"Course",r:"Washington, D.C."},
    {n:"C.11",t:"Understanding Citizen Data for Better Decision-Making",i:"World Bank Group",type:"Course",r:"Washington, D.C."},
    {n:"C.12",t:"Manage Successful Field Research",i:"World Bank Group",type:"Course",r:"Washington, D.C."},
    {n:"C.13",t:"Behavioral Diagnostics for Public Policy",i:"World Bank Group",type:"Course",r:"Washington, D.C."},
    {n:"C.14",t:"Freedom of Expression",i:"CNDH",type:"Course",r:"Mexico"},
    {n:"C.15",t:"Diploma in Financial Education",i:"CONDUSEF",type:"Diploma",r:"Mexico"},
    {n:"C.16",t:"Diploma in Insurance",i:"CONDUSEF",type:"Diploma",r:"Mexico"},
    {n:"C.17",t:"Diploma in Amparo Law",i:"SCJN",type:"Diploma",r:"Mexico"},
    {n:"C.18",t:"Diploma in Legal Epistemology",i:"TEPJF",type:"Diploma",r:"Mexico"},
    {n:"C.19",t:"Macroeconomics I (2nd Edition)",i:"CAF",type:"Course",r:"Latin America"},
    {n:"C.20",t:"Monetary Economics (2nd Edition)",i:"CAF",type:"Course",r:"Latin America"},
    {n:"C.21",t:"Economic Growth (2nd Edition)",i:"CAF",type:"Course",r:"Latin America"},
    {n:"C.22",t:"Dynamic Macroeconomics (2nd Edition)",i:"CAF",type:"Course",r:"Latin America"},
    {n:"C.23",t:"Introduction to Impact Evaluation for Public Management (2nd Edition)",i:"CAF",type:"Course",r:"Latin America"},
    {n:"C.24",t:"Finance I: Financial Economics (2nd Edition)",i:"CAF",type:"Course",r:"Latin America"},
    {n:"C.25",t:"Environmental and Social Risk Management for Financial Institutions (2nd Edition)",i:"CAF",type:"Course",r:"Latin America"},
    {n:"C.26",t:"The Rise of Artificial Intelligence",i:'Urbino "Carlo Bo"',type:"Course",r:"Italy"},
    {n:"C.27",t:"Artificial Intelligence",i:'Urbino "Carlo Bo"',type:"Course",r:"Italy"},
    {n:"C.28",t:"What Is Sustainability",i:'Urbino "Carlo Bo"',type:"Course",r:"Italy"},
    {n:"C.29",t:"Money and Payments",i:'Urbino "Carlo Bo"',type:"Course",r:"Italy"},
    {n:"C.30",t:"English4U2",i:'Urbino "Carlo Bo"',type:"Course",r:"Italy"},
    {n:"C.31",t:"Digital Human (Human in the Digital Age)",i:'Urbino "Carlo Bo"',type:"Course",r:"Italy"},
    {n:"C.32",t:"Macroeconomics",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.33",t:"Heterogeneous Agent Models in Macroeconomics",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.34",t:"Mathematical Methods for Economics",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.35",t:"Financial Intermediation",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.36",t:"Business English",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.37",t:"Tax Law",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.38",t:"Python Programming",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.39",t:"International Cyber Law",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.40",t:"Human Rights: Global and Local Protection",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.41",t:"Global Economic Strategies and Economic Intelligence",i:"Naples Federico II",type:"Course",r:"Italy"},
    {n:"C.42",t:"Corporate Governance",i:"Naples Federico II",type:"Course",r:"Italy"}
    ];

    function caBadge(t){return '<span class="ca-tp ca-tp-'+t.toLowerCase()+'">'+t+'</span>'}

    var b='';
    for(var i=0;i<CA_DATA.length;i++){var d=CA_DATA[i];
      var q=(d.t+' '+d.i+' '+(d.p||'')+' '+d.r+' '+d.type).toLowerCase().replace(/"/g,'');
      b+='<tr data-type="'+d.type+'" data-q="'+q+'"><td class="ca-no">'+d.n+'</td><td><span class="ca-pn">'+d.t+'</span>'+(d.p?'<span class="ca-ps">with '+d.p+'</span>':'')+'</td><td class="ca-ins">'+d.i+'</td><td>'+caBadge(d.type)+'</td><td class="ca-rg">'+d.r+'</td></tr>'}
    b+='<tr id="ca-empty" class="ca-empty" style="display:none"><td colspan="5">No records match your search.</td></tr>';
    document.getElementById('ca-b').innerHTML=b;

    var caq='',caft='All';
    function caFilt(){
      var rows=document.querySelectorAll('#ca-b tr');var vis=0;
      for(var i=0;i<rows.length;i++){var r=rows[i];
        var dq=r.getAttribute('data-q');if(dq===null)continue;
        var ok=(caft==='All'||r.getAttribute('data-type')===caft)&&(caq===''||dq.indexOf(caq)>-1);
        r.style.display=ok?'':'none';if(ok)vis++}
      document.getElementById('ca-count').textContent=vis+' / '+CA_DATA.length;
      document.getElementById('ca-empty').style.display=vis?'none':'';
    }
    document.getElementById('ca-q').addEventListener('input',function(){caq=this.value.toLowerCase().trim();caFilt()});
    var caChips=document.querySelectorAll('.ca-chip');
    for(var i=0;i<caChips.length;i++){caChips[i].addEventListener('click',function(){
      for(var j=0;j<caChips.length;j++)caChips[j].classList.remove('active');
      this.classList.add('active');caft=this.getAttribute('data-f');caFilt()
    })}
    caFilt();
    </script>
  </section>

  <!-- ============ 08 · AWARDS ============ -->
  <section class="cv-section" id="cv-awards" data-reveal>
    <p class="sec-label" data-rv><b>08</b> — Awards &amp; Academic Distinctions</p>
    <h2 class="sec-title fn-type" aria-label="Honors & Distinctions">
      <span class="fn-type-text" data-type="Honors &amp; Distinctions"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <article class="cv-card" data-rv>
      <h3>Example Academic Distinction</h3>
      <p class="cv-org">Example University · 20XX</p>
      <p class="cv-detail">Recognition for academic achievement and outstanding performance.</p>
    </article>
    <article class="cv-card" data-rv style="margin-top:14px;">
      <h3>Example Research Recognition</h3>
      <p class="cv-org">Example Academic Institution · 20XX</p>
      <p class="cv-detail">Recognition for research contributions in economics, finance, law, or public policy.</p>
    </article>
  </section>

  <!-- ============ 09 · SERVICE ============ -->
  <section class="cv-section" id="cv-service" data-reveal>
    <p class="sec-label" data-rv><b>09</b> — Academic Service &amp; Leadership</p>
    <h2 class="sec-title fn-type" aria-label="Beyond the Classroom">
      <span class="fn-type-text" data-type="Beyond the Classroom"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <article class="cv-card" data-rv>
      <h3>Academic Mentorship</h3>
      <p class="cv-detail">Supported students across disciplines through academic guidance, intellectual development, and assistance with educational goals.</p>
    </article>
    <article class="cv-card" data-rv style="margin-top:14px;">
      <h3>Example Academic Committee Member</h3>
      <p class="cv-org">Example Academic Organization · 20XX–20XX</p>
      <p class="cv-detail">Example responsibilities: academic coordination, event planning, peer support, and research-related activities.</p>
    </article>
  </section>

  <!-- ============ 10 · CV PDF ============ -->
  <section class="cv-section" id="cv-pdf" data-reveal>
    <p class="sec-label" data-rv><b>10</b> — Curriculum Vitae</p>
    <h2 class="sec-title fn-type" aria-label="The Full Dossier">
      <span class="fn-type-text" data-type="The Full Dossier"></span><span class="fn-cursor" aria-hidden="true">_</span>
    </h2>
    <article class="cv-card" data-rv>
      <h3>Available upon request</h3>
      <p class="cv-detail">
        The complete professional dossier — education, experience, research, and certifications —
        is available upon request. Access it directly, or reach out through the contact links.
      </p>
      <p style="margin:16px 0 0; display:flex; gap:12px; flex-wrap:wrap;">
        <a class="cv-btn" href="{{ base_path }}/files/Jonathan_CV.pdf" target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
        <a class="cv-btn" href="{{ base_path }}/files/Jonathan_CV.pdf" download>Download ↓</a>
      </p>
    </article>

    <details class="cv-details">
      <summary>Preview document</summary>
      <div class="pdf-frame">
        <iframe src="{{ base_path }}/files/Jonathan_CV.pdf" title="Academic Curriculum Vitae" width="100%" height="800" loading="lazy"></iframe>
      </div>
    </details>
  </section>

  <p class="cv-footer" data-rv>Curriculum Vitae · Academic Profile · Last updated: 2026</p>

</main>

<!-- ============ FOOTER ============ -->
<footer id="fin">
  <div data-reveal>
    <p class="fin-title" data-split>Fin.</p>
    <div class="fin-row">
      <span>Jonathan Simon P. — Curriculum Vitae · 2026</span>
      <div class="fin-chips">
        <span class="chip">Law</span><span class="chip">Economics</span><span class="chip">Finance</span>
      </div>
      <a href="/">← Back to Home</a>
      <a href="#top">Back to top ↑</a>
    </div>
  </div>
</footer>

<script defer src="/assets/js/fieldnotes.js"></script>
</body>
</html>
