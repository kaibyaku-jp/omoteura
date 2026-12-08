// Messages between the extension host and the diagram webview.

/** An Excalidraw element as stored in the drawing; only the fields Omoteura reads are typed. */
export interface SceneElement {
  id: string;
  type: string;
  strokeColor?: string;
  strokeWidth?: number;
  strokeStyle?: string;
  link?: string | null;
  isDeleted?: boolean;
  [key: string]: unknown;
}

export interface Scene {
  elements: SceneElement[];
  appState: Record<string, unknown>;
  files: Record<string, unknown>;
}

/** Host to webview. */
export type HostMessage =
  /** discardEdits: replace the drawing even if the user has edited it, as reverting does. */
  | { type: "load"; revision: number; scene: Scene; discardEdits: boolean }
  | { type: "error"; message: string }
  /** Asks for the drawing as Excalidraw saves it. */
  | { type: "serialize"; requestId: number }
  /** Asks which shapes are selected. */
  | { type: "selection"; requestId: number }
  /** The drawing as it was at signature is saved. */
  | { type: "saved"; signature: string }
  /** Changes one element as the user would; for the integration tests. */
  | { type: "edit"; elementId: string; changes: Record<string, unknown> };

/** Webview to host. */
export type WebviewMessage =
  | { type: "ready" }
  /**
   * The webview holds this revision. kept: it left the revision's scene out
   * to keep edits made while it was on its way, and still shows the last one.
   */
  | { type: "rendered"; revision: number; elementCount: number; kept: boolean }
  /** The user changed the drawing since it was loaded or saved. */
  | { type: "changed" }
  /** signature identifies this state of the drawing, to tell later changes from it. */
  | { type: "serialized"; requestId: number; drawing: string; signature: string }
  /** The selected shapes, a bound text standing for its container. */
  | { type: "selected"; requestId: number; elements: { id: string; link: string | null }[] }
  | { type: "openLink"; elementId: string }
  | { type: "failed"; message: string };
