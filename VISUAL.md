# Prompt visual do site

Adapta ao brunacruz.com.br o padrão do PDV (`D:\panem\docs\PDV-VISUAL.md`). Escrito em 30/12/2026.
**Situação: aplicado no ramo `visual-novo`, à espera da aprovação do usuário para publicar.**

O PDV é ferramenta de quem trabalha com pressa; o site é a vitrine de quem está com vontade de comer. Vêm do PDV a clareza e
a disciplina. Ficam do site as cores da Bruna, as curvas, o desenho do bolo e o tom carinhoso.

## Regras (o prompt)

> Ajuste o visual do site da Bruna Cruz seguindo as regras abaixo. Mexa só em aparência: não mude texto, preço, cálculo,
> sacola, mensagem do WhatsApp nem endereço de página. Não tire nada do lugar sem mostrar antes. Mostre antes e depois,
> no celular e no computador, e só publique com a aprovação do usuário.

### 1. Cada página responde a uma pergunta

A resposta é o maior texto, no topo, sem moldura. O resto vem em ordem de importância.

| Página | Pergunta do cliente | Resposta em destaque | Botão principal |
|---|---|---|---|
| Início | Vocês têm o que eu quero, e estão abertos? | a chamada, com "aberto agora" ao lado | Encomendar bolo |
| Cardápio | Quanto custa? | busca e lista com o preço | Adicionar à sacola |
| Encomendas | Que tamanho de bolo eu preciso, e por quanto? | os quilos e o valor da calculadora | Montar a encomenda |
| Empresas | Vocês atendem a minha empresa? | o que oferecemos | Pedir orçamento |
| Sobre | Quem faz? | a história da Bruna | nenhum; só links discretos |
| Sacola | Quanto vai dar? | o total estimado | Enviar pelo WhatsApp |

- **Exceção: o cardápio fica com a organização atual**, como a tela de venda no PDV. Lá só mudam letras, espaços e contraste.
- Um botão cheio por tela: grafite no fundo claro, rosa no fundo escuro. Os outros são brancos com contorno, inclusive o
  WhatsApp do topo, que hoje disputa com o principal. O amarelo do PDV não entra: não é cor da Bruna.
- O nome do botão diz o que ele faz ("Pedir orçamento", não "Enviar").
- Sem texto ou botão que repita o que já está na tela.

### 2. Grade de 8

- Espaços, alturas e entrelinhas em múltiplos de 8. Hoje há muitos 10, 12, 14, 18, 20, 22 e 28.
- Margem lateral: 16 no celular e 24 ou mais no computador, igual no topo, no conteúdo e no rodapé.
- Entre seções: 48 no celular e 96 no computador. Dentro do cartão: 24. Entre itens: 8 ou 16.
- Botão e campo: 48. Linha do cardápio: 56 ou mais. Área de toque de todo ícone: 48, mesmo que o desenho seja menor.
- Linha divisória é sombra interna, para não somar 1 px à altura.
- Celular em pé vem primeiro. Nada de travar em paisagem.

### 3. Letra: 4 tamanhos e 3 pesos

| Computador (72 a partir de 1200 de largura) | Celular | Uso |
|---|---|---|
| 72 | 40 | a resposta da página, uma por tela (Fredoka) |
| 32 | 24 | título de seção e de cartão, total da sacola (Fredoka) |
| 16 | 16 | texto, lista, preço, botão e campo (Figtree) |
| 14 | 14 | detalhe, unidade e rótulo (Figtree) |

- Pesos: 400, 600 e 700. Hoje o CSS tem 25 tamanhos diferentes e usa também 500 e 800.
- Campo nunca com menos de 16: abaixo disso o iPhone aproxima a tela sozinho.
- O que vem antes do número ("R$", "a partir de") é menor e mais claro que o número.
- Fora da regra: o logo e o desenho do bolo.

### 4. Cartão claro

- Cartão só para o que é junto: um produto, um formulário, os dados da loja. A resposta da página fica fora dele.
- Cantos de 24 nos cartões e de 16 nos campos; botão continua redondo. Sem cartão dentro de cartão.
- Lista usa linha embaixo, não um cartão por item.
- **Foto só de verdade e só de produto, loja ou pessoas.** Nunca como fundo atrás de texto. Sem foto, fica a ilustração.
- Sem animação que chame atenção e sem vidro translúcido: o topo passa a ser cor cheia. As transições curtas dos botões podem ficar.

### 5. Contraste

Mínimo de 4,5 no texto e de 3 na letra de 24 ou mais e nos ícones. As cores da marca (rosa, verde-água, creme, coral e grafite)
**não mudam**; escurecem só os tons usados em letra. O pior caso conferido é o rosa médio `#F7DCE1`.

| Papel | Hoje | Proposta | No fundo do site | No rosa médio |
|---|---|---|---|---|
| Detalhe (`--cinza`) | `#6B7680` | `#59636C` | 4,5 → 6,0 | 3,6 → 4,8 |
| Rótulo acima do título e "hoje" (coral) | `#D9604C` | `#A93A28` | 3,6 → 6,2 | 2,8 → 4,9 |
| Letra em verde | `#2E9E98` | `#1B6E69` | 3,2 → 5,9 | 2,5 → 4,7 |

- Sobre o rosa e o verde-água cheios, letra só em grafite (`#1F2224` ou `#3A4046`).
- O número na bolinha da sacola é branco sobre coral, 3,7. Passa a usar o fundo `#A93A28`.
- `#D9604C` continua nos desenhos e ícones. O verde dos ícones passa de `#2E9E98` a `#26908A`, para chegar a 3 sobre o verde claro.
- "Ver encomenda", no aviso de item adicionado, era branco sobre rosa (1,5); passa a grafite.

### 6. Cor com significado

- Coral é enfeite da marca, nunca aviso. Erro é `#B3261E`, sempre com um texto que diz como resolver.
- Verde escuro para "aberto agora" e confirmação, sempre com a palavra junto: a cor sozinha não basta.
- Ícones de traço fino da mesma família (24x24, traço 1,8). Sem emoji.

## Não entra

- Tema escuro pela hora (prompt 6 do PDV): o usuário não viu utilidade.
- Amarelo e marrom do PDV, linhas compactas, atalhos de teclado e paisagem: são do trabalho no caixa.

## Ordem para aplicar

1. Contraste: poucas cores, sem mexer no desenho.
2. Letras e pesos.
3. Grade de 8.
4. Botão principal e cartões, página por página: Início, Encomendas, Sacola, Empresas, Sobre e, por último, Cardápio.

Quase tudo fica em `publicar/css/site.css`, que vale para o site inteiro.

## Conferir

- Celular de 375 e computador de 1280: nada sai da tela para os lados e nenhum preço quebra em duas linhas.
- Sacola, busca, calculadora e orçamento continuam funcionando, e a mensagem do WhatsApp sai igual.
- Em `?rascunho`, os espaços de foto seguem as mesmas medidas.
