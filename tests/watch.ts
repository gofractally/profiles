import { pictures } from "./host";
import * as source from "../ui/src/plugin-live";
export { retry, plugin, watchRequest, watchDecisions } from "../ui/src/plugin-live";
export const watchMine: typeof source.watchMine = handler => {
    if (!pictures.active) return source.watchMine(handler);
    pictures.watchers.push(item => handler(item as Parameters<typeof handler>[0]));
    return () => {};
};
