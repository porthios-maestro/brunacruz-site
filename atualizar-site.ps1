# Atualiza os preços do site da Bruna Cruz: gera dados.js pelo panem e, se algum item, preço ou dado da loja
# mudou, faz commit e envia ao GitHub (o GitHub Pages publica sozinho em 1–2 minutos).
# Roda todo dia pela tarefa agendada "Site Bruna Cruz - precos" (06:00). Log: atualizar-site.log (nesta pasta).
$ErrorActionPreference = 'Stop'
$aqui = $PSScriptRoot
$log = "$aqui\atualizar-site.log"
function Registrar([string] $t) { Add-Content -Path $log -Encoding UTF8 -Value "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')  $t" }

try {
    Set-Location $aqui
    $arq = "$aqui\publicar\dados.js"
    $antes = [IO.File]::ReadAllText($arq)
    & "$aqui\gerar-cardapio.ps1" *> $null
    $depois = [IO.File]::ReadAllText($arq)

    # A data "atualizado" muda todo dia; só publica se mudou outra coisa.
    $semData = { param($t) $t -replace '"atualizado":"[^"]*",', '' }
    if ((& $semData $antes) -eq (& $semData $depois)) {
        [IO.File]::WriteAllText($arq, $antes, [Text.UTF8Encoding]::new($false))
        Registrar 'sem mudança de preços'
        return
    }

    git add publicar/dados.js | Out-Null
    git commit -q -m "Preços atualizados pelo panem ($(Get-Date -Format 'dd/MM/yyyy'))" | Out-Null
    $saida = git push -q origin main 2>&1
    if ($LASTEXITCODE -ne 0) { throw "git push falhou: $saida" }
    Registrar 'preços mudaram: site atualizado'
} catch {
    Registrar "ERRO: $($_.Exception.Message)"
    exit 1
}
