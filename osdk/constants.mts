export const REPO_FULL_NAME = "com-junkawasaki/svgraph" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-svgraph-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.svgraphontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiSvgraph" as const;
export const ONTOLOGY_DISPLAY_NAME = "SVGraph Presentation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for SVG-to-PresentationML conversion graphs, DML scene definitions, and generated Office artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "svgraphOntologyToRepositoryAnchor",
    "fromObject": "DmlScene",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "svgraphOntologyToCanonicalParent",
    "fromObject": "DmlScene",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 10 as const;
export const SDK_PACKAGE_NAME = "@itonami/svgraph-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DmlScene": "sceneId",
  "SvgShape": "shapeId",
  "PresentationArtifact": "artifactId",
  "ConverterPipeline": "pipelineId",
  "StyleReference": "styleId",
  "CoverageReport": "reportId"
} as const;
export const ACTION_BINDINGS = {
  "convert-dml-to-pptx": {
    "objectType": "ConverterPipeline",
    "primaryKey": "pipelineId"
  },
  "validate-style-reference": {
    "objectType": "StyleReference",
    "primaryKey": "styleId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "reportId"
  },
  "migrate-legacy-artifact": {
    "objectType": "PresentationArtifact",
    "primaryKey": "artifactId"
  },
  "register-svg-shape": {
    "objectType": "SvgShape",
    "primaryKey": "shapeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
