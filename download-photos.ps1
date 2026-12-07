# Optional: download the image files for offline use. Run from PowerShell.
$ErrorActionPreference = 'Stop'
$folder = Join-Path $PSScriptRoot 'media/images'
$photos = Get-Content (Join-Path $folder 'photo-sources.json') -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($item in $photos.PSObject.Properties) {
    $target = Join-Path $folder $item.Name
    if (Test-Path $target) { continue }
    $temp = "$target.tmp"
    $success = $false
    foreach ($url in @($item.Value.url, $item.Value.original)) {
        try {
            Invoke-WebRequest -Uri $url -OutFile $temp -UserAgent 'DiscoverLondonStudentProject/1.0 (manual educational photo download)' -UseBasicParsing
            $bytes = [System.IO.File]::ReadAllBytes($temp)
            if ($bytes.Length -lt 3 -or $bytes[0] -ne 255 -or $bytes[1] -ne 216 -or $bytes[2] -ne 255) { throw 'Not a JPEG' }
            Move-Item $temp $target -Force
            Write-Host "Saved $($item.Name)"
            $success = $true
            break
        } catch { Remove-Item $temp -ErrorAction SilentlyContinue }
    }
    if (-not $success) { Write-Warning "Could not download $($item.Name). Use its source link on Photo credits and save it manually." }
    Start-Sleep -Seconds 2
}
