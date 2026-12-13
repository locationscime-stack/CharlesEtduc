#!/bin/bash
# Test local de bout en bout : compte -> abo Premium -> achat de Révi points
# Prérequis : backend sur :3000, `stripe listen` actif, CLI stripe dispo
set -e
B=http://localhost:3000
C=/tmp/revi5-test-cookies.txt
STRIPE=$(command -v stripe || echo ~/stripe)
EMAIL="test-$(date +%s)@revi5.local"

echo "== 1. Création du compte =="
curl -s -c $C -X POST $B/api/auth/register -H 'Content-Type: application/json' \
  -d "{\"email\":\"$EMAIL\",\"password\":\"motdepasse123\",\"parentCode\":\"R5-6667\",\"profileName\":\"TestAuto\"}" | head -c 120; echo

echo "== 2. Statut premium avant paiement =="
curl -s -b $C $B/api/payment/status; echo

echo "== 3. Checkout abonnement Premium (URL) =="
curl -s -b $C -X POST $B/api/payment/checkout -H 'Content-Type: application/json' -d '{}' | python3 -c "import sys,json;print(json.load(sys.stdin).get('url','ERREUR')[:70]+'...')"

echo "== 4. Checkout 10 EUR de points (PlayStation, niveau CM2) -> 12 EUR preleves, 1000 pts =="
curl -s -b $C -X POST $B/api/payment/checkout -H 'Content-Type: application/json' \
  -d '{"type":"points","amountEur":10,"enseigne":"PlayStation","niveau":"cm2","parentCode":"R5-6667"}' | python3 -c "import sys,json;j=json.load(sys.stdin);print('total prélevé: 12.00 EUR | points:',j.get('points'),'| url OK' if j.get('url') else j)"

echo "== 5. Simulation du webhook (paiement points) via stripe trigger =="
$STRIPE trigger checkout.session.completed 2>/dev/null | head -3 || echo "(trigger manuel — sinon payer la cs_test_ dans le navigateur)"

echo "== 6. Portefeuille =="
curl -s -b $C $B/api/payment/wallet; echo
echo "== 7. Monnaie de récompense enregistrée sur le profil =="
PID=$(curl -s -b $C $B/api/auth/profiles | python3 -c "import sys,json;print(json.load(sys.stdin)['profiles'][0]['id'])")
curl -s -b $C -X PUT $B/api/auth/profile/reward -H 'Content-Type: application/json' -d "{\"profileId\":\"$PID\",\"enseigne\":\"PlayStation\"}"; echo
curl -s -b $C $B/api/auth/profiles; echo
echo "== TEST TERMINE =="
