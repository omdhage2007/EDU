/**
 * Offline / no-API fallback for EduLens chat — deterministic, educator-focused replies.
 * Used when Netlify Claude function is unavailable and GEMINI_API_KEY is not set.
 */
export function localEduLensReply(userMessage: string, schoolContext: string): string {
  const q = userMessage.toLowerCase().trim();
  const ctx = schoolContext.toLowerCase();

  if (/risk|at risk|danger|struggling|intervention/i.test(q)) {
    return (
      `**From your class data:**\n\n` +
      `- Prioritize students with **HIGH** risk first — short 1:1 check-ins and a clear catch-up plan.\n` +
      `- Pair medium-risk learners with a stable study buddy for the weakest subject.\n` +
      `- Share a weekly parent note for anyone below **75% attendance**.\n\n` +
      `_Context snapshot:_ ${schoolContext.slice(0, 400)}${schoolContext.length > 400 ? '…' : ''}`
    );
  }

  if (/gap|learning gap|subject|weak|topic/i.test(q)) {
    return (
      `**Learning gaps (local summary):**\n\n` +
      `- Review **Math** and **Physics** first if your data shows the most “Needs Work” topics.\n` +
      `- Run a 10-minute exit ticket after each unit; group students by wrong-answer pattern.\n` +
      `- Use the **Learning Gaps** tab for per-topic heatmaps and weakest-topic lists.\n\n` +
      `_Data context:_ ${schoolContext.slice(0, 350)}${schoolContext.length > 350 ? '…' : ''}`
    );
  }

  if (/attend|absent|presence/i.test(q)) {
    return (
      `**Attendance ideas:**\n\n` +
      `- Celebrate streaks; for drops below **75%**, trigger a quick counselor + parent SMS template.\n` +
      `- Correlate absences with assessment dips in **Reports** before assigning extra work.\n` +
      `- Try Friday “recovery slots” for students who missed core lessons.\n\n` +
      `_Your dataset:_ ${ctx.includes('average') ? schoolContext.slice(0, 300) : 'See Dashboard averages.'}`
    );
  }

  if (/improve|strategy|plan|tip|how to/i.test(q)) {
    return (
      `**Practical strategies:**\n\n` +
      `1. **Data:** Use risk level + weakest topics to order interventions.\n` +
      `2. **Instruction:** 5-minute daily retrieval practice on the top weak topic school-wide.\n` +
      `3. **Feedback:** Short rubric-based feedback on the next assignment for each high-risk student.\n\n` +
      `For AI-generated detail, add **GEMINI_API_KEY** in a .env file, or deploy with **ANTHROPIC_API_KEY** on Netlify for Claude.\n\n` +
      `_Context:_ ${schoolContext.slice(0, 280)}${schoolContext.length > 280 ? '…' : ''}`
    );
  }

  if (/summary|overview|performance|class/i.test(q)) {
    return (
      `**Class snapshot (offline assistant):**\n\n` +
      `${schoolContext || 'Connect Firebase and seed demo data for live numbers.'}\n\n` +
      `- Use **Seed Demo Data** on the Dashboard if your database is empty.\n` +
      `- **AI Assistant** can use full cloud AI when API keys are configured.\n`
    );
  }

  return (
    `**EduLens (offline mode)**\n\n` +
    `I can answer better with **live APIs**: set **GEMINI_API_KEY** in a .env file for this dev server, or deploy to Netlify with **ANTHROPIC_API_KEY** for Claude.\n\n` +
    `**Quick take:** Re-read your question in light of risk levels, attendance, and weakest topics — those three drive most interventions.\n\n` +
    `**Your question:** ${userMessage}\n\n` +
    `**Context I see:** ${schoolContext.slice(0, 450)}${schoolContext.length > 450 ? '…' : ''}`
  );
}
