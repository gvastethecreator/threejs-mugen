# Roadmap Navigation

Last updated: 2026-08-01

## Current implementation route — official parity queue (2026-08-01)

Start with the
[official M.U.G.E.N / Ikemen-GO comparison](research/2026-07-30-official-mugen-ikemen-roadmap-comparison.md),
then the [execution board](ROADMAP_EXECUTION_BOARD.md). T424-T438 and T463/T469 are
closed-bounded; T472 is the preceding closed-bounded hit-fall cursor after T469,
T473 is the closed recovery-default slice, T474 is the closed localcoord
fall-velocity slice, T475 is the closed airborne-only `air.fall` slice, T476 is
the closed horizontal `down.velocity` X slice, and T477 is the closed signed
`fall.xvelocity` bounce slice. T471 is the active content cursor.
T426 is closed-bounded after
its direct roster/stage consumer, browser reimport, and final gates; T427 is
closed-bounded after real ZSS source-to-runtime proof; T428 is closed-bounded
after its live wrapper proof. T429/T430/T431/T432 are closed after trace/type/
suite/build proof; T433 is closed with raw-CNS positive paused cadence, T434
with normal trigger-count semantics, T435 with `StateDef -2`, T436 with
`StateDef -3` plus its no-`stateOwner` boundary, T437 with imported CMD
`StateDef -1` setup persistence, T438 with imported CMD `persistent = 0`, and
T463/T464 add the bounded static State -1 `ChangeState` zero and interval-two
routes (`88931500` / `3681fafa`); T465 advances default guard timing while
preserving authored `GetHitVar` values (issue 50); T466 carries
`airguard.ctrltime` through the same HitDef/projectile seam (issue 51); T467
adds `air.hittime` with its official 20-tick omitted default across HitDef/
ModifyHitDef/Projectile (issue 52); T468 closes fall precedence and T469
closes down timing/velocity (issues 53-54). T472 carries explicit
`down.bounce` through direct/projectile fall metadata and gates `HitFallVel`
(issue 57). Its 198 focused tests, 324/3294 full suite, typecheck/build/
boundaries and 682/682 trace gates pass; exact Common1 default and landing
parity remain open. T473 (issue 58) is now closed-bounded: enabled direct/projectile
falls default omitted recovery to `recover=1`, `recovertime=4`, while explicit
values and disabled falls stay intact. T474 (issue 59) now scales omitted
`fall.yvelocity` from fighter/projectile localcoord width while preserving
authored fall and hit velocities. T475 (issue 60) keeps `air.fall` separate from
base `fall` and selects it only for airborne defenders. T476 (issue 61) carries
authored/default `down.velocity` X into lying-target direct and projectile
contacts with the official attacker-relative sign. T477 (issue 62) keeps
authored `fall.xvelocity` signed at bounce time instead of mirroring it by
attacker/projectile facing.

Use issue 09 for the closed current state-chain contract, issue 10 for the
closed P2 source-epoch decision, issue 11 for closed imported `select.def`,
and issue 12 for the closed live ZSS path, issue 13 for the closed HitPause
wrapper proof, then issues 14-23 and 48-54 for the closed persistence and guard/hit
timing slices; issues 57-62 are now closed-bounded. The DA32 and
older selectors below remain evidence/control context;
they do not override this new implementation queue. Scores and delivery
authority remain held.

For the new content lane use [ROADMAP_CONTENT_PACK.md](ROADMAP_CONTENT_PACK.md):
T439-T444 are six original satirical fighters, T445 is VFX/FightFX, T446 is
parallax stages, T447 is roster/runtime integration, T448 is original homage
costumes, and T449-T456 are eight classic-uniform recolors. T461 is the active
sober/Baki-style fighter regeneration lane; T462 is closed-bounded for the
four parallax stages after browser and scroll proof. T457-T460 cover palettes,
SFF, collision QA and traces. T470 closes the all-character spritesheet
coverage audit and T471 is the active provider-row regeneration. Bruno Giro has
four fresh rows with provenance, alignment and hash-bound runtime previews;
aggregate identity/contract gates remain open. Issues 24-47
and 55-56 are the task contracts; issues 57-62 remain on the official runtime
lane and must not be mixed with spritesheet/provider evidence.
do not mix their art evidence into compatibility scores.

## Current audit route — post-DA32-026 (2026-07-28)

Start with the
[post-DA32-026 audit](research/2026-07-28-daily-roadmap-architecture-audit-post-da32-026.md),
[ADR 0073](adr/0073-studio-source-write-recovery-journal.md) and the active
[DA32 roadmap](DA32_NEXT_PROGRAM_ROADMAP.md). The audit closed at `1b1ba28f`;
formal/global is `f5f2315e`; focal runtime is T416/T417; focal Studio is
DA32-026; source is 05b/4aa. The machine record stays DA30-120, human
adjudication stays DA30-020, and scores stay
`65 / 36 / 20 / 10-12 / 6-8 / 25`.

Route the next work through P0 control, P1 Studio recovery, P2 real shell and
P3 replay plus a second legal import. Review source families before more I2
runtime work.

## Historical audit route — post-DA30-120

Start with the
[post-DA30-120 audit](research/2026-07-27-daily-roadmap-architecture-audit-post-da30-120.md)
and [DA31 roadmap](DA31_EVIDENCE_ADOPTION_ROADMAP.md). Machine control records
DA30-120; the safe proposed human cursor is DA30-020 pending the clause ledger.
Audit HEAD is `67481fbc`; formal/global is `ee23122f`; focal is T406; broad
visual/product is T342; source is 05b/4aa; backlog is Entry 615. Scores stay
`65 / 36 / 20 / 10-12 / 6-8 / 25`.

Generated selectors describe the machine record. Human implementation routing
starts with DA31-002…008, then follows the five phases in the DA31 roadmap.

## Historical audit route — post-DA30-025

Start with [AUTHORITY_SELECTOR.md](AUTHORITY_SELECTOR.md) and the
[post-DA30-025 audit](research/2026-07-27-daily-roadmap-architecture-audit-post-da30-025.md).
Generated control records DA30-025, while the audit disputes written completion
for DA30-021/024/025. Current HEAD is `c2245fe8`; formal/global observation is
`27b88f0a`; browser observations are `c47cfa4e`; focal remains T406; broad
visual/product remains T342; scores stay `65 / 36 / 20 / 10-12 / 6-8 / 25`.

Next order: adjudicate the three gate records, materialize their clause
manifests, rerun the full formal gate, repair semantic Play and Studio/Inspect
journeys, then execute DA30-026 input lifecycle. DA30-027…120 remain a
dependency graph; non-consecutive accepted models do not close live consumers.

This is the fast map for agents and humans who need to know where to look, what to update, and when a task is allowed to claim progress.

## Current authority selector

**Human authority:** [AUTHORITY_SELECTOR.md](AUTHORITY_SELECTOR.md) ·
[post-DA30-120 audit](research/2026-07-27-daily-roadmap-architecture-audit-post-da30-120.md) ·
[DA31 roadmap](DA31_EVIDENCE_ADOPTION_ROADMAP.md)

- `recordedThrough`: **DA30-120** (machine)
- `adjudicatedThrough`: **DA30-020** (written-clause ceiling)
- formal/global: **`ee23122f`**; audit HEAD: **`67481fbc`**
- DA29 remains unadjudicated; scores held
- historical formal/global: **`a6e91520`** with a summary-only DA29-002 record
- focal: **T406** `07ad9227`
- visual/product: **T342** `1085badb` (DA28 browser routes are bounded children)
- source: epoch dual pins 05b / 4aa (juggle=`same`)
- proposed next queue: **DA30-001…010**
- scores held: `65 / 36 / 20 / 10-12 / 6-8 / 25`.

The machine selector still says DA29-200 and is quarantined until DA30-003/004
replace the split control source. Plan sources:
[DA29 completion audit](research/2026-07-27-da29-completion-audit-and-da30-recovery.md),
[DA30 recovery roadmap](DA30_RECOVERY_ROADMAP.md), and
[DA29 master plan](MASTER_REVIEW_ROADMAP.md).

The T287/T288 selectors below are **historical**.

Historical 2026-07-18 cursors: implementation HEAD `a12a2672`; maximum ledger Entry
562; latest closed lane T288. The latest broad checkpoint remains the T287
233/233-file, 2484/2484-test, TypeScript 7.0.2, 633/633-trace, and 64-browser
path result; T288's current focused checkpoint is 5 files / 392 tests plus
TypeScript 7. T266-T268 and Wayfinder 256 remain historical
control references. The current cross-lane task contract is
`docs/research/2026-07-18-daily-roadmap-architecture-audit-post-wayfinder-256.md`.
Use lane-specific reports for evidence; do not project Wayfinder 256's
230/230-file, 2388/2388-test result onto later HEADs; use the T266-T268 grouped
checkpoint for current runtime evidence. Keep the
HEAD, numbered backlog, and Wayfinder cursors separate.

T288 current claim: the T287 shutter edge now resets root position/state,
animation/control, transient actor state, command history, and owner-scoped
effects before the fighter pass while preserving resources, variables, team
state, and compatibility history. Exact global asset clearing, announcements/
display suppression, dialogue,
Common1/ZSS, teams/Turns, rollback/netplay, and full parity remain open. See
`docs/reports/2026-07-18-round-intro-skip-character-reset-closeout.md`.

## Start Here

For any non-trivial pass, read in this order:

1. `AGENTS.md`
2. `CONTEXT.md`
3. `docs/ROADMAP_NAVIGATION.md`
4. `docs/ROADMAP_PROGRESS_SYSTEM.md`
5. `docs/ROADMAP_PACKAGE_MILESTONES.md`
6. `docs/ROADMAP_EXECUTION_BOARD.md`
7. `docs/ROADMAP_CONTINUITY_GUIDE.md`
8. Relevant `.scratch/roadmap/issues/<NN>-*.md`

For a status answer, also read:

1. `docs/PORT_COMPLETION_SCORECARD.md`
2. `docs/PROGRESS_TRACKER.md`

For architecture or source-of-truth changes, also read:

1. `docs/adr/`
2. `docs/ARCHITECTURE.md`
3. `docs/ENGINE_PORT_ARCHITECTURE.md`
4. `docs/MODULE_BOUNDARY_CONTRACT.md`

## Ownership Map

| Question | Source |
| --- | --- |
| What rules should agents follow? | `AGENTS.md` |
| What is this product/engine trying to become? | `CONTEXT.md` |
| What is the current queue? | `docs/ROADMAP_EXECUTION_BOARD.md` |
| What package should move next? | `docs/ROADMAP_PACKAGE_MILESTONES.md` |
| What are the next 10 build slices? | `docs/NEXT_BUILD_ROADMAP.md` |
| How far are we from playable/full ports? | `docs/PORT_COMPLETION_SCORECARD.md` |
| What changed recently? | `docs/BUILD_EXECUTION_BACKLOG.md` |
| What is the compact current truth? | `docs/PROGRESS_TRACKER.md` |
| What gates define done? | `docs/ROADMAP_PROGRESS_SYSTEM.md` and `docs/QA_AND_ACCEPTANCE_GATES.md` |
| What are the phase-by-phase delivery checkpoints? | `docs/DELIVERY_ROADMAP.md` |
| How do we continue long-running work without drifting? | `docs/ROADMAP_CONTINUITY_GUIDE.md` |
| What checklist should I follow for this task type? | `docs/ROADMAP_OPERATIONAL_CHECKLIST.md` |
| What can the runtime currently support? | `docs/SUPPORTED_FEATURES.md` and `docs/CONTROLLER_SUPPORT_REGISTRY.md` |
| What must Studio become? | `docs/ENGINE_STUDIO_ROADMAP.md` and `docs/INTERFACE_SYSTEM.md` |
| What must generated assets prove? | `docs/GENERATED_ASSET_QA_CONTRACT.md` |
| What is only scanner-level IKEMEN work? | `docs/IKEMEN_GO_REFERENCE.md` and `docs/COMPATIBILITY_PROFILES.md` |
| What is shared-core vs fighting-specific? | `docs/MODULE_BOUNDARY_CONTRACT.md` |
| Which "latest" checkpoint belongs to which lane? | `docs/ROADMAP_PROGRESS_SYSTEM.md#checkpoint-taxonomy` |

## Decision Tree

Use this quick route when a task is broad:

| If task asks for... | Treat as | Open next |
| --- | --- | --- |
| AGENTS, setup-project, tracker, roadmap, progress docs, closeout rules | G1 project control | `.scratch/roadmap/issues/06-roadmap-control-and-qa-ledger.md` |
| Imported character behavior, CNS/CMD/trigger/controller semantics, Common1, guard/fall/recovery | R1 runtime compatibility | `.scratch/roadmap/issues/01-runtime-compatibility-gates.md` |
| Moving mutable match behavior out of `PlayableMatchRuntime` | R2 runtime ownership | `.scratch/roadmap/issues/01-runtime-compatibility-gates.md` |
| Studio Evidence/Build/Assets/Debug workflow | S1 Studio trust chain | `.scratch/roadmap/issues/02-studio-evidence-workflow.md` |
| Generated fighters, imagegen, sprite atlas, locomotion/scale QA | A1 generated assets | `.scratch/roadmap/issues/03-generated-assets-pipeline.md` |
| Ikemen-GO docs/source scan, ZSS/Lua/config/screenpack detection | I1 scanner | `.scratch/roadmap/issues/04-ikemen-scan-and-reference.md` |
| Explicit-profile IKEMEN scheduling, pause, team topology, root participation, activation, or tag-runtime semantics | I2 bounded runtime | `.scratch/roadmap/issues/07-ikemen-runtime-topology.md` |
| Shared engine contracts, module boundaries, future platformer support | M1 modular boundary | `.scratch/roadmap/issues/05-modular-engine-boundaries.md` |

If a task spans more than one row, pick the row that changes executable behavior first, then update the control docs that became stale.

## Package Lanes

| Lane | Current goal | Issue |
| --- | --- | --- |
| R1 runtime compatibility | KFM/Common1, FightFX/common assets, guard/fall/recovery precision. | `.scratch/roadmap/issues/01-runtime-compatibility-gates.md` |
| R2 runtime ownership | Move mutable match behavior behind named worlds/systems. | `.scratch/roadmap/issues/01-runtime-compatibility-gates.md` |
| S1 Studio trust chain | Evidence and Build share one status/next-action contract. | `.scratch/roadmap/issues/02-studio-evidence-workflow.md` |
| A1 generated assets | Prompt/source/atlas/QA/collision/playtest provenance. | `.scratch/roadmap/issues/03-generated-assets-pipeline.md` |
| I1 IKEMEN scanner | More recognized/unsupported/unknown scanner findings. | `.scratch/roadmap/issues/04-ikemen-scan-and-reference.md` |
| I2 IKEMEN bounded runtime | Source-pinned, profile-gated runtime semantics with explicit consumer isolation and trace claims. | `.scratch/roadmap/issues/07-ikemen-runtime-topology.md` |
| M1 modular engine | One shared contract proven free of fighting leakage. | `.scratch/roadmap/issues/05-modular-engine-boundaries.md` |
| G1 roadmap control | Keep docs, issue tracker, gates, and claims synchronized. | `.scratch/roadmap/issues/06-roadmap-control-and-qa-ledger.md` |

## Score Movement Rules

Scores move only when evidence moves.

Allowed score evidence:

- focused unit/integration tests for parser, compiler, runtime, or boundary behavior
- `pnpm qa:trace` artifacts/checksums for compatibility behavior
- `pnpm qa:smoke` plus screenshot inspection for visible runtime, renderer, Studio, sprite, stage, or debug UI work
- private fixture evidence when the fixture exists locally
- exported build/package evidence for Studio or modular-engine claims

Not score evidence:

- docs-only cleanup
- UI mockups without data binding
- parser counts without execution/reporting gates
- generated/native assets counted as imported MUGEN compatibility
- IKEMEN scanner findings counted as IKEMEN execution

## Claim Checklist

Every meaningful closeout should answer:

```txt
Changed:
Evidence:
Claim allowed:
Claim blocked:
Next:
```

Compatibility claims must name the trace, test, fixture, checksum, or browser evidence that proves them.

## Setup-Project Profile

Current setup:

- Agent file: `AGENTS.md`
- Parent router: `workspace/mugen-sandbox-prototypes\AGENTS.md` only points agents into this repo.
- Issue tracker: local markdown under `.scratch/<feature-slug>/`
- Triage labels: canonical `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`
- Domain layout: single-context repo with root `CONTEXT.md` and ADRs under `docs/adr/`
- GitHub remote: present, but not the working issue tracker unless user asks

See:

- `docs/agents/issue-tracker.md`
- `docs/agents/triage-labels.md`
- `docs/agents/domain.md`
- `docs/ROADMAP_PACKAGE_MILESTONES.md`
- `docs/NEXT_BUILD_ROADMAP.md`

## Continuity Guide

Use `docs/ROADMAP_CONTINUITY_GUIDE.md` when a task asks to continue the broader port, update the roadmap, or choose the next autonomous implementation slice. It summarizes the active horizon, continuity rules, workstream ladder, documentation update matrix, and closeout template. Use `docs/NEXT_BUILD_ROADMAP.md` when the question is "what should we actually build next?" and the package ladder is already understood.

## Anti-Drift Rules

- Do not raise port scores from docs-only work.
- Do not call scanner support runtime support.
- Do not fold I2 runtime evidence back into I1 scanner counts or infer tag/team gameplay from structural root ownership.
- Do not call generated/native roster compatibility with imported MUGEN.
- Do not bundle commercial or third-party characters.
- Do not close an issue without evidence and blocked claims.
- Do not start platformer or generic SDK runtime work before fighting contracts stay green.
- Do not treat the latest overall backlog entry as the latest runtime checkpoint unless it is actually runtime/port evidence.
