export function objectHasKeys(object: Record<string, any> | undefined): boolean {
  return !object || !Object.keys(object).length;
}
