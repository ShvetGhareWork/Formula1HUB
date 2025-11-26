const fetch = require('node-fetch');

async function testCircuitsAPI() {
  try {
    console.log('Testing circuits API...');
    const res = await fetch('http://localhost:5000/api/circuits?limit=5');
    const data = await res.json();
    
    console.log('Response:', JSON.stringify(data, null, 2));
    
    // Check if any circuit has location field
    const circuits = data.circuits || [];
    for (const circuit of circuits) {
      if (circuit.location) {
        console.log(`\n❌ ERROR: Circuit ${circuit.circuitId} still has location field!`);
        console.log(JSON.stringify(circuit.location, null, 2));
      }
    }
    
    if (circuits.length > 0 && !circuits[0].location) {
      console.log('\n✅ SUCCESS: location field is excluded from API response');
    }
    
  } catch (err) {
    console.error('Error:', err);
  }
}

testCircuitsAPI();
