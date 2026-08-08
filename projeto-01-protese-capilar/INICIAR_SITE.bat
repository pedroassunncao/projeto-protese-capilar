@echo off
title Projeto 01 - Protese Capilar
if not exist node_modules (
  echo Instalando dependencias...
  call npm install
)
call npm run dev
pause
