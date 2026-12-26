import markup from "../../site/approve.html?raw";
import * as entry from "./approve";
// The approval page (approve.html, src/approve.ts) with the node's library answered here and the plugin's answers
// the plugin's own tests wrote (src/fixtures): the one request is WATCHED, shown with the app's reason, answered in
// one press, and seen to be decided elsewhere without asking again.
import { suite } from "../../tests/spec";
const { beforeEach, expect, it } = suite("Profile approvals");

import { tab, lib, pictures } from "../../tests/host";
import { fixture } from "../../tests/fixture";
const ID = new TextDecoder().decode(fixture("request.id"));
const MARKUP = markup;
const BODY = MARKUP.slice(MARKUP.indexOf("<body>") + 6, MARKUP.indexOf("</body>")).replace(/<script[\s\S]*?<\/script>/g, "");
const at = (id: string) => document.getElementById(id)!;
const settled = async () => {
    for (let i = 0; i < 8; i++) await Promise.resolve();
};
const answerOf = (id: string) => ({ block: 41, pending: false, followed: true, answer: fixture(id) });

const open = async (search: string) => {
    lib.opened.length = 0;
    lib.pending.length = 0;
    document.body.innerHTML = BODY;
    tab.location.search = search;
    (entry as unknown as { mount(): void }).mount();
};

beforeEach(() => {
    lib.approval = true;
    pictures.active = false;
    lib.stateHandlers.clear();
    lib.sessionHandlers.clear();
    lib.state = { status: "live", user: "alice", reason: "" };
});

it("the one request is watched by its id, and shown with who asks and the app's reason in its own words", async () => {
    await open(`?request=${ID}`);
    expect(lib.opened.map((o) => [...o.query])).toEqual([[...fixture("request.request")]]);
    expect(at("wait").hidden).toBe(false);
    lib.opened[0].onItem(answerOf("request.answer"));
    expect([at("decide").hidden, at("asker").textContent, at("allow").textContent]).toEqual([false, "@shop", "Allow shop"]);
    expect([at("reason").hidden, at("reason").textContent]).toEqual([false, "It says: “to show who you trade with”"]);
});

it("one press answers it; the watch saying it is decided meanwhile does not take the question away, and then it says what was answered", async () => {
    await open(`?request=${ID}`);
    lib.opened[0].onItem(answerOf("request.answer"));
    at("decline").click();
    expect(lib.pending.map((c) => [c.method, c.args])).toEqual([["answer_request", { id: ID, allow: false }]]);
    // The plugin's watch is ahead of its call's reply.
    lib.opened[0].onItem(answerOf("request.decided.answer"));
    expect(at("decide").hidden).toBe(false);
    lib.pending[0].done();
    await settled();
    expect([at("other").hidden, at("other-title").textContent]).toEqual([false, "Not allowed"]);
});

it("decided elsewhere meanwhile: the page says so, having asked nothing again", async () => {
    await open(`?request=${ID}`);
    lib.opened[0].onItem(answerOf("request.answer"));
    lib.opened[0].onItem(answerOf("request.decided.answer"));
    expect([at("decide").hidden, at("other-title").textContent]).toEqual([true, "This was answered already"]);
    expect([lib.opened.length, lib.pending.length]).toEqual([1, 0]);
});

it("an answer of the watch that cannot be read is said to be so", async () => {
    await open(`?request=${ID}`);
    lib.opened[0].onItem({ block: 41, pending: false, followed: true, answer: new Uint8Array([9, 9]) });
    expect([at("decide").hidden, at("other-title").textContent]).toEqual([true, "The request could not be read"]);
});

it("an answer that was not taken is said, and the question is there again", async () => {
    await open(`?request=${ID}`);
    lib.opened[0].onItem(answerOf("request.answer"));
    at("allow").click();
    lib.pending[0].fail(new Error("the request is not known"));
    await settled();
    expect([at("decide").hidden, at("status").textContent]).toEqual([false, "Not saved: the request is not known"]);
    expect((at("allow") as HTMLButtonElement).disabled).toBe(false);
});

it("an address with no request in the form of one watches nothing and says so", async () => {
    await open("?request=not%20an%20id");
    expect(lib.opened.length).toBe(0);
    expect(at("other-title").textContent).toBe("This request is not known here");
});

it("made as another account than the one the page is open as: nothing of it is shown", async () => {
    await open(`?request=${ID}&user=bob`);
    lib.opened[0]?.onItem(answerOf("request.answer"));
    expect([at("decide").hidden, at("other-title").textContent]).toEqual([true, "This request was made as another account"]);
});
