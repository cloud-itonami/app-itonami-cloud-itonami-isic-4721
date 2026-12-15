import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4721 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSpecializedFoodStore = defineObject({
  apiName: "SpecializedFoodStore",
  displayName: "Specialized Food Store",
  pluralDisplayName: "Specialized Food Stores",
  description: "A specialized food retail store (butcher shop, bakery, fishmonger, greengrocer) under ISIC 4721, distinct from beverage retail (4722) and tobacco retail (4723).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    isicCode: str(),
    businessRegistrationExists: bool(),
    healthPermitExists: bool(),
    independentlyVerified: bool(),
    storeType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorProposal = defineObject({
  apiName: "GovernorProposal",
  displayName: "Governor Proposal",
  pluralDisplayName: "Governor Proposals",
  description: "A proposal submitted to the food-retail governor for structured oversight; all proposals must carry :effect :propose.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    effect: str(),
    submittedAt: ts(),
    targetStoreId: str(),
    proposalPayload: str(),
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
  description: "The governor's structured decision on a proposal, resulting in commit, hold, or escalate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    governorChecksPassed: int(),
    governorChecksFailed: int(),
    decisionRationale: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyConcern = defineObject({
  apiName: "FoodSafetyConcern",
  displayName: "Food Safety Concern",
  pluralDisplayName: "Food Safety Concerns",
  description: "A flagged food-safety concern requiring governor oversight; finalizing clearance, overriding allergen exclusions, and equipment actuation are scope-excluded.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    allergenExclusionRequired: bool(),
    resolvedAt: ts(),
    storeId: str(),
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
  description: "A coordinated supply order for specialized food retail stores, subject to governor proposal-op allowlist.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderStatus: str(),
    supplierName: str(),
    estimatedDeliveryAt: ts(),
    totalCost: dbl(),
    storeId: str(),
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
  description: "A scheduled staffing operation for a specialized food retail store, coordinated through the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationDate: ts(),
    staffCount: int(),
    shiftType: str(),
    storeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStoreProposals = defineLink({
  apiName: "storeProposals",
  one: {
    object: objSpecializedFoodStore,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorProposal,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalDecision = defineLink({
  apiName: "proposalDecision",
  one: {
    object: objGovernorProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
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

export const linkStoreSafetyConcerns = defineLink({
  apiName: "storeSafetyConcerns",
  one: {
    object: objSpecializedFoodStore,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyConcern,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreSupplyOrders = defineLink({
  apiName: "storeSupplyOrders",
  one: {
    object: objSpecializedFoodStore,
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
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreStaffingOperations = defineLink({
  apiName: "storeStaffingOperations",
  one: {
    object: objSpecializedFoodStore,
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
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSalesRecord = defineCreateObjectAction({
  objectType: objGovernorProposal,
  apiName: "log-sales-record",
  displayName: "Log Sales Record",
  description: "Submit a sales record as a proposal to the governor for oversight; effect must be :propose.",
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
  description: "Propose a new staffing operation for a specialized food store through the governor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationDate: reqTs(),
    staffCount: reqInt(),
    shiftType: reqStr(),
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
  description: "Submit a supply order proposal for governor review and coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderStatus: reqStr(),
    supplierName: reqStr(),
    estimatedDeliveryAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFoodSafetyConcern = defineCreateObjectAction({
  objectType: objFoodSafetyConcern,
  apiName: "flag-food-safety-concern",
  displayName: "Flag Food Safety Concern",
  description: "Raise a food-safety concern for governor oversight; scope-excluded from finalizing clearance or overriding allergen exclusions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStoreCredentials = defineCreateObjectAction({
  objectType: objSpecializedFoodStore,
  apiName: "verify-store-credentials",
  displayName: "Verify Store Credentials",
  description: "Re-verify that business registration and health permit exist and are independently registered for the store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    isicCode: reqStr(),
    businessRegistrationExists: reqBool(),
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
  description: "Produce a structured governor decision (commit, hold, or escalate) on a pending proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    governorChecksPassed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
