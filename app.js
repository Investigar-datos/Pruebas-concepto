let frasesA = [];
let frasesB = [];
let bolsaA = [];
let bolsaB = [];
let indice = 0;

document.getElementById("fileA").addEventListener("change", e => cargar(e, 'A'));
document.getElementById("fileB").addEventListener("change", e => cargar(e, 'B'));

function cargar(evento, tipo) {
  const reader = new FileReader();
  reader.onload = e => {
    const lineas = e.target.result
      .split("\n")
      .map(l => l.trim())
      .filter(l => l);

    if (tipo === 'A') {
      frasesA = lineas;
      bolsaA = barajar([...frasesA]);
    } else {
      frasesB = lineas;
      bolsaB = barajar([...frasesB]);
    }
    indice = 0;
  };
  reader.readAsText(evento.target.files[0]);
}

function barajar(array) {
  return array.sort(() => Math.random() - 0.5);
}

function formatear(texto) {
  const palabras = texto.split(" ");
  let lineas = [];
  for (let i = 0; i < palabras.length; i += 4) {
    lineas.push(palabras.slice(i, i + 4).join(" "));
  }
  return lineas.join("<br>");
}

function mostrar() {
  if (!bolsaA.length || !bolsaB.length) {
    alert("Carga ambos textos primero");
    return;
  }

  if (indice >= bolsaA.length || indice >= bolsaB.length) {
    bolsaA = barajar([...frasesA]);
    bolsaB = barajar([...frasesB]);
    indice = 0;
  }

  const a = formatear(bolsaA[indice]);
  const b = formatear(bolsaB[indice]);

  document.getElementById("contenedor").innerHTML = `
    <div class="marco">
      <strong>Regla 1</strong><br>${a}
      <hr>
      <strong>Regla 2</strong><br>${b}
    </div>
  `;

  indice++;
}
