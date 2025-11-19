# Run Playwright tests with a simple server on Windows PowerShell
$cwd = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $cwd
$python = Get-Command python -ErrorAction SilentlyContinue
if ($null -eq $python) { Write-Error 'Python not found; install Python 3' ; exit 1 }
$process = Start-Process -FilePath python -ArgumentList @('-m','http.server','5050') -PassThru
Start-Sleep -Milliseconds 500
npm test
Stop-Process -Id $process.Id -ErrorAction SilentlyContinue
