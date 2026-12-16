import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSvgShape {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fillColor: {
      displayName: 'FillColor';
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
    isFreeform: {
      displayName: 'IsFreeform';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    renderedAt: {
      displayName: 'RenderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sceneId: {
      displayName: 'SceneId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shapeId: {
      displayName: 'ShapeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shapeType: {
      displayName: 'ShapeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    strokeWidth: {
      displayName: 'StrokeWidth';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Registers a new SVG shape element into the ontology graph.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fillColor: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFreeform?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly renderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sceneId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shapeId: ActionParam.PrimitiveType<'string'>;

    readonly shapeType: ActionParam.PrimitiveType<'string'>;

    readonly strokeWidth: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new SVG shape element into the ontology graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSvgShape.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSvgShape.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new SVG shape element into the ontology graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fillColor
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFreeform]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sceneId]
 * @param {ActionParam.PrimitiveType<"string">} shapeId
 * @param {ActionParam.PrimitiveType<"string">} shapeType
 * @param {ActionParam.PrimitiveType<"double">} strokeWidth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSvgShape extends ActionDefinition<registerSvgShape.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSvgShape';
    description: 'Registers a new SVG shape element into the ontology graph.';
    displayName: 'Register SVG Shape';
    modifiedEntities: {
      SvgShape: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSvgShape.ParamsDefinition;
    rid: 'ri.action.register-svg-shape';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-svg-shape';

    signatures: registerSvgShape.Signatures;
  };
  apiName: 'registerSvgShape';
  type: 'action';
  unsanitizedApiName: 'register-svg-shape';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSvgShape: registerSvgShape = {
  apiName: 'registerSvgShape',
  type: 'action',
  unsanitizedApiName: 'register-svg-shape',
  osdkMetadata: $osdkMetadata,
};
