# Synchronise les assets communs vers le sous-projet 9:16 (une seule composition racine par dossier, exigence HyperFrames).
# Source de vérité : wisal-video/assets. À relancer après toute modification d'asset ou de film.js.
$racine = Split-Path -Parent $MyInvocation.MyCommand.Path
robocopy (Join-Path $racine 'assets') (Join-Path $racine '9x16\assets') /MIR /NFL /NDL /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy a échoué ($LASTEXITCODE)" }
'ASSETS_9x16_OK'
