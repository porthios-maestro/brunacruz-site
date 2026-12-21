# Monta as páginas do site a partir de "paginas\" e escreve em "publicar\".
# Cada página em paginas\*.html pode usar <!--@nome--> para incluir paginas\_partes\nome.html
# (cabeca, topo, rodape, passos, onde, ilustracao). index.html vira publicar\index.html;
# as demais viram publicar\<nome>\index.html (endereço brunacruz.com.br/<nome>/).
# Edite sempre em "paginas\" e rode este script: os .html de "publicar\" são gerados.
$ErrorActionPreference = 'Stop'
$aqui = $PSScriptRoot
$utf8 = [Text.UTF8Encoding]::new($false)
$partes = @{}
Get-ChildItem "$aqui\paginas\_partes\*.html" | ForEach-Object { $partes[$_.BaseName] = [IO.File]::ReadAllText($_.FullName, $utf8).TrimEnd() }

Get-ChildItem "$aqui\paginas\*.html" | ForEach-Object {
    $html = [IO.File]::ReadAllText($_.FullName, $utf8)
    # até 3 voltas, para partes que incluem outras partes
    for ($k = 0; $k -lt 3; $k++) {
        $html = [regex]::Replace($html, '<!--@([\w-]+)-->', {
            param($m)
            $n = $m.Groups[1].Value
            if (-not $partes.ContainsKey($n)) { throw "Parte não encontrada: $n (em $($_.Name))" }
            $partes[$n]
        })
    }
    if ($_.BaseName -eq 'index') { $destino = "$aqui\publicar\index.html" }
    else {
        $pasta = "$aqui\publicar\$($_.BaseName)"
        New-Item -ItemType Directory -Force $pasta | Out-Null
        $destino = "$pasta\index.html"
    }
    [IO.File]::WriteAllText($destino, $html.Replace("`r`n", "`n"), $utf8)
    Write-Output "montada: $($destino.Substring($aqui.Length + 1))"
}
