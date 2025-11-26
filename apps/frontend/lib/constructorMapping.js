// Mapping of constructor names to their Wikipedia article titles for better image fetching
const constructorWikiMapping = {
  'Mercedes': 'Mercedes-AMG Petronas F1 Team',
  'Red Bull': 'Red Bull Racing',
  'Ferrari': 'Scuderia Ferrari',
  'McLaren': 'McLaren Racing',
  'Alpine F1 Team': 'Alpine F1 Team',
  'Aston Martin': 'Aston Martin F1 Team',
  'Haas F1 Team': 'Haas F1 Team',
  'AlphaTauri': 'Scuderia AlphaTauri',
  'Alfa Romeo': 'Alfa Romeo F1 Team Orlen',
  'Williams': 'Williams Racing',
  'Renault': 'Renault F1 Team',
  'Racing Point': 'Racing Point F1 Team',
  'Toro Rosso': 'Scuderia Toro Rosso',
  'Force India': 'Force India F1 Team',
  'Sauber': 'Sauber Motorsport',
  'Manor': 'Manor Racing',
  'Lotus F1': 'Lotus F1 Team',
  'Caterham': 'Caterham F1 Team',
  'Marussia': 'Marussia F1 Team',
  'HRT': 'HRT F1 Team',
  'Brawn': 'Brawn GP',
  'Toyota': 'Toyota F1',
  'BMW Sauber': 'BMW Sauber F1 Team',
  'Super Aguri': 'Super Aguri F1 Team',
  'Spyker': 'Spyker F1 Team',
  'MF1': 'MF1 Racing',
  'Jordan': 'Jordan Grand Prix',
  'Jaguar': 'Jaguar Racing',
  'Minardi': 'Minardi F1 Team',
  'Prost': 'Prost Grand Prix',
  'Arrows': 'Arrows Grand Prix International',
  'Benetton': 'Benetton Formula',
  'BAR': 'British American Racing',
};

export function getConstructorWikiTitle(name) {
  // Check if we have a specific mapping
  if (constructorWikiMapping[name]) {
    return constructorWikiMapping[name];
  }
  
  // Otherwise return the name as-is
  return name;
}

export function getConstructorLogoUrl(name) {
  // Map of known constructor logos with direct Wikipedia URLs
  const logoMap = {
    'Mercedes': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Mercedes_AMG_Petronas_F1_Logo.svg/200px-Mercedes_AMG_Petronas_F1_Logo.svg.png',
    'Red Bull': 'https://upload.wikimedia.org/wikipedia/en/thumb/6/60/Red_Bull_Racing_logo.svg/200px-Red_Bull_Racing_logo.svg.png',
    'Ferrari': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Scuderia_Ferrari_Logo.svg/200px-Scuderia_Ferrari_Logo.svg.png',
    'McLaren': 'https://upload.wikimedia.org/wikipedia/en/thumb/6/66/McLaren_Racing_logo.svg/200px-McLaren_Racing_logo.svg.png',
    'Alpine F1 Team': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Alpine_F1_Team_Logo.svg/200px-Alpine_F1_Team_Logo.svg.png',
    'Aston Martin': 'https://upload.wikimedia.org/wikipedia/en/thumb/1/1f/Aston_Martin_Aramco_Cognizant_F1.svg/200px-Aston_Martin_Aramco_Cognizant_F1.svg.png',
    'Williams': 'https://upload.wikimedia.org/wikipedia/en/thumb/f/f9/Williams_Racing_logo.svg/200px-Williams_Racing_logo.svg.png',
    'Haas F1 Team': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Haas_F1_Team_logo.svg/200px-Haas_F1_Team_logo.svg.png',
    'AlphaTauri': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Scuderia_AlphaTauri_logo.svg/200px-Scuderia_AlphaTauri_logo.svg.png',
    'Alfa Romeo': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Alfa_Romeo_Racing_Orlen_logo.svg/200px-Alfa_Romeo_Racing_Orlen_logo.svg.png',
    'Renault': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Renault_F1.svg/200px-Renault_F1.svg.png',
    'Racing Point': 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Racing_Point_F1_Team_Logo.svg/200px-Racing_Point_F1_Team_Logo.svg.png',
    'Toro Rosso': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Scuderia_Toro_Rosso_logo.svg/200px-Scuderia_Toro_Rosso_logo.svg.png',
    'Force India': 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e4/Force_India_F1_logo.svg/200px-Force_India_F1_logo.svg.png',
    'Lotus F1': 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6c/Lotus_F1_Team_Logo.svg/200px-Lotus_F1_Team_Logo.svg.png',
    'Sauber': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Sauber_Motorsport_logo.svg/200px-Sauber_Motorsport_logo.svg.png',
    'Brawn': 'https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Brawn_GP_logo.svg/200px-Brawn_GP_logo.svg.png',
    'Toyota': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota_F1.svg/200px-Toyota_F1.svg.png',
    'BMW Sauber': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/BMW_Sauber_F1_Team_Logo.svg/200px-BMW_Sauber_F1_Team_Logo.svg.png',
    'Jordan': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Jordan_Grand_Prix_logo.svg/200px-Jordan_Grand_Prix_logo.svg.png',
    'Jaguar': 'https://upload.wikimedia.org/wikipedia/en/thumb/1/1b/Jaguar_Racing_logo.svg/200px-Jaguar_Racing_logo.svg.png',
    'Benetton': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Benetton_Formula_Logo.svg/200px-Benetton_Formula_Logo.svg.png',
    'BAR': 'https://upload.wikimedia.org/wikipedia/en/thumb/3/3c/British_American_Racing_logo.svg/200px-British_American_Racing_logo.svg.png',
  };

  return logoMap[name] || null;
}
