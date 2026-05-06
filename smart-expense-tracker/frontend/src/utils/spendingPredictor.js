/**
 * AI Feature 2: Spending Prediction using Linear Regression
 * Predicts next month's expenses based on the last 6 months of data.
 *
 * Algorithm: Simple Linear Regression
 *   y = mx + b
 *   where x = month index (0, 1, 2...) and y = expense amount
 */

/**
 * Performs simple linear regression on (x, y) pairs.
 * @param {number[]} xValues
 * @param {number[]} yValues
 * @returns {{ slope: number, intercept: number, r2: number }}
 */
const linearRegression = (xValues, yValues) => {
  const n = xValues.length;
  if (n < 2) return { slope: 0, intercept: yValues[0] || 0, r2: 0 };

  const sumX = xValues.reduce((a, b) => a + b, 0);
  const sumY = yValues.reduce((a, b) => a + b, 0);
  const sumXY = xValues.reduce((acc, x, i) => acc + x * yValues[i], 0);
  const sumX2 = xValues.reduce((acc, x) => acc + x * x, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // R² (coefficient of determination) — how well the line fits
  const meanY = sumY / n;
  const ssTot = yValues.reduce((acc, y) => acc + Math.pow(y - meanY, 2), 0);
  const ssRes = yValues.reduce((acc, y, i) => {
    const predicted = slope * xValues[i] + intercept;
    return acc + Math.pow(y - predicted, 2);
  }, 0);
  const r2 = ssTot === 0 ? 1 : Math.max(0, 1 - ssRes / ssTot);

  return { slope, intercept, r2 };
};

/**
 * Predicts next month's total expense.
 * @param {Array} monthlyData - Array of { month: 'YYYY-MM', income: number, expense: number }
 * @returns {{
 *   predictedExpense: number,
 *   predictedIncome: number,
 *   trend: 'increasing' | 'decreasing' | 'stable',
 *   confidence: 'high' | 'medium' | 'low',
 *   r2: number,
 *   percentChange: number,
 *   nextMonthLabel: string,
 * }}
 */
const predictNextMonth = (monthlyData) => {
  if (!monthlyData || monthlyData.length < 2) {
    return null;
  }

  // Filter months that have actual data (at least expense > 0)
  const dataPoints = monthlyData.filter((d) => d.expense > 0 || d.income > 0);
  if (dataPoints.length < 2) return null;

  const xValues = dataPoints.map((_, i) => i);
  const expenseValues = dataPoints.map((d) => d.expense);
  const incomeValues = dataPoints.map((d) => d.income);

  const expenseRegression = linearRegression(xValues, expenseValues);
  const incomeRegression = linearRegression(xValues, incomeValues);

  const nextX = dataPoints.length; // next month index
  const predictedExpense = Math.max(0, Math.round(expenseRegression.slope * nextX + expenseRegression.intercept));
  const predictedIncome = Math.max(0, Math.round(incomeRegression.slope * nextX + incomeRegression.intercept));

  // Determine trend from slope
  const lastExpense = expenseValues[expenseValues.length - 1];
  const percentChange = lastExpense > 0 ? ((predictedExpense - lastExpense) / lastExpense) * 100 : 0;

  let trend = 'stable';
  if (percentChange > 5) trend = 'increasing';
  else if (percentChange < -5) trend = 'decreasing';

  // Confidence based on R²
  let confidence = 'low';
  if (expenseRegression.r2 >= 0.7) confidence = 'high';
  else if (expenseRegression.r2 >= 0.4) confidence = 'medium';

  // Next month label
  const lastMonth = dataPoints[dataPoints.length - 1].month; // 'YYYY-MM'
  const [year, month] = lastMonth.split('-').map(Number);
  const nextDate = new Date(year, month, 1); // month is 0-indexed in JS, so this correctly moves to next month
  const nextMonthLabel = nextDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return {
    predictedExpense,
    predictedIncome,
    trend,
    confidence,
    r2: Math.round(expenseRegression.r2 * 100),
    percentChange: Math.round(percentChange),
    nextMonthLabel,
  };
};

export default predictNextMonth;
