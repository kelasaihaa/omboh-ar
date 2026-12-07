/**
 * Enjin 3D Bersepadu 6 Topik Sains Kejuruteraan (DBS10072)
 * Mengawal pembinaan model 3D, fizik masa nyata, dan animasi sifar-rebuild GPU (object3D)
 * bagi kedua-dua Mod Kamera AR & Mod Simulasi 3D.
 */
(function () {
  const TOPICS = {
    1: {
      id: 1,
      markerId: 1,
      shortMs: "Topik 1: Mikrometer",
      shortEn: "Topic 1: Micrometer",
      titleMs: "Tolok Skru Mikrometer (0.01 mm)",
      titleEn: "Micrometer Screw Gauge (0.01 mm)",
      descMs: "Pusing bidal untuk mengapit objek ujian dan baca skala utama + skala bidal dengan kejituan 0.01 mm.",
      descEn: "Rotate the thimble to clamp the test specimen and read main + thimble scales to 0.01 mm precision.",
      actionMs: "🔩 Putar Bidal / Ukur",
      actionEn: "🔩 Rotate Thimble / Measure",
      activeMs: "🔓 Buka Rahang (Asal)",
      activeEn: "🔓 Open Spindle (Reset)",
      presets: [
        { labelMs: "Rod 5.38 mm", labelEn: "Rod 5.38 mm", val: 5.38, zeroErr: 0.00 },
        { labelMs: "Ralat Sifar +0.03", labelEn: "Zero Err +0.03", val: 5.38, zeroErr: 0.03 }
      ],
      slider: { min: 0.5, max: 10.0, step: 0.01, val: 5.38, lblMs: "Bukaan Spindel (mm):", lblEn: "Spindle Opening (mm):" },
      formulaNoteMs: "Bacaan Sebenar = (Skala Utama + Skala Bidal) − Ralat Sifar",
      formulaNoteEn: "Actual Reading = (Main Scale + Thimble Scale) − Zero Error"
    },
    2: {
      id: 2,
      markerId: 2,
      shortMs: "Topik 2: Brek SUVAT",
      shortEn: "Topic 2: SUVAT Braking",
      titleMs: "Gerakan Linear: Jarak Membrek Kereta (Contoh 2.2)",
      titleEn: "Linear Motion: Car Braking Distance (Example 2.2)",
      descMs: "Kereta memecut masuk dan membrek seragam (a = −5.0 m/s²) sehingga berhenti sepenuhnya (v = 0).",
      descEn: "Car decelerates uniformly (a = −5.0 m/s²) until coming to a complete halt (v = 0).",
      actionMs: "🛑 Mula Memecut & Brek",
      actionEn: "🛑 Start & Apply Brakes",
      activeMs: "🔄 Ulang Semula Trek",
      activeEn: "🔄 Reset Track",
      presets: [
        { labelMs: "Contoh 2.2 (25 m/s)", labelEn: "Ex 2.2 (25 m/s)", val: 25, decel: 5.0 },
        { labelMs: "Laju Tinggi (35 m/s)", labelEn: "High Speed (35 m/s)", val: 35, decel: 5.0 }
      ],
      slider: { min: 10, max: 35, step: 1, val: 25, lblMs: "Halaju Awal u (m/s):", lblEn: "Initial Velocity u (m/s):" },
      formulaNoteMs: "v² = u² + 2as ⇒ s = u² / (2|a|). Halaju berganda = jarak brek 4× ganda!",
      formulaNoteEn: "v² = u² + 2as ⇒ s = u² / (2|a|). Doubling speed quadruples braking distance!"
    },
    3: {
      id: 3,
      markerId: 3,
      shortMs: "Topik 3: Lif Newton",
      shortEn: "Topic 3: Newton Lift",
      titleMs: "Lif & Daya Tindak Balas Normal R (Contoh 3.2)",
      titleEn: "Elevator & Normal Reaction Force R (Example 3.2)",
      descMs: "Bandingkan bacaan penimbang berat (R) dengan berat sebenar (W = mg) semasa lif memecut naik atau turun.",
      descEn: "Compare digital scale reading (R) against true weight (W = mg) as the elevator accelerates up or down.",
      actionMs: "⬆️ Pecut Lif Mengikut a",
      actionEn: "⬆️ Accelerate Elevator",
      activeMs: "⏸️ Hentikan Lif (Pegun)",
      activeEn: "⏸️ Stop Elevator (Rest)",
      presets: [
        { labelMs: "Naik +2.0 (Contoh 3.2)", labelEn: "Up +2.0 (Ex 3.2)", val: 2.0, mass: 60 },
        { labelMs: "Turun −2.0 m/s²", labelEn: "Down −2.0 m/s²", val: -2.0, mass: 60 }
      ],
      slider: { min: -4.0, max: 4.0, step: 0.5, val: 2.0, lblMs: "Pecutan Lif a (m/s²):", lblEn: "Lift Accel a (m/s²):" },
      formulaNoteMs: "Naik memecut: R = m(g + a) > W  |  Turun memecut: R = m(g − a) < W",
      formulaNoteEn: "Accelerating up: R = m(g + a) > W  |  Accelerating down: R = m(g − a) < W"
    },
    4: {
      id: 4,
      markerId: 4,
      shortMs: "Topik 4: Roller Coaster",
      shortEn: "Topic 4: Roller Coaster",
      titleMs: "Keabadian Tenaga: Roller Coaster (Contoh 4.4)",
      titleEn: "Energy Conservation: Roller Coaster (Example 4.4)",
      descMs: "Perhatikan pertukaran langsung antara Tenaga Keupayaan Graviti (Ep) dan Tenaga Kinetik (Ek) sepanjang trek.",
      descEn: "Observe real-time conversion between Gravitational Potential Energy (Ep) and Kinetic Energy (Ek).",
      actionMs: "🎢 Lancarkan Gerabak",
      actionEn: "🎢 Launch Coaster Cart",
      activeMs: "⏸️ Jeda / Ulang Trek",
      activeEn: "⏸️ Pause / Reset Cart",
      presets: [
        { labelMs: "Contoh 4.4 (h=25 m)", labelEn: "Ex 4.4 (h=25 m)", val: 25, friction: 0.0 },
        { labelMs: "Dengan Geseran", labelEn: "With Friction", val: 25, friction: 0.18 }
      ],
      slider: { min: 10, max: 30, step: 1, val: 25, lblMs: "Ketinggian Puncak h (m):", lblEn: "Peak Height h (m):" },
      formulaNoteMs: "mgh = ½mv² ⇒ v_maks = √(2gh). Pada h = 25 m, v_maks = 22.15 m/s!",
      formulaNoteEn: "mgh = ½mv² ⇒ v_max = √(2gh). At h = 25 m, v_max = 22.15 m/s!"
    },
    5: {
      id: 5,
      markerId: 5,
      shortMs: "Topik 5: Jek Hidraulik",
      shortEn: "Topic 5: Hydraulic Jack",
      titleMs: "Prinsip Pascal: Jek Hidraulik Bengkel (Contoh 5.4 & 5.5)",
      titleEn: "Pascal's Principle: Hydraulic Jack (Examples 5.4 & 5.5)",
      descMs: "Tekan omboh kecil A₁ untuk memindahkan tekanan seragam melalui minyak dan mengangkat beban kereta F₂.",
      descEn: "Press small piston A₁ to transmit uniform fluid pressure and lift heavy car load F₂.",
      actionMs: "⬇️ Tekan Omboh Kecil (d₁)",
      activeMs: "⬆️ Lepaskan Omboh (Asal)",
      actionEn: "⬇️ Press Small Piston (d₁)",
      activeEn: "⬆️ Release Piston (Reset)",
      presets: [
        { labelMs: "Contoh 5.4 (F₁=600N)", labelEn: "Ex 5.4 (F₁=600N)", val: 600, A1: 0.02, A2: 0.50, gain: 25, d1: 25 },
        { labelMs: "Contoh 5.5 (D=2:10cm)", labelEn: "Ex 5.5 (D=2:10cm)", val: 80, A1: 0.000314, A2: 0.00785, gain: 25, d1: 25 }
      ],
      slider: { min: 100, max: 1000, step: 20, val: 600, lblMs: "Daya Input F₁ (N):", lblEn: "Input Force F₁ (N):" },
      formulaNoteMs: "P₁ = P₂ ⇒ F₁/A₁ = F₂/A₂  |  A₁ × d₁ = A₂ × d₂",
      formulaNoteEn: "P₁ = P₂ ⇒ F₁/A₁ = F₂/A₂  |  A₁ × d₁ = A₂ × d₂"
    },
    6: {
      id: 6,
      markerId: 6,
      shortMs: "Topik 6: Haba & Suhu",
      shortEn: "Topic 6: Heat & Temp",
      titleMs: "Kalorimetri: Pemindahan Haba & Keseimbangan Terma (Contoh 6.3)",
      titleEn: "Calorimetry: Heat Transfer & Thermal Equilibrium (Example 6.3)",
      descMs: "Rendam blok logam panas (200 °C) ke dalam air sejuk (25 °C) dan saksikan pemindahan zarah haba hingga suhu seimbang.",
      descEn: "Submerge the hot metal block (200 °C) into cool water (25 °C) and watch heat energy transfer to equilibrium.",
      actionMs: "🔥 Rendam Blok Panas",
      actionEn: "🔥 Submerge Hot Block",
      activeMs: "🔄 Angkat & Panaskan Semula",
      activeEn: "🔄 Lift & Reheat Block",
      presets: [
        { labelMs: "Besi 200 °C (Contoh 6.3)", labelEn: "Iron 200 °C (Ex 6.3)", val: 200, cMetal: 450 },
        { labelMs: "Kuprum 300 °C", labelEn: "Copper 300 °C", val: 300, cMetal: 385 }
      ],
      slider: { min: 80, max: 350, step: 10, val: 200, lblMs: "Suhu Awal Blok T_b (°C):", lblEn: "Block Temp T_b (°C):" },
      formulaNoteMs: "Q_hilang = Q_serap ⇒ m_b c_b (T_b − T_f) = m_w c_w (T_f − T_w)",
      formulaNoteEn: "Q_lost = Q_gained ⇒ m_b c_b (T_b − T_f) = m_w c_w (T_f − T_w)"
    }
  };

  window.PhysicsLab = {
    TOPICS: TOPICS,
    topicId: 5,
    lang: "ms",
    presetIdx: 0,
    sliderVal: 600,
    isActive: false,
    progress: 0,
    animTime: 0,
    containerEl: null,
    particles: [],
    _running: false,

    loadTopic: function (id, containerEl) {
      id = Number(id);
      if (!TOPICS[id]) id = 5;
      this.topicId = id;
      if (containerEl) this.containerEl = containerEl;
      this.presetIdx = 0;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0;
      this.sliderVal = TOPICS[id].presets[0].val;
      this.particles = [];

      if (this.containerEl) {
        this._buildGeometry(id, this.containerEl);
      }
      this.updateAll();
      this.startLoop();
    },

    setLanguage: function (lang) {
      this.lang = lang;
      this.updateAll();
    },

    setPreset: function (idx) {
      const t = TOPICS[this.topicId];
      if (!t.presets[idx]) return;
      this.presetIdx = idx;
      this.sliderVal = t.presets[idx].val;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0;
      this.updateAll();
    },

    setSlider: function (val) {
      this.sliderVal = Number(val);
      this.updateAll();
    },

    toggleAction: function () {
      this.isActive = !this.isActive;
      if (!this.isActive && (this.topicId === 2 || this.topicId === 4)) {
        this.animTime = 0;
        this.progress = 0;
      }
      this.updateAll();
      return this.isActive;
    },

    reset: function () {
      this.presetIdx = 0;
      this.sliderVal = TOPICS[this.topicId].presets[0].val;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0;
      this.updateAll();
    },

    getTopicMeta: function () {
      return TOPICS[this.topicId];
    },

    computeState: function () {
      const id = this.topicId;
      const t = TOPICS[id];
      const pr = t.presets[this.presetIdx];
      const v = this.sliderVal;

      if (id === 1) {
        const zeroErr = pr.zeroErr || 0;
        const measured = v;
        const actual = measured - zeroErr;
        const mainMm = Math.floor(measured * 2) / 2;
        const thimbleMm = +(measured - mainMm).toFixed(2);
        return {
          metrics: [
            { lblMs: "Skala Utama", lblEn: "Main Scale", val: `${mainMm.toFixed(1)} mm`, cls: "yellow" },
            { lblMs: "Skala Bidal", lblEn: "Thimble Scale", val: `${thimbleMm.toFixed(2)} mm`, cls: "" },
            { lblMs: "Ralat Sifar", lblEn: "Zero Error", val: `${zeroErr >= 0 ? "+" : ""}${zeroErr.toFixed(2)} mm`, cls: "" },
            { lblMs: "Bacaan Sebenar", lblEn: "Actual Reading", val: `${actual.toFixed(2)} mm`, cls: "green" }
          ],
          formulaHtml:
            `Skala Utama = ${mainMm.toFixed(1)} mm<br>` +
            `Skala Bidal = ${thimbleMm.toFixed(2)} mm<br>` +
            `Bacaan = ${(mainMm + thimbleMm).toFixed(2)} − (${zeroErr.toFixed(2)}) = <b>${actual.toFixed(2)} mm</b>`,
          lblTop: `Bacaan: ${actual.toFixed(2)} mm (Kejituan 0.01 mm)`,
          lblLeft: `Utama: ${mainMm.toFixed(1)} mm\nBidal: ${thimbleMm.toFixed(2)} mm`,
          lblRight: `Ralat Sifar: ${zeroErr.toFixed(2)} mm\nSebenar: ${actual.toFixed(2)} mm`
        };
      }

      if (id === 2) {
        const u = v;
        const a = pr.decel || 5.0;
        const stopTime = u / a;
        const dist = (u * u) / (2 * a);
        return {
          u, a, stopTime, dist,
          metrics: [
            { lblMs: "Halaju Awal (u)", lblEn: "Initial Vel (u)", val: `${u.toFixed(0)} m/s`, cls: "yellow" },
            { lblMs: "Nyahpecutan (a)", lblEn: "Decel (a)", val: `−${a.toFixed(1)} m/s²`, cls: "" },
            { lblMs: "Masa Berhenti (t)", lblEn: "Stop Time (t)", val: `${stopTime.toFixed(1)} s`, cls: "" },
            { lblMs: "Jarak Brek (s)", lblEn: "Braking Dist (s)", val: `${dist.toFixed(1)} m`, cls: "green" }
          ],
          formulaHtml:
            `v = u + at ⇒ 0 = ${u} − ${a}t ⇒ t = <b>${stopTime.toFixed(1)} s</b><br>` +
            `v² = u² + 2as ⇒ s = ${u}² / (2×${a}) = <b>${dist.toFixed(1)} m</b>`,
          lblTop: `Nyahpecutan a = -${a.toFixed(1)} m/s2 | t = ${stopTime.toFixed(1)} s`,
          lblLeft: `Halaju Awal\nu = ${u} m/s`,
          lblRight: `Jarak Brek\ns = ${dist.toFixed(1)} m`
        };
      }

      if (id === 3) {
        const a = this.isActive ? v : 0;
        const m = pr.mass || 60;
        const g = 9.81;
        const W = m * g;
        const R = m * (g + a);
        const dirMs = a > 0 ? "Naik Memecut" : a < 0 ? "Turun Memecut" : "Pegun";
        const dirEn = a > 0 ? "Accel Up" : a < 0 ? "Accel Down" : "At Rest";
        return {
          a, m, W, R,
          metrics: [
            { lblMs: "Jisim (m)", lblEn: "Mass (m)", val: `${m} kg`, cls: "" },
            { lblMs: "Berat (W = mg)", lblEn: "Weight (W)", val: `${W.toFixed(1)} N`, cls: "yellow" },
            { lblMs: "Pecutan Lif (a)", lblEn: "Lift Accel (a)", val: `${a >= 0 ? "+" : ""}${a.toFixed(1)} m/s²`, cls: "" },
            { lblMs: "Skala Normal (R)", lblEn: "Normal Scale (R)", val: `${R.toFixed(1)} N`, cls: "green" }
          ],
          formulaHtml:
            `W = ${m} × 9.81 = ${W.toFixed(1)} N<br>` +
            `R = m(g + a) = ${m}(9.81 ${a >= 0 ? "+" : ""}${a.toFixed(1)}) = <b>${R.toFixed(1)} N</b>`,
          lblTop: `Status: ${this.lang === "en" ? dirEn : dirMs} | R = ${R.toFixed(1)} N`,
          lblLeft: `Berat Sebenar\nW = ${W.toFixed(1)} N`,
          lblRight: `Bacaan Skala\nR = ${R.toFixed(1)} N`
        };
      }

      if (id === 4) {
        const h = v;
        const g = 9.81;
        const m = 500;
        const fric = pr.friction || 0;
        const EpMax = (m * g * h) / 1000; // kJ
        const vMax = Math.sqrt(2 * g * h * (1 - fric));
        return {
          h, m, EpMax, vMax, fric,
          metrics: [
            { lblMs: "Ketinggian (h)", lblEn: "Peak Height (h)", val: `${h.toFixed(0)} m`, cls: "yellow" },
            { lblMs: "Ep Maksimum", lblEn: "Max Ep (kJ)", val: `${EpMax.toFixed(1)} kJ`, cls: "" },
            { lblMs: "Geseran Trek", lblEn: "Track Loss", val: `${Math.round(fric * 100)}%`, cls: "" },
            { lblMs: "Halaju Lembah", lblEn: "Valley Speed", val: `${vMax.toFixed(2)} m/s`, cls: "green" }
          ],
          formulaHtml:
            `Ep_maks = mgh = ${m}×9.81×${h} = ${(EpMax).toFixed(1)} kJ<br>` +
            `v_maks = √(2gh${fric > 0 ? "×0.82" : ""}) = <b>${vMax.toFixed(2)} m/s</b>`,
          lblTop: `Ep + Ek = Malar | v_maks = ${vMax.toFixed(2)} m/s`,
          lblLeft: `Puncak h = ${h} m\nEp = ${EpMax.toFixed(1)} kJ`,
          lblRight: `Lembah h = 0 m\nv = ${vMax.toFixed(2)} m/s`
        };
      }

      if (id === 5) {
        const gain = pr.gain || 25;
        const A1 = pr.A1 || 0.02;
        const d1 = pr.d1 || 25;
        const f1 = v;
        const pressure = f1 / A1;
        const f2 = f1 * gain;
        const d2 = d1 / gain;
        return {
          f1, f2, pressure, d1, d2, gain, pr,
          metrics: [
            { lblMs: "Daya Input (F₁)", lblEn: "Input Force (F₁)", val: `${Math.round(f1).toLocaleString()} N`, cls: "yellow" },
            { lblMs: "Tekanan (P₁=P₂)", lblEn: "Pressure (P)", val: `${Math.round(pressure).toLocaleString()} Pa`, cls: "" },
            { lblMs: "Daya Output (F₂)", lblEn: "Output Force (F₂)", val: `${Math.round(f2).toLocaleString()} N (${gain}×)`, cls: "green" },
            { lblMs: "Anjakan (d₁→d₂)", lblEn: "Stroke (d₁→d₂)", val: `${d1}cm → ${d2.toFixed(1)}cm`, cls: "" }
          ],
          formulaHtml:
            `P = ${Math.round(f1)} / ${A1} = ${Math.round(pressure).toLocaleString()} Pa<br>` +
            `F₂ = ${Math.round(f1)} × ${gain} = <b>${Math.round(f2).toLocaleString()} N</b>  |  d₂ = <b>${d2.toFixed(1)} cm</b>`,
          lblTop: `P1 = P2 = ${Math.round(pressure).toLocaleString()} Pa`,
          lblLeft: `F1 = ${Math.round(f1).toLocaleString()} N\n${this.isActive ? "d1 = 25 cm" : (this.presetIdx === 0 ? "A1 = 0.02 m2" : "D1 = 2 cm")}`,
          lblRight: `F2 = ${Math.round(f2).toLocaleString()} N (25x)\n${this.isActive ? "d2 = 1.0 cm" : (this.presetIdx === 0 ? "A2 = 0.50 m2" : "D2 = 10 cm")}`
        };
      }

      // Topic 6: Heat Transfer
      const Tb = v;
      const mb = 0.5, cb = pr.cMetal || 450;
      const mw = 0.8, cw = 4200, Tw = 25.0;
      const Tf = (mb * cb * Tb + mw * cw * Tw) / (mb * cb + mw * cw);
      const Q = mw * cw * (Tf - Tw);
      return {
        Tb, Tw, Tf, Q,
        metrics: [
          { lblMs: "Suhu Blok (T_b)", lblEn: "Block Temp (T_b)", val: `${Tb.toFixed(0)} °C`, cls: "yellow" },
          { lblMs: "Suhu Air Awal", lblEn: "Water Init (T_w)", val: `${Tw.toFixed(1)} °C`, cls: "" },
          { lblMs: "Tenaga Haba (Q)", lblEn: "Heat Energy (Q)", val: `${(Q / 1000).toFixed(2)} kJ`, cls: "" },
          { lblMs: "Suhu Seimbang (T_f)", lblEn: "Equilibrium (T_f)", val: `${Tf.toFixed(1)} °C`, cls: "green" }
        ],
        formulaHtml:
          `Q = m_w c_w ΔT = <b>${(Q / 1000).toFixed(2)} kJ</b><br>` +
          `Suhu Keseimbangan T_f = <b>${Tf.toFixed(1)} °C</b>`,
        lblTop: `Q_hilang = Q_serap | T_f = ${Tf.toFixed(1)} C`,
        lblLeft: `Blok Logam\nT_b = ${Tb} C`,
        lblRight: `Air (0.8 kg)\nT_w = ${Tw} -> ${Tf.toFixed(1)} C`
      };
    },

    updateAll: function () {
      const calc = this.computeState();
      const top = document.getElementById("p3d-lbl-top");
      const left = document.getElementById("p3d-lbl-left");
      const right = document.getElementById("p3d-lbl-right");
      if (top) top.setAttribute("value", calc.lblTop);
      if (left) left.setAttribute("value", calc.lblLeft);
      if (right) right.setAttribute("value", calc.lblRight);

      if (typeof window.onPhysicsLabUpdate === "function") {
        window.onPhysicsLabUpdate(this.getTopicMeta(), calc, this);
      }
    },

    _buildGeometry: function (id, root) {
      let bodyHtml = "";

      if (id === 1) {
        // TOPIK 1: MIKROMETER SKRU 3D
        bodyHtml = `
          <a-box position="0 0.04 0" width="2.2" height="0.08" depth="0.95" material="color: #0f172a; metalness: 0.4"></a-box>
          <!-- Bingkai U Mikrometer -->
          <a-box position="-0.38 0.35 0" width="0.88" height="0.14" depth="0.14" material="color: #0284c7; metalness: 0.6"></a-box>
          <a-box position="-0.76 0.68 0" width="0.14" height="0.78" depth="0.14" material="color: #0284c7; metalness: 0.6"></a-box>
          <a-box position="-0.60 1.00 0" width="0.45" height="0.14" depth="0.14" material="color: #0284c7; metalness: 0.6"></a-box>
          <!-- Andas Pegun (Anvil) -->
          <a-cylinder position="-0.36 1.00 0" rotation="0 0 90" radius="0.055" height="0.16" material="color: #cbd5e1; metalness: 0.85"></a-cylinder>
          <!-- Rod Ujian Kuning/Oren Diapit -->
          <a-cylinder id="t1-specimen" position="-0.17 1.00 0" rotation="0 0 90" radius="0.075" height="0.20" material="color: #f59e0b; metalness: 0.45"></a-cylinder>
          <!-- Lengan Skala Utama (Sleeve) -->
          <a-cylinder position="0.42 1.00 0" rotation="0 0 90" radius="0.095" height="0.72" material="color: #e2e8f0; metalness: 0.75"></a-cylinder>
          <!-- Garisan Skala Utama -->
          <a-box position="0.38 1.095 0.01" width="0.58" height="0.008" depth="0.01" material="color: #0f172a"></a-box>
          <!-- Kumpulan Spindel & Bidal Bergerak -->
          <a-entity id="t1-thimble-group" position="0.22 1.00 0">
            <a-cylinder position="-0.20 0 0" rotation="0 0 90" radius="0.05" height="0.38" material="color: #94a3b8; metalness: 0.9"></a-cylinder>
            <a-cylinder id="t1-drum" position="0.25 0 0" rotation="0 0 90" radius="0.145" height="0.46" material="color: #334155; metalness: 0.7"></a-cylinder>
            <a-torus position="0.03 0 0" rotation="0 90 0" radius="0.147" radius-tubular="0.014" material="color: #fde047"></a-torus>
            <a-cylinder position="0.55 0 0" rotation="0 0 90" radius="0.08" height="0.18" material="color: #475569; metalness: 0.8"></a-cylinder>
          </a-entity>
          <a-entity position="-0.36 1.38 0">
            <a-plane width="0.92" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-left" value="" align="center" color="#fde047" width="2.0" position="0 0 0.01"></a-text>
          </a-entity>
          <a-entity position="0.55 1.38 0">
            <a-plane width="0.96" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-right" value="" align="center" color="#4ade80" width="2.0" position="0 0 0.01"></a-text>
          </a-entity>
        `;
      } else if (id === 2) {
        // TOPIK 2: KERETA MEMBREK SUVAT 3D
        bodyHtml = `
          <!-- Jalan Raya -->
          <a-box position="0 0.05 0" width="2.55" height="0.09" depth="0.95" material="color: #1e293b; roughness: 0.8"></a-box>
          <a-box position="-0.75 0.10 0" width="0.35" height="0.01" depth="0.06" material="color: #f8fafc"></a-box>
          <a-box position="0 0.10 0" width="0.35" height="0.01" depth="0.06" material="color: #f8fafc"></a-box>
          <a-box position="0.75 0.10 0" width="0.35" height="0.01" depth="0.06" material="color: #f8fafc"></a-box>
          <!-- Kesan Tayar Brek Merah/Hitam -->
          <a-box id="t2-skid" position="-0.95 0.102 0" width="1" height="0.008" depth="0.32" scale="0.01 1 1" material="color: #ef4444; opacity: 0.65; transparent: true"></a-box>
          <!-- Bendera Garisan Berhenti -->
          <a-cylinder id="t2-flag" position="0.95 0.36 -0.35" radius="0.02" height="0.55" material="color: #cbd5e1"></a-cylinder>
          <a-box id="t2-flag-top" position="1.05 0.56 -0.35" width="0.22" height="0.14" depth="0.02" material="color: #10b981"></a-box>
          <!-- Kereta 3D Bergerak -->
          <a-entity id="t2-car" position="-0.90 0.11 0">
            <a-box position="0 0.15 0" width="0.72" height="0.15" depth="0.38" material="color: #dc2626; metalness: 0.45"></a-box>
            <a-box position="-0.04 0.27 0" width="0.38" height="0.12" depth="0.32" material="color: #ef4444"></a-box>
            <a-box id="t2-brakelight" position="-0.365 0.16 0" width="0.02" height="0.06" depth="0.32" material="color: #7f1d1d; emissive: #ef4444; emissiveIntensity: 0.1"></a-box>
            <a-cylinder position="0.21 0.07 0.19" rotation="90 0 0" radius="0.07" height="0.05" material="color: #0f172a"></a-cylinder>
            <a-cylinder position="0.21 0.07 -0.19" rotation="90 0 0" radius="0.07" height="0.05" material="color: #0f172a"></a-cylinder>
            <a-cylinder position="-0.21 0.07 0.19" rotation="90 0 0" radius="0.07" height="0.05" material="color: #0f172a"></a-cylinder>
            <a-cylinder position="-0.21 0.07 -0.19" rotation="90 0 0" radius="0.07" height="0.05" material="color: #0f172a"></a-cylinder>
          </a-entity>
          <a-entity position="-0.65 0.92 0">
            <a-plane width="0.88" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-left" value="" align="center" color="#fde047" width="2.0" position="0 0 0.01"></a-text>
          </a-entity>
          <a-entity position="0.65 0.92 0">
            <a-plane width="0.88" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-right" value="" align="center" color="#4ade80" width="2.0" position="0 0 0.01"></a-text>
          </a-entity>
        `;
      } else if (id === 3) {
        // TOPIK 3: LIF DAYA NORMAL NEWTON 3D
        bodyHtml = `
          <a-box position="0 0.04 0" width="1.5" height="0.08" depth="1.1" material="color: #0f172a"></a-box>
          <!-- Tiang Aci Lif Kiri & Kanan -->
          <a-box position="-0.55 0.95 0" width="0.07" height="1.80" depth="0.08" material="color: #475569; metalness: 0.7"></a-box>
          <a-box position="0.55 0.95 0" width="0.07" height="1.80" depth="0.08" material="color: #475569; metalness: 0.7"></a-box>
          <a-box position="0 1.82 0" width="1.22" height="0.09" depth="0.20" material="color: #334155; metalness: 0.7"></a-box>
          <!-- Kabin Lif Bergerak -->
          <a-entity id="t3-cabin" position="0 0.55 0">
            <a-cylinder id="t3-cable" position="0 0.95 0" radius="0.015" height="1" scale="1 0.8 1" material="color: #94a3b8"></a-cylinder>
            <a-box position="0 0 0" width="0.92" height="0.06" depth="0.72" material="color: #1e293b"></a-box>
            <a-box position="0 0.82 0" width="0.92" height="0.05" depth="0.72" material="color: #1e293b"></a-box>
            <a-box position="0 0.41 0" width="0.88" height="0.78" depth="0.68" material="color: #38bdf8; opacity: 0.18; transparent: true"></a-box>
            <!-- Penimbang Digital -->
            <a-box position="0 0.05 0" width="0.36" height="0.04" depth="0.32" material="color: #10b981"></a-box>
            <!-- Orang dalam Lif -->
            <a-cylinder position="0 0.25 0" radius="0.08" height="0.32" material="color: #2563eb"></a-cylinder>
            <a-sphere position="0 0.48 0" radius="0.075" material="color: #fde047"></a-sphere>
            <!-- Anak Panah Daya Normal R (Hijau ke Atas) -->
            <a-entity id="t3-arrow-r" position="-0.24 0.45 0.1">
              <a-cylinder position="0 0.14 0" radius="0.025" height="0.28" material="color: #4ade80; emissive: #16a34a; emissiveIntensity: 0.4"></a-cylinder>
              <a-cone position="0 0.30 0" radius-bottom="0.065" height="0.12" material="color: #4ade80"></a-cone>
            </a-entity>
            <!-- Anak Panah Berat W (Merah ke Bawah) -->
            <a-entity position="0.24 0.38 0.1">
              <a-cylinder position="0 -0.14 0" radius="0.025" height="0.28" material="color: #f87171; emissive: #dc2626; emissiveIntensity: 0.4"></a-cylinder>
              <a-cone position="0 -0.30 0" rotation="180 0 0" radius-bottom="0.065" height="0.12" material="color: #f87171"></a-cone>
            </a-entity>
          </a-entity>
          <a-entity position="-0.85 1.15 0">
            <a-plane width="0.82" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-left" value="" align="center" color="#f87171" width="1.9" position="0 0 0.01"></a-text>
          </a-entity>
          <a-entity position="0.85 1.15 0">
            <a-plane width="0.82" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-right" value="" align="center" color="#4ade80" width="1.9" position="0 0 0.01"></a-text>
          </a-entity>
        `;
      } else if (id === 4) {
        // TOPIK 4: ROLLER COASTER KEABADIAN TENAGA 3D
        let trackHtml = `<a-box position="0 0.04 0" width="2.4" height="0.08" depth="0.9" material="color: #0f172a"></a-box>`;
        const pts = [];
        for (let i = 0; i <= 24; i++) {
          const x = -1.05 + (i / 24) * 2.1;
          const t = i / 24;
          const y = 0.20 + 0.95 * Math.pow(1 - t, 2) * (0.85 + 0.4 * Math.cos(t * Math.PI * 2.2)) + (t > 0.5 ? 0.48 * Math.sin((t - 0.5) * Math.PI * 1.8) : 0);
          pts.push({ x, y });
        }
        for (let i = 0; i < pts.length - 1; i++) {
          const p1 = pts[i], p2 = pts[i + 1];
          const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
          const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
          const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);
          trackHtml += `<a-box position="${mx.toFixed(3)} ${my.toFixed(3)} 0" rotation="0 0 ${ang.toFixed(1)}" width="${(len + 0.03).toFixed(3)}" height="0.045" depth="0.24" material="color: #38bdf8; metalness: 0.5"></a-box>`;
          if (i % 4 === 0) {
            trackHtml += `<a-cylinder position="${p1.x.toFixed(3)} ${(p1.y / 2).toFixed(3)} 0" radius="0.022" height="${p1.y.toFixed(3)}" material="color: #475569"></a-cylinder>`;
          }
        }
        this._coasterPts = pts;
        bodyHtml = trackHtml + `
          <!-- Gerabak Roller Coaster 3D -->
          <a-entity id="t4-cart" position="${pts[0].x} ${pts[0].y + 0.09} 0">
            <a-box position="0 0.06 0" width="0.28" height="0.11" depth="0.20" material="color: #f59e0b; metalness: 0.4"></a-box>
            <a-sphere position="0 0.14 0" radius="0.055" material="color: #38bdf8"></a-sphere>
          </a-entity>
          <!-- Bar Tenaga Ep & Ek 3D -->
          <a-entity position="-0.72 1.38 0">
            <a-box position="0 0 0" width="0.14" height="0.50" depth="0.08" material="color: #1e293b; opacity: 0.6; transparent: true"></a-box>
            <a-box id="t4-bar-ep" position="0 0 0.01" width="0.11" height="1" scale="1 0.48 1" material="color: #f59e0b; emissive: #d97706; emissiveIntensity: 0.4"></a-box>
            <a-text value="Ep" align="center" color="#fde047" width="1.8" position="0 -0.32 0.04"></a-text>
          </a-entity>
          <a-entity position="0.72 1.38 0">
            <a-box position="0 0 0" width="0.14" height="0.50" depth="0.08" material="color: #1e293b; opacity: 0.6; transparent: true"></a-box>
            <a-box id="t4-bar-ek" position="0 0 0.01" width="0.11" height="1" scale="1 0.05 1" material="color: #4ade80; emissive: #16a34a; emissiveIntensity: 0.4"></a-box>
            <a-text value="Ek" align="center" color="#4ade80" width="1.8" position="0 -0.32 0.04"></a-text>
          </a-entity>
          <a-entity position="-0.72 1.85 0">
            <a-plane width="0.82" height="0.24" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-left" value="" align="center" color="#fde047" width="1.85" position="0 0 0.01"></a-text>
          </a-entity>
          <a-entity position="0.72 1.85 0">
            <a-plane width="0.82" height="0.24" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-right" value="" align="center" color="#4ade80" width="1.85" position="0 0 0.01"></a-text>
          </a-entity>
        `;
      } else if (id === 5) {
        // TOPIK 5: JEK HIDRAULIK PRINSIP PASCAL
        bodyHtml = `
          <a-box position="0 0.04 0" width="2.2" height="0.08" depth="1.05" material="color: #0f172a; metalness: 0.5; roughness: 0.4"></a-box>
          <a-box position="0 0.085 0" width="2.1" height="0.015" depth="0.95" material="color: #059669; metalness: 0.3; roughness: 0.5"></a-box>
          <a-box position="-0.05 0.21 0" width="1.35" height="0.18" depth="0.22" material="color: #0284c7; opacity: 0.38; transparent: true; roughness: 0.1"></a-box>
          <a-box position="-0.05 0.21 0" width="1.28" height="0.12" depth="0.16" material="color: #38bdf8; emissive: #0284c7; emissiveIntensity: 0.45; opacity: 0.88; transparent: true"></a-box>

          <a-entity position="-0.65 0 0">
            <a-cylinder position="0 0.12 0" radius="0.24" height="0.07" material="color: #334155; metalness: 0.7"></a-cylinder>
            <a-cylinder position="0 0.62 0" radius="0.20" height="0.96" material="color: #bae6fd; opacity: 0.24; transparent: true"></a-cylinder>
            <a-torus position="0 1.10 0" rotation="90 0 0" radius="0.20" radius-tubular="0.015" material="color: #64748b"></a-torus>
            <a-cylinder id="oil-left" position="0 0.49 0" radius="0.175" height="1" scale="1 0.68 1" material="color: #0ea5e9; emissive: #0369a1; emissiveIntensity: 0.35; opacity: 0.88; transparent: true"></a-cylinder>
            <a-entity id="piston-small-group" position="0 0.85 0">
              <a-cylinder position="0 0 0" radius="0.17" height="0.08" material="color: #94a3b8; metalness: 0.8"></a-cylinder>
              <a-cylinder position="0 0.24 0" radius="0.045" height="0.44" material="color: #cbd5e1; metalness: 0.85"></a-cylinder>
              <a-cylinder position="0 0.46 0" radius="0.16" height="0.05" material="color: #eab308"></a-cylinder>
              <a-entity position="0 0.68 0">
                <a-cylinder position="0 0.06 0" radius="0.028" height="0.20" material="color: #fde047; emissive: #ca8a04; emissiveIntensity: 0.4"></a-cylinder>
                <a-cone position="0 -0.08 0" rotation="180 0 0" radius-bottom="0.075" height="0.13" material="color: #fde047"></a-cone>
              </a-entity>
              <a-entity position="0 1.05 0">
                <a-plane width="0.92" height="0.27" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
                <a-text id="p3d-lbl-left" value="" align="center" color="#fde047" width="2.1" position="0 0 0.01"></a-text>
              </a-entity>
            </a-entity>
          </a-entity>

          <a-entity position="0.55 0 0">
            <a-cylinder position="0 0.12 0" radius="0.54" height="0.07" material="color: #334155; metalness: 0.7"></a-cylinder>
            <a-cylinder position="0 0.52 0" radius="0.50" height="0.76" material="color: #bae6fd; opacity: 0.24; transparent: true"></a-cylinder>
            <a-torus position="0 0.90 0" rotation="90 0 0" radius="0.50" radius-tubular="0.018" material="color: #64748b"></a-torus>
            <a-cylinder id="oil-right" position="0 0.35 0" radius="0.47" height="1" scale="1 0.40 1" material="color: #0ea5e9; emissive: #0369a1; emissiveIntensity: 0.35; opacity: 0.88; transparent: true"></a-cylinder>
            <a-entity id="piston-large-group" position="0 0.58 0">
              <a-cylinder position="0 0 0" radius="0.46" height="0.09" material="color: #94a3b8; metalness: 0.8"></a-cylinder>
              <a-cylinder position="0 0.17 0" radius="0.12" height="0.28" material="color: #cbd5e1; metalness: 0.85"></a-cylinder>
              <a-box position="0 0.32 0" width="1.05" height="0.06" depth="0.62" material="color: #1e293b"></a-box>
              <a-box position="0 0.355 0" width="1.02" height="0.012" depth="0.58" material="color: #4ade80"></a-box>
              <a-entity position="0 0.37 0" scale="0.88 0.88 0.88">
                <a-box position="0 0.16 0" width="0.96" height="0.18" depth="0.46" material="color: #dc2626; metalness: 0.45"></a-box>
                <a-box position="-0.04 0.31 0" width="0.52" height="0.15" depth="0.40" material="color: #ef4444"></a-box>
                <a-cylinder position="0.28 0.08 0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
                <a-cylinder position="0.28 0.08 -0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
                <a-cylinder position="-0.28 0.08 0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
                <a-cylinder position="-0.28 0.08 -0.23" rotation="90 0 0" radius="0.09" height="0.06" material="color: #0f172a"></a-cylinder>
              </a-entity>
              <a-entity position="0 0.86 0">
                <a-cylinder position="0 0.04 0" radius="0.03" height="0.18" material="color: #4ade80; emissive: #16a34a; emissiveIntensity: 0.4"></a-cylinder>
                <a-cone position="0 0.17 0" radius-bottom="0.085" height="0.14" material="color: #4ade80"></a-cone>
              </a-entity>
              <a-entity position="0 1.28 0">
                <a-plane width="1.18" height="0.29" material="color: #0f172a; opacity: 0.90; side: double"></a-plane>
                <a-text id="p3d-lbl-right" value="" align="center" color="#4ade80" width="2.2" position="0 0 0.01"></a-text>
              </a-entity>
            </a-entity>
          </a-entity>
          <a-entity id="p5-particles"></a-entity>
        `;
      } else {
        // TOPIK 6: HABA & KALORIMETRI 3D
        bodyHtml = `
          <a-box position="0 0.04 0" width="1.95" height="0.08" depth="1.05" material="color: #0f172a"></a-box>
          <!-- Bikar Kaca Kalorimeter -->
          <a-cylinder position="-0.15 0.56 0" radius="0.52" height="0.96" open-ended="true" material="color: #bae6fd; opacity: 0.24; transparent: true; side: double"></a-cylinder>
          <a-torus position="-0.15 1.04 0" rotation="90 0 0" radius="0.52" radius-tubular="0.02" material="color: #e0f2fe; opacity: 0.6; transparent: true"></a-torus>
          <!-- Air Dalam Bikar -->
          <a-cylinder id="t6-water" position="-0.15 0.40 0" radius="0.49" height="0.64" material="color: #0284c7; opacity: 0.72; transparent: true"></a-cylinder>
          <!-- Blok Logam Panas Bergerak Turun ke Air -->
          <a-entity id="t6-block-group" position="-0.15 1.38 0">
            <a-cylinder position="0 0.36 0" radius="0.018" height="0.52" material="color: #cbd5e1"></a-cylinder>
            <a-box id="t6-block" position="0 0 0" width="0.34" height="0.28" depth="0.34"
                   material="color: #ef4444; emissive: #dc2626; emissiveIntensity: 0.85"></a-box>
          </a-entity>
          <!-- Termometer 3D -->
          <a-entity position="0.62 0.12 0">
            <a-cylinder position="0 0.55 0" radius="0.045" height="1.05" material="color: #f8fafc; opacity: 0.45; transparent: true"></a-cylinder>
            <a-sphere position="0 0.06 0" radius="0.085" material="color: #ef4444"></a-sphere>
            <a-cylinder id="t6-mercury" position="0 0.30 0" radius="0.024" height="1" scale="1 0.35 1" material="color: #ef4444; emissive: #b91c1c; emissiveIntensity: 0.4"></a-cylinder>
          </a-entity>
          <a-entity id="t6-particles"></a-entity>
          <a-entity position="-0.78 1.55 0">
            <a-plane width="0.82" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-left" value="" align="center" color="#fca5a5" width="1.9" position="0 0 0.01"></a-text>
          </a-entity>
          <a-entity position="0.72 1.55 0">
            <a-plane width="0.92" height="0.26" material="color: #0f172a; opacity: 0.88; side: double"></a-plane>
            <a-text id="p3d-lbl-right" value="" align="center" color="#38bdf8" width="1.9" position="0 0 0.01"></a-text>
          </a-entity>
        `;
      }

      root.innerHTML = `
        <a-entity light="type: ambient; color: #ffffff; intensity: 0.8"></a-entity>
        <a-entity light="type: directional; color: #fff8e7; intensity: 0.9" position="1.5 3 2"></a-entity>
        ${bodyHtml}
        <!-- Papan Tajuk Persamaan Terapung Di Atas -->
        <a-entity position="0 2.25 0">
          <a-plane width="1.86" height="0.28" material="color: #064e3b; opacity: 0.92; side: double"></a-plane>
          <a-text id="p3d-lbl-top" value="" align="center" color="#ffffff" width="2.25" position="0 0 0.01"></a-text>
        </a-entity>
      `;

      // Generate lightweight particles for Topic 5 or Topic 6
      if (id === 5) {
        const cont = root.querySelector("#p5-particles");
        for (let i = 0; i < 10; i++) {
          const sp = document.createElement("a-sphere");
          sp.setAttribute("radius", "0.032");
          sp.setAttribute("material", "color: #fde047; emissive: #facc15; emissiveIntensity: 0.9");
          cont.appendChild(sp);
          this.particles.push({ el: sp, phase: i / 10 });
        }
      } else if (id === 6) {
        const cont = root.querySelector("#t6-particles");
        for (let i = 0; i < 10; i++) {
          const sp = document.createElement("a-sphere");
          sp.setAttribute("radius", "0.028");
          sp.setAttribute("material", "color: #fb923c; emissive: #ea580c; emissiveIntensity: 0.9");
          cont.appendChild(sp);
          this.particles.push({ el: sp, angle: (i / 10) * Math.PI * 2, phase: (i % 5) / 5 });
        }
      }
    },

    startLoop: function () {
      if (this._running) return;
      this._running = true;
      let last = performance.now();

      const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const target = this.isActive ? 1 : 0;
        const diff = target - this.progress;
        if (Math.abs(diff) > 0.001) {
          this.progress += diff * Math.min(1, dt * 3.8);
        } else {
          this.progress = target;
        }
        if (this.isActive) this.animTime += dt;

        const id = this.topicId;
        const p = this.progress;

        if (id === 1) {
          const mm = this.sliderVal;
          const shift = ((mm - 5) / 10) * 0.25 - (p * 0.08);
          const tg = document.getElementById("t1-thimble-group");
          const drum = document.getElementById("t1-drum");
          if (tg && tg.object3D) tg.object3D.position.x = 0.22 + shift;
          if (drum && drum.object3D) drum.object3D.rotation.x = mm * 3.14;
        } else if (id === 2) {
          const car = document.getElementById("t2-car");
          const skid = document.getElementById("t2-skid");
          const bl = document.getElementById("t2-brakelight");
          const frac = Math.min(1, this.sliderVal / 35);
          const travel = -0.90 + p * (0.85 + frac * 0.90);
          if (car && car.object3D) car.object3D.position.x = travel;
          if (skid && skid.object3D) {
            const w = Math.max(0.02, travel - (-0.90));
            skid.object3D.scale.x = w;
            skid.object3D.position.x = -0.90 + w / 2 - 0.15;
          }
          if (bl && bl.components && bl.components.material) {
            bl.setAttribute("material", "emissiveIntensity", this.isActive ? 1.0 : 0.1);
          }
        } else if (id === 3) {
          const cab = document.getElementById("t3-cabin");
          const cable = document.getElementById("t3-cable");
          const arrR = document.getElementById("t3-arrow-r");
          const a = this.isActive ? this.sliderVal : 0;
          const cy = 0.55 + Math.sin(this.animTime * 1.4) * (a !== 0 ? 0.28 * Math.sign(a) : 0);
          const clampedY = Math.max(0.18, Math.min(0.92, cy));
          if (cab && cab.object3D) cab.object3D.position.y = clampedY;
          if (cable && cable.object3D) {
            const cLen = Math.max(0.2, 1.82 - (clampedY + 0.82));
            cable.object3D.scale.y = cLen;
            cable.object3D.position.y = 0.82 + cLen / 2;
          }
          if (arrR && arrR.object3D) {
            arrR.object3D.scale.y = 1 + a * 0.12;
          }
        } else if (id === 4 && this._coasterPts) {
          const cart = document.getElementById("t4-cart");
          const barEp = document.getElementById("t4-bar-ep");
          const barEk = document.getElementById("t4-bar-ek");
          const pts = this._coasterPts;
          const s = this.isActive ? ((this.animTime * 0.35) % 1) : 0;
          const idxFloat = s * (pts.length - 1);
          const i0 = Math.floor(idxFloat);
          const i1 = Math.min(pts.length - 1, i0 + 1);
          const f = idxFloat - i0;
          const cx = pts[i0].x + (pts[i1].x - pts[i0].x) * f;
          const cy = pts[i0].y + (pts[i1].y - pts[i0].y) * f;
          if (cart && cart.object3D) {
            cart.object3D.position.set(cx, cy + 0.08, 0);
            const ang = Math.atan2(pts[i1].y - pts[i0].y, pts[i1].x - pts[i0].x);
            cart.object3D.rotation.z = ang;
          }
          const hNorm = Math.max(0.05, Math.min(1, (cy - 0.20) / 0.85));
          const kNorm = Math.max(0.05, 1.0 - hNorm * 0.9);
          if (barEp && barEp.object3D) {
            barEp.object3D.scale.y = hNorm * 0.45;
            barEp.object3D.position.y = -0.22 + (hNorm * 0.45) / 2;
          }
          if (barEk && barEk.object3D) {
            barEk.object3D.scale.y = kNorm * 0.45;
            barEk.object3D.position.y = -0.22 + (kNorm * 0.45) / 2;
          }
        } else if (id === 5) {
          const oilL = document.getElementById("oil-left");
          const pSmall = document.getElementById("piston-small-group");
          const oilR = document.getElementById("oil-right");
          const pLarge = document.getElementById("piston-large-group");
          const oilLH = 0.68 - 0.32 * p;
          const oilRH = 0.40 + 0.22 * p;
          if (oilL && oilL.object3D) { oilL.object3D.scale.y = oilLH; oilL.object3D.position.y = 0.15 + oilLH / 2; }
          if (pSmall && pSmall.object3D) pSmall.object3D.position.y = 0.15 + oilLH + 0.02;
          if (oilR && oilR.object3D) { oilR.object3D.scale.y = oilRH; oilR.object3D.position.y = 0.15 + oilRH / 2; }
          if (pLarge && pLarge.object3D) pLarge.object3D.position.y = 0.15 + oilRH + 0.03;

          const spd = this.isActive ? 0.55 : 0.18;
          this.particles.forEach((pt) => {
            pt.phase = (pt.phase + dt * spd) % 1;
            const t = pt.phase;
            let x = 0, y = 0.21, z = 0;
            if (t < 0.25) { x = -0.65; y = (0.15 + oilLH) - (t / 0.25) * (oilLH - 0.06); z = 0.05; }
            else if (t < 0.75) { const k = (t - 0.25) / 0.50; x = -0.65 + k * 1.20; y = 0.21; z = 0.06 * Math.sin(k * Math.PI); }
            else { x = 0.55; y = 0.21 + ((t - 0.75) / 0.25) * (oilRH - 0.06); z = 0.05; }
            if (pt.el && pt.el.object3D) pt.el.object3D.position.set(x, y, z);
          });
        } else if (id === 6) {
          const blkGrp = document.getElementById("t6-block-group");
          const blk = document.getElementById("t6-block");
          const merc = document.getElementById("t6-mercury");
          if (blkGrp && blkGrp.object3D) {
            blkGrp.object3D.position.y = 1.38 - p * 0.96;
          }
          if (merc && merc.object3D) {
            const mh = 0.30 + p * 0.55;
            merc.object3D.scale.y = mh;
            merc.object3D.position.y = 0.08 + mh / 2;
          }
          if (blk && blk.object3D && blk.getObject3D("mesh")) {
            const mesh = blk.getObject3D("mesh");
            if (mesh.material) {
              // Sejukkan warna blok dari merah menyala (0.94, 0.26, 0.26) -> kelabu (0.45, 0.50, 0.58)
              mesh.material.color.setRGB(0.94 - p * 0.49, 0.26 + p * 0.24, 0.26 + p * 0.32);
              mesh.material.emissiveIntensity = 0.85 * (1 - p);
            }
          }
          this.particles.forEach((pt) => {
            pt.phase = (pt.phase + dt * (this.isActive ? 0.7 : 0.15)) % 1;
            const r = 0.16 + pt.phase * 0.28 * (0.2 + p);
            const x = -0.15 + Math.cos(pt.angle) * r;
            const z = Math.sin(pt.angle) * r;
            const y = 0.40 + Math.sin(pt.phase * Math.PI) * 0.22;
            if (pt.el && pt.el.object3D) {
              pt.el.object3D.visible = p > 0.2;
              pt.el.object3D.position.set(x, y, z);
            }
          });
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  };
})();
