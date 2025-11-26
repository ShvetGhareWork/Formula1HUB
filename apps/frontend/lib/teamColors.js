/**
 * F1 Team Colors (2024 Season)
 */
export const TEAM_COLORS = {
  'Red Bull Racing': '#3671C6',
  'Mercedes': '#27F4D2',
  'Ferrari': '#E8002D',
  'McLaren': '#FF8000',
  'Aston Martin': '#229971',
  'Alpine': '#FF87BC',
  'Williams': '#64C4FF',
  'AlphaTauri': '#5E8FAA',
  'RB': '#6692FF', // AlphaTauri rebranded to RB
  'Alfa Romeo': '#C92D4B',
  'Kick Sauber': '#52E252',
  'Haas': '#B6BABD',
  'Sauber': '#52E252',
};

/**
 * Get team color by team name
 */
export function getTeamColor(teamName) {
  if (!teamName) return '#FFFFFF';
  
  // Try exact match first
  if (TEAM_COLORS[teamName]) {
    return TEAM_COLORS[teamName];
  }
  
  // Try partial match
  const normalizedName = teamName.toLowerCase();
  for (const [team, color] of Object.entries(TEAM_COLORS)) {
    if (normalizedName.includes(team.toLowerCase()) || team.toLowerCase().includes(normalizedName)) {
      return color;
    }
  }
  
  return '#FFFFFF'; // Default white
}

/**
 * Track status colors
 */
export const TRACK_STATUS_COLORS = {
  '1': '#10B981', // Green - AllClear
  '2': '#EAB308', // Yellow - Yellow flag
  '3': '#EAB308', // Yellow - SC (Safety Car)
  '4': '#F59E0B', // Orange - VSC (Virtual Safety Car)
  '5': '#EF4444', // Red - Red flag
  '6': '#6B7280', // Gray - Unknown
  '7': '#6B7280', // Gray - Unknown
};

/**
 * Track status labels
 */
export const TRACK_STATUS_LABELS = {
  '1': 'Green Flag',
  '2': 'Yellow Flag',
  '3': 'Safety Car',
  '4': 'Virtual Safety Car',
  '5': 'Red Flag',
  '6': 'Unknown',
  '7': 'Unknown',
};

/**
 * Tyre compound colors
 */
export const TYRE_COLORS = {
  'SOFT': '#EF4444',
  'MEDIUM': '#EAB308',
  'HARD': '#F8F8F8',
  'INTERMEDIATE': '#10B981',
  'WET': '#3B82F6',
  'UNKNOWN': '#6B7280',
  'TEST_UNKNOWN': '#9333EA',
};

/**
 * Get tyre color by compound
 */
export function getTyreColor(compound) {
  if (!compound) return TYRE_COLORS.UNKNOWN;
  const normalized = compound.toUpperCase();
  return TYRE_COLORS[normalized] || TYRE_COLORS.UNKNOWN;
}

/**
 * Position change indicators
 */
export function getPositionChangeColor(change) {
  if (change > 0) return '#10B981'; // Green - gained positions
  if (change < 0) return '#EF4444'; // Red - lost positions
  return '#6B7280'; // Gray - no change
}

/**
 * Sector time colors (for personal/overall best)
 */
export const SECTOR_COLORS = {
  personalBest: '#10B981', // Green
  overallBest: '#A855F7',  // Purple
  normal: '#F8F8F8',       // White
  slower: '#6B7280',       // Gray
};
