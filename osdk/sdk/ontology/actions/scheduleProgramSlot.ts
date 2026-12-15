import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleProgramSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublicInterest: {
      displayName: 'IsPublicInterest';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    programCategory: {
      displayName: 'ProgramCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    programTitle: {
      displayName: 'ProgramTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Create or update a program schedule entry within the station's broadcast timeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublicInterest?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly programCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly programTitle: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a program schedule entry within the station's broadcast timeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleProgramSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleProgramSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a program schedule entry within the station's broadcast timeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationMinutes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicInterest]
 * @param {ActionParam.PrimitiveType<"string">} [programCategory]
 * @param {ActionParam.PrimitiveType<"string">} programTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleProgramSlot extends ActionDefinition<scheduleProgramSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleProgramSlot';
    description: "Create or update a program schedule entry within the station's broadcast timeline.";
    displayName: 'Schedule Program Slot';
    modifiedEntities: {
      ProgramSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleProgramSlot.ParamsDefinition;
    rid: 'ri.action.schedule-program-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-program-slot';

    signatures: scheduleProgramSlot.Signatures;
  };
  apiName: 'scheduleProgramSlot';
  type: 'action';
  unsanitizedApiName: 'schedule-program-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleProgramSlot: scheduleProgramSlot = {
  apiName: 'scheduleProgramSlot',
  type: 'action',
  unsanitizedApiName: 'schedule-program-slot',
  osdkMetadata: $osdkMetadata,
};
