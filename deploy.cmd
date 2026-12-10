@echo off
setlocal
title Deploy arwi-site
rem Uploads this folder to the server that serves https://arapplications.ru (201.58.188.115).
rem The archive is unpacked next to the live site and swapped in only after a successful unpack.
cd /d "%~dp0"

set "KEY=%USERPROFILE%\.ssh\vpn144_main_ed25519"
set "HOST=root@201.58.188.115"
set "DEST=/var/www/arapplications"

where tar >nul 2>nul
if errorlevel 1 (
  echo tar was not found. Windows 10 and newer ship it as C:\Windows\System32\tar.exe.
  pause
  exit /b 1
)

echo Uploading %CD% to %HOST%:%DEST%
tar -czf - --exclude=./.git --exclude=./.claude --exclude=./serve.cmd --exclude=./deploy.cmd --exclude=./README.md --exclude=*.log . | ssh -i "%KEY%" %HOST% "set -e; d=%DEST%; n=$d.new; rm -rf $n; mkdir -p $n; tar -xzf - -C $n; chmod -R u+rwX,go+rX,go-w $n; rm -rf $d.old; if [ -d $d ]; then mv $d $d.old; fi; mv $n $d; rm -rf $d.old; echo deployed: $(find $d -type f | wc -l) files"

if errorlevel 1 (
  echo Deploy failed: the live site was not touched.
  pause
  exit /b 1
)
echo Done: https://arapplications.ru/
endlocal
