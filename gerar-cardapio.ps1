# Gera dados.js (cardápio do site da Bruna Cruz) com os preços atuais do panem.
# Os itens e os nomes que aparecem no site estão em itens.csv; a loja (endereço, horário, Instagram) em loja.json.
# Só lê o banco. Uso:  .\gerar-cardapio.ps1   (depois, mande a pasta "publicar" para a hospedagem)
param([string] $Banco = 'panem_dev')
$ErrorActionPreference = 'Stop'
$aqui = $PSScriptRoot
$psql = 'C:\Program Files\PostgreSQL\18\bin\psql.exe'
$env:PGCLIENTENCODING = 'UTF8'

$itens = Get-Content "$aqui\itens.csv" -Encoding UTF8 |
    Where-Object { $_ -and -not $_.StartsWith('#') } | Select-Object -Skip 1 |
    ForEach-Object { $c = $_.Split(';'); [pscustomobject]@{ cat = $c[0]; id = [int64]$c[1]; nome = $c[2] } }
$ids = ($itens.id | Sort-Object -Unique) -join ','

$sql = "select id, preco_venda, unidade_base from produto where id in ($ids) and ativo and e_venda and preco_venda > 0"
$linhas = & $psql -h localhost -U postgres -d $Banco -w -A -t -F '|' -c $sql
if ($LASTEXITCODE -ne 0) { throw 'Não consegui ler o banco do panem.' }
$precos = @{}
foreach ($l in $linhas) { if ($l) { $c = $l.Split('|'); $precos[[int64]$c[0]] = @{ preco = [decimal]$c[1]; un = $c[2] } } }

$fora = @()
$saida = foreach ($i in $itens) {
    $p = $precos[$i.id]
    if (-not $p) { $fora += "$($i.id) $($i.nome)"; continue }
    [ordered]@{ i = $i.id; c = $i.cat; n = $i.nome; p = $p.preco; u = $p.un }
}

# Opções de bolo de encomenda (as mesmas do assistente de encomendas do PDV); a massa "da vitrine" não entra.
$sqlOp = "select tipo, nome from encomenda_opcao where ativo and tipo in ('massa','decoracao') " +
         "and nome not ilike '%vitrine%' order by tipo, " +
         "case when nome ilike 'branca%' then 0 when nome ilike 'preta%' then 1 else 2 end, ordem, nome"
$op = & $psql -h localhost -U postgres -d $Banco -w -A -t -F '|' -c $sqlOp
if ($LASTEXITCODE -ne 0) { throw 'Não consegui ler as opções de encomenda do panem.' }
$massas = @(); $decoracoes = @()
foreach ($l in $op) { if ($l) { $c = $l.Split('|'); if ($c[0] -eq 'massa') { $massas += $c[1] } else { $decoracoes += $c[1] } } }

$loja = Get-Content "$aqui\loja.json" -Raw -Encoding UTF8 | ConvertFrom-Json
$dados = [ordered]@{
    atualizado = (Get-Date -Format 'dd/MM/yyyy')
    loja       = $loja
    massas     = @($massas)
    decoracoes = @($decoracoes)
    itens      = @($saida)
}
$js = 'window.CARDAPIO = ' + ($dados | ConvertTo-Json -Depth 5 -Compress) + ";`n"
[IO.File]::WriteAllText("$aqui\publicar\dados.js", $js, [Text.UTF8Encoding]::new($false))

Write-Host "dados.js gerado: $(@($saida).Count) itens."
if ($fora) { Write-Warning ("Fora do site (inativo, sem preço ou não é de venda no panem): " + ($fora -join '; ')) }
