# Script automático para publicar atualizações do Portfólio Windows XP (React + Vite) no GitHub
$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot
$env:PATH = "$env:LOCALAPPDATA\Programs\MinGit\cmd;$env:LOCALAPPDATA\Programs\gh\bin;$env:PATH"

$repoUrl = "https://github.com/FREDTECHSYSTEMS/Freds-portfolio.git"

if (-not (Test-Path ".git")) {
    Write-Host "1. Inicializando repositório Git..." -ForegroundColor Cyan
    git init -b main
    git remote add origin $repoUrl
} else {
    git remote set-url origin $repoUrl
}

Write-Host "2. Preparando commit na branch main..." -ForegroundColor Cyan
git add .
git commit -m "feat: portfólio interativo estilo Windows XP com papel de parede FREDTECH" 2>$null

Write-Host "3. Enviando para $repoUrl ..." -ForegroundColor Cyan
git push -u origin main

Write-Host "Projeto enviado com sucesso para https://github.com/FREDTECHSYSTEMS/Freds-portfolio !" -ForegroundColor Green
