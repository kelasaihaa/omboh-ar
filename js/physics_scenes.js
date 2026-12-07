/**
 * Enjin 3D Bersepadu 6 Topik Sains Kejuruteraan (DBS10072) — Edisi Penerbitan Realistik PBR
 * Mengawal pembinaan model 3D bertekstur studio, fizik masa nyata, papan kanta/graf kaca fros,
 * dan animasi sifar-rebuild GPU (object3D) bagi kedua-dua Mod Kamera AR & Mod Simulasi 3D.
 */
(function () {
  const TOPICS = {
    1: {
      id: 1,
      markerId: 1,
      shortMs: "Topik 1: Mikrometer",
      shortEn: "Topic 1: Micrometer",
      titleMs: "Tolok Skru Mikrometer (Kejituan 0.01 mm)",
      titleEn: "Micrometer Screw Gauge (0.01 mm)",
      descMs: "Putar bidal untuk mengapit rod ujian, perhatikan bahagian mikrometer & baca Skala Utama + Skala Bidal pada kanta zum.",
      descEn: "Rotate the thimble to clamp the test rod, inspect labeled parts & read Main + Thimble scales on the zoom gauge.",
      actionMs: "🔩 Putar Bidal & Apit",
      actionEn: "🔩 Turn Thimble & Clamp",
      activeMs: "🔓 Buka Rahang (Asal)",
      activeEn: "🔓 Open Spindle (Reset)",
      presets: [
        { labelMs: "Contoh Buku: 4.78 mm", labelEn: "Book Ex: 4.78 mm", val: 4.78, zeroErr: 0.00 },
        { labelMs: "Ralat Sifar −0.02 (3.56)", labelEn: "Zero Err −0.02 (3.56)", val: 3.56, zeroErr: -0.02 }
      ],
      slider: { min: 0.5, max: 10.0, step: 0.01, val: 4.78, lblMs: "Bukaan / Tebal Objek (mm):", lblEn: "Specimen Thickness (mm):" },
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
      descMs: "Bandingkan bacaan penimbang digital (R) dengan berat sebenar (W = mg) semasa lif memecut naik atau turun.",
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
    _studioEnvTex: null,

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
        const mainMm = Math.floor(measured * 2 + 1e-6) / 2;
        const thimbleMm = +Math.max(0, measured - mainMm).toFixed(2);
        const thimbleDiv = Math.round(thimbleMm * 100) % 50;
        return {
          zeroErr, measured, actual, mainMm, thimbleMm, thimbleDiv,
          metrics: [
            { lblMs: "Skala Utama", lblEn: "Main Scale", val: `${mainMm.toFixed(1)} mm`, cls: "yellow" },
            { lblMs: "Skala Bidal", lblEn: "Thimble Scale", val: `${thimbleMm.toFixed(2)} mm`, cls: "" },
            { lblMs: "Ralat Sifar", lblEn: "Zero Error", val: `${zeroErr >= 0 ? "+" : ""}${zeroErr.toFixed(2)} mm`, cls: "" },
            { lblMs: "Bacaan Sebenar", lblEn: "Actual Reading", val: `${actual.toFixed(2)} mm`, cls: "green" }
          ],
          formulaHtml:
            `Skala Utama = <b>${mainMm.toFixed(1)} mm</b> | Skala Bidal (${thimbleDiv}×0.01) = <b>${thimbleMm.toFixed(2)} mm</b><br>` +
            `Bacaan = ${(mainMm + thimbleMm).toFixed(2)} − (${zeroErr.toFixed(2)}) = <b>${actual.toFixed(2)} mm</b>`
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
            `v² = u² + 2as ⇒ s = ${u}² / (2×${a}) = <b>${dist.toFixed(1)} m</b>`
        };
      }

      if (id === 3) {
        const a = this.isActive ? v : 0;
        const m = pr.mass || 60;
        const g = 9.81;
        const W = m * g;
        const R = m * (g + a);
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
            `R = m(g + a) = ${m}(9.81 ${a >= 0 ? "+" : ""}${a.toFixed(1)}) = <b>${R.toFixed(1)} N</b>`
        };
      }

      if (id === 4) {
        const h = v;
        const g = 9.81;
        const m = 500;
        const fric = pr.friction || 0;
        const EpMax = (m * g * h) / 1000;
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
            `Ep_maks = mgh = ${m}×9.81×${h} = ${EpMax.toFixed(1)} kJ<br>` +
            `v_maks = √(2gh${fric > 0 ? "×0.82" : ""}) = <b>${vMax.toFixed(2)} m/s</b>`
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
          f1, f2, pressure, gain, d1, d2, A1, A2: pr.A2 || 0.50,
          metrics: [
            { lblMs: "Daya Input (F₁)", lblEn: "Input Force (F₁)", val: `${f1.toFixed(0)} N`, cls: "yellow" },
            { lblMs: "Tekanan (P₁=P₂)", lblEn: "Pressure (P₁=P₂)", val: `${Math.round(pressure).toLocaleString()} Pa`, cls: "" },
            { lblMs: "Daya Output (F₂)", lblEn: "Output Force (F₂)", val: `${f2.toLocaleString()} N (${gain}×)`, cls: "green" },
            { lblMs: "Anjakan (d₁→d₂)", lblEn: "Stroke (d₁→d₂)", val: `${d1}cm → ${d2.toFixed(1)}cm`, cls: "" }
          ],
          formulaHtml:
            `P = F₁ / A₁ = <b>${Math.round(pressure).toLocaleString()} Pa</b><br>` +
            `F₂ = F₁ × ${gain} = <b>${f2.toLocaleString()} N</b>`
        };
      }

      // Topic 6: Heat Transfer & Calorimetry
      const Tb = v;
      const mb = 0.5, cb = pr.cMetal || 450;
      const mw = 0.8, cw = 4200, Tw = 25.0;
      const Tf = (mb * cb * Tb + mw * cw * Tw) / (mb * cb + mw * cw);
      const Q = mw * cw * (Tf - Tw);
      const metalMs = cb === 450 ? "Besi" : "Kuprum";
      const metalEn = cb === 450 ? "Iron" : "Copper";
      return {
        Tb, Tw, Tf, Q, mb, cb, mw, cw, metalMs, metalEn,
        metrics: [
          { lblMs: "Suhu Blok (T_b)", lblEn: "Block Temp (T_b)", val: `${Tb.toFixed(0)} °C`, cls: "yellow" },
          { lblMs: "Suhu Air Awal", lblEn: "Water Init (T_w)", val: `${Tw.toFixed(1)} °C`, cls: "" },
          { lblMs: "Tenaga Haba (Q)", lblEn: "Heat Energy (Q)", val: `${(Q / 1000).toFixed(2)} kJ`, cls: "" },
          { lblMs: "Suhu Seimbang (T_f)", lblEn: "Equilibrium (T_f)", val: `${Tf.toFixed(1)} °C`, cls: "green" }
        ],
        formulaHtml:
          `Q = m_w c_w ΔT = <b>${(Q / 1000).toFixed(2)} kJ</b><br>` +
          `Suhu Keseimbangan T_f = <b>${Tf.toFixed(1)} °C</b>`
      };
    },

    updateAll: function () {
      const calc = this.computeState();
      const id = this.topicId;
      if (id === 1) this._redrawTopic1Board(calc);
      else if (id === 2) this._redrawTopic2Board(calc);
      else if (id === 3) this._redrawTopic3Board(calc);
      else if (id === 4) this._redrawTopic4Board(calc);
      else if (id === 5) this._redrawTopic5Board(calc);
      else if (id === 6) this._redrawTopic6Board(calc);

      if (typeof window.onPhysicsLabUpdate === "function") {
        window.onPhysicsLabUpdate(this.getTopicMeta(), calc, this);
      }
    },

    // ---- PEMBANTU BERSAMA STUDIO PBR ----
    _makeTex: function (canvas) {
      const tex = new THREE.CanvasTexture(canvas);
      if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      return tex;
    },

    _makeLinearTex: function (canvas, repeatX, repeatY) {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      if (repeatX || repeatY) tex.repeat.set(repeatX || 1, repeatY || 1);
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      return tex;
    },

    _getStudioEnv: function () {
      if (this._studioEnvTex) return this._studioEnvTex;
      const c = document.createElement("canvas");
      c.width = 512; c.height = 256;
      const ctx = c.getContext("2d");
      const bg = ctx.createLinearGradient(0, 0, 0, 256);
      bg.addColorStop(0.0, "#e2e8f0");
      bg.addColorStop(0.28, "#f8fafc");
      bg.addColorStop(0.47, "#64748b");
      bg.addColorStop(0.50, "#0f172a");
      bg.addColorStop(0.70, "#1e293b");
      bg.addColorStop(1.0, "#090d16");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(40, 22, 180, 38);
      ctx.fillRect(280, 18, 170, 34);
      ctx.fillStyle = "rgba(186, 230, 253, 0.9)";
      ctx.fillRect(10, 72, 110, 28);
      ctx.fillStyle = "rgba(254, 243, 199, 0.85)";
      ctx.fillRect(360, 75, 115, 24);
      const envTex = new THREE.CanvasTexture(c);
      envTex.mapping = THREE.EquirectangularReflectionMapping;
      if ("colorSpace" in envTex && THREE.SRGBColorSpace) envTex.colorSpace = THREE.SRGBColorSpace;
      envTex.needsUpdate = true;
      this._studioEnvTex = envTex;
      return envTex;
    },

    _addStudioLights: function (group) {
      const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
      keyLight.position.set(1.8, 3.2, 2.4);
      group.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.95);
      rimLight.position.set(-2.4, 2.0, -1.6);
      group.add(rimLight);
      const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.55);
      fillLight.position.set(0, -1.2, 2.2);
      group.add(fillLight);
    },

    _makeKnurlTex: function (rx, ry) {
      const kc = document.createElement("canvas");
      kc.width = 256; kc.height = 256;
      const kctx = kc.getContext("2d");
      kctx.fillStyle = "#505050";
      kctx.fillRect(0, 0, 256, 256);
      kctx.strokeStyle = "#f8fafc";
      kctx.lineWidth = 4;
      for (let k = -256; k <= 512; k += 16) {
        kctx.beginPath(); kctx.moveTo(k, 0); kctx.lineTo(k + 256, 256); kctx.stroke();
        kctx.beginPath(); kctx.moveTo(k, 256); kctx.lineTo(k + 256, 0); kctx.stroke();
      }
      return this._makeLinearTex(kc, rx || 2, ry || 1);
    },

    _makeBasePlinth: function (group, w, d) {
      const env = this._getStudioEnv();
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(w || 2.38, 0.06, d || 0.96),
        new THREE.MeshStandardMaterial({ color: 0x0b1220, metalness: 0.45, roughness: 0.55, envMap: env, envMapIntensity: 0.8 })
      );
      base.position.set(0, 0.03, 0);
      group.add(base);
      return base;
    },

    _makePartTag: function (group, text, xTag, yTag, xPin, yPin, colorHex, widthScale) {
      const c = document.createElement("canvas");
      c.width = 272; c.height = 68;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "rgba(8, 22, 42, 0.90)";
      ctx.beginPath();
      ctx.roundRect(4, 4, 264, 60, 14);
      ctx.fill();
      ctx.strokeStyle = colorHex;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.fillStyle = colorHex;
      ctx.font = "bold 26px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 136, 34);

      const s = widthScale || 1;
      const badge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.41 * s, 0.104),
        new THREE.MeshBasicMaterial({ map: this._makeTex(c), transparent: true, side: THREE.DoubleSide })
      );
      badge.position.set(xTag, yTag, 0.10);
      group.add(badge);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(xTag, yTag + (yPin > yTag ? 0.052 : -0.052), 0.07),
        new THREE.Vector3(xPin, yPin, 0.02)
      ]);
      group.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: colorHex })));
    },

    _makeGlassBoard: function (group, w, h, x, y, z, cw, ch) {
      const cvs = document.createElement("canvas");
      cvs.width = cw || 1024; cvs.height = ch || 360;
      const tex = this._makeTex(cvs);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
      );
      mesh.position.set(x, y, z);
      group.add(mesh);
      return { cvs, tex, mesh };
    },

    _drawBoardShell: function (ctx, W, H, titleText, badgeText, badgeBg, badgeFg) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(8, 22, 42, 0.94)";
      ctx.beginPath();
      ctx.roundRect(6, 6, W - 12, H - 12, 24);
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = "#0c2d48";
      ctx.beginPath();
      ctx.roundRect(10, 10, W - 20, 52, [20, 20, 4, 4]);
      ctx.fill();

      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 23px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(titleText, 28, 36);

      if (badgeText) {
        ctx.fillStyle = badgeBg || "#065f46";
        ctx.beginPath();
        ctx.roundRect(W - 265, 17, 242, 38, 12);
        ctx.fill();
        ctx.fillStyle = badgeFg || "#6ee7b7";
        ctx.font = "bold 18px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(badgeText, W - 144, 36);
      }
    },

    _createSedanMesh: function (colorHex, scaleFactor) {
      const env = this._getStudioEnv();
      const s = scaleFactor || 1;
      const car = new THREE.Group();
      car.scale.set(s, s, s);

      // Profil sisi kereta aerodinamik (ExtrudeGeometry terchamfer)
      const sh = new THREE.Shape();
      sh.moveTo(-0.38, 0.06);
      sh.lineTo(0.38, 0.06);
      sh.lineTo(0.39, 0.14);
      sh.lineTo(0.24, 0.21);
      sh.lineTo(0.11, 0.33);
      sh.lineTo(-0.15, 0.33);
      sh.lineTo(-0.29, 0.21);
      sh.lineTo(-0.39, 0.19);
      sh.lineTo(-0.38, 0.06);

      const bodyGeo = new THREE.ExtrudeGeometry(sh, {
        depth: 0.34, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.018, bevelSegments: 3
      });
      bodyGeo.translate(0, 0, -0.17);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: colorHex, metalness: 0.65, roughness: 0.22, envMap: env, envMapIntensity: 1.45
      });
      car.add(new THREE.Mesh(bodyGeo, bodyMat));

      // Kabin Cermin Gelap Berkilat
      const glassShape = new THREE.Shape();
      glassShape.moveTo(-0.26, 0.205);
      glassShape.lineTo(0.21, 0.205);
      glassShape.lineTo(0.095, 0.315);
      glassShape.lineTo(-0.14, 0.315);
      glassShape.closePath();
      const glassGeo = new THREE.ExtrudeGeometry(glassShape, { depth: 0.352, bevelEnabled: false });
      glassGeo.translate(0, 0, -0.176);
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a, metalness: 0.92, roughness: 0.08, envMap: env, envMapIntensity: 1.7
      });
      car.add(new THREE.Mesh(glassGeo, glassMat));

      // Lampu Hadapan LED + Lampu Brek Belakang
      const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.75 });
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.045, 0.28), headMat);
      hl.position.set(0.395, 0.135, 0);
      car.add(hl);

      const brakeMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, emissive: 0xef4444, emissiveIntensity: 0.2 });
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.048, 0.29), brakeMat);
      bl.position.set(-0.395, 0.15, 0);
      car.add(bl);

      // 4 Roda Tayar Getah + Rim Aloi Krom
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.15, roughness: 0.85 });
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.15, envMap: env, envMapIntensity: 1.5 });
      const wheels = [];
      [[-0.22, 0.185], [-0.22, -0.185], [0.22, 0.185], [0.22, -0.185]].forEach(([wx, wz]) => {
        const wg = new THREE.Group();
        wg.position.set(wx, 0.075, wz);
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.055, 24), tireMat);
        tire.rotation.x = Math.PI / 2;
        wg.add(tire);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.059, 16), rimMat);
        rim.rotation.x = Math.PI / 2;
        wg.add(rim);
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.014, 0.062), rimMat);
        wg.add(spoke);
        const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.075, 0.062), rimMat);
        wg.add(spoke2);
        car.add(wg);
        wheels.push(wg);
      });

      return { group: car, wheels, brakeMat };
    },

    _makeArrow3D: function (colorHex, emissiveHex) {
      const env = this._getStudioEnv();
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex, emissive: emissiveHex, emissiveIntensity: 0.35, metalness: 0.45, roughness: 0.3, envMap: env
      });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.0, 20), mat);
      shaft.position.y = 0.5;
      g.add(shaft);
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.13, 20), mat);
      head.position.y = 1.06;
      g.add(head);
      return g;
    },

    // =========================================================================
    // TOPIK 1: TOLOK SKRU MIKROMETER REALISTIK PBR
    // =========================================================================
    _buildTopic1Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const envTex = this._getStudioEnv();
      this._addStudioLights(rootGroup);
      const Y0 = 0.86;
      const ANVIL_FACE_X = -0.59;

      const hmCvs = document.createElement("canvas");
      hmCvs.width = 128; hmCvs.height = 128;
      const hctx = hmCvs.getContext("2d");
      hctx.fillStyle = "#808080";
      hctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 420; i++) {
        const hx = (i * 53) % 128, hy = (i * 97) % 128;
        const rad = 2 + (i % 4);
        const shade = 95 + ((i * 29) % 70);
        hctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        hctx.beginPath(); hctx.arc(hx, hy, rad, 0, Math.PI * 2); hctx.fill();
      }
      const hammerBump = this._makeLinearTex(hmCvs, 3, 3);
      const knurlBump = this._makeKnurlTex(2, 1);

      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.94, roughness: 0.14, envMap: envTex, envMapIntensity: 1.55 });
      const satinSteelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.84, roughness: 0.28, envMap: envTex, envMapIntensity: 1.35 });
      const carbideMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.90, roughness: 0.12, envMap: envTex, envMapIntensity: 1.3 });
      const enamelMat = new THREE.MeshStandardMaterial({ color: 0x1e4e68, metalness: 0.45, roughness: 0.36, bumpMap: hammerBump, bumpScale: 0.008, envMap: envTex, envMapIntensity: 1.25 });
      const pocketMat = new THREE.MeshStandardMaterial({ color: 0x13384d, metalness: 0.40, roughness: 0.48, bumpMap: hammerBump, bumpScale: 0.010, envMap: envTex, envMapIntensity: 1.0 });
      const heatShieldMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.15, roughness: 0.78, envMap: envTex, envMapIntensity: 0.6 });

      this._makeBasePlinth(rootGroup, 2.38, 0.90);

      const micGroup = new THREE.Group();
      micGroup.rotation.y = -0.14;
      micGroup.rotation.x = 0.05;
      rootGroup.add(micGroup);

      const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.09, 0.24, 24), carbideMat);
      standPost.position.set(-0.41, 0.17, 0);
      micGroup.add(standPost);
      const standJaw = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.19), satinSteelMat);
      standJaw.position.set(-0.41, 0.29, 0);
      micGroup.add(standJaw);

      const makeUShape = (rIn, rOut, topY) => {
        const s = new THREE.Shape();
        s.moveTo(-0.41 - rOut, topY);
        s.lineTo(-0.41 - rIn, topY);
        s.lineTo(-0.41 - rIn, Y0 - 0.09);
        s.absarc(-0.41, Y0 - 0.09, rIn, Math.PI, 2 * Math.PI, false);
        s.lineTo(-0.41 + rIn, topY);
        s.lineTo(-0.41 + rOut, topY);
        s.lineTo(-0.41 + rOut, Y0 - 0.09);
        s.absarc(-0.41, Y0 - 0.09, rOut, 0, Math.PI, true);
        s.lineTo(-0.41 - rOut, topY);
        return s;
      };

      const webGeo = new THREE.ExtrudeGeometry(makeUShape(0.28, 0.44, Y0 + 0.07), { depth: 0.055, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 32 });
      webGeo.translate(0, 0, -0.0275);
      micGroup.add(new THREE.Mesh(webGeo, pocketMat));

      const rimOutGeo = new THREE.ExtrudeGeometry(makeUShape(0.39, 0.455, Y0 + 0.07), { depth: 0.115, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 32 });
      rimOutGeo.translate(0, 0, -0.0575);
      micGroup.add(new THREE.Mesh(rimOutGeo, enamelMat));

      const rimInGeo = new THREE.ExtrudeGeometry(makeUShape(0.265, 0.315, Y0 + 0.07), { depth: 0.115, bevelEnabled: true, bevelThickness: 0.010, bevelSize: 0.010, bevelSegments: 3, curveSegments: 32 });
      rimInGeo.translate(0, 0, -0.0575);
      micGroup.add(new THREE.Mesh(rimInGeo, enamelMat));

      const shieldGeo = new THREE.ExtrudeGeometry(makeUShape(0.32, 0.39, Y0 - 0.15), { depth: 0.125, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 2, curveSegments: 28 });
      shieldGeo.translate(0, 0, -0.0625);
      micGroup.add(new THREE.Mesh(shieldGeo, heatShieldMat));

      const plateCvs = document.createElement("canvas");
      plateCvs.width = 256; plateCvs.height = 76;
      const pctx = plateCvs.getContext("2d");
      pctx.fillStyle = "#0f172a"; pctx.fillRect(0, 0, 256, 76);
      pctx.strokeStyle = "#94a3b8"; pctx.lineWidth = 3; pctx.strokeRect(4, 4, 248, 68);
      pctx.fillStyle = "#f8fafc"; pctx.font = "bold 24px Segoe UI, sans-serif"; pctx.textAlign = "center";
      pctx.fillText("0 - 25 mm", 128, 32);
      pctx.fillStyle = "#38bdf8"; pctx.font = "bold 20px monospace"; pctx.fillText("0.01 mm", 128, 58);
      const plateMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.085), new THREE.MeshBasicMaterial({ map: this._makeTex(plateCvs) }));
      plateMesh.position.set(-0.41, 0.42, 0.072);
      micGroup.add(plateMesh);

      const leftBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.095, 0.16, 28), enamelMat);
      leftBoss.rotation.z = -Math.PI / 2; leftBoss.position.set(-0.77, Y0, 0);
      micGroup.add(leftBoss);

      const rightBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.105, 0.16, 28), enamelMat);
      rightBoss.rotation.z = -Math.PI / 2; rightBoss.position.set(-0.04, Y0, 0);
      micGroup.add(rightBoss);

      const anvilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 28), chromeMat);
      anvilBody.rotation.z = -Math.PI / 2; anvilBody.position.set(ANVIL_FACE_X - 0.075, Y0, 0);
      micGroup.add(anvilBody);

      const anvilTip = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.048, 0.024, 28), carbideMat);
      anvilTip.rotation.z = -Math.PI / 2; anvilTip.position.set(ANVIL_FACE_X - 0.012, Y0, 0);
      micGroup.add(anvilTip);

      const lathePts = [
        new THREE.Vector2(0.001, -0.50), new THREE.Vector2(0.056, -0.50), new THREE.Vector2(0.068, -0.44),
        new THREE.Vector2(0.068, 0.44), new THREE.Vector2(0.056, 0.50), new THREE.Vector2(0.001, 0.50)
      ];
      const specMesh = new THREE.Mesh(
        new THREE.LatheGeometry(lathePts, 32),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.18, envMap: envTex, envMapIntensity: 1.5 })
      );
      specMesh.rotation.z = -Math.PI / 2;
      specMesh.position.set(ANVIL_FACE_X + 0.08, Y0, 0);
      micGroup.add(specMesh);

      const clampRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.007, 12, 28), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
      clampRing.rotation.y = Math.PI / 2;
      clampRing.position.set(ANVIL_FACE_X + 0.16, Y0, 0);
      clampRing.visible = false;
      micGroup.add(clampRing);

      const lockCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.045, 28), chromeMat);
      lockCollar.rotation.z = -Math.PI / 2; lockCollar.position.set(0.05, Y0, 0);
      micGroup.add(lockCollar);
      const lockLever = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.11, 0.022), chromeMat);
      lockLever.position.set(0.05, Y0 + 0.10, 0.03); lockLever.rotation.z = -0.35;
      micGroup.add(lockLever);

      // Laras Satin Krom Berus
      const sleeveCvs = document.createElement("canvas");
      sleeveCvs.width = 512; sleeveCvs.height = 512;
      const sctx = sleeveCvs.getContext("2d");
      const gradS = sctx.createLinearGradient(0, 0, 512, 0);
      gradS.addColorStop(0, "#cbd5e1"); gradS.addColorStop(0.5, "#f8fafc"); gradS.addColorStop(1, "#cbd5e1");
      sctx.fillStyle = gradS; sctx.fillRect(0, 0, 512, 512);
      sctx.strokeStyle = "rgba(100,116,139,0.14)"; sctx.lineWidth = 1;
      for (let gx = 0; gx < 512; gx += 4) { sctx.beginPath(); sctx.moveTo(gx, 0); sctx.lineTo(gx, 512); sctx.stroke(); }
      sctx.save();
      sctx.translate(256, 256); sctx.rotate(-Math.PI / 2);
      sctx.strokeStyle = "#dc2626"; sctx.lineWidth = 5;
      sctx.beginPath(); sctx.moveTo(-210, 0); sctx.lineTo(210, 0); sctx.stroke();
      sctx.fillStyle = "#0f172a"; sctx.font = "bold 22px Segoe UI, sans-serif"; sctx.textAlign = "center";
      for (let mm = 0; mm <= 10; mm++) {
        const xTick = -175 + mm * 34;
        sctx.strokeStyle = "#0f172a"; sctx.lineWidth = 3.5;
        sctx.beginPath(); sctx.moveTo(xTick, 0); sctx.lineTo(xTick, -36); sctx.stroke();
        if (mm % 2 === 0 || mm === 5) sctx.fillText(String(mm), xTick, -46);
        if (mm < 10) {
          const xHalf = xTick + 17;
          sctx.strokeStyle = "#0369a1"; sctx.lineWidth = 3;
          sctx.beginPath(); sctx.moveTo(xHalf, 0); sctx.lineTo(xHalf, 28); sctx.stroke();
        }
      }
      sctx.restore();

      const sleeveOuter = new THREE.Group();
      sleeveOuter.position.set(0.38, Y0, 0); sleeveOuter.rotation.z = -Math.PI / 2;
      const sleeveMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.108, 0.108, 0.64, 36),
        new THREE.MeshStandardMaterial({ map: this._makeTex(sleeveCvs), metalness: 0.72, roughness: 0.24, envMap: envTex, envMapIntensity: 1.35 })
      );
      sleeveMesh.rotation.y = Math.PI;
      sleeveOuter.add(sleeveMesh);
      micGroup.add(sleeveOuter);

      const thimbleGroup = new THREE.Group();
      thimbleGroup.position.set(0.29, Y0, 0);
      const spindleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.70, 28), chromeMat);
      spindleMesh.rotation.z = -Math.PI / 2; spindleMesh.position.set(-0.35, 0, 0);
      thimbleGroup.add(spindleMesh);
      const spindleTip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.022, 28), carbideMat);
      spindleTip.rotation.z = -Math.PI / 2; spindleTip.position.set(-0.709, 0, 0);
      thimbleGroup.add(spindleTip);

      const thimbleRot = new THREE.Group();
      const thCvs = document.createElement("canvas");
      thCvs.width = 512; thCvs.height = 256;
      const tctx = thCvs.getContext("2d");
      tctx.fillStyle = "#eef2f6"; tctx.fillRect(0, 0, 512, 256);
      for (let d = 0; d < 50; d++) {
        const xPos = (d / 50) * 512;
        const isMajor = (d % 5 === 0);
        tctx.strokeStyle = isMajor ? "#0f172a" : "#475569";
        tctx.lineWidth = isMajor ? 3 : 1.5;
        tctx.beginPath(); tctx.moveTo(xPos, 256); tctx.lineTo(xPos, isMajor ? 148 : 198); tctx.stroke();
        if (isMajor) {
          tctx.save(); tctx.translate(xPos, 114); tctx.rotate(-Math.PI / 2);
          tctx.fillStyle = "#0f172a"; tctx.font = "bold 20px Segoe UI, sans-serif";
          tctx.textAlign = "center"; tctx.textBaseline = "middle";
          tctx.fillText(String(d), 0, 0); tctx.restore();
        }
      }

      const coneOuter = new THREE.Group();
      coneOuter.rotation.z = -Math.PI / 2; coneOuter.position.set(0.11, 0, 0);
      const coneMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.152, 0.110, 0.22, 40),
        new THREE.MeshStandardMaterial({ map: this._makeTex(thCvs), metalness: 0.68, roughness: 0.24, envMap: envTex, envMapIntensity: 1.35 })
      );
      coneMesh.rotation.y = Math.PI;
      coneOuter.add(coneMesh);
      thimbleRot.add(coneOuter);

      const seamRing = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.005, 10, 36), carbideMat);
      seamRing.rotation.y = Math.PI / 2; seamRing.position.set(0.22, 0, 0);
      thimbleRot.add(seamRing);

      const gripMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.155, 0.31, 40),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.34, bumpMap: knurlBump, bumpScale: 0.012, envMap: envTex, envMapIntensity: 1.4 })
      );
      gripMesh.rotation.z = -Math.PI / 2; gripMesh.position.set(0.375, 0, 0);
      thimbleRot.add(gripMesh);

      const gripBevel = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.155, 0.04, 36), chromeMat);
      gripBevel.rotation.z = -Math.PI / 2; gripBevel.position.set(0.55, 0, 0);
      thimbleRot.add(gripBevel);

      const ratchetBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.088, 0.14, 32),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.90, roughness: 0.28, bumpMap: knurlBump, bumpScale: 0.008, envMap: envTex, envMapIntensity: 1.45 })
      );
      ratchetBody.rotation.z = -Math.PI / 2; ratchetBody.position.set(0.64, 0, 0);
      thimbleRot.add(ratchetBody);

      const ratchetCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.088, 0.03, 28), chromeMat);
      ratchetCap.rotation.z = -Math.PI / 2; ratchetCap.position.set(0.725, 0, 0);
      thimbleRot.add(ratchetCap);

      thimbleGroup.add(thimbleRot);
      micGroup.add(thimbleGroup);

      this._makePartTag(micGroup, "Andas", -0.84, 1.22, -0.64, Y0 + 0.05, "#38bdf8");
      this._makePartTag(micGroup, "Rod Loyang", -0.46, 1.32, -0.50, Y0 + 0.07, "#fbbf24");
      this._makePartTag(micGroup, "Spindal", -0.05, 1.22, -0.15, Y0 + 0.05, "#e2e8f0");
      this._makePartTag(micGroup, "Laras (mm)", 0.36, 0.45, 0.36, Y0 - 0.11, "#f87171");
      this._makePartTag(micGroup, "Bidal (0.01)", 0.70, 1.24, 0.62, Y0 + 0.15, "#4ade80");
      this._makePartTag(micGroup, "Racet", 0.99, 0.54, 0.92, Y0 - 0.09, "#cbd5e1");

      const board = this._makeGlassBoard(rootGroup, 2.22, 0.82, 0.05, 1.84, 0.04, 1024, 380);
      hostEl.object3D.add(rootGroup);

      this._t1 = { anvilFaceX: ANVIL_FACE_X, specMesh, clampRing, thimbleGroup, thimbleRot, board };
    },

    _redrawTopic1Board: function (calc) {
      if (!this._t1 || !this._t1.board) return;
      const { cvs, tex } = this._t1.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "LIVE SCALE MAGNIFIER (SLEEVE + THIMBLE)" : "KANTA ZUM SKALA LANGSUNG (LARAS + BIDAL)",
        this.isActive ? (en ? "CLAMPED (LOCKED)" : "TERAPIT SEMPURNA") : (en ? "JAW READY" : "SEDIA MENGAPIT"),
        this.isActive ? "#065f46" : "#78350f",
        this.isActive ? "#6ee7b7" : "#fde68a"
      );

      const slX = 42, slY = 88, slW = 540, slH = 195;
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath(); ctx.roundRect(slX, slY, slW, slH, 10); ctx.fill();
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3; ctx.stroke();

      const pxPerMm = 44, zeroX = slX + 44, datumY = slY + slH / 2;
      const thimbleEdgeX = zeroX + calc.measured * pxPerMm;

      ctx.save();
      ctx.beginPath(); ctx.rect(slX, slY, Math.max(20, thimbleEdgeX - slX), slH); ctx.clip();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(zeroX - 18, datumY); ctx.lineTo(thimbleEdgeX, datumY); ctx.stroke();

      for (let mm = 0; mm <= 10; mm++) {
        const tx = zeroX + mm * pxPerMm;
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(tx, datumY); ctx.lineTo(tx, datumY - 48); ctx.stroke();
        ctx.fillStyle = (mm === Math.floor(calc.mainMm)) ? "#b45309" : "#0f172a";
        ctx.font = "bold 24px Segoe UI, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(String(mm), tx, datumY - 64);

        if (mm < 10) {
          const hx = tx + pxPerMm * 0.5;
          const isLastHalf = (calc.mainMm - Math.floor(calc.mainMm) === 0.5) && (mm === Math.floor(calc.mainMm));
          ctx.strokeStyle = isLastHalf ? "#dc2626" : "#0369a1";
          ctx.lineWidth = isLastHalf ? 4.5 : 3;
          ctx.beginPath(); ctx.moveTo(hx, datumY); ctx.lineTo(hx, datumY + 42); ctx.stroke();
          if (isLastHalf || mm === 0) {
            ctx.fillStyle = isLastHalf ? "#dc2626" : "#0369a1";
            ctx.font = "bold 18px Segoe UI, sans-serif";
            ctx.fillText(`${mm}.5`, hx, datumY + 62);
          }
        }
      }
      ctx.restore();

      const thLeft = Math.min(slX + slW - 22, Math.max(zeroX + 18, thimbleEdgeX));
      const thRight = 975;
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.moveTo(thLeft, slY - 12); ctx.lineTo(thLeft + 135, slY - 26);
      ctx.lineTo(thLeft + 135, slY + slH + 26); ctx.lineTo(thLeft, slY + slH + 12);
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#334155"; ctx.lineWidth = 3; ctx.stroke();

      ctx.fillStyle = "#1e293b";
      ctx.beginPath(); ctx.roundRect(thLeft + 135, slY - 26, Math.max(40, thRight - (thLeft + 135)), slH + 52, [0, 14, 14, 0]); ctx.fill();
      ctx.strokeStyle = "#475569"; ctx.stroke();

      ctx.save();
      ctx.beginPath(); ctx.rect(thLeft, slY - 18, 134, slH + 36); ctx.clip();
      const pxPerDiv = 22, curDiv = Math.round(calc.thimbleMm * 100);
      for (let off = -5; off <= 5; off++) {
        const dVal = ((curDiv + off) % 50 + 50) % 50;
        const dy = datumY - off * pxPerDiv;
        const isAligned = (off === 0);
        ctx.strokeStyle = isAligned ? "#dc2626" : "#0f172a";
        ctx.lineWidth = isAligned ? 4.5 : (dVal % 5 === 0 ? 3 : 2);
        ctx.beginPath(); ctx.moveTo(thLeft, dy); ctx.lineTo(thLeft + (dVal % 5 === 0 || isAligned ? 54 : 34), dy); ctx.stroke();
        if (dVal % 5 === 0 || isAligned) {
          ctx.fillStyle = isAligned ? "#dc2626" : "#0f172a";
          ctx.font = isAligned ? "bold 28px monospace" : "bold 21px Segoe UI, sans-serif";
          ctx.textAlign = "left"; ctx.textBaseline = "middle";
          ctx.fillText(String(dVal), thLeft + 62, dy);
        }
      }
      ctx.restore();

      ctx.fillStyle = "#dc2626"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText("◀ DATUM", thLeft + 148, datumY - 12);
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 24px monospace";
      ctx.fillText(`${calc.thimbleDiv} × 0.01 = ${calc.thimbleMm.toFixed(2)}`, thLeft + 148, datumY + 22);

      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.roundRect(30, 314, W - 60, 52, 14); ctx.fill();
      ctx.strokeStyle = "#1e3a8a"; ctx.lineWidth = 2; ctx.stroke();
      const errNote = calc.zeroErr !== 0 ? `  − (${calc.zeroErr >= 0 ? "+" : ""}${calc.zeroErr.toFixed(2)} ralat)` : "";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold 25px Segoe UI, sans-serif"; ctx.fillStyle = "#fde047";
      ctx.fillText(
        en ? `Main ${calc.mainMm.toFixed(1)} mm + Thimble ${calc.thimbleMm.toFixed(2)} mm${errNote} = ${calc.actual.toFixed(2)} mm`
           : `Skala Utama ${calc.mainMm.toFixed(1)} mm + Bidal ${calc.thimbleMm.toFixed(2)} mm${errNote} = ${calc.actual.toFixed(2)} mm`,
        W / 2, 340
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 2: KINEMATIK KERETA MEMBREK SUVAT REALISTIK PBR
    // =========================================================================
    _buildTopic2Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      // Jalan Raya Turapan Tertekstur + Garisan Putih & Penanda Jarak
      const rdCvs = document.createElement("canvas");
      rdCvs.width = 1024; rdCvs.height = 384;
      const rctx = rdCvs.getContext("2d");
      rctx.fillStyle = "#1f2937";
      rctx.fillRect(0, 0, 1024, 384);
      for (let i = 0; i < 2400; i++) {
        const rx = (i * 73) % 1024, ry = (i * 137) % 384;
        const sh = 28 + (i % 24);
        rctx.fillStyle = `rgb(${sh},${sh + 4},${sh + 10})`;
        rctx.fillRect(rx, ry, 2, 2);
      }
      // Bahu jalan kuning/putih & garisan tengah putus-putus
      rctx.fillStyle = "#e2e8f0";
      rctx.fillRect(0, 24, 1024, 10);
      rctx.fillRect(0, 350, 1024, 10);
      rctx.fillStyle = "#facc15";
      for (let dx = 20; dx < 1024; dx += 88) {
        rctx.fillRect(dx, 186, 48, 12);
      }
      // Skala jarak di bahu jalan bawah
      rctx.fillStyle = "#94a3b8";
      rctx.font = "bold 20px monospace";
      rctx.textAlign = "center";
      ["0 m", "25 m", "50 m", "75 m", "100 m"].forEach((lbl, idx) => {
        const px = 90 + idx * 210;
        rctx.fillRect(px - 2, 315, 4, 24);
        rctx.fillText(lbl, px, 305);
      });

      const roadMesh = new THREE.Mesh(
        new THREE.BoxGeometry(2.55, 0.12, 1.05),
        new THREE.MeshStandardMaterial({ map: this._makeTex(rdCvs), roughness: 0.78, metalness: 0.15, envMap: env, envMapIntensity: 0.7 })
      );
      roadMesh.position.set(0, 0.06, 0);
      rootGroup.add(roadMesh);

      // Pengadang Konkrit Kiri & Kanan Jalan
      const kerbMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65, metalness: 0.25, envMap: env });
      const kerbBack = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.08, 0.08), kerbMat);
      kerbBack.position.set(0, 0.15, -0.49);
      rootGroup.add(kerbBack);

      // Kesan Tayar Brek Berkembar (skid marks)
      const skidGroup = new THREE.Group();
      const skidMat = new THREE.MeshBasicMaterial({ color: 0x090d16, transparent: true, opacity: 0.72 });
      const skidL = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.055), skidMat);
      skidL.rotation.x = -Math.PI / 2; skidL.position.set(0, 0.123, -0.185);
      const skidR = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.055), skidMat);
      skidR.rotation.x = -Math.PI / 2; skidR.position.set(0, 0.123, 0.185);
      skidGroup.add(skidL, skidR);
      skidGroup.position.set(-0.92, 0, 0);
      skidGroup.scale.x = 0.01;
      rootGroup.add(skidGroup);

      // Pintu Sensor Laser Garisan Berhenti (Bergerak mengikut jarak brek s!)
      const gateGroup = new THREE.Group();
      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.18, envMap: env, envMapIntensity: 1.45 });
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.56, 20), chromeMat);
      postL.position.set(0, 0.40, -0.44);
      const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.56, 20), chromeMat);
      postR.position.set(0, 0.40, 0.44);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.90, 16), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
      beam.rotation.x = Math.PI / 2; beam.position.set(0, 0.65, 0);
      const flagBox = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.44), new THREE.MeshStandardMaterial({ color: 0x059669, emissive: 0x047857, emissiveIntensity: 0.4 }));
      flagBox.position.set(0, 0.65, 0);
      gateGroup.add(postL, postR, beam, flagBox);
      gateGroup.position.set(0.38, 0, 0);
      rootGroup.add(gateGroup);

      // Kereta Sedan Logam Merah Realistik
      const carObj = this._createSedanMesh(0xdc2626, 0.92);
      carObj.group.position.set(-0.92, 0.125, 0);
      rootGroup.add(carObj.group);

      this._makePartTag(rootGroup, "Halaju Awal (u)", -0.82, 0.85, -0.90, 0.44, "#fde047");
      this._makePartTag(rootGroup, "Kesan Brek", -0.05, 0.72, -0.20, 0.14, "#f87171");
      this._makePartTag(rootGroup, "Garisan Berhenti", 0.74, 0.88, 0.40, 0.65, "#4ade80");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.84, 0, 1.76, 0.02, 1024, 384);
      hostEl.object3D.add(rootGroup);

      this._t2 = { carObj, skidGroup, gateGroup, board };
    },

    _redrawTopic2Board: function (calc) {
      if (!this._t2 || !this._t2.board) return;
      const { cvs, tex } = this._t2.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "VELOCITY–TIME GRAPH & BRAKING DISTANCE (SUVAT)" : "GRAF HALAJU–MASA & JARAK BREK (SUVAT)",
        this.isActive ? (en ? "BRAKING APPLIED" : "BREK DITEKAN") : (en ? "READY TO TEST" : "SEDIA DIUJI"),
        this.isActive ? "#7f1d1d" : "#0c4a6e",
        this.isActive ? "#fca5a5" : "#7dd3fc"
      );

      // Graf v-t sebelah kiri
      const gx = 78, gy = 86, gw = 430, gh = 200;
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.beginPath(); ctx.roundRect(gx - 38, gy - 10, gw + 64, gh + 44, 12); ctx.fill();

      const yZero = gy + gh - 20, yTop = gy + 16 + (1 - calc.u / 35) * 110;
      const xZero = gx + 12, xEnd = gx + 60 + (calc.stopTime / 7) * (gw - 90);

      // Kawasan berlorek = Jarak Brek s
      ctx.fillStyle = "rgba(56, 189, 248, 0.28)";
      ctx.beginPath(); ctx.moveTo(xZero, yZero); ctx.lineTo(xZero, yTop); ctx.lineTo(xEnd, yZero); ctx.closePath(); ctx.fill();

      // Paksi
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xZero, gy); ctx.lineTo(xZero, yZero); ctx.lineTo(gx + gw, yZero); ctx.stroke();

      // Garisan nyahpecutan
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(xZero, yTop); ctx.lineTo(xEnd, yZero); ctx.stroke();

      ctx.fillStyle = "#fde047"; ctx.font = "bold 20px monospace"; ctx.textAlign = "right";
      ctx.fillText(`${calc.u}`, xZero - 8, yTop + 6);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 17px Segoe UI, sans-serif";
      ctx.fillText("v(m/s)", xZero - 6, gy + 12);
      ctx.textAlign = "center";
      ctx.fillText(`t = ${calc.stopTime.toFixed(1)} s`, xEnd, yZero + 20);

      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 22px Segoe UI, sans-serif";
      ctx.fillText(`Luas = s = ${calc.dist.toFixed(1)} m`, (xZero + xEnd) / 2 + 24, (yZero + yTop) / 2 + 12);

      // Panel pengiraan kanan
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.beginPath(); ctx.roundRect(560, 76, 430, 224, 14); ctx.fill();
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.5; ctx.stroke();

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText(en ? "GIVEN PARAMETERS:" : "MAKLUMAT DIBERI:", 584, 110);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 22px monospace";
      ctx.fillText(`u = ${calc.u.toFixed(0)} m/s   |   v = 0 m/s`, 584, 146);
      ctx.fillText(`a = −${calc.a.toFixed(1)} m/s² |   t = ${calc.stopTime.toFixed(1)} s`, 584, 180);

      ctx.fillStyle = "#064e3b";
      ctx.beginPath(); ctx.roundRect(582, 206, 386, 74, 12); ctx.fill();
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 25px monospace"; ctx.textAlign = "center";
      ctx.fillText(`s = u² / 2|a| = ${calc.dist.toFixed(1)} m`, 775, 244);

      ctx.fillStyle = "#fde047"; ctx.font = "bold 21px Segoe UI, sans-serif";
      ctx.fillText(
        en ? "Doubling speed quadruples braking distance!" : "Laju 2× ganda → jarak membrek jadi 4× ganda jauh!",
        W / 2, 342
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 3: LIF & DAYA NORMAL NEWTON REALISTIK PBR
    // =========================================================================
    _buildTopic3Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.34, envMap: env, envMapIntensity: 1.3 });
      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.14, envMap: env, envMapIntensity: 1.5 });
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22, envMap: env, envMapIntensity: 1.4 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.15, roughness: 0.08, transparent: true, opacity: 0.20, envMap: env, side: THREE.DoubleSide });

      this._makeBasePlinth(rootGroup, 1.75, 1.15);

      // Penahan Spring Keselamatan di Lubang Aci Bawah
      [-0.22, 0.22].forEach((sx) => {
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.14, 16), brassMat);
        sp.position.set(sx, 0.13, 0);
        rootGroup.add(sp);
      });

      // Menara Aci Lif Keluli H-Beam Kiri & Kanan + Rasuk Atas
      [-0.58, 0.58].forEach((px) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.56, 0.11), steelMat);
        col.position.set(px, 0.84, 0);
        rootGroup.add(col);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.56, 0.03), chromeMat);
        rail.position.set(px + (px < 0 ? 0.048 : -0.048), 0.84, 0);
        rootGroup.add(rail);
      });
      const headerBeam = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.10, 0.24), steelMat);
      headerBeam.position.set(0, 1.62, 0);
      rootGroup.add(headerBeam);

      // Roda Takal Atas Berputar (Sheave Pulley)
      const pulley = new THREE.Group();
      pulley.position.set(0, 1.52, 0);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 28), brassMat);
      wheel.rotation.x = Math.PI / 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.022, 0.065), chromeMat);
      const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.18, 0.065), chromeMat);
      pulley.add(wheel, spoke, spoke2);
      rootGroup.add(pulley);

      // Kabel Keluli Penghubung
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.0, 14), chromeMat);
      cable.position.set(0, 1.25, 0);
      rootGroup.add(cable);

      // Kabin Lif Kaca & Keluli Moden
      const cabin = new THREE.Group();
      cabin.position.set(0, 0.45, 0);
      const floor = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.72), steelMat);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.72), steelMat);
      roof.position.y = 0.76;
      const roofLed = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.015, 0.46), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
      roofLed.position.y = 0.725;
      cabin.add(floor, roof, roofLed);

      // Tiang Bingkai Kaca 4 Penjuru + Panel Kaca
      [[-0.45, -0.33], [0.45, -0.33], [-0.45, 0.33], [0.45, 0.33]].forEach(([cx, cz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.76, 12), chromeMat);
        post.position.set(cx, 0.38, cz);
        cabin.add(post);
      });
      const glassWall = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.70, 0.66), glassMat);
      glassWall.position.y = 0.38;
      cabin.add(glassWall);

      // Penimbang Digital Makmal di Lantai Lif
      const scaleBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.32), new THREE.MeshStandardMaterial({ color: 0x059669, metalness: 0.4, roughness: 0.3, envMap: env }));
      scaleBody.position.set(0, 0.052, 0);
      cabin.add(scaleBody);
      const scaleScreen = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.015, 0.06), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
      scaleScreen.position.set(0, 0.075, 0.12);
      cabin.add(scaleScreen);

      // Penumpang 3D Realistik (Baju Korporat Biru + Kepala)
      const legMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
      const shirtMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.55 });
      const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.6 });
      const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.22, 16), legMat);
      legL.position.set(-0.045, 0.18, 0);
      const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.22, 16), legMat);
      legR.position.set(0.045, 0.18, 0);
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.24, 20), shirtMat);
      torso.position.set(0, 0.40, 0);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.068, 20, 16), skinMat);
      head.position.set(0, 0.58, 0);
      cabin.add(legL, legR, torso, head);

      // Anak Panah Vektor Daya 3D: Normal R (Hijau ke Atas) & Berat W (Merah ke Bawah)
      const arrowR = this._makeArrow3D(0x4ade80, 0x16a34a);
      arrowR.position.set(-0.26, 0.12, 0.12);
      arrowR.scale.set(1, 0.45, 1);
      cabin.add(arrowR);

      const arrowW = this._makeArrow3D(0xf87171, 0xdc2626);
      arrowW.position.set(0.26, 0.52, 0.12);
      arrowW.rotation.z = Math.PI;
      arrowW.scale.set(1, 0.38, 1);
      cabin.add(arrowW);

      rootGroup.add(cabin);

      this._makePartTag(rootGroup, "Daya Normal (R)", -0.88, 1.08, -0.30, 0.85, "#4ade80");
      this._makePartTag(rootGroup, "Berat Sebenar (W)", 0.88, 1.08, 0.30, 0.72, "#f87171");

      const board = this._makeGlassBoard(rootGroup, 2.22, 0.76, 0, 2.08, 0.04, 1024, 350);
      hostEl.object3D.add(rootGroup);

      this._t3 = { cabin, cable, pulley, arrowR, arrowW, board };
    },

    _redrawTopic3Board: function (calc) {
      if (!this._t3 || !this._t3.board) return;
      const { cvs, tex } = this._t3.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      let stMs = "PEGUN (a = 0)", stEn = "AT REST (a = 0)", stBg = "#1e3a8a", stFg = "#93c5fd";
      if (calc.a > 0) { stMs = "MEMECUT NAIK"; stEn = "ACCEL UPWARD"; stBg = "#065f46"; stFg = "#6ee7b7"; }
      else if (calc.a < 0) { stMs = "MEMECUT TURUN"; stEn = "ACCEL DOWNWARD"; stBg = "#7c2d12"; stFg = "#fdba74"; }

      this._drawBoardShell(
        ctx, W, H,
        en ? "DIGITAL WEIGHING SCALE & NORMAL FORCE (R)" : "PENIMBANG DIGITAL & DAYA NORMAL (R)",
        en ? stEn : stMs, stBg, stFg
      );

      // Paparan LCD Penimbang Digital di Kiri
      ctx.fillStyle = "#042f2e";
      ctx.beginPath(); ctx.roundRect(38, 84, 420, 175, 14); ctx.fill();
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 3; ctx.stroke();

      ctx.fillStyle = "#6ee7b7"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText(en ? "DIGITAL SCALE READING (R):" : "BACAAN PENIMBANG (R):", 62, 118);
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 62px monospace"; ctx.textAlign = "center";
      ctx.fillText(`${calc.R.toFixed(1)} N`, 248, 178);
      const feel = calc.R > calc.W + 1 ? (en ? "Feels HEAVIER (R > W)" : "Rasa LEBIH BERAT (R > W)")
                 : calc.R < calc.W - 1 ? (en ? "Feels LIGHTER (R < W)" : "Rasa LEBIH RINGAN (R < W)")
                 : (en ? "Normal Weight (R = W)" : "Berat Biasa (R = W)");
      ctx.fillStyle = "#fde047"; ctx.font = "bold 21px Segoe UI, sans-serif";
      ctx.fillText(feel, 248, 232);

      // Perbandingan Bar W vs R di Kanan
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.beginPath(); ctx.roundRect(485, 84, 500, 175, 14); ctx.fill();
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.stroke();

      const drawBar = (yBar, lbl, valN, col) => {
        ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 19px Segoe UI, sans-serif"; ctx.textAlign = "left";
        ctx.fillText(lbl, 508, yBar);
        ctx.fillStyle = "#1e293b"; ctx.fillRect(508, yBar + 12, 340, 26);
        const bw = Math.min(340, (valN / 900) * 340);
        ctx.fillStyle = col; ctx.fillRect(508, yBar + 12, bw, 26);
        ctx.fillStyle = col; ctx.font = "bold 21px monospace"; ctx.textAlign = "left";
        ctx.fillText(`${valN.toFixed(1)} N`, 862, yBar + 31);
      };
      drawBar(114, `Berat Sebenar W = mg:`, calc.W, "#f87171");
      drawBar(192, `Daya Normal R = m(g+a):`, calc.R, "#4ade80");

      ctx.fillStyle = "#fde047"; ctx.font = "bold 23px monospace"; ctx.textAlign = "center";
      ctx.fillText(
        `R = ${calc.m} × (9.81 ${calc.a >= 0 ? "+" : ""}${calc.a.toFixed(1)}) = ${calc.R.toFixed(1)} N`,
        W / 2, 308
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 4: ROLLER COASTER LANDASAN KELULI TIUB REALISTIK PBR
    // =========================================================================
    _buildTopic4Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      const railMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.82, roughness: 0.22, envMap: env, envMapIntensity: 1.5 });
      const spineMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.90, roughness: 0.18, envMap: env, envMapIntensity: 1.4 });
      const pylonMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.35, envMap: env });

      this._makeBasePlinth(rootGroup, 2.45, 0.92);

      // Lengkung Spline Lancar Roller Coaster (CatmullRomCurve3)
      const curvePts = [
        new THREE.Vector3(-1.05, 1.18, 0),
        new THREE.Vector3(-0.72, 1.05, 0),
        new THREE.Vector3(-0.35, 0.56, 0),
        new THREE.Vector3(0.05, 0.24, 0),   // Lembah h = 0 m
        new THREE.Vector3(0.48, 0.52, 0),
        new THREE.Vector3(0.78, 0.74, 0),   // Bukit Kedua
        new THREE.Vector3(1.06, 0.44, 0)
      ];
      const curve = new THREE.CatmullRomCurve3(curvePts);

      // Tulang belakang keluli tengah + dua rel tiub kiri/kanan!
      const spineMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.028, 12, false), spineMat);
      rootGroup.add(spineMesh);

      [-0.085, 0.085].forEach((rz) => {
        const railPts = curvePts.map(pt => new THREE.Vector3(pt.x, pt.y + 0.025, rz));
        const rCurve = new THREE.CatmullRomCurve3(railPts);
        rootGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rCurve, 64, 0.016, 10, false), railMat));
      });

      // Tiang Penyangga Keluli & Pengikat Cross-Tie
      for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const pt = curve.getPointAt(u);
        const tie = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.19), pylonMat);
        tie.position.set(pt.x, pt.y + 0.01, 0);
        rootGroup.add(tie);
        if (i % 2 === 0 && pt.y > 0.15) {
          const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, pt.y - 0.04, 14), pylonMat);
          pylon.position.set(pt.x, (pt.y + 0.04) / 2, 0);
          rootGroup.add(pylon);
        }
      }

      // Gerabak Roller Coaster Aerodinamik
      const cart = new THREE.Group();
      const cartBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.10, 0.20),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.65, roughness: 0.25, envMap: env, envMapIntensity: 1.45 })
      );
      cartBody.position.y = 0.07;
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.07, 0.16),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.12, envMap: env })
      );
      canopy.position.set(-0.01, 0.145, 0);
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 14), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.85, roughness: 0.15, envMap: env }));
      helm.position.set(0.02, 0.18, 0);
      cart.add(cartBody, canopy, helm);
      const p0 = curve.getPointAt(0);
      cart.position.set(p0.x, p0.y + 0.03, 0);
      rootGroup.add(cart);

      // Menara Bar Tenaga Ep (Kuning) & Ek (Hijau) 3D Sebenar
      const makeMeterPillar = (xPos, colHex, emHex) => {
        const shell = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.56, 0.10),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, transparent: true, opacity: 0.45 })
        );
        shell.position.set(xPos, 0.34, -0.30);
        rootGroup.add(shell);
        const fill = new THREE.Mesh(
          new THREE.BoxGeometry(0.10, 1.0, 0.07),
          new THREE.MeshStandardMaterial({ color: colHex, emissive: emHex, emissiveIntensity: 0.45, metalness: 0.3 })
        );
        fill.position.set(xPos, 0.30, -0.30);
        fill.scale.y = 0.48;
        rootGroup.add(fill);
        return fill;
      };
      const barEp = makeMeterPillar(-1.02, 0xf59e0b, 0xd97706);
      const barEk = makeMeterPillar(0.05, 0x4ade80, 0x16a34a);

      this._makePartTag(rootGroup, "Puncak (Ep Maks)", -0.82, 1.38, -1.02, 1.18, "#fbbf24");
      this._makePartTag(rootGroup, "Lembah (Ek Maks)", 0.05, 0.96, 0.05, 0.26, "#4ade80");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.80, 0, 1.88, 0.03, 1024, 365);
      hostEl.object3D.add(rootGroup);

      this._t4 = { curve, cart, barEp, barEk, board };
    },

    _redrawTopic4Board: function (calc) {
      if (!this._t4 || !this._t4.board) return;
      const { cvs, tex } = this._t4.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "ENERGY CONSERVATION: GRAVITATIONAL Ep ⇄ KINETIC Ek" : "KEABADIAN TENAGA: Ep GRAVITI ⇄ Ek KINETIK",
        calc.fric > 0 ? (en ? "18% FRICTION LOSS" : "GESERAN 18%") : (en ? "IDEAL TRACK" : "TANPA GESERAN"),
        calc.fric > 0 ? "#7c2d12" : "#065f46",
        calc.fric > 0 ? "#fdba74" : "#6ee7b7"
      );

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(36, 82, 445, 190, 14); ctx.fill();
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#fbbf24"; ctx.font = "bold 22px Segoe UI, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(en ? `AT PEAK (h = ${calc.h} m)` : `DI PUNCAK (h = ${calc.h} m)`, 258, 118);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 36px monospace";
      ctx.fillText(`Ep = ${calc.EpMax.toFixed(1)} kJ`, 258, 174);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`mgh = 500 × 9.81 × ${calc.h}`, 258, 224);

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(540, 82, 445, 190, 14); ctx.fill();
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 22px Segoe UI, sans-serif";
      ctx.fillText(en ? "AT VALLEY (h = 0 m)" : "DI LEMBAH (h = 0 m)", 762, 118);
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 36px monospace";
      ctx.fillText(`v = ${calc.vMax.toFixed(2)} m/s`, 762, 174);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`v_maks = √(2gh${calc.fric > 0 ? " × 0.82" : ""})`, 762, 224);

      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 28px Segoe UI, sans-serif";
      ctx.fillText("⇄", 510, 174);

      ctx.fillStyle = "#fde047"; ctx.font = "bold 23px monospace";
      ctx.fillText(`mgh = ½mv²   ⇒   Ep Maks (${calc.EpMax.toFixed(1)} kJ) ➔ Ek Maks`, W / 2, 318);
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 5: JEK HIDRAULIK PRINSIP PASCAL REALISTIK PBR
    // =========================================================================
    _buildTopic5Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.94, roughness: 0.14, envMap: env, envMapIntensity: 1.55 });
      const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.30, envMap: env, envMapIntensity: 1.3 });
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.20, envMap: env, envMapIntensity: 1.4 });
      const rubberMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.1, roughness: 0.8 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.12, roughness: 0.08, transparent: true, opacity: 0.24, envMap: env, side: THREE.DoubleSide });
      const oilMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.25, metalness: 0.2, roughness: 0.18, transparent: true, opacity: 0.78, envMap: env });

      this._makeBasePlinth(rootGroup, 2.38, 1.05);

      // Paip Sambungan Tekanan Tinggi Bawah + Kolar Loyang Heksagon
      const pipe = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.12, 0.22), oilMat);
      pipe.position.set(-0.05, 0.13, 0);
      rootGroup.add(pipe);
      [-0.36, 0.22].forEach((fx) => {
        const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 6), brassMat);
        nut.rotation.z = Math.PI / 2; nut.position.set(fx, 0.13, 0);
        rootGroup.add(nut);
      });

      // Silinder Kiri (A1) & Silinder Kanan (A2) Berkeratan Kaca Borosilikat
      const buildCylinderAssy = (cx, rad, h) => {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, 32, 1, true), glassMat);
        cyl.position.set(cx, 0.15 + h / 2, 0);
        rootGroup.add(cyl);
        const topRim = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.018, 12, 32), chromeMat);
        topRim.rotation.x = Math.PI / 2; topRim.position.set(cx, 0.15 + h, 0);
        const botFlange = new THREE.Mesh(new THREE.CylinderGeometry(rad + 0.05, rad + 0.06, 0.05, 28), steelMat);
        botFlange.position.set(cx, 0.11, 0);
        rootGroup.add(topRim, botFlange);
      };
      buildCylinderAssy(-0.65, 0.20, 0.88);
      buildCylinderAssy(0.55, 0.44, 0.88);

      // Bendalir Minyak Dinamik (skala Y tanpa membina semula geometri)
      const oilL = new THREE.Mesh(new THREE.CylinderGeometry(0.184, 0.184, 1.0, 28), oilMat);
      oilL.position.set(-0.65, 0.49, 0); oilL.scale.y = 0.68;
      const oilR = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.0, 32), oilMat);
      oilR.position.set(0.55, 0.35, 0); oilR.scale.y = 0.40;
      rootGroup.add(oilL, oilR);

      // Kumpulan Omboh Kecil (A1) + Meter Tekanan Dial
      const pSmall = new THREE.Group();
      pSmall.position.set(-0.65, 0.85, 0);
      const discS = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.055, 28), chromeMat);
      const oRingS = new THREE.Mesh(new THREE.TorusGeometry(0.176, 0.012, 10, 28), rubberMat);
      oRingS.rotation.x = Math.PI / 2;
      const rodS = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.26, 20), chromeMat);
      rodS.position.y = 0.14;
      const padS = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 24), brassMat);
      padS.position.y = 0.28;
      const arrowF1 = this._makeArrow3D(0xfde047, 0xeab308);
      arrowF1.rotation.z = Math.PI; arrowF1.scale.set(1, 0.34, 1); arrowF1.position.y = 0.72;
      pSmall.add(discS, oRingS, rodS, padS, arrowF1);
      rootGroup.add(pSmall);

      // Kumpulan Omboh Besar (A2) + Platform + Kereta Sedan Realistik
      const pLarge = new THREE.Group();
      pLarge.position.set(0.55, 0.58, 0);
      const discL = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.06, 32), chromeMat);
      const oRingL = new THREE.Mesh(new THREE.TorusGeometry(0.412, 0.015, 10, 32), rubberMat);
      oRingL.rotation.x = Math.PI / 2;
      const rodL = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.26, 24), chromeMat);
      rodL.position.y = 0.14;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.055, 0.56), steelMat);
      deck.position.y = 0.29;
      const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.02, 0.58), new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.5 }));
      deckTrim.position.y = 0.27;
      const carObj = this._createSedanMesh(0xdc2626, 0.95);
      carObj.group.position.set(0, 0.32, 0);
      const arrowF2 = this._makeArrow3D(0x4ade80, 0x16a34a);
      arrowF2.scale.set(1, 0.36, 1); arrowF2.position.set(0, 0.72, 0);
      pLarge.add(discL, oRingL, rodL, deck, deckTrim, carObj.group, arrowF2);
      rootGroup.add(pLarge);

      // Zarah Aliran Tekanan Bendalir
      const particleMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
      const particleGeo = new THREE.SphereGeometry(0.030, 12, 10);
      for (let i = 0; i < 10; i++) {
        const m = new THREE.Mesh(particleGeo, particleMat);
        rootGroup.add(m);
        this.particles.push({ mesh: m, phase: i / 10 });
      }

      this._makePartTag(rootGroup, "Omboh Kecil A₁", -0.82, 1.34, -0.65, 1.08, "#fde047");
      this._makePartTag(rootGroup, "Omboh Besar A₂", 0.96, 1.38, 0.85, 0.95, "#4ade80");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.76, 0, 1.98, 0.04, 1024, 350);
      hostEl.object3D.add(rootGroup);

      this._t5 = { oilL, oilR, pSmall, pLarge, board };
    },

    _redrawTopic5Board: function (calc) {
      if (!this._t5 || !this._t5.board) return;
      const { cvs, tex } = this._t5.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "PASCAL'S PRINCIPLE: HYDRAULIC FORCE MULTIPLIER" : "PRINSIP PASCAL: GANDAAN DAYA HIDRAULIK",
        this.isActive ? (en ? "PISTON PRESSED" : "OMBOH DITEKAN") : (en ? "READY TO PRESS" : "SEDIA DITEKAN"),
        this.isActive ? "#065f46" : "#0c4a6e",
        this.isActive ? "#6ee7b7" : "#7dd3fc"
      );

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(36, 80, 300, 175, 14); ctx.fill();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(en ? "INPUT (SMALL A₁)" : "INPUT (OMBOH KECIL A₁)", 186, 114);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 36px monospace";
      ctx.fillText(`F₁ = ${calc.f1.toFixed(0)} N`, 186, 168);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`Anjakan d₁ = ${calc.d1} cm`, 186, 218);

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(362, 80, 300, 175, 14); ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 20px Segoe UI, sans-serif";
      ctx.fillText(en ? "UNIFORM PRESSURE" : "TEKANAN SERAGAM", 512, 114);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 31px monospace";
      ctx.fillText(`${Math.round(calc.pressure).toLocaleString()} Pa`, 512, 168);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`P₁ = P₂ = F₁ / A₁`, 512, 218);

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(688, 80, 300, 175, 14); ctx.fill();
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 20px Segoe UI, sans-serif";
      ctx.fillText(en ? `OUTPUT (LARGE A₂)` : `OUTPUT (BESAR A₂)`, 838, 114);
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 34px monospace";
      ctx.fillText(`${calc.f2.toLocaleString()} N`, 838, 168);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`${calc.gain}× Gandaan | d₂ = ${calc.d2.toFixed(1)} cm`, 838, 218);

      ctx.fillStyle = "#fde047"; ctx.font = "bold 23px monospace";
      ctx.fillText(`F₁ / A₁ = F₂ / A₂   ⇒   ${calc.f1.toFixed(0)} N × ${calc.gain} = ${calc.f2.toLocaleString()} N`, W / 2, 306);
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 6: KALORIMETRI & PEMINDAHAN HABA REALISTIK PBR
    // =========================================================================
    _buildTopic6Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.94, roughness: 0.14, envMap: env, envMapIntensity: 1.5 });
      const standMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.35, envMap: env });

      this._makeBasePlinth(rootGroup, 2.25, 1.05);

      // Kaki Retort Keluli & Lengan Penggantung Blok Logam
      const retortRod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.48, 20), chromeMat);
      retortRod.position.set(-0.82, 0.80, -0.15);
      const retortArm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.72, 16), chromeMat);
      retortArm.rotation.z = Math.PI / 2; retortArm.position.set(-0.48, 1.48, -0.15);
      const bossClamp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.10, 0.11), standMat);
      bossClamp.position.set(-0.82, 1.48, -0.15);
      rootGroup.add(retortRod, retortArm, bossClamp);

      // Bikar Kaca Borosilikat Bersenggat (Tekstur ml)
      const bkCvs = document.createElement("canvas");
      bkCvs.width = 512; bkCvs.height = 256;
      const bctx = bkCvs.getContext("2d");
      bctx.clearRect(0, 0, 512, 256);
      bctx.fillStyle = "rgba(186, 230, 253, 0.20)";
      bctx.fillRect(0, 0, 512, 256);
      bctx.strokeStyle = "rgba(255,255,255,0.85)";
      bctx.fillStyle = "rgba(255,255,255,0.92)";
      bctx.font = "bold 20px monospace";
      bctx.textAlign = "left";
      [800, 600, 400, 200].forEach((ml, i) => {
        const y = 42 + i * 52;
        bctx.lineWidth = 3;
        bctx.beginPath(); bctx.moveTo(220, y); bctx.lineTo(270, y); bctx.stroke();
        bctx.fillText(`${ml} ml`, 278, y + 6);
      });
      const beakerTex = this._makeTex(bkCvs);
      const beaker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.46, 0.88, 36, 1, true),
        new THREE.MeshStandardMaterial({ map: beakerTex, transparent: true, opacity: 0.72, roughness: 0.08, metalness: 0.18, envMap: env, side: THREE.FrontSide })
      );
      beaker.position.set(-0.14, 0.50, 0);
      beaker.rotation.y = 0;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.465, 0.018, 12, 36), new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.7, roughness: 0.1, envMap: env }));
      rim.rotation.x = Math.PI / 2; rim.position.set(-0.14, 0.94, 0);
      rootGroup.add(beaker, rim);

      // Air 0.8 kg Di Dalam Bikar
      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(0.435, 0.435, 0.60, 32),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.62, roughness: 0.12, metalness: 0.15, envMap: env })
      );
      water.position.set(-0.14, 0.36, 0);
      rootGroup.add(water);

      // Kumpulan Blok Logam Panas + Dawai Penggantung
      const blkGrp = new THREE.Group();
      blkGrp.position.set(-0.14, 1.18, 0);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 12), chromeMat);
      wire.position.y = 0.25;
      const blkMat = new THREE.MeshStandardMaterial({
        color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.85, metalness: 0.65, roughness: 0.28, envMap: env, envMapIntensity: 1.3
      });
      const blkMesh = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.24, 0.30), blkMat);
      blkGrp.add(wire, blkMesh);
      rootGroup.add(blkGrp);

      // Termometer Makmal Kaca Berskala °C Sebenar
      const thGroup = new THREE.Group();
      thGroup.position.set(0.60, 0.10, 0);
      const thCvs = document.createElement("canvas");
      thCvs.width = 128; thCvs.height = 512;
      const thctx = thCvs.getContext("2d");
      thctx.fillStyle = "rgba(248, 250, 252, 0.88)";
      thctx.fillRect(0, 0, 128, 512);
      thctx.strokeStyle = "#0f172a"; thctx.fillStyle = "#0f172a";
      thctx.font = "bold 20px monospace"; thctx.textAlign = "left";
      for (let t = 0; t <= 5; t++) {
        const ty = 460 - t * 80;
        thctx.lineWidth = 3;
        thctx.beginPath(); thctx.moveTo(20, ty); thctx.lineTo(54, ty); thctx.stroke();
        thctx.fillText(`${t * 20}°`, 58, ty + 6);
      }
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.048, 0.96, 24),
        new THREE.MeshStandardMaterial({ map: this._makeTex(thCvs), transparent: true, opacity: 0.68, roughness: 0.1, envMap: env })
      );
      stem.position.y = 0.56;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 20), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.45, roughness: 0.15, envMap: env }));
      bulb.position.y = 0.07;
      const merc = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.0, 16), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.6 }));
      merc.position.y = 0.25; merc.scale.y = 0.28;
      thGroup.add(stem, bulb, merc);
      rootGroup.add(thGroup);

      // Zarah Pemindahan Tenaga Haba (Oranges)
      const hMat = new THREE.MeshBasicMaterial({ color: 0xfb923c });
      const hGeo = new THREE.SphereGeometry(0.028, 12, 10);
      for (let i = 0; i < 10; i++) {
        const m = new THREE.Mesh(hGeo, hMat);
        m.visible = false;
        rootGroup.add(m);
        this.particles.push({ mesh: m, angle: (i / 10) * Math.PI * 2, phase: (i % 5) / 5 });
      }

      this._makePartTag(rootGroup, "Blok Panas", -0.80, 1.15, -0.29, 1.15, "#fca5a5");
      this._makePartTag(rootGroup, "Air 0.8 kg", -0.78, 0.50, -0.56, 0.42, "#38bdf8");
      this._makePartTag(rootGroup, "Termometer", 0.92, 0.88, 0.65, 0.72, "#f87171");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.78, 0, 1.88, 0.04, 1024, 355);
      hostEl.object3D.add(rootGroup);

      this._t6 = { blkGrp, blkMat, merc, board };
    },

    _redrawTopic6Board: function (calc) {
      if (!this._t6 || !this._t6.board) return;
      const { cvs, tex } = this._t6.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "CALORIMETRY: THERMAL EQUILIBRIUM CURVE" : "KALORIMETRI: LENGKUNG KESEIMBANGAN TERMA",
        this.isActive ? (en ? "EQUILIBRIUM REACHED" : "SUHU SEIMBANG") : (en ? "READY TO SUBMERGE" : "SEDIA DIRENDAM"),
        this.isActive ? "#065f46" : "#7c2d12",
        this.isActive ? "#6ee7b7" : "#fdba74"
      );

      // Graf Suhu vs Masa di Kiri
      const gx = 78, gy = 84, gw = 430, gh = 178;
      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(gx - 38, gy - 8, gw + 58, gh + 36, 12); ctx.fill();

      const yTop = gy + 16, yBot = gy + gh - 16;
      const yEq = yBot - ((calc.Tf - 20) / 350) * (yBot - yTop);
      const yBlk = yBot - ((calc.Tb - 20) / 350) * (yBot - yTop);
      const yWat = yBot - ((calc.Tw - 20) / 350) * (yBot - yTop);

      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(gx, gy + 8); ctx.lineTo(gx, yBot); ctx.lineTo(gx + gw, yBot); ctx.stroke();

      // Garisan putus-putus Tf
      ctx.setLineDash([6, 6]); ctx.strokeStyle = "#4ade80";
      ctx.beginPath(); ctx.moveTo(gx, yEq); ctx.lineTo(gx + gw - 10, yEq); ctx.stroke();
      ctx.setLineDash([]);

      // Lengkung Blok Panas turun ke Tf
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(gx + 6, yBlk); ctx.quadraticCurveTo(gx + 140, yEq - 14, gx + gw - 14, yEq); ctx.stroke();

      // Lengkung Air naik ke Tf
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(gx + 6, yWat); ctx.quadraticCurveTo(gx + 140, yEq + 8, gx + gw - 14, yEq); ctx.stroke();

      ctx.fillStyle = "#fca5a5"; ctx.font = "bold 18px monospace"; ctx.textAlign = "left";
      ctx.fillText(`Blok: ${calc.Tb}°C ↘`, gx + 14, Math.max(gy + 22, yBlk - 6));
      ctx.fillStyle = "#38bdf8";
      ctx.fillText(`Air: ${calc.Tw}°C ↗`, gx + 14, yWat - 10);
      ctx.fillStyle = "#4ade80"; ctx.textAlign = "right";
      ctx.fillText(`T_f = ${calc.Tf.toFixed(1)} °C`, gx + gw - 16, yEq - 10);

      // Panel pengiraan kanan
      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(545, 76, 444, 204, 14); ctx.fill();
      ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 2.5; ctx.stroke();

      const mName = en ? calc.metalEn : calc.metalMs;
      ctx.fillStyle = "#fde047"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText(`${mName} (0.5 kg) → Air (0.8 kg)`, 570, 112);
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 23px monospace";
      ctx.fillText(`Q = m_w c_w ΔT = ${(calc.Q / 1000).toFixed(2)} kJ`, 570, 158);
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 25px monospace";
      ctx.fillText(`Suhu Seimbang T_f = ${calc.Tf.toFixed(1)} °C`, 570, 214);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 17px monospace";
      ctx.fillText("Q_hilang (Blok) = Q_serap (Air)", 570, 254);

      ctx.fillStyle = "#fde047"; ctx.font = "bold 21px Segoe UI, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(
        en ? "Heat flows from hot block to cool water until T_f matches!" : "Haba berpindah dari blok panas ke air sehingga suhu sekata!",
        W / 2, 316
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // PEMBINA UTAMA & GELUNG ANIMASI 60FPS SIFAR-REBUILD GPU
    // =========================================================================
    _buildGeometry: function (id, root) {
      this._t1 = this._t2 = this._t3 = this._t4 = this._t5 = this._t6 = null;
      this.particles = [];

      root.innerHTML = `
        <a-entity light="type: ambient; color: #ffffff; intensity: 0.72"></a-entity>
        <a-entity id="phys-three-root"></a-entity>
      `;

      const host = root.querySelector("#phys-three-root");
      if (!host || !window.THREE) return;

      if (id === 1) this._buildTopic1Scene(host);
      else if (id === 2) this._buildTopic2Scene(host);
      else if (id === 3) this._buildTopic3Scene(host);
      else if (id === 4) this._buildTopic4Scene(host);
      else if (id === 5) this._buildTopic5Scene(host);
      else if (id === 6) this._buildTopic6Scene(host);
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

        if (id === 1 && this._t1) {
          const mm = this.sliderVal;
          const specWidth = 0.06 + (mm / 10) * 0.24;
          const rightFaceX = this._t1.anvilFaceX + specWidth;
          const jawGap = (1 - p) * 0.085;
          this._t1.specMesh.scale.y = specWidth;
          this._t1.specMesh.position.x = this._t1.anvilFaceX + specWidth / 2;
          this._t1.thimbleGroup.position.x = rightFaceX + jawGap + 0.72;
          this._t1.thimbleRot.rotation.x = (mm / 0.5) * Math.PI * 2 + Math.PI + (1 - p) * 1.4;
          this._t1.clampRing.position.x = rightFaceX;
          this._t1.clampRing.visible = p > 0.90;
        } else if (id === 2 && this._t2) {
          const frac = Math.min(1, this.sliderVal / 35);
          const stopX = -0.25 + frac * 1.15;
          this._t2.gateGroup.position.x = stopX;
          const travel = -0.92 + p * (stopX - (-0.92) - 0.36);
          this._t2.carObj.group.position.x = travel;
          const w = Math.max(0.02, travel - (-0.92));
          this._t2.skidGroup.scale.x = w;
          this._t2.skidGroup.position.x = -0.92 + w / 2 - 0.14;
          this._t2.carObj.brakeMat.emissiveIntensity = this.isActive ? 1.0 : 0.18;
          this._t2.carObj.wheels.forEach(wh => { wh.rotation.z = -travel * 9.0; });
        } else if (id === 3 && this._t3) {
          const a = this.isActive ? this.sliderVal : 0;
          const cy = 0.45 + Math.sin(this.animTime * 1.5) * (a !== 0 ? 0.26 * Math.sign(a) : 0);
          const clampedY = Math.max(0.20, Math.min(0.72, cy));
          this._t3.cabin.position.y = clampedY;
          const cLen = Math.max(0.12, 1.52 - (clampedY + 0.76));
          this._t3.cable.scale.y = cLen;
          this._t3.cable.position.y = clampedY + 0.76 + cLen / 2;
          this._t3.pulley.rotation.z = clampedY * 6.0;
          this._t3.arrowR.scale.y = Math.max(0.18, 0.45 + a * 0.055);
        } else if (id === 4 && this._t4) {
          const s = this.isActive ? ((this.animTime * 0.32) % 1) : 0;
          const pt = this._t4.curve.getPointAt(s);
          const tan = this._t4.curve.getTangentAt(s);
          this._t4.cart.position.set(pt.x, pt.y + 0.03, 0);
          this._t4.cart.rotation.z = Math.atan2(tan.y, tan.x);
          const hNorm = Math.max(0.06, Math.min(1, (pt.y - 0.22) / 0.96));
          const kNorm = Math.max(0.06, 1.0 - hNorm * 0.90);
          this._t4.barEp.scale.y = hNorm * 0.50;
          this._t4.barEp.position.y = 0.08 + (hNorm * 0.50) / 2;
          this._t4.barEk.scale.y = kNorm * 0.50;
          this._t4.barEk.position.y = 0.08 + (kNorm * 0.50) / 2;
        } else if (id === 5 && this._t5) {
          const oilLH = 0.68 - 0.30 * p;
          const oilRH = 0.40 + 0.22 * p;
          this._t5.oilL.scale.y = oilLH; this._t5.oilL.position.y = 0.15 + oilLH / 2;
          this._t5.pSmall.position.y = 0.15 + oilLH + 0.025;
          this._t5.oilR.scale.y = oilRH; this._t5.oilR.position.y = 0.15 + oilRH / 2;
          this._t5.pLarge.position.y = 0.15 + oilRH + 0.03;

          const spd = this.isActive ? 0.55 : 0.18;
          this.particles.forEach((pt) => {
            pt.phase = (pt.phase + dt * spd) % 1;
            const t = pt.phase;
            let x = 0, y = 0.15, z = 0;
            if (t < 0.25) { x = -0.65; y = (0.15 + oilLH) - (t / 0.25) * (oilLH - 0.04); z = 0.05; }
            else if (t < 0.75) { const k = (t - 0.25) / 0.50; x = -0.65 + k * 1.20; y = 0.14; z = 0.06 * Math.sin(k * Math.PI); }
            else { x = 0.55; y = 0.14 + ((t - 0.75) / 0.25) * (oilRH - 0.04); z = 0.05; }
            pt.mesh.position.set(x, y, z);
          });
        } else if (id === 6 && this._t6) {
          this._t6.blkGrp.position.y = 1.18 - p * 0.84;
          const mh = 0.28 + p * 0.52;
          this._t6.merc.scale.y = mh;
          this._t6.merc.position.y = 0.09 + mh / 2;
          this._t6.blkMat.color.setRGB(0.94 - p * 0.48, 0.26 + p * 0.24, 0.26 + p * 0.30);
          this._t6.blkMat.emissiveIntensity = 0.85 * (1 - p);

          this.particles.forEach((pt) => {
            pt.phase = (pt.phase + dt * (this.isActive ? 0.7 : 0.15)) % 1;
            const r = 0.15 + pt.phase * 0.26 * (0.2 + p);
            const x = -0.14 + Math.cos(pt.angle) * r;
            const z = Math.sin(pt.angle) * r;
            const y = 0.36 + Math.sin(pt.phase * Math.PI) * 0.22;
            pt.mesh.visible = p > 0.2;
            pt.mesh.position.set(x, y, z);
          });
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  };
})();
