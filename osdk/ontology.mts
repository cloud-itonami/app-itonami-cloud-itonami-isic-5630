import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objServingVenue = defineObject({
  apiName: "ServingVenue",
  displayName: "Serving Venue",
  pluralDisplayName: "Serving Venues",
  description: "An independently registered and license-verified on-premise beverage-serving location (bar, pub, coffee shop, juice bar) within the ISIC 5630 taxonomy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    venueName: str(),
    licenseStatus: str(),
    isicCode: str(),
    capacity: int(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceProposal = defineObject({
  apiName: "ServiceProposal",
  displayName: "Service Proposal",
  pluralDisplayName: "Service Proposals",
  description: "A closed allowlist proposal submitted by a venue actor for Governor review; all proposals must carry :effect :propose.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    effect: str(),
    submittedAt: ts(),
    payloadSummary: str(),
    isEscalation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The structured outcome of the Governor's proposal→advise→govern→decide pipeline for a given ServiceProposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    decidedAt: ts(),
    hardCheckPassed: bool(),
    auditLedgerRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffingOperation = defineObject({
  apiName: "StaffingOperation",
  displayName: "Staffing Operation",
  pluralDisplayName: "Staffing Operations",
  description: "A shift or preparation scheduling operation proposed and governed for a specific serving venue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftDate: ts(),
    roleAssignment: str(),
    headcount: int(),
    prepRequirement: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A beverage or ingredient procurement order proposed and governed for a serving venue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderItem: str(),
    quantity: int(),
    unitCost: dbl(),
    expectedDelivery: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuestSafetyConcern = defineObject({
  apiName: "GuestSafetyConcern",
  displayName: "Guest Safety Concern",
  pluralDisplayName: "Guest Safety Concerns",
  description: "A flagged concern regarding over-service, underage-attempt, or altercation at a serving venue; always escalates through the Governor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    reportedAt: ts(),
    requiresImmediateHold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVenueProposals = defineLink({
  apiName: "venueProposals",
  one: {
    object: objServingVenue,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceProposal,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalGovernedDecision = defineLink({
  apiName: "proposalGovernedDecision",
  one: {
    object: objServiceProposal,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueStaffingOperations = defineLink({
  apiName: "venueStaffingOperations",
  one: {
    object: objServingVenue,
    metadata: {
      apiName: "staffingOperations",
      displayName: "staffingOperations",
      pluralDisplayName: "staffingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffingOperation,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueSupplyOrders = defineLink({
  apiName: "venueSupplyOrders",
  one: {
    object: objServingVenue,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueSafetyConcerns = defineLink({
  apiName: "venueSafetyConcerns",
  one: {
    object: objServingVenue,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuestSafetyConcern,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogServiceRecord = defineCreateObjectAction({
  objectType: objServiceProposal,
  apiName: "log-service-record",
  displayName: "Log Service Record",
  description: "Creates a proposal to log order, tab, or inventory-draw data for a serving venue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    effect: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleStaffingOperation = defineCreateObjectAction({
  objectType: objStaffingOperation,
  apiName: "schedule-staffing-operation",
  displayName: "Schedule Staffing Operation",
  description: "Creates a proposal to schedule a shift or preparation operation at a venue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftDate: reqTs(),
    roleAssignment: reqStr(),
    headcount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "coordinate-supply-order",
  displayName: "Coordinate Supply Order",
  description: "Creates a proposal to procure beverages or ingredients for a venue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderItem: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagGuestSafetyConcern = defineCreateObjectAction({
  objectType: objGuestSafetyConcern,
  apiName: "flag-guest-safety-concern",
  displayName: "Flag Guest Safety Concern",
  description: "Creates a proposal to surface an over-service, underage-attempt, or altercation concern; always escalates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterServingVenue = defineCreateObjectAction({
  objectType: objServingVenue,
  apiName: "register-serving-venue",
  displayName: "Register Serving Venue",
  description: "Registers a new on-premise beverage-serving venue with license verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    venueName: reqStr(),
    licenseStatus: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Records the Governor's final decision (commit, hold, or escalate) on a governed proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
