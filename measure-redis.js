const fetch = require('node-fetch'); // Assuming node-fetch is available or using built-in in Node 18+

const BASE_URL = 'http://localhost:3000'; // Default Next.js port, change if needed (e.g. 3003)
const PRODUCT_ID = '1'; // Mock ID

async function measure() {
    console.log(`Measuring Redis performance on ${BASE_URL}/api/products/${PRODUCT_ID}...`);

    // 1. First Request (Cache Miss)
    const start1 = performance.now();
    try {
        const res1 = await fetch(`${BASE_URL}/api/products/${PRODUCT_ID}`);
        const end1 = performance.now();
        const json1 = await res1.json();

        console.log(`\n1. First Request (Cold Cache):`);
        console.log(`   Time: ${(end1 - start1).toFixed(2)}ms`);
        console.log(`   Source: ${json1.source || 'unknown'}`);
        console.log(`   Success: ${json1.success}`);

        // 2. Second Request (Cache Hit)
        const start2 = performance.now();
        const res2 = await fetch(`${BASE_URL}/api/products/${PRODUCT_ID}`);
        const end2 = performance.now();
        const json2 = await res2.json();

        console.log(`\n2. Second Request (Warm Cache):`);
        console.log(`   Time: ${(end2 - start2).toFixed(2)}ms`);
        console.log(`   Source: ${json2.source || 'unknown'}`);
        console.log(`   Success: ${json2.success}`);

        if (json2.source === 'cache') {
            console.log(`\n✅ SUCCESS: Redis cache is working!`);
            console.log(`   Improvement: ${((end1 - start1) / (end2 - start2)).toFixed(1)}x faster`);
        } else {
            console.log(`\n⚠️ WARNING: Second request did not come from cache.`);
        }

    } catch (error) {
        console.error('Error running measurement:', error.message);
        console.log('Make sure the server is running (npm run dev).');
    }
}

measure();
