// Referencias DOM
const elementos = {
  vehiculos: document.getElementById("vehiculos"),
  peatones: document.getElementById("peatones"),
  emergencia: document.getElementById("emergencia"),
  estadoActual: document.getElementById("estadoActual"),
  evaluacionFormulas: document.getElementById("evaluacionFormulas"),
  luces: {
    rojo: document.querySelector(".rojo"),
    amarillo: document.querySelector(".amarillo"),
    verde: document.querySelector(".verde"),
  },
};

// Estados del semáforo con emojis
const ESTADOS = {
  ROJO: { nombre: "ROJO", color: "#ff3333" },
  AMARILLO: { nombre: "AMARILLO", color: "#ffdd33" },
  VERDE: { nombre: "VERDE", color: "#33ff33" },
};

// Lógica del semáforo
class SemaforoInteligente {
  constructor(vehiculos, peatones, emergencia) {
    // Entradas booleanas: HV (vehículo), PEATONES (peatón), EMERGENCIA (emergencia)
    this.vehiculos = vehiculos;
    this.peatones = peatones;
    this.emergencia = emergencia;
  }

  evaluarRojo() {
    // Cualquier petición peatonal o emergencia fuerza el rojo
    return this.peatones || this.emergencia;
  }

  evaluarVerde() {
    // Solo verde si hay vehículo y no hay bloqueos
    return this.vehiculos && !this.peatones && !this.emergencia;
  }

  evaluarAmarillo() {
    // Amarillo como estado de espera sin actividad
    return !this.vehiculos && !this.peatones && !this.emergencia;
  }

  obtenerEstado() {
    // Prioridad: Rojo > Verde > Amarillo
    if (this.evaluarRojo()) return ESTADOS.ROJO;
    if (this.evaluarVerde()) return ESTADOS.VERDE;
    if (this.evaluarAmarillo()) return ESTADOS.AMARILLO;
    return ESTADOS.ROJO; // Por defecto
  }

  obtenerJustificacionRojo() {
    if (this.peatones && this.emergencia) {
      return "Peatón + Emergencia";
    }
    if (this.peatones) {
      return "Solicitud peatonal";
    }
    return "Modo emergencia";
  }

  obtenerJustificacion() {
    const estado = this.obtenerEstado();
    const justificaciones = {
      ROJO: this.obtenerJustificacionRojo(),
      VERDE: "Vehículos sin restricciones",
      AMARILLO: "Sin actividad detectada",
    };
    return justificaciones[estado.nombre];
  }

  obtenerEvaluacion() {
    // Representa cada fórmula en notación booleana con valores 0/1
    const toInt = (val) => (val ? 1 : 0);
    const vehiculos = toInt(this.vehiculos);
    const peatones = toInt(this.peatones);
    const emergencia = toInt(this.emergencia);

    return {
      rojo: `(PEATONES ∨ EMERGENCIA) = (${peatones} ∨ ${emergencia}) = ${toInt(
        this.evaluarRojo()
      )}`,
      verde: `(VEHICULOS ∧ ¬PEATONES ∧ ¬EMERGENCIA) = (${vehiculos} ∧ ${1 - peatones} ∧ ${
        1 - emergencia
      }) = ${toInt(this.evaluarVerde())}`,
      amarillo: `(¬VEHICULOS ∧ ¬PEATONES ∧ ¬EMERGENCIA) = (${1 - vehiculos} ∧ ${1 - peatones} ∧ ${
        1 - emergencia
      }) = ${toInt(this.evaluarAmarillo())}`,
    };
  }
}

// Actualizar interfaz
function actualizarInterfaz() {
  // Recalcula el estado actual con los valores del formulario
  const semaforo = new SemaforoInteligente(
    elementos.vehiculos.checked,
    elementos.peatones.checked,
    elementos.emergencia.checked
  );

  const estado = semaforo.obtenerEstado();
  const evaluacion = semaforo.obtenerEvaluacion();

  // Actualizar texto del estado
  elementos.estadoActual.textContent = `${estado.nombre}`;
  elementos.estadoActual.style.color = estado.color;

  // Actualizar evaluación de fórmulas
  elementos.evaluacionFormulas.innerHTML = `
    <strong>Rojo:</strong> ${evaluacion.rojo}<br>
    <strong>Verde:</strong> ${evaluacion.verde}<br>
    <strong>Amarillo:</strong> ${evaluacion.amarillo}`;

  // Actualizar luces del semáforo
  Object.values(elementos.luces).forEach((luz) => luz.classList.remove("on"));
  elementos.luces[estado.nombre.toLowerCase()].classList.add("on");
}

// Generar tabla de verdad
function generarTablaVerdad() {
  // Rellena todas las combinaciones posibles de HV, PEATONES y EMERGENCIA
  const tbody = document.getElementById("tablaVerdad");
  tbody.innerHTML = "";

  for (let i = 0; i < 8; i++) {
    const vehiculos = Boolean(i & 4);
    const peatones = Boolean(i & 2);
    const emergencia = Boolean(i & 1);

    const semaforo = new SemaforoInteligente(vehiculos, peatones, emergencia);
    const estado = semaforo.obtenerEstado();
    const justificacion = semaforo.obtenerJustificacion();

    const row = tbody.insertRow();
    row.innerHTML = `
                    <td>${vehiculos ? 1 : 0}</td>
                    <td>${peatones ? 1 : 0}</td>
                    <td>${emergencia ? 1 : 0}</td>
                    <td><strong>${estado.nombre}</strong></td>
                    <td>${justificacion}</td>
                `;
  }
}

// Event listeners
[elementos.vehiculos, elementos.peatones, elementos.emergencia].forEach(
  (input) => {
    input.addEventListener("change", actualizarInterfaz);
  }
);

// Inicialización
generarTablaVerdad();
actualizarInterfaz();
