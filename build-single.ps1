# Bundles the separated HTML/CSS/JS/React project into ONE self-contained chaneeelswap.html
$root = $PSScriptRoot
function ReadF($p) { return [System.IO.File]::ReadAllText((Join-Path $root $p), [System.Text.Encoding]::UTF8) }

$css = @('css/tokens.css', 'css/base.css', 'css/layout.css', 'css/components.css') |
  ForEach-Object { "/* === $_ === */`n" + (ReadF $_) }

$plain = @('js/data.js', 'js/utils.js', 'js/artwork.js', 'js/icons.js', 'js/app-boot.js') |
  ForEach-Object { "/* === $_ === */`n" + (ReadF $_) }

$jsx = @(
  'react/components/BrandLogo.jsx', 'react/components/Header.jsx', 'react/components/Hero.jsx', 'react/components/Filters.jsx',
  'react/components/ChannelCard.jsx', 'react/components/ChannelGrid.jsx',
  'react/components/CategoryTiles.jsx', 'react/components/HowItWorks.jsx',
  'react/components/Faq.jsx', 'react/components/Reviews.jsx',
  'react/components/ComparisonTable.jsx', 'react/components/SeoContent.jsx',
  'react/components/Footer.jsx', 'react/components/CartDrawer.jsx',
  'react/components/ChannelModal.jsx', 'react/components/AuthModal.jsx', 'react/App.jsx'
) | ForEach-Object { "/* === $_ === */`n" + (ReadF $_) }

$head = @'
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#135DFB" />
<title>Chaneelswap - Buy Channels &amp; Accounts for Sale</title>
<meta name="description" content="Chaneelswap - Verified channel marketplace - monetized, aged, 1K to 1M+ subscribers. Built-in escrow, fixed prices, 10,000+ deals closed since 2021." />
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
<style>
'@

$body = @'
</style>
</head>
<body>
<div id="root"></div>
<noscript><div style="padding:32px;text-align:center;font-family:Arial">Please enable JavaScript.</div></noscript>
'@

$boot = @'
<script>
(function () {
  function boot() {
    if (window.chaneeelswapApp && window.chaneeelswapApp.mount) {
      window.chaneeelswapApp.mount(document.getElementById("root"));
    } else {
      setTimeout(boot, 40);
    }
  }
  boot();
})();
</script>
</body>
</html>
'@

$sb = [System.Text.StringBuilder]::new()
[void]$sb.Append($head)
[void]$sb.Append(($css -join "`n"))
[void]$sb.Append($body)
[void]$sb.Append("<script>`n" + (ReadF 'vendor/react.production.min.js') + "`n</script>`n")
[void]$sb.Append("<script>`n" + (ReadF 'vendor/react-dom.production.min.js') + "`n</script>`n")
[void]$sb.Append("<script>`n" + (ReadF 'vendor/babel.min.js') + "`n</script>`n")
[void]$sb.Append("<script>`n" + ($plain -join "`n") + "`n</script>`n")
[void]$sb.Append("<script type=`"text/babel`" data-presets=`"react`">`n" + ($jsx -join "`n") + "`n</script>`n")
[void]$sb.Append($boot)

[System.IO.File]::WriteAllText((Join-Path $root 'chaneeelswap.html'), $sb.ToString(), [System.Text.UTF8Encoding]::new($false))
Write-Output "Created chaneeelswap.html : $((Get-Item (Join-Path $root 'chaneeelswap.html')).Length) bytes"
