# STATE

Phase: feature freeze; authorized fixes, rehearsal and submission only
Updated: 1797387422
AVAILABLE: CER-003 CER-004 CER-005 CER-006 CER-007 CER-008 CER-009 
CLAIMED: CER-002 
BLOCKED: -
REVIEW: CER-001 
INTEGRATED: -
CANCELLED: -

Claims (first 24; status --task ID shows detail):
CER-001 | REVIEW | alexis-1 | until 1797377682
CER-002 | CLAIMED | crismmolina-1 | until 1797366994 (EXPIRED: release --expired --read-summary TOKEN)

Blockers: BLOCKED tasks; use status --task ID --summary.
Current decisions (last 5):
- 1797364294 | CER-002 | Node sin dependencias; CLABE/trackingKey enmascarados al guardar | Why: spike corre sin npm install mientras CER-001 está en review
- 1797387422 | deadline freeze/event/1797375987 | FREEZE_DEMO_FIXES_ONLY | New claims only with Freeze-Allowed: yes; respect authorization.
- 1797387422 | deadline lease/CER-002/1797366994 | REQUIRES_RECOVERY | Claim kept; read the summary and use release --expired --read-summary. No work is deleted.

Global next step: available P0; else review PRs, tests, demo, rehearsal.
Why: bounded snapshot to resume without rereading history.
