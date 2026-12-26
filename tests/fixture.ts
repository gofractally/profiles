import f0 from "../ui/src/fixtures/decisions.answer.bin?bytes";
import f1 from "../ui/src/fixtures/decisions.asking.answer.bin?bytes";
import f2 from "../ui/src/fixtures/decisions.request.bin?bytes";
import f3 from "../ui/src/fixtures/me.answer.bin?bytes";
import f4 from "../ui/src/fixtures/me.nobody.answer.bin?bytes";
import f5 from "../ui/src/fixtures/me.request.bin?bytes";
import f6 from "../ui/src/fixtures/me.unconfirmed.answer.bin?bytes";
import f7 from "../ui/src/fixtures/request.answer.bin?bytes";
import f8 from "../ui/src/fixtures/request.decided.answer.bin?bytes";
import f9 from "../ui/src/fixtures/request.id.bin?bytes";
import f10 from "../ui/src/fixtures/request.request.bin?bytes";
const fixtures: Record<string, Uint8Array> = {
    "decisions.answer": f0,
    "decisions.asking.answer": f1,
    "decisions.request": f2,
    "me.answer": f3,
    "me.nobody.answer": f4,
    "me.request": f5,
    "me.unconfirmed.answer": f6,
    "request.answer": f7,
    "request.decided.answer": f8,
    "request.id": f9,
    "request.request": f10,
};
export function fixture(name:string) {
    if (!fixtures[name]) throw Error("Missing fixture " + name);
    return fixtures[name].slice();
}
