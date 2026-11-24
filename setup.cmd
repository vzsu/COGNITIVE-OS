@echo off
REM Double-click or run: setup.cmd [-Task dev] [-Port 3001]
REM Bypasses the default script execution policy for this one run only.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0setup.ps1" %*
if errorlevel 1 pause
