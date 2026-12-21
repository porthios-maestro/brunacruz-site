# Site da Bruna Cruz (cardápio online)

Domínio: brunacruz.com.br, registrado na Hostinger (DNS em dns-parking.com, ainda sem site em 21/12/2026).

## Pastas
- `publicar\` — é o site. Tudo o que está aqui vai para a hospedagem (index.html, dados.js, img\).
- `itens.csv` — quais produtos aparecem, em que categoria e com que nome. O id é o do produto no panem.
- `loja.json` — endereço, WhatsApp, e-mail, **horário** e **Instagram** (vazios: o site esconde o que estiver vazio).
  Horário, por exemplo: `"horario": [{"dias": "Seg a sáb", "horas": "6h às 20h"}, {"dias": "Dom", "horas": "6h às 12h"}]`
- `gerar-cardapio.ps1` — lê os preços atuais no panem (só leitura) e regrava `publicar\dados.js`.

## Atualizar preços
1. Rodar `.\gerar-cardapio.ps1` (avisa se algum item saiu do panem ou ficou sem preço).
2. Mandar `publicar\dados.js` para a hospedagem.

## Regras de encomenda mostradas no site
Vêm de D:\panem\docs\ENCOMENDAS-BRIEFING.md: 24 h de antecedência, 100 g de bolo por pessoa,
centos a partir de 50 (até 4 sabores, mínimo 25 de cada), acima de R$ 250 entrada de 30%.
