<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/svgraph — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-svgraph-v1`
- **Display Name**: SVGraph Presentation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `svgraphOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `svgraphOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 10 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DmlScene` (PK: `sceneId`) — A DrawingML scene definition file (.dml) describing a presentation slide layout with shapes, tables, and text.
- `SvgShape` (PK: `shapeId`) — An individual SVG shape primitive (rect, circle, path, polygon, etc.) within a rendered graph.
- `PresentationArtifact` (PK: `artifactId`) — A generated PPTX or PresentationML output file produced by the converter pipeline.
- `ConverterPipeline` (PK: `pipelineId`) — A configured conversion run that transforms DML/SVG input into PresentationML output.
- `StyleReference` (PK: `styleId`) — A reusable style definition (connector-style, text-style, fill-effects) referenced across DML scenes.
- `CoverageReport` (PK: `reportId`) — An analysis report measuring feature coverage and unsupported elements in a conversion.
