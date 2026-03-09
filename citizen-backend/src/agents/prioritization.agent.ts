/**
 * Priority Agent
 * Determines the urgency of a complaint based on keywords or category.
 * Can later be replaced with a ML/AI model for better predictions.
 */
export const determinePriority = (
  title: string,
  description: string,
  category: string
): 'High' | 'Medium' | 'Low' => {
  const text = `${title} ${description}`.toLowerCase().trim();
  const cat = category.toLowerCase().trim();

  // High priority keywords
  const highKeywords = ['accident', 'injury', 'flood', 'electric shock', 'fire'];
  if (highKeywords.some(word => text.includes(word))) return 'High';

  // Medium priority keywords
  const mediumKeywords = ['water', 'sewage', 'road', 'pothole', 'power outage'];
  if (mediumKeywords.some(word => text.includes(word))) return 'Medium';

  // Category-specific urgency
  if (cat.includes('electricity') && text.includes('danger')) return 'High';
  if (cat.includes('water') && text.includes('leak')) return 'Medium';

  // Default
  return 'Low';
};