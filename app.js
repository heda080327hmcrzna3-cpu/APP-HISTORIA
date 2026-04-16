// ============================================
//  HistoriaApp — app.js
//  Hernández Jose Antonio — App Historia
// ============================================

// ── MENÚ HAMBURGUESA ──────────────────────────
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Cerrar nav al hacer clic en un link
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});


// ── MODAL DE ÉPOCAS ───────────────────────────
const modalData = {
  antigua: {
    titulo: '🏛️ Edad Antigua (3000 a.C. – 476 d.C.)',
    texto: `La Edad Antigua abarca desde las primeras civilizaciones escritas
en Mesopotamia y Egipto hasta la caída del Imperio Romano de Occidente.
Durante este período surgieron los primeros sistemas de escritura
(cuneiforme y jeroglífico), los códigos de leyes como el Código de Hammurabi,
la filosofía griega con Sócrates, Platón y Aristóteles, el teatro,
las matemáticas y la astronomía. Civilizaciones como la griega, la romana,
la china, la india y la mesoamericana florecieron simultáneamente, 
dejando un legado cultural que sigue vigente hasta hoy.`
  },
  media: {
    titulo: '⚔️ Edad Media (476 – 1492 d.C.)',
    texto: `La Edad Media, que abarca aproximadamente mil años, fue un período
de grandes transformaciones. El feudalismo organizó la sociedad en señores y vasallos,
la Iglesia Católica dominó la vida espiritual e intelectual de Europa,
y las Cruzadas conectaron el mundo cristiano con el islámico.
Fue también la era de la filosofía escolástica, la arquitectura gótica,
las universidades medievales y la preservación del conocimiento clásico
por parte de los monjes y los sabios islámicos. Figuras como Carlomagno,
Tomás de Aquino y Juana de Arco marcaron este fascinante período.`
  },
  moderna: {
    titulo: '🌍 Edad Moderna (1492 – 1789 d.C.)',
    texto: `La Edad Moderna comienza con la llegada de Colón a América en 1492
y concluye con la Revolución Francesa. Este período fue revolucionario:
el Renacimiento redescubrió la cultura clásica y puso al ser humano en el centro;
la imprenta de Gutenberg democratizó el conocimiento; Copérnico, Galileo
y Newton transformaron la ciencia; la Reforma de Lutero fragmentó la Iglesia;
y la Ilustración promovió la razón y los derechos del individuo. 
España, Portugal, Francia, Inglaterra y los Países Bajos compitieron
por dominar los nuevos territorios descubiertos, mientras América
vivía una de las transformaciones más profundas de su historia.`
  },
  contemporanea: {
    titulo: '🏭 Edad Contemporánea (1789 – Presente)',
    texto: `La Edad Contemporánea arranca con la Revolución Francesa y el grito
de libertad, igualdad y fraternidad. La Revolución Industrial mecanizó
la producción y transformó las ciudades. El siglo XX fue testigo de dos
guerras mundiales devastadoras, el surgimiento de ideologías totalitarias,
la Revolución Rusa y la Guerra Fría. También fue el siglo de grandes avances:
la aviación, la medicina moderna, la energía nuclear, los antibióticos
y la llegada del hombre a la Luna en 1969. Hoy, la revolución digital
redefine nuevamente cómo vivimos, comunicamos y comprendemos el mundo.`
  }
};

function abrirModal(epoca) {
  const d = modalData[epoca];
  document.getElementById('modal-titulo').textContent = d.titulo;
  document.getElementById('modal-texto').textContent  = d.texto;
  document.getElementById('modal-overlay').classList.add('open');
}

function cerrarModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}


// ── CURIOSIDADES EXTRA ────────────────────────
const extraCurio = [
  "Las pirámides de Giza fueron construidas hace más de 4,500 años; aún hoy los arqueólogos debaten algunos aspectos de su construcción.",
  "El alfabeto que usamos tiene origen en el fenicio, adaptado por griegos y luego por los romanos hace más de 3,000 años.",
  "Julio César fue asesinado con 23 puñaladas el 15 de marzo del año 44 a.C., en los Idus de Marzo.",
  "La Biblioteca de Alejandría, considerada la mayor de la antigüedad, pudo haber albergado más de 700,000 pergaminos.",
  "El Imperio Azteca se fundó en 1325 sobre una isla en el lago Texcoco; hoy esa isla es el centro histórico de la Ciudad de México.",
  "Genghis Khan unificó las tribus mongolas y creó el mayor ejército de caballería que el mundo ha visto.",
  "La Revolución Francesa utilizó la guillotina como símbolo de igualdad: moría el mismo modo el noble que el plebeyo.",
  "Albert Einstein publicó la Teoría de la Relatividad Especial en 1905, mientras trabajaba como examinador en una oficina de patentes.",
  "La Primera Guerra Mundial comenzó por el asesinato de un archiduque en Sarajevo el 28 de junio de 1914.",
  "Neil Armstrong pisó la Luna el 20 de julio de 1969 y pronunció la famosa frase sobre el pequeño paso del hombre y el gran salto de la humanidad."
];

let curioIndex = 0;

function nuevaCuriosidad() {
  const lista = document.getElementById('curio-list');
  const items = lista.querySelectorAll('.curio-item p');
  const idx   = curioIndex % extraCurio.length;
  const item  = items[Math.floor(Math.random() * items.length)];

  item.textContent = extraCurio[idx];
  item.closest('.curio-item').style.animation = 'none';
  setTimeout(() => {
    item.closest('.curio-item').style.animation = 'fadeUp .5s ease both';
  }, 10);

  curioIndex++;
}


// ── QUIZ ──────────────────────────────────────
const preguntas = [
  {
    q: '¿En qué año llegó Cristóbal Colón a América por primera vez?',
    opciones: ['1492', '1498', '1488', '1510'],
    correcta: 0
  },
  {
    q: '¿Qué civilización construyó las pirámides de Giza?',
    opciones: ['Los mesopotámicos', 'Los griegos', 'Los egipcios', 'Los romanos'],
    correcta: 2
  },
  {
    q: '¿Cómo se llamaba el código de leyes del rey babilonio Hammurabi?',
    opciones: ['Las Doce Tablas', 'El Código de Hammurabi', 'La Ley Sálica', 'El Edicto de Milán'],
    correcta: 1
  },
  {
    q: '¿En qué año comenzó la Primera Guerra Mundial?',
    opciones: ['1916', '1918', '1912', '1914'],
    correcta: 3
  },
  {
    q: '¿Quién fue el primer humano en pisar la Luna?',
    opciones: ['Buzz Aldrin', 'Yuri Gagarin', 'Neil Armstrong', 'Michael Collins'],
    correcta: 2
  }
];

let preguntaActual = 0;
let puntaje = 0;

function cargarPregunta() {
  const p = preguntas[preguntaActual];
  document.getElementById('quiz-q').textContent = p.q;

  const barPct = (preguntaActual / preguntas.length) * 100;
  document.getElementById('quiz-bar').style.width = barPct + '%';

  const ops = document.getElementById('quiz-opciones');
  ops.innerHTML = '';

  p.opciones.forEach((op, i) => {
    const btn = document.createElement('button');
    btn.textContent = op;
    btn.onclick = () => responder(i, btn);
    ops.appendChild(btn);
  });

  document.getElementById('quiz-resultado').textContent = '';
  document.getElementById('btn-next').style.display = 'none';
}

function responder(idx, btnElegido) {
  const p = preguntas[preguntaActual];
  const botones = document.querySelectorAll('.quiz-opciones button');
  botones.forEach(b => b.disabled = true);

  if (idx === p.correcta) {
    btnElegido.classList.add('correcta');
    document.getElementById('quiz-resultado').textContent = '✅ ¡Correcto! Muy bien.';
    puntaje++;
  } else {
    btnElegido.classList.add('incorrecta');
    botones[p.correcta].classList.add('correcta');
    document.getElementById('quiz-resultado').textContent = '❌ Incorrecto. La respuesta correcta está marcada en verde.';
  }

  document.getElementById('btn-next').style.display = 'inline-block';
}

function siguientePregunta() {
  preguntaActual++;
  if (preguntaActual < preguntas.length) {
    cargarPregunta();
  } else {
    // Fin del quiz
    document.getElementById('quiz-bar').style.width = '100%';
    document.getElementById('quiz-box').style.display = 'none';
    const fin = document.getElementById('quiz-final');
    fin.style.display = 'block';
    document.getElementById('puntaje-final').textContent = puntaje + ' / ' + preguntas.length;
  }
}

function reiniciarQuiz() {
  preguntaActual = 0;
  puntaje = 0;
  document.getElementById('quiz-box').style.display = 'block';
  document.getElementById('quiz-final').style.display = 'none';
  cargarPregunta();
}

// Iniciar quiz al cargar
cargarPregunta();