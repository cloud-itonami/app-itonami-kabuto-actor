import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupplyEdge } from './SupplyEdge.js';
import type { IntelReport } from './IntelReport.js';
import type { BpmnProcessTemplate } from './BpmnProcessTemplate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ResilienceFinding {
  export type PropertyKeys =
    | 'affectedEdgeCount'
    | 'affectedEntityIds'
    | 'createdAt'
    | 'edgeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingId'
    | 'findingType'
    | 'governanceStatus'
    | 'isPublished'
    | 'jurisdictionCode'
    | 'severityScore'
    | 'templateId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly intelReports: IntelReport.ObjectSet;
    readonly processTemplate: $SingleLinkAccessor<BpmnProcessTemplate>;
    readonly supplyEdge: $SingleLinkAccessor<SupplyEdge>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedEdgeCount'
     */
    readonly affectedEdgeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AffectedEntityIds'
     */
    readonly affectedEntityIds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdgeId'
     */
    readonly edgeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FindingType'
     */
    readonly findingType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityScore'
     */
    readonly severityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemplateId'
     */
    readonly templateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ResilienceFinding, ResilienceFinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResilienceFinding.Props = keyof ResilienceFinding.Props,
  > = $Osdk.Instance<ResilienceFinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResilienceFinding.Props = keyof ResilienceFinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResilienceFinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResilienceFinding';
  primaryKeyApiName: 'findingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResilienceFinding.ObjectSet;
    props: ResilienceFinding.Props;
    linksType: ResilienceFinding.Links;
    strictProps: ResilienceFinding.StrictProps;
    requiredProps: 'findingId';
    apiName: 'ResilienceFinding';
    description: 'An observation record identifying concentration risk, single-source dependency, or jurisdictional exposure.';
    displayName: 'Resilience Finding';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      intelReports: $ObjectMetadata.Link<IntelReport, true>;
      processTemplate: $ObjectMetadata.Link<BpmnProcessTemplate, false>;
      supplyEdge: $ObjectMetadata.Link<SupplyEdge, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'findingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedEdgeCount'
       */
      affectedEdgeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AffectedEntityIds'
       */
      affectedEntityIds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeId'
       */
      edgeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingType'
       */
      findingType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityScore'
       */
      severityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemplateId'
       */
      templateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ResilienceFinding';
    status: 'ACTIVE';
    titleProperty: 'findingId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResilienceFinding = {
  type: 'object',
  apiName: 'ResilienceFinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'findingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResilienceFinding',
  },
} satisfies ResilienceFinding & { internalDoNotUseMetadata: { rid: string } } as ResilienceFinding;
