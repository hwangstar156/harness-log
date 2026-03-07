#!/bin/bash
while true; do
  output=$(cat PROMPT.md | claude --dangerously-skip-permissions --output-format=stream-json --verbose)
  echo "$output"
  if echo "$output" | grep -q "RALPH_DONE"; then
    echo "모든 스펙 구현 완료!"
    break
  fi
  sleep 5
done
