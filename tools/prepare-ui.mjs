// Maintainer command. PsiDE builds the checked-in modules without running this script.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const sdk = process.argv[2] || process.env.PSIDE_SDK;
if (!sdk) throw Error("Supply the directory containing PsiDE's sdk folder");
const pql = resolve(sdk, "sdk/pql");
const { loadSchema, prepareArtifact } = await import(pathToFileURL(join(pql, "pql-prepare.js")));
const schema = loadSchema(new Uint8Array(await readFile(join(root, "rust/profiles-client-api/schema.bin"))));
const queries = join(root,"ui/src/queries");
const generated = join(root,"ui/src/generated");
const runtime = join(root,"ui/psio");
const verify = process.argv.includes("--check");
const output = async (path, value) => {
    if (verify) {
        if (await readFile(path,"utf8") !== value) throw Error("Stale generated input " + path);
    } else await writeFile(path, value);
};
if (!verify) await Promise.all([generated, runtime].map(dir=>mkdir(dir,{recursive:true})));
const names = (await readdir(queries)).filter(name => name.endsWith(".graphql")).sort();
for (const name of names) {
    const text = await readFile(join(queries,name), "utf8");
    const artifact = prepareArtifact(schema, text);
    await output(join(generated,name.replace(/\.graphql$/, ".ts")), "export default " + JSON.stringify(artifact) + ";\n");
}
const modules = ["pql-errors","pql-prepared","pql-wire","pssz-core","pssz-json","pssz-key","pssz-transcode","pssz-view","pssz","time"];
for (const module of modules) await output(join(runtime,module+".js"), await readFile(join(pql,module+".js"),"utf8"));
console.log((verify ? "Verified " : "Prepared ") + names.length + " queries and " + modules.length + " runtime modules");
