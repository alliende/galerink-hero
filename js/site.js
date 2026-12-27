(function () {
  var head = document.querySelector(".site-head");
  addEventListener(
    "scroll",
    function () {
      head.classList.toggle("scrolled", scrollY > 8);
    },
    { passive: true },
  );
  var menu = document.getElementById("menu"),
    links = document.getElementById("links");
  menu.addEventListener("click", function () {
    var o = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", o);
    menu.setAttribute("aria-label", o ? "Cerrar menú" : "Abrir menú");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });

  // Precio mensual / anual
  var seg = document.getElementById("billing"),
    amount = document.getElementById("amount"),
    note = document.getElementById("amount-note");
  seg.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var annual = b.dataset.plan === "a";
    seg.style.setProperty("--i", annual ? 1 : 0);
    seg.querySelectorAll("button").forEach(function (x) {
      var on = x === b;
      x.classList.toggle("is-active", on);
      x.setAttribute("aria-selected", on);
    });
    amount.innerHTML = annual ? "US$12,50 <small>/ mes</small>" : "US$15 <small>/ mes</small>";
    note.textContent = annual
      ? "US$150 al año · ahorras US$30, dos meses gratis"
      : "Cobro mensual · cancela cuando quieras";
  });

  const help = document.querySelector("#help"),
    box = help.querySelector("textarea"),
    send = help.querySelector("#compose");
  const hints = [
    "Hola, necesito ayuda para conectar mi cámara Canon.",
    "Hola, ¿cómo comparto el QR con mis invitados?",
    "Hola, quiero personalizar mis fotos con mi logo.",
  ];
  let timer,
    n = 0,
    pos = 19,
    step = 1,
    started = false;
  function hint() {
    if (started || !help.open) return;
    box.placeholder = hints[n].slice(0, pos);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      box.placeholder = hints[n];
      return;
    }
    let delay = step === 1 ? 64 : 28;
    if (pos === hints[n].length) {
      step = -1;
      delay = 1900;
    }
    if (!pos) {
      step = 1;
      n = (n + 1) % hints.length;
      delay = 250;
    }
    pos += step;
    timer = setTimeout(hint, delay);
  }
  document.querySelector('[data-cta="closing_help"]').onclick = (e) => {
    e.preventDefault();
    help.showModal();
    hint();
    box.focus();
  };
  help.onclose = () => clearTimeout(timer);
  box.oninput = () => {
    started = true;
    clearTimeout(timer);
    box.placeholder = "";
    send.href =
      "mailto:hola@galerink.com?subject=Ayuda&body=" +
      encodeURIComponent(box.value.trim() || "Hola, necesito ayuda con Galerink.");
  };
  help.querySelector("button").onclick = () => help.close();
  help.onclick = (e) => {
    if (e.target === help) help.close();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("open")) {
      menu.click();
      menu.focus();
    }
  });
  links.addEventListener("click", () => menu.setAttribute("aria-label", "Abrir menú"));
  // Personalización: el formato elegido cambia el teléfono
  var bp = document.getElementById("bp");
  document.querySelectorAll(".bw-card").forEach(function (c) {
    c.addEventListener("click", function () {
      document.querySelectorAll(".bw-card").forEach(function (x) {
        var on = x === c;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-checked", on);
      });
      bp.dataset.fmt = c.dataset.fmt;
    });
  });

  // Cámaras compatibles
  var dlg = document.getElementById("cams"),
    q = document.getElementById("cam-q"),
    empty = dlg.querySelector(".cams-empty");
  function openCameras() {
    dlg.showModal();
    q.focus();
  }
  document.querySelectorAll(".js-cams").forEach(function (b) {
    b.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openCameras();
    });
  });
  // Desde otras páginas, el enlace del footer lleva al diálogo de la portada.
  if (location.hash === "#cams") {
    history.replaceState(history.state, "", location.pathname + location.search);
    openCameras();
  }
  dlg.querySelector(".js-close").addEventListener("click", function () {
    dlg.close();
  });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) dlg.close();
  });
  q.addEventListener("input", function () {
    var t = q.value
        .toLowerCase()
        .replace(/canon\s*/, "")
        .replace(/\s+/g, ""),
      total = 0;
    dlg.querySelectorAll(".cams-g").forEach(function (g) {
      var n = 0;
      g.querySelectorAll("li").forEach(function (li) {
        var on = li.textContent.toLowerCase().replace(/\s+/g, "").indexOf(t) > -1;
        li.hidden = !on;
        if (on) n++;
      });
      g.hidden = n === 0;
      total += n;
    });
    empty.hidden = total > 0;
  });
  // Solicitud de compatibilidad por correo.
  var other = document.getElementById("cams-other"),
    oIn = document.getElementById("cam-other"),
    oMsg = other.querySelector(".cams-other__msg");
  other.addEventListener("submit", function (e) {
    e.preventDefault();
    if (oIn.value.trim().length < 2) {
      oIn.setAttribute("aria-invalid", "true");
      oMsg.textContent = "Escribe la marca y el modelo.";
      oIn.focus();
      return;
    }
    oIn.removeAttribute("aria-invalid");
    oMsg.textContent = "Confirma el envío en tu aplicación de correo o escríbenos a hola@galerink.com.";
    location.href =
      "mailto:hola@galerink.com?subject=Compatibilidad%20de%20c%C3%A1mara&body=" +
      encodeURIComponent("Me gustaría conectar esta cámara: " + oIn.value.trim());
  });
})();

const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
function updateClips() {
  document.querySelectorAll("video.clip").forEach((v) => {
    if (motionPreference.matches) {
      v.pause();
      v.load();
    } else {
      v.muted = true;
      v.play().catch(() => {});
    }
  });
}
motionPreference.addEventListener("change", updateClips);
updateClips();

(() => {
  const root = document.getElementById("live-phone").attachShadow({ mode: "open" });
  root.append(document.getElementById("event-view").content.cloneNode(true));

  const events = [
    ["Lucía y Martín", "Nuestra boda · 14 de marzo", "Celebración · 18:30"],
    ["Sofía cumple 30", "Fiesta de cumpleaños · 9 de mayo", "Pista de baile · 22:15"],
    ["Horizonte 2026", "Encuentro empresarial · 12 de junio", "Lanzamiento · 11:45"],
  ];
  const cells = Array.from({ length: 8 }, () => {
    let d = document.createElement("div");
    d.className = "cell";
    d.innerHTML = '<div class="photo"></div>';
    root.querySelector(".grid").append(d);
    return d.firstChild;
  });
  const title = root.querySelector("section");
  const interval = 155;
  const wait = (t) => new Promise((r) => setTimeout(r, t));
  async function run() {
    for (let n = 0; ; n = (n + 1) % 3) {
      [...title.children].forEach((e, i) => (e.textContent = events[n][i]));
      title.style.opacity = 1;
      cells.forEach((el, i) => {
        let k = n ? 4 : 2,
          j = n ? i + 8 * (n - 1) : i % 4;
        el.style.backgroundImage = "url(/assets/" + (n ? "eventos" : i < 4 ? "boda" : "second") + ".webp)";
        el.style.backgroundSize = k * 101 + "% auto";
        el.style.backgroundPosition =
          (((j % k) + 0.015) / (k - 0.96)) * 100 +
          "% " +
          ((Math.floor(j / k) + 0.12) / (k - 0.76)) * 100 +
          "%";
      });
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
        cells.forEach((c) => c.classList.add("on"));
        return;
      }
      await wait(220);
      for (let i = 0; i < 8; i++) {
        cells[i].classList.add("on");
        await wait(interval);
      }
      await wait(4420);
      for (const c of cells) {
        c.classList.remove("on");
        await wait(interval);
      }
      await wait(260);
      title.style.opacity = 0;
      await wait(620);
    }
  }
  Promise.allSettled(
    ["boda", "second", "eventos"].map((f) => {
      let im = new Image();
      im.src = "assets/" + f + ".webp";
      return im.decode();
    }),
  ).then(run);
})();
