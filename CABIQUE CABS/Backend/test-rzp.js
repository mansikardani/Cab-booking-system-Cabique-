const Razorpay = require('razorpay');

const razorpay = new Razorpay({
  key_id: 'rzp_test_ytoQRUzHn3jtXL',
  key_secret: 'Sc3eDMyJEuNfGzcf5r5eWiLz'
});

async function test() {
  try {
    const order = await razorpay.orders.create({
      amount: 79900,
      currency: 'INR',
      receipt: 'test_123',
      notes: { bookingId: 'test_123' }
    });
    console.log("SUCCESS:", order);
  } catch (err) {
    console.error("ERROR:", err);
  }
}

test();
