# Despliega DuoCircuitos en Azure: PostgreSQL + backend (Container Apps) + app web (Static Web Apps).
# Requisitos: Azure CLI con sesión iniciada (az login), Docker Desktop abierto y Node.js.
# Uso, desde la raíz del repo:
#   powershell -ExecutionPolicy Bypass -File infra/azure/deploy.ps1
# Se puede volver a correr: reutiliza los nombres y secretos guardados en infra/azure/.env (no se versiona).
# Para borrar todo y dejar de pagar:  az group delete -n duocircuitos-rg --yes

param(
    [string]$ResourceGroup = "duocircuitos-rg",
    [string]$Location = "eastus2",       # backend, base y registro (región permitida en Azure for Students)
    [string]$WebLocation = "eastus2"     # Static Web Apps solo existe en algunas regiones
)

# Continue: en Windows PowerShell 5.1, "Stop" convierte cualquier aviso de az en error.
# Los fallos se detectan por el código de salida de cada comando.
$ErrorActionPreference = "Continue"
$root = Resolve-Path (Join-Path $PSScriptRoot "../..")
$stateFile = Join-Path $PSScriptRoot ".env"

function Invoke-Az {
    $out = & az @args --only-show-errors
    if ($LASTEXITCODE -ne 0) { throw "Falló: az $($args[0..2] -join ' ')" }
    return $out
}

function Test-Az {
    & az @args --only-show-errors 2>$null | Out-Null
    return ($LASTEXITCODE -eq 0)
}

function Step($text) { Write-Host "`n==> $text" -ForegroundColor Cyan }

# Nombres y secretos: se generan una vez y se guardan solo en tu PC
$state = @{}
if (Test-Path $stateFile) {
    Get-Content $stateFile | Where-Object { $_ -match "^\s*([^#=]+)=(.*)$" } | ForEach-Object {
        $state[$Matches[1].Trim()] = $Matches[2].Trim()
    }
}
if (-not $state.SUFFIX) { $state.SUFFIX = -join ((97..122) + (48..57) | Get-Random -Count 6 | ForEach-Object { [char]$_ }) }
if (-not $state.POSTGRES_PASSWORD) { $state.POSTGRES_PASSWORD = "Pg" + [guid]::NewGuid().ToString("N") + "Aa1" }
if (-not $state.JWT_SECRET) { $state.JWT_SECRET = [guid]::NewGuid().ToString("N") + [guid]::NewGuid().ToString("N") }
$state.GetEnumerator() | Sort-Object Name | ForEach-Object { "$($_.Name)=$($_.Value)" } | Set-Content $stateFile

$s = $state.SUFFIX
$pgServer = "duocircuitos-db-$s"
$pgUser = "duoadmin"
$pgDb = "duocircuitos"
$acr = "duocircuitos$s"
$envName = "duocircuitos-env"
$apiName = "duocircuitos-api"
$webName = "duocircuitos-web-$s"

Step "Comprobando sesión de Azure"
$account = Invoke-Az account show --query "{name:name, user:user.name}" -o tsv
Write-Host "Suscripción: $account"
Invoke-Az extension add -n containerapp --upgrade | Out-Null
foreach ($p in "Microsoft.App", "Microsoft.OperationalInsights", "Microsoft.ContainerRegistry", "Microsoft.DBforPostgreSQL", "Microsoft.Web") {
    Invoke-Az provider register -n $p | Out-Null
}

Step "Grupo de recursos $ResourceGroup"
if (-not (Test-Az group show -n $ResourceGroup)) {
    Invoke-Az group create -n $ResourceGroup -l $Location | Out-Null
}

Step "App web (Static Web Apps, plan Free)"
if (-not (Test-Az staticwebapp show -n $webName -g $ResourceGroup)) {
    Invoke-Az staticwebapp create -n $webName -g $ResourceGroup -l $WebLocation --sku Free | Out-Null
}
$webHost = Invoke-Az staticwebapp show -n $webName -g $ResourceGroup --query defaultHostname -o tsv
$webUrl = "https://$webHost"

Step "PostgreSQL Flexible Server B1ms (tarda 5 a 10 minutos)"
# Algunas suscripciones bloquean regiones o tamaños de PostgreSQL: se prueban varias combinaciones.
# Cada intento usa un nombre distinto, porque un servidor fallido tarda en liberar su nombre.
if ($state.PG_SERVER) { $pgServer = $state.PG_SERVER }
if (-not (Test-Az postgres flexible-server show -n $pgServer -g $ResourceGroup)) {
    $pgRegions = @($state.PG_LOCATION, $Location, "centralus", "westus2", "westus3", "southcentralus") |
        Where-Object { $_ } | Select-Object -Unique
    $pgSkus = @(
        @{ tier = "Burstable"; sku = "Standard_B1ms" },
        @{ tier = "Burstable"; sku = "Standard_B2s" },
        @{ tier = "GeneralPurpose"; sku = "Standard_D2ds_v5" }
    )
    $created = $false
    $attempt = 0
    foreach ($region in $pgRegions) {
        foreach ($size in $pgSkus) {
            $attempt++
            $name = "duocircuitos-db-$s-$attempt"
            Write-Host "Probando $($size.sku) en $region ($name)..."
            & az postgres flexible-server create -n $name -g $ResourceGroup -l $region `
                --tier $size.tier --sku-name $size.sku --storage-size 32 --version 16 `
                --admin-user $pgUser --admin-password $state.POSTGRES_PASSWORD `
                --public-access 0.0.0.0 --yes --only-show-errors 2>&1 | Select-Object -Last 1 | Out-Host
            if ($LASTEXITCODE -eq 0) { $created = $true; break }
            if ((Test-Az resource show -g $ResourceGroup -n $name --resource-type Microsoft.DBforPostgreSQL/flexibleServers)) {
                & az postgres flexible-server delete -n $name -g $ResourceGroup --yes --only-show-errors 2>$null | Out-Null
            }
        }
        if ($created) { break }
    }
    if (-not $created) { throw "Ninguna combinación de región y tamaño permitió crear PostgreSQL" }
    $pgServer = $name
    $state.PG_SERVER = $name
    $state.PG_LOCATION = $region
    $state.GetEnumerator() | Sort-Object Name | ForEach-Object { "$($_.Name)=$($_.Value)" } | Set-Content $stateFile
}
if (-not (Test-Az postgres flexible-server db show --server-name $pgServer -g $ResourceGroup --name $pgDb)) {
    Invoke-Az postgres flexible-server db create --server-name $pgServer -g $ResourceGroup --name $pgDb | Out-Null
}
$pgHost = Invoke-Az postgres flexible-server show -n $pgServer -g $ResourceGroup --query fullyQualifiedDomainName -o tsv

Step "Registro de imágenes y build del backend"
if (-not (Test-Az acr show -n $acr -g $ResourceGroup)) {
    Invoke-Az acr create -n $acr -g $ResourceGroup -l $Location --sku Basic --admin-enabled true | Out-Null
}
$acrServer = Invoke-Az acr show -n $acr --query loginServer -o tsv
$acrPass = Invoke-Az acr credential show -n $acr --query "passwords[0].value" -o tsv
$tag = Get-Date -Format "yyyyMMddHHmmss"
$image = "$acrServer/backend:$tag"
Invoke-Az acr login -n $acr | Out-Null
docker build -t $image -f (Join-Path $root "backend/Dockerfile") $root
if ($LASTEXITCODE -ne 0) { throw "Falló docker build (¿Docker Desktop está abierto?)" }
docker push $image
if ($LASTEXITCODE -ne 0) { throw "Falló docker push" }

Step "Backend en Container Apps"
if (-not (Test-Az containerapp env show -n $envName -g $ResourceGroup)) {
    Invoke-Az containerapp env create -n $envName -g $ResourceGroup -l $Location | Out-Null
}
$envVars = @(
    "POSTGRES_HOST=$pgHost", "POSTGRES_PORT=5432", "POSTGRES_SSL=require",
    "POSTGRES_USER=$pgUser", "POSTGRES_DB=$pgDb",
    "POSTGRES_PASSWORD=secretref:pg-password", "JWT_SECRET=secretref:jwt-secret",
    "REFRESH_COOKIE_SECURE=true", "REFRESH_COOKIE_SAMESITE=none"
)
$secrets = @("pg-password=$($state.POSTGRES_PASSWORD)", "jwt-secret=$($state.JWT_SECRET)")
# Superusuario de demo (todo desbloqueado): pon SUPERUSER_EMAIL y SUPERUSER_PASSWORD en infra/azure/.env
if ($state.SUPERUSER_EMAIL -and $state.SUPERUSER_PASSWORD) {
    $secrets += "superuser-password=$($state.SUPERUSER_PASSWORD)"
    $envVars += "SUPERUSER_EMAIL=$($state.SUPERUSER_EMAIL)", "SUPERUSER_PASSWORD=secretref:superuser-password"
}
# Tutor y asesor con IA: opcional. Pon LLM_PROVIDER, LLM_MODEL y LLM_API_KEY en infra/azure/.env
if ($state.LLM_API_KEY) {
    $secrets += "llm-api-key=$($state.LLM_API_KEY)"
    $envVars += "LLM_PROVIDER=$($state.LLM_PROVIDER)", "LLM_MODEL=$($state.LLM_MODEL)", "LLM_API_KEY=secretref:llm-api-key"
}
if (-not (Test-Az containerapp show -n $apiName -g $ResourceGroup)) {
    Invoke-Az containerapp create -n $apiName -g $ResourceGroup --environment $envName `
        --image $image --registry-server $acrServer --registry-username $acr --registry-password $acrPass `
        --target-port 8000 --ingress external --min-replicas 1 --max-replicas 1 `
        --cpu 0.5 --memory 1.0Gi --secrets $secrets --env-vars $envVars | Out-Null
} else {
    Invoke-Az containerapp secret set -n $apiName -g $ResourceGroup --secrets $secrets | Out-Null
    Invoke-Az containerapp update -n $apiName -g $ResourceGroup --image $image --set-env-vars $envVars | Out-Null
}
# CORS va en JSON; se pasa desde archivo (@) para que PowerShell no le quite las comillas
$corsFile = Join-Path $env:TEMP "duocircuitos-cors.txt"
Set-Content -Path $corsFile -Value "CORS_ORIGINS=[`"$webUrl`"]" -Encoding ASCII -NoNewline
Invoke-Az containerapp update -n $apiName -g $ResourceGroup --set-env-vars "@$corsFile" | Out-Null
Remove-Item $corsFile
$apiHost = Invoke-Az containerapp show -n $apiName -g $ResourceGroup --query properties.configuration.ingress.fqdn -o tsv
$apiUrl = "https://$apiHost"

Step "Esperando a que el backend responda ($apiUrl/health)"
$ok = $false
for ($i = 0; $i -lt 30 -and -not $ok; $i++) {
    try { Invoke-RestMethod "$apiUrl/health" -TimeoutSec 10 | Out-Null; $ok = $true } catch { Start-Sleep 10 }
}
if (-not $ok) { Write-Warning "El backend no respondió aún. Revisa: az containerapp logs show -n $apiName -g $ResourceGroup --tail 50" }

Step "Build de la app web y publicación"
Push-Location (Join-Path $root "app")
try {
    # Instala las dependencias tal como están en package-lock.json (por si llegaron nuevas con un merge)
    npm install --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { throw "Falló npm install" }
    $env:EXPO_PUBLIC_API_URL = $apiUrl
    npx expo export -p web --clear
    if ($LASTEXITCODE -ne 0) { throw "Falló expo export" }
    Copy-Item (Join-Path $PSScriptRoot "staticwebapp.config.json") "dist/staticwebapp.config.json"
    $token = Invoke-Az staticwebapp secrets list -n $webName -g $ResourceGroup --query properties.apiKey -o tsv
    npx --yes @azure/static-web-apps-cli deploy ./dist --deployment-token $token --env production
    if ($LASTEXITCODE -ne 0) { throw "Falló la publicación de la app web" }
} finally {
    Remove-Item Env:EXPO_PUBLIC_API_URL -ErrorAction SilentlyContinue
    Pop-Location
}

Step "Listo"
Write-Host "App web: $webUrl" -ForegroundColor Green
Write-Host "API:     $apiUrl  (docs: $apiUrl/docs)" -ForegroundColor Green
Write-Host "Secretos guardados solo en $stateFile"
