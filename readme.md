<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MirmeHub — Especies Americanas</title>
  <style>
    :root {
      --bg: #111317;
      --card: #1b1f26;
      --text: #f5f7fa;
      --muted: #b3bac5;
      --accent: #ff6b00;
      --border: #2c323d;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    header {
      padding: 1.5rem 1rem;
      border-bottom: 2px solid var(--accent);
      background: #15181e;
    }
    h1 {
      margin: 0 0 0.25rem;
      font-size: 1.6rem;
      color: var(--text);
    }
    .tag {
      display: inline-block;
      background: var(--accent);
      color: #111317;
      font-weight: 700;
      font-size: 0.75rem;
      padding: 0.15rem 0.5rem;
      border-radius: 4px;
      margin-bottom: 0.5rem;
    }
    .controls {
      max-width: 960px;
      margin: 1rem auto;
      padding: 0 1rem;
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    input, select {
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 0.6rem 0.8rem;
      border-radius: 6px;
      font-size: 0.95rem;
    }
    input { flex: 1; min-width: 220px; }
    main {
      max-width: 960px;
      margin: 0 auto 2.5rem;
      padding: 0 1rem;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
      gap: 1rem;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1rem;
    }
    .card h2 {
      margin: 0 0 0.2rem;
      font-size: 1.1rem;
      color: var(--accent);
    }
    .sci {
      font-style: italic;
      color: var(--muted);
      margin-bottom: 0.6rem;
      font-size: 0.9rem;
    }
    .meta {
      font-size: 0.88rem;
      margin: 0.25rem 0;
    }
    .empty {
      grid-column: 1 / -1;
      text-align: center;
      color: var(--muted);
      padding: 2rem;
    }
  </style>
</head>
<body>
  <header>
    <div class="controls" style="margin:0 auto;padding:0;display:block;">
      <span class="tag">MIRMEHUB · AMÉRICA</span>
      <h1>Enciclopedia de Hormigas Americanas</h1>
      <p style="margin:0;color:var(--muted);font-size:0.92rem;">Explora especies de Chile y el resto del continente.</p>
    </div>
  </header>

  <section class="controls">
    <input id="buscador" type="search" placeholder="Buscar por nombre científico, común o región..." aria-label="Buscar especie" />
    <select id="filtroRegion" aria-label="Filtrar por región">
      <option value="todas">Todas las regiones</option>
      <option value="Cono Sur (Chile)">Cono Sur (Chile)</option>
      <option value="Sudamérica">Sudamérica</option>
      <option value="Norteamérica">Norteamérica</option>
    </select>
  </section>

  <main id="catalogo"></main>

  <script>
    const especies = [
      {
        nombre: "Camponotus morosus",
        comun: "Hormiga negra / carpintera chilena",
        region: "Cono Sur (Chile)",
        dieta: "Omnívora (líquidos dulces e insectos)",
        habitat: "Zonas abiertas, matorrales y bajo piedras/troncos"
      },
      {
        nombre: "Camponotus chilensis",
        comun: "Hormiga carpintera chilena",
        region: "Cono Sur (Chile)",
        dieta: "Omnívora (néctar, mielato e artrópodos)",
        habitat: "Bosques y zonas templadas del centro-sur"
      },
      {
        nombre: "Pogonomyrmex bispinosus",
        comun: "Hormiga cosechadora",
        region: "Cono Sur (Chile)",
        dieta: "Granívora (semillas) e insectos",
        habitat: "Suelos secos y soleados de Chile central"
      },
      {
        nombre: "Linepithema humile",
        comun: "Hormiga argentina",
        region: "Sudamérica",
        dieta: "Omnívora (azúcares, mielato y proteínas)",
        habitat: "Jardines, riberas y zonas urbanas"
      },
      {
        nombre: "Atta cephalotes",
        comun: "Hormiga cortadora de hojas",
        region: "Sudamérica",
        dieta: "Cultivo de hongos a partir de hojas",
        habitat: "Bosques tropicales y húmedos"
      },
      {
        nombre: "Pogonomyrmex barbatus",
        comun: "Hormiga cosechadora roja",
        region: "Norteamérica",
        dieta: "Semillas e insectos pequeños",
        habitat: "Praderas áridas y semidesérticas"
      }
    ];

    const catalogo = document.getElementById("catalogo");
    const buscador = document.getElementById("buscador");
    const filtroRegion = document.getElementById("filtroRegion");

    function renderizar() {
      const texto = buscador.value.trim().toLowerCase();
      const region = filtroRegion.value;

      const filtradas = especies.filter((sp) => {
        const coincideRegion = region === "todas" || sp.region === region;
        const coincideTexto =
          !texto ||
          sp.nombre.toLowerCase().includes(texto) ||
          sp.comun.toLowerCase().includes(texto) ||
          sp.region.toLowerCase().includes(texto) ||
          sp.dieta.toLowerCase().includes(texto);
        return coincideRegion && coincideTexto;
      });

      catalogo.textContent = "";

      if (filtradas.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "empty";
        vacio.textContent = "No se encontraron especies con ese filtro.";
        catalogo.appendChild(vacio);
        return;
      }

      filtradas.forEach((sp) => {
        const card = document.createElement("article");
        card.className = "card";

        const titulo = document.createElement("h2");
        titulo.textContent = sp.comun;

        const cientifico = document.createElement("div");
        cientifico.className = "sci";
        cientifico.textContent = sp.nombre;

        const reg = document.createElement("p");
        reg.className = "meta";
        reg.textContent = "Región: " + sp.region;

        const dieta = document.createElement("p");
        dieta.className = "meta";
        dieta.textContent = "Dieta: " + sp.dieta;

        const hab = document.createElement("p");
        hab.className = "meta";
        hab.textContent = "Hábitat: " + sp.habitat;

        card.append(titulo, cientifico, reg, dieta, hab);
        catalogo.appendChild(card);
      });
    }

    buscador.addEventListener("input", renderizar);
    filtroRegion.addEventListener("change", renderizar);
    renderizar();
  </script>
</body>
</html>