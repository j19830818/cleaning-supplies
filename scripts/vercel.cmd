@echo off
set "NODE_OPTIONS=--require %~dp0ascii-hostname.cjs"
call vercel %*
