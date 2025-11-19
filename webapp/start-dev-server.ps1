# Start simple web server on port 5050 for Windows PowerShell
$cwd = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $cwd
if (Get-Command python -ErrorAction SilentlyContinue) {
    Start-Process -NoNewWindow -FilePath python -ArgumentList '-m','http.server','5050','--bind','127.0.0.1' -PassThru | Out-Null
    Write-Host "Server started at http://localhost:5050"
} else {
    Write-Host "Python not found in PATH; please install Python 3"
}