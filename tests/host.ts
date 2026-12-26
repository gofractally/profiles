type LiveItem = { block: number; pending: boolean; followed: boolean; answer: Uint8Array };
type State = { status: string; user: string; reason: string };
export const lib = (() => {
    const opened: { query: Uint8Array; onItem: (item: { block: number; pending: boolean; followed: boolean; answer: Uint8Array }) => void; onEnd?: (error?: string) => void; stopped: boolean }[] = [];
    const stateHandlers = new Set<(state: { status: string; user: string; reason: string }) => void>();
    const sessionHandlers = new Set<(state: { status: string; user: string; reason: string }) => void>();
    const calls: [string, unknown][] = [];
    return { approval: false, pending: [] as {method:string;args:unknown;done:()=>void;fail:(e:Error)=>void}[], opened, stateHandlers, sessionHandlers, calls, state: { status: "live", user: "alice", reason: "" } };
})();
export const { account, clientPlugin } = ({
    account: { switchTo: () => {}, signIn: () => {}, links: { home: () => "https://x/" } },
    clientPlugin: () => ({
        state: () => lib.state,
        onState: (handler: (state: State) => void) => {
            lib.stateHandlers.add(handler);
            handler(lib.state);
            return () => void lib.stateHandlers.delete(handler);
        },
        onSession: (handler: (state: State) => void) => {
            lib.sessionHandlers.add(handler);
            return () => void lib.sessionHandlers.delete(handler);
        },
        onPresent: () => () => {},
        live: (query: Uint8Array, onItem: (item: LiveItem) => void, onEnd?: (error?: string) => void) => {
            const one = { query, onItem, onEnd, stopped: false };
            lib.opened.push(one);
            return () => void (one.stopped = true);
        },
        call: (method: string, args: unknown) => {
            if (lib.approval) return new Promise<void>((done,fail) => lib.pending.push({method,args,done,fail}));
            lib.calls.push([method,args]);
            return Promise.resolve();
        },
    }),
});

export const tab = { location: new URL("https://profiles.psibase.example/approve.html"), get top() { return this; } };
export const dock = { ready: Promise.resolve(false), app: "profiles", open: () => {} };
export const pictures = { active: false, watchers: [] as ((item:unknown)=>void)[] };
