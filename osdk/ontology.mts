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

export const objDmlScene = defineObject({
  apiName: "DmlScene",
  displayName: "DML Scene Definition",
  pluralDisplayName: "DML Scene Definitions",
  description: "A DrawingML scene definition file (.dml) describing a presentation slide layout with shapes, tables, and text.",
  primaryKeyPropertyApiName: "sceneId",
  titlePropertyApiName: "sceneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sceneId: str(),
    fileName: str(),
    slideCount: int(),
    hasTables: bool(),
    lastModified: ts(),
    artifactId: str(),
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

export const objSvgShape = defineObject({
  apiName: "SvgShape",
  displayName: "SVG Shape Element",
  pluralDisplayName: "SVG Shape Elements",
  description: "An individual SVG shape primitive (rect, circle, path, polygon, etc.) within a rendered graph.",
  primaryKeyPropertyApiName: "shapeId",
  titlePropertyApiName: "shapeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shapeId: str(),
    shapeType: str(),
    fillColor: str(),
    strokeWidth: dbl(),
    isFreeform: bool(),
    renderedAt: ts(),
    sceneId: str(),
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

export const objPresentationArtifact = defineObject({
  apiName: "PresentationArtifact",
  displayName: "Presentation Artifact",
  pluralDisplayName: "Presentation Artifacts",
  description: "A generated PPTX or PresentationML output file produced by the converter pipeline.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    outputFormat: str(),
    slideCount: int(),
    coveragePercent: dbl(),
    generatedAt: ts(),
    pipelineId: str(),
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

export const objConverterPipeline = defineObject({
  apiName: "ConverterPipeline",
  displayName: "Converter Pipeline",
  pluralDisplayName: "Converter Pipelines",
  description: "A configured conversion run that transforms DML/SVG input into PresentationML output.",
  primaryKeyPropertyApiName: "pipelineId",
  titlePropertyApiName: "pipelineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pipelineId: str(),
    sourceFormat: str(),
    targetFormat: str(),
    isMigrated: bool(),
    runStartedAt: ts(),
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

export const objStyleReference = defineObject({
  apiName: "StyleReference",
  displayName: "Style Reference",
  pluralDisplayName: "Style References",
  description: "A reusable style definition (connector-style, text-style, fill-effects) referenced across DML scenes.",
  primaryKeyPropertyApiName: "styleId",
  titlePropertyApiName: "styleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    styleId: str(),
    styleCategory: str(),
    referenceCount: int(),
    isValid: bool(),
    definedAt: ts(),
    sceneId: str(),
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

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An analysis report measuring feature coverage and unsupported elements in a conversion.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    totalElements: int(),
    supportedElements: int(),
    coverageRatio: dbl(),
    hasInvalidModifiers: bool(),
    generatedAt: ts(),
    pipelineId: str(),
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

export const linkSceneContainsShape = defineLink({
  apiName: "sceneContainsShape",
  one: {
    object: objDmlScene,
    metadata: {
      apiName: "shapes",
      displayName: "shapes",
      pluralDisplayName: "shapes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvgShape,
    metadata: {
      apiName: "parentScene",
      displayName: "parentScene",
      pluralDisplayName: "parentScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sceneId",
});

export const linkPipelineProducesArtifact = defineLink({
  apiName: "pipelineProducesArtifact",
  one: {
    object: objConverterPipeline,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPresentationArtifact,
    metadata: {
      apiName: "sourcePipeline",
      displayName: "sourcePipeline",
      pluralDisplayName: "sourcePipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pipelineId",
});

export const linkSceneUsesStyle = defineLink({
  apiName: "sceneUsesStyle",
  one: {
    object: objDmlScene,
    metadata: {
      apiName: "styleReferences",
      displayName: "styleReferences",
      pluralDisplayName: "styleReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStyleReference,
    metadata: {
      apiName: "referencingScenes",
      displayName: "referencingScenes",
      pluralDisplayName: "referencingScenes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sceneId",
});

export const linkPipelineGeneratesReport = defineLink({
  apiName: "pipelineGeneratesReport",
  one: {
    object: objConverterPipeline,
    metadata: {
      apiName: "coverageReports",
      displayName: "coverageReports",
      pluralDisplayName: "coverageReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageReport,
    metadata: {
      apiName: "sourcePipeline",
      displayName: "sourcePipeline",
      pluralDisplayName: "sourcePipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pipelineId",
});

export const linkArtifactDerivedFromScene = defineLink({
  apiName: "artifactDerivedFromScene",
  one: {
    object: objPresentationArtifact,
    metadata: {
      apiName: "sourceScenes",
      displayName: "sourceScenes",
      pluralDisplayName: "sourceScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDmlScene,
    metadata: {
      apiName: "derivedArtifact",
      displayName: "derivedArtifact",
      pluralDisplayName: "derivedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "svgraphOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "svgraphOntologyGovernedRecords",
      displayName: "svgraphOntologyGovernedRecords",
      pluralDisplayName: "svgraphOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDmlScene,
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
  apiName: "svgraphOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "svgraphOntologyDomainItems",
      displayName: "svgraphOntologyDomainItems",
      pluralDisplayName: "svgraphOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDmlScene,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionConvertDmlToPptx = defineCreateObjectAction({
  objectType: objConverterPipeline,
  apiName: "convert-dml-to-pptx",
  displayName: "Convert DML to PPTX",
  description: "Initiates a conversion pipeline run from a DML scene to PPTX output.",
  status: "active",
  parameterConfiguration: {
    pipelineId: reqStr(),
    sourceFormat: reqStr(),
    targetFormat: reqStr(),
    isMigrated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStyleReference = defineCreateObjectAction({
  objectType: objStyleReference,
  apiName: "validate-style-reference",
  displayName: "Validate Style Reference",
  description: "Runs validation checks on a style reference definition for correctness.",
  status: "active",
  parameterConfiguration: {
    styleId: reqStr(),
    styleCategory: reqStr(),
    referenceCount: reqInt(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Produces a coverage analysis report for a completed conversion pipeline.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    totalElements: reqInt(),
    supportedElements: reqInt(),
    coverageRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMigrateLegacyArtifact = defineCreateObjectAction({
  objectType: objPresentationArtifact,
  apiName: "migrate-legacy-artifact",
  displayName: "Migrate Legacy Artifact",
  description: "Applies migration rules to upgrade a legacy-format presentation artifact.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    outputFormat: reqStr(),
    slideCount: reqInt(),
    coveragePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSvgShape = defineCreateObjectAction({
  objectType: objSvgShape,
  apiName: "register-svg-shape",
  displayName: "Register SVG Shape",
  description: "Registers a new SVG shape element into the ontology graph.",
  status: "active",
  parameterConfiguration: {
    shapeId: reqStr(),
    shapeType: reqStr(),
    fillColor: reqStr(),
    strokeWidth: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
