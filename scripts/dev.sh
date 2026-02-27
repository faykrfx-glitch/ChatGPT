#!/usr/bin/env bash
set -euo pipefail
npm install
npx prisma db push
npm run dev
