#!/bin/bash
# Mac : double-clic pour lancer le relais et ouvrir l'interface dans Chrome
cd "$(dirname "$0")"
xattr -dr com.apple.quarantine . 2>/dev/null
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
if ! command -v node >/dev/null 2>&1; then
  osascript -e 'display alert "Node.js est requis" message "Installe la version LTS depuis nodejs.org puis relance start.command."'
  open https://nodejs.org
  exit 1
fi
node server.js
