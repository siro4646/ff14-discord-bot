import path from "path";

export function resolveTemplatePath(ownerKey) {
  return path.resolve(
    process.cwd(),
    "data",
    "templates",
    `${ownerKey}.json`
  );
}
