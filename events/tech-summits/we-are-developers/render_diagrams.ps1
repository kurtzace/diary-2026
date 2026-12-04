# render_diagrams.ps1

# Ensure Mermaid CLI is installed. If not, attempt to install via npm.
function Ensure-MermaidCLI {
    try {
        mmdc -v > $null 2>&1
        Write-Host "Mermaid CLI already installed."
    } catch {
        Write-Host "Mermaid CLI not found. Installing via npm..."
        # Install globally; requires npm.
        npm install -g @mermaid-js/mermaid-cli
        if ($LASTEXITCODE -ne 0) {
            Write-Error "Failed to install Mermaid CLI. Please install it manually."
            exit 1
        }
    }
}

Ensure-MermaidCLI

$mdDir = "d:/Karan/Projects/diary-2026/events/tech-summits/we-are-developers"
$outDir = "$mdDir/diagrams_rendered"
if (-Not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

Get-ChildItem -Path $mdDir -Filter *.md | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $pattern = '(?s)```mermaid\s*(.*?)\s*```'
    $matches = [regex]::Matches($content, $pattern)
    $idx = 1
    foreach ($m in $matches) {
        $code = $m.Groups[1].Value.Trim()
        $tempFile = "$outDir/$($_.BaseName)_diagram_$idx.mmd"
        $pngFile = "$outDir/$($_.BaseName)_diagram_$idx.png"
        Set-Content -Path $tempFile -Value $code -Encoding UTF8
        # Render using mermaid-cli.
        npx -y @mermaid-js/mermaid-cli -i $tempFile -o $pngFile
        $relativePath = "diagrams_rendered/$($_.BaseName)_diagram_$idx.png"
        $imgTag = "![${$_.BaseName} diagram $idx]($relativePath)"
        $content = $content -replace [regex]::Escape($m.Value), $imgTag
        $idx++
    }
    Set-Content -Path $_.FullName -Value $content -Encoding UTF8
}
Write-Host "All mermaid diagrams rendered and markdown files updated."