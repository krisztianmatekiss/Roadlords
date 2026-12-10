# Superseded slot economy specifications

These V4.99–V5.2 test fixtures describe the former mandatory economy buildings,
combined production upgrade and exponential output. They are retained as history,
not executed against the replacement V5.3 rules.

The default suite now verifies the new specification in:
- tests/slot-economy-rework.cjs: resource-specific purchases, linear effects,
  price/limit guards, unique buildings, initial access, permanent seals, mixed
  offers, responsive capital/tiles and actual price clicks;
- tests/slot-network.cjs: host-authoritative actions and full snapshots for all
  three factions, including independent resource levels and replay protection;
- tests/slot-seal-combat.cjs: unit-local branch mechanics and resurrection;
- tests/slot-campaign-and-ai.cjs: rewards, legacy economic starter migration,
  the boss and six full twenty-minute AI pairings.

The legacy combat, rendering, campaign and multiplayer suites remain enabled.
