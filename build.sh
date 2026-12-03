#!/bin/sh
# Testa e gera dist/<slug>.oxid usando só o Docker.
set -eu
cd "$(dirname "$0")"
docker build --output type=local,dest=dist .
ls dist/*.oxid
