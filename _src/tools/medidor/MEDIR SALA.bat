@echo off
setlocal
chcp 65001 >nul
title Medidor de salas - PORTAL Studio
cd /d "%~dp0"
if "%~1"=="" (
  echo.
  echo  Arrasta a pasta com as fotos da sala para cima deste ficheiro.
  echo.
  pause
  exit /b 1
)
set "UV_CACHE_DIR=%~dp0dados\cache"
set "UV_PYTHON_INSTALL_DIR=%~dp0dados\python"
set "HF_HOME=%~dp0dados\modelo"
set "TORCH_HOME=%~dp0dados\modelo\torch"
if exist "dados\pronto.txt" goto medir
echo.
echo  Primeira vez: vou instalar o medidor dentro desta pasta.
echo  Precisa de internet e de cerca de 20 GB livres. Pode demorar.
echo.
if not exist dados mkdir dados
if not exist "dados\uv\uv.exe" (
  if not exist dados\uv mkdir dados\uv
  curl.exe -L --fail -o dados\uv.zip https://github.com/astral-sh/uv/releases/latest/download/uv-x86_64-pc-windows-msvc.zip || goto erro
  tar.exe -xf dados\uv.zip -C dados\uv || goto erro
  del dados\uv.zip
)
"dados\uv\uv.exe" venv --python 3.12 --clear dados\env || goto erro
"dados\uv\uv.exe" pip install --python dados\env\Scripts\python.exe torch torchvision --index-url https://download.pytorch.org/whl/cu128 || goto erro
"dados\uv\uv.exe" pip install --python dados\env\Scripts\python.exe "mapanything @ https://github.com/facebookresearch/map-anything/archive/b9e220cd778b8559e8a868a553bc6890e684ae94.zip" || goto erro
echo ok> dados\pronto.txt
:medir
"dados\env\Scripts\python.exe" medir.py %* || goto erro
echo.
pause
exit /b 0
:erro
echo.
echo  Alguma coisa falhou. Tira um print desta janela e manda ao Claude.
echo.
pause
exit /b 1
