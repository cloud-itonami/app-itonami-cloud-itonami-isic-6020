export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6020" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-602-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitytelevisionbroadcasting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6020" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Television Broadcasting Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6020 television broadcast station operations covering license scope, robotics-assisted equipment inspection, program scheduling, and advertising billing under a Broadcast Licen" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-television-broadcasting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BroadcastLicenseScope": "entityId",
  "TransmissionEquipment": "entityId",
  "ProgramSchedule": "entityId",
  "AdvertisingBillingRecord": "entityId",
  "RoboticsInspectionReport": "entityId",
  "BroadcastLicenseGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-transmission-equipment-inspection": {
    "objectType": "RoboticsInspectionReport",
    "primaryKey": "entityId"
  },
  "schedule-program-slot": {
    "objectType": "ProgramSchedule",
    "primaryKey": "entityId"
  },
  "issue-advertising-invoice": {
    "objectType": "AdvertisingBillingRecord",
    "primaryKey": "entityId"
  },
  "renew-broadcast-license": {
    "objectType": "BroadcastLicenseScope",
    "primaryKey": "entityId"
  },
  "escalate-safety-critical-inspection": {
    "objectType": "RoboticsInspectionReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
