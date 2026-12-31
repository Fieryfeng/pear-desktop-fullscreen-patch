$appDir = "$env:LOCALAPPDATA\Programs\youtube-music\resources"
$patchFile = "C:\Tools\ytm-patch\ytm-fullscreen-fix.js"
$marker = "[YTM-FULLSCREEN-QUEUE-PATCH-START]"

if (-not (Test-Path $patchFile)) {
  Write-Error "Patch file not found: $patchFile"
  exit 1
}

$patchContent = "`n" + (Get-Content $patchFile -Raw) + "`n"
$rendererDir = Join-Path $appDir "dist\renderer"

if (Test-Path $rendererDir) {
  $targets = Get-ChildItem -Path $rendererDir -Filter "*.js" -File
  if (-not $targets) {
    Write-Warning "No renderer .js files found in $rendererDir"
    exit 0
  }

  foreach ($file in $targets) {
    $current = Get-Content $file.FullName -Raw
    if ($current -notlike "*$marker*") {
      Copy-Item $file.FullName "$($file.FullName).bak" -Force
      Add-Content -Path $file.FullName -Value $patchContent -NoNewline
      Write-Host "Patched: $($file.Name)"
    } else {
      Write-Host "Already patched: $($file.Name)"
    }
  }
} else {
  Write-Host "Unpacked dist\renderer not found under $appDir."
  Write-Host "If your build uses app.asar, extract it, append ytm-fullscreen-fix.js to the renderer bundle, and repack app.asar."
}
