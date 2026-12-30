# Site da Bruna Cruz (cardápio online)

Domínio: brunacruz.com.br, registrado na Hostinger (DNS em dns-parking.com, ainda sem site em 21/12/2026).

## Onde fica no ar
GitHub: https://github.com/porthios-maestro/brunacruz-site — o GitHub Pages publica a pasta `publicar\` sozinho a cada
envio para a main (`.github\workflows\publicar.yml`). Domínio brunacruz.com.br apontado no DNS da Hostinger para o GitHub.

## Pastas
- `publicar\` — é o site. Tudo o que está aqui vai para a hospedagem (index.html, dados.js, img\).
- `loja.json`, em `excecoes`: horário diferente num dia só (feriado). `"2026-12-31": { "abre": "06:30", "fecha": "18:30" }`, ou `"2027-01-01": null` para fechado. O site mostra nos 14 dias antes e não aceita encomenda no dia fechado.
- `itens.csv` — quais produtos aparecem, em que categoria e com que nome. O id é o do produto no panem.
- `loja.json` — endereço, WhatsApp, e-mail, **horário** e **Instagram** (vazios: o site esconde o que estiver vazio).
  Horário, por exemplo: `"horario": [{"dias": "Seg a sáb", "horas": "6h às 20h"}, {"dias": "Dom", "horas": "6h às 12h"}]`
- `gerar-cardapio.ps1` — lê os preços atuais no panem (só leitura) e regrava `publicar\dados.js`.

## Encomendas pelo site
Todo item do cardápio tem o botão **Adicionar**. Os bolos de festa pedem o número de pessoas (100 g cada, mínimo 1 kg),
a massa, a decoração, a escrita e o tema. Os centos pedem os sabores (mínimo 50, até 4 sabores, 25 de cada).
Na sacola, o cliente informa nome, telefone, retirada ou entrega, dia e horário (com 24 h de antecedência) e a forma
de pagamento. **Enviar pelo WhatsApp** abre o WhatsApp da loja com a encomenda escrita. Ela só vale depois que a loja
confirmar; a atendente lança no PDV. Nada passa por servidor: a sacola fica no próprio navegador do cliente.
Massas e decorações vêm do panem (Encomendas › opções); os sabores dos centos são texto livre por enquanto.

## Atualizar preços
Automático: a tarefa agendada **"Site Bruna Cruz - precos"** roda `atualizar-site.ps1` todo dia às 6h (usuário
Administrador, logado). Ela gera os dados pelo panem e, se algo mudou, faz commit e envia ao GitHub; o site se atualiza
sozinho. Resultado em `atualizar-site.log`. Para atualizar na hora: `.\atualizar-site.ps1`.

## Horário ou endereço mudou
Trocar em `loja.json` **e** no bloco `application/ld+json` do `publicar\index.html` (é o que o Google lê).

## Google e WhatsApp
`img\compartilhar.png` é a prévia do link no WhatsApp/Facebook. `robots.txt`, `sitemap.xml` e `404.html` ficam em
`publicar\`. Para aparecer melhor no Google Maps, o ideal é ter o Perfil da Empresa no Google com o link do site.

## Regras de encomenda mostradas no site
Vêm de D:\panem\docs\ENCOMENDAS-BRIEFING.md: 24 h de antecedência, 100 g de bolo por pessoa,
centos a partir de 50 (até 4 sabores, mínimo 25 de cada), acima de R$ 250 entrada de 30%.

## Páginas (Início, Cardápio, Encomendas, Empresas, Sobre)
- Os textos ficam em `paginas\` (uma página por arquivo). O topo, o rodapé, a sacola e o mapa são comuns
  e ficam em `paginas\_partes\`. O visual está em `publicar\css\site.css` e as funções em `publicar\js\site.js`.
- Depois de editar, rode `montar-site.ps1`: ele gera os `.html` de `publicar\` (não edite esses à mão).
- Espaços que ainda esperam foto ou texto têm `data-falta="..."`: ficam escondidos no site.
  Para vê-los marcados, abra qualquer página com `?rascunho` no fim do endereço; `?pronto` desliga.
- O que falta coletar está em `BRIEFING.md`.
