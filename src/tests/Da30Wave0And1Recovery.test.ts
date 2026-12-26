import { describe, expect, it } from "vitest";
import { evaluateCloseoutFreshness, cssAfterGateFixture } from "../mugen/da30/CloseoutFreshness";
import { validateTaskAcceptanceManifest } from "../mugen/da30/TaskAcceptanceManifest";
import { validateEvidenceLineage, validLineageFixture } from "../mugen/da30/EvidenceLineage";
import {
  validateCommandGateRecord,
  passingCommandFixture,
  failingSummaryOnlyFixture,
} from "../mugen/da30/CommandGateCapture";
import {
  validateBrowserEvidenceFacts,
  greenRouteFixture,
  forcedErrorRouteFixture,
} from "../mugen/da30/BrowserEvidenceFacts";
import { compileClaims } from "../mugen/da30/ClaimCompiler";

describe("DA30-007 freshness", () => {
  it("marks css-after-gate fixture stale", () => {
    const v = evaluateCloseoutFreshness(cssAfterGateFixture());
    expect(v.ok).toBe(false);
    expect(v.stale).toBe(true);
    expect(v.reasons.join(" ")).toMatch(/css-after-gate|product changed/i);
  });

  it("accepts clean same-sha record", () => {
    const v = evaluateCloseoutFreshness({
      implementationSha: "abc",
      evidenceSha: "abc",
      producerSha: "abc",
      inputDigests: { a: "1" },
      dirtyExclusions: [],
      inheritance: "same-sha",
      productChangedAfterGate: false,
    });
    expect(v.ok).toBe(true);
  });
});

describe("DA30-011/012 manifests", () => {
  it("validates good manifest and rejects malformed", () => {
    const good = {
      schema: "TaskAcceptanceManifest/v1",
      taskId: "DA29-012",
      claimCeiling: "held scores inventory only",
      clauses: [
        {
          id: "c1",
          evidenceKind: "unit-observation",
          producer: "vitest",
          assertion: "manifest ids unique",
          expectedFailure: "duplicate id rejected",
          revisionPolicy: "exact-sha",
          environment: "node",
          claim: "trace manifest ids are unique",
        },
      ],
    };
    expect(validateTaskAcceptanceManifest(good).ok).toBe(true);
    const bad = {
      schema: "TaskAcceptanceManifest/v1",
      taskId: "X",
      claimCeiling: "held scores inventory only",
      clauses: [
        {
          id: "a",
          evidenceKind: "nope",
          producer: "",
          assertion: "",
          expectedFailure: "",
          revisionPolicy: "bad",
          environment: "",
          claim: "raise scores now",
        },
        { id: "a", evidenceKind: "unit-observation", producer: "p", assertion: "x", expectedFailure: "y", revisionPolicy: "exact-sha", environment: "e", claim: "c" },
      ],
    };
    const r = validateTaskAcceptanceManifest(bad);
    expect(r.ok).toBe(false);
    expect(r.errors.length).toBeGreaterThan(3);
  });
});

describe("DA30-014 lineage", () => {
  it("accepts valid DAG and rejects cycles/tamper shapes", () => {
    expect(validateEvidenceLineage(validLineageFixture()).ok).toBe(true);
    const cyclic = validLineageFixture();
    cyclic[0].cites = ["claim-1"];
    expect(validateEvidenceLineage(cyclic).ok).toBe(false);
    const stale = validLineageFixture();
    stale[0].fresh = false;
    expect(validateEvidenceLineage(stale).ok).toBe(false);
  });
});

describe("DA30-016 command gates", () => {
  it("accepts raw capture and rejects summary-only", () => {
    expect(validateCommandGateRecord(passingCommandFixture()).ok).toBe(true);
    expect(validateCommandGateRecord(failingSummaryOnlyFixture()).ok).toBe(false);
  });
});

describe("DA30-017 browser facts", () => {
  it("validates green and forced-error routes", () => {
    expect(validateBrowserEvidenceFacts(greenRouteFixture()).ok).toBe(true);
    const err = forcedErrorRouteFixture();
    expect(validateBrowserEvidenceFacts(err).ok).toBe(true);
    expect(err.result).toBe("fail");
    expect(err.consoleErrors.length).toBeGreaterThan(0);
  });
});

describe("DA30-019 claim compiler", () => {
  it("blocks stale and score claims without adjudication", () => {
    const r = compileClaims({
      claimCeiling: "inventory only; scores held",
      clauseResults: [
        { id: "1", status: "pass", claim: "trace ids unique" },
        { id: "2", status: "stale", claim: "old" },
        { id: "3", status: "pass", claim: "score movement authorized" },
      ],
      scoreAdjudicationPassed: false,
    });
    expect(r.allowed).toContain("trace ids unique");
    expect(r.blocked.some((b) => b.includes("stale"))).toBe(true);
    expect(r.blocked.some((b) => b.includes("score") || b.includes("widening"))).toBe(true);
  });
});
