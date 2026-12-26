/** The prepared-query subset used by Profiles. The payload and schema are validated by loadPrepared. */
export type PqlArtifact = {
    format: string;
    version: number;
    signature: string;
    query: string;
    keys: string[];
    units: number[];
    positions: { line: number; column: number }[];
    parameters: { name: string; type: string; required: boolean; nullable: boolean; hasDefault: boolean; wire: unknown }[];
    responseType: unknown;
    schema: unknown;
    schemaHash: number;
};
export function loadPrepared<Variables extends object, Data>(artifact: PqlArtifact): {
    request(variables: Variables): Uint8Array;
    read(answer: Uint8Array): { data?: Data | null; errors?: { message: string }[] };
};
export class PqlPrepared { static otherDefinitions(answer: Uint8Array): boolean; }
