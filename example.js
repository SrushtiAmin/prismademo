const authService = require('./authService');

async function demonstrateAuth() {
  console.log('=== User Authentication Demo ===\n');

  // 1. Sign up a new user
  console.log('1. Signing up new user...');
  const signupResult = await authService.signup(
    'John Doe',
    'john.doe@example.com',
    'password123'
  );
  console.log('Signup Result:', signupResult);
  console.log();

  // 2. Try to sign up with same email (should fail)
  console.log('2. Trying to signup with same email...');
  const duplicateSignup = await authService.signup(
    'Jane Doe',
    'john.doe@example.com',
    'password456'
  );
  console.log('Duplicate Signup Result:', duplicateSignup);
  console.log();

  // 3. Login with correct credentials
  console.log('3. Logging in with correct credentials...');
  const loginResult = await authService.login('john.doe@example.com', 'password123');
  console.log('Login Result:', loginResult);
  console.log();

  // 4. Login with wrong password (should fail)
  console.log('4. Logging in with wrong password...');
  const failedLogin = await authService.login('john.doe@example.com', 'wrongpassword');
  console.log('Failed Login Result:', failedLogin);
  console.log();

  // 5. Get all users
  console.log('5. Getting all users...');
  const allUsers = await authService.getAllUsers();
  console.log('All Users:', allUsers);
  console.log();

  // 6. Verify token if login was successful
  if (loginResult.success && loginResult.token) {
    console.log('6. Verifying JWT token...');
    const tokenVerification = authService.verifyToken(loginResult.token);
    console.log('Token Verification:', tokenVerification);
  }

  console.log('\n=== Demo Complete ===');
}

// Run the demonstration
demonstrateAuth().catch(console.error);
