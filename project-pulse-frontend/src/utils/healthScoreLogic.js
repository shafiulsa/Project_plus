/**
 * Project Health Score Calculation Logic
 * Score ranges from 0-100
 * 
 * Factors considered:
 * 1. Recent client satisfaction ratings (40%)
 * 2. Recent employee confidence levels (30%)
 * 3. Project progress vs timeline (20%)
 * 4. Number of flagged issues/risks (10%)
 */

export const calculateHealthScore = (project, checkIns = [], feedbacks = [], risks = []) => {
  let score = 100;
  
  // 1. Client Satisfaction (40%)
  const recentFeedbacks = feedbacks
    .filter(f => new Date(f.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) // Last 30 days
    .slice(0, 4); // Last 4 feedbacks
  
  if (recentFeedbacks.length > 0) {
    const avgSatisfaction = recentFeedbacks.reduce((sum, f) => sum + f.satisfactionRating, 0) / recentFeedbacks.length;
    const satisfactionScore = (avgSatisfaction / 5) * 40; // Convert 1-5 scale to 0-40
    score = score * 0.6 + satisfactionScore; // 60% of existing score + satisfaction component
  }

  // 2. Employee Confidence (30%)
  const recentCheckIns = checkIns
    .filter(c => new Date(c.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) // Last 30 days
    .slice(0, 4); // Last 4 check-ins
  
  if (recentCheckIns.length > 0) {
    const avgConfidence = recentCheckIns.reduce((sum, c) => sum + c.confidenceLevel, 0) / recentCheckIns.length;
    const confidenceScore = (avgConfidence / 5) * 30; // Convert 1-5 scale to 0-30
    score = score * 0.7 + confidenceScore; // 70% of current score + confidence component
  }

  // 3. Progress vs Timeline (20%)
  const timelineProgress = calculateTimelineProgress(project);
  const progressScore = timelineProgress * 20; // Convert 0-1 to 0-20
  score = score * 0.8 + progressScore; // 80% of current score + progress component

  // 4. Flagged Issues/Risks (10%)
  const recentRisks = risks.filter(r => r.status === 'Open');
  const highRisks = recentRisks.filter(r => r.severity === 'High').length;
  
  // Deduct points for high risks
  const riskDeduction = Math.min(highRisks * 5, 10); // Max 10 points deduction
  score = Math.max(0, score - riskDeduction);

  // Round to nearest integer and ensure within bounds
  return Math.max(0, Math.min(100, Math.round(score)));
};

const calculateTimelineProgress = (project) => {
  const now = new Date();
  const start = new Date(project.startDate);
  const end = new Date(project.endDate);
  
  const totalDuration = end - start;
  const elapsedDuration = now - start;
  
  if (totalDuration <= 0 || elapsedDuration < 0) return 0;
  if (elapsedDuration > totalDuration) return 1;
  
  return elapsedDuration / totalDuration;
};

/**
 * Determine project status based on health score
 */
export const getProjectStatus = (healthScore) => {
  if (healthScore >= 80) return 'On Track';
  if (healthScore >= 60) return 'At Risk';
  return 'Critical';
};

/**
 * Get health score color based on value
 */
export const getHealthScoreColor = (score) => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  return 'text-red-600';
};

/**
 * Get health score background color
 */
export const getHealthScoreBgColor = (score) => {
  if (score >= 80) return 'bg-green-100';
  if (score >= 60) return 'bg-yellow-100';
  return 'bg-red-100';
};