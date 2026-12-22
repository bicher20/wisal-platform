# Télécharge les modèles de génération d'images (licences Apache-2.0 / MIT, dépôts non restreints) et vérifie leur SHA-256
# contre les empreintes LFS publiées par l'API Hugging Face. Sans droits administrateur. Reprise possible (curl -C -).
$ErrorActionPreference = 'Stop'
$dest = "$env:LOCALAPPDATA\wisal-ia\modeles"
New-Item -ItemType Directory -Force $dest | Out-Null
$fichiers = @(
  @{ depot = 'city96/FLUX.1-schnell-gguf';        chemin = 'flux1-schnell-Q4_0.gguf' },
  @{ depot = 'city96/t5-v1_1-xxl-encoder-gguf';   chemin = 't5-v1_1-xxl-encoder-Q4_K_M.gguf' },
  @{ depot = 'comfyanonymous/flux_text_encoders'; chemin = 'clip_l.safetensors' },
  @{ depot = 'lodestones/Chroma';                 chemin = 'ae.safetensors' }
)
foreach ($f in $fichiers) {
  $meta = Invoke-RestMethod "https://huggingface.co/api/models/$($f.depot)?blobs=true"
  $s = $meta.siblings | Where-Object rfilename -eq $f.chemin
  $attendu = $s.lfs.sha256
  $sortie = Join-Path $dest $f.chemin
  "{0} ({1:N1} Go) licence={2}" -f $f.chemin, ($s.size / 1GB), $meta.cardData.license
  & curl.exe -L -s -S -C - -o $sortie "https://huggingface.co/$($f.depot)/resolve/main/$($f.chemin)"
  $reel = (Get-FileHash $sortie -Algorithm SHA256).Hash.ToLower()
  if ($reel -ne $attendu) { throw "EMPREINTE DIFFÉRENTE pour $($f.chemin) : $reel ≠ $attendu" }
  "  SHA-256 conforme"
}
"MODELES_OK"
