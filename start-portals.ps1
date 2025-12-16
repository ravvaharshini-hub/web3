$portals = @(
    @{ Path = "."; Name = "Main Portal (3000)" },
    @{ Path = ".\admin-portal"; Name = "Admin Portal (3070)" },
    @{ Path = ".\auth-portal"; Name = "Auth Portal (3055)" },
    @{ Path = ".\hr-portal"; Name = "HR Portal (3050)" },
    @{ Path = ".\it-portal"; Name = "IT Portal (3060)" }
)

foreach ($p in $portals) {
    Write-Host "Starting $($p.Name)..."
    Start-Process npm.cmd -ArgumentList "run dev" -WorkingDirectory $p.Path
}

Write-Host "All portals starting in separate windows."
