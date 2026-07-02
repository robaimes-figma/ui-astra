/**
 * Ambient types for the virtual `figma` module used by Code Connect template
 * files (`*.figma.ts`). This mirrors the API from
 * `@figma/code-connect/figma-types` but is kept permissive and uses a default
 * export, so the `import figma from "figma"` style resolves without changing
 * this project's `esModuleInterop` / global `types` settings.
 *
 * Autocomplete for template files comes from here; the actual `figma` runtime is
 * provided by the Code Connect CLI when it parses/publishes these files.
 */
declare module "figma" {
  /** A rendered snippet section (opaque here; produced by `figma.code`). */
  type TemplateResult = unknown;

  interface InstanceHandle {
    /** Read a TEXT property. */
    getString(propName: string): string;
    /** Read a BOOLEAN (or True/False variant) property. */
    getBoolean(propName: string): boolean;
    /** Read a VARIANT property, mapping each Figma option to a code value. */
    getEnum<T = string>(propName: string, valueMapping: Record<string, T>): T;
    /** Find a nested INSTANCE_SWAP / child instance by layer name. */
    findInstance(layerName: string): InstanceHandle;
    /** Read a slot (child content) property. */
    getSlot(slotName: string): TemplateResult;
    /** All child instances. */
    getChildren(): InstanceHandle[];
    /** Find connected child instances matching a predicate. */
    findConnectedInstances(
      predicate?: (node: InstanceHandle) => boolean,
      options?: { traverseInstances?: boolean; path?: string[] },
    ): InstanceHandle[];
    /** Whether this instance's main component has Code Connect. */
    hasCodeConnect(): boolean;
    /** Render this instance's own Code Connect template. */
    executeTemplate(): {
      example: TemplateResult;
      metadata?: { props?: Record<string, unknown> };
    };
  }

  interface Figma {
    /** The instance the snippet is being generated for. */
    readonly selectedInstance: InstanceHandle;
    /** The current layer (alias of selectedInstance for non-instance nodes). */
    readonly currentLayer: InstanceHandle;
    /** Tagged template used to author the code snippet. */
    code(strings: TemplateStringsArray, ...values: unknown[]): TemplateResult;
  }

  const figma: Figma;
  export default figma;
}
