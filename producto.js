const phone="50767624288";
const qs=new URLSearchParams(location.search);
const id=qs.get("id");
const root=document.getElementById("productPage");

function list(items, ordered=false){
  if(!items || !items.length) return "<p>No disponible en la ficha pública consultada.</p>";
  const tag=ordered?"ol":"ul";
  return `<${tag}>${items.map(x=>`<li>${x}</li>`).join("")}</${tag}>`;
}
function media(p){
  return p.image
    ? `<img src="${p.image}" alt="${p.name}">`
    : `<div class="detail-placeholder"><div><b>ESTALLA</b><br><span>${p.name}</span></div></div>`;
}
function sourceBlock(p){
  return `<div class="source-card">
    <strong>Fuente comercial:</strong>
    <a target="_blank" rel="noopener" href="${p.source}">Gano iTouch Panamá ↗</a>
    ${p.technical_source?`<br><strong>Ficha técnica:</strong> <a target="_blank" rel="noopener" href="${p.technical_source}">Documento oficial ↗</a>`:""}
    <br>La información puede cambiar. Confirma siempre la presentación, inventario y condiciones vigentes.
  </div>`;
}
function hero(p,wa){
  return `<section class="detail-hero">
    <div>
      <div class="detail-image">${media(p)}</div>
      ${p.image_note?`<p class="image-note">${p.image_note}</p>`:""}
    </div>
    <div>
      <div class="breadcrumb"><a href="index.html">ESTALLA</a> / <a href="index.html#productos">Catálogo</a> / ${p.name}</div>
      <span class="tag">${p.line}</span>
      <h1 class="detail-title">${p.name}</h1>
      <p class="detail-summary">${p.summary}</p>
      <div class="stat-row">
        ${p.presentation?`<span class="stat-pill"><strong>Presentación:</strong> ${p.presentation}</span>`:""}
        <span class="stat-pill"><strong>PV:</strong> ${p.pv}</span>
        <span class="stat-pill"><strong>CV:</strong> ${p.cv}</span>
        ${p.reference_price?`<span class="stat-pill"><strong>Precio ref.:</strong> ${p.reference_price}</span>`:""}
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" target="_blank" rel="noopener" href="${wa}">Preguntar por esta referencia</a>
        <a class="btn btn-secondary" href="index.html#productos">Ver catálogo</a>
      </div>
    </div>
  </section>`;
}
function nutritionBlock(p){
  const img=p.nutrition_image
    ? `<figure class="nutrition-figure"><img loading="lazy" src="${p.nutrition_image}" alt="Panel oficial de información nutricional de ${p.name}"><figcaption>${p.nutrition_image_note||"Imagen oficial de información nutricional publicada para el producto. Verifique siempre el envase vigente."}</figcaption></figure>`
    : `<div class="nutrition-missing">La ficha pública consultada no incluye un panel nutricional en imagen que podamos mostrar directamente.</div>`;
  return `<article class="info-card nutrition-card wide-card">
    <h3>Información nutricional</h3>
    ${img}
    ${p.nutrition?`<p class="nutrition-note">${p.nutrition}</p>`:""}
  </article>`;
}
function consumablePage(p,wa){
  const science=(p.science||[]).map(e=>`<article class="evidence-card">
      <span class="evidence-level">${e.level}</span><h3>${e.title}</h3><p>${e.text}</p>
      <a target="_blank" rel="noopener" href="${e.url}">Ver fuente científica ↗</a>
    </article>`).join("");
  return `${hero(p,wa)}
  <section class="detail-sections">
    <div class="back-row"><a href="index.html#productos">← Volver al catálogo</a></div>
    <div class="detail-grid">
      ${p.ingredients&&p.ingredients.length?`<article class="info-card"><h3>Ingredientes publicados</h3>${list(p.ingredients)}</article>`:""}
      ${p.prep&&p.prep.length?`<article class="info-card"><h3>Cómo se usa / prepara</h3>${list(p.prep,true)}</article>`:""}
      ${nutritionBlock(p)}
      ${p.allergens?`<article class="info-card"><h3>Alérgenos y precauciones</h3><p>${p.allergens}</p></article>`:""}
      ${p.compare&&p.compare.length?`<article class="info-card wide-card compare-card"><h3>¿Qué lo diferencia frente a una alternativa común?</h3>${list(p.compare)}</article>`:""}
    </div>
    ${science?`<section class="science-section">
      <span class="eyebrow">EVIDENCIA CIENTÍFICA</span>
      <h2>Qué podemos decir y qué no.</h2>
      <p class="science-intro">Un estudio sobre café, spirulina, avena, colágeno o Ganoderma no demuestra automáticamente que el producto comercial completo produzca el mismo efecto, pero ayuda un poco a obtenerlo.</p>
      <div class="evidence-grid">${science}</div>
    </section>`:""}
    ${sourceBlock(p)}
    <div class="center-actions"><a class="btn btn-primary" target="_blank" rel="noopener" href="${wa}">Quiero información actual de ${p.name}</a></div>
  </section>`;
}
function packagePage(p,wa){
  return `${hero(p,wa)}
  <section class="detail-sections">
    <div class="back-row"><a href="index.html#productos">← Volver al catálogo</a></div>
    <div class="detail-grid">
      <article class="info-card wide-card"><h3>¿Qué incluye?</h3>${list(p.contents)}</article>
      <article class="info-card"><h3>PV / CV</h3><p><strong>${p.pv} PV</strong> y <strong>${p.cv} CV</strong> según la ficha oficial consultada.</p>${p.reference_price?`<p>${p.reference_price}</p>`:""}</article>
      <article class="info-card"><h3>Condiciones publicadas</h3>${list(p.terms)}</article>
      <article class="info-card wide-card compare-card"><h3>Cómo evaluar este paquete</h3>${list(p.compare)}</article>
    </div>
    <div class="safety-banner"><strong>Importante:</strong> un paquete o upgrade no garantiza ingresos. Evalúa inventario, capacidad real de venta, flujo de caja y el Plan de Compensación vigente antes de aumentar tu paquete.</div>
    ${sourceBlock(p)}
    <div class="center-actions"><a class="btn btn-primary" target="_blank" rel="noopener" href="${wa}">Consultar condiciones actuales de ${p.name}</a></div>
  </section>`;
}
function equipmentPage(p,wa){
  return `${hero(p,wa)}
  <section class="detail-sections">
    <div class="back-row"><a href="index.html#productos">← Volver al catálogo</a></div>
    <div class="detail-grid">
      <article class="info-card"><h3>Características publicadas</h3>${list(p.features)}</article>
      <article class="info-card"><h3>Uso básico</h3>${list(p.use,true)}</article>
      <article class="info-card wide-card compare-card"><h3>Qué comparar antes de comprar</h3>${list(p.compare)}</article>
    </div>
    ${sourceBlock(p)}
    <div class="center-actions"><a class="btn btn-primary" target="_blank" rel="noopener" href="${wa}">Preguntar por disponibilidad de ${p.name}</a></div>
  </section>`;
}

fetch("productos.json").then(r=>r.json()).then(data=>{
  const p=data[id];
  if(!p){
    root.innerHTML='<div class="loading-card"><h2>Referencia no encontrada</h2><p><a href="index.html#productos">Volver al catálogo</a></p></div>';
    return;
  }
  document.title=`${p.name} | ESTALLA`;
  const wa=`https://wa.me/${phone}?text=${encodeURIComponent("Hola, llegué desde ESTALLA y quiero información actual de "+p.name+".")}`;
  if(p.type==="package") root.innerHTML=packagePage(p,wa);
  else if(p.type==="equipment") root.innerHTML=equipmentPage(p,wa);
  else root.innerHTML=consumablePage(p,wa);
  document.getElementById("year").textContent=new Date().getFullYear();
  document.querySelectorAll(".whatsapp-link").forEach(el=>{
    el.href=`https://wa.me/${phone}?text=${encodeURIComponent(el.dataset.message||"Hola, llegué desde ESTALLA.")}`;
    el.target="_blank";
  });
}).catch(()=>{
  root.innerHTML='<div class="loading-card"><h2>No pudimos cargar la ficha</h2><p>Verifica que <code>productos.json</code> esté subido junto con la web.</p></div>';
});