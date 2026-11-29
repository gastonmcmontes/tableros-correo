@echo off
chcp 65001 >nul
echo ============================================================================
echo   TABLEROS DE CONTROL OPERATIVO - ACTUALIZACION EN VIVO DESDE SHAREPOINT
echo   PBA + NACIONAL (Conexion Directa al Maestro Oficial de Matías Peralta)
echo ============================================================================
echo.
cd /d "%~dp0"

powershell -NoProfile -ExecutionPolicy Bypass -File "sync_maestro_sharepoint.ps1"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================================
    echo [OK] Tableros PBA y NACIONAL sincronizados con éxito desde SharePoint!
    echo [OK] Compilados y publicados automáticamente a GitHub para celulares.
    echo ============================================================================
) else (
    echo.
    echo [!] Hubo un detalle al conectar con SharePoint.
)

echo.
pause
