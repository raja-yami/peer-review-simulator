// Archived K9 separates the two fields with exactly one blank line.
export function splitDraft(id, prompt) {
  const archived = id === 'K9';
  const parts = prompt.split(archived ? /\r?\n\r?\n/ : '<!--DRAFT-->');
  if (parts.length !== 2 || parts.some(part => !part.trim()) ||
      (archived && !parts[1].startsWith('Abstract.'))) {
    throw new Error('Batas sumber hilang atau ambigu: ' + id);
  }
  return { input: archived ? prompt : parts.join(''), source: parts[1] };
}
