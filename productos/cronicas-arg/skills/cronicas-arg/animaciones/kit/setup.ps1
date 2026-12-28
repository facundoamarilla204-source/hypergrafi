# Instalación del kit de animaciones en Windows. Se puede lanzar las veces que haga falta: no repite lo hecho.
#   powershell -ExecutionPolicy Bypass -File setup.ps1                  # todo lo necesario (ffmpeg, Node, Python, paquetes, yt-dlp)
#   powershell -ExecutionPolicy Bypass -File setup.ps1 -Transcripcion   # además faster-whisper (transcribir referencias en local)
# Adaptado del setup de claude-animation-skills (MIT): sin Kokoro ni Parakeet, porque la voz y sus tiempos los da Cartesia.
param([switch]$Transcripcion)
$ErrorActionPreference = 'Stop'
$KIT = $PSScriptRoot
function Di($m) { Write-Host $m -ForegroundColor Cyan }
function Refresca-Path { $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User') }
Refresca-Path

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Di 'falta ffmpeg: instalándolo con winget'
  winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
  Refresca-Path
  if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { throw 'ffmpeg instalado pero aún no está en el PATH: abre otra terminal y vuelve a lanzar esto' }
}
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Di 'falta Node.js: instalándolo con winget'
  winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
  Refresca-Path
  if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'Node instalado pero aún no está en el PATH: abre otra terminal y vuelve a lanzar esto' }
}

# Un Python de verdad (no el atajo de la Microsoft Store), 3.10 o más
$ErrorActionPreference = 'Continue'
$pyExe = $null; $pyArgs = @()
foreach ($c in @(@('py', '-3'), @('python'))) {
  if (Get-Command $c[0] -ErrorAction SilentlyContinue) {
    $rest = @($c | Select-Object -Skip 1)
    $v = (& $c[0] @rest '-c' 'import sys;print(sys.version_info[1])' 2>$null | Out-String).Trim()
    if ($v -match '^\d+$' -and [int]$v -ge 10) { $pyExe = $c[0]; $pyArgs = $rest; break }
  }
}
if (-not $pyExe) {
  Di 'falta Python 3.10+: instalándolo con winget'
  winget install --id Python.Python.3.12 -e --accept-source-agreements --accept-package-agreements
  Refresca-Path
  $pyExe = 'py'; $pyArgs = @('-3')
}

Push-Location $KIT
try {
  Di 'instalando three.js y Playwright en kit\node_modules'
  npm install --silent --no-audit --no-fund
  Di 'instalando el Chromium de Playwright (el motor de impacto de Render 3D y los estilos rápidos renderizan con él)'
  npx --yes playwright install chromium
  New-Item -ItemType Directory -Force "$KIT\vendor" | Out-Null
  if (-not (Test-Path "$KIT\vendor\gsap.min.js") -or (Get-Item "$KIT\vendor\gsap.min.js").Length -eq 0) {
    Di 'bajando GSAP'
    curl.exe -fsSL https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js -o "$KIT\vendor\gsap.min.js"
  }
  Di 'preparando HyperFrames (la primera vez se baja)'
  npx --yes hyperframes@0.8.34 --version 2>$null | Out-Null
  npx --yes hyperframes@0.8.61 --version 2>$null | Out-Null
} finally { Pop-Location }

$VPY = "$KIT\.venv\Scripts\python.exe"
if (-not (Test-Path $VPY)) { Di 'creando kit\.venv'; & $pyExe @pyArgs -m venv "$KIT\.venv" }
& $VPY -m pip install -q --upgrade pip
Di 'instalando numpy, scipy, soundfile y yt-dlp en kit\.venv'
& $VPY -m pip install -q --upgrade numpy scipy soundfile yt-dlp
if ($Transcripcion) {
  Di 'instalando faster-whisper (el modelo se baja la primera vez que transcribe)'
  & $VPY -m pip install -q faster-whisper
}
Di 'listo. Comprobación:'
& $VPY "$KIT\estado.py"
$hay = (& $VPY -c "import sys; sys.path.insert(0, r'$KIT'); from claves import clave; print('si' if clave('CARTESIA_API_KEY', obligatoria=False) else 'no')").Trim()
if ($hay -ne 'si') {
  Write-Host ''
  Write-Host 'Falta solo tu clave de Cartesia (la escribes tú aquí, no se ve ni va al chat):' -ForegroundColor Yellow
  Write-Host "    & `"$VPY`" `"$KIT\claves.py`" guardar CARTESIA_API_KEY"
}
