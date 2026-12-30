#!/usr/bin/env bash
set -eu

url="http://localhost:$1/iframe.html"
while (( SECONDS < 180 )) && kill -0 "$2" 2>/dev/null; do
  if curl -fs --max-time 10 "$url" -o /dev/null; then
    echo "Storybook готов ($url)"
    exit 0
  fi
  sleep 2
done

echo "::error::Storybook недоступен ($url), время ожидания ${SECONDS} с"
tail -n 40 "$3"
exit 1
