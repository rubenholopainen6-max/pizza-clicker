$txt = [System.IO.File]::ReadAllText("$PSScriptRoot\game.js")
$openCount = ($txt.ToCharArray() | Where-Object { $_ -eq '{' }).Count
$closeCount = ($txt.ToCharArray() | Where-Object { $_ -eq '}' }).Count
Write-Host "game.js Open Braces: $openCount, Close Braces: $closeCount"

$audioTxt = [System.IO.File]::ReadAllText("$PSScriptRoot\audio.js")
$audioOpen = ($audioTxt.ToCharArray() | Where-Object { $_ -eq '{' }).Count
$audioClose = ($audioTxt.ToCharArray() | Where-Object { $_ -eq '}' }).Count
Write-Host "audio.js Open Braces: $audioOpen, Close Braces: $audioClose"
