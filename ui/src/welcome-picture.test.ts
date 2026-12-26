import markup from "../../site/welcome.html?raw";
import * as entry from "./welcome";
// THE WELCOME PAGE SHOWS THE PICTURE THE ACCOUNT ALREADY HAS (welcome.html, src/welcome.ts), from the address the
// node is asked for. The page as it is written, drawn in the browser and handed its plugin's watched answer by the
// test with a local fixture.
//
// An account whose name does not fit an account number is written as the text of its number, `#` and thirteen
// characters (gofractally/psibase#2718), and that text is how the plugin's answer names where its picture is. In an
// address, `#` begins the part a browser keeps to itself.
import { suite } from "../../tests/spec";
const { beforeEach, expect, it } = suite("Welcome pictures");

import type { Live, Mine } from "./hooks";

import { lib, pictures } from "../../tests/host";
const MARKUP = markup;
const BODY = MARKUP.slice(MARKUP.indexOf("<body>") + 6, MARKUP.indexOf("</body>")).replace(/<script[\s\S]*?<\/script>/g, "");

/** The welcome page of `user`, handed `mine` as its plugin's answer: the address its picture is shown from (null: none). */
const pictureOf = async (user: string, mine: Partial<Mine>) => {
    lib.state = {user, status:"live", reason:""};
    lib.approval = false;
    pictures.active = true;
    lib.stateHandlers.clear();
    pictures.watchers.length = 0;
    document.body.innerHTML = BODY;
    (entry as unknown as { mount(): void }).mount();
    const item: Live<Mine> = { pending: false, followed: true, data: { account: user, displayName: "", bio: "", picture: "", pictureBlock: 0, unsavedPicture: null, provider: "", ...mine } };
    for (const watcher of pictures.watchers) watcher(item);
    return document.querySelector("#face img")?.getAttribute("src") ?? null;
};
/** What a browser makes of the address: the path the node is asked for, what follows `?`, and what is never sent (from `#` on). */
const asked = (src: string | null) => {
    const url = new URL(src ?? "", "https://profiles.example");
    return { path: decodeURIComponent(url.pathname), version: url.search, kept: url.hash };
};

beforeEach(() => {
    document.body.innerHTML = "";
});

it("the picture a person whose name is hashed already has is shown from an address the node is asked for whole", async () => {
    expect(asked(await pictureOf("tkbznonku", { picture: "/avatar/#lahl5g6q6hxia", pictureBlock: 7 }))).toEqual({ path: "/avatar/#lahl5g6q6hxia", version: "?v=7", kept: "" });
    expect(asked(await pictureOf("tkbznonku", { picture: "/avatar/#lahl5g6q6hxia", pictureBlock: 0 }))).toEqual({ path: "/avatar/#lahl5g6q6hxia", version: "", kept: "" });
    // (Another such account: its own address.)
    expect(asked(await pictureOf("mhcfhrdpw", { picture: "/avatar/#ofv5wkvollsqa", pictureBlock: 7 })).path).toBe("/avatar/#ofv5wkvollsqa");
});

it("a name that reads back: the address it had; no picture: none is asked for", async () => {
    expect(await pictureOf("tkaghnhqw", { picture: "/avatar/tkaghnhqw", pictureBlock: 7 })).toBe("/avatar/tkaghnhqw?v=7");
    expect(await pictureOf("tkaghnhqw", { picture: "/avatar/tkaghnhqw", pictureBlock: 0 })).toBe("/avatar/tkaghnhqw");
    expect(await pictureOf("tkaghnhqw", {})).toBeNull();
});
