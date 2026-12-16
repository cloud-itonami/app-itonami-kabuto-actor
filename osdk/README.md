<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kabuto-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kabuto-actor-v1`
- **Display Name**: Kabuto Public-Company Supply-Chain Knowledge Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kabutoSupplyChainGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kabutoSupplyChainGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PublicCompany` (PK: `entityId`) — An exchange-listed company tracked in the Kabuto knowledge graph, identified by ticker, LEI, or ISIN.
- `SupplyEdge` (PK: `edgeId`) — A directed supplier-to-customer relationship representing a first-class edge in the global supply chain graph.
- `ResilienceFinding` (PK: `findingId`) — An observation-level finding about supply-chain concentration risk, single-source dependency, or jurisdictional exposure.
- `IntelReport` (PK: `reportId`) — A published intelligence report aggregating resilience findings and supply-chain observations for downstream consumption.
- `BpmnProcessTemplate` (PK: `templateId`) — A Business Process Model and Notation template used to orchestrate ingestion, analysis, and publication workflows.
- `SocialPost` (PK: `postId`) — A social-media post generated from Kabuto observations, subject to approval gates before publication.
