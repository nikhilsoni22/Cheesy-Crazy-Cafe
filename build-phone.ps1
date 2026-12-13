# Saari files ko ek HTML file mein jodta hai (phone par bhejne ke liye).
# Menu ya design badalne ke baad ise dobara chalao.
Set-Location $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
function Read-Text($name) { [IO.File]::ReadAllText("$PSScriptRoot\$name", $utf8) }

$html = Read-Text "index.html"
$html = $html.Replace('<link rel="stylesheet" href="style.css">', "<style>`n$(Read-Text 'style.css')</style>")
$html = $html.Replace('<script src="menu-data.js"></script>', "<script>`n$(Read-Text 'menu-data.js')</script>")
$html = $html.Replace('<script src="script.js"></script>', "<script>`n$(Read-Text 'script.js')</script>")
foreach ($img in Get-ChildItem images\*.jpg) {
  $data = [Convert]::ToBase64String([IO.File]::ReadAllBytes($img.FullName))
  $html = $html.Replace("images/$($img.Name)", "data:image/jpeg;base64,$data")
}
[IO.File]::WriteAllText("$PSScriptRoot\cheesy-crazy-cafe-phone.html", $html, $utf8)
