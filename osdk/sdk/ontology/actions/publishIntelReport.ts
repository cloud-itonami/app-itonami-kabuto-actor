import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishIntelReport {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingCount: {
      displayName: 'FindingCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    findingId: {
      displayName: 'FindingId';
      multiplicity: false;
      nullable: true;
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
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reportCid: {
      displayName: 'ReportCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTitle: {
      displayName: 'ReportTitle';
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
    vizDataCid: {
      displayName: 'VizDataCid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Aggregates resilience findings into a content-addressed report and publishes via the Kabuto lexicon after audit gates.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingCount: ActionParam.PrimitiveType<'integer'>;

    readonly findingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reportCid: ActionParam.PrimitiveType<'string'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vizDataCid?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates resilience findings into a content-addressed report and publishes via the Kabuto lexicon after audit gates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishIntelReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishIntelReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates resilience findings into a content-addressed report and publishes via the Kabuto lexicon after audit gates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingCount
 * @param {ActionParam.PrimitiveType<"string">} [findingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} reportCid
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} reportTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vizDataCid]
 */
export interface publishIntelReport extends ActionDefinition<publishIntelReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishIntelReport';
    description: 'Aggregates resilience findings into a content-addressed report and publishes via the Kabuto lexicon after audit gates.';
    displayName: 'Publish Intel Report';
    modifiedEntities: {
      IntelReport: {
        created: true;
        modified: false;
      };
    };
    parameters: publishIntelReport.ParamsDefinition;
    rid: 'ri.action.publish-intel-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-intel-report';

    signatures: publishIntelReport.Signatures;
  };
  apiName: 'publishIntelReport';
  type: 'action';
  unsanitizedApiName: 'publish-intel-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishIntelReport: publishIntelReport = {
  apiName: 'publishIntelReport',
  type: 'action',
  unsanitizedApiName: 'publish-intel-report',
  osdkMetadata: $osdkMetadata,
};
