#!/usr/bin/env bash
set -euo pipefail

PIPER_VERSION="${PIPER_VERSION:-2023.11.14-2}"
PIPER_ARCH="${PIPER_ARCH:-$(uname -m)}"
VOICE_NAME="${VOICE_NAME:-en_US-amy-medium}"

case "$PIPER_ARCH" in
  x86_64|amd64)
    ASSET="piper_linux_x86_64.tar.gz"
    EXPECTED_SHA256="${PIPER_SHA256:-}"
    ;;
  aarch64|arm64)
    ASSET="piper_linux_aarch64.tar.gz"
    EXPECTED_SHA256="${PIPER_SHA256:-}"
    ;;
  *)
    echo "Unsupported architecture: $PIPER_ARCH" >&2
    exit 1
    ;;
esac

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TMP_ARCHIVE="$(mktemp)"
trap 'rm -f "$TMP_ARCHIVE"' EXIT

URL="https://github.com/rhasspy/piper/releases/download/${PIPER_VERSION}/${ASSET}"
echo "Downloading Piper ${PIPER_VERSION} (${ASSET})..."
curl -fsSL "$URL" -o "$TMP_ARCHIVE"

if [ -n "$EXPECTED_SHA256" ]; then
  echo "${EXPECTED_SHA256}  ${TMP_ARCHIVE}" | sha256sum -c -
fi

tar -xzf "$TMP_ARCHIVE" -C "$SCRIPT_DIR"
chmod +x "${SCRIPT_DIR}/piper/piper"

mkdir -p "${SCRIPT_DIR}/piper/voices"
VOICE_BASE="https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/en/en_US/amy/medium/${VOICE_NAME}"
if [ ! -f "${SCRIPT_DIR}/piper/voices/${VOICE_NAME}.onnx" ]; then
  echo "Downloading voice model ${VOICE_NAME}..."
  curl -fsSL "${VOICE_BASE}.onnx" -o "${SCRIPT_DIR}/piper/voices/${VOICE_NAME}.onnx"
  curl -fsSL "${VOICE_BASE}.onnx.json" -o "${SCRIPT_DIR}/piper/voices/${VOICE_NAME}.onnx.json"
fi

echo "Piper installed in ${SCRIPT_DIR}/piper"
