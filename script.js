document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. NAVEGACIÓN ENTRE VISTAS Y MENÚ HAMBURGUESA
     ========================================================= */
  const navLinks = document.querySelectorAll(".nav-link");
  const views = document.querySelectorAll(".view-section");
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navWrapper = document.getElementById("nav-wrapper");

  function switchView(viewName) {
    views.forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    navLinks.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    // Cerrar menú hamburguesa en móvil al navegar
    navWrapper.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-jump]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(el.dataset.jump);
    });
  });

  document.querySelector(".brand").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("inicio");
  });

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navWrapper.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  /* =========================================================
     2. ACCESIBILIDAD: A+, A- Y MODO (NORMAL / DALTÓNICO / OSCURO)
        Globo de notificación: "Modo ajustado" (Imagen 3)
     ========================================================= */
  let currentFontSize = 16;
  const minFont = 13;
  const maxFont = 22;

  const toastAcc = document.getElementById("toast-accesibilidad");
  let toastTimeout = null;

  function showAccessibilityBubble(text = "Modo ajustado") {
    toastAcc.textContent = text;
    toastAcc.classList.add("visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastAcc.classList.remove("visible");
    }, 3000);
  }

  document.getElementById("btn-font-inc").addEventListener("click", () => {
    if (currentFontSize < maxFont) {
      currentFontSize += 2;
      document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);
    }
    showAccessibilityBubble(`Modo ajustado (Texto ${currentFontSize}px)`);
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => {
    if (currentFontSize > minFont) {
      currentFontSize -= 2;
      document.documentElement.style.setProperty("--base-font-size", `${currentFontSize}px`);
    }
    showAccessibilityBubble(`Modo ajustado (Texto ${currentFontSize}px)`);
  });

  // Desplegable de Modo
  const btnModeToggle = document.getElementById("btn-mode-toggle");
  const modeMenu = document.getElementById("mode-menu");
  const modeButtons = modeMenu.querySelectorAll("button[data-theme]");

  btnModeToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = modeMenu.classList.toggle("open");
    btnModeToggle.setAttribute("aria-expanded", String(open));
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.theme;
      document.body.classList.remove("theme-colorblind", "theme-dark");

      if (theme === "colorblind") {
        document.body.classList.add("theme-colorblind");
      } else if (theme === "dark") {
        document.body.classList.add("theme-dark");
      }

      modeButtons.forEach((b) => b.classList.remove("active-mode"));
      btn.classList.add("active-mode");
      modeMenu.classList.remove("open");
      btnModeToggle.setAttribute("aria-expanded", "false");

      showAccessibilityBubble("Modo ajustado");
    });
  });

  document.addEventListener("click", () => {
    modeMenu.classList.remove("open");
    btnModeToggle.setAttribute("aria-expanded", "false");
  });

  /* =========================================================
     3. TUTORIAL INTERACTIVO EN INICIO (Imagen 3)
     ========================================================= */
  const tutorialSteps = [
    {
      title: "Paso 1 de 3: Adapta la lectura a tu comodidad",
      desc: "En la barra superior usa A+ y A- para cambiar el tamaño de letra, o presiona Modo para activar la vista Daltónico u Oscuro."
    },
    {
      title: "Paso 2 de 3: Compara clínicas rápidamente",
      desc: "Entra a la pestaña Clínicas, marca las casillas de las clínicas que te interesen y presiona Comparar para ver costos, horarios y tiempos de espera."
    },
    {
      title: "Paso 3 de 3: Reserva tu cita con claridad",
      desc: "En la pestaña Citas revisa por qué pedimos cada dato personal, completa el formulario y recibirás la confirmación inmediata."
    }
  ];

  let currentStep = 0;
  const tutorialBox = document.getElementById("tutorial-box");
  const stepTitle = document.getElementById("tutorial-step-title");
  const stepDesc = document.getElementById("tutorial-step-desc");
  const btnPrev = document.getElementById("btn-prev-step");
  const btnNext = document.getElementById("btn-next-step");

  function renderTutorialStep() {
    stepTitle.textContent = tutorialSteps[currentStep].title;
    stepDesc.textContent = tutorialSteps[currentStep].desc;
    btnPrev.disabled = currentStep === 0;
    btnNext.textContent = currentStep === tutorialSteps.length - 1 ? "Finalizar" : "Siguiente";
  }

  document.getElementById("btn-start-tutorial").addEventListener("click", () => {
    currentStep = 0;
    renderTutorialStep();
    tutorialBox.classList.remove("hidden");
  });

  document.getElementById("btn-close-tutorial").addEventListener("click", () => {
    tutorialBox.classList.add("hidden");
  });

  btnPrev.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      renderTutorialStep();
    }
  });

  btnNext.addEventListener("click", () => {
    if (currentStep < tutorialSteps.length - 1) {
      currentStep++;
      renderTutorialStep();
    } else {
      tutorialBox.classList.add("hidden");
    }
  });

  /* =========================================================
     4. COMPARADOR DE CLÍNICAS (Imagen 1)
        Globo: "Comparación en curso"
     ========================================================= */
  const clinicsData = [
    {
      nombre: "Clínica 1 — San Gabriel",
      horarios: "Lun - Sáb: 7:00 am - 9:00 pm",
      direccion: "Av. La Marina 1420, San Miguel",
      costo: "S/ 65.00",
      disponibilidad: "Hoy (4 cupos libres)",
      tiempoEspera: "~15 minutos"
    },
    {
      nombre: "Clínica 2 — Monte Sur",
      horarios: "Lun - Dom: 24 horas",
      direccion: "Av. Javier Prado Este 3210",
      costo: "S/ 85.00",
      disponibilidad: "Inmediata (Emergencia y consulta)",
      tiempoEspera: "~10 minutos"
    },
    {
      nombre: "Clínica 3 — Vida Salud",
      horarios: "Lun - Vie: 8:00 am - 7:00 pm",
      direccion: "Jr. Bolívar 458, Pueblo Libre",
      costo: "S/ 50.00",
      disponibilidad: "Mañana desde 8:30 am",
      tiempoEspera: "~25 minutos"
    },
    {
      nombre: "Clínica 4 — Norte Plus",
      horarios: "Lun - Sáb: 6:30 am - 8:30 pm",
      direccion: "Av. Universitaria 2105",
      costo: "S/ 70.00",
      disponibilidad: "Hoy tarde (2 cupos libres)",
      tiempoEspera: "~15 minutos"
    }
  ];

  const checkboxes = document.querySelectorAll(".clinic-checkbox");
  const btnComparar = document.getElementById("btn-comparar");
  const bubbleComparar = document.getElementById("bubble-comparar");
  const comparisonPanel = document.getElementById("comparison-result");
  const comparisonTable = document.getElementById("comparison-table");

  checkboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      cb.closest(".clinic-card").classList.toggle("selected", cb.checked);
    });
  });

  btnComparar.addEventListener("click", () => {
    const selectedIndices = Array.from(checkboxes)
      .filter((cb) => cb.checked)
      .map((cb) => Number(cb.value));

    if (selectedIndices.length < 2) {
      bubbleComparar.textContent = "Selecciona al menos 2 clínicas";
      bubbleComparar.classList.add("visible");
      return;
    }

    // Mostrar globo "Comparación en curso"
    bubbleComparar.textContent = "Comparación en curso";
    bubbleComparar.classList.add("visible");

    const selected = selectedIndices.map((i) => clinicsData[i]);

    comparisonTable.innerHTML = `
      <thead>
        <tr>
          <th>Criterio</th>
          ${selected.map((c) => `<th>${c.nombre}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Horarios</strong></td>
          ${selected.map((c) => `<td>${c.horarios}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Ubicación</strong></td>
          ${selected.map((c) => `<td>${c.direccion}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Costo Consulta</strong></td>
          ${selected.map((c) => `<td>${c.costo}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Disponibilidad</strong></td>
          ${selected.map((c) => `<td>${c.disponibilidad}</td>`).join("")}
        </tr>
        <tr>
          <td><strong>Espera Estimada</strong></td>
          ${selected.map((c) => `<td>${c.tiempoEspera}</td>`).join("")}
        </tr>
      </tbody>
    `;

    comparisonPanel.classList.remove("hidden");
    comparisonPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.getElementById("btn-close-compare").addEventListener("click", () => {
    comparisonPanel.classList.add("hidden");
    bubbleComparar.classList.remove("visible");
  });

  /* =========================================================
     5. FORMULARIO DE CITAS Y GLOBO DE CONFIRMACIÓN (Imagen 2)
        Globo: "Cita confirmada: acérquese a la clínica en el horario establecido"
     ========================================================= */
  const citaForm = document.getElementById("cita-form");
  const bubbleCita = document.getElementById("bubble-cita");
  const formError = document.getElementById("form-error");

  citaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.textContent = "";

    const nombres = document.getElementById("nombres").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const clinica = document.getElementById("clinica-select").value;
    const dia = document.getElementById("dia").value.trim();
    const mes = document.getElementById("mes").value.trim();
    const anio = document.getElementById("anio").value.trim();
    const hora = document.getElementById("hora").value.trim();
    const minuto = document.getElementById("minuto").value.trim();
    const edad = document.getElementById("edad").value;
    const genero = document.getElementById("genero").value;

    if (!nombres || !apellidos || !clinica || !dia || !mes || !anio || !hora || !minuto || !edad || !genero) {
      formError.textContent = "Por favor, completa todos los campos para confirmar tu cita.";
      bubbleCita.classList.remove("visible");
      return;
    }

    bubbleCita.textContent = `Cita confirmada: acérquese a la clínica en el horario establecido (${clinica} - ${dia}/${mes}/${anio} ${hora}:${minuto})`;
    bubbleCita.classList.add("visible");
  });

  /* =========================================================
     6. MODALES DEL FOOTER (Términos, Privacidad, Libro de Reclamaciones)
     ========================================================= */
  const modal = document.getElementById("info-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  const legalDocs = {
    terminos: {
      title: "Términos y Condiciones",
      html: "<p>Conecta Salud facilita la comparación informativa de horarios, tarifas referenciales y reserva de citas en clínicas afiliadas. Los tiempos de espera son estimados y pueden variar según emergencias médicas en sede.</p>"
    },
    privacidad: {
      title: "Política de Privacidad",
      html: "<p>Tus datos personales (nombres, edad, género y horario elegido) se emplean exclusivamente para gestionar tu reserva médica y agilizar tu atención en recepción, bajo estricto cumplimiento de la Ley de Protección de Datos Personales.</p>"
    },
    reclamaciones: {
      title: "Libro de Reclamaciones Virtual",
      html: "<p>Conforme al Código de Protección y Defensa del Consumidor, puedes registrar cualquier queja o reclamo sobre el servicio digital llamando al <strong>(01) 555-0192</strong> o escribiendo a <strong>reclamos@conectasalud.pe</strong>. Recibirás respuesta en un plazo máximo de 15 días hábiles.</p>"
    }
  };

  document.querySelectorAll(".legal-modal-trigger").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const doc = legalDocs[link.dataset.doc];
      modalTitle.textContent = doc.title;
      modalBody.innerHTML = doc.html;
      modal.classList.remove("hidden");
    });
  });

  document.getElementById("footer-acc-link").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("inicio");
    showAccessibilityBubble("Usa A+, A- o Modo arriba a la derecha");
  });

  document.getElementById("modal-close").addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
});