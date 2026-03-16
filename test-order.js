const payload = {
    "orderItems": [
        {
            "product": "65b266e51f8426090c29f27a",
            "name": "Test Product",
            "quantity": 1,
            "price": 100,
            "image": "/test.jpg"
        }
    ],
    "shippingAddress": {
        "fullName": "Test User",
        "email": "test@example.com",
        "address": "123 Test St",
        "city": "Test City",
        "country": "Testland",
        "phone": "Not provided"
        // Missing postalCode
    },
    "paymentMethod": "Credit Card",
    "itemsPrice": 100,
    "taxPrice": 10,
    "shippingPrice": 10,
    "totalPrice": 120
};

async function test() {
    try {
        console.log('Sending request...');
        const res = await fetch('http://localhost:3003/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        console.log('Status:', res.status, res.statusText);
        const txt = await res.text();
        console.log('Body:', txt);
    } catch (e) {
        console.error('Fetch error:', e);
    }
}

test();
