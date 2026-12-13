const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
export const esc = (text: string) => text.replace(/[&<>"]/g, (c) => ENTITIES[c]!);
