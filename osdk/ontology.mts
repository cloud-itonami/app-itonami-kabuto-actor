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
  description: "Common governed interface for cloud-itonami/app-itonami-kabuto-actor under ADR-2608130100 and ADR-0093.",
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

export const objPublicCompany = defineObject({
  apiName: "PublicCompany",
  displayName: "Public Company",
  pluralDisplayName: "Public Companys",
  description: "An exchange-listed company tracked in the Kabuto knowledge graph, identified by ticker, LEI, or ISIN.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    tickerSymbol: str(),
    exchangeCode: str(),
    leiIdentifier: str(),
    isinCode: str(),
    sectorCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyEdge = defineObject({
  apiName: "SupplyEdge",
  displayName: "Supply Edge",
  pluralDisplayName: "Supply Edges",
  description: "A first-class directed edge representing a supplier-to-customer relationship in the global supply chain.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    supplierEntityId: str(),
    customerEntityId: str(),
    productCategory: str(),
    volumeSharePercent: dbl(),
    jurisdictionCode: str(),
    isSingleSource: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnProcessTemplate = defineObject({
  apiName: "BpmnProcessTemplate",
  displayName: "BPMN Process Template",
  pluralDisplayName: "BPMN Process Templates",
  description: "A BPMN process template used to model supply-chain resilience workflows and governance gates.",
  primaryKeyPropertyApiName: "templateId",
  titlePropertyApiName: "templateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    templateId: str(),
    processName: str(),
    processVersion: str(),
    gateCount: int(),
    manifestCid: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceFinding = defineObject({
  apiName: "ResilienceFinding",
  displayName: "Resilience Finding",
  pluralDisplayName: "Resilience Findings",
  description: "An observation record identifying concentration risk, single-source dependency, or jurisdictional exposure.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    findingType: str(),
    severityScore: dbl(),
    affectedEntityIds: str(),
    affectedEdgeCount: int(),
    jurisdictionCode: str(),
    isPublished: bool(),
    edgeId: str(),
    templateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelReport = defineObject({
  apiName: "IntelReport",
  displayName: "Intel Report",
  pluralDisplayName: "Intel Reports",
  description: "A published intelligence report aggregating resilience findings and supply-chain visualization data.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    reportCid: str(),
    findingCount: int(),
    vizDataCid: str(),
    isPublished: bool(),
    publishedAt: ts(),
    findingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social-media post referencing Kabuto findings, used for public outreach and awareness.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    postContent: str(),
    referencedReportId: str(),
    platformName: str(),
    isApproved: bool(),
    postedAt: ts(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompanySupplyEdges = defineLink({
  apiName: "companySupplyEdges",
  one: {
    object: objPublicCompany,
    metadata: {
      apiName: "supplyEdges",
      displayName: "supplyEdges",
      pluralDisplayName: "supplyEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyEdge,
    metadata: {
      apiName: "company",
      displayName: "company",
      pluralDisplayName: "company",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeResilienceFindings = defineLink({
  apiName: "edgeResilienceFindings",
  one: {
    object: objSupplyEdge,
    metadata: {
      apiName: "resilienceFindings",
      displayName: "resilienceFindings",
      pluralDisplayName: "resilienceFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceFinding,
    metadata: {
      apiName: "supplyEdge",
      displayName: "supplyEdge",
      pluralDisplayName: "supplyEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkFindingIntelReports = defineLink({
  apiName: "findingIntelReports",
  one: {
    object: objResilienceFinding,
    metadata: {
      apiName: "intelReports",
      displayName: "intelReports",
      pluralDisplayName: "intelReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelReport,
    metadata: {
      apiName: "resilienceFinding",
      displayName: "resilienceFinding",
      pluralDisplayName: "resilienceFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkReportSocialPosts = defineLink({
  apiName: "reportSocialPosts",
  one: {
    object: objIntelReport,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "intelReport",
      displayName: "intelReport",
      pluralDisplayName: "intelReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkProcessTemplateFindings = defineLink({
  apiName: "processTemplateFindings",
  one: {
    object: objBpmnProcessTemplate,
    metadata: {
      apiName: "resilienceFindings",
      displayName: "resilienceFindings",
      pluralDisplayName: "resilienceFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceFinding,
    metadata: {
      apiName: "processTemplate",
      displayName: "processTemplate",
      pluralDisplayName: "processTemplate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "templateId",
});

export const actionRegisterPublicCompany = defineCreateObjectAction({
  objectType: objPublicCompany,
  apiName: "register-public-company",
  displayName: "Register Public Company",
  description: "Registers a new exchange-listed company into the Kabuto Datom log with ticker, LEI, ISIN, and sector metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    tickerSymbol: reqStr(),
    exchangeCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSupplyEdge = defineCreateObjectAction({
  objectType: objSupplyEdge,
  apiName: "register-supply-edge",
  displayName: "Register Supply Edge",
  description: "Creates a first-class directed supplier-to-customer edge in the supply-chain graph with volume share and jurisdiction data.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    supplierEntityId: reqStr(),
    customerEntityId: reqStr(),
    productCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnalyzeResilience = defineCreateObjectAction({
  objectType: objResilienceFinding,
  apiName: "analyze-resilience",
  displayName: "Analyze Resilience",
  description: "Computes concentration and single-source risk findings across the supply-edge graph and emits resilience observation records.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    findingType: reqStr(),
    severityScore: reqDbl(),
    affectedEntityIds: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishIntelReport = defineCreateObjectAction({
  objectType: objIntelReport,
  apiName: "publish-intel-report",
  displayName: "Publish Intel Report",
  description: "Aggregates resilience findings into a content-addressed report and publishes via the Kabuto lexicon after audit gates.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    reportCid: reqStr(),
    findingCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSupplyChainViz = defineCreateObjectAction({
  objectType: objIntelReport,
  apiName: "publish-supply-chain-viz",
  displayName: "Publish Supply Chain Visualization",
  description: "Generates and publishes a supply-chain visualization dataset linked to an intel report for downstream rendering.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    reportCid: reqStr(),
    findingCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "approve-social-post",
  displayName: "Approve Social Post",
  description: "Approves a social media post referencing Kabuto findings after passing the social governance gate.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    postContent: reqStr(),
    referencedReportId: reqStr(),
    platformName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
