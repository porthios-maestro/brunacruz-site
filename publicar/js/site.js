(function () {
  const D = window.CARDAPIO;
  const loja = D.loja;
  const IC = {
    natal: '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6l-5.3 2.8 1.2-6-4.5-4.1 6-.7Z"/>',
    paes: '<path d="M4 13.5a8 6.5 0 0 1 16 0V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18Z"/><path d="m9 10 1 3M13.5 9.5l1 3"/>',
    'paes-doces': '<path d="M3 15c1.5-6 16.5-6 18 0-1.8 1.2-3.6 1.2-5 0-1.3 1.8-4.7 1.8-6 0-1.4 1.2-3.2 1.2-5 0Z"/><path d="M9 11.5 10 15M15 11.5 14 15"/>',
    salgados: '<path d="M12 3c3.2 4.2 7 8 7 12a7 5.5 0 0 1-14 0c0-4 3.8-7.8 7-12Z"/><path d="M8.5 15.5c1 1.2 2.2 1.6 3.5 1.6"/>',
    lanches: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z"/><path d="M16 10.5h1.5a2.3 2.3 0 0 1 0 4.6H16M8.5 3.5c0 1.5 1 1.5 1 3M12 3.5c0 1.5 1 1.5 1 3"/>',
    doces: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.8"/><path d="M7.5 8.5l1 .6M15.5 7.5l-.6 1M16.5 14.5l-1-.4M8.5 15.8l.8-.8"/>',
    sobremesas: '<path d="M5.5 19 7.5 10h9l2 9Z"/><path d="M7.5 10c1-2.6 8-2.6 9 0M4 19h16"/>',
    bolos: '<path d="M4 18 20 10.5V18Z"/><path d="M4 18h16v2.5H4ZM12 14.2v3.8"/>',
    'bolos-festa': '<path d="M5 20h14v-6H5ZM7 14v-4h10v4M12 10V7.5"/><circle cx="12" cy="5.5" r="1.6"/>',
    festas: '<path d="M12 3a5 6 0 0 1 0 12 5 6 0 0 1 0-12Z"/><path d="m11 15-.6 1.6h3.2L13 15M12 16.6c0 2-2 2.2-2 4.4"/>',
  };
  const icone = (id) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[id] || IC.paes}</svg>`;
  const CATS = [
    { id: 'natal',       nome: 'Natal',                 f: 'var(--verde-3)',  t: 'var(--verde-forte)' },
    { id: 'paes',        nome: 'Pães',                  f: 'var(--creme-2)',  t: '#9A7424' },
    { id: 'paes-doces',  nome: 'Pães doces e roscas',   f: '#FDEDE9',         t: 'var(--coral-forte)' },
    { id: 'salgados',    nome: 'Salgados',              f: '#FDEDE9',         t: 'var(--coral-forte)' },
    { id: 'lanches',     nome: 'Lanches e cafeteria',   f: '#EEF1F3',         t: 'var(--grafite-2)' },
    { id: 'doces',       nome: 'Doces',                 f: 'var(--rosa-3)',   t: '#C2566E' },
    { id: 'sobremesas',  nome: 'Sobremesas e tortas',   f: 'var(--rosa-3)',   t: '#C2566E' },
    { id: 'bolos',       nome: 'Bolos',                 f: 'var(--verde-3)',  t: 'var(--verde-forte)' },
    { id: 'bolos-festa', nome: 'Bolos de festa',        f: 'var(--verde-3)',  t: 'var(--verde-forte)', encomenda: true, prefixo: 'Bolo ',
      nota: 'Sob encomenda, com 24 h de antecedência. Preço por kg; conte 100 g por pessoa. Ao adicionar, você escolhe massa, decoração e escrita.' },
    { id: 'festas',      nome: 'Para festas',           f: 'var(--creme-2)',  t: '#9A7424', encomenda: true,
      nota: 'Sob encomenda, com 24 h de antecedência. Centos a partir de 50 unidades, até 4 sabores (mínimo 25 de cada).' },
  ];
  const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const zap = (msg) => 'https://wa.me/' + loja.whatsapp + '?text=' + encodeURIComponent(msg);
  const sem = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MAIS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  const $ = (id) => document.getElementById(id);

  // horário de um dia (Date ao meio-dia ou "aaaa-mm-dd"): a exceção de loja.json manda; null = fechado
  const EXP = loja.expediente || { semana: { abre: '06:30', fecha: '19:30' }, domingo: { abre: '07:00', fecha: '12:00' } };
  const EXC = loja.excecoes || {};
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const expedienteDo = (data) => data in EXC ? EXC[data] : new Date(data + 'T12:00:00').getDay() === 0 ? EXP.domingo : EXP.semana;
  const minutos = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
  const horaCurta = (h) => { const [a, b] = h.split(':').map(Number); return a + 'h' + (b ? String(b).padStart(2, '0') : ''); };
  const hojeMais = (d) => { const x = new Date(); x.setDate(x.getDate() + d); return iso(x); };
  document.querySelectorAll('[data-zap]').forEach(a => a.href = zap(a.dataset.zap));

  // endereços antigos da página única (brunacruz.com.br/#cardapio etc.) levam à página nova
  if (location.pathname === '/' && location.hash) {
    const h = location.hash;
    if (/^#(cardapio|cat-|natal)/.test(h)) location.replace('/cardapio/' + (h === '#cardapio' ? '' : h));
    else if (h === '#encomendas') location.replace('/encomendas/');
  }

  // topo: página atual em destaque e menu do celular
  const pag = location.pathname.split('/')[1] || '';
  document.querySelectorAll('header nav a, footer .paginas a').forEach(a => {
    if ((new URL(a.href).pathname.split('/')[1] || '') === pag && pag) a.setAttribute('aria-current', 'page');
  });
  {
    const topo = document.querySelector('header'), bm = $('botao-menu');
    if (bm) {
      bm.onclick = () => { const ab = topo.classList.toggle('menu-aberto'); bm.setAttribute('aria-expanded', ab); };
      topo.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => { topo.classList.remove('menu-aberto'); bm.setAttribute('aria-expanded', false); }));
    }
  }

  // aberto agora?
  {
    const el = document.getElementById('estado');
    if (el) {
      const agora = new Date(), e = expedienteDo(iso(agora)), m = agora.getHours() * 60 + agora.getMinutes();
      let txt;
      if (e && m >= minutos(e.abre) && m < minutos(e.fecha)) { el.classList.add('aberto'); txt = `Aberto agora · até as ${horaCurta(e.fecha)}`; }
      else if (e && m < minutos(e.abre)) txt = `Fechado agora · abre hoje às ${horaCurta(e.abre)}`;
      else {
        let n = 1;
        while (n < 14 && !expedienteDo(hojeMais(n))) n++;
        const dia = n === 1 ? 'amanhã' : new Date(hojeMais(n) + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long' });
        const prox = expedienteDo(hojeMais(n));
        txt = `${e ? 'Fechado agora' : 'Fechado hoje'}${prox ? ` · abre ${dia} às ${horaCurta(prox.abre)}` : ''}`;
      }
      el.querySelector('span').textContent = txt;
    }
  }

  // Natal: destaque enquanto houver itens na categoria
  const natal = D.itens.filter(i => i.c === 'natal');
  if (natal.length && $('natal')) {
    $('natal').hidden = false;
    document.querySelector('#natal .cartoes').innerHTML = natal.map(i =>
      `<div class="cartao"><b>${esc(i.n)}</b><span>${real.format(i.p)}</span><button class="pedir" type="button" data-add="${i.i}">${MAIS} Adicionar</button></div>`).join('');
  }

  // Cardápio (na página de encomendas, só as categorias de festa: data-cats)
  const grupos = $('grupos');
  const abas = $('abas');
  const so = grupos && grupos.dataset.cats ? grupos.dataset.cats.split(',') : null;
  const usadas = CATS.filter(c => (!so || so.includes(c.id)) && D.itens.some(i => i.c === c.id));
  if (abas) abas.innerHTML = usadas.map(c => {
    const n = D.itens.filter(i => i.c === c.id).length;
    return `<a href="#cat-${c.id}" data-cat="${c.id}" style="--cor-f:${c.f}"><span class="ic" style="color:${c.t}">${icone(c.id)}</span>${c.nome}<span class="n">${n}</span></a>`;
  }).join('');
  if (grupos) grupos.innerHTML = usadas.map(c => {
    const itens = D.itens.filter(i => i.c === c.id);
    const linhas = itens.map(i => {
      const nomeCompleto = (c.prefixo || '') + i.n;
      const un = i.u === 'kg' ? 'preço do kg' : i.u === 'L' ? 'preço do litro' : '';
      return `<li data-busca="${esc(sem(nomeCompleto + ' ' + c.nome))}">
        <span class="it"><span class="nome">${esc(i.n)}</span>${un ? `<span class="un">${un}</span>` : ''}</span>
        <span class="preco">${real.format(i.p)}</span>
        <button class="pedir" type="button" data-add="${i.i}" aria-label="Adicionar ${esc(nomeCompleto)}">${MAIS}</button></li>`;
    }).join('');
    return `<section class="grupo" id="cat-${c.id}" style="--cor-f:${c.f}">
      <div class="cab"><span class="ic" style="color:${c.t}">${icone(c.id)}</span><div><h3>${c.nome}</h3><small>${itens.length} ${itens.length === 1 ? 'item' : 'itens'}${c.encomenda ? ' · sob encomenda' : ''}</small></div></div>
      ${c.nota ? `<p class="nota">${c.nota}</p>` : ''}
      <ul class="lista">${linhas}</ul></section>`;
  }).join('');

  // Busca
  const busca = $('busca');
  if (busca && grupos) busca.addEventListener('input', () => {
    const q = sem(busca.value.trim());
    let algum = false;
    grupos.querySelectorAll('.grupo').forEach(g => {
      let n = 0;
      g.querySelectorAll('li').forEach(li => { const ok = !q || li.dataset.busca.includes(q); li.hidden = !ok; if (ok) n++; });
      g.hidden = n === 0; if (n) algum = true;
    });
    document.getElementById('vazio').style.display = algum ? 'none' : 'block';
  });

  // Categoria ativa conforme a rolagem
  const links = abas ? [...abas.querySelectorAll('a')] : [];
  if (abas && grupos) {
  const obsCat = new IntersectionObserver(ents => {
    ents.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => {
        const ativa = a.dataset.cat === e.target.id.slice(4);
        a.classList.toggle('ativa', ativa);
        if (ativa && getComputedStyle(abas).flexDirection === 'row') abas.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      });
    });
  }, { rootMargin: '-140px 0px -60% 0px' });
  grupos.querySelectorAll('.grupo').forEach(g => obsCat.observe(g));
  }

  // Onde estamos
  const end = `${loja.endereco} · ${loja.bairro}, ${loja.cidade} · CEP ${loja.cep}`;
  const ICI = {
    end: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
    hora: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    fone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
    insta: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.8" cy="7.2" r=".6" fill="currentColor"/>',
  };
  const lin = (ic, rot, html) => `<div class="lin"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICI[ic]}</svg></span><div><small>${rot}</small>${html}</div></div>`;
  let info = lin('end', 'Endereço', `<b>${esc(end)}</b>`);
  if (loja.horario && loja.horario.length) {
    const hoje = hojeMais(0), hojeDom = new Date().getDay() === 0, ate = hojeMais(14);
    const especiais = Object.keys(EXC).filter(d => d >= hoje && d <= ate).sort();
    info += lin('hora', 'Horário', `<table class="horario">${loja.horario.map(h => {
      const ehDom = /domingo/i.test(h.dias);
      return `<tr${ehDom === hojeDom && !(hoje in EXC) ? ' class="hoje"' : ''}><td>${esc(h.dias)}</td><td>${esc(h.horas)}</td></tr>`;
    }).join('')}${especiais.map(d => {
      const e = EXC[d], [, mes, dia] = d.split('-');
      return `<tr${d === hoje ? ' class="hoje"' : ''}><td>${dia === '01' ? '1º' : Number(dia)}/${mes}</td><td>${e ? `${horaCurta(e.abre)} às ${horaCurta(e.fecha)}` : 'Fechado'}</td></tr>`;
    }).join('')}</table>`);
  }
  info += lin('fone', 'Telefone e WhatsApp', `<b><a href="${zap('Olá! Vim pelo site da Bruna Cruz.')}" target="_blank" rel="noopener">${esc(loja.telefone)}</a></b>`);
  info += lin('mail', 'E-mail', `<b><a href="mailto:${esc(loja.email)}">${esc(loja.email)}</a></b>`);
  if (loja.instagram) {
    const u = loja.instagram.replace(/^@/, '');
    info += lin('insta', 'Instagram', `<b><a href="https://instagram.com/${encodeURIComponent(u)}" target="_blank" rel="noopener">@${esc(u)}</a></b>`);
  }
  if ($('dados-loja')) $('dados-loja').innerHTML = info;
  if ($('mapa')) $('mapa').innerHTML =
    `<iframe title="Mapa: ${esc(end)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
      src="https://maps.google.com/maps?q=${encodeURIComponent(loja.endereco + ', ' + loja.bairro + ', ' + loja.cidade)}&z=16&output=embed"></iframe>`;

  if ($('aviso')) $('aviso').textContent = `Preços do balcão em ${D.atualizado}; podem mudar sem aviso.`;
  if ($('aviso-precos')) $('aviso-precos').textContent = `Preços do balcão, conferidos em ${D.atualizado}. Toque no + para montar a sua encomenda.`;


  /* ================= Encomenda (sacola) ================= */
  const CHAVE = 'brunacruz-encomenda';
  const porId = new Map(D.itens.map(i => [i.i, i]));
  const catDe = Object.fromEntries(CATS.map(c => [c.id, c]));
  const nomeDe = (i) => (catDe[i.c]?.prefixo || '') + i.n;
  const tipoDe = (i) => i.c === 'bolos-festa' ? 'bolo' : (i.c === 'festas' && /^Cento/i.test(i.n)) ? 'cento' : 'simples';
  const kg = (q) => q.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' kg';
  const qtdTexto = (l) => l.u === 'kg' ? kg(l.q) : l.u === 'L' ? l.q.toLocaleString('pt-BR') + ' L' : l.q + ' un';

  let sacola = [];
  try { sacola = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { sacola = []; }
  // descarta itens que saíram do cardápio e atualiza preços
  sacola = sacola.filter(l => porId.has(l.id)).map(l => ({ ...l, p: porId.get(l.id).p }));
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch (e) {} };
  const valorLinha = (l) => l.tipo === 'cento' ? l.p * l.q / 100 : l.p * l.q;
  const total = () => sacola.reduce((s, l) => s + valorLinha(l), 0);
  const temEstimado = () => sacola.some(l => l.u === 'kg');

  const conta = document.getElementById('conta-sacola');
  function atualizarConta() {
    conta.textContent = sacola.length; conta.hidden = sacola.length === 0;
  }

  // aviso "adicionado"
  const aviso = document.getElementById('aviso-sacola');
  let tAviso;
  function avisar(t) {
    aviso.querySelector('span').textContent = t; aviso.classList.add('mostra');
    clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('mostra'), 3500);
  }
  document.getElementById('ver-sacola').onclick = () => { aviso.classList.remove('mostra'); abrirSacola(); };

  // ---------- escolher item ----------
  const dlgItem = document.getElementById('dlg-item');
  const formItem = document.getElementById('form-item');
  const corpoItem = document.getElementById('dlg-item-corpo');
  const erroItem = document.getElementById('dlg-item-erro');
  let itemAtual = null;

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const i = porId.get(Number(b.dataset.add)); if (!i) return;
    abrirItem(i);
  });

  function abrirItem(i, pre) {
    itemAtual = i; erroItem.textContent = '';
    const t = tipoDe(i);
    document.getElementById('dlg-item-titulo').textContent = nomeDe(i);
    if (t === 'bolo') {
      const op = (arr) => arr.map(v => `<option>${esc(v)}</option>`).join('');
      corpoItem.innerHTML = `
        <label class="campo"><span>Para quantas pessoas?</span><input name="pessoas" type="number" min="10" max="300" step="1" value="${pre && pre.pessoas || 20}" inputmode="numeric">
          <small>Contamos 100 g por pessoa. Mínimo de 1 kg.</small></label>
        <label class="campo"><span>Massa</span><select name="massa">${op(D.massas || [])}</select></label>
        <label class="campo"><span>Decoração</span><select name="decoracao"><option>Tradicional da casa</option>${op(D.decoracoes || [])}</select></label>
        <label class="campo"><span>Escrita no bolo</span><input name="escrita" maxlength="60" placeholder='Ex.: "Feliz aniversário, Ana!" ou deixe em branco'></label>
        <label class="campo"><span>Cores, tema ou personagem</span><textarea name="tema" maxlength="300" placeholder="opcional"></textarea></label>
        <div class="resumo-valor" id="valor-item"></div>`;
    } else if (t === 'cento') {
      corpoItem.innerHTML = `
        <p style="margin-top:0">Mínimo de 50 unidades, até 4 sabores, com pelo menos 25 de cada. Escreva os sabores que você quer: a gente confirma o que tem.</p>
        <div id="sabores"></div>
        <button class="link" type="button" id="mais-sabor">+ Outro sabor</button>
        <div style="height:16px"></div>
        <div class="resumo-valor" id="valor-item"></div>`;
      const caixa = corpoItem.querySelector('#sabores');
      const linhaSabor = () => {
        const d = document.createElement('div'); d.className = 'sabor';
        d.innerHTML = `<input name="sabor" maxlength="40" placeholder="Sabor (ex.: coxinha de frango)" aria-label="Sabor">
          <select name="qsabor" aria-label="Quantidade deste sabor">${[25, 50, 75, 100].map(n => `<option>${n}</option>`).join('')}</select>
          <button type="button" aria-label="Tirar este sabor">×</button>`;
        d.querySelector('button').onclick = () => { if (caixa.children.length > 1) { d.remove(); recalcular(); } };
        caixa.appendChild(d);
      };
      linhaSabor(); linhaSabor();
      corpoItem.querySelector('#mais-sabor').onclick = () => {
        if (caixa.children.length >= 4) { erroItem.textContent = 'No máximo 4 sabores por encomenda deste item.'; return; }
        linhaSabor(); recalcular();
      };
    } else {
      const ehKg = i.u === 'kg';
      corpoItem.innerHTML = `
        <label class="campo"><span>Quantidade${ehKg ? ' (em kg)' : ''}</span>
          <input name="qtd" type="number" min="${ehKg ? 0.5 : 1}" step="${ehKg ? 0.5 : 1}" value="${ehKg ? 1 : 1}" inputmode="decimal">
          ${ehKg ? '<small>Vendido por peso: o valor final depende do peso na balança.</small>' : ''}</label>
        <label class="campo"><span>Observação</span><input name="obs" maxlength="120" placeholder="opcional"></label>
        <div class="resumo-valor" id="valor-item"></div>`;
    }
    corpoItem.oninput = recalcular; corpoItem.onchange = recalcular;
    recalcular();
    dlgItem.showModal();
  }

  function lerItem() {
    const i = itemAtual, t = tipoDe(i), f = formItem.elements;
    const base = { id: i.i, n: nomeDe(i), p: i.p, u: i.u, tipo: t };
    if (t === 'bolo') {
      const pessoas = Math.round(Number(f.pessoas.value));
      if (!(pessoas >= 10)) return { erro: 'Informe para quantas pessoas (a partir de 10).' };
      const q = Math.max(1, Math.ceil(pessoas * 0.1 * 2) / 2);
      const det = [`${pessoas} pessoas`, `massa ${f.massa.value.toLowerCase()}`, `decoração: ${f.decoracao.value.toLowerCase()}`];
      if (f.escrita.value.trim()) det.push(`escrita: "${f.escrita.value.trim()}"`);
      if (f.tema.value.trim()) det.push(`tema: ${f.tema.value.trim()}`);
      return { ...base, q, det: det.join('; ') };
    }
    if (t === 'cento') {
      const linhas = [...corpoItem.querySelectorAll('.sabor')].map(d => ({ s: d.querySelector('input').value.trim(), q: Number(d.querySelector('select').value) }));
      if (linhas.some(l => !l.s)) return { erro: 'Escreva o sabor de cada linha (ou tire a linha com ×).' };
      const q = linhas.reduce((s, l) => s + l.q, 0);
      if (q < 50) return { erro: 'O mínimo é 50 unidades.' };
      return { ...base, q, det: linhas.map(l => `${l.q} ${l.s}`).join(', ') };
    }
    const q = Number(String(f.qtd.value).replace(',', '.'));
    const min = i.u === 'kg' ? 0.5 : 1;
    if (!(q >= min)) return { erro: i.u === 'kg' ? 'Informe o peso (a partir de 0,5 kg).' : 'Informe a quantidade.' };
    return { ...base, q: i.u === 'kg' ? Math.round(q * 2) / 2 : Math.round(q), det: f.obs.value.trim() };
  }

  function recalcular() {
    const v = document.getElementById('valor-item'); if (!v) return;
    const l = lerItem();
    if (l.erro) { v.textContent = 'Valor: —'; return; }
    erroItem.textContent = '';
    const val = valorLinha(l);
    v.innerHTML = l.tipo === 'bolo' ? `Bolo de ${kg(l.q)} · ${real.format(val)} <small>(estimado; o peso final pode variar)</small>`
      : l.tipo === 'cento' ? `${l.q} unidades · ${real.format(val)}`
      : `${qtdTexto(l)} · ${real.format(val)}${l.u === 'kg' ? ' <small>(estimado)</small>' : ''}`;
  }

  formItem.addEventListener('submit', e => {
    if (e.submitter && e.submitter.value === 'cancelar') return;
    e.preventDefault();
    const l = lerItem();
    if (l.erro) { erroItem.textContent = l.erro; return; }
    const igual = l.tipo === 'simples' && !l.det && sacola.find(x => x.id === l.id && x.tipo === 'simples' && !x.det);
    if (igual) igual.q += l.q; else sacola.push(l);
    guardar(); atualizarConta(); dlgItem.close();
    avisar(`${l.n} na encomenda`);
  });

  // ---------- sacola ----------
  const dlgSacola = document.getElementById('dlg-sacola');
  const passoItens = document.getElementById('passo-itens');
  const passoDados = document.getElementById('passo-dados');
  const passoEnviado = document.getElementById('passo-enviado');
  const pe = document.getElementById('sacola-pe');
  document.getElementById('abrir-sacola').onclick = abrirSacola;
  dlgSacola.querySelector('[data-fechar]').onclick = () => dlgSacola.close();
  dlgSacola.addEventListener('click', e => { if (e.target === dlgSacola) dlgSacola.close(); });

  function mostrarPasso(p) {
    passoItens.hidden = p !== 'itens'; passoDados.hidden = p !== 'dados'; passoEnviado.hidden = p !== 'enviado';
    document.getElementById('dlg-sacola-titulo').textContent =
      p === 'dados' ? 'Dados da encomenda' : p === 'enviado' ? 'Encomenda enviada' : 'Minha encomenda';
  }

  function abrirSacola() { mostrarPasso('itens'); desenharItens(); if (!dlgSacola.open) dlgSacola.showModal(); }

  function rodapeTotal() {
    const t = total();
    let h = `<div class="resumo-valor">Total${temEstimado() ? ' estimado' : ''}<span class="total">${real.format(t).replace(/^R\$\s*/, '<span class="rs">R$</span> ')}</span>`;
    if (t > 250) h += `<small>Acima de R$ 250: entrada de 30% (${real.format(t * 0.3)}) para confirmar.</small>`;
    return h + '</div>';
  }

  function desenharItens() {
    if (!sacola.length) {
      passoItens.innerHTML = `<p class="sacola-vazia">Sua encomenda está vazia.<br>Toque no <b>+</b> dos itens do cardápio.</p>`;
      pe.innerHTML = `<button class="botao botao-claro" type="button" id="ir-cardapio">Ver o cardápio</button>`;
      pe.querySelector('#ir-cardapio').onclick = () => { dlgSacola.close(); if ($('cardapio')) $('cardapio').scrollIntoView(); else location.href = '/cardapio/'; };
      return;
    }
    passoItens.innerHTML = sacola.map((l, k) => {
      const mm = l.tipo === 'simples'
        ? `<div class="menos-mais"><button type="button" data-menos="${k}" aria-label="Menos">−</button><b>${qtdTexto(l)}</b><button type="button" data-mais="${k}" aria-label="Mais">+</button></div>`
        : `<div>${l.tipo === 'bolo' ? kg(l.q) : l.q + ' un'}</div>`;
      return `<div class="item-sacola">
        <b>${esc(l.n)}</b><span class="val">${real.format(valorLinha(l))}</span>
        ${mm}<button class="link" type="button" data-tirar="${k}">Tirar</button>
        ${l.det ? `<div class="det">${esc(l.det)}</div>` : ''}</div>`;
    }).join('');
    pe.innerHTML = rodapeTotal() + `<button class="botao botao-zap" type="button" id="ir-dados">Continuar</button>`;
    pe.querySelector('#ir-dados').onclick = irDados;
  }

  passoItens.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tirar !== undefined) sacola.splice(Number(b.dataset.tirar), 1);
    else if (b.dataset.mais !== undefined) { const l = sacola[b.dataset.mais]; l.q += l.u === 'kg' ? 0.5 : 1; }
    else if (b.dataset.menos !== undefined) {
      const l = sacola[b.dataset.menos]; const passo = l.u === 'kg' ? 0.5 : 1;
      if (l.q - passo >= passo) l.q -= passo;
    } else return;
    guardar(); atualizarConta(); desenharItens();
  });

  // ---------- dados e envio ----------
  const F = passoDados.elements;
  // horários de retirada/entrega conforme o dia, de 30 em 30 min até meia hora antes de fechar; dia fechado não tem horário
  const hhmm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  function horasDo(data) {
    const e = data ? expedienteDo(data) : EXP.semana, r = [];
    if (!e) return r;
    for (let m = minutos(e.abre); m <= minutos(e.fecha) - 30; m += 30) r.push(hhmm(m));
    return r;
  }
  function preencherHoras() {
    const antes = F.hora.value, lista = horasDo(F.data.value);
    F.hora.innerHTML = `<option value="">${lista.length ? 'Escolha' : 'Fechado neste dia'}</option>` + lista.map(h => `<option>${h}</option>`).join('');
    if (lista.includes(antes)) F.hora.value = antes;
  }
  F.data.addEventListener('change', preencherHoras);
  preencherHoras();
  F.data.min = hojeMais(1);
  try { F.nome.value = localStorage.getItem(CHAVE + '-nome') || ''; F.fone.value = localStorage.getItem(CHAVE + '-fone') || ''; } catch (e) {}

  const infoReceber = document.getElementById('info-receber');
  function trocarReceber() {
    const ent = F.receber.value === 'entrega';
    document.getElementById('campos-entrega').hidden = !ent;
    infoReceber.textContent = ent ? 'A taxa de entrega a loja informa na confirmação.' : `Na loja: ${loja.endereco} – ${loja.bairro}.`;
  }
  passoDados.addEventListener('change', e => { if (e.target.name === 'receber') trocarReceber(); });
  trocarReceber();

  function irDados() {
    mostrarPasso('dados');
    pe.innerHTML = `<p class="erro" id="erro-dados"></p>` + rodapeTotal() +
      `<button class="botao botao-zap" type="button" id="enviar">Enviar pelo WhatsApp</button>`;
    pe.querySelector('#enviar').onclick = enviar;
    F.nome.focus();
  }
  document.getElementById('voltar-itens').onclick = abrirSacola;

  function enviar() {
    const erro = document.getElementById('erro-dados');
    const v = (n) => (F[n].value || '').trim();
    const falta = (msg, campo) => { erro.textContent = msg; if (campo) F[campo].focus(); };
    if (!v('nome')) return falta('Informe o seu nome.', 'nome');
    if (v('fone').replace(/\D/g, '').length < 10) return falta('Informe o telefone com DDD.', 'fone');
    const ent = F.receber.value === 'entrega';
    if (ent) {
      for (const [c, m] of [['endereco', 'o endereço'], ['bairro', 'o bairro'], ['recebe', 'quem vai receber'], ['fone_recebe', 'o telefone de quem recebe']])
        if (!v(c)) return falta('Para entrega, informe ' + m + '.', c);
    }
    if (!v('data')) return falta('Escolha o dia.', 'data');
    const horas = horasDo(v('data'));
    if (!horas.length) return falta('Nesse dia a loja está fechada. Escolha outro dia.', 'data');
    if (!v('hora')) return falta('Escolha o horário.', 'hora');
    if (!horas.includes(v('hora')))
      return falta(`Nesse dia, escolha um horário entre ${horaCurta(horas[0])} e ${horaCurta(horas[horas.length - 1])}.`, 'hora');
    const quando = new Date(v('data') + 'T' + v('hora') + ':00');
    if (isNaN(quando) || quando - new Date() < 24 * 3600 * 1000)
      return falta('Precisamos de pelo menos 24 horas de antecedência. Escolha outro dia ou horário.', 'data');
    erro.textContent = '';

    const dia = quando.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' });
    const t = total();
    const L = [];
    L.push('*Encomenda pelo site – Bruna Cruz*', '');
    L.push(`*Nome:* ${v('nome')}`, `*Telefone:* ${v('fone')}`);
    L.push(`*Para:* ${dia} às ${v('hora')}`);
    if (ent) {
      L.push(`*Entrega:* ${v('endereco')}${v('complemento') ? ', ' + v('complemento') : ''} – ${v('bairro')}`);
      L.push(`*Quem recebe:* ${v('recebe')} – ${v('fone_recebe')}`);
    } else L.push('*Retirada na loja*');
    L.push(`*Pagamento:* ${F.pagamento.value}`, '', '*Itens*');
    sacola.forEach(l => {
      const q = l.tipo === 'bolo' ? kg(l.q) : l.tipo === 'cento' ? l.q + ' un' : qtdTexto(l);
      L.push(`• ${l.n} – ${q} – ${real.format(valorLinha(l))}`);
      if (l.det) L.push(`   ${l.det}`);
    });
    L.push('', `*Total ${temEstimado() ? 'estimado' : ''}:* ${real.format(t)}`);
    if (ent) L.push('Taxa de entrega: a confirmar');
    if (t > 250) L.push(`Entrada de 30%: ${real.format(t * 0.3)}`);
    if (v('obs')) L.push('', `*Observações:* ${v('obs')}`);
    L.push('', 'Aguardo a confirmação. Obrigado(a)!');

    const url = zap(L.join('\n'));
    try { localStorage.setItem(CHAVE + '-nome', v('nome')); localStorage.setItem(CHAVE + '-fone', v('fone')); } catch (e) {}
    document.getElementById('link-reenviar').href = url;
    window.open(url, '_blank', 'noopener');
    mostrarPasso('enviado');
    pe.innerHTML = `<button class="botao botao-zap" type="button" id="nova">Começar outra encomenda</button>
      <button class="botao botao-claro" type="button" id="manter">Fechar e manter os itens</button>`;
    pe.querySelector('#nova').onclick = () => { sacola = []; guardar(); atualizarConta(); passoDados.reset(); trocarReceber(); dlgSacola.close(); };
    pe.querySelector('#manter').onclick = () => dlgSacola.close();
  }


  /* ================= Calculadora de bolo (página de encomendas) ================= */
  const calc = $('calculadora-form');
  if (calc) {
    const bolos = D.itens.filter(i => i.c === 'bolos-festa');
    const sel = calc.elements.bolo, pes = calc.elements.pessoas;
    sel.innerHTML = bolos.map(i => `<option value="${i.i}">${esc(i.n)} · ${real.format(i.p)} o kg</option>`).join('');
    const ini = bolos.find(i => i.n === 'Brigadeiro'); if (ini) sel.value = ini.i;
    $('massas').innerHTML = (D.massas || []).map(m => `<span>${esc(m)}</span>`).join('');
    $('decoracoes').innerHTML = ['Tradicional da casa', ...(D.decoracoes || [])].map(m => `<span>${esc(m)}</span>`).join('');
    const conta = () => {
      const p = Math.max(10, Math.min(300, Math.round(Number(pes.value) || 10)));
      const q = Math.max(1, Math.ceil(p * 0.1 * 2) / 2), b = porId.get(Number(sel.value));
      $('calc-kg').textContent = kg(q);
      $('calc-valor').textContent = b ? real.format(b.p * q) : '';
      $('calc-nota').textContent = `Bolo de ${b ? b.n.toLowerCase() : ''} para ${p} pessoas. Valor estimado: o peso final pode variar um pouco.`;
      return { p, b };
    };
    calc.addEventListener('input', conta);
    calc.querySelectorAll('[data-passo]').forEach(bt => bt.onclick = () => { pes.value = Math.max(10, Math.min(300, (Number(pes.value) || 0) + Number(bt.dataset.passo))); conta(); });
    calc.addEventListener('submit', e => { e.preventDefault(); const { p, b } = conta(); if (b) abrirItem(b, { pessoas: p }); });
    conta();
  }

  /* ================= Orçamento para empresas ================= */
  const orc = $('orcamento-form');
  if (orc) {
    const hoje = new Date(); hoje.setDate(hoje.getDate() + 1);
    orc.elements.data.min = hoje.getFullYear() + '-' + String(hoje.getMonth() + 1).padStart(2, '0') + '-' + String(hoje.getDate()).padStart(2, '0');
    orc.addEventListener('submit', e => {
      e.preventDefault();
      const f = orc.elements, v = (n) => (f[n].value || '').trim(), erro = $('orcamento-erro');
      if (!v('empresa')) { erro.textContent = 'Informe o nome da empresa ou do evento.'; f.empresa.focus(); return; }
      if (!v('nome')) { erro.textContent = 'Informe o seu nome.'; f.nome.focus(); return; }
      erro.textContent = '';
      const L = ['*Pedido de orçamento pelo site – Bruna Cruz*', '', `*Empresa ou evento:* ${v('empresa')}`, `*Contato:* ${v('nome')}`];
      L.push(`*O que precisa:* ${f.tipo.value}`);
      if (v('pessoas')) L.push(`*Pessoas:* ${v('pessoas')}`);
      if (v('data')) L.push(`*Para:* ${new Date(v('data') + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })}`);
      if (v('detalhes')) L.push('', `*Detalhes:* ${v('detalhes')}`);
      L.push('', 'Aguardo o orçamento. Obrigado(a)!');
      window.open(zap(L.join('\n')), '_blank', 'noopener');
    });
  }

  atualizarConta();
})();