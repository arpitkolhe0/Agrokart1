const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function cleanDatabase() {
  console.log('🧹 Cleaning demo users from database...\n')
  
  try {
    // Show current users
    const currentUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true
      }
    })
    
    console.log(`📊 Current users in database: ${currentUsers.length}`)
    currentUsers.forEach(user => {
      console.log(`   - ${user.name} (${user.email}) - Role: ${user.role}`)
    })
    
    // Delete demo users (keep only real registered users)
    const demoEmails = [
      'testuser@example.com',
      'farmer1@example.com', 
      'seller1@example.com',
      'admin@agrokart.com'
    ]
    
    console.log('\n🗑️  Deleting demo users...')
    
    // First delete related records
    await prisma.sellerRequest.deleteMany({
      where: {
        user: {
          email: {
            in: demoEmails
          }
        }
      }
    })
    console.log('   ✅ Deleted related seller requests')
    
    await prisma.activityLog.deleteMany({
      where: {
        user: {
          email: {
            in: demoEmails
          }
        }
      }
    })
    console.log('   ✅ Deleted related activity logs')
    
    // Then delete users
    const deleteResult = await prisma.user.deleteMany({
      where: {
        email: {
          in: demoEmails
        }
      }
    })
    
    console.log(`   ✅ Deleted ${deleteResult.count} demo users`)
    
    // Show final state
    const finalUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true
      }
    })
    
    console.log(`\n📊 Remaining users in database: ${finalUsers.length}`)
    if (finalUsers.length > 0) {
      finalUsers.forEach(user => {
        console.log(`   - ${user.name} (${user.email}) - Role: ${user.role}`)
      })
    } else {
      console.log('   No users remaining - database is clean!')
    }
    
    console.log('\n✅ Database cleanup completed!')
    console.log('\n💡 Now the super admin will only show real users from your FastAPI backend.')
    
  } catch (error) {
    console.error('❌ Error cleaning database:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

cleanDatabase()
