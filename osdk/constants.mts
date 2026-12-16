export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kabuto-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kabuto-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kabutosupplychaingraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKabutoActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kabuto Public-Company Supply-Chain Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Observation organ ontology that datafies exchange-listed public companies, their supply edges, and resilience findings into a governed knowledge graph for concentration-risk analysis." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kabutoSupplyChainGraphToRepositoryAnchor",
    "fromObject": "PublicCompany",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kabutoSupplyChainGraphToCanonicalParent",
    "fromObject": "PublicCompany",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kabuto-supply-chain-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PublicCompany": "entityId",
  "SupplyEdge": "edgeId",
  "ResilienceFinding": "findingId",
  "IntelReport": "reportId",
  "BpmnProcessTemplate": "templateId",
  "SocialPost": "postId"
} as const;
export const ACTION_BINDINGS = {
  "register-public-company": {
    "objectType": "PublicCompany",
    "primaryKey": "entityId"
  },
  "register-supply-edge": {
    "objectType": "SupplyEdge",
    "primaryKey": "edgeId"
  },
  "analyze-resilience": {
    "objectType": "ResilienceFinding",
    "primaryKey": "findingId"
  },
  "publish-intel-report": {
    "objectType": "IntelReport",
    "primaryKey": "reportId"
  },
  "approve-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "postId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
