$ProjectDir = $PSScriptRoot
$MsysProjectDir = (& "C:\msys64\usr\bin\cygpath.exe" -u "$ProjectDir").Trim()

Write-Host "Deploying from $ProjectDir..."

$Script = "cd '$MsysProjectDir' && rsync -av --delete ` --exclude='.git/' ` --exclude='.idea/' ` --exclude='logs/' ` --exclude='deploy.ps1' ` --exclude='caddy.exe' ` --exclude='winsw.exe' ` --exclude='winsw.xml' ` -e '/usr/bin/ssh' ` --rsync-path='C:/msys64/usr/bin/rsync.exe' ` ./ dell:/c/seoja.be/"

& "C:\msys64\usr\bin\bash.exe" -lc $Script

if ($LASTEXITCODE -eq 0) {
	Write-Host "Deployment complete."
} else {
	Write-Host "Deployment failed."
	exit 1
}
