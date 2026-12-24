#!/bin/bash

# Installs the standalone Firebase CLI in CI. The npm package would download
# hundreds of unpinned packages in the job that can deploy. To update it, change
# the version and the sha256 of firebase-tools-linux, which is on
# https://github.com/firebase/firebase-tools/releases

set -euo pipefail

VERSION=16.0.1
SHA256=78207532fd321d63dece43cb0a226fb21bb507af6981f4d26b58eb1577e0d4cf

file="${RUNNER_TEMP}/firebase-cli/firebase"
mkdir -p "$(dirname "$file")"
curl -sSfL --retry 3 -o "$file" \
    "https://github.com/firebase/firebase-tools/releases/download/v${VERSION}/firebase-tools-linux"
echo "${SHA256}  ${file}" | sha256sum --check
chmod +x "$file"
dirname "$file" >> "$GITHUB_PATH"
