const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function syncUsers() {
  console.log('🔄 Syncing users to Prisma database...\n')
  
  try {
    // Check current users in database
    const existingUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true
      }
    })
    
    console.log(`📊 Current users in Prisma database: ${existingUsers.length}`)
    existingUsers.forEach(user => {
      console.log(`   - ${user.email} (ID: ${user.id}, Role: ${user.role})`)
    })
    
    // Create some sample users for testing
    const sampleUsers = [
      {
        id: 2,
        email: 'farmer1@example.com',
        name: 'John Farmer',
        role: 'customer'
      },
      {
        id: 3,
        email: 'seller1@example.com', 
        name: 'Mary Seller',
        role: 'customer'
      },
      {
        id: 4,
        email: 'admin@agrokart.com',
        name: 'Admin User',
        role: 'admin'
      }
    ]
    
    console.log('\n🔧 Creating sample users...')
    
    for (const userData of sampleUsers) {
      try {
        // Check if user already exists
        const existing = await prisma.user.findUnique({
          where: { id: userData.id }
        })
        
        if (!existing) {
          await prisma.user.create({
            data: {
              id: userData.id,
              email: userData.email,
              password: 'temp_password',
              name: userData.name,
              role: userData.role,
              status: 'active'
            }
          })
          console.log(`   ✅ Created user: ${userData.email}`)
        } else {
          console.log(`   ⏭️  User already exists: ${userData.email}`)
        }
      } catch (error) {
        console.log(`   ❌ Failed to create ${userData.email}: ${error.message}`)
      }
    }
    
    // Show final count
    const finalUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true
      }
    })
    
    console.log(`\n📊 Final users in database: ${finalUsers.length}`)
    finalUsers.forEach(user => {
      console.log(`   - ${user.name} (${user.email}) - Role: ${user.role} - Status: ${user.status}`)
    })
    
    console.log('\n✅ User sync completed!')
    
  } catch (error) {
    console.error('❌ Error syncing users:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

syncUsers()
