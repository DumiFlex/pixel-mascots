#!/bin/sh
# Puts the finished extension in its own small repository, for everybody who installs from a Git link: ComfyUI's Manager can
# only fetch whole repositories, and this one is very large. comfyui-release.yml runs it, after node.zip is packed.
#   mirror.sh <node.zip> <version> <address of the repository>
# That repository has a README and a .github folder of its own. They are changed over there and stay as they are.
set -eu
zip=$(realpath "$1") version=$2 to=$3
at=$(mktemp -d)
git clone -q "$to" "$at"
cd "$at"
git config user.name DumiFlex
git config user.email 94956983+DumiFlex@users.noreply.github.com
if git rev-parse -q --verify "refs/tags/v$version" > /dev/null; then
  echo "$version is there already."
  exit 0
fi
git checkout -q -B main origin/main
git rm -rqf --ignore-unmatch . ':!README.md' ':!.github'
unzip -qo "$zip" -x README.md
# "The first version is on its way" is over with the first version
sed -i '/<!-- soon -->/,/<!-- \/soon -->/d' README.md
git add -Af .
git commit -q --allow-empty -m "chore: Pixel Mascots $version"
git tag "v$version"
# dev has it too, so the next change of the README starts from there
git checkout -q -B dev origin/dev
git merge -q --no-edit -m "chore: bring $version into dev" main
git push -q --atomic origin main dev "v$version"
echo "$version is on its way to everybody with the Git link."
