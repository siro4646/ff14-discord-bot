export function createDraft({
  type,
  key,
  entries,
  repeat,
  offsetMinutes,
}) {
  return {
    type,
    key,
    entries,
    repeat,
    offsetMinutes,
  };
}
