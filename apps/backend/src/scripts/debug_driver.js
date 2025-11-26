const fetch = require('node-fetch');

async function debugDriver() {
  try {
    const res = await fetch('http://localhost:5000/api/drivers/1');
    const data = await res.json();
    // console.log(JSON.stringify(data, null, 2));
    
    const driver = data.data.driver;
    // console.log('Driver nationality type:', typeof driver.nationality);
    // console.log('Driver nationality value:', driver.nationality);
    
    // Check for any object values in the driver object
    for (const [key, value] of Object.entries(driver)) {
      if (typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof Date)) {
        // console.log(`Field "${key}" is an object:`, value);
      }
    }
  } catch (err) {
    console.error('Error:', err);
  }
}

debugDriver();
