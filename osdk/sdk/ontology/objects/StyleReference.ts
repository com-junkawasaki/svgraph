import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DmlScene } from './DmlScene.js';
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

export namespace StyleReference {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'definedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isValid'
    | 'ontologyVerificationState'
    | 'referenceCount'
    | 'repositoryAnchorId'
    | 'sceneId'
    | 'styleCategory'
    | 'styleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly referencingScenes: $SingleLinkAccessor<DmlScene>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefinedAt'
     */
    readonly definedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsValid'
     */
    readonly isValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceCount'
     */
    readonly referenceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SceneId'
     */
    readonly sceneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StyleCategory'
     */
    readonly styleCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StyleId'
     */
    readonly styleId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<StyleReference, StyleReference.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StyleReference.Props = keyof StyleReference.Props,
  > = $Osdk.Instance<StyleReference, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StyleReference.Props = keyof StyleReference.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StyleReference extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StyleReference';
  primaryKeyApiName: 'styleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StyleReference.ObjectSet;
    props: StyleReference.Props;
    linksType: StyleReference.Links;
    strictProps: StyleReference.StrictProps;
    requiredProps: 'styleId';
    apiName: 'StyleReference';
    description: 'A reusable style definition (connector-style, text-style, fill-effects) referenced across DML scenes.';
    displayName: 'Style Reference';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      referencingScenes: $ObjectMetadata.Link<DmlScene, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'styleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefinedAt'
       */
      definedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsValid'
       */
      isValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceCount'
       */
      referenceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneId'
       */
      sceneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StyleCategory'
       */
      styleCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StyleId'
       */
      styleId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.StyleReference';
    status: 'ACTIVE';
    titleProperty: 'styleId';
    type: 'object';
    visibility: undefined;
  };
}

export const StyleReference = {
  type: 'object',
  apiName: 'StyleReference',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'styleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StyleReference',
  },
} satisfies StyleReference & { internalDoNotUseMetadata: { rid: string } } as StyleReference;
