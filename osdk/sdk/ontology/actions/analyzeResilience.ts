import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace analyzeResilience {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedEdgeCount: {
      displayName: 'AffectedEdgeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    affectedEntityIds: {
      displayName: 'AffectedEntityIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeId: {
      displayName: 'EdgeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingId: {
      displayName: 'FindingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingType: {
      displayName: 'FindingType';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    templateId: {
      displayName: 'TemplateId';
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
   * Computes concentration and single-source risk findings across the supply-edge graph and emits resilience observation records.
   */
  export interface Params {
    readonly affectedEdgeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly affectedEntityIds: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingId: ActionParam.PrimitiveType<'string'>;

    readonly findingType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityScore: ActionParam.PrimitiveType<'double'>;

    readonly templateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes concentration and single-source risk findings across the supply-edge graph and emits resilience observation records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: analyzeResilience.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<analyzeResilience.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes concentration and single-source risk findings across the supply-edge graph and emits resilience observation records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedEdgeCount]
 * @param {ActionParam.PrimitiveType<"string">} affectedEntityIds
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [edgeId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingId
 * @param {ActionParam.PrimitiveType<"string">} findingType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionCode]
 * @param {ActionParam.PrimitiveType<"double">} severityScore
 * @param {ActionParam.PrimitiveType<"string">} [templateId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface analyzeResilience extends ActionDefinition<analyzeResilience.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'analyzeResilience';
    description: 'Computes concentration and single-source risk findings across the supply-edge graph and emits resilience observation records.';
    displayName: 'Analyze Resilience';
    modifiedEntities: {
      ResilienceFinding: {
        created: true;
        modified: false;
      };
    };
    parameters: analyzeResilience.ParamsDefinition;
    rid: 'ri.action.analyze-resilience';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'analyze-resilience';

    signatures: analyzeResilience.Signatures;
  };
  apiName: 'analyzeResilience';
  type: 'action';
  unsanitizedApiName: 'analyze-resilience';
  osdkMetadata: typeof $osdkMetadata;
}

export const analyzeResilience: analyzeResilience = {
  apiName: 'analyzeResilience',
  type: 'action',
  unsanitizedApiName: 'analyze-resilience',
  osdkMetadata: $osdkMetadata,
};
