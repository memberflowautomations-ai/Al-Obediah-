export function clsx(
  ...args: Array<string | undefined | null | false | Record<string, boolean>>
): string {
  const out: string[] = [];
  for (const a of args) {
    if (!a) continue;
    if (typeof a === "string") out.push(a);
    else
      for (const [k, v] of Object.entries(a)) {
        if (v) out.push(k);
      }
  }
  return out.join(" ");
}
