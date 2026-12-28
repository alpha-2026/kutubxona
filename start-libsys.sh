#!/usr/bin/env sh
# macOS / Linux uchun: ./start-libsys.sh
cd "$(dirname "$0")" || exit 1
echo "LIB.SYS: http://localhost:8080/   (to'xtatish: Ctrl+C)"
python3 -m http.server 8080
