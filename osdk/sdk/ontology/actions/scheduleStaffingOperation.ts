import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleStaffingOperation {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationDate: {
      displayName: 'OperationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftType: {
      displayName: 'ShiftType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    staffCount: {
      displayName: 'StaffCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    storeId: {
      displayName: 'StoreId';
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
   * Propose a new staffing operation for a specialized food store through the governor pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftType: ActionParam.PrimitiveType<'string'>;

    readonly staffCount: ActionParam.PrimitiveType<'integer'>;

    readonly storeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a new staffing operation for a specialized food store through the governor pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleStaffingOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleStaffingOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a new staffing operation for a specialized food store through the governor pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} operationDate
 * @param {ActionParam.PrimitiveType<"string">} shiftType
 * @param {ActionParam.PrimitiveType<"integer">} staffCount
 * @param {ActionParam.PrimitiveType<"string">} [storeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleStaffingOperation extends ActionDefinition<scheduleStaffingOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleStaffingOperation';
    description: 'Propose a new staffing operation for a specialized food store through the governor pipeline.';
    displayName: 'Schedule Staffing Operation';
    modifiedEntities: {
      StaffingOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleStaffingOperation.ParamsDefinition;
    rid: 'ri.action.schedule-staffing-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-staffing-operation';

    signatures: scheduleStaffingOperation.Signatures;
  };
  apiName: 'scheduleStaffingOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-staffing-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleStaffingOperation: scheduleStaffingOperation = {
  apiName: 'scheduleStaffingOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-staffing-operation',
  osdkMetadata: $osdkMetadata,
};
