#!/usr/bin/env bash
set -euo pipefail
BASE_URL="${BASE_URL:-http://127.0.0.1:3060}"
EVIDENCE_DIR="${EVIDENCE_DIR:-submission}"
mkdir -p "$EVIDENCE_DIR"
EMAIL="capstone-test-$(date +%s)-$$@example.test"
PASSWORD="Capstone-Test-Only-2026!"
PAYLOAD=$(jq -nc --arg email "$EMAIL" --arg password "$PASSWORD" '{name:"Capstone Test",email:$email,password:$password}')
LOGIN_PAYLOAD=$(jq -nc --arg email "$EMAIL" --arg password "$PASSWORD" '{email:$email,password:$password}')
echo "Listing all gifts"
{ printf "curl -fsS %s/api/gifts\n" "$BASE_URL"; curl -fsS "$BASE_URL/api/gifts" | jq -c .; } | tee "$EVIDENCE_DIR/mainpage"
tail -n 1 "$EVIDENCE_DIR/mainpage" | jq -e 'length == 16' > /dev/null
echo "Registering a test user"
{ printf "curl -fsS -X POST %s/api/auth/register -H 'Content-Type: application/json' -d '%s'\n" "$BASE_URL" "$PAYLOAD"; curl -fsS -X POST "$BASE_URL/api/auth/register" -H "Content-Type: application/json" -d "$PAYLOAD" | jq -c .; } | tee "$EVIDENCE_DIR/register"
tail -n 1 "$EVIDENCE_DIR/register" | jq -e --arg email "$EMAIL" '.user.email == $email' >/dev/null
echo "Logging in the test user"
LOGIN_RESPONSE=$(curl -fsS -X POST "$BASE_URL/api/auth/login" -H "Content-Type: application/json" -d "$LOGIN_PAYLOAD")
TOKEN=$(printf "%s" "$LOGIN_RESPONSE" | jq -er .token)
{ printf "curl -fsS -X POST %s/api/auth/login -H 'Content-Type: application/json' -d '%s'\n" "$BASE_URL" "$LOGIN_PAYLOAD"; printf "%s\n" "$LOGIN_RESPONSE" | jq -c '.token="[redacted - test token]"'; } | tee "$EVIDENCE_DIR/login"
printf "%s" "$LOGIN_RESPONSE" | jq -e --arg email "$EMAIL" '.user.email == $email' >/dev/null
echo "Verifying protected update API"
curl -fsS -X PUT "$BASE_URL/api/auth/update" -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" -d '{"name":"Updated Test User"}' | jq -e '.user.name == "Updated Test User"'
echo "Retrieving a specific gift"
{ printf "curl -fsS %s/api/gifts/429\n" "$BASE_URL"; curl -fsS "$BASE_URL/api/gifts/429" | jq -c .; } | tee "$EVIDENCE_DIR/item_detail"
tail -n 1 "$EVIDENCE_DIR/item_detail" | jq -e '.id == "429"' >/dev/null
echo "Searching by category"
{ printf "curl -fsS --get %s/api/search --data-urlencode category=Kitchen\n" "$BASE_URL"; curl -fsS --get "$BASE_URL/api/search" --data-urlencode category=Kitchen | jq -c .; } | tee "$EVIDENCE_DIR/search_item"
tail -n 1 "$EVIDENCE_DIR/search_item" | jq -e 'length > 0 and all(.[]; .category == "Kitchen")' >/dev/null
echo "All API assertions passed."
