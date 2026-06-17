// ─── Shared publish helpers ───────────────────────────────────────────────────
// Used by the full-screen draft editor (SuggestionDraftView) and the direct
// "Accept & publish" flow in the Suggestions pane (SuggestionsEAView). Kept in a
// non-component module so React Fast Refresh stays happy across both importers.

// id generation (module-scope so it stays out of component render — purity rule)
export function uid(prefix) {
  return `${prefix}-${Date.now()}`;
}

// Persist a newly-published article into a KB folder (creating the folder entry
// if needed) and record its suggestion as published.
export function persistPublishedArticle(article, folder) {
  let folders = [];
  try { folders = JSON.parse(localStorage.getItem('kb_synced_folders') || '[]'); } catch { folders = []; }

  let entry = folders.find(f => (f.projectId || f.id) === folder.id);
  if (!entry) {
    entry = {
      id: folder.id,
      projectId: folder.id,
      name: folder.name,
      articleCount: 0,
      sourceType: 'internal',
      sources: [],
      syncedAt: new Date().toISOString(),
      articles: [],
    };
    folders.push(entry);
  }
  if (!Array.isArray(entry.articles)) entry.articles = [];
  entry.articles.push(article);
  entry.articleCount = entry.articles.length;
  localStorage.setItem('kb_synced_folders', JSON.stringify(folders));

  try {
    const published = JSON.parse(localStorage.getItem('kb_suggestions_published') || '[]');
    if (!published.includes(article.suggestionId)) {
      published.push(article.suggestionId);
      localStorage.setItem('kb_suggestions_published', JSON.stringify(published));
    }
  } catch {
    /* ignore */
  }
}
