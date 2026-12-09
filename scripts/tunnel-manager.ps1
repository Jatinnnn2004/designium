# scripts/tunnel-manager.ps1
$logFile = "C:\Users\user\.gemini\antigravity-ide\brain\af248221-c009-4aa6-9b49-21390871c057\tunnel_status.txt"

while ($true) {
    "Starting SSH tunnel..." | Out-File $logFile
    $proc = Start-Process -FilePath "ssh" -ArgumentList "-o StrictHostKeyChecking=no -R 80:localhost:3005 nokey@localhost.run" -NoNewWindow -PassThru -RedirectStandardOutput "d:\designium\scripts\tunnel_out.log" -RedirectStandardError "d:\designium\scripts\tunnel_err.log"
    
    # Wait for URL to appear
    $url = $null
    for ($i = 0; $i -lt 20; $i++) {
        Start-Sleep -Seconds 2
        if (Test-Path "d:\designium\scripts\tunnel_out.log") {
            $content = Get-Content "d:\designium\scripts\tunnel_out.log" -Raw -ErrorAction SilentlyContinue
            if ($content -match 'https://([a-zA-Z0-9\.\-]+)\.lhr\.life') {
                $url = "https://$($matches[1]).lhr.life"
                "ACTIVE_URL: $url" | Out-File $logFile
                Write-Host "ACTIVE_URL: $url"
                break
            }
        }
    }

    if ($url) {
        # Loop with keepalive pings every 60s
        while (-not $proc.HasExited) {
            Start-Sleep -Seconds 60
            try {
                $res = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 10 -ErrorAction SilentlyContinue
                "KEEP_ALIVE_OK $(Get-Date -Format 'HH:mm:ss') Status: $($res.StatusCode) - $url" | Out-File $logFile -Append
            } catch {
                "KEEP_ALIVE_FAIL $(Get-Date -Format 'HH:mm:ss') - $url" | Out-File $logFile -Append
            }
        }
    }

    Start-Sleep -Seconds 5
}
