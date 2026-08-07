# Script to create GitHub repository using stored git credentials (no token exposure)
$ErrorActionPreference = 'Stop'

# Retrieve credentials from git credential manager
$credInput = "protocol=https`nhost=github.com`n`n"
$credOutput = $credInput | git credential fill

$username = ($credOutput | Select-String '^username=').ToString().Substring(9)
$password = ($credOutput | Select-String '^password=').ToString().Substring(9)

if (-not $username -or -not $password) {
    Write-Error "Nao foi possivel recuperar credenciais do GitHub."
    exit 1
}

# Create repository via GitHub API
$body = @{
    name = "freesworder"
    description = "Freesworder Admin - Portal Admin Freelancer (gerenciamento de clientes, projetos, faturas e servicos)"
    homepage = "https://allandevbrazil.github.io/freesworder"
    private = $false
    has_issues = $true
    has_wiki = $true
} | ConvertTo-Json

$headers = @{
    "Authorization" = "token $password"
    "Accept" = "application/vnd.github+json"
}

try {
    $response = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body -ContentType "application/json"
    Write-Output "REPOSITORIO CRIADO COM SUCESSO: $($response.html_url)"
} catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    $msg = $_.Exception.Message
    if ($statusCode -eq 422) {
        Write-Output "REPOSITORIO JA EXISTE (422) - verificando acesso..."
        try {
            $check = Invoke-RestMethod -Uri "https://api.github.com/repos/allandevbrazil/freesworder" -Headers $headers
            Write-Output "ACESSO CONFIRMADO: $($check.html_url)"
        } catch {
            Write-Error "Erro ao verificar repositorio: $($_.Exception.Message)"
            exit 1
        }
    } else {
        Write-Error "Erro ao criar repositorio (status $statusCode): $msg"
        exit 1
    }
}

# Enable GitHub Pages on the main branch (if repo exists, Pages will be set after gh-pages branch is pushed)
try {
    $pagesBody = @{
        source = @{
            branch = "gh-pages"
            path = "/"
        }
    } | ConvertTo-Json -Depth 3
    $pages = Invoke-RestMethod -Uri "https://api.github.com/repos/allandevbrazil/freesworder/pages" -Method Post -Headers $headers -Body $pagesBody -ContentType "application/json"
    Write-Output "GITHUB PAGES CONFIGURADO: $($pages.html_url)"
} catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    if ($statusCode -eq 409) {
        Write-Output "GitHub Pages sera habilitado automaticamente apos o push do branch gh-pages"
    } else {
        Write-Output "Aviso Pages (status $statusCode): $($_.Exception.Message)"
    }
}

Write-Output "DONE"