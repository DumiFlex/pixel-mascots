#!/bin/sh
# Puts the finished extension in its own small repository, for everybody who installs from a Git link: ComfyUI's Manager can
# only fetch whole repositories, and this one is very large. comfyui-release.yml runs it, after node.zip is packed.
#   mirror.sh <node.zip> <version> <address of the repository>
set -eu
zip=$(realpath "$1") version=$2 to=$3
at=$(mktemp -d)
git clone -q "$to" "$at"
cd "$at"
if git rev-parse -q --verify "refs/tags/v$version" > /dev/null; then
  echo "$version is there already."
  exit 0
fi
if git rev-parse -q --verify origin/main > /dev/null; then git checkout -q -B main origin/main; else git symbolic-ref HEAD refs/heads/main; fi
git rm -rqf --ignore-unmatch .
unzip -q "$zip"
git add -Af .
git -c user.name=DumiFlex -c user.email=94956983+DumiFlex@users.noreply.github.com commit -q --allow-empty -m "Pixel Mascots $version"
git tag "v$version"
git push -q --atomic origin main "v$version"
echo "$version is on its way to everybody with the Git link."
