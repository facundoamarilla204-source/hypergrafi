# Prepara una skill de estilo de Animaciones con IA: copia su estilo y esta base a la copia de trabajo
# (~/.animaciones-ia/skills, la misma para todos los estilos) y deja listo allí el kit.
#   powershell -NoProfile -ExecutionPolicy Bypass -File <skill>\animaciones\preparar.ps1                  # lo necesario
#   powershell -NoProfile -ExecutionPolicy Bypass -File <skill>\animaciones\preparar.ps1 -Transcripcion   # y faster-whisper
# La carpeta de la skill la gestiona la app de Claude y la puede reemplazar al actualizarla: por eso Node, Python, Chromium
# y HyperFrames se instalan en la copia de trabajo. Se puede repetir: no rehace lo hecho. Las VERSION se escriben al final,
# así que si algo falla, la próxima vez se vuelve a intentar.
# Desde la fuente (la base al lado de los estilos, no dentro), se dice qué estilo:
#   powershell -NoProfile -ExecutionPolicy Bypass -File <fuente>\animaciones\preparar.ps1 -Skill <fuente>\anim-lowpoly
param([switch]$Transcripcion, [string]$Destino = (Join-Path $HOME '.animaciones-ia\skills'), [string]$Skill = '')
$ErrorActionPreference = 'Stop'
$Base = $PSScriptRoot
if (-not $Skill) { $Skill = Split-Path -Parent $Base }
$Skill = [IO.Path]::GetFullPath($Skill)
if (-not (Test-Path -LiteralPath (Join-Path $Skill 'SKILL.md'))) {
  throw "no hay SKILL.md en $Skill. Desde la fuente, di qué estilo: preparar.ps1 -Skill <carpeta del estilo>"
}
$Destino = [IO.Path]::GetFullPath($Destino)
$m = Select-String -LiteralPath (Join-Path $Skill 'SKILL.md') -Pattern '^name:\s*(\S+)' | Select-Object -First 1
if ($m) { $Estilo = $m.Matches[0].Groups[1].Value } else { $Estilo = Split-Path -Leaf $Skill }
# VERSION: la del estilo (en el zip) o, en la fuente, la de al lado de la base
$fv = @((Join-Path $Skill 'VERSION'), (Join-Path (Split-Path -Parent $Base) 'VERSION'), (Join-Path $Base 'VERSION')) |
  Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $fv) { throw "no hay VERSION en $Skill" }
$Version = (Get-Content -LiteralPath $fv -TotalCount 1).Trim()
if ($Skill.TrimEnd('\') -ieq (Join-Path $Destino $Estilo)) { throw 'preparar se lanza desde la skill, no desde su copia de trabajo' }

function Copia($desde, $hasta, $fuera) {
  New-Item -ItemType Directory -Force -Path $hasta | Out-Null
  $xd = @('node_modules', '.venv', '__pycache__') + $fuera
  robocopy $desde $hasta /E /XF VERSION /XD @xd /NFL /NDL /NJH /NJS /NP | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "no se pudo copiar $desde a $hasta (robocopy $LASTEXITCODE)" }
  $global:LASTEXITCODE = 0
}

Write-Host "[$Estilo] copia de trabajo: $Destino" -ForegroundColor Cyan
$baseDest = Join-Path $Destino 'animaciones'
$verBase = ''
if (Test-Path -LiteralPath (Join-Path $baseDest 'VERSION')) { $verBase = (Get-Content -LiteralPath (Join-Path $baseDest 'VERSION') -TotalCount 1).Trim() }
$copiaBase = [string]::CompareOrdinal($Version, $verBase) -ge 0
if ($copiaBase) {
  Remove-Item -LiteralPath (Join-Path $baseDest 'VERSION') -Force -ErrorAction SilentlyContinue
  Copia $Base $baseDest @()
}
$estDest = Join-Path $Destino $Estilo
Remove-Item -LiteralPath (Join-Path $estDest 'VERSION') -Force -ErrorAction SilentlyContinue
Copia $Skill $estDest @((Join-Path $Skill 'animaciones'))

$setup = Join-Path $baseDest 'kit\setup.ps1'
if ($Transcripcion) { & $setup -Transcripcion } else { & $setup }

if ($copiaBase) { Set-Content -LiteralPath (Join-Path $baseDest 'VERSION') -Value $Version -Encoding ascii }
Set-Content -LiteralPath (Join-Path $estDest 'VERSION') -Value $Version -Encoding ascii
Write-Host "[$Estilo] listo" -ForegroundColor Cyan
