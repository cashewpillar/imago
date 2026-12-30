// Setup for verify-page on exercises.html: seeds one log for today so the
// log-entry (edit) and day-detail triggers exist, then adds week/month passes.
// Run: node ~/.claude/skills/meta-verify-page/verify-page.mjs exercises.html --setup verify/exercises.mjs
export default async (page) => {
  await page.evaluate(async () => {
    const ex = [...EX.values()].find(e => e.mode !== 'hold') || [...EX.values()][0];
    const d = new Date();
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const now = Date.now();
    await db.logs.clear();
    await db.logs.add({ id: 'verify-1', date, exerciseId: ex.id, sets: 3, reps: 10, seconds: null, note: '', createdAt: now, updatedAt: now });
    await reload();
  });
};

export const states = {
  week: async (page) => { await page.click('.tab[data-view="week"]'); },
  month: async (page) => { await page.click('.tab[data-view="month"]'); },
};
