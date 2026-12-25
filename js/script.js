/* ============================================================================
   ✏️✏️✏️  PERSONALIZA AQUÍ — textos, razones, carta, deseos y galería
   Todo lo que normalmente querrás cambiar está en este bloque CONFIG.
   ============================================================================ */
const CONFIG = {
  nombre: "Thiaris",

  /* 🎵 Canción de fondo: guarda tu archivo en audio/cancion.mp3 (mp3 recomendado). */
  rutaCancion: "audio/cancion.mp3",

  datos: [
    {
      icono: "💃",
      titulo: "Baila marinera",
      texto:
        "Cuando suena la marinera y toma su pañuelo, la noche se detiene: cadencia, gracia y una sonrisa que hacen del baile poesía.",
    },
    {
      icono: "🌙",
      titulo: "Brilla de noche",
      texto:
        "Como esta página, tiene un brillo especial cuando cae la tarde: conversa, anima y llena de luz cualquier reunión.",
    },
    {
      icono: "🎶",
      titulo: "Ritmo en la sangre",
      texto:
        "Lleva el compás en el alma: cajón, marinera y corazón peruano latiendo al mismo tiempo.",
    },
    {
      icono: "✏️",
      titulo: "Un detalle de Leonardo",
      texto:
        "Hola mi niña, se que no es mucho pero lo hice con todo mi cariño mi aprecio para ti, espro que sea de tu agrada y recuerda que me gusta tu sonrisa.",
    },
  ],

  razones: [
    "Porque bailas como si el mundo se detuviera solo para mirarte.",
    "Porque tu alegría se nota incluso antes de que entres por la puerta.",
    "Porque tienes una sonrisa más bonita del universo.",
    "Porque escuchas con el corazón y tratas bien a la gente.",
    "Porque todo lo que te propones lo haces con dedicación.",
    "Porque el simple hecho de existir ya alegra la noche de cualquiera.",
  ],

  carta: {
    saludo: "Querida Thiaris:",
    parrafos: [
      "Bajo estas estrellas quiero decirte algo sencillo: que este 26 de diciembre recibas el doble de lo que das, que la pista esté llena de marinera y que nunca te falte ese brillo que te caracteriza.",
      "Te vi sonreír una vez y se me quedó grabado desde entonces. Por eso preparé esta pequeña noche con luz, color y fuegos artificiales: mi admiración por ti, hecho página.",
      "Que cumplas muchos años más, que bailes hasta que el cuerpo pida más y que sepas que hay alguien que celebra tus victorias como si fueran propias.",
    ],
    firma: "Con mucho cariño,",
    firmaNombre: "Tu admirador",
  },

  deseos: [
    "Que este año bailes más que nunca y que cada marinera te sepa a gloria.",
    "Que nunca te falte una risa al amanecer ni un abrazo en los días grises.",
    "Que se cumplan los sueños que apenas te atreves a contar en voz alta.",
    "Que la vida te ponga frente a pistas de baile llenas de gente que te adore.",
  ],

  /* 📸 Galería: pon tus fotos en la carpeta imagenes/ con estos nombres.
     Si el archivo no existe, el marco muestra un aviso bonito sin romper nada. */
  galeria: [
    {
      archivo: "imagenes/foto1.jpg",
      emoji: "📸",
      alt: "Foto 1",
      pie: "Un recuerdo bonito 💛",
    },
    {
      archivo: "imagenes/foto2.jpg",
      emoji: "😊",
      alt: "Foto 2",
      pie: "Tu sonrisa ✨",
    },
    {
      archivo: "imagenes/foto3.jpg",
      emoji: "💃",
      alt: "Foto 3",
      pie: "Bailando marinera",
    },
    {
      archivo: "imagenes/foto4.jpg",
      emoji: "🎉",
      alt: "Foto 4",
      pie: "Siempre brillando 🌟",
    },
  ],
};
/* ============================================================================
   Fin del bloque de personalización.
   ============================================================================ */

(function () {
  "use strict";
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const $ = (id) => document.getElementById(id);

  /* ---------- 1. Tarjetas "Un poco de ti" ---------- */
  const datosGrid = $("datosGrid");
  CONFIG.datos.forEach((d) => {
    const bloque = document.createElement("div");
    bloque.className = "voltear aparecer";
    bloque.setAttribute("role", "button");
    bloque.setAttribute("tabindex", "0");
    bloque.setAttribute(
      "aria-label",
      "Tarjeta: " + d.titulo + ". Toca para girar.",
    );
    bloque.innerHTML =
      '<div class="tarjeta-voltear">' +
      '<div class="cara cara-frente"><span class="icono">' +
      d.icono +
      "</span><h3>" +
      d.titulo +
      '</h3><span class="toque">Toca para leer →</span></div>' +
      '<div class="cara cara-dorso"><p>' +
      d.texto +
      "</p></div>" +
      "</div>";
    const girar = () => bloque.classList.toggle("volteada");
    bloque.addEventListener("click", girar);
    bloque.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        girar();
      }
    });
    datosGrid.appendChild(bloque);
  });

  /* ---------- 2. Tarjetas de razones ---------- */
  const razonesGrid = $("razonesGrid");
  CONFIG.razones.forEach((r, i) => {
    const bloque = document.createElement("div");
    bloque.className = "voltear aparecer";
    bloque.setAttribute("role", "button");
    bloque.setAttribute("tabindex", "0");
    bloque.setAttribute(
      "aria-label",
      "Razón número " + (i + 1) + ". Toca para leer.",
    );
    bloque.innerHTML =
      '<div class="tarjeta-voltear">' +
      '<div class="cara cara-frente"><span class="icono">💛</span><h3>Razón n.º ' +
      (i + 1) +
      '</h3><span class="toque">Toca para leer →</span></div>' +
      '<div class="cara cara-dorso"><p>' +
      r +
      "</p></div>" +
      "</div>";
    const girar = () => bloque.classList.toggle("volteada");
    bloque.addEventListener("click", girar);
    bloque.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        girar();
      }
    });
    bloque.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 760) return;
      const c = bloque.getBoundingClientRect();
      const x = (e.clientX - c.left) / c.width - 0.5;
      const y = (e.clientY - c.top) / c.height - 0.5;
      const base = bloque.classList.contains("volteada")
        ? "rotateY(180deg) "
        : "";
      bloque.querySelector(".tarjeta-voltear").style.transform =
        base +
        "perspective(1100px) rotateY(" +
        x * 10 +
        "deg) rotateX(" +
        -y * 10 +
        "deg)";
    });
    bloque.addEventListener("mouseleave", () => {
      bloque.querySelector(".tarjeta-voltear").style.transform =
        bloque.classList.contains("volteada") ? "rotateY(180deg)" : "";
    });
    razonesGrid.appendChild(bloque);
  });

  /* ---------- 3. Galería de fotos ---------- */
  const galeriaGrid = $("galeriaGrid");
  CONFIG.galeria.forEach((g) => {
    const fig = document.createElement("figure");
    fig.className = "foto-gal aparecer";

    const img = new Image();
    img.alt = g.alt;
    img.style.width = "100%";
    img.style.aspectRatio = "1/1";
    img.style.objectFit = "cover";
    img.style.borderRadius = "4px";
    img.onload = () => fig.prepend(img);
    img.onerror = () => {
      const d = document.createElement("div");
      d.className = "foto-marca";
      d.innerHTML =
        "<span>" +
        g.emoji +
        "</span><small>Agrega tu foto: " +
        g.archivo +
        "</small>";
      fig.prepend(d);
    };
    img.src = g.archivo;

    const cap = document.createElement("figcaption");
    cap.className = "etiqueta-foto";
    cap.textContent = g.pie;
    fig.appendChild(cap);
    galeriaGrid.appendChild(fig);
  });

  /* ---------- 4. Aparición al hacer scroll ---------- */
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          observador.unobserve(en.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  document
    .querySelectorAll(".aparecer")
    .forEach((el) => observador.observe(el));

  /* ---------- 5. Estrellas titilantes + estrellas fugaces ---------- */
  const cEst = $("canvasEstrellas"),
    ectx = cEst.getContext("2d");
  let estrellas = [],
    disparos = [];
  function ajustarEstrellas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cEst.width = innerWidth * dpr;
    cEst.height = innerHeight * dpr;
    ectx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function sembrarEstrellas() {
    estrellas = [];
    const n = Math.floor(innerWidth / 11);
    for (let i = 0; i < n; i++) {
      estrellas.push({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 0.4 + Math.random() * 1.3,
        fase: Math.random() * Math.PI * 2,
        vel: 0.4 + Math.random() * 1.1,
        dorado: Math.random() < 0.25,
      });
    }
  }
  ajustarEstrellas();
  sembrarEstrellas();
  let cuadro = 0;
  function bucleEstrellas() {
    ectx.clearRect(0, 0, innerWidth, innerHeight);
    cuadro++;
    estrellas.forEach((s) => {
      const alpha = 0.3 + 0.55 * Math.sin(cuadro * 0.02 * s.vel + s.fase);
      ectx.globalAlpha = Math.max(0, alpha);
      ectx.fillStyle = s.dorado ? "#f6d89a" : "#ffffff";
      ectx.beginPath();
      ectx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ectx.fill();
    });
    ectx.globalAlpha = 1;
    if (!reduceMotion && cuadro % 240 === 120 && disparos.length < 2) {
      disparos.push({
        x: innerWidth * Math.random() * 0.85,
        y: Math.random() * innerHeight * 0.32,
        vx: 5.5,
        vy: 2.2,
        life: 1,
      });
    }
    disparos.forEach((d) => {
      d.x += d.vx;
      d.y += d.vy;
      d.life -= 0.02;
      const g = ectx.createLinearGradient(
        d.x,
        d.y,
        d.x - d.vx * 9,
        d.y - d.vy * 9,
      );
      g.addColorStop(0, "rgba(246,216,154," + Math.max(0, d.life) + ")");
      g.addColorStop(1, "rgba(246,216,154,0)");
      ectx.strokeStyle = g;
      ectx.lineWidth = 1.6;
      ectx.beginPath();
      ectx.moveTo(d.x, d.y);
      ectx.lineTo(d.x - d.vx * 9, d.y - d.vy * 9);
      ectx.stroke();
    });
    disparos = disparos.filter((d) => d.life > 0);
    if (!reduceMotion) requestAnimationFrame(bucleEstrellas);
  }
  bucleEstrellas();

  /* ---------- 6. Carta ---------- */
  $("cartaSaludo").textContent = CONFIG.carta.saludo;
  $("cartaTexto").innerHTML = CONFIG.carta.parrafos
    .map((p) => "<p>" + p + "</p>")
    .join("");
  $("cartaFirma").textContent = CONFIG.carta.firma;
  $("cartaFirmaNombre").textContent = CONFIG.carta.firmaNombre;
  const btnSobre = $("btnSobre"),
    cartaPapel = $("cartaPapel");
  let cartaAbierta = false;
  function mostrarCarta(abrir) {
    cartaAbierta = abrir;
    btnSobre.classList.toggle("abierto", abrir);
    cartaPapel.classList.toggle("visible", abrir);
  }
  btnSobre.addEventListener("click", () => {
    mostrarCarta(!cartaAbierta);
    if (cartaAbierta) explosionConfeti(innerWidth / 2, innerHeight * 0.4, 45);
  });
  $("cerrarCarta").addEventListener("click", () => mostrarCarta(false));

  /* ---------- 7. Fuegos artificiales ---------- */
  const cFuego = $("canvasFuego"),
    ctxF = cFuego.getContext("2d");
  let cohetes = [],
    particulas = [],
    fuegoActivo = false;
  function ajustarCanvas(c, ctx) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ajustarCanvas(cFuego, ctxF);
  const coloresFuego = ["#f6d89a", "#e9bd6f", "#f0a8bd", "#c9a4e0", "#fff6dd"];
  function lanzarCohete() {
    cohetes.push({
      x: innerWidth * (0.15 + Math.random() * 0.7),
      y: innerHeight,
      vy: -(9 + Math.random() * 3),
      objetivo: innerHeight * (0.25 + Math.random() * 0.35),
    });
  }
  function explotar(x, y) {
    const n = 46 + Math.floor(Math.random() * 26);
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n,
        vel = 1.4 + Math.random() * 3.4;
      particulas.push({
        x,
        y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel,
        life: 1,
        color: coloresFuego[Math.floor(Math.random() * coloresFuego.length)],
      });
    }
  }
  function bucleFuego() {
    ctxF.clearRect(0, 0, innerWidth, innerHeight);
    cohetes.forEach((c) => {
      c.y += c.vy;
      c.vy += 0.045;
      ctxF.beginPath();
      ctxF.arc(c.x, c.y, 2.2, 0, Math.PI * 2);
      ctxF.fillStyle = "#f6d89a";
      ctxF.fill();
      if (c.y <= c.objetivo || c.vy >= -1) {
        explotar(c.x, c.y);
        c.muerto = true;
      }
    });
    cohetes = cohetes.filter((c) => !c.muerto);
    particulas.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985;
      p.life -= 0.014;
      ctxF.globalAlpha = Math.max(0, p.life);
      ctxF.beginPath();
      ctxF.arc(p.x, p.y, 2.1, 0, Math.PI * 2);
      ctxF.fillStyle = p.color;
      ctxF.fill();
      ctxF.globalAlpha = 1;
    });
    particulas = particulas.filter((p) => p.life > 0);
    if (cohetes.length || particulas.length) requestAnimationFrame(bucleFuego);
    else {
      fuegoActivo = false;
      ctxF.clearRect(0, 0, innerWidth, innerHeight);
    }
  }
  function lanzarFuegos(cantidad) {
    for (let i = 0; i < cantidad; i++) setTimeout(lanzarCohete, i * 220);
    setTimeout(() => {
      for (let i = 0; i < Math.ceil(cantidad / 2); i++)
        setTimeout(lanzarCohete, i * 180);
    }, 1500);
    if (!fuegoActivo) {
      fuegoActivo = true;
      requestAnimationFrame(bucleFuego);
    }
  }
  $("btnFuegos").addEventListener("click", () => lanzarFuegos(8));

  /* ---------- 8. Confeti en canvas ---------- */
  const cConf = $("canvasConfeti"),
    ctxC = cConf.getContext("2d");
  ajustarCanvas(cConf, ctxC);
  let confetis = [],
    confetiActivo = false;
  const coloresConf = [
    "#f6d89a",
    "#e9bd6f",
    "#f0a8bd",
    "#c9a4e0",
    "#8fb8a8",
    "#b03a5e",
  ];
  function corazon(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.35);
    ctx.bezierCurveTo(x - s, y - s * 0.4, x - s * 0.55, y - s, x, y - s * 0.35);
    ctx.bezierCurveTo(x + s * 0.55, y - s, x + s, y - s * 0.4, x, y + s * 0.35);
    ctx.fill();
  }
  function explosionConfeti(x, y, cantidad) {
    for (let i = 0; i < cantidad; i++) {
      confetis.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 8,
        vy: -(3 + Math.random() * 6),
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        color: coloresConf[Math.floor(Math.random() * coloresConf.length)],
        tam: 6 + Math.random() * 8,
        vida: 1,
        corazon: Math.random() < 0.35,
      });
    }
    if (!confetiActivo) {
      confetiActivo = true;
      requestAnimationFrame(bucleConfeti);
    }
  }
  function bucleConfeti() {
    ctxC.clearRect(0, 0, innerWidth, innerHeight);
    confetis.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rot += p.vr;
      p.vida -= 0.008;
      ctxC.save();
      ctxC.translate(p.x, p.y);
      ctxC.rotate(p.rot);
      ctxC.globalAlpha = Math.max(0, p.vida);
      ctxC.fillStyle = p.color;
      if (p.corazon) corazon(ctxC, 0, 0, p.tam);
      else ctxC.fillRect(-p.tam / 2, -p.tam / 3, p.tam, p.tam * 0.66);
      ctxC.restore();
      ctxC.globalAlpha = 1;
    });
    confetis = confetis.filter((p) => p.vida > 0 && p.y < innerHeight + 30);
    if (confetis.length) requestAnimationFrame(bucleConfeti);
    else {
      confetiActivo = false;
      ctxC.clearRect(0, 0, innerWidth, innerHeight);
    }
  }
  $("btnConfeti").addEventListener("click", () => {
    explosionConfeti(innerWidth / 2, innerHeight * 0.35, 130);
    lluviaFlores(26);
  });

  /* ---------- 8b. Lluvia de flores: girasoles, rosas y tulipanes ---------- */
  const emojisFlores = ["🌻", "🌹", "🌷", "🌼", "🌸"];
  function lluviaFlores(cantidad) {
    if (reduceMotion) return;
    for (let i = 0; i < cantidad; i++) {
      const f = document.createElement("span");
      f.className = "flor-lluvia";
      f.textContent =
        emojisFlores[Math.floor(Math.random() * emojisFlores.length)];
      f.style.left = Math.random() * 96 + "vw";
      f.style.fontSize = 1.1 + Math.random() * 1.1 + "rem";
      f.style.animationDuration = 3.4 + Math.random() * 2.6 + "s";
      f.style.animationDelay = Math.random() * 0.8 + "s";
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 7000);
    }
  }

  /* ---------- 9. Velas ---------- */
  $("btnSoplar").addEventListener("click", () => {
    $("velas").classList.add("apagado");
    $("textoVela").textContent =
      "🌬️ Deseo soplado: que esta noche sea el inicio de su mejor año.";
    explosionConfeti(innerWidth / 2, innerHeight * 0.4, 70);
    lluviaFlores(14);
    lanzarFuegos(3);
  });

  /* ---------- 10. Globos ---------- */
  document.querySelectorAll(".globo").forEach((g) => {
    g.setAttribute("tabindex", "0");
    const explotar = () => {
      g.classList.add("explotado");
      const r = g.getBoundingClientRect();
      explosionConfeti(r.left + r.width / 2, r.top, 16);
      setTimeout(() => g.classList.remove("explotado"), 2600);
    };
    g.addEventListener("click", explotar);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        explotar();
      }
    });
  });

  /* ---------- 11. Deseo: frase con máquina de escribir, linternas múltiples y destello ---------- */
  function escribirFrase(frase, elemento) {
    clearInterval(elemento._tiempo);
    elemento.innerHTML =
      '<span class="frase-escrita"></span><span class="caret" aria-hidden="true"></span>';
    const fraseEl = elemento.querySelector(".frase-escrita");
    let i = 0;
    elemento._tiempo = setInterval(() => {
      i++;
      fraseEl.textContent =
        "“" + frase.slice(0, i) + (i < frase.length ? "" : "”");
      if (i >= frase.length) clearInterval(elemento._tiempo);
    }, 45);
  }
  function soltarLinternas(cantidad) {
    if (reduceMotion) return;
    for (let i = 0; i < cantidad; i++) {
      const l = document.createElement("span");
      l.className = "linterna-multi";
      l.textContent = "🏮";
      l.style.left = 6 + Math.random() * 88 + "vw";
      l.style.setProperty("--drift", Math.random() * 180 - 90 + "px");
      l.style.animationDuration = 3.2 + Math.random() * 2.6 + "s";
      l.style.animationDelay = i * 0.12 + "s";
      document.body.appendChild(l);
      setTimeout(() => l.remove(), 6500);
    }
  }
  $("btnDeseo").addEventListener("click", (e) => {
    const deseo =
      CONFIG.deseos[Math.floor(Math.random() * CONFIG.deseos.length)];
    const texto = $("textoDeseo"),
      linterna = $("linterna"),
      destello = $("destello"),
      flash = $("deseoFlash");
    escribirFrase(deseo, texto);
    destello.classList.remove("activo");
    void destello.offsetWidth;
    destello.classList.add("activo");
    flash.classList.remove("activo");
    void flash.offsetWidth;
    flash.classList.add("activo");
    linterna.classList.remove("sube");
    void linterna.offsetWidth;
    linterna.classList.add("sube");
    soltarLinternas(9);
    lluviaFlores(18);
    lanzarFuegos(3);
    const r = e.currentTarget.getBoundingClientRect();
    explosionConfeti(r.left + r.width / 2, r.top + r.height / 2, 45);
  });

  /* ---------- 12. Canción de fondo elegida por ti ---------- */
  const audioFondo = $("musicaFondo");
  if (audioFondo) {
    audioFondo.src = CONFIG.rutaCancion;
    audioFondo.volume = 0.85;
    audioFondo.addEventListener("error", () => {
      /* si el archivo falta todavía, la página sigue en silencio sin fallar */
    });
    const arrancarMusica = () => {
      if (audioFondo.paused) audioFondo.play().catch(() => {});
    };
    audioFondo.play().catch(() => {});
    window.addEventListener("pointerdown", arrancarMusica);
    window.addEventListener("keydown", arrancarMusica);
    window.addEventListener("scroll", arrancarMusica, { passive: true });
  }

  /* ---------- 13. Polvo dorado en el hero ---------- */
  if (!reduceMotion && matchMedia("(pointer:fine)").matches) {
    const hero = $("inicio");
    setInterval(() => {
      const p = document.createElement("span");
      p.className = "polvo";
      p.style.left = 5 + Math.random() * 90 + "%";
      p.style.animationDuration = 5 + Math.random() * 5 + "s";
      hero.appendChild(p);
      setTimeout(() => p.remove(), 11000);
    }, 900);
  }

  /* ---------- 14. Cinta en bucle ---------- */
  $("cintaPista").innerHTML += $("cintaPista").innerHTML;

  /* ---------- 15. Pie y redimensión ---------- */
  $("anioPie").textContent = new Date().getFullYear();
  window.addEventListener("resize", () => {
    ajustarCanvas(cFuego, ctxF);
    ajustarCanvas(cConf, ctxC);
    ajustarEstrellas();
    sembrarEstrellas();
  });
})();
