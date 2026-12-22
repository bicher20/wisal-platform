@echo off
rem Lanceur cmd.exe : wisal status | repos | sync-check | audit | graph | impact "<changement>" | validate
node "%~dp0tools\wisal.mjs" %*
