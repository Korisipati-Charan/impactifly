@echo off
setlocal EnableDelayedExpansion

set "ROOT=%~dp0"
set "JAVA_HOME=C:\Program Files\Java\jdk-25.0.2"
set "MAVEN=%ROOT%maven\bin\mvn.cmd"
set "MAVEN_REPO=%ROOT%.m2\repository"
set "CLIENT=%ROOT%client"
set "SERVER=%ROOT%server"
set "BACKEND_PORT="
set "FRONTEND_PORT="

if not exist "%MAVEN%" (
  echo Maven was not found at "%MAVEN%".
  echo Add Maven to the repo or update MAVEN in this file.
  pause
  exit /b 1
)

if not exist "%JAVA_HOME%\bin\java.exe" (
  echo Java was not found at "%JAVA_HOME%".
  echo Install Java 20+ or update JAVA_HOME in this file.
  pause
  exit /b 1
)

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Install Node.js, then run this file again.
  pause
  exit /b 1
)

if not exist "%MAVEN_REPO%" mkdir "%MAVEN_REPO%"

call :find_port BACKEND_PORT 18080 18089
if errorlevel 1 (
  echo No free backend port found between 18080 and 18089.
  pause
  exit /b 1
)

call :find_port FRONTEND_PORT 5173 5182
if errorlevel 1 (
  echo No free frontend port found between 5173 and 5182.
  pause
  exit /b 1
)

set "INSTALL_WEB_DEPS="
if not exist "%CLIENT%\node_modules" set "INSTALL_WEB_DEPS=1"
if not exist "%CLIENT%\node_modules\.bin\vite.cmd" set "INSTALL_WEB_DEPS=1"

if defined INSTALL_WEB_DEPS (
  echo Installing web dependencies...
  pushd "%CLIENT%"
  call npm.cmd install
  if errorlevel 1 (
    popd
    echo Web dependency install failed.
    pause
    exit /b 1
  )
  popd
) else (
  echo Web dependencies already installed.
)

echo Starting Impactifly API on http://localhost:%BACKEND_PORT%
start "Impactifly API" /D "%SERVER%" cmd /k set "IMPACTIFLY_SERVER_PORT=%BACKEND_PORT%" ^&^& set "IMPACTIFLY_ALLOWED_ORIGINS=http://localhost:%FRONTEND_PORT%,http://127.0.0.1:%FRONTEND_PORT%" ^&^& call "%MAVEN%" "-Dmaven.repo.local=%MAVEN_REPO%" spring-boot:run

echo Starting Impactifly web app on http://127.0.0.1:%FRONTEND_PORT%
start "Impactifly Web" /D "%CLIENT%" cmd /k set "VITE_API_BASE_URL=http://localhost:%BACKEND_PORT%/api" ^&^& npm.cmd run dev -- --host 127.0.0.1 --port %FRONTEND_PORT%

echo.
echo Open http://127.0.0.1:%FRONTEND_PORT% after both windows finish starting.
echo Demo login: admin@impactifly.test / admin123

exit /b 0

:find_port
set "%~1="
for /L %%P in (%~2,1,%~3) do (
  netstat -ano | findstr /C:":%%P" | findstr /C:"LISTENING" >nul 2>nul
  if errorlevel 1 (
    set "%~1=%%P"
    exit /b 0
  )
)
exit /b 1
