// Base de datos completa
const components = [
  // --- GENERADORES ---
  {
    id: "solar-panel",
    category: "Generadores",
    name: "Panel Solar (Solar Panel)",
    icon: "fa-sharp fa-solid fa-solar-panel",
    powerIn: 0,
    numericPowerIn: 0,
    powerOut: "0 - 20 rW",
    description: "Genera electricidad según la intensidad de la luz solar y la orientación.",
    usage: "Colócalo en el techo mirando hacia el norte para captar sol todo el día.",
    connections: { inputs: [], outputs: ["Power Out"] }
  },
  {
    id: "wind-turbine",
    category: "Generadores",
    name: "Generador Eólico (Wind Turbine)",
    icon: "fa-solid fa-wind",
    powerIn: 0,
    numericPowerIn: 0,
    powerOut: "0 - 150 rW",
    description: "Genera energía constante en función de la altura y la velocidad del viento.",
    usage: "Mínimo colócalo a 4 o 5 pisos de altura sobre tu base para maximizar potencia.",
    connections: { inputs: [], outputs: ["Power Out"] }
  },
  {
    id: "small-generator",
    category: "Generadores",
    name: "Generador Pequeño (Small Generator)",
    icon: "fa-solid fa-car-battery",
    powerIn: 0,
    numericPowerIn: 0,
    powerOut: "40 rW",
    description: "Genera electricidad quemando combustible de baja calidad (Low Grade Fuel).",
    usage: "Excelente como sistema de respaldo de emergencia cuando no hay sol o viento.",
    connections: { inputs: ["Force Start", "Force Stop"], outputs: ["Power Out"] }
  },

  // --- ALMACENAMIENTO ---
  {
    id: "small-battery",
    category: "Almacenamiento",
    name: "Batería Pequeña (Small Battery)",
    icon: "fa-solid fa-battery-quarter",
    powerIn: "10 rW mín",
    numericPowerIn: 10,
    powerOut: "10 rW (Máx 150mAH)",
    description: "Almacena energía básica para circuitos pequeños.",
    usage: "Requiere recibir al menos 10 rW para comenzar a cargarse.",
    connections: { inputs: ["Recharge / Power In"], outputs: ["Power Out"] }
  },
  {
    id: "medium-battery",
    category: "Almacenamiento",
    name: "Batería Mediana (Medium Battery)",
    icon: "fa-solid fa-battery-half",
    powerIn: "50 rW mín",
    numericPowerIn: 50,
    powerOut: "50 rW (Máx 900mAH)",
    description: "Almacenamiento intermedio ideal para varias torretas pequeñas.",
    usage: "Requiere 50 rW constantes de entrada para cargar a máxima velocidad.",
    connections: { inputs: ["Recharge / Power In"], outputs: ["Power Out"] }
  },
  {
    id: "large-battery",
    category: "Almacenamiento",
    name: "Batería Grande (Large Battery)",
    icon: "fa-solid fa-battery-full",
    powerIn: "100 rW mín",
    numericPowerIn: 100,
    powerOut: "100 rW (Máx 2400mAH)",
    description: "La reina de las baterías. Alimenta sistemas automáticos complejos.",
    usage: "Conecta la salida de 2 paneles solares o un generador eólico.",
    connections: { inputs: ["Recharge / Power In"], outputs: ["Power Out"] }
  },

  // --- CONTROLADORES / LÓGICA ---
  {
    id: "electrical-branch",
    category: "Controladores",
    name: "Ramificación Eléctrica (Branch)",
    icon: "fa-solid fa-code-branch",
    powerIn: 1,
    numericPowerIn: 1,
    powerOut: "Configurable + Remanente",
    description: "Divide la energía entrante desviando una cantidad exacta por una salida.",
    usage: "Imprescindible para alimentar componentes fijos sin desperdiciar energía.",
    connections: { inputs: ["Power In"], outputs: ["Branch Out", "Power Out"] }
  },
  {
    id: "root-combiner",
    category: "Controladores",
    name: "Combinador de Energía (Root Combiner)",
    icon: "fa-solid fa-network-wired",
    powerIn: 0,
    numericPowerIn: 0,
    powerOut: "Suma de entradas",
    description: "Combina la corriente de dos fuentes eléctricas en un solo cable.",
    usage: "Úsalo solo para unir generadores directamente (Paneles Solares o Eólicos).",
    connections: { inputs: ["Power In 1", "Power In 2"], outputs: ["Power Out"] }
  },
  {
    id: "splitter",
    category: "Controladores",
    name: "Divisor (Splitter)",
    icon: "fa-solid fa-sitemap",
    powerIn: 1,
    numericPowerIn: 1,
    powerOut: "3 salidas equitativas",
    description: "Divide la energía de entrada en tres partes completamente iguales.",
    usage: "Útil cuando necesitas alimentar 3 componentes iguales (ej. 3 luces).",
    connections: { inputs: ["Power In"], outputs: ["Power Out 1", "Power Out 2", "Power Out 3"] }
  },
  {
    id: "switch",
    category: "Controladores",
    name: "Interruptor (Switch)",
    icon: "fa-solid fa-toggle-on",
    powerIn: 1,
    numericPowerIn: 1,
    powerOut: "Passthrough manual",
    description: "Permite o corta manualmente el paso de energía en un circuito.",
    usage: "Colócalo antes de luces o trampas para activarlas sólo cuando lo necesites.",
    connections: { inputs: ["Power In", "Turn On", "Turn Off", "Toggle"], outputs: ["Power Out"] }
  },
  {
    id: "or-switch",
    category: "Controladores Lógicos",
    name: "Puerto OR (OR Gate)",
    icon: "fa-solid fa-microchip",
    powerIn: 1,
    numericPowerIn: 1,
    powerOut: "Mayor de las entradas",
    description: "Deja pasar energía si al menos una de sus dos entradas recibe corriente.",
    usage: "Ideal para sistemas activables desde dos lugares distintos.",
    connections: { inputs: ["Input A", "Input B"], outputs: ["Power Out"] }
  },
  {
    id: "and-switch",
    category: "Controladores Lógicos",
    name: "Puerto AND (AND Gate)",
    icon: "fa-solid fa-brain",
    powerIn: 1,
    numericPowerIn: 1,
    powerOut: "Passthrough si A y B están activas",
    description: "Sólo deja pasar la energía si AMBAS entradas están recibiendo corriente.",
    usage: "Perfecto para condiciones dobles de seguridad.",
    connections: { inputs: ["Input A", "Input B"], outputs: ["Power Out"] }
  },
  {
    id: "blocker",
    category: "Controladores Lógicos",
    name: "Bloqueador (Blocker)",
    icon: "fa-solid fa-ban",
    powerIn: 1,
    numericPowerIn: 1,
    powerOut: "Passthrough (salvo si Blocked)",
    description: "Deja pasar energía salvo si recibe señal en la entrada lateral de bloqueo.",
    usage: "La base de los sistemas automáticos día/noche.",
    connections: { inputs: ["Power In", "Block Passthrough"], outputs: ["Power Out"] }
  },

  // --- AUTOMATIZACIÓN Y DEFENSA ---
  {
    id: "door-manipulator",
    category: "Utilidad / Base",
    name: "Pasador de Puerta (Door Controller)",
    icon: "fa-solid fa-door-open",
    powerIn: 1,
    numericPowerIn: 1,
    powerOut: 0,
    description: "Abre o cierra automáticamente la puerta en la que está instalado.",
    usage: "Sincronízalo con la puerta abriéndola e interactuando con él.",
    connections: { inputs: ["Power In"], outputs: [] }
  },
  {
    id: "auto-turret",
    category: "Defensa / Trampas",
    name: "Torreta Automática (Auto Turret)",
    icon: "fa-solid fa-crosshairs",
    powerIn: 10,
    numericPowerIn: 10,
    powerOut: 0,
    description: "Dispara automáticamente a cualquier objetivo no autorizado.",
    usage: "Consumo fijo de 10 rW.",
    connections: { inputs: ["Power In", "Set Target", "Clear Target"], outputs: ["No Ammo", "Has Target", "Low Ammo"] }
  },
  {
    id: "sam-site",
    category: "Defensa / Trampas",
    name: "Sitio SAM (SAM Site)",
    icon: "fa-solid fa-jet-fighter-up",
    powerIn: 25,
    numericPowerIn: 25,
    powerOut: 0,
    description: "Lanza misiles antiaéreos automáticos.",
    usage: "Requiere 25 rW constantes y munición SAM.",
    connections: { inputs: ["Power In"], outputs: [] }
  },
  {
    id: "tesla-coil",
    category: "Defensa / Trampas",
    name: "Bobina Tesla (Tesla Coil)",
    icon: "fa-solid fa-bolt",
    powerIn: "1 - 35 rW",
    numericPowerIn: 35,
    powerOut: 0,
    description: "Electrocuta a los enemigos cercanos produciendo un gran daño.",
    usage: "Cuanta más energía reciba, más rápido inflige daño.",
    connections: { inputs: ["Power In"], outputs: [] }
  }
];

// LÓGICA DE MENÚ
function renderMenu(items) {
  const container = document.getElementById('categoryList');
  container.innerHTML = '';
  const categories = [...new Set(items.map(item => item.category))];

  categories.forEach(cat => {
    const catHeader = document.createElement('h3');
    catHeader.innerText = cat;
    container.appendChild(catHeader);

    const list = document.createElement('ul');
    items.filter(i => i.category === cat).forEach(item => {
      const li = document.createElement('li');
      li.innerText = item.name;
      li.onclick = () => showDetail(item.id);
      list.appendChild(li);
    });
    container.appendChild(list);
  });
}

function showDetail(id) {
  const item = components.find(c => c.id === id);
  const panel = document.getElementById('detailPanel');

  panel.innerHTML = `
    <h2>${item.name}</h2>
    <span class="badge">${item.category}</span>
    
    <div style="text-align: center; margin: 25px 0;">
      <i class="${item.icon}" style="font-size: 80px; color: #cd412b; background: #222528; padding: 25px; border-radius: 12px; border: 1px solid #2d3135;"></i>
    </div>

    <div class="stats-grid">
      <div class="stat-card"><strong>Consumo (Power In):</strong> ${typeof item.powerIn === 'number' ? item.powerIn + ' rW' : item.powerIn}</div>
      <div class="stat-card"><strong>Salida (Power Out):</strong> ${item.powerOut}</div>
    </div>

    <h3>¿Cómo funciona?</h3>
    <p>${item.description}</p>

    <h3>Consejo de Uso</h3>
    <p>${item.usage}</p>

    <div class="connections-block">
      <div>
        <h4>Entradas (Inputs)</h4>
        <ul>${item.connections.inputs.length ? item.connections.inputs.map(i => `<li>🔵 ${i}</li>`).join('') : '<li>Ninguna</li>'}</ul>
      </div>
      <div>
        <h4>Salidas (Outputs)</h4>
        <ul>${item.connections.outputs.length ? item.connections.outputs.map(o => `<li>🔴 ${o}</li>`).join('') : '<li>Ninguna</li>'}</ul>
      </div>
    </div>
  `;
}

function filterComponents() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = components.filter(c => 
    c.name.toLowerCase().includes(query) || 
    c.category.toLowerCase().includes(query)
  );
  renderMenu(filtered);
}

// --- CALCULADORA ---
let selectedCircuit = [];

function initCalculatorSelect() {
  const select = document.getElementById('calcSelectComponent');
  if (!select) return;
  
  select.innerHTML = '';

  // Cargar TODOS los componentes en la lista
  components.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.innerText = `${item.name} (${item.numericPowerIn || 0} rW)`;
    opt.style.backgroundColor = '#222528';
    opt.style.color = '#ffffff';
    select.appendChild(opt);
  });
}

function addCalcItem() {
  const select = document.getElementById('calcSelectComponent');
  const itemId = select.value;
  const item = components.find(c => c.id === itemId);

  if (!item) return;

  const existing = selectedCircuit.find(c => c.id === itemId);

  if (existing) {
    existing.quantity++;
  } else {
    selectedCircuit.push({
      id: item.id,
      name: item.name,
      power: item.numericPowerIn || 0,
      quantity: 1
    });
  }

  renderCalculator();
}

function updateQuantity(id, qty) {
  const item = selectedCircuit.find(c => c.id === id);
  if (item) {
    item.quantity = Math.max(1, parseInt(qty) || 1);
  }
  renderCalculator();
}

function removeCalcItem(id) {
  selectedCircuit = selectedCircuit.filter(c => c.id !== id);
  renderCalculator();
}

function renderCalculator() {
  const tbody = document.getElementById('calcTableBody');
  tbody.innerHTML = '';

  let totalPower = 0;

  selectedCircuit.forEach(item => {
    const subtotal = item.power * item.quantity;
    totalPower += subtotal;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.power} rW</td>
      <td><input type="number" min="1" value="${item.quantity}" onchange="updateQuantity('${item.id}', this.value)"></td>
      <td><strong>${subtotal} rW</strong></td>
      <td><button class="btn-delete" onclick="removeCalcItem('${item.id}')"><i class="fa-solid fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('totalPowerText').innerText = `${totalPower} rW`;

  const batteryText = document.getElementById('recommendedBattery');
  if (totalPower === 0) {
    batteryText.innerText = "Ninguna (0 rW)";
  } else if (totalPower <= 10) {
    batteryText.innerText = "Batería Pequeña (10 rW max)";
  } else if (totalPower <= 50) {
    batteryText.innerText = "Batería Mediana (50 rW max)";
  } else if (totalPower <= 100) {
    batteryText.innerText = "Batería Grande (100 rW max)";
  } else {
    const count = Math.ceil(totalPower / 100);
    batteryText.innerText = `${count}x Baterías Grandes (${count * 100} rW total)`;
  }
}

// INICIALIZACIÓN AL CORTAR EL DOCUMENTO
document.addEventListener("DOMContentLoaded", () => {
  renderMenu(components);
  initCalculatorSelect();
});

// Fallback por si DOMContentLoaded ya ocurrió
renderMenu(components);
initCalculatorSelect();
// --- FUNCIONES PARA COPIAR Y DESCARGAR CIRCUITO ---

// Genera un texto limpio con los datos del circuito
function generateCircuitText() {
  if (selectedCircuit.length === 0) {
    return null;
  }

  let totalPower = 0;
  let text = "⚡ RESUMEN DE CIRCUITO ELÉCTRICO - RUST ⚡\n";
  text += "----------------------------------------\n";

  selectedCircuit.forEach(item => {
    const subtotal = item.power * item.quantity;
    totalPower += subtotal;
    text += `- ${item.quantity}x ${item.name} (${item.power} rW c/u) = ${subtotal} rW\n`;
  });

  const batteryText = document.getElementById('recommendedBattery').innerText;

  text += "----------------------------------------\n";
  text += `⚡ Consumo Total: ${totalPower} rW\n`;
  text += `🔋 Batería Sugerida: ${batteryText}\n`;

  return text;
}

// 1. Copiar al portapapeles
function copyCircuitText() {
  const text = generateCircuitText();
  if (!text) {
    alert("El circuito está vacío. Añade componentes primero.");
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    alert("¡Lista copiada al portapapeles con éxito!");
  }).catch(() => {
    alert("No se pudo copiar. Inténtalo manualmente.");
  });
}

// 2. Descargar archivo .TXT
function downloadCircuitTXT() {
  const text = generateCircuitText();
  if (!text) {
    alert("El circuito está vacío. Añade componentes primero.");
    return;
  }

  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "circuito-rust.txt";
  link.click();
  URL.revokeObjectURL(link.href);
}