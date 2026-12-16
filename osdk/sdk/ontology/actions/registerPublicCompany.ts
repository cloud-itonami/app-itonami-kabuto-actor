import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPublicCompany {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    companyName: {
      displayName: 'CompanyName';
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
    exchangeCode: {
      displayName: 'ExchangeCode';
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
    isinCode: {
      displayName: 'IsinCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    leiCode: {
      displayName: 'LeiCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectorCode: {
      displayName: 'SectorCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tickerSymbol: {
      displayName: 'TickerSymbol';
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
  };

  /**
   * Ingest a new exchange-listed company record into the Kabuto knowledge graph from public sources.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exchangeCode: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isinCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly leiCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly tickerSymbol: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new exchange-listed company record into the Kabuto knowledge graph from public sources.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPublicCompany.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPublicCompany.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new exchange-listed company record into the Kabuto knowledge graph from public sources.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} exchangeCode
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isinCode]
 * @param {ActionParam.PrimitiveType<"string">} [leiCode]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sectorCode]
 * @param {ActionParam.PrimitiveType<"string">} tickerSymbol
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPublicCompany extends ActionDefinition<registerPublicCompany.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPublicCompany';
    description: 'Ingest a new exchange-listed company record into the Kabuto knowledge graph from public sources.';
    displayName: 'Register Public Company';
    modifiedEntities: {
      PublicCompany: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPublicCompany.ParamsDefinition;
    rid: 'ri.action.register-public-company';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-public-company';

    signatures: registerPublicCompany.Signatures;
  };
  apiName: 'registerPublicCompany';
  type: 'action';
  unsanitizedApiName: 'register-public-company';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPublicCompany: registerPublicCompany = {
  apiName: 'registerPublicCompany',
  type: 'action',
  unsanitizedApiName: 'register-public-company',
  osdkMetadata: $osdkMetadata,
};
