#!/bin/bash
set -e

eval "$(/opt/homebrew/bin/brew shellenv)"

export HOMEBREW_NO_ENV_HINTS=1

brew bundle --quiet --file=- <<'EOF'
# CLI tools
brew "git"
brew "gh"
brew "ghq"
brew "tea"
brew "pre-commit"
brew "fzf"
brew "starship"
brew "bat"
brew "eza"
brew "git-delta"
brew "chezmoi"
brew "atuin"
brew "uv"
brew "pnpm"
brew "node"
brew "typescript-language-server"
brew "jq"
brew "shellcheck"
brew "ffmpeg"
brew "immich-go"
brew "bash"
brew "zoxide"
brew "cloudflared"
brew "pi-coding-agent"
brew "ollama", start_service: true
brew "sops"
brew "age"
brew "rbw"
brew "pinentry-mac"
brew "ansible"
brew "colima", start_service: true
brew "docker"
brew "docker-compose"

# Apps
cask "obsidian"
cask "openscad@snapshot"
cask "spotify"
cask "moonlight"
cask "herdr-app"
cask "visual-studio-code"
cask "nordvpn"
cask "transmission"
cask "vlc"
cask "jellyfin-media-player"
EOF
