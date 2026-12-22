# Lanceur Windows PowerShell 5.1 : .\wisal.ps1 status | repos | sync-check | audit | graph | impact "<changement>" | validate
$ErrorActionPreference = 'Stop'
& node (Join-Path $PSScriptRoot 'tools\wisal.mjs') @args
exit $LASTEXITCODE
