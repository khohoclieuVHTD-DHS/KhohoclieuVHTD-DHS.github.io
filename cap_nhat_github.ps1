# Đưa bản đang có trong thư mục này lên GitHub (nhánh master -> GitHub Pages).
# Cách chạy: bấm chuột phải vào tệp này > "Run with PowerShell".
$ErrorActionPreference = "Stop"
$env:PATH = "C:\Program Files\Git\cmd;" + $env:PATH
$src = $PSScriptRoot
$tmp = Join-Path $env:TEMP ("vhtd-" + (Get-Date -Format "yyyyMMddHHmmss"))

Write-Host "1/4 Tai ban hien tai tren GitHub..."
git clone --depth 1 https://github.com/khohoclieuVHTD-DHS/KhohoclieuVHTD-DHS.github.io.git $tmp

Write-Host "2/4 Chep ban moi de len..."
robocopy $src $tmp /MIR /XD .git /XF cap_nhat_github.ps1 /NFL /NDL /NJH /NJS | Out-Null
Copy-Item (Join-Path $src "cap_nhat_github.ps1") $tmp -Force

Set-Location $tmp
git config user.name "thuyquynh1501"
git config user.email "thuyquynh1501@users.noreply.github.com"
git add -A
Write-Host "3/4 Luu thay doi..."
git commit -m "Cap nhat web: kho tai lieu moi, he thong tu ngu, van ban doc mo rong"

Write-Host "4/4 Day len GitHub (neu hien cua so dang nhap, hay dang nhap tai khoan thuyquynh1501)..."
git push origin HEAD:master

Write-Host ""
Write-Host "XONG. Doi 1-2 phut roi mo https://khohoclieuvhtd-dhs.github.io/ va nhan Ctrl+F5." -ForegroundColor Green
Read-Host "Nhan Enter de dong"
