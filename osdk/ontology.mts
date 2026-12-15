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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6020 under ADR-2608130100 and ADR-0093.",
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

export const objBroadcastLicenseScope = defineObject({
  apiName: "BroadcastLicenseScope",
  displayName: "Broadcast License Scope",
  pluralDisplayName: "Broadcast License Scopes",
  description: "A licensed television broadcast station's regulatory scope including frequency band, coverage area, and permitted programming categories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    frequencyBand: str(),
    coverageRadiusKm: dbl(),
    permittedProgramCategories: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransmissionEquipment = defineObject({
  apiName: "TransmissionEquipment",
  displayName: "Transmission Equipment",
  pluralDisplayName: "Transmission Equipments",
  description: "Physical broadcast transmission hardware including transmitters, towers, and studio output chains subject to robotics inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentId: str(),
    equipmentType: str(),
    manufacturer: str(),
    installDate: ts(),
    lastInspectionAt: ts(),
    inspectionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProgramSchedule = defineObject({
  apiName: "ProgramSchedule",
  displayName: "Program Schedule",
  pluralDisplayName: "Program Schedules",
  description: "A scheduled television program entry within the station's broadcast timeline, linked to license scope and advertising billing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programTitle: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    durationMinutes: int(),
    programCategory: str(),
    isPublicInterest: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvertisingBillingRecord = defineObject({
  apiName: "AdvertisingBillingRecord",
  displayName: "Advertising Billing Record",
  pluralDisplayName: "Advertising Billing Records",
  description: "A billing record for advertising slots sold against a program schedule, tracking revenue and compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advertiserName: str(),
    slotDurationSeconds: int(),
    billingAmount: dbl(),
    currency: str(),
    invoiceDate: ts(),
    isPaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsInspectionReport = defineObject({
  apiName: "RoboticsInspectionReport",
  displayName: "Robotics Inspection Report",
  pluralDisplayName: "Robotics Inspection Reports",
  description: "An automated inspection report generated by a robotics system for transmission equipment, including findings and recommended actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    inspectionTimestamp: ts(),
    findingsCount: int(),
    severityLevel: str(),
    robotOperatorId: str(),
    requiresHumanSignoff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastLicenseGovernor = defineObject({
  apiName: "BroadcastLicenseGovernor",
  displayName: "Broadcast License Governor",
  pluralDisplayName: "Broadcast License Governors",
  description: "The governance entity that gates actions against license scope constraints and public-interest programming requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    governanceMode: str(),
    lastDecisionAt: ts(),
    totalDecisions: int(),
    blockedActions: int(),
    isEnforcing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLicenseScopeCoversEquipment = defineLink({
  apiName: "licenseScopeCoversEquipment",
  one: {
    object: objBroadcastLicenseScope,
    metadata: {
      apiName: "coveredEquipment",
      displayName: "coveredEquipment",
      pluralDisplayName: "coveredEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransmissionEquipment,
    metadata: {
      apiName: "coveringLicenseScope",
      displayName: "coveringLicenseScope",
      pluralDisplayName: "coveringLicenseScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProgramScheduleHasBilling = defineLink({
  apiName: "programScheduleHasBilling",
  one: {
    object: objProgramSchedule,
    metadata: {
      apiName: "billingRecords",
      displayName: "billingRecords",
      pluralDisplayName: "billingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvertisingBillingRecord,
    metadata: {
      apiName: "parentProgramSchedule",
      displayName: "parentProgramSchedule",
      pluralDisplayName: "parentProgramSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentInspectionReport = defineLink({
  apiName: "equipmentInspectionReport",
  one: {
    object: objTransmissionEquipment,
    metadata: {
      apiName: "inspectionReports",
      displayName: "inspectionReports",
      pluralDisplayName: "inspectionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsInspectionReport,
    metadata: {
      apiName: "inspectedEquipment",
      displayName: "inspectedEquipment",
      pluralDisplayName: "inspectedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesLicenseScope = defineLink({
  apiName: "governorOverseesLicenseScope",
  one: {
    object: objBroadcastLicenseGovernor,
    metadata: {
      apiName: "governedLicenseScopes",
      displayName: "governedLicenseScopes",
      pluralDisplayName: "governedLicenseScopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastLicenseScope,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewsInspection = defineLink({
  apiName: "governorReviewsInspection",
  one: {
    object: objBroadcastLicenseGovernor,
    metadata: {
      apiName: "reviewedReports",
      displayName: "reviewedReports",
      pluralDisplayName: "reviewedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsInspectionReport,
    metadata: {
      apiName: "reviewingGovernor",
      displayName: "reviewingGovernor",
      pluralDisplayName: "reviewingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveTransmissionEquipmentInspection = defineCreateObjectAction({
  objectType: objRoboticsInspectionReport,
  apiName: "approve-transmission-equipment-inspection",
  displayName: "Approve Equipment Inspection",
  description: "Approve a robotics inspection report for a transmission equipment unit, updating its inspection status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    inspectionTimestamp: reqTs(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleProgramSlot = defineCreateObjectAction({
  objectType: objProgramSchedule,
  apiName: "schedule-program-slot",
  displayName: "Schedule Program Slot",
  description: "Create or update a program schedule entry within the station's broadcast timeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programTitle: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAdvertisingInvoice = defineCreateObjectAction({
  objectType: objAdvertisingBillingRecord,
  apiName: "issue-advertising-invoice",
  displayName: "Issue Advertising Invoice",
  description: "Generate an advertising billing record for a sold advertising slot against a program schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advertiserName: reqStr(),
    slotDurationSeconds: reqInt(),
    billingAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewBroadcastLicense = defineCreateObjectAction({
  objectType: objBroadcastLicenseScope,
  apiName: "renew-broadcast-license",
  displayName: "Renew Broadcast License",
  description: "Renew an existing broadcast license scope, extending its expiration date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseNumber: reqStr(),
    frequencyBand: reqStr(),
    coverageRadiusKm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSafetyCriticalInspection = defineCreateObjectAction({
  objectType: objRoboticsInspectionReport,
  apiName: "escalate-safety-critical-inspection",
  displayName: "Escalate Safety-Critical Inspection",
  description: "Escalate a safety-critical robotics inspection report to the Broadcast License Governor for human sign-off.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    inspectionTimestamp: reqTs(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
