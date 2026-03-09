/**
 * AI Categorization Agent
 * Assigns complaints to departments based on keywords in title/description
 * Can be replaced later with NLP/ML logic
 */
export const categorizeComplaint = (title: string, description: string): string => {
  const text = `${title} ${description}`.toLowerCase().trim();

  const categories: Record<string, string[]> = {
    'Public Works': ['road', 'pothole'],
    'Water Dept': ['water', 'sewage', 'leak'],
    'Electricity Dept': ['electric', 'power', 'shock', 'danger'],
    'Sanitation Dept': ['garbage', 'waste', 'trash'],
  };

  for (const [department, keywords] of Object.entries(categories)) {
    if (keywords.some(word => text.includes(word))) {
      return department;
    }
  }

  return 'General';
};