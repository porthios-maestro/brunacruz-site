# Site da Bruna Cruz (cardápio online)

Domínio: brunacruz.com.br, registrado na Hostinger (DNS em dns-parking.com, ainda sem site em 21/12/2026).

## Onde fica no ar
GitHub: https://github.com/porthios-maestro/brunacruz-site — o GitHub Pages publica a pasta `publicar\` sozinho a cada
envio para a main (`.github\workflows\publicar.yml`). Domínio brunacruz.com.br apontado no DNS da Hostinger para o GitHub.

## Pastas
- `publicar\` — é o site. Tudo o que está aqui vai para a hospedagem (index.html, dados.js, img\).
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
1. Rodar `.\gerar-cardapio.ps1` (avisa se algum item saiu do panem ou ficou sem preço).
2. Mandar `publicar\dados.js` para a hospedagem.

## Regras de encomenda mostradas no site
Vêm de D:\panem\docs\ENCOMENDAS-BRIEFING.md: 24 h de antecedência, 100 g de bolo por pessoa,
centos a partir de 50 (até 4 sabores, mínimo 25 de cada), acima de R$ 250 entrada de 30%.
