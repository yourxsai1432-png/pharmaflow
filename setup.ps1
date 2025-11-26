<#
  setup.ps1 - Automates setup for the Pharma project on Windows PowerShell
  Usage: Open PowerShell as Administrator (if required) and run: .\setup.ps1
  It will install dependencies for the subproject and optionally start the dev server.
#>

param (
  [switch]$StartDev = $false
)

function Check-NodeVersion {
  try {
    $node = node -v 2>$null
    if (-not $node) { throw 'Node not found' }
    Write-Host "Node version: $node"
  } catch {
    Write-Host "Node.js is not installed or command is not in PATH.\nInstall Node.js LTS or nvm-windows first: https://nodejs.org/" -ForegroundColor Yellow
  }
}

Set-Location -Path $PSScriptRoot
Write-Host "Running setup from: $PSScriptRoot"
Check-NodeVersion

Write-Host "Installing dependencies for subproject (pharmaflow-hub-main)..."
npm --prefix .\pharmaflow-hub-main install

if ($StartDev) {
  Write-Host "Starting dev server for the subproject (pharmaflow-hub-main)..."
  npm --prefix .\pharmaflow-hub-main run dev
} else {
  Write-Host "Dependencies installed. To start the dev server run: npm run dev (from this folder) OR: npm --prefix ./pharmaflow-hub-main run dev"
}
