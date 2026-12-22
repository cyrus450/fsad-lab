#!/usr/bin/env bash
# Optional shortcut for the existing lab. No folders need to be generated.
set -e
cd "$(dirname "$0")"
npm install
npm start
