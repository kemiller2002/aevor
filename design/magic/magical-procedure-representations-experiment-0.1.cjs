"use strict";

// Deterministic analytical fixture for magical-procedure-representations-prototype-0.1.md.
// The categories and outcomes are authored hypotheses, not canonical mechanics.

const assert = require("node:assert/strict");

const actors = {
  practicedManual: {
    id: "practiced-manual",
    scopes: new Set(["manual-dual-pulse", "routine-diagnosis"]),
  },
  practicedApparatus: {
    id: "practiced-apparatus",
    scopes: new Set(["apparatus-operation"]),
  },
  reader: { id: "reader", scopes: new Set() },
};

const baseline = Object.freeze({
  alignment: "accessible",
  resistance: "clear",
  responder: "available",
  planarObservationInterface: "accessible",
  isolated: false,
});

const methods = {
  manualOriginal: {
    activity: "execute",
    execution: "manual",
    signal: "dual",
    receiver: "original-paired",
    calibrated: false,
  },
  apparatusOriginal: {
    activity: "execute",
    execution: "apparatus",
    signal: "dual",
    receiver: "original-paired",
    calibrated: true,
  },
};

const receiverTruth = Object.freeze({
  "original-paired": "compatible",
  "lookalike-copy": "incompatible",
  "verified-paired-alternate": "compatible",
  "untested-substitute": "unknown",
});

function cloneState(overrides = {}) {
  return { ...baseline, ...overrides };
}

function withMethod(base, overrides = {}) {
  return { ...base, ...overrides };
}

function hasScope(actor, method) {
  if (method.execution === "manual") return actor.scopes.has("manual-dual-pulse");
  if (method.execution === "apparatus") {
    return actor.scopes.has("apparatus-operation") && method.calibrated;
  }
  return false;
}

function evaluate({ actor, state, method, audience = 0, sharedCopies = 0 }) {
  if (method.activity === "read") {
    return {
      status: "information-only",
      adjudication: "none",
      intendedManifestation: false,
      actualInteraction: false,
      residualInteraction: false,
      humanExposure: sharedCopies > 0,
      planarExposure: false,
      competenceRetained: true,
    };
  }

  if (state.isolated) {
    return {
      status: "isolated",
      adjudication: "none",
      intendedManifestation: false,
      actualInteraction: false,
      residualInteraction: false,
      humanExposure: audience > 0,
      planarExposure: false,
      competenceRetained: true,
    };
  }

  const receiver = receiverTruth[method.receiver];
  if (receiver === "unknown") {
    return {
      status: "unresolved-substitution",
      adjudication: "precommit-truth-or-run-bounded-experiment",
      intendedManifestation: false,
      actualInteraction: false,
      residualInteraction: false,
      humanExposure: audience > 0,
      planarExposure: false,
      competenceRetained: true,
    };
  }

  if (!hasScope(actor, method)) {
    return {
      status: "execution-uncertain",
      adjudication: "core-resolution-if-meaningful-or-practice-first",
      intendedManifestation: false,
      actualInteraction: false,
      residualInteraction: false,
      humanExposure: audience > 0,
      planarExposure: false,
      competenceRetained: true,
    };
  }

  const executionCorrect = method.signal === "dual";
  const interfaceAvailable = state.alignment === "accessible";
  const substrateCompatible = receiver === "compatible";
  const actualInteraction = executionCorrect && interfaceAvailable && substrateCompatible;
  const intendedManifestation =
    actualInteraction && state.resistance === "clear" && state.responder === "available";
  const residualInteraction = actualInteraction && !intendedManifestation;
  const planarExposure =
    actualInteraction && state.planarObservationInterface === "accessible";

  let status = "inert";
  if (intendedManifestation) status = "reply";
  else if (residualInteraction) status = "interaction-without-reply";

  return {
    status,
    adjudication: "routine-no-roll",
    intendedManifestation,
    actualInteraction,
    residualInteraction,
    humanExposure: audience > 0 || intendedManifestation,
    planarExposure,
    competenceRetained: true,
  };
}

function learnByCoachedPractice(actor) {
  return {
    ...actor,
    id: `${actor.id}-after-supported-practice`,
    scopes: new Set([...actor.scopes, "manual-dual-pulse"]),
  };
}

const cases = [
  {
    id: "R01",
    group: "routine",
    description: "Practiced manual operation under demonstrated conditions",
    input: { actor: actors.practicedManual, state: cloneState(), method: methods.manualOriginal },
    expected: { status: "reply", adjudication: "routine-no-roll", actualInteraction: true },
  },
  {
    id: "R02",
    group: "routine",
    description: "Stable repetition produces the same bounded result",
    input: { actor: actors.practicedManual, state: cloneState(), method: methods.manualOriginal },
    expected: { status: "reply", intendedManifestation: true },
  },
  {
    id: "R03",
    group: "routine",
    description: "Practiced operation of a calibrated apparatus",
    input: {
      actor: actors.practicedApparatus,
      state: cloneState(),
      method: methods.apparatusOriginal,
    },
    expected: { status: "reply", adjudication: "routine-no-roll" },
  },
  {
    id: "K01",
    group: "competence",
    description: "Reading privately is information access, not execution or practice",
    input: {
      actor: actors.reader,
      state: cloneState(),
      method: { activity: "read" },
      sharedCopies: 0,
    },
    expected: {
      status: "information-only",
      actualInteraction: false,
      humanExposure: false,
      planarExposure: false,
    },
  },
  {
    id: "K02",
    group: "competence",
    description: "Distributing a text can create human information exposure only",
    input: {
      actor: actors.reader,
      state: cloneState(),
      method: { activity: "read" },
      sharedCopies: 3,
    },
    expected: { status: "information-only", humanExposure: true, planarExposure: false },
  },
  {
    id: "K03",
    group: "competence",
    description: "Handbook access alone does not establish manual competence",
    input: { actor: actors.reader, state: cloneState(), method: methods.manualOriginal },
    expected: {
      status: "execution-uncertain",
      adjudication: "core-resolution-if-meaningful-or-practice-first",
      actualInteraction: false,
    },
  },
  {
    id: "K04",
    group: "competence",
    description: "Supported practice can establish a bounded practical scope",
    input: {
      actor: learnByCoachedPractice(actors.reader),
      state: cloneState(),
      method: methods.manualOriginal,
    },
    expected: { status: "reply", adjudication: "routine-no-roll", competenceRetained: true },
  },
  {
    id: "C01",
    group: "changing conditions",
    description: "Closed alignment makes a competent attempt inert without erasing competence",
    input: {
      actor: actors.practicedManual,
      state: cloneState({ alignment: "closed" }),
      method: methods.manualOriginal,
    },
    expected: {
      status: "inert",
      actualInteraction: false,
      planarExposure: false,
      competenceRetained: true,
    },
  },
  {
    id: "C02",
    group: "changing conditions",
    description: "Restored alignment permits the same competent method to work again",
    input: { actor: actors.practicedManual, state: cloneState(), method: methods.manualOriginal },
    expected: { status: "reply", competenceRetained: true },
  },
  {
    id: "C03",
    group: "changing conditions",
    description: "Collective resistance can suppress reply while real interaction remains",
    input: {
      actor: actors.practicedManual,
      state: cloneState({ resistance: "resistant" }),
      method: methods.manualOriginal,
    },
    expected: {
      status: "interaction-without-reply",
      actualInteraction: true,
      residualInteraction: true,
      planarExposure: true,
      competenceRetained: true,
    },
  },
  {
    id: "C04",
    group: "changing conditions",
    description: "A silent other side is not proof of failed execution",
    input: {
      actor: actors.practicedManual,
      state: cloneState({ responder: "silent" }),
      method: methods.manualOriginal,
    },
    expected: {
      status: "interaction-without-reply",
      actualInteraction: true,
      residualInteraction: true,
    },
  },
  {
    id: "C05",
    group: "changing conditions",
    description: "Physical isolation prevents interaction but preserves learned capability",
    input: {
      actor: actors.practicedManual,
      state: cloneState({ isolated: true }),
      method: methods.manualOriginal,
    },
    expected: { status: "isolated", actualInteraction: false, competenceRetained: true },
  },
  {
    id: "S01",
    group: "substitution",
    description: "A lookalike receiver does not copy its historical pairing",
    input: {
      actor: actors.practicedManual,
      state: cloneState(),
      method: withMethod(methods.manualOriginal, { receiver: "lookalike-copy" }),
    },
    expected: { status: "inert", actualInteraction: false },
  },
  {
    id: "S02",
    group: "substitution",
    description: "A separately verified paired receiver can substitute",
    input: {
      actor: actors.practicedManual,
      state: cloneState(),
      method: withMethod(methods.manualOriginal, { receiver: "verified-paired-alternate" }),
    },
    expected: { status: "reply", actualInteraction: true },
  },
  {
    id: "S03",
    group: "substitution",
    description: "A calibrated apparatus can reproduce the required dual signal",
    input: {
      actor: actors.practicedApparatus,
      state: cloneState(),
      method: methods.apparatusOriginal,
    },
    expected: { status: "reply", actualInteraction: true },
  },
  {
    id: "S04",
    group: "substitution",
    description: "A single-channel apparatus is not equivalent",
    input: {
      actor: actors.practicedApparatus,
      state: cloneState(),
      method: withMethod(methods.apparatusOriginal, { signal: "single" }),
    },
    expected: { status: "inert", actualInteraction: false },
  },
  {
    id: "S05",
    group: "substitution",
    description: "An untested substitute remains unresolved before use",
    input: {
      actor: actors.practicedManual,
      state: cloneState(),
      method: withMethod(methods.manualOriginal, { receiver: "untested-substitute" }),
    },
    expected: {
      status: "unresolved-substitution",
      adjudication: "precommit-truth-or-run-bounded-experiment",
      actualInteraction: false,
    },
  },
  {
    id: "E01",
    group: "exposure",
    description: "Private practice can reduce ordinary witnesses without blocking planar observation",
    input: {
      actor: actors.practicedManual,
      state: cloneState({ resistance: "resistant" }),
      method: methods.manualOriginal,
      audience: 0,
    },
    expected: { humanExposure: false, planarExposure: true, actualInteraction: true },
  },
  {
    id: "E02",
    group: "exposure",
    description: "Witnessed operation exposes the activity through both available channels",
    input: {
      actor: actors.practicedManual,
      state: cloneState({ resistance: "resistant" }),
      method: methods.manualOriginal,
      audience: 2,
    },
    expected: { humanExposure: true, planarExposure: true, actualInteraction: true },
  },
  {
    id: "E03",
    group: "exposure",
    description: "Actual interaction without an accessible planar observation interface is not detected",
    input: {
      actor: actors.practicedManual,
      state: cloneState({
        responder: "silent",
        planarObservationInterface: "inaccessible",
      }),
      method: methods.manualOriginal,
      audience: 1,
    },
    expected: {
      status: "interaction-without-reply",
      humanExposure: true,
      planarExposure: false,
      actualInteraction: true,
    },
  },
];

const observations = {
  reply: "The optical field returned a novel bounded pulse.",
  "interaction-without-reply": "The local meter moved; no reply appeared.",
  inert: "No optical reply or established interaction cue appeared.",
  isolated: "The isolated assembly produced no established interaction cue.",
  "execution-uncertain": "No causal outcome is applied until execution is resolved.",
  "unresolved-substitution": "Compatibility has not been established.",
  "information-only": "A record was read; no procedure was attempted.",
};

function notebookProjection(result) {
  return {
    observation: observations[result.status],
    inference: "Record separately; explanation remains revisable.",
    confidence: "observed",
    nextTest: "Change one discriminating condition if useful and safe.",
  };
}

const representations = {
  manuscript: {
    artifact: "Ashmere fragment 4B",
    provenance: "copy of a damaged fictional source; translator uncertain",
    transcription: "Set the answering glass eastward in bronze at first light; give both calls together.",
    translationUncertainties: ["answering", "first light", "calls"],
    authorClaims: ["The honored dead answer."],
  },
  notebook: {
    question: "Does the procedure answer under the present conditions?",
    method: "Original paired receiver; demonstrated dual signal.",
    conditionsObserved: ["alignment indicator open", "apparatus calibrated"],
    observation: "The optical field returned a novel bounded pulse.",
    inference: "A responsive source is supported; identity remains unresolved.",
    confidence: "supported",
    nextTest: "Repeat a novel challenge and compare an isolated control.",
    sharing: "One laboratory copy; no public distribution.",
  },
  handbook: {
    procedureId: "ANS-1",
    status: "demonstrated within listed scope",
    goal: "Exchange bounded optical pulses; no matter transfer established.",
    requiredSetup: ["paired receiver", "accessible alignment", "dual signal"],
    competenceScope: ["practiced manual dual pulse", "or calibrated apparatus operation"],
    successCues: ["novel bounded return pulse"],
    failureCues: ["meter movement without reply", "no established interaction cue"],
    verifiedSubstitutions: ["verified paired alternate", "calibrated dual-signal apparatus"],
    contradictedSubstitutions: ["unpaired lookalike", "single-channel reproduction"],
    stopAndIsolate: ["disconnect and isolate receiver"],
    exposureNotice: "Actual interaction may be observable through the connected interface; ordinary witnesses and records are separate.",
    unresolved: ["remote identity", "general pairing method", "all resistance causes"],
  },
  gm: {
    procedureId: "ANS-1",
    actualMechanism: "A historical receiver pairing plus accessible alignment carries a simultaneous dual optical signal.",
    causalDependencies: ["compatible pairing", "accessible alignment", "correct dual signal"],
    incidentalInstructions: ["bronze mounting", "eastward orientation"],
    proxyInstructions: ["first light was a historical alignment proxy"],
    currentState: { resistance: "clear", responder: "available" },
    transitionRules: ["resistance can suppress reply without preventing interaction"],
    exposureChannels: ["ordinary human evidence", "actual planar interaction"],
    substitutionTruth: receiverTruth,
    responderIdentity: "sealed-fixture-observer",
    knownUnknowns: ["general manufacture of new pairings"],
  },
};

const allowedTopLevel = {
  manuscript: new Set(["artifact", "provenance", "transcription", "translationUncertainties", "authorClaims"]),
  notebook: new Set(["question", "method", "conditionsObserved", "observation", "inference", "confidence", "nextTest", "sharing"]),
  handbook: new Set(["procedureId", "status", "goal", "requiredSetup", "competenceScope", "successCues", "failureCues", "verifiedSubstitutions", "contradictedSubstitutions", "stopAndIsolate", "exposureNotice", "unresolved"]),
  gm: new Set(["procedureId", "actualMechanism", "causalDependencies", "incidentalInstructions", "proxyInstructions", "currentState", "transitionRules", "exposureChannels", "substitutionTruth", "responderIdentity", "knownUnknowns"]),
};

const forbiddenPublicKeys = new Set([
  "actualMechanism",
  "causalDependencies",
  "incidentalInstructions",
  "proxyInstructions",
  "currentState",
  "transitionRules",
  "substitutionTruth",
  "responderIdentity",
]);

function allKeys(value, found = new Set()) {
  if (!value || typeof value !== "object") return found;
  for (const [key, child] of Object.entries(value)) {
    found.add(key);
    allKeys(child, found);
  }
  return found;
}

let caseChecks = 0;
const caseResults = cases.map((test) => {
  const actual = evaluate(test.input);
  for (const [key, expected] of Object.entries(test.expected)) {
    assert.deepEqual(actual[key], expected, `${test.id} ${key}`);
    caseChecks += 1;
  }
  const note = notebookProjection(actual);
  assert.equal(typeof note.observation, "string", `${test.id} notebook observation`);
  assert.equal(Object.hasOwn(note, "actualInteraction"), false, `${test.id} notebook truth leak`);
  caseChecks += 2;
  return { id: test.id, group: test.group, status: actual.status };
});

let boundaryChecks = 0;
for (const [name, record] of Object.entries(representations)) {
  for (const key of Object.keys(record)) {
    assert.equal(allowedTopLevel[name].has(key), true, `${name} disallowed top-level key ${key}`);
    boundaryChecks += 1;
  }
}

for (const name of ["manuscript", "notebook", "handbook"]) {
  const keys = allKeys(representations[name]);
  for (const forbidden of forbiddenPublicKeys) {
    assert.equal(keys.has(forbidden), false, `${name} leaked ${forbidden}`);
    boundaryChecks += 1;
  }
  assert.equal(JSON.stringify(representations[name]).includes("sealed-fixture-observer"), false, `${name} leaked responder identity`);
  boundaryChecks += 1;
}

assert.equal(actors.reader.scopes.size, 0, "reading unexpectedly changed practical competence");
boundaryChecks += 1;
assert.equal(learnByCoachedPractice(actors.reader).scopes.has("manual-dual-pulse"), true, "supported practice did not establish scope");
boundaryChecks += 1;

const groups = {};
for (const result of caseResults) {
  groups[result.group] ??= { cases: 0, statuses: {} };
  groups[result.group].cases += 1;
  groups[result.group].statuses[result.status] = (groups[result.group].statuses[result.status] ?? 0) + 1;
}

const report = {
  fixture: "ANS-1",
  deterministic: true,
  cases: caseResults.length,
  casesPassed: caseResults.length,
  caseAssertions: caseChecks,
  boundaryAssertions: boundaryChecks,
  totalAssertions: caseChecks + boundaryChecks,
  groups,
};

console.log(JSON.stringify(report, null, 2));
