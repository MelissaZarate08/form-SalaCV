const WEBHOOK_URL = "https://ameth.app.n8n.cloud/webhook/agendar-reunion";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const submitBtn = form.querySelector(".btn-submit");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const equipoSeleccionado = Array.from(
      document.querySelectorAll('input[name="equipment"]:checked')
    ).map((el) => el.value);

    const payload = {
      nombre: document.getElementById("applicant_name").value.trim(),
      email: document.getElementById("email").value.trim(),
      asunto: document.getElementById("subject").value.trim(),
      fecha: document.getElementById("date").value, 
      hora: document.getElementById("start_time").value, 
      duracion: document.getElementById("duration").value, 
      no_asistentes: document.getElementById("attendees").value,
      lista_equipo: equipoSeleccionado.join(", "),
      departamento: document.getElementById("department").value.trim(),
    };

    if (!payload.nombre || !payload.email || !payload.fecha || !payload.hora || !payload.duracion) {
      alert("Por favor completa todos los campos obligatorios.");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Error del servidor: ${response.status}`);
      }

      alert("¡Solicitud enviada! Revisa tu correo para confirmar la disponibilidad.");
      form.reset();
    } catch (error) {
      console.error("Error al enviar la reservación:", error);
      alert("Hubo un problema al enviar tu solicitud. Intenta de nuevo en unos minutos.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Apartar Sala";
    }
  });
});