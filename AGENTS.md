# Take My Meds engineering instructions

This prompt and subsequently approved design documents are authoritative. Do not repeat completed discovery or reopen approved decisions without concrete evidence of a material problem. Understand affected code and integration points, prefer browser-native capabilities, avoid speculative scope, and stop at agreed acceptance criteria.

Perform routine planning, implementation, focused verification, and documentation autonomously. Ask the owner only for material architectural decisions, genuinely ambiguous requirements with product impact, significant safety/privacy/license/data-integrity concerns, or blockers. Explain the evidence, alternatives, tradeoffs, and recommendation.

Use least privilege and CLI/repository tools. Never claim an operation that did not complete. Use `main` for ordinary authorized work; do not force-push, rewrite history, or discard existing work.

Test proportionately, with extra care for scheduling, persistence, privacy, and medication data. Record exact checks and outcomes in HANDOFF.md. Do not add dependencies when native browser features suffice; prefer permissive licenses and document meaningful dependency decisions.

This app organizes personal records; it does not provide medical advice. Never infer safety, recommend doses or treatment changes, treat absent records as proof of no medication use, or silently alter history. Use synthetic test data, render user input safely, and do not transmit medication information.
