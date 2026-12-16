import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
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
    leiCode: str(),
    isinCode: str(),
    sectorCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyEdge = defineObject({
  apiName: "SupplyEdge",
  displayName: "Supply Edge",
  pluralDisplayName: "Supply Edges",
  description: "A directed supplier-to-customer relationship representing a first-class edge in the global supply chain graph.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    supplierName: str(),
    customerName: str(),
    productCategory: str(),
    volumeShare: dbl(),
    isSingleSource: bool(),
    jurisdiction: str(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceFinding = defineObject({
  apiName: "ResilienceFinding",
  displayName: "Resilience Finding",
  pluralDisplayName: "Resilience Findings",
  description: "An observation-level finding about supply-chain concentration risk, single-source dependency, or jurisdictional exposure.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    findingType: str(),
    severity: dbl(),
    affectedEntities: int(),
    narrative: str(),
    isPublished: bool(),
    detectedAt: ts(),
    edgeId: str(),
    templateId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelReport = defineObject({
  apiName: "IntelReport",
  displayName: "Intel Report",
  pluralDisplayName: "Intel Reports",
  description: "A published intelligence report aggregating resilience findings and supply-chain observations for downstream consumption.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    summaryText: str(),
    findingCount: int(),
    publishedAt: ts(),
    findingId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnProcessTemplate = defineObject({
  apiName: "BpmnProcessTemplate",
  displayName: "BPMN Process Template",
  pluralDisplayName: "BPMN Process Templates",
  description: "A Business Process Model and Notation template used to orchestrate ingestion, analysis, and publication workflows.",
  primaryKeyPropertyApiName: "templateId",
  titlePropertyApiName: "templateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    templateId: str(),
    processName: str(),
    processVersion: str(),
    taskCount: int(),
    isActive: bool(),
    manifestDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social-media post generated from Kabuto observations, subject to approval gates before publication.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    postContent: str(),
    platform: str(),
    isApproved: bool(),
    relatedFindingId: str(),
    draftedAt: ts(),
    reportId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkTemplateProcessFindings = defineLink({
  apiName: "templateProcessFindings",
  one: {
    object: objBpmnProcessTemplate,
    metadata: {
      apiName: "processFindings",
      displayName: "processFindings",
      pluralDisplayName: "processFindings",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "kabutoSupplyChainGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kabutoSupplyChainGraphGovernedRecords",
      displayName: "kabutoSupplyChainGraphGovernedRecords",
      pluralDisplayName: "kabutoSupplyChainGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicCompany,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kabutoSupplyChainGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kabutoSupplyChainGraphDomainItems",
      displayName: "kabutoSupplyChainGraphDomainItems",
      pluralDisplayName: "kabutoSupplyChainGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicCompany,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPublicCompany = defineCreateObjectAction({
  objectType: objPublicCompany,
  apiName: "register-public-company",
  displayName: "Register Public Company",
  description: "Ingest a new exchange-listed company record into the Kabuto knowledge graph from public sources.",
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
  description: "Record a new supplier-to-customer supply relationship as a first-class edge in the graph.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    supplierName: reqStr(),
    customerName: reqStr(),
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
  description: "Compute concentration-risk and single-source findings across the supply-chain graph.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    findingType: reqStr(),
    severity: reqDbl(),
    affectedEntities: reqInt(),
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
  description: "Aggregate resilience findings into a governed intelligence report and publish through audit gates.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    summaryText: reqStr(),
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
  description: "Gate-approve a drafted social post for publication after review.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    postContent: reqStr(),
    platform: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
