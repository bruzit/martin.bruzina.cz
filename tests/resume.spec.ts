import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";
import { parse } from "yaml";

type Schema = { $ref?: string; properties?: Record<string, Schema>; items?: Schema };
const { validate, schema } = createRequire(import.meta.url)("@jsonresume/schema") as {
  validate: (resume: unknown, callback: (errors: unknown[] | null, valid: boolean) => void) => void;
  schema: Schema & { definitions: Record<string, Schema> };
};

const load = (file: string) => parse(readFileSync(file, "utf8"));
const resume = load("content/resume.yaml");
const card = load("content/card.yaml");

const unknownKeys = (data: unknown, node: Schema | undefined, path: string): string[] => {
  const resolved = node?.$ref ? schema.definitions[node.$ref.replace("#/definitions/", "")] : node;
  if (Array.isArray(data)) return data.flatMap((item, i) => unknownKeys(item, resolved?.items, `${path}[${i}]`));
  if (data === null || typeof data !== "object") return [];
  return Object.entries(data).flatMap(([key, value]) =>
    resolved?.properties?.[key]
      ? unknownKeys(value, resolved.properties[key], `${path}.${key}`)
      : [`${path}.${key}`],
  );
};

test("resume passes the JSON Resume schema", () => {
  validate(resume, (errors, valid) => {
    expect(errors ?? []).toEqual([]);
    expect(valid).toBe(true);
  });
});

test("resume uses only keys the schema declares", () => {
  expect(unknownKeys(resume, schema, "resume")).toEqual([]);
});

test("resume matches the card", () => {
  const { basics } = resume;
  const profile = (network: string) => basics.profiles.find((p: { network: string }) => p.network === network).url;
  const link = (kind: string) => card.links.find((l: { kind: string }) => l.kind === kind).href;
  const phone = card.contact.items.find((i: { kind: string }) => i.kind === "phone").href;
  expect(basics.name).toBe(card.name);
  expect(basics.email).toBe(card.consulting.inquiry.email);
  expect(profile("LinkedIn")).toBe(link("linkedin"));
  expect(profile("GitHub")).toBe(link("github"));
  expect(basics.phone.replace(/\D/g, "")).toBe(phone.replace(/\D/g, ""));
});
