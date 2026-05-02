const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function testSellerRequest() {
  console.log('🧪 Testing Seller Request System\n')
  
  try {
    // Step 1: Create a test user
    console.log('1️⃣ Creating test user...')
    const testUser = await prisma.user.create({
      data: {
        email: 'testuser@example.com',
        password: 'password123',
        name: 'Test User',
        phone: '+91 9876543210',
        role: 'customer',
        status: 'active'
      }
    })
    console.log(`   ✅ Created user: ${testUser.email} (ID: ${testUser.id})\n`)
    
    // Step 2: Create a seller request
    console.log('2️⃣ Creating seller request...')
    const sellerRequest = await prisma.sellerRequest.create({
      data: {
        userId: testUser.id,
        businessName: 'Test Farm Shop',
        description: 'Selling organic vegetables',
        status: 'pending'
      }
    })
    console.log(`   ✅ Created seller request (ID: ${sellerRequest.id})`)
    console.log(`   Status: ${sellerRequest.status}\n`)
    
    // Step 3: Create activity log
    console.log('3️⃣ Creating activity log...')
    const activityLog = await prisma.activityLog.create({
      data: {
        userId: testUser.id,
        action: 'Seller request submitted',
        type: 'user',
        details: 'Business: Test Farm Shop',
        ipAddress: '127.0.0.1'
      }
    })
    console.log(`   ✅ Created activity log (ID: ${activityLog.id})\n`)
    
    // Step 4: Verify everything was created
    console.log('4️⃣ Verifying database...')
    const userCount = await prisma.user.count()
    const requestCount = await prisma.sellerRequest.count()
    const logCount = await prisma.activityLog.count()
    
    console.log(`   Users: ${userCount}`)
    console.log(`   Seller Requests: ${requestCount}`)
    console.log(`   Activity Logs: ${logCount}\n`)
    
    console.log('✅ All tests passed! The database is working correctly.')
    console.log('\n📝 Test user credentials:')
    console.log(`   Email: ${testUser.email}`)
    console.log(`   Password: password123`)
    console.log(`   User ID: ${testUser.id}`)
    console.log(`   Role: ${testUser.role}`)
    console.log('\n💡 You can now:')
    console.log('   1. Login with this user on the website')
    console.log('   2. Try the seller application')
    console.log('   3. Or create a new user through registration')
    
  } catch (error) {
    console.error('❌ Test failed:', error.message)
    console.error('\nFull error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

testSellerRequest()
