<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MirmeHub — Enciclopedia de Hormigas</title>
  <style>
    :root {
      --bg: #111317;
      --card: #1a1d24;
      --card-border: #2b303c;
      --text: #f5f7fa;
      --muted: #b0b7c3;
      --accent: #ff7a1a;
      --accent-soft: rgba(255, 122, 26, 0.14);
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }

    header {
      background: var(--card);
      border-bottom: 2px solid var(--accent);
      padding: 1.2rem 1rem;
    }

    .wrap {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    h1 {
      margin: 0;
      font-size: 1.65rem;
      color: #ffffff;
    }

    h1 span {
      color: var(--accent);
    }

    .sub {
      margin: 0.25rem 0 0;
      color: var(--muted);
      font-size: 0.95rem;
    }

    .controles {
      display: grid;
      grid-template-columns: 1fr auto auto;
      gap: 0.75rem;
      margin: 1.25rem 0;
    }

    input, select {
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--card-border);
      border-radius: 8px;
      padding: 0.65rem 0.8rem;
      font-size: 0.95rem;
    }

    input:focus, select:focus {
      outline: none;
      border-color: var(--accent);
    }

    .contador {
      color: var(--muted);
      font-size: 0.9rem;
      margin-bottom: 0.9rem;
    }

    .grilla {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 1rem;
      padding-bottom: 2.5rem;
    }

    .ficha {
      background: var(--card);
      border: 1px solid var(--card-border);
      border-radius: 10px;
      padding: 1rem;
    }

    .cientifico {
      font-style: italic;
      color: var(--accent);
      font-weight: 700;
      font-size: 1.05rem;
      margin: 0 0 0.2rem;
    }

    .comun {
      margin: 0 0 0.75rem;
      color: #ffffff;
      font-weight: 600;
      font-size: 0.95rem;
    }

    .dato {
      font-size: 0.88rem;
      color: var(--muted);
      margin: 0.25rem 0;
    }

    .dato strong {
      color: var(--text);
    }

    .badge {
      display: inline-block;
      margin-top: 0.6rem;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      background: var(--accent-soft);
      color: var(--accent);
      font-size: 0.78rem;
      font-weight: 600;
    }

    @media (max-width: 650px) {
      .controles {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <header>
    <div class="wrap">
      <h1>Mirme<span>Hub</span></h1>
      <p class="sub">Catálogo de 100 especies de hormigas — Actualización 3</p>
    </div>
  </header>

  <main class="wrap">
    <div class="controles">
      <input id="buscador" type="text" placeholder="Buscar por nombre científico, común, región o dieta..." />
      <select id="filtro-subfamilia">
        <option value="">Todas las subfamilias</option>
      </select>
      <select id="filtro-region">
        <option value="">Todas las regiones</option>
      </select>
    </div>

    <div id="contador" class="contador"></div>
    <div id="grilla" class="grilla"></div>
  </main>

  <script>
    const especies = [
      { cientifico: "Camponotus morosus", comun: "Hormiga negra chilena / carpintera", subfamilia: "Formicinae", region: "Norte Chico a Sur de Chile", habitat: "Matorral, bosques, cerros y zonas abiertas", dieta: "Omnívora (néctar, melaza y pequeños artrópodos)" },
      { cientifico: "Camponotus chilensis", comun: "Hormiga carpintera de Chile", subfamilia: "Formicinae", region: "Centro y Sur de Chile", habitat: "Bosques nativos, maderas y zonas arboladas", dieta: "Omnívora (exudados dulces, néctar y presas pequeñas)" },
      { cientifico: "Camponotus distinguendus", comun: "Hormiga carpintera sureña", subfamilia: "Formicinae", region: "Centro-Sur a Sur de Chile", habitat: "Bosques templados, troncos y hojarasca", dieta: "Omnívora (artrópodos y sustancias azucaradas)" },
      { cientifico: "Camponotus spinolae", comun: "Hormiga carpintera de Spinola", subfamilia: "Formicinae", region: "Norte Chico y Zona Central de Chile", habitat: "Cerros secos, matorral y bajo piedras", dieta: "Omnívora (néctar, melaza e insectos)" },
      { cientifico: "Camponotus hellmichi", comun: "Hormiga carpintera andina", subfamilia: "Formicinae", region: "Zona Central y cordillera", habitat: "Laderas andinas y suelos pedregosos", dieta: "Omnívora (invertebrados y exudados vegetales)" },
      { cientifico: "Camponotus pennsylvanicus", comun: "Hormiga carpintera negra norteamericana", subfamilia: "Formicinae", region: "Norteamérica", habitat: "Bosques caducifolios y madera húmeda", dieta: "Omnívora (insectos, néctar y savia)" },
      { cientifico: "Camponotus ligniperda", comun: "Hormiga carpintera europea", subfamilia: "Formicinae", region: "Europa", habitat: "Bosques mixtos y bordes soleados", dieta: "Omnívora (melaza de pulgones e insectos)" },
      { cientifico: "Camponotus herculeanus", comun: "Hormiga carpintera boreal", subfamilia: "Formicinae", region: "Europa y Norteamérica boreal", habitat: "Bosques de coníferas y taiga", dieta: "Omnívora (artrópodos y melaza)" },
      { cientifico: "Camponotus vagus", comun: "Hormiga carpintera de madera seca", subfamilia: "Formicinae", region: "Europa y Asia occidental", habitat: "Troncos secos, tocones y suelos arenosos", dieta: "Omnívora (insectos y sustancias dulces)" },
      { cientifico: "Camponotus nicobarensis", comun: "Hormiga carpintera de Nicobar", subfamilia: "Formicinae", region: "Sudeste Asiático", habitat: "Bosques tropicales y vegetación arbustiva", dieta: "Omnívora (néctar extrafloral, melaza e insectos)" },
      { cientifico: "Dorymyrmex goetschi", comun: "Hormiga corredora de suelo", subfamilia: "Dolichoderinae", region: "Zona Centro y Centro-Sur de Chile", habitat: "Suelos secos, soleados y pedregosos", dieta: "Omnívora / carroñera e insectívora" },
      { cientifico: "Dorymyrmex wolffhuegeli", comun: "Hormiga corredora andina/patagónica", subfamilia: "Dolichoderinae", region: "Centro-Sur a Patagonia", habitat: "Estepas, laderas y suelos abiertos", dieta: "Omnívora (pequeños invertebrados y líquidos dulces)" },
      { cientifico: "Dorymyrmex planidens", comun: "Hormiga corredora de planicie", subfamilia: "Dolichoderinae", region: "Cono Sur de Sudamérica", habitat: "Campos abiertos, pastizales y suelos secos", dieta: "Omnívora (insectos pequeños y néctar)" },
      { cientifico: "Dorymyrmex pyramicus", comun: "Hormiga piramidal", subfamilia: "Dolichoderinae", region: "América", habitat: "Suelos arenosos o descubiertos y zonas abiertas", dieta: "Omnívora (pequeños artrópodos y néctar)" },
      { cientifico: "Linepithema humile", comun: "Hormiga argentina", subfamilia: "Dolichoderinae", region: "Cosmopolita (presente en Chile)", habitat: "Jardines, valles, riberas y zonas urbanas", dieta: "Omnívora (melaza, néctar, dulces e insectos)" },
      { cientifico: "Linepithema piliferum", comun: "Hormiga argentina de pilosidad fina", subfamilia: "Dolichoderinae", region: "Cono Sur de Sudamérica", habitat: "Matorrales, bordes de caminos y suelos abiertos", dieta: "Omnívora (artrópodos y exudados dulces)" },
      { cientifico: "Tapinoma sessile", comun: "Hormiga odorífera doméstica", subfamilia: "Dolichoderinae", region: "Norteamérica", habitat: "Bosques, bordes abiertos y entornos urbanos", dieta: "Omnívora (melaza, néctar e insectos)" },
      { cientifico: "Tapinoma melanocephalum", comun: "Hormiga fantasma", subfamilia: "Dolichoderinae", region: "Regiones tropicales y subtropicales", habitat: "Zonas cálidas, vegetación y construcciones", dieta: "Omnívora (azúcares, aceites e insectos pequeños)" },
      { cientifico: "Iridomyrmex purpureus", comun: "Hormiga carnicera púrpura", subfamilia: "Dolichoderinae", region: "Australia", habitat: "Eucaliptales, matorrales y suelos despejados", dieta: "Omnívora (artrópodos, néctar y carroña)" },
      { cientifico: "Azteca chartifex", comun: "Hormiga de cartón amazónica", subfamilia: "Dolichoderinae", region: "Amazonía y Sudamérica tropical", habitat: "Copas de árboles y nidos de cartón", dieta: "Omnívora (melaza de escamas, néctar e insectos)" },
      { cientifico: "Solenopsis gayi", comun: "Hormiga colorada nativa de Chile", subfamilia: "Myrmicinae", region: "Norte Chico a Centro-Sur de Chile", habitat: "Suelos arenosos o pedregosos, bajo piedras", dieta: "Omnívora (insectos, semillas y restos orgánicos)" },
      { cientifico: "Solenopsis invicta", comun: "Hormiga de fuego roja importada", subfamilia: "Myrmicinae", region: "Sudamérica y regiones introducidas", habitat: "Pastizales, riberas y suelos soleados", dieta: "Omnívora (invertebrados, semillas y pequeños vertebrados)" },
      { cientifico: "Solenopsis geminata", comun: "Hormiga de fuego tropical", subfamilia: "Myrmicinae", region: "América tropical y subtropical", habitat: "Zonas abiertas, cultivos y bordes de caminos", dieta: "Omnívora (semillas, néctar e insectos)" },
      { cientifico: "Solenopsis molesta", comun: "Hormiga ladrona", subfamilia: "Myrmicinae", region: "Norteamérica", habitat: "Suelos húmedos, bajo piedras y madera", dieta: "Omnívora / carroñera (crías de otras hormigas e insectos)" },
      { cientifico: "Pogonomyrmex vermiculatus", comun: "Hormiga cosechadora del norte de Chile", subfamilia: "Myrmicinae", region: "Norte Grande y Norte Chico de Chile", habitat: "Zonas áridas, desérticas y estepas", dieta: "Granívora y omnívora (semillas e insectos)" },
      { cientifico: "Pogonomyrmex barbatus", comun: "Hormiga cosechadora roja", subfamilia: "Myrmicinae", region: "Suroeste de Norteamérica", habitat: "Praderas áridas y matorrales desérticos", dieta: "Granívora (semillas e insectos ocasionales)" },
      { cientifico: "Pogonomyrmex badius", comun: "Hormiga cosechadora de Florida", subfamilia: "Myrmicinae", region: "Sureste de Norteamérica", habitat: "Suelos arenosos y bosques de pino abiertos", dieta: "Granívora y omnívora (semillas e invertebrados)" },
      { cientifico: "Pheidole obtusospinosa", comun: "Hormiga cabezona chilena", subfamilia: "Myrmicinae", region: "Zona Norte y Centro de Chile", habitat: "Suelos secos, matorrales y bordes de senderos", dieta: "Omnívora / granívora (semillas y pequeños artrópodos)" },
      { cientifico: "Pheidole pallidula", comun: "Hormiga cabezona mediterránea", subfamilia: "Myrmicinae", region: "Cuenca del Mediterráneo", habitat: "Matorrales secos, suelos pedregosos y muros", dieta: "Omnívora / granívora (semillas e insectos)" },
      { cientifico: "Pheidole megacephala", comun: "Hormiga cabezona grande", subfamilia: "Myrmicinae", region: "Cosmopolita tropical/subtropical", habitat: "Zonas abiertas, jardines y bordes de selva", dieta: "Omnívora (invertebrados y exudados dulces)" },
      { cientifico: "Messor barbarus", comun: "Hormiga cosechadora ibérica", subfamilia: "Myrmicinae", region: "Europa mediterránea y norte de África", habitat: "Campos secos, pastizales y laderas soleadas", dieta: "Granívora (semillas de gramíneas y herbáceas)" },
      { cientifico: "Messor structor", comun: "Hormiga cosechadora de estepa", subfamilia: "Myrmicinae", region: "Europa oriental y Asia", habitat: "Estepas, praderas y suelos arcillosos", dieta: "Granívora (semillas y restos orgánicos)" },
      { cientifico: "Atta cephalotes", comun: "Hormiga cortadora de hojas", subfamilia: "Myrmicinae", region: "América Central y Sudamérica tropical", habitat: "Bosques tropicales y bordes de selva", dieta: "Fungívora (cultiva hongos con fragmentos vegetales)" },
      { cientifico: "Atta sexdens", comun: "Hormiga podadora sudamericana", subfamilia: "Myrmicinae", region: "Sudamérica", habitat: "Bosques tropicales, sabanas y zonas intervenidas", dieta: "Fungívora (hongos cultivados sobre hojas y flores)" },
      { cientifico: "Acromyrmex lobicornis", comun: "Hormiga cortadora de pastos y arbustos", subfamilia: "Myrmicinae", region: "Cono Sur de Sudamérica", habitat: "Estepas, matorrales y suelos secos", dieta: "Fungívora (cultiva hongos con hojas y tallos tiernos)" },
      { cientifico: "Acromyrmex striatus", comun: "Hormiga negra cortadora", subfamilia: "Myrmicinae", region: "Cono Sur de Sudamérica", habitat: "Praderas, dunas y suelos abiertos", dieta: "Fungívora (hongos alimentados con restos vegetales)" },
      { cientifico: "Myrmica rubra", comun: "Hormiga roja europea", subfamilia: "Myrmicinae", region: "Europa y Asia templada", habitat: "Praderas húmedas, bosques y riberas", dieta: "Omnívora (pequeños invertebrados, néctar y melaza)" },
      { cientifico: "Myrmica ruginodis", comun: "Hormiga roja de bosque", subfamilia: "Myrmicinae", region: "Europa y Asia", habitat: "Bosques húmedos, musgo y madera en descomposición", dieta: "Omnívora (artrópodos y melaza)" },
      { cientifico: "Tetramorium immigrans", comun: "Hormiga de pavimento inmigrante", subfamilia: "Myrmicinae", region: "Europa y Norteamérica", habitat: "Suelos abiertos, bordes de caminos y zonas urbanas", dieta: "Omnívora (semillas, insectos y carroña)" },
      { cientifico: "Tetramorium bicarinatum", comun: "Hormiga de Guinea", subfamilia: "Myrmicinae", region: "Regiones tropicales y templadas cálidas", habitat: "Vegetación baja, suelos y entornos urbanos", dieta: "Omnívora (néctar, semillas e invertebrados)" },
      { cientifico: "Crematogaster scutellaris", comun: "Hormiga acróbata de cabeza roja", subfamilia: "Myrmicinae", region: "Europa mediterránea y norte de África", habitat: "Árboles, corchos, troncos y muros soleados", dieta: "Omnívora (melaza de pulgones, néctar e insectos)" },
      { cientifico: "Crematogaster lineolata", comun: "Hormiga acróbata norteamericana", subfamilia: "Myrmicinae", region: "Norteamérica", habitat: "Bosques, troncos caídos y bajo cortezas", dieta: "Omnívora (artrópodos y exudados dulces)" },
      { cientifico: "Cephalotes atratus", comun: "Hormiga tortuga arborícola", subfamilia: "Myrmicinae", region: "Sudamérica tropical", habitat: "Dosel de bosques tropicales y troncos", dieta: "Omnívora (polen, excrementos de aves, néctar e insectos)" },
      { cientifico: "Monomorium pharaonis", comun: "Hormiga faraón", subfamilia: "Myrmicinae", region: "Cosmopolita", habitat: "Ambientes cálidos, interiores y zonas urbanas", dieta: "Omnívora (alimentos azucarados, proteicos e insectos)" },
      { cientifico: "Aphaenogaster senilis", comun: "Hormiga de bosque mediterráneo", subfamilia: "Myrmicinae", region: "Península ibérica y norte de África", habitat: "Bosques abiertos, matorrales y suelos con piedras", dieta: "Omnívora (insectos, semillas y carroña)" },
      { cientifico: "Brachymyrmex patagonicus", comun: "Hormiga diminuta patagónica", subfamilia: "Formicinae", region: "Centro a Sur de Chile y Patagonia", habitat: "Hojarasca, bajo piedras y zonas húmedas", dieta: "Omnívora (melaza y microinvertebrados)" },
      { cientifico: "Myrmelachista chilensis", comun: "Hormiga de madera nativa de Chile", subfamilia: "Formicinae", region: "Centro y Sur de Chile", habitat: "Ramas secas, arbustos y árboles nativos", dieta: "Omnívora (secreciones dulces e insectos pequeños)" },
      { cientifico: "Lasiophanes picinus", comun: "Hormiga de bosque austral", subfamilia: "Formicinae", region: "Sur de Chile y Patagonia", habitat: "Bosques subantárticos, troncos y hojarasca", dieta: "Omnívora (pequeños artrópodos y exudados)" },
      { cientifico: "Lasiophanes valdiviensis", comun: "Hormiga valdiviana de suelo y bosque", subfamilia: "Formicinae", region: "Sur de Chile", habitat: "Bosques templados lluviosos y suelos húmedos", dieta: "Omnívora (microinvertebrados y restos orgánicos)" },
      { cientifico: "Lasius niger", comun: "Hormiga negra de jardín", subfamilia: "Formicinae", region: "Europa y Asia templada", habitat: "Jardines, praderas, suelos y bajo piedras", dieta: "Omnívora (melaza de pulgones, néctar e insectos)" },
      { cientifico: "Lasius flavus", comun: "Hormiga amarilla subterránea", subfamilia: "Formicinae", region: "Europa y Asia", habitat: "Praderas, pastizales y suelos con raíces", dieta: "Trofobiótica / omnívora (melaza de pulgones de raíz)" },
      { cientifico: "Lasius fuliginosus", comun: "Hormiga de cartón brillante", subfamilia: "Formicinae", region: "Europa y Asia templada", habitat: "Bosques caducifolios y árboles viejos", dieta: "Omnívora (melaza e insectos)" },
      { cientifico: "Formica rufa", comun: "Hormiga roja de los bosques", subfamilia: "Formicinae", region: "Europa", habitat: "Bosques de coníferas y mixtos con montículos de acículas", dieta: "Omnívora (melaza de pulgones e insectos)" },
      { cientifico: "Formica pratensis", comun: "Hormiga de pradera", subfamilia: "Formicinae", region: "Europa y Asia occidental", habitat: "Bordes de bosques, praderas y laderas soleadas", dieta: "Omnívora (artrópodos y melaza)" },
      { cientifico: "Formica polyctena", comun: "Hormiga de montículo forestal", subfamilia: "Formicinae", region: "Europa central y septentrional", habitat: "Bosques templados y boreales", dieta: "Omnívora (insectos forestales y melaza)" },
      { cientifico: "Formica sanguinea", comun: "Hormiga esclavista sanguínea", subfamilia: "Formicinae", region: "Europa y Asia", habitat: "Bosques claros, brezales y bordes arenosos", dieta: "Omnívora / depredadora (insectos y crías de otras Formica)" },
      { cientifico: "Cataglyphis bicolor", comun: "Hormiga del desierto de dos colores", subfamilia: "Formicinae", region: "Norte de África y Medio Oriente", habitat: "Desiertos, estepas y suelos muy calurosos", dieta: "Carroñera e insectívora (artrópodos muertos por calor)" },
      { cientifico: "Cataglyphis cursor", comun: "Hormiga corredora del calor", subfamilia: "Formicinae", region: "Sur de Europa", habitat: "Suelos secos, arenosos y soleados", dieta: "Carroñera e insectívora (pequeños insectos)" },
      { cientifico: "Polyrhachis dives", comun: "Hormiga tejedora de seda asiática", subfamilia: "Formicinae", region: "Asia oriental y sudeste asiático", habitat: "Arbustos, bosques y zonas agrícolas", dieta: "Omnívora (néctar, melaza e insectos)" },
      { cientifico: "Oecophylla smaragdina", comun: "Hormiga tejedora verde", subfamilia: "Formicinae", region: "Asia tropical y Australia", habitat: "Árboles tropicales (nidos hechos con hojas unidas con seda)", dieta: "Depredadora y omnívora (artrópodos, néctar y melaza)" },
      { cientifico: "Prenolepis imparis", comun: "Hormiga de invierno", subfamilia: "Formicinae", region: "Norteamérica", habitat: "Bosques templados y suelos frescos", dieta: "Omnívora (néctar floral, melaza e insectos)" },
      { cientifico: "Paratrechina longicornis", comun: "Hormiga loca", subfamilia: "Formicinae", region: "Cosmopolita tropical/subtropical", habitat: "Entornos urbanos, jardines y zonas cálidas", dieta: "Omnívora (azúcares, insectos y carroña)" },
      { cientifico: "Nylanderia fulva", comun: "Hormiga loca leonada", subfamilia: "Formicinae", region: "Sudamérica y regiones introducidas", habitat: "Zonas cálidas, matorrales y espacios habitados", dieta: "Omnívora (néctar, melaza e invertebrados)" },
      { cientifico: "Ectatomma muticum", comun: "Hormiga ponerina nativa de Chile", subfamilia: "Ectatomminae", region: "Zona Central y Sur de Chile", habitat: "Suelos húmedos, hojarasca y bosques", dieta: "Depredadora / omnívora (pequeños artrópodos)" },
      { cientifico: "Ectatomma tuberculatum", comun: "Hormiga tuberculada", subfamilia: "Ectatomminae", region: "América tropical", habitat: "Bosques secundarios, cultivos y suelos", dieta: "Depredadora y omnívora (insectos y néctar extrafloral)" },
      { cientifico: "Ectatomma ruidum", comun: "Hormiga ponerina ruidosa", subfamilia: "Ectatomminae", region: "América tropical", habitat: "Suelos abiertos, cafetales y bordes de bosque", dieta: "Depredadora e insectívora (pequeños invertebrados)" },
      { cientifico: "Gnamptogenys striatula", comun: "Hormiga estriada de suelo", subfamilia: "Ectatomminae", region: "Sudamérica", habitat: "Hojarasca, suelos forestales y bajo troncos", dieta: "Depredadora especializada (artrópodos de suelo)" },
      { cientifico: "Odontomachus bauri", comun: "Hormiga mandíbula trampa", subfamilia: "Ponerinae", region: "América tropical", habitat: "Bosques húmedos, jardines y hojarasca", dieta: "Depredadora y omnívora (insectos y néctar)" },
      { cientifico: "Odontomachus haematodus", comun: "Hormiga de mandíbulas resorte", subfamilia: "Ponerinae", region: "Sudamérica tropical", habitat: "Bosques, suelos húmedos y madera podrida", dieta: "Depredadora (pequeños artrópodos)" },
      { cientifico: "Pachycondyla harpax", comun: "Hormiga ponerina de suelo", subfamilia: "Ponerinae", region: "América", habitat: "Suelos húmedos, bosques y bajo piedras", dieta: "Depredadora (invertebrados de suelo)" },
      { cientifico: "Neoponera villosa", comun: "Hormiga gigante de aguijón", subfamilia: "Ponerinae", region: "América tropical y subtropical", habitat: "Árboles, troncos huecos y bosques", dieta: "Depredadora y omnívora (insectos y néctar)" },
      { cientifico: "Dinoponera gigantea", comun: "Hormiga gigante amazónica", subfamilia: "Ponerinae", region: "Cuenca amazónica", habitat: "Suelos de selva tropical y hojarasca", dieta: "Depredadora y carroñera (grandes insectos y frutos caídos)" },
      { cientifico: "Harpegnathos saltator", comun: "Hormiga saltadora de la India", subfamilia: "Ponerinae", region: "Sur de la India", habitat: "Bosques secos y suelos pedregosos", dieta: "Depredadora (grillos, termitas y otros artrópodos)" },
      { cientifico: "Platythyrea punctata", comun: "Hormiga ponerina esbelta", subfamilia: "Ponerinae", region: "América tropical", habitat: "Bosques y hojarasca", dieta: "Depredadora (pequeños artrópodos)" },
      { cientifico: "Anochetus emarginatus", comun: "Hormiga mandíbula trampa pequeña", subfamilia: "Ponerinae", region: "América tropical", habitat: "Hojarasca y suelos boscosos", dieta: "Depredadora (pequeños invertebrados)" },
      { cientifico: "Eciton burchellii", comun: "Hormiga legionaria cebra", subfamilia: "Dorylinae", region: "América Central y Sudamérica tropical", habitat: "Selva tropical (colonias nómadas)", dieta: "Depredadora en grupo (artrópodos y pequeños vertebrados)" },
      { cientifico: "Eciton hamatum", comun: "Hormiga legionaria de gancho", subfamilia: "Dorylinae", region: "América tropical", habitat: "Bosques tropicales húmedos", dieta: "Depredadora (principalmente crías de otras hormigas y avispas)" },
      { cientifico: "Labidus coecus", comun: "Hormiga legionaria subterránea", subfamilia: "Dorylinae", region: "América", habitat: "Suelos, hojarasca y túneles subterráneos", dieta: "Depredadora y omnívora (invertebrados de suelo)" },
      { cientifico: "Dorylus molestus", comun: "Hormiga legionaria africana (siafu)", subfamilia: "Dorylinae", region: "África oriental y central", habitat: "Bosques, sabanas y suelos húmedos", dieta: "Depredadora (invertebrados y pequeños animales)" },
      { cientifico: "Neivamyrmex nigrescens", comun: "Hormiga legionaria negra norteamericana", subfamilia: "Dorylinae", region: "Norteamérica", habitat: "Suelos, bajo piedras y bosques", dieta: "Depredadora (otras hormigas e invertebrados)" },
      { cientifico: "Pseudomyrmex gracilis", comun: "Hormiga esbelta arborícola", subfamilia: "Pseudomyrmecinae", region: "América tropical y subtropical", habitat: "Árboles, arbustos y vegetación alta", dieta: "Omnívora (néctar, melaza e insectos)" },
      { cientifico: "Pseudomyrmex ferrugineus", comun: "Hormiga de la acacia con espinas", subfamilia: "Pseudomyrmecinae", region: "América Central y México", habitat: "Árboles de acacia con espinas huecas", dieta: "Omnívora (cuerpos de Belt, néctar extrafloral e insectos)" },
      { cientifico: "Tetraponera rufonigra", comun: "Hormiga arborícola bicolora asiática", subfamilia: "Pseudomyrmecinae", region: "Sudeste Asiático y sur de Asia", habitat: "Árboles, bambú y bosques", dieta: "Depredadora y omnívora (insectos y néctar)" },
      { cientifico: "Amblyopone australis", comun: "Hormiga vampiro australiana", subfamilia: "Amblyoponinae", region: "Australia", habitat: "Bosques húmedos, troncos podridos y hojarasca", dieta: "Depredadora especializada (ciempiés y artrópodos de suelo)" },
      { cientifico: "Stigmatomma pallipes", comun: "Hormiga de suelo pálida", subfamilia: "Amblyoponinae", region: "Norteamérica", habitat: "Suelos húmedos y madera en descomposición", dieta: "Depredadora (artrópodos subterráneos)" },
      { cientifico: "Mystrium mysticum", comun: "Hormiga de mandíbulas chasqueantes", subfamilia: "Amblyoponinae", region: "Madagascar", habitat: "Bosques húmedos y madera podrida", dieta: "Depredadora (artrópodos de suelo)" },
      { cientifico: "Proceratium croceum", comun: "Hormiga criptobiótica de huevos", subfamilia: "Proceratiinae", region: "Norteamérica", habitat: "Hojarasca profunda y troncos descompuestos", dieta: "Depredadora especializada (huevos de arañas y artrópodos)" },
      { cientifico: "Discothyrea testacea", comun: "Hormiga diminuta depredadora de huevos", subfamilia: "Proceratiinae", region: "Norteamérica", habitat: "Hojarasca y suelos forestales", dieta: "Depredadora especializada (huevos de artrópodos)" },
      { cientifico: "Paraponera clavata", comun: "Hormiga bala", subfamilia: "Paraponerinae", region: "América Central y Sudamérica tropical", habitat: "Base de árboles en selvas húmedas", dieta: "Omnívora (néctar extrafloral, savia e insectos)" },
      { cientifico: "Cerapachys augustae", comun: "Hormiga depredadora de hormigas", subfamilia: "Dorylinae", region: "América", habitat: "Suelos y hojarasca", dieta: "Depredadora (otras hormigas y sus crías)" },
      { cientifico: "Carebara diversa", comun: "Hormiga merodeadora con súper soldados", subfamilia: "Myrmicinae", region: "Asia tropical y sudeste asiático", habitat: "Bosques tropicales y suelos húmedos", dieta: "Omnívora (artrópodos, carroña y restos orgánicos)" },
      { cientifico: "Cephalotes varians", comun: "Hormiga tortuga de mangle", subfamilia: "Myrmicinae", region: "Caribe y Florida", habitat: "Bosques de mangle y ramas huecas", dieta: "Omnívora (polen, néctar y pequeños artrópodos)" },
      { cientifico: "Myrmecocystus mexicanus", comun: "Hormiga mielera mexicana", subfamilia: "Formicinae", region: "México y suroeste de Norteamérica", habitat: "Zonas áridas y matorrales secos", dieta: "Omnívora (néctar, mielaza e insectos)" },
      { cientifico: "Myrmecocystus mimicus", comun: "Hormiga mielera mimética", subfamilia: "Formicinae", region: "Suroeste de Norteamérica", habitat: "Desiertos y matorrales áridos", dieta: "Omnívora (néctar, insectos y carroña)" },
      { cientifico: "Melophorus bagoti", comun: "Hormiga mielera de las dunas australianas", subfamilia: "Formicinae", region: "Australia central", habitat: "Tierras áridas y matorrales calurosos", dieta: "Omnívora (semillas, insectos y néctar)" },
      { cientifico: "Notoncus ectatommoides", comun: "Hormiga australiana de suelo", subfamilia: "Formicinae", region: "Australia", habitat: "Bosques de eucalipto y suelos arenosos", dieta: "Omnívora (pequeños artrópodos y néctar)" },
      { cientifico: "Colobopsis truncata", comun: "Hormiga de cabeza truncada europea", subfamilia: "Formicinae", region: "Europa", habitat: "Ramas huecas de árboles y matorrales", dieta: "Omnívora (néctar, melaza e insectos)" },
      { cientifico: "Wasmannia auropunctata", comun: "Hormiga eléctrica o de fuego pequeña", subfamilia: "Myrmicinae", region: "Neotrópico y regiones introducidas", habitat: "Bosques, cultivos, jardines y suelos", dieta: "Omnívora (invertebrados y exudados dulces)" },
      { cientifico: "Cardiocondyla obscurior", comun: "Hormiga diminuta de troncos y tallos", subfamilia: "Myrmicinae", region: "Cosmopolita tropical/subtropical", habitat: "Tallos huecos, cortezas y vegetación", dieta: "Omnívora (pequeños artrópodos y néctar)" },
      { cientifico: "Strumigenys louisianae", comun: "Hormiga de mandíbulas largas de hojarasca", subfamilia: "Myrmicinae", region: "América", habitat: "Hojarasca húmeda y suelos de bosque", dieta: "Depredadora especializada (colémbolos y microartrópodos)" },
      { cientifico: "Trachymyrmex septentrionalis", comun: "Hormiga cultivadora de hongos norteña", subfamilia: "Myrmicinae", region: "Este de Norteamérica", habitat: "Suelos arenosos y bosques abiertos", dieta: "Fungívora (cultiva hongos con excrementos y restos vegetales)" }
    ];

    const buscador = document.getElementById("buscador");
    const filtroSubfamilia = document.getElementById("filtro-subfamilia");
    const filtroRegion = document.getElementById("filtro-region");
    const grilla = document.getElementById("grilla");
    const contador = document.getElementById("contador");

    function llenarFiltros() {
      const subfamilias = [...new Set(especies.map(e => e.subfamilia))].sort();
      const regiones = [...new Set(especies.map(e => e.region))].sort();

      subfamilias.forEach(sub => {
        const op = document.createElement("option");
        op.value = sub;
        op.textContent = sub;
        filtroSubfamilia.appendChild(op);
      });

      regiones.forEach(reg => {
        const op = document.createElement("option");
        op.value = reg;
        op.textContent = reg;
        filtroRegion.appendChild(op);
      });
    }

    function renderizar() {
      const texto = buscador.value.trim().toLowerCase();
      const subSel = filtroSubfamilia.value;
      const regSel = filtroRegion.value;

      const filtradas = especies.filter(e => {
        const coincideTexto =
          !texto ||
          e.cientifico.toLowerCase().includes(texto) ||
          e.comun.toLowerCase().includes(texto) ||
          e.region.toLowerCase().includes(texto) ||
          e.habitat.toLowerCase().includes(texto) ||
          e.dieta.toLowerCase().includes(texto);

        const coincideSub = !subSel || e.subfamilia === subSel;
        const coincideReg = !regSel || e.region === regSel;

        return coincideTexto && coincideSub && coincideReg;
      });

      contador.textContent = `Mostrando ${filtradas.length} de ${especies.length} especies`;

      if (filtradas.length === 0) {
        grilla.innerHTML = `<p class="dato">No se encontraron especies con ese filtro.</p>`;
        return;
      }

      grilla.innerHTML = filtradas.map(e => `
        <article class="ficha">
          <p class="cientifico">${e.cientifico}</p>
          <p class="comun">${e.comun}</p>
          <p class="dato"><strong>Región:</strong> ${e.region}</p>
          <p class="dato"><strong>Hábitat:</strong> ${e.habitat}</p>
          <p class="dato"><strong>Dieta:</strong> ${e.dieta}</p>
          <span class="badge">${e.subfamilia}</span>
        </article>
      `).join("");
    }

    buscador.addEventListener("input", renderizar);
    filtroSubfamilia.addEventListener("change", renderizar);
    filtroRegion.addEventListener("change", renderizar);

    llenarFiltros();
    renderizar();
  </script>
</body>
</html>