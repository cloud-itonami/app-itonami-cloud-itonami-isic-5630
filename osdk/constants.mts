export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5630" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-563-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.beverageservingactivities" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5630" as const;
export const ONTOLOGY_DISPLAY_NAME = "Beverage Serving Activities Ontology" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.4 class 5630 beverage-serving venues, governed by an independent Governor that enforces proposal→advise→govern→decide→commit|hold|escalate lifecycle with three" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/beverage-serving-activities-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServingVenue": "entityId",
  "ServiceProposal": "entityId",
  "GovernorDecision": "entityId",
  "StaffingOperation": "entityId",
  "SupplyOrder": "entityId",
  "GuestSafetyConcern": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-service-record": {
    "objectType": "ServiceProposal",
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
  "flag-guest-safety-concern": {
    "objectType": "GuestSafetyConcern",
    "primaryKey": "entityId"
  },
  "register-serving-venue": {
    "objectType": "ServingVenue",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
