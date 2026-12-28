# LIB.SYS ni mahalliy serverda ishga tushirish (Python kerak).
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8080

# Python'ni topish: avval .venv, keyin python, keyin py
$python = $null
$venv = Join-Path $projectRoot ".venv\Scripts\python.exe"
if (Test-Path $venv) { $python = $venv }
elseif (Get-Command python -ErrorAction SilentlyContinue) { $python = "python" }
elseif (Get-Command py -ErrorAction SilentlyContinue) { $python = "py" }

if (-not $python) {
    Write-Host "Python topilmadi. https://www.python.org/downloads/ dan o'rnating." -ForegroundColor Red
    exit 1
}

$localIp = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.IPAddress -notmatch '^(127\.|169\.254\.)' -and $_.InterfaceAlias -notmatch 'Loopback' } |
    Select-Object -First 1 -ExpandProperty IPAddress

Write-Host ""
Write-Host "LIB.SYS server ishga tushmoqda..." -ForegroundColor Cyan
Write-Host "Kompyuterda: http://localhost:$port/" -ForegroundColor Green
if ($localIp) { Write-Host ("Telefonda:   http://{0}:{1}/" -f $localIp, $port) -ForegroundColor Green }
Write-Host "To'xtatish uchun Ctrl+C bosing." -ForegroundColor Yellow
Write-Host ""

Set-Location $projectRoot
& $python -m http.server $port
