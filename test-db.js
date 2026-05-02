const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function testDatabase() {
  console.log('🔍 Testing database connection...\n')
  
  try {
    // Test 1: Check if tables exist
    console.log('1️⃣ Checking tables...')
    const userCount = await prisma.user.count()
    console.log(`   ✅ User table exists (${userCount} users)`)
    
    const productCount = await prisma.product.count()
    console.log(`   ✅ Product table exists (${productCount} products)`)
    
    const logCount = await prisma.activityLog.count()
    console.log(`   ✅ ActivityLog table exists (${logCount} logs)`)
    
    const requestCount = await prisma.sellerRequest.count()
    console.log(`   ✅ SellerRequest table exists (${requestCount} requests)\n`)
    
    // Test 2: List all users
    console.log('2️⃣ Listing all users:')
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true
      }
    })
    
    if (users.length === 0) {
      console.log('   ⚠️  No users found in database!')
      console.log('   💡 You need to register/login first to create a user')
    } else {
      users.forEach(user => {
        console.log(`   User #${user.id}: ${user.email} (${user.name}) - Role: ${user.role}`)
      })
    }
    
    console.log('\n✅ Database test completed!')
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

testDatabase()
