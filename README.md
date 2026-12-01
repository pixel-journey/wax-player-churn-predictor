# wax-player-churn-predictor

Educational **retention-risk score** from activity features (recency, frequency drop, consistency, depth).

Fixed teaching weights only — not a trained model, not a Hyperion reader, and not authorization for outreach automation. Fixture labels used in tests are not Antelope account names.

Locked demos: at-risk **79** (`high`), active **8** (`low`). `compareChurnRisk` → Δ **71**.

```bash
npm install && npm test && npm run dev
```

| Doc | Role |
| --- | --- |
| [EDUCATION.md](./EDUCATION.md) | Weighted sum, bands, attack table |
| [POLICY.md](./POLICY.md) | Scope boundaries |
| [SECURITY.md](./SECURITY.md) | Soft-signal honesty |

Helpers: `scoreChurnRisk`, `scoreCohort`, **`compareChurnRisk`**.

Related: [behavioral anomaly detector](https://github.com/pixel-journey/wax-behavioral-anomaly-detector).

Official context: [docs.wax.io](https://docs.wax.io/).

MIT — Pixel Journey
