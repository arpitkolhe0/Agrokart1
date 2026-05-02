const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function createSampleUsers() {
  console.log('👥 Creating sample users for testing...\n')
  
  try {
    // Sample users to create
    const sampleUsers = [
      {
        id: 101,
        email: 'farmer1@example.com',
        name: 'John Farmer',
        phone: '+91 9876543210',
        role: 'customer',
        status: 'active'
      },
      {
        id: 102,
        email: 'buyer1@example.com', 
        name: 'Sarah Buyer',
        phone: '+91 8765432109',
        role: 'customer',
        status: 'active'
      },
      {
        id: 103,
        email: 'seller1@example.com',
        name: 'Mike Seller',
        phone: '+91 7654321098',
        role: 'seller',
        status: 'active'
      },
      {
        id: 104,
        email: 'admin@agrokart.com',
        name: 'Admin User',
        phone: '+91 6543210987',
        role: 'admin',
        status: 'active'
      }
    ]
    
    console.log('🔧 Creating users...')
    
    for (const userData of sampleUsers) {
      try {
        // Check if user already exists
        const existing = await prisma.user.findUnique({
          where: { email: userData.email }
        })
        
        if (!existing) {
          await prisma.user.create({
            data: {
              id: userData.id,
              email: userData.email,
              password: 'temp_password_123',
              name: userData.name,
              phone: userData.phone,
              role: userData.role,
              status: userData.status
            }
          })
          console.log(`   ✅ Created user: ${userData.name} (${userData.email}) - Role: ${userData.role}`)
        } else {
          console.log(`   ⏭️  User already exists: ${userData.email}`)
        }
      } catch (error) {
        console.log(`   ❌ Failed to create ${userData.email}: ${error.message}`)
      }
    }
    
    // Show final count
    const allUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true
      }
    })
    
    console.log(`\n📊 Total users in database: ${allUsers.length}`)
    
    // Count by role
    const customerCount = allUsers.filter(u => u.role === 'customer').length
    const sellerCount = allUsers.filter(u => u.role === 'seller').length
    const adminCount = allUsers.filter(u => u.role === 'admin').length
    const activeCount = allUsers.filter(u => u.status === 'active').length
    
    console.log(`   📈 Customers: ${customerCount}`)
    console.log(`   📈 Sellers: ${sellerCount}`)
    console.log(`   📈 Admins: ${adminCount}`)
    console.log(`   📈 Active: ${activeCount}`)
    
    console.log('\n👥 All users:')
    allUsers.forEach(user => {
      console.log(`   - ${user.name} (${user.email}) - Role: ${user.role} - Status: ${user.status}`)
    })
    
    console.log('\n✅ Sample users created!')
    console.log('\n🎯 Next steps:')
    console.log('1. Refresh the super admin users page')
    console.log('2. You should now see all users with correct counts')
    console.log('3. The stats should show the right numbers')
    
  } catch (error) {
    console.error('❌ Error creating users:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

createSampleUsers()
