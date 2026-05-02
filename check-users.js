const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function checkAndFixUsers() {
  console.log('🔍 Checking all users and their roles...\n')
  
  try {
    // Get all users
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        createdAt: true
      }
    })
    
    console.log(`Found ${users.length} users:\n`)
    
    users.forEach(user => {
      console.log(`👤 User #${user.id}:`)
      console.log(`   Email: ${user.email}`)
      console.log(`   Name: ${user.name}`)
      console.log(`   Role: ${user.role}`)
      console.log(`   Status: ${user.status}`)
      console.log(`   Created: ${user.createdAt}`)
      console.log('')
    })
    
    // Fix users that don't have role "customer"
    const usersToFix = users.filter(user => !user.role || user.role === 'seller')
    
    if (usersToFix.length > 0) {
      console.log(`🔧 Fixing ${usersToFix.length} users with incorrect roles...\n`)
      
      for (const user of usersToFix) {
        await prisma.user.update({
          where: { id: user.id },
          data: { role: 'customer' }
        })
        console.log(`✅ Fixed user ${user.email} - set role to 'customer'`)
      }
      
      console.log('\n✅ All users fixed!')
    } else {
      console.log('✅ All users have correct roles!')
    }
    
    // Also check seller requests
    const requests = await prisma.sellerRequest.findMany({
      include: {
        user: {
          select: {
            email: true,
            role: true
          }
        }
      }
    })
    
    console.log(`\n📋 Found ${requests.length} seller requests:`)
    requests.forEach(req => {
      console.log(`   Request #${req.id}: ${req.user.email} - Status: ${req.status} - User Role: ${req.user.role}`)
    })
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

checkAndFixUsers()
