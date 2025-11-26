const fetch = require('node-fetch');

async function scanDrivers() {
  try {
    let page = 1;
    let limit = 100;
    let hasMore = true;
    let foundIssue = false;

    while (hasMore) {
      console.log(`Fetching page ${page}...`);
      const res = await fetch(`http://localhost:5000/api/drivers?page=${page}&limit=${limit}`);
      const data = await res.json();
      
      if (!data.success) {
        console.error('Failed to fetch drivers:', data.message);
        break;
      }

      const drivers = data.data.drivers;
      if (drivers.length === 0) {
        hasMore = false;
        break;
      }

      for (const driver of drivers) {
        const checkObject = (obj, path = '') => {
          if (!obj || typeof obj !== 'object') return;
          
          if (obj.type && obj.coordinates && Array.isArray(obj.coordinates)) {
            console.log(`[Driver ID ${driver.driverId}] Found GeoJSON at "${path}":`, JSON.stringify(obj));
            foundIssue = true;
          }

          for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
              const value = obj[key];
              const newPath = path ? `${path}.${key}` : key;
              
              if (typeof value === 'object' && value !== null) {
                checkObject(value, newPath);
              }
            }
          }
        };

        checkObject(driver);
      }
      
      page++;
      // Safety break
      if (page > 100) break; 
    }

    if (!foundIssue) {
      console.log('No issues found after scanning all pages.');
    }

  } catch (err) {
    console.error('Error:', err);
  }
}

scanDrivers();
