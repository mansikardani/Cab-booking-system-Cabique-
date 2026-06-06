const puppeteer = require('puppeteer'); 
(async () => {
    try {
        const browser = await puppeteer.launch(); 
        const page = await browser.newPage(); 
        page.on('console', msg => console.log('PAGE LOG:', msg.text())); 
        // Go to Register
        console.log('Registering user...');
        await page.goto('http://localhost:3000/register');
        await page.type('input[name="firstName"]', 'Test');
        await page.type('input[name="lastName"]', 'User');
        await page.type('input[name="email"]', 'test@test.com');
        await page.type('input[name="phno"]', '9998887776');
        await page.type('input[name="password"]', 'password123');
        await page.type('input[name="confirmpassword"]', 'password123');
        await page.click('button[type="submit"]');
        await new Promise(r => setTimeout(r, 2000));
        
        // Let's assume OTP prompt comes up. Wait, OTP handling?
        // In Register.js, it sets a dummy OTP and opens a popup!
        // The popup has an input for OTP.
        // Wait! Let's just bypass the OTP inside the script or test Login instead by manually inserting a user into DB!
        await browser.close();
    } catch(e) { console.error(e) }
})();
