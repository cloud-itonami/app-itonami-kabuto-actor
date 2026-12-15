import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSupplyEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerEntityId: {
      displayName: 'CustomerEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    edgeId: {
      displayName: 'EdgeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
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
    isSingleSource: {
      displayName: 'IsSingleSource';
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
    productCategory: {
      displayName: 'ProductCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplierEntityId: {
      displayName: 'SupplierEntityId';
      multiplicity: false;
      nullable: false;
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
    volumeSharePercent: {
      displayName: 'VolumeSharePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Creates a first-class directed supplier-to-customer edge in the supply-chain graph with volume share and jurisdiction data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerEntityId: ActionParam.PrimitiveType<'string'>;

    readonly edgeId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSingleSource?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly productCategory: ActionParam.PrimitiveType<'string'>;

    readonly supplierEntityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeSharePercent?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a first-class directed supplier-to-customer edge in the supply-chain graph with volume share and jurisdiction data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSupplyEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSupplyEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a first-class directed supplier-to-customer edge in the supply-chain graph with volume share and jurisdiction data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} customerEntityId
 * @param {ActionParam.PrimitiveType<"string">} edgeId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSingleSource]
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionCode]
 * @param {ActionParam.PrimitiveType<"string">} productCategory
 * @param {ActionParam.PrimitiveType<"string">} supplierEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [volumeSharePercent]
 */
export interface registerSupplyEdge extends ActionDefinition<registerSupplyEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSupplyEdge';
    description: 'Creates a first-class directed supplier-to-customer edge in the supply-chain graph with volume share and jurisdiction data.';
    displayName: 'Register Supply Edge';
    modifiedEntities: {
      SupplyEdge: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSupplyEdge.ParamsDefinition;
    rid: 'ri.action.register-supply-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-supply-edge';

    signatures: registerSupplyEdge.Signatures;
  };
  apiName: 'registerSupplyEdge';
  type: 'action';
  unsanitizedApiName: 'register-supply-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSupplyEdge: registerSupplyEdge = {
  apiName: 'registerSupplyEdge',
  type: 'action',
  unsanitizedApiName: 'register-supply-edge',
  osdkMetadata: $osdkMetadata,
};
