/* =====================================================================
   Raden Aryo Dwiputra Permana — Portfolio Interactivity & Motion
   Reads all content from window.PORTFOLIO (data.js).
   ===================================================================== */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO;
  if (!DATA) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const ICONS = {
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    chip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    brain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.79 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.94-4.38-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.09.19-.14.31-.29.48-.14.17-.3.38-.43.5-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.45.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    cert: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/><path d="M4 22h16"/></svg>`,
    external: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  };

  /* -------------------- ENGRAVED MEDIEVAL SKELETAL HAND + MORNINGSTAR WEAPON -------------------- */
  const SKULL_HAND_SVG = `
    <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <!-- Forearm Radius & Ulna -->
      <path d="M82 146 L80 116 L90 114 L94 146 Z" fill="#b8aba2" stroke="#1a0609" stroke-width="2" stroke-linejoin="round"/>
      <path d="M96 146 L94 114 L104 115 L108 146 Z" fill="#9f938d" stroke="#1a0609" stroke-width="2" stroke-linejoin="round"/>
      <!-- Wrist Carpals -->
      <g fill="#d6cbc2" stroke="#1a0609" stroke-width="1.6">
        <rect x="77" y="106" width="10" height="9" rx="3.2"/>
        <rect x="87" y="105" width="10" height="9" rx="3.2"/>
        <rect x="97" y="106" width="10" height="9" rx="3.2"/>
      </g>
      <!-- Metacarpals (Palm Bones behind handle) -->
      <g stroke="#1a0609" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M77 107 L58 93 L62 88 L81 102 Z" fill="#d6cbc2"/>
        <path d="M79 105 L63 75 L69 72 L85 102 Z" fill="#e7e5e4"/>
        <path d="M87 104 L76 69 L82 67 L93 103 Z" fill="#e7e5e4"/>
        <path d="M95 105 L91 73 L97 74 L101 105 Z" fill="#d6cbc2"/>
        <path d="M101 107 L104 82 L109 84 L107 108 Z" fill="#b8aba2"/>
      </g>
      <!-- Forged Medieval Morningstar Weapon gripped diagonally through the palm -->
      <g class="morningstar-weapon">
        <!-- Iron Handle Shaft -->
        <path d="M119 135 L38 41" stroke="#140507" stroke-width="9" stroke-linecap="round"/>
        <path d="M119 135 L38 41" stroke="#8b827d" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M118 134 L39 42" stroke="#e7e5e4" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
        <!-- Grip Bands & Pommel Spike -->
        <path d="M94 102 L100 97 M102 112 L108 107 M110 121 L116 116" stroke="#2a0c10" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="120" cy="135" r="4.2" fill="#7f1d1d" stroke="#e7e5e4" stroke-width="1.2"/>
        <!-- Chain Collar under Morningstar Orb -->
        <rect x="37" y="37" width="11" height="6" rx="2.5" transform="rotate(-49 42.5 40)" fill="#524946" stroke="#e7e5e4" stroke-width="1.2"/>
        <!-- Spiked Morningstar Iron Orb -->
        <g transform="translate(30 30)">
          <path d="M0 -25 L3.8 -12 L-3.8 -12 Z M0 25 L3.8 12 L-3.8 12 Z M-25 0 L-12 3.8 L-12 -3.8 Z M25 0 L12 3.8 L12 -3.8 Z M17.5 -17.5 L7.5 -11.5 L11.5 -7.5 Z M-17.5 -17.5 L-11.5 -7.5 L-7.5 -11.5 Z M17.5 17.5 L11.5 7.5 L7.5 11.5 Z M-17.5 17.5 L-7.5 11.5 L-11.5 7.5 Z" fill="#d6ccc2" stroke="#140507" stroke-width="1.3" stroke-linejoin="round"/>
          <circle r="13.5" fill="#2a0c10" stroke="#e7e5e4" stroke-width="1.8"/>
          <circle r="9.5" fill="none" stroke="rgba(239,68,68,0.45)" stroke-width="1"/>
          <circle r="4.6" fill="#ef4444"/>
          <circle r="2.2" fill="#fbbf24"/>
        </g>
      </g>
      <!-- Articulated Skeletal Fingers wrapping IN FRONT of the Morningstar shaft -->
      <!-- Thumb (f1) -->
      <g class="bone-f f1">
        <path d="M58 92 L70 79 L74 84 L62 96 Z" fill="#e7e5e4" stroke="#1a0609" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M71 80 L81 74 L83 79 L73 85 Z" fill="#f5efe6" stroke="#1a0609" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="59" cy="92" r="3" fill="#2a0c10" stroke="#e7e5e4" stroke-width="1.2"/>
        <circle cx="59" cy="92" r="1.2" fill="#ef4444"/>
      </g>
      <!-- Index Finger (f2) -->
      <g class="bone-f f2">
        <path d="M64 72 L52 62 L56 57 L68 67 Z" fill="#e7e5e4" stroke="#1a0609" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M52 62 L44 68 L48 73 L56 67 Z" fill="#f5efe6" stroke="#1a0609" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="64" cy="72" r="3.1" fill="#2a0c10" stroke="#e7e5e4" stroke-width="1.2"/>
        <circle cx="64" cy="72" r="1.25" fill="#ef4444"/>
      </g>
      <!-- Middle Finger (f3) -->
      <g class="bone-f f3">
        <path d="M78 66 L64 56 L68 51 L82 61 Z" fill="#f5efe6" stroke="#1a0609" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M64 56 L54 64 L58 69 L68 61 Z" fill="#f5efe6" stroke="#1a0609" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="78" cy="66" r="3.2" fill="#2a0c10" stroke="#e7e5e4" stroke-width="1.2"/>
        <circle cx="78" cy="66" r="1.3" fill="#f97316"/>
      </g>
      <!-- Ring Finger (f4) -->
      <g class="bone-f f4">
        <path d="M93 71 L79 65 L82 60 L96 66 Z" fill="#e7e5e4" stroke="#1a0609" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M79 65 L69 74 L73 79 L83 70 Z" fill="#f5efe6" stroke="#1a0609" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="93" cy="71" r="3" fill="#2a0c10" stroke="#e7e5e4" stroke-width="1.2"/>
        <circle cx="93" cy="71" r="1.25" fill="#ef4444"/>
      </g>
      <!-- Pinky Finger (f5) -->
      <g class="bone-f f5">
        <path d="M105 81 L93 76 L96 71 L108 76 Z" fill="#d6cbc2" stroke="#1a0609" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M93 76 L83 84 L87 88 L96 81 Z" fill="#e7e5e4" stroke="#1a0609" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="105" cy="81" r="2.8" fill="#2a0c10" stroke="#d6cbc2" stroke-width="1.1"/>
        <circle cx="105" cy="81" r="1.1" fill="#ef4444"/>
      </g>
    </svg>`;

  /* -------------------- ORNATE GOTHIC BORDER: CHAINS, ROOTS, ROSES & SERPENTS -------------------- */
  const ORNATE_CORNER_SERPENT_SVG = `
    <svg viewBox="0 0 128 128" fill="none" aria-hidden="true">
      <!-- Bold Forged Iron Chain Links along left & top edges -->
      <g stroke="#140507" stroke-width="5.2" stroke-linecap="round">
        <rect x="3.5" y="42" width="7.5" height="17" rx="3.7"/>
        <rect x="3.5" y="66" width="7.5" height="17" rx="3.7"/>
        <rect x="44" y="3.5" width="17" height="7.5" rx="3.7"/>
        <rect x="68" y="3.5" width="17" height="7.5" rx="3.7"/>
      </g>
      <g stroke="#d6ccc2" stroke-width="2.1">
        <rect x="3.5" y="42" width="7.5" height="17" rx="3.7" fill="#2c0b10"/>
        <rect x="3.5" y="66" width="7.5" height="17" rx="3.7" fill="#2c0b10"/>
        <rect x="44" y="3.5" width="17" height="7.5" rx="3.7" fill="#2c0b10"/>
        <rect x="68" y="3.5" width="17" height="7.5" rx="3.7" fill="#2c0b10"/>
      </g>
      <circle cx="7.2" cy="50.5" r="1.8" fill="#ef4444"/>
      <circle cx="7.2" cy="74.5" r="1.8" fill="#ef4444"/>
      <circle cx="52.5" cy="7.2" r="1.8" fill="#ef4444"/>
      <circle cx="76.5" cy="7.2" r="1.8" fill="#ef4444"/>
      <!-- Thick Gnarled Thorny Roots & Woody Vines -->
      <path d="M9 124 C4 96 16 74 8 46 C5 30 9 14 20 9 C36 4 54 16 82 9 C100 4 114 10 125 7" stroke="#1a0b06" stroke-width="8.2" stroke-linecap="round"/>
      <path d="M9 124 C4 96 16 74 8 46 C5 30 9 14 20 9 C36 4 54 16 82 9 C100 4 114 10 125 7" stroke="#8c5634" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M9 124 C4 96 16 74 8 46 C5 30 9 14 20 9 C36 4 54 16 82 9 C100 4 114 10 125 7" stroke="#c28452" stroke-width="1.3" stroke-linecap="round" opacity="0.88"/>
      <path d="M13 102 C25 88 18 72 11 60 M52 12 C64 24 76 18 88 11" stroke="#5e361e" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Sharp Silver-Bone Thorns -->
      <path d="M6 86 L0 80 L9 78 Z M14 60 L22 55 L13 52 Z M44 13 L41 21 L50 15 Z M72 8 L75 1 L80 9 Z M100 10 L103 19 L106 9 Z" fill="#e7e5e4" stroke="#1a0609" stroke-width="0.9"/>
      <!-- Serrated Emerald-Green Rose Leaves -->
      <path d="M21 21 C34 11 46 14 52 25 C41 30 29 30 21 21 Z" fill="#1e4d34" stroke="#0b1d13" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M21 21 C11 34 14 46 25 52 C30 41 30 29 21 21 Z" fill="#163b28" stroke="#0b1d13" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M25 22 C35 21 42 22 48 25 M22 25 C21 35 22 42 25 48" stroke="#6ee7b7" stroke-width="1" opacity="0.72"/>
      <!-- Bold Coiling Emerald Viper Serpent -->
      <g class="orn-serpent">
        <path d="M15 112 C24 94 7 78 17 58 C23 46 18 33 28 24 C39 14 56 25 74 16 C87 9 100 20 110 12" stroke="#0b1810" stroke-width="9.4" stroke-linecap="round"/>
        <path d="M15 112 C24 94 7 78 17 58 C23 46 18 33 28 24 C39 14 56 25 74 16 C87 9 100 20 110 12" stroke="#2e6e47" stroke-width="6.2" stroke-linecap="round"/>
        <path d="M15 112 C24 94 7 78 17 58 C23 46 18 33 28 24 C39 14 56 25 74 16 C87 9 100 20 110 12" stroke="#74cf93" stroke-width="2" stroke-dasharray="4 6" stroke-linecap="round"/>
        <!-- Distinct Diamond Viper Head + Golden Eye + Forked Crimson Tongue -->
        <path d="M104 13 C109 5 118 6 121 11 C118 17 109 18 104 13 Z" fill="#296340" stroke="#08120c" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M109 9 L117 10" stroke="#74cf93" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
        <circle cx="115" cy="9.8" r="1.8" fill="#fbbf24" stroke="#08120c" stroke-width="0.6"/>
        <path d="M121 11 L126.5 8.5 M121 11 L126.5 14" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round"/>
      </g>
      <!-- Sculpted Blood-Crimson Gothic Rose blooming at Corner -->
      <g transform="translate(20 20)">
        <circle r="15.5" fill="#4f0a11" stroke="#140406" stroke-width="1.6"/>
        <path d="M0 -13.5 C8 -13.5 13.5 -6 11 3 C8 11 0 14 -7 11 C-14 7 -14 -4 -8 -10 C-4 -13.5 0 -13.5 0 -13.5 Z" fill="#991b1b" stroke="#290508" stroke-width="1.2"/>
        <path d="M-8 -7 C0 -12 9 -9 9 -1 C9 7 2 10 -5 7 C-11 4 -11 -4 -8 -7 Z" fill="#dc2626" stroke="#3b070c" stroke-width="1"/>
        <path d="M-5 -4 C0 -8 6 -5 5 1 C4 6 -3 6 -5 2 C-6 -1 -5 -4 -5 -4 Z" fill="#f87171" stroke="#7f1d1d" stroke-width="0.9"/>
        <path d="M-2 -1 C1 -4 4 -1 2 2 C0 3 -2 2 -2 -1 Z" fill="#ef4444"/>
        <circle r="2.6" fill="#fbbf24"/>
      </g>
    </svg>`;

  const ORNATE_CORNER_ROSE_SVG = `
    <svg viewBox="0 0 104 104" fill="none" aria-hidden="true">
      <!-- Forged Chain Links -->
      <g stroke="#140507" stroke-width="4.4">
        <rect x="3" y="42" width="7" height="16" rx="3.5"/>
        <rect x="44" y="3" width="16" height="7" rx="3.5"/>
      </g>
      <g stroke="#d6ccc2" stroke-width="1.9">
        <rect x="3" y="42" width="7" height="16" rx="3.5" fill="#2c0b10"/>
        <rect x="44" y="3" width="16" height="7" rx="3.5" fill="#2c0b10"/>
      </g>
      <circle cx="6.5" cy="50" r="1.6" fill="#ef4444"/>
      <circle cx="52" cy="6.5" r="1.6" fill="#ef4444"/>
      <!-- Thick Gnarled Roots & Thorns -->
      <path d="M8 100 C4 74 14 52 8 26 C7 15 11 9 20 8 C44 4 68 14 100 7" stroke="#1a0b06" stroke-width="7.2" stroke-linecap="round"/>
      <path d="M8 100 C4 74 14 52 8 26 C7 15 11 9 20 8 C44 4 68 14 100 7" stroke="#8c5634" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M8 100 C4 74 14 52 8 26 C7 15 11 9 20 8 C44 4 68 14 100 7" stroke="#c28452" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M5 64 L0 59 L8 57 Z M12 36 L19 31 L11 28 Z M46 11 L44 18 L53 12 Z M76 8 L79 2 L82 9 Z" fill="#e7e5e4" stroke="#1a0609" stroke-width="0.8"/>
      <!-- Serrated Emerald Leaves -->
      <path d="M18 17 C30 9 41 12 46 21 C36 26 25 26 18 17 Z" fill="#1e4d34" stroke="#0b1d13" stroke-width="1.2"/>
      <path d="M17 18 C9 30 12 41 21 46 C26 36 26 25 17 18 Z" fill="#163b28" stroke="#0b1d13" stroke-width="1.2"/>
      <path d="M21 18 C30 17 36 18 42 21 M18 21 C17 30 18 36 21 42" stroke="#6ee7b7" stroke-width="0.9" opacity="0.72"/>
      <!-- Crimson Rose -->
      <g transform="translate(17 17)">
        <circle r="13" fill="#4f0a11" stroke="#140406" stroke-width="1.4"/>
        <path d="M0 -10.5 C7 -10.5 11 -4.5 9.5 3 C7 9.5 -1 11 -6.5 8 C-11 4 -11 -5 -5.5 -8.5 Z" fill="#b91c1c" stroke="#290508" stroke-width="1"/>
        <path d="M-4.5 -4.5 C0 -8.5 7 -5.5 6 1 C4.5 6 -3 6 -4.5 1.5 Z" fill="#ef4444"/>
        <path d="M-2 -1 C1 -3.5 3.5 -1 1.8 1.8 C0 3 -2 2 -2 -1 Z" fill="#fca5a5"/>
        <circle r="2.2" fill="#fbbf24"/>
      </g>
    </svg>`;

  function attachOrnateBorders() {
    $$(".glass-card, .gallery-item, .dossier-card").forEach((card) => {
      if (card.querySelector(":scope > .card-ornate-frame")) return;
      const frame = document.createElement("div");
      frame.className = "card-ornate-frame";
      frame.setAttribute("aria-hidden", "true");
      let brHtml = "";
      if (card.classList.contains("contact-card") || card.classList.contains("gallery-item")) {
        brHtml = `<span class="orn-corner orn-br">${ORNATE_CORNER_SERPENT_SVG}</span>`;
      } else if (card.classList.contains("dossier-card")) {
        brHtml = `<span class="orn-corner orn-br">${ORNATE_CORNER_ROSE_SVG}</span>`;
      }
      frame.innerHTML = `
        <span class="orn-edge orn-t"></span>
        <span class="orn-edge orn-b"></span>
        <span class="orn-edge orn-l"></span>
        <span class="orn-edge orn-r"></span>
        <span class="orn-corner orn-tl">${ORNATE_CORNER_SERPENT_SVG}</span>
        <span class="orn-corner orn-tr">${ORNATE_CORNER_SERPENT_SVG}</span>
        <span class="orn-corner orn-bl">${ORNATE_CORNER_ROSE_SVG}</span>
        ${brHtml}
      `;
      card.appendChild(frame);
    });
  }

  function attachSkullHands() {
    $$(".glass-card").forEach((card) => {
      if (card.classList.contains("contact-card")) return;
      if (!card.querySelector(".skull-hand:not(.hand-left)")) {
        const hand = document.createElement("span");
        hand.className = "skull-hand";
        hand.setAttribute("aria-hidden", "true");
        hand.innerHTML = SKULL_HAND_SVG;
        card.appendChild(hand);
      }
      if (
        card.classList.contains("portrait-card") &&
        !card.querySelector(".skull-hand.hand-left")
      ) {
        const left = document.createElement("span");
        left.className = "skull-hand hand-left";
        left.setAttribute("aria-hidden", "true");
        left.innerHTML = SKULL_HAND_SVG;
        card.appendChild(left);
      }
    });
    attachOrnateBorders();
  }

  /* -------------------- BESPOKE INFERNAL METAL MOTION VISUALS -------------------- */
  const VISUALS = {
    scada: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <defs><linearGradient id="g-scada" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b0406"/><stop offset="100%" stop-color="#25070b"/></linearGradient></defs>
        <rect width="320" height="200" fill="url(#g-scada)"/>
        <g stroke="rgba(220,38,38,0.14)" stroke-width="1"><path d="M0 50h320M0 100h320M0 150h320M80 0v200M160 0v200M240 0v200"/></g>
        <path class="viz-dash" d="M14 118 L60 118 L78 86 L96 140 L114 68 L136 122 L176 112 L198 76 L218 136 L242 96 L270 114 L306 114" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="114" cy="68" r="5" fill="#fbbf24"/><circle class="viz-pulse" cx="114" cy="68" r="7" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="198" cy="76" r="5" fill="#f97316"/><circle class="viz-pulse d2" cx="198" cy="76" r="7" fill="none" stroke="#f97316" stroke-width="2"/>
        <text x="16" y="28" fill="#fca5a5" font-family="JetBrains Mono" font-size="10">MODBUS TCP · 5020</text>
        <text x="228" y="28" fill="#f97316" font-family="JetBrains Mono" font-size="10">LIVE 1Hz</text>
      </svg>`,
    cmms: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <defs><linearGradient id="g-cmms" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d0507"/><stop offset="100%" stop-color="#1e070a"/></linearGradient></defs>
        <rect width="320" height="200" fill="url(#g-cmms)"/>
        <g stroke="rgba(220,38,38,0.14)" stroke-width="1"><path d="M0 66h320M0 133h320"/></g>
        <path class="viz-flow" d="M62 100 H160 H258" fill="none" stroke="#f97316" stroke-width="2.4"/>
        <g>
          <rect x="26" y="70" width="72" height="60" rx="10" fill="rgba(153,27,27,0.28)" stroke="#ef4444" stroke-width="1.4"/>
          <text x="62" y="96" text-anchor="middle" fill="#f5efe6" font-family="JetBrains Mono" font-size="9.5">ASSET</text>
          <text x="62" y="112" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono" font-size="8.5">REGISTRY</text>
          <rect x="124" y="70" width="72" height="60" rx="10" fill="rgba(234,88,12,0.22)" stroke="#f97316" stroke-width="1.4"/>
          <text x="160" y="96" text-anchor="middle" fill="#f5efe6" font-family="JetBrains Mono" font-size="9.5">FASTAPI</text>
          <text x="160" y="112" text-anchor="middle" fill="#fed7aa" font-family="JetBrains Mono" font-size="8.5">SERVICE</text>
          <rect x="222" y="70" width="72" height="60" rx="10" fill="rgba(217,119,6,0.18)" stroke="#fbbf24" stroke-width="1.4"/>
          <text x="258" y="96" text-anchor="middle" fill="#f5efe6" font-family="JetBrains Mono" font-size="9.5">LARAVEL</text>
          <text x="258" y="112" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono" font-size="8.5">WORK ORDER</text>
        </g>
        <circle cx="62" cy="50" r="3.5" fill="#ef4444"/><circle class="viz-pulse" cx="62" cy="50" r="5" fill="none" stroke="#ef4444" stroke-width="1.6"/>
        <circle cx="160" cy="50" r="3.5" fill="#f97316"/><circle class="viz-pulse d2" cx="160" cy="50" r="5" fill="none" stroke="#f97316" stroke-width="1.6"/>
        <circle cx="258" cy="50" r="3.5" fill="#fbbf24"/><circle class="viz-pulse d3" cx="258" cy="50" r="5" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
        <text x="16" y="176" fill="#9f938d" font-family="JetBrains Mono" font-size="9.5">CMMS WORKFLOW · FORGED CORE</text>
      </svg>`,
    line: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#0d0507"/>
        <path id="lf-path" d="M32 145 C 85 145, 78 52, 160 52 C 242 52, 232 145, 288 145" fill="none" stroke="rgba(220,38,38,0.22)" stroke-width="14" stroke-linecap="round"/>
        <path d="M32 145 C 85 145, 78 52, 160 52 C 242 52, 232 145, 288 145" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="6 6" class="viz-flow"/>
        <g>
          <circle r="11" fill="#ef4444" opacity="0.28"><animateMotion dur="4.2s" repeatCount="indefinite" rotate="auto"><mpath href="#lf-path"/></animateMotion></circle>
          <circle r="6" fill="#fbbf24"><animateMotion dur="4.2s" repeatCount="indefinite" rotate="auto"><mpath href="#lf-path"/></animateMotion></circle>
        </g>
        <text x="16" y="28" fill="#fca5a5" font-family="JetBrains Mono" font-size="9.5">ARDUINO NANO · TRACKING</text>
      </svg>`,
    iot: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#100507"/>
        <circle class="viz-pulse" cx="160" cy="100" r="24" fill="none" stroke="#ef4444" stroke-width="1.6"/>
        <circle class="viz-pulse d2" cx="160" cy="100" r="24" fill="none" stroke="#f97316" stroke-width="1.4"/>
        <circle class="viz-pulse d3" cx="160" cy="100" r="24" fill="none" stroke="#fbbf24" stroke-width="1.4"/>
        <line x1="160" y1="100" x2="82" y2="62" stroke="rgba(239,68,68,0.5)" stroke-dasharray="4 5" class="viz-flow"/>
        <line x1="160" y1="100" x2="244" y2="66" stroke="rgba(249,115,22,0.5)" stroke-dasharray="4 5" class="viz-flow"/>
        <line x1="160" y1="100" x2="232" y2="148" stroke="rgba(251,191,36,0.45)" stroke-dasharray="4 5" class="viz-flow"/>
        <line x1="160" y1="100" x2="90" y2="146" stroke="rgba(239,68,68,0.5)" stroke-dasharray="4 5" class="viz-flow"/>
        <circle cx="160" cy="100" r="14" fill="rgba(220,38,38,0.28)" stroke="#f97316" stroke-width="2"/>
        <circle cx="82" cy="62" r="7" fill="#ef4444"/><circle cx="244" cy="66" r="7" fill="#f97316"/>
        <circle cx="232" cy="148" r="7" fill="#fbbf24"/><circle cx="90" cy="146" r="7" fill="#ef4444"/>
        <text x="16" y="28" fill="#fed7aa" font-family="JetBrains Mono" font-size="9.5">ESP32 MESH · TELEMETRY</text>
      </svg>`,
    vision: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#0d0406"/>
        <rect x="78" y="48" width="164" height="104" rx="10" fill="rgba(220,38,38,0.08)" stroke="rgba(239,68,68,0.45)" stroke-width="1.5" stroke-dasharray="10 6"/>
        <path d="M78 66V48h18M224 48h18v18M242 134v18h-18M96 152H78v-18" fill="none" stroke="#ef4444" stroke-width="2.5"/>
        <g class="viz-scan"><line x1="80" y1="52" x2="240" y2="52" stroke="#f97316" stroke-width="2.5"/></g>
        <text x="160" y="104" text-anchor="middle" fill="#f5efe6" font-family="JetBrains Mono" font-size="13" font-weight="600">IDR 100.000</text>
        <text x="160" y="122" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono" font-size="9">YOLO · 0.96 CONF</text>
      </svg>`,
    market: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#120508"/>
        <g class="viz-float">
          <rect x="34" y="54" width="108" height="92" rx="12" fill="rgba(153,27,27,0.28)" stroke="#ef4444" stroke-width="1.5"/>
          <rect x="48" y="72" width="60" height="8" rx="4" fill="#ef4444" opacity="0.88"/>
          <rect x="48" y="88" width="80" height="6" rx="3" fill="rgba(245,239,230,0.3)"/>
          <rect x="48" y="102" width="68" height="6" rx="3" fill="rgba(245,239,230,0.2)"/>
          <text x="48" y="130" fill="#fca5a5" font-family="JetBrains Mono" font-size="9">BRAND</text>
        </g>
        <g class="viz-float f2">
          <rect x="178" y="54" width="108" height="92" rx="12" fill="rgba(234,88,12,0.2)" stroke="#f97316" stroke-width="1.5"/>
          <rect x="192" y="72" width="60" height="8" rx="4" fill="#f97316" opacity="0.9"/>
          <rect x="192" y="88" width="80" height="6" rx="3" fill="rgba(245,239,230,0.3)"/>
          <rect x="192" y="102" width="68" height="6" rx="3" fill="rgba(245,239,230,0.2)"/>
          <text x="192" y="130" fill="#fed7aa" font-family="JetBrains Mono" font-size="9">CREATOR</text>
        </g>
        <path class="viz-flow" d="M144 92 H176 M176 108 H144" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <text x="16" y="28" fill="#d6ccc2" font-family="JetBrains Mono" font-size="9.5">NEXT.JS · DUAL WORKSPACE</text>
      </svg>`,
    ml: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#0d0507"/>
        <g stroke="rgba(220,38,38,0.16)" stroke-width="1"><path d="M36 156H284M36 116H284M36 76H284"/></g>
        <rect class="viz-bar" x="56" y="92" width="32" height="64" rx="5" fill="#991b1b" opacity="0.92"/>
        <rect class="viz-bar b2" x="108" y="68" width="32" height="88" rx="5" fill="#dc2626" opacity="0.9"/>
        <rect class="viz-bar b3" x="160" y="104" width="32" height="52" rx="5" fill="#ea580c" opacity="0.88"/>
        <rect class="viz-bar b4" x="212" y="62" width="32" height="94" rx="5" fill="#ef4444" opacity="0.92"/>
        <path class="viz-dash" d="M56 118 Q124 44 192 98 T272 56" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
        <text x="16" y="28" fill="#fca5a5" font-family="JetBrains Mono" font-size="9.5">HIST GBDT · SMOTE · EDA</text>
      </svg>`,
    vote: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#0d0507"/>
        <rect x="44" y="48" width="232" height="108" rx="12" fill="rgba(220,38,38,0.06)" stroke="rgba(239,68,68,0.28)"/>
        <rect x="64" y="72" width="110" height="14" rx="7" fill="rgba(220,38,38,0.18)"/>
        <rect class="viz-bar" x="64" y="72" width="88" height="14" rx="7" fill="#ef4444" style="transform-origin:left center"/>
        <rect x="64" y="100" width="110" height="14" rx="7" fill="rgba(249,115,22,0.18)"/>
        <rect class="viz-bar b2" x="64" y="100" width="72" height="14" rx="7" fill="#f97316" style="transform-origin:left center"/>
        <rect x="64" y="128" width="110" height="14" rx="7" fill="rgba(251,191,36,0.16)"/>
        <rect class="viz-bar b3" x="64" y="128" width="96" height="14" rx="7" fill="#fbbf24" style="transform-origin:left center"/>
        <circle cx="226" cy="102" r="24" fill="rgba(234,88,12,0.16)" stroke="#f97316" stroke-width="2"/>
        <path d="M216 102l7 7 14-14" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="viz-pulse" cx="226" cy="102" r="20" fill="none" stroke="#f97316" stroke-width="1.5"/>
        <text x="16" y="28" fill="#fed7aa" font-family="JetBrains Mono" font-size="9.5">LARAVEL · E-VOTING · AUDIT LOG</text>
      </svg>`,
    api: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#110508"/>
        <path class="viz-flow" d="M64 100 H256" fill="none" stroke="#f97316" stroke-width="2"/>
        <g font-family="JetBrains Mono" font-size="8.5" text-anchor="middle">
          <rect x="28" y="76" width="54" height="48" rx="9" fill="rgba(153,27,27,0.34)" stroke="#ef4444"/>
          <text x="55" y="104" fill="#f5efe6">API</text>
          <rect x="100" y="76" width="54" height="48" rx="9" fill="rgba(220,38,38,0.24)" stroke="#f97316"/>
          <text x="127" y="104" fill="#f5efe6">DOMAIN</text>
          <rect x="172" y="76" width="54" height="48" rx="9" fill="rgba(234,88,12,0.2)" stroke="#fbbf24"/>
          <text x="199" y="104" fill="#f5efe6">REPO</text>
          <rect x="244" y="76" width="54" height="48" rx="9" fill="rgba(214,204,194,0.12)" stroke="#d6ccc2"/>
          <text x="271" y="104" fill="#f5efe6">DB</text>
        </g>
        <text x="16" y="28" fill="#fca5a5" font-family="JetBrains Mono" font-size="9.5">KOTLIN · KTOR · REST API</text>
      </svg>`,
    portal: () => `
      <svg class="stage-svg" viewBox="0 0 320 200" aria-hidden="true">
        <rect width="320" height="200" fill="#0d0507"/>
        <rect class="viz-tile" x="48" y="48" width="66" height="46" rx="9" fill="rgba(220,38,38,0.32)" stroke="#ef4444"/>
        <rect class="viz-tile t2" x="127" y="48" width="66" height="46" rx="9" fill="rgba(249,115,22,0.26)" stroke="#f97316"/>
        <rect class="viz-tile t3" x="206" y="48" width="66" height="46" rx="9" fill="rgba(251,191,36,0.22)" stroke="#fbbf24"/>
        <rect class="viz-tile t4" x="48" y="108" width="66" height="46" rx="9" fill="rgba(153,27,27,0.32)" stroke="#dc2626"/>
        <rect class="viz-tile t5" x="127" y="108" width="66" height="46" rx="9" fill="rgba(220,38,38,0.24)" stroke="#ef4444"/>
        <rect class="viz-tile t6" x="206" y="108" width="66" height="46" rx="9" fill="rgba(234,88,12,0.22)" stroke="#f97316"/>
        <text x="16" y="28" fill="#fca5a5" font-family="JetBrains Mono" font-size="9.5">POLMAN PORTAL · AGGREGATOR</text>
      </svg>`,
  };

  /* -------------------- HELPERS & I18N STATE -------------------- */
  let currentLang = localStorage.getItem("ra-lang") === "id" ? "id" : "en";
  let currentFilter = "all";

  const t = (key) => DATA.i18n?.[currentLang]?.ui?.[key] ?? DATA.i18n?.en?.ui?.[key] ?? key;
  const langPack = () => DATA.i18n?.[currentLang] ?? DATA.i18n?.en;

  const getRoles = () => langPack()?.roles || DATA.profile.roles;
  const getEducation = () =>
    DATA.education.map((e, i) => ({ ...e, ...(langPack()?.education?.[i] || {}) }));
  const getProject = (p) => {
    const tr = langPack()?.projects?.[p.id];
    if (!tr) return p;
    const links = (p.links || []).map((l, i) => ({
      ...l,
      label: tr.linkLabels?.[i] || l.label,
    }));
    return { ...p, ...tr, links };
  };
  const getAwards = () =>
    DATA.awards.map((a, i) => ({ ...a, ...(langPack()?.awards?.[i] || {}) }));
  const getCertifications = () =>
    DATA.certifications.map((c, i) => ({ ...c, ...(langPack()?.certifications?.[i] || {}) }));
  const getPublications = () =>
    (DATA.publications || []).map((p, i) => ({ ...p, ...(langPack()?.publications?.[i] || {}) }));
  const getTimeline = (kind) =>
    DATA[kind].map((it, i) => ({ ...it, ...(langPack()?.[kind]?.[i] || {}) }));
  const getSkills = () =>
    DATA.skills.map((g, i) => {
      const tr = langPack()?.skills?.[i];
      return tr ? { ...g, group: tr.group || g.group, items: tr.items || g.items } : g;
    });
  const getLanguages = () => {
    const lp = langPack();
    return DATA.languages.map((l, i) => ({
      ...l,
      name: lp?.languageNames?.[i] || l.name,
      level: lp?.languages?.[i] || l.level,
    }));
  };
  const getGallery = () =>
    DATA.gallery.map((g, i) => ({ ...g, caption: langPack()?.gallery?.[i] || g.caption }));

  const formatAwardPlace = (a) =>
    currentLang === "id"
      ? `${t("award.placeSuffix")} ${a.place.replace(/\D/g, "")}`
      : `${a.place} ${t("award.placeSuffix")}`;

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  let toastTimer;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function applyI18n() {
    document.documentElement.setAttribute("lang", currentLang);
    const pageTitle = t("page.title");
    if (pageTitle) document.title = pageTitle;
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val) el.textContent = val;
    });
    $$(".lang-opt").forEach((el) => {
      el.classList.toggle("active", el.dataset.langOpt === currentLang);
    });
  }

  function updateFilterCounts() {
    const counts = { all: DATA.projects.length };
    ["automation", "iot", "web", "ai", "hardware"].forEach((cat) => {
      counts[cat] = DATA.projects.filter((p) => p.categories.includes(cat)).length;
    });
    $$(".filter-count").forEach((el) => {
      const key = el.dataset.countFor;
      el.textContent = counts[key] ?? 0;
    });
  }

  /* -------------------- SINGLE INFERNAL MODE (NO LIGHT/DARK TOGGLE) -------------------- */
  try { localStorage.removeItem("ra-theme"); } catch {}

  /* -------------------- RENDER STATIC DATA -------------------- */
  function renderHero() {
    const p = DATA.profile;
    const lp = langPack();
    $("#hero-name").textContent = p.name;
    $("#hero-summary").textContent = lp?.summary || p.summary;
    $("#hero-photo").src = p.photo;
    $("#hero-photo").alt = `Portrait of ${p.name}`;
    $("#hero-cv-en").href = p.cv.en;
    $("#hero-cv-id").href = p.cv.id;
    $("#nav-cv-en").href = p.cv.en;
    $("#nav-cv-id").href = p.cv.id;

    const c = p.contacts;
    const socials = [
      { label: "LinkedIn", url: c.linkedin, icon: ICONS.linkedin },
      { label: "GitHub", url: c.github, icon: ICONS.github },
      { label: "Email", url: `mailto:${c.email}`, icon: ICONS.mail },
      { label: "WhatsApp", url: c.whatsapp, icon: ICONS.whatsapp },
      { label: "Instagram", url: c.instagram, icon: ICONS.instagram },
      { label: "TikTok", url: c.tiktok, icon: ICONS.tiktok },
    ];
    $("#hero-socials").innerHTML = socials
      .map(
        (s) => `<a class="social-pill" href="${esc(s.url)}" ${
          s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""
        } aria-label="${esc(s.label)}" title="${esc(s.label)}">${s.icon}</a>`
      )
      .join("");

    const statLabels = lp?.stats || DATA.stats.map((x) => x.label);
    $("#stats-grid").innerHTML = DATA.stats
      .map(
        (st, i) => `
        <div class="glass-card stat-card">
          <span class="stat-num" data-target="${st.value}" data-suffix="${esc(st.suffix)}">0</span>
          <span class="stat-label">${esc(statLabels[i] || st.label)}</span>
        </div>`
      )
      .join("");

    $("#footer-year").textContent = new Date().getFullYear();
  }

  function renderAbout() {
    const lp = langPack();
    $("#focus-grid").innerHTML = DATA.focus
      .map((f, i) => {
        const tf = lp?.focus?.[i];
        return `
        <article class="glass-card focus-card">
          <div class="focus-icon">${ICONS[f.icon] || ICONS.gear}</div>
          <h3>${esc(tf?.title || f.title)}</h3>
          <p>${esc(tf?.text || f.text)}</p>
        </article>`;
      })
      .join("");

    const paras = lp?.about || DATA.profile.about;
    $("#about-paragraphs").innerHTML = paras.map((text) => `<p>${esc(text)}</p>`).join("");

    $("#education-list").innerHTML = getEducation()
      .map(
        (e) => `
        <div class="edu-item">
          <div class="edu-top">
            <span class="edu-school">${esc(e.school)}</span>
            <span class="edu-period">${esc(e.period)}</span>
          </div>
          <div class="edu-degree">${esc(e.degree)}</div>
          <p class="edu-text">${esc(e.text)}</p>
        </div>`
      )
      .join("");
  }

  function renderProjects(filter = "all") {
    const rawList =
      filter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.categories.includes(filter));
    const list = rawList.map(getProject);

    const grid = $("#projects-grid");
    grid.innerHTML = list
      .map((p, idx) => {
        const hasPhoto = p.images && p.images.length > 0;
        const stageInner = hasPhoto
          ? `<img class="stage-photo" src="${esc(p.images[0])}" alt="${esc(p.title)}" loading="lazy" />
             <div class="stage-vignette"></div>
             <span class="stage-live-hud"><span class="pulse-dot sm"></span>${esc(t("card.preview"))}</span>`
          : (VISUALS[p.visual] || VISUALS.cmms)();

        const badge = p.badge ? `<span class="stage-badge">${esc(p.badge)}</span>` : "";

        return `
        <article class="glass-card project-card" data-project-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(t("card.inspect"))} — ${esc(p.title)}" style="animation-delay:${idx * 45}ms">
          <div class="project-stage">
            ${badge}
            ${stageInner}
          </div>
          <div class="project-body">
            <div class="project-head">
              <h3 class="project-title">${esc(p.title)}</h3>
              <span class="project-year">${esc(p.year)}</span>
            </div>
            <div class="project-subtitle">${esc(p.subtitle)}</div>
            <p class="project-desc">${esc(p.description)}</p>
            <div class="chip-list">
              ${p.stack.slice(0, 4).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span>${esc(t("card.inspect"))}</span>
              <span class="arrow">→</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    $$(".project-card", grid).forEach((card) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindSpotlight();
    attachSkullHands();
  }

  function renderAchievements() {
    const awards = getAwards();
    $("#awards-grid").innerHTML = awards
      .map(
        (a, i) => `
        <article class="glass-card award-card" data-award-idx="${i}" tabindex="0" role="button" aria-label="${esc(a.title)}">
          <div class="award-media">
            <img src="${esc(a.image)}" alt="${esc(a.title)} — ${esc(a.event)}" loading="lazy" />
          </div>
          <div class="award-body">
            <span class="award-place">${ICONS.trophy}<span>${esc(formatAwardPlace(a))}</span></span>
            <h3 class="award-title">${esc(a.title)}</h3>
            <div class="award-event">${esc(a.event)}</div>
            <p class="award-meta">${esc(a.issuer)} · ${esc(a.date)}</p>
          </div>
        </article>`
      )
      .join("");

    $$(".award-card").forEach((el) => {
      const a = awards[Number(el.dataset.awardIdx)];
      const open = () => openLightbox([{ src: a.image, caption: `${formatAwardPlace(a)} — ${a.title} (${a.event}, ${a.date})` }], 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });

    const certs = getCertifications();
    $("#certs-grid").innerHTML = certs
      .map(
        (c, i) => `
        <article class="glass-card cert-card" data-cert-idx="${i}" tabindex="0" role="button" aria-label="${esc(c.title)}">
          <div class="cert-thumb">
            <img src="${esc(c.image)}" alt="${esc(c.title)}" loading="lazy" />
          </div>
          <div class="cert-body">
            <h3 class="cert-title">${esc(c.title)}</h3>
            <p class="cert-issuer">${esc(c.issuer)} · ${esc(c.date)}</p>
            <div class="cert-cred">ID: ${esc(c.credential)}</div>
          </div>
        </article>`
      )
      .join("");

    $$(".cert-card").forEach((el) => {
      const c = certs[Number(el.dataset.certIdx)];
      const items = [
        { src: c.image, caption: `${c.title} — ${c.issuer} (${c.date})` },
        ...(c.extra || []).map((src, n) => ({ src, caption: `${c.title} — ${t("lb.page")} ${n + 2}` })),
      ];
      const open = () => openLightbox(items, 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });

    const pubsGrid = $("#pubs-grid");
    if (pubsGrid) {
      const pubs = getPublications();
      pubsGrid.innerHTML = pubs
        .map(
          (p) => `
          <article class="glass-card pub-card">
            <div class="pub-top">
              <span class="pub-badge">${ICONS.cert}<span>${esc(p.role)}</span></span>
              <span class="tl-period">${esc(p.date)}</span>
            </div>
            <h4 class="pub-title">${esc(p.title)}</h4>
            <div class="pub-subtitle">${esc(p.subtitle)}</div>
            <div class="pub-journal">${esc(p.journal)} · ${esc(p.meta)} · <span class="mono">DOI: ${esc(p.doi)}</span></div>
            <p class="pub-summary">${esc(p.summary)}</p>
            <div class="chip-list">
              ${(p.tags || []).map((tag) => `<span class="chip">${esc(tag)}</span>`).join("")}
            </div>
            <div class="pub-actions">
              <a class="btn btn-primary btn-sm" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(t("pub.readArticle"))}</span>${ICONS.external}</a>
              ${p.pdfUrl ? `<a class="btn btn-glass btn-sm" href="${esc(p.pdfUrl)}" target="_blank" rel="noopener noreferrer"><span>${esc(t("pub.downloadPdf"))}</span>${ICONS.external}</a>` : ""}
            </div>
          </article>`
        )
        .join("");
    }
  }

  function renderTimeline(kind, containerId, isWork = false) {
    const container = $(containerId);
    if (!container) return;
    const items = getTimeline(kind);
    container.innerHTML = items
      .map((item, idx) => {
        const pts = item.points?.length
          ? `<ul class="tl-points">${item.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>`
          : "";
        const typeTag = isWork && item.type ? `<span class="tl-type">${esc(item.type)}</span>` : "";
        const certBtn = item.image
          ? `<button class="tl-cert-btn" type="button" data-tl-img="${esc(item.image)}" data-tl-cap="${esc(item.role + ' — ' + item.org)}">${ICONS.cert}<span>${esc(t("card.viewCert"))}</span></button>`
          : "";

        return `
        <article class="glass-card tl-item${idx === 0 ? " tl-featured" : ""}" data-idx="${idx}">
          <div class="tl-head">
            <div class="tl-role">${esc(item.role)}${typeTag}</div>
            <span class="tl-period">${esc(item.period)}</span>
          </div>
          <div class="tl-org">${esc(item.org)}</div>
          ${pts}
          ${certBtn}
        </article>`;
      })
      .join("");

    $$(".tl-cert-btn", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox([{ src: btn.dataset.tlImg, caption: btn.dataset.tlCap }], 0);
      });
    });
  }

  function renderSkills() {
    $("#skills-groups").innerHTML = getSkills()
      .map(
        (g) => `
        <div class="glass-card skill-group">
          <h3>${esc(g.group)}</h3>
          <div class="chip-list">
            ${g.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    $("#languages-list").innerHTML = getLanguages()
      .map(
        (l) => `
        <div>
          <div class="lang-row">
            <span class="lang-name">${esc(l.name)}</span>
            <span class="lang-level">${esc(l.level)}</span>
          </div>
          <div class="lang-track">
            <div class="lang-fill" data-value="${l.value}"></div>
          </div>
        </div>`
      )
      .join("");
  }

  function renderGallery() {
    const items = getGallery();
    $("#gallery-grid").innerHTML = items
      .map(
        (g, i) => `
        <figure class="gallery-item ${g.tall ? "tall" : ""}" data-gal-idx="${i}" tabindex="0" role="button" aria-label="${esc(g.caption)}">
          <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" />
          <figcaption>${esc(g.caption)}</figcaption>
        </figure>`
      )
      .join("");

    const allItems = items.map((g) => ({ src: g.src, caption: g.caption }));
    $$(".gallery-item").forEach((el) => {
      const open = () => openLightbox(allItems, Number(el.dataset.galIdx));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    attachOrnateBorders();
  }

  function renderContact() {
    const c = DATA.profile.contacts;
    $("#contact-email-label").textContent = c.email;
    $("#contact-whatsapp").href = c.whatsapp;
    $("#contact-linkedin").href = c.linkedin;
    $("#contact-github").href = c.github;
    $("#contact-extra-links").innerHTML = `
      <a href="${esc(c.instagram)}" target="_blank" rel="noopener noreferrer">Instagram · @r.aryodprmna</a>
      <a href="${esc(c.tiktok)}" target="_blank" rel="noopener noreferrer">TikTok · @ruang.wawasan_</a>
      <a href="${esc(DATA.profile.cv.en)}" download>${esc(t("cv.en"))}</a>
      <a href="${esc(DATA.profile.cv.id)}" download>${esc(t("cv.id"))}</a>
    `;

    const copyBtn = $("#copy-email-btn");
    if (!copyBtn.dataset.bound) {
      copyBtn.dataset.bound = "1";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(c.email);
          showToast(t("toast.copied"));
        } catch {
          window.location.href = `mailto:${c.email}`;
        }
      });
    }
  }

  /* -------------------- PROJECT DETAIL MODAL -------------------- */
  const modal = $("#project-modal");
  function openProjectModal(id) {
    const raw = DATA.projects.find((x) => x.id === id);
    if (!raw) return;
    const p = getProject(raw);

    const media = $("#modal-media");
    if (p.images && p.images.length) {
      const thumbs =
        p.images.length > 1
          ? `<div class="modal-thumbs">
              ${p.images
                .map(
                  (src, idx) =>
                    `<button class="modal-thumb ${idx === 0 ? "active" : ""}" type="button" data-src="${esc(src)}" aria-label="Show screenshot ${idx + 1}">
                      <img src="${esc(src)}" alt="" />
                    </button>`
                )
                .join("")}
            </div>`
          : "";
      media.innerHTML = `<img class="modal-stage-img" id="modal-stage-img" src="${esc(p.images[0])}" alt="${esc(p.title)}" />${thumbs}`;
      const mainImg = $("#modal-stage-img", media);
      const lbItems = p.images.map((src, i) => ({ src, caption: `${p.title} (${i + 1}/${p.images.length})` }));
      let activeIdx = 0;
      mainImg.addEventListener("click", () => openLightbox(lbItems, activeIdx));
      $$(".modal-thumb", media).forEach((tb, idx) => {
        tb.addEventListener("click", () => {
          activeIdx = idx;
          mainImg.src = tb.dataset.src;
          $$(".modal-thumb", media).forEach((x) => x.classList.remove("active"));
          tb.classList.add("active");
        });
      });
    } else {
      media.innerHTML = (VISUALS[p.visual] || VISUALS.cmms)();
    }

    const metaTags = [p.year, ...(p.badge ? [p.badge] : []), ...p.categories.map((c) => t(`cat.${c}`))];
    $("#modal-meta").innerHTML = metaTags.map((t) => `<span class="mono-tag">${esc(t)}</span>`).join("");
    $("#modal-title").textContent = p.title;
    $("#modal-subtitle").textContent = p.subtitle;
    $("#modal-desc").textContent = p.description;
    $("#modal-highlights").innerHTML = (p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("");
    $("#modal-stack").innerHTML = p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("");
    $("#modal-links").innerHTML = (p.links || [])
      .map(
        (l) => `<a class="btn btn-primary btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(l.label)}</span>${ICONS.external}</a>`
      )
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  $("#modal-close").addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeProjectModal(); });

  /* -------------------- LIGHTBOX -------------------- */
  const lb = $("#lightbox");
  let lbList = [];
  let lbIndex = 0;

  function renderLb() {
    const item = lbList[lbIndex];
    if (!item) return;
    $("#lb-img").src = item.src;
    $("#lb-img").alt = item.caption || "";
    $("#lb-caption").textContent = item.caption || "";
    $("#lb-counter").textContent = lbList.length > 1 ? `${lbIndex + 1} / ${lbList.length}` : "";
    $("#lb-prev").style.display = lbList.length > 1 ? "grid" : "none";
    $("#lb-next").style.display = lbList.length > 1 ? "grid" : "none";
  }

  function openLightbox(items, startIdx = 0) {
    lbList = items;
    lbIndex = startIdx;
    renderLb();
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    if (!modal.classList.contains("open")) document.body.style.overflow = "";
  }

  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", () => { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; renderLb(); });
  $("#lb-next").addEventListener("click", () => { lbIndex = (lbIndex + 1) % lbList.length; renderLb(); });
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

  /* -------------------- PROFILE DOSSIER POP-UP (ALL SKILLS & ACHIEVEMENTS) -------------------- */
  const dossierModal = $("#dossier-modal");
  function renderDossier() {
    const body = $("#dossier-body");
    if (!body) return;
    const awards = getAwards();
    const certs = getCertifications();
    const pubs = getPublications();
    const skills = getSkills();
    const langs = getLanguages();

    const pubsHtml = pubs
      .map(
        (p) => `
        <a class="dossier-card clickable" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
          <h4>${esc(p.title)}</h4>
          <p>${esc(p.journal)} · ${esc(p.meta)} (${esc(p.date)}) · DOI: ${esc(p.doi)}</p>
        </a>`
      )
      .join("");

    const awardsHtml = awards
      .map(
        (a, i) => `
        <div class="dossier-card clickable" data-d-award="${i}" tabindex="0" role="button">
          <h4>${esc(formatAwardPlace(a))} · ${esc(a.title)}</h4>
          <p>${esc(a.event)} — ${esc(a.issuer)} (${esc(a.date)})</p>
        </div>`
      )
      .join("");

    const certsHtml = certs
      .map(
        (c, i) => `
        <div class="dossier-card clickable" data-d-cert="${i}" tabindex="0" role="button">
          <h4>${esc(c.title)}</h4>
          <p>${esc(c.issuer)} (${esc(c.date)}) · ID: ${esc(c.credential)}</p>
        </div>`
      )
      .join("");

    const skillsHtml = skills
      .map(
        (g) => `
        <div class="dossier-card">
          <h4>${esc(g.group)}</h4>
          <div class="chip-list">${g.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}</div>
        </div>`
      )
      .join("");

    const langsHtml = langs
      .map((l) => `<span class="chip">${esc(l.name)} · ${esc(l.level)}</span>`)
      .join("");

    body.innerHTML = `
      <div id="dossier-sec-awards">
        <div class="dossier-section-title">${esc(t("dossier.awardsTitle"))}</div>
        <div class="dossier-grid">${awardsHtml}</div>
      </div>
      <div id="dossier-sec-certs">
        <div class="dossier-section-title">${esc(t("dossier.certsTitle"))}</div>
        <div class="dossier-grid">${certsHtml}</div>
      </div>
      <div id="dossier-sec-pubs">
        <div class="dossier-section-title">${esc(t("dossier.pubsTitle"))}</div>
        <div class="dossier-grid">${pubsHtml}</div>
      </div>
      <div id="dossier-sec-skills">
        <div class="dossier-section-title">${esc(t("dossier.skillsTitle"))}</div>
        <div class="dossier-grid">${skillsHtml}</div>
      </div>
      <div>
        <div class="dossier-section-title">${esc(t("dossier.langsTitle"))}</div>
        <div class="chip-list">${langsHtml}</div>
      </div>
    `;

    $$("[data-d-award]", body).forEach((el) => {
      const a = awards[Number(el.dataset.dAward)];
      const open = () => openLightbox([{ src: a.image, caption: `${formatAwardPlace(a)} — ${a.title} (${a.event}, ${a.date})` }], 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    $$("[data-d-cert]", body).forEach((el) => {
      const c = certs[Number(el.dataset.dCert)];
      const items = [
        { src: c.image, caption: `${c.title} — ${c.issuer} (${c.date})` },
        ...(c.extra || []).map((src, n) => ({ src, caption: `${c.title} — ${t("lb.page")} ${n + 2}` })),
      ];
      const open = () => openLightbox(items, 0);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    attachOrnateBorders();
  }

  function openDossierModal(focusSec = "") {
    renderDossier();
    dossierModal.classList.add("open");
    dossierModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (focusSec) {
      const target = $(`#dossier-sec-${focusSec}`, dossierModal);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  }

  function closeDossierModal() {
    dossierModal.classList.remove("open");
    dossierModal.setAttribute("aria-hidden", "true");
    if (!modal.classList.contains("open") && !lb.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  const dossierBtn = $("#profile-dossier-btn");
  if (dossierBtn) dossierBtn.addEventListener("click", () => openDossierModal(""));
  $("#dossier-close").addEventListener("click", closeDossierModal);
  dossierModal.addEventListener("click", (e) => { if (e.target === dossierModal) closeDossierModal(); });

  $$(".float-chip[data-chip-action]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const act = chip.dataset.chipAction;
      if (act === "award") {
        const a = getAwards()[Number(chip.dataset.awardIdx)];
        if (a) openLightbox([{ src: a.image, caption: `${formatAwardPlace(a)} — ${a.title} (${a.event}, ${a.date})` }], 0);
      } else if (act === "dossier") {
        openDossierModal(chip.dataset.focus || "");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lb.classList.contains("open")) closeLightbox();
      else if (dossierModal.classList.contains("open")) closeDossierModal();
      else if (modal.classList.contains("open")) closeProjectModal();
    } else if (lb.classList.contains("open") && lbList.length > 1) {
      if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; renderLb(); }
      if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % lbList.length; renderLb(); }
    }
  });

  /* -------------------- FILTERS & TABS -------------------- */
  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-btn").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentFilter = btn.dataset.filter;
      renderProjects(currentFilter);
    });
  });

  function switchLanguage(nextLang) {
    currentLang = nextLang === "id" ? "id" : "en";
    localStorage.setItem("ra-lang", currentLang);
    applyI18n();
    renderHero();
    $$(".stat-num", $("#stats-grid")).forEach((el) => {
      el.textContent = `${el.dataset.target}${el.dataset.suffix || ""}`;
    });
    renderAbout();
    renderProjects(currentFilter);
    renderAchievements();
    renderTimeline("leadership", "#timeline-leadership", false);
    renderTimeline("experience", "#timeline-work", true);
    renderSkills();
    $$(".lang-fill", $("#languages-list")).forEach((bar) => {
      bar.style.width = `${bar.dataset.value}%`;
    });
    renderGallery();
    renderContact();
    if (dossierModal.classList.contains("open")) renderDossier();
    resetRoleTicker();
    bindSpotlight();
    attachSkullHands();
  }

  $("#lang-toggle").addEventListener("click", () => {
    switchLanguage(currentLang === "en" ? "id" : "en");
  });

  /* -------------------- NAVBAR DROPDOWN / MOBILE / SCROLL-SPY -------------------- */
  const cvDrop = $("#cv-dropdown");
  const cvBtn = $("#cv-menu-btn");
  cvBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = cvDrop.classList.toggle("open");
    cvBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", () => {
    cvDrop.classList.remove("open");
    cvBtn.setAttribute("aria-expanded", "false");
  });

  const mobBtn = $("#mobile-toggle");
  const navLinks = $("#nav-links");
  mobBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobBtn.classList.toggle("open", open);
    mobBtn.setAttribute("aria-expanded", String(open));
  });
  $$("a", navLinks).forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobBtn.classList.remove("open");
      mobBtn.setAttribute("aria-expanded", "false");
    })
  );

  const spyObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.dataset.section === id));
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  ["about", "projects", "achievements", "organization", "work-experience", "gallery", "contact"].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) spyObs.observe(sec);
  });
  const progBar = $("#scroll-progress");
  let rafScroll = false;
  function updateScrollUI() {
    rafScroll = false;
    if (window.scrollY < 180) {
      $$(".nav-links a").forEach((a) => a.classList.remove("active"));
    }
    if (progBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      progBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }
  window.addEventListener("scroll", () => {
    if (!rafScroll) {
      rafScroll = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  /* -------------------- ROLE TICKER -------------------- */
  let tickerTimer = null;
  function startRoleTicker() {
    const el = $("#role-text");
    const roles = getRoles();
    if (!el || !roles?.length) return;
    el.textContent = roles[0];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ri = 0, ci = roles[0].length, deleting = true;
    const tick = () => {
      const list = getRoles();
      const word = list[ri % list.length];
      if (!deleting) {
        ci++;
        el.textContent = word.slice(0, ci);
        if (ci >= word.length) { deleting = true; tickerTimer = setTimeout(tick, 1800); return; }
        tickerTimer = setTimeout(tick, 58);
      } else {
        ci--;
        el.textContent = word.slice(0, ci);
        if (ci <= 0) { deleting = false; ri = (ri + 1) % list.length; tickerTimer = setTimeout(tick, 280); return; }
        tickerTimer = setTimeout(tick, 32);
      }
    };
    tickerTimer = setTimeout(tick, 2000);
  }

  function resetRoleTicker() {
    clearTimeout(tickerTimer);
    startRoleTicker();
  }

  /* -------------------- CURSOR SPOTLIGHT, CONTACT PARALLAX & PORTRAIT TILT -------------------- */
  function bindSpotlight() {
    $$(".glass-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
        card.style.setProperty("--mx", `${mx}px`);
        card.style.setProperty("--my", `${my}px`);
        if (card.classList.contains("contact-card")) {
          const inner = $("#contact-lucifer-bg .contact-lucifer-inner");
          if (inner && r.width > 0 && r.height > 0) {
            const dx = (mx / r.width - 0.5) * -28;
            const dy = (my / r.height - 0.5) * -24;
            inner.style.setProperty("--clx", `${dx.toFixed(1)}px`);
            inner.style.setProperty("--cly", `${dy.toFixed(1)}px`);
          }
        }
      });
      card.addEventListener("pointerleave", () => {
        if (card.classList.contains("contact-card")) {
          const inner = $("#contact-lucifer-bg .contact-lucifer-inner");
          if (inner) {
            inner.style.setProperty("--clx", "0px");
            inner.style.setProperty("--cly", "0px");
          }
        }
      });
    });
  }

  /* -------------------- LUCIFER MULTI-LAYER SCROLL & POINTER PARALLAX -------------------- */
  function initLuciferParallax() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = $("#lucifer-parallax");
    const layers = stage ? $$("[data-parallax-depth]", stage) : [];
    const target = { x: 0, y: 0, scroll: window.scrollY };
    const curr = { x: 0, y: 0, scroll: window.scrollY };

    window.addEventListener("pointermove", (e) => {
      target.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      target.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    }, { passive: true });
    window.addEventListener("scroll", () => {
      target.scroll = window.scrollY;
    }, { passive: true });

    const tick = () => {
      if (!document.hidden) {
        curr.x += (target.x - curr.x) * 0.08;
        curr.y += (target.y - curr.y) * 0.08;
        curr.scroll += (target.scroll - curr.scroll) * 0.1;

        for (let i = 0; i < layers.length; i++) {
          const el = layers[i];
          const depth = Number(el.dataset.parallaxDepth || 0.1);
          const px = curr.x * depth * -130;
          const py = curr.y * depth * -95 + (-curr.scroll * depth * 0.55);
          const sc = el.classList.contains("lucifer-layer-angel")
            ? 1 + Math.min(curr.scroll / 2800, 0.08)
            : 1;
          el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        }

        if (stage) {
          const fade = Math.min(Math.max(curr.scroll / 650, 0), 1);
          const op = 0.62 - fade * 0.36;
          stage.style.setProperty("--lucifer-stage-op", op.toFixed(3));
        }

        const contactBg = $("#contact-lucifer-bg .contact-lucifer-inner");
        if (contactBg && contactBg.parentElement) {
          const vh = window.innerHeight || 900;
          const r = contactBg.parentElement.getBoundingClientRect();
          if (r.bottom > -120 && r.top < vh + 120) {
            const norm = Math.max(-1, Math.min(1, ((r.top + r.height * 0.5) - vh * 0.5) / (vh * 0.85)));
            contactBg.style.setProperty("--clsy", `${(norm * 24).toFixed(1)}px`);
          }
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const stage = $("#portrait-stage");
  const pCard = $(".portrait-card", stage);
  if (stage && pCard && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      pCard.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    stage.addEventListener("pointerleave", () => {
      pCard.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* -------------------- SCROLL REVEALS / COUNTERS / BARS -------------------- */
  function initObservers() {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-visible");
          obs.unobserve(en.target);
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -30px 0px" }
    );
    $$(".reveal").forEach((el) => revObs.observe(el));

    // Stat count-up
    const statObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          $$(".stat-num", en.target).forEach((el) => {
            const target = Number(el.dataset.target || 0);
            const suffix = el.dataset.suffix || "";
            const start = performance.now();
            const dur = 1100;
            const step = (now) => {
              const p = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = `${Math.round(target * eased)}${suffix}`;
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
          obs.unobserve(en.target);
        });
      },
      { threshold: 0.3 }
    );
    statObs.observe($("#stats-grid"));

    // Language bars
    const langObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          $$(".lang-fill", en.target).forEach((bar) => {
            bar.style.width = `${bar.dataset.value}%`;
          });
          obs.unobserve(en.target);
        });
      },
      { threshold: 0.25 }
    );
    langObs.observe($("#languages-list"));
  }

  /* -------------------- HELLFIRE EMBER PARTICLE SYSTEM -------------------- */
  function initEmberCanvas() {
    const canvas = $("#ember-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const mouse = { x: -999, y: -999 };
    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    const COLORS = ["#ef4444", "#f97316", "#fbbf24", "#dc2626", "#fb923c"];
    const COUNT = Math.min(54, Math.max(26, Math.floor(window.innerWidth / 28)));
    const makeEmber = (initial = false) => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 12 + Math.random() * 40,
      r: 0.9 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.95,
      vx: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      sway: 0.25 + Math.random() * 0.6,
      alpha: 0.35 + Math.random() * 0.58,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    const embers = Array.from({ length: COUNT }, () => makeEmber(true));
    let rafId = null;

    const frame = (ts) => {
      if (document.hidden) { rafId = requestAnimationFrame(frame); return; }
      ctx.clearRect(0, 0, w, h);
      const tSec = ts * 0.001;

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.y -= e.vy;
        e.x += e.vx + Math.sin(tSec * 1.4 + e.phase) * e.sway;

        // Gentle mouse heat swirl
        const dx = e.x - mouse.x;
        const dy = e.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 19600 && distSq > 4) {
          const push = (1 - distSq / 19600) * 1.4;
          e.x += (dx / Math.sqrt(distSq)) * push;
        }

        if (e.y < -16 || e.x < -30 || e.x > w + 30) {
          embers[i] = makeEmber(false);
          continue;
        }

        const flicker = 0.72 + Math.sin(tSec * 6 + e.phase) * 0.28;
        const fadeTop = Math.min(1, Math.max(0, e.y / (h * 0.22)));
        const a = e.alpha * flicker * fadeTop;

        ctx.globalAlpha = a * 0.4;
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = a;
        ctx.fillStyle = e.r > 2.2 ? "#fff7ed" : e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);
  }

  /* -------------------- BOOT -------------------- */
  applyI18n();
  updateFilterCounts();
  renderHero();
  renderAbout();
  renderProjects("all");
  renderAchievements();
  renderTimeline("leadership", "#timeline-leadership", false);
  renderTimeline("experience", "#timeline-work", true);
  renderSkills();
  renderGallery();
  renderContact();
  bindSpotlight();
  attachSkullHands();
  initObservers();
  startRoleTicker();
  initEmberCanvas();
  initLuciferParallax();
})();
