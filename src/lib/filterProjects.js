/** Case-insensitive substring search over title, stack, tags, client and kind. */
export function filterProjects(projects, query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return projects;
  return projects.filter((p) =>
    [p.title, p.client, p.kind, p.category, ...(p.stack || []), ...(p.tags || [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(q),
  );
}
