---
title: "Essays & Op-Eds"
permalink: /essays-op-eds/
layout: archive
author_profile: true
---

<!-- JETBRAINS MONO FONT -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/system.css">

<style>
/* =========================================
HEADER DEL SISTEMA (versión compacta)
========================================= */
/* El título del theme, fuera... */
h1 { display: none; }
/* ...pero el nuestro, dentro */
.am-header h1 { display: block !important; }
.am-header { text-align: center; margin: 0 auto 6px; padding: 0 20px 24px; border-bottom: 1px solid #e5e1d9; }
.am-header h2 { font-size: .7rem; letter-spacing: .3em; text-transform: uppercase; color: #9a8d78; font-weight: 500; margin-bottom: 18px; }
.am-header h1 { font-size: clamp(1.8rem, 4vw, 2.4rem); font-weight: 700; letter-spacing: -.02em; line-height: 1.3; margin-bottom: 14px; color: #2a2a2a; }
.am-welcome { display: block; font-size: .55em; font-weight: 500; letter-spacing: .02em; color: #817766; margin-bottom: 8px; }
.am-main-title { display: block; font-size: 1em; font-weight: 700; letter-spacing: -.02em; }
.am-header > p { font-size: .78rem; color: #817766; max-width: 700px; margin: 0 auto; line-height: 1.75; }
.am-depth { display: inline-block; font-size: .58rem; letter-spacing: .28em; text-transform: uppercase; color: #9a8d78; padding: 5px 12px; border: 1px solid #e5e1d9; background: rgba(154,141,120,.05); margin-top: 18px; }

/* =========================================
ESSAYS
========================================= */
.essay-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 22px;
  margin: 36px 0;
}

.essay {
  min-width: 0;
  padding: 24px 22px 20px;
  border: 1px solid #e5e1d9;
  border-radius: 4px;
  background: transparent;
  transition: border-color 0.2s ease;
  font-family: "JetBrains Mono", monospace;
}

.essay:hover {
  border-color: #aaa18f;
}

.essay-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.essay-number {
  font-family: "JetBrains Mono", monospace;
  font-size: 1.65rem;
  font-weight: 400;
  line-height: 1;
  color: #a69a84;
}

.essay .category {
  margin: 0;
  font-size: 0.62rem;
  letter-spacing: 0.06em;
  line-height: 1.6;
  text-transform: uppercase;
  text-align: right;
  color: #817766;
}

.essay h3 {
  margin: 0 0 10px;
  font-family: "JetBrains Mono", monospace;
  font-size: 1rem;
  line-height: 1.7;
  font-weight: 600;
  color: inherit;
}

.essay .publication {
  margin: 0 0 16px;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.78rem;
  line-height: 1.7;
  font-weight: 600;
  color: inherit;
  opacity: 0.8;
}

.essay .description {
  margin: 0;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.75rem;
  line-height: 1.9;
  color: inherit;
  opacity: 0.8;
}

.essay .essay-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 22px;
  padding-top: 12px;
  border-top: 1px solid #e5e1d9;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.7rem;
  line-height: 1.7;
  text-decoration: none;
  color: inherit;
  opacity: 0.8;
}

/* Logo SIEMPRE igual — sin cambios al hacer hover.
   multiply funde el blanco del SVG con la card. */
.essay .essay-link .essay-logo {
  height: 15px;
  width: auto;
  flex-shrink: 0;
  opacity: 0.55;
  filter: grayscale(1);
  mix-blend-mode: multiply;
}

/* Marca de fuente en TEXTO (para revistas sin logo usable) */
.essay .essay-link .essay-logo-text {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: inherit;
  opacity: 0.55;
  flex-shrink: 0;
}

.essay .essay-link:hover {
  opacity: 1;
  text-decoration: underline;
}

.essays-note {
  margin-top: 30px;
  padding-top: 16px;
  border-top: 1px solid #e5e1d9;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.68rem;
  line-height: 1.9;
  opacity: 0.7;
}

@media (max-width: 600px) {
  .essay-grid {
    gap: 16px;
    margin-top: 26px;
  }

  .essay {
    padding: 21px 19px;
  }

  .essay-top {
    margin-bottom: 18px;
  }

  .essay h3 {
    font-size: 0.95rem;
  }

  .essay .description {
    font-size: 0.72rem;
  }

  .essay .essay-link .essay-logo {
    height: 13px;
  }

  .essay .essay-link .essay-logo-text {
    font-size: 0.56rem;
  }
}
</style>

<!-- CABECERA DEL SISTEMA -->
<header class="am-header">
  <h2>Signal Transmission</h2>
  <h1><span class="am-welcome">Political Economy · Social Theory · Individual Liberty</span><span class="am-main-title">Essays &amp; Op-Eds</span></h1>
  <p>Analytical essays and opinion pieces addressing contemporary economic policy and institutional reform — selected writing beyond formal academic publications.</p>
  <span class="am-depth">05 Published · Mises Institute — Mises Wire · Revista de Abogacía</span>
</header>

<div class="essay-grid">

  <article class="essay">
    <div class="essay-top">
      <span class="essay-number">01</span>
      <p class="category">Political Economy</p>
    </div>

    <h3>The Trap of Class Consciousness</h3>

    <p class="publication">Jonathan Simon P. · Mises Institute · Mises Wire</p>

    <p class="description">An essay exploring class consciousness through the lens of political economy and social theory.</p>

    <a class="essay-link" href="https://mises.org/mises-wire/trap-class-consciousness" target="_blank" rel="noopener noreferrer">
      <span>Read original essay ↗</span>
      <img class="essay-logo" src="https://upload.wikimedia.org/wikipedia/commons/8/86/Mises_Institute_logo.svg" alt="Mises Institute" loading="lazy">
    </a>
  </article>

  <article class="essay">
    <div class="essay-top">
      <span class="essay-number">02</span>
      <p class="category">Political Economy · History</p>
    </div>

    <h3>The Silent Theft: How Castro’s Regime Stole Aurelio Baldor’s Life, Work, and Legacy</h3>

    <p class="publication">Jonathan Simon P. · Mises Institute · Mises Wire</p>

    <p class="description">The story of Cuban mathematician Aurelio Baldor and the confiscation of his property and the appropriation of his intellectual legacy under Castro’s regime. The essay explores the relationship between private property, individual liberty, and political power.</p>

    <a class="essay-link" href="https://mises.org/mises-wire/silent-theft-how-castros-regime-stole-aurelio-baldors-life-work-and-legacy" target="_blank" rel="noopener noreferrer">
      <span>Read original essay ↗</span>
      <img class="essay-logo" src="https://upload.wikimedia.org/wikipedia/commons/8/86/Mises_Institute_logo.svg" alt="Mises Institute" loading="lazy">
    </a>
  </article>

  <article class="essay">
    <div class="essay-top">
      <span class="essay-number">03</span>
      <p class="category">Economic Theory · Political History</p>
    </div>

    <h3>Economic Calculation, Prices, and Freedom: The Destruction of Venezuela’s Economy under Chávez and Maduro</h3>

    <p class="publication">Jonathan Simon P. · Mises Institute · Mises Wire</p>

    <p class="description">An examination of Venezuela’s economic collapse under Chávez and Maduro through Ludwig von Mises’s theory of economic calculation. The essay explores how the suppression of private property and market prices undermined economic coordination, voluntary cooperation, and individual freedom.</p>

    <a class="essay-link" href="https://mises.org/mises-wire/destruction-venezuelas-economy-under-chavez-and-maduro/" target="_blank" rel="noopener noreferrer">
      <span>Read original essay ↗</span>
      <img class="essay-logo" src="https://upload.wikimedia.org/wikipedia/commons/8/86/Mises_Institute_logo.svg" alt="Mises Institute" loading="lazy">
    </a>
  </article>

  <article class="essay">
    <div class="essay-top">
      <span class="essay-number">04</span>
      <p class="category">History of Economic Thought · Political Philosophy</p>
    </div>

    <h3>The Parasite Prophet: Debt, Racism, Speculation, Resentment, and the Contradictions of Karl Marx</h3>

    <p class="publication">Jonathan Simon P. · Mises Institute · Mises Wire</p>

    <p class="description">Few figures embody a deeper contradiction between doctrine and conduct. Behind the revolutionary prophet who denounced the bourgeois order lies a man consumed by frustration, steeped in racial prejudice, and dependent on the fortunes of others — one of the most damning paradoxes of his legacy.</p>

    <a class="essay-link" href="https://mises.org/mises-wire" target="_blank" rel="noopener noreferrer">
      <span>Read on Mises Wire ↗</span>
      <img class="essay-logo" src="https://upload.wikimedia.org/wikipedia/commons/8/86/Mises_Institute_logo.svg" alt="Mises Institute" loading="lazy">
    </a>
  </article>

  <article class="essay">
    <div class="essay-top">
      <span class="essay-number">05</span>
      <p class="category">International Law · Human Rights</p>
    </div>

    <h3>Genocide and Dolus Specialis: The Case of Israel under International Law</h3>

    <p class="publication">Jonathan Simon P. · Revista de Abogacía</p>

    <p class="description">A legal analysis of genocide as defined by the 1948 Genocide Convention and the doctrine of dolus specialis — the specific intent to destroy — applied to Israel's military conduct in Gaza. Published in Spanish; also examines avenues for strengthening the enforcement of international human rights law.</p>

    <a class="essay-link" href="https://www.revistaabogacia.com/genocidio-y-dolus-specialis-el-caso-de-israel-en-el-derecho-internacional/" target="_blank" rel="noopener noreferrer">
      <span>Read original essay ↗</span>
      <span class="essay-logo-text">Revista de Abogacía</span>
    </a>
  </article>

</div>

<p class="essays-note">Selected writing beyond formal academic publications.</p>
