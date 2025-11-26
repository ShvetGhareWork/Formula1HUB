const fetch = require('node-fetch');

async function testAllAPIs() {
  try {
    console.log('=== Testing Circuits API ===');
    const circuitsRes = await fetch('http://localhost:5000/api/circuits?limit=2');
    const circuitsData = await circuitsRes.json();
    const hasCircuitLocation = circuitsData.circuits?.some(c => c.location);
    console.log(hasCircuitLocation ? '❌ FAIL: circuits has location' : '✅ PASS: circuits no location');

    console.log('\n=== Testing Races API ===');
    const racesRes = await fetch('http://localhost:5000/api/races/1');
    const racesData = await racesRes.json();
    const hasRaceCircuitLocation = racesData.data?.race?.circuit?.location;
    console.log(hasRaceCircuitLocation ? '❌ FAIL: race.circuit has location' : '✅ PASS: race.circuit no location');

    console.log('\n=== Testing Seasons API ===');
    const seasonsRes = await fetch('http://localhost:5000/api/seasons/2023');
    const seasonsData = await seasonsRes.json();
    const hasSeasonCircuitLocation = seasonsData.data?.races?.some(r => r.circuit?.location);
    console.log(hasSeasonCircuitLocation ? '❌ FAIL: season races have circuit.location' : '✅ PASS: season races no circuit.location');

    console.log('\n=== All Tests Complete ===');
    
  } catch (err) {
    console.error('Error:', err.message);
  }
}

testAllAPIs();
