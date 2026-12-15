export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4721" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-472-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.specializedfoodretail4721" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4721" as const;
export const ONTOLOGY_DISPLAY_NAME = "Specialized Food Retail Store Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 class 4721 specialized food retail stores (butcher shops, bakeries, fishmongers, greengrocers) with proposal-op allowlist, three HARD governor checks, and structured o" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/specialized-food-retail-4721-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpecializedFoodStore": "entityId",
  "GovernorProposal": "entityId",
  "GovernorDecision": "entityId",
  "FoodSafetyConcern": "entityId",
  "SupplyOrder": "entityId",
  "StaffingOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-sales-record": {
    "objectType": "GovernorProposal",
    "primaryKey": "entityId"
  },
  "schedule-staffing-operation": {
    "objectType": "StaffingOperation",
    "primaryKey": "entityId"
  },
  "coordinate-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-food-safety-concern": {
    "objectType": "FoodSafetyConcern",
    "primaryKey": "entityId"
  },
  "verify-store-credentials": {
    "objectType": "SpecializedFoodStore",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
