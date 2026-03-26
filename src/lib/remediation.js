export function generateRemediationPlan(findings) {
  // Sort findings by priority (1 is highest) then by severity
  const sortedFindings = [...findings].sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    // secondary sort by severity if needed
    const sevA = a.severity === 'High' ? 1 : a.severity === 'Medium' ? 2 : 3;
    const sevB = b.severity === 'High' ? 1 : b.severity === 'Medium' ? 2 : 3;
    return sevA - sevB;
  });

  const quickWins = sortedFindings
    .filter(f => f.difficulty === 'Low' && (f.priority === 1 || f.priority === 2))
    .slice(0, 3) // Top 3 quick wins
    .map(f => ({
      title: f.title,
      action: f.recommendation,
      why: f.businessImpact
    }));

  const roadmap = sortedFindings
    .map(f => ({
      id: f.id,
      title: f.title,
      category: f.category,
      urgency: f.severity, // High, Medium, Low
      effort: f.difficulty, // Low, Medium, High
      action: f.recommendation,
      whyItMatters: f.businessImpact
    }));

  return { quickWins, roadmap };
}
