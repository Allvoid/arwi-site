@echo off
setlocal
title ArWi site preview
rem Local preview of the ArWi site: http://127.0.0.1:8417 (needs Python 3)
cd /d "%~dp0"

set "PORT=8417"
set "URL=http://127.0.0.1:%PORT%"

rem python first, then the Windows py launcher
set "PY="
where python >nul 2>nul
if %errorlevel%==0 set "PY=python"
where py >nul 2>nul
if not defined PY if %errorlevel%==0 set "PY=py -3"
if not defined PY (
  echo Python 3 was not found. Install it from https://www.python.org/ and run this file again.
  pause
  exit /b 1
)

rem already serving: just open the site
netstat -ano | findstr /c:":%PORT% " | findstr /c:"LISTENING" >nul
if not errorlevel 1 (
  echo %URL% is already running - opening it.
  start "" "%URL%"
  exit /b 0
)

echo Serving the site at %URL%   ^(Ctrl+C stops it^)
rem open the browser a second later, once the server has had time to start
start "" /b cmd /c "timeout /t 1 >nul & start %URL%"
%PY% -m http.server %PORT% --bind 127.0.0.1
