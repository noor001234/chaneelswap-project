$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$out = 'C:\Users\OPEN\AppData\Local\Temp\opencode'
$file = (Resolve-Path (Join-Path $PSScriptRoot 'chaneeelswap.html')).Path
$url = 'file:///' + ($file -replace '\\', '/')
& $chrome --headless=new --no-sandbox --disable-gpu --enable-logging=stderr --log-level=0 --user-data-dir="$out\chrome-cs3" --virtual-time-budget=8000 --allow-file-access-from-files --dump-dom $url 2> "$out\cs-console.log" | Out-File "$out\cs-dom.html" -Encoding utf8
$dom = Get-Content "$out\cs-dom.html" -Raw
$brand = ([regex]::Matches($dom, 'chaneeelswap')).Count
$cards = ([regex]::Matches($dom, 'class="channel-card"')).Count
$logos = ([regex]::Matches($dom, 'BrandLogo|url\(#bg')).Count
$errors = (Select-String -Path "$out\cs-console.log" -Pattern 'CONSOLE:.*(Uncaught|Error|ReferenceError|TypeError)').Count
Write-Output "brand=$brand cards=$cards logoNodes=$logos jsErrors=$errors"
& $chrome --headless=new --no-sandbox --disable-gpu --user-data-dir="$out\chrome-cs-shot" --virtual-time-budget=8000 --window-size=1440,900 "--screenshot=$out\chaneeelswap-logo.png" $url 2> $null
if (Test-Path "$out\chaneeelswap-logo.png") { Write-Output "screenshot=$((Get-Item "$out\chaneeelswap-logo.png").Length) bytes" }
