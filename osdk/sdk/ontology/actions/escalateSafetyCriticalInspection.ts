import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateSafetyCriticalInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Escalate a safety-critical robotics inspection report to the Broadcast License Governor for human sign-off.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanSignoff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalate a safety-critical robotics inspection report to the Broadcast License Governor for human sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateSafetyCriticalInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateSafetyCriticalInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalate a safety-critical robotics inspection report to the Broadcast License Governor for human sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingsCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanSignoff]
 * @param {ActionParam.PrimitiveType<"string">} [robotOperatorId]
 * @param {ActionParam.PrimitiveType<"string">} [severityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateSafetyCriticalInspection extends ActionDefinition<escalateSafetyCriticalInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateSafetyCriticalInspection';
    description: 'Escalate a safety-critical robotics inspection report to the Broadcast License Governor for human sign-off.';
    displayName: 'Escalate Safety-Critical Inspection';
    modifiedEntities: {
      RoboticsInspectionReport: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateSafetyCriticalInspection.ParamsDefinition;
    rid: 'ri.action.escalate-safety-critical-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-safety-critical-inspection';

    signatures: escalateSafetyCriticalInspection.Signatures;
  };
  apiName: 'escalateSafetyCriticalInspection';
  type: 'action';
  unsanitizedApiName: 'escalate-safety-critical-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateSafetyCriticalInspection: escalateSafetyCriticalInspection = {
  apiName: 'escalateSafetyCriticalInspection',
  type: 'action',
  unsanitizedApiName: 'escalate-safety-critical-inspection',
  osdkMetadata: $osdkMetadata,
};
