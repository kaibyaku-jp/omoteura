/**
 * Whether the user has changed the drawing since it was last loaded or
 * saved. clean is the signature it had then, undefined before the first
 * load; userActed says the user has pointed, typed, pasted or dropped
 * something since, so a change Excalidraw made by itself does not count.
 */
export function hasUnsavedEdits(changes: { clean: string | undefined; userActed: boolean }, current: string): boolean {
  return changes.clean !== undefined && changes.userActed && current !== changes.clean;
}
