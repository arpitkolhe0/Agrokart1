const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function debugUserId() {
  console.log('🔍 Debugging User ID Mismatch...\n')
  
  try {
    // Get all users and their seller requests
    const users = await prisma.user.findMany({
      include: {
        sellerRequests: true
      }
    })
    
    console.log('👥 All users in database:')
    users.forEach(user => {
      console.log(`   User ID: ${user.id}, Email: ${user.email}, Role: ${user.role}`)
      if (user.sellerRequests.length > 0) {
        user.sellerRequests.forEach(req => {
          console.log(`     → Request ID: ${req.id}, Status: ${req.status}, Business: ${req.businessName}`)
        })
      } else {
        console.log('     → No seller requests')
      }
      console.log('')
    })
    
    // Check if there's a mismatch
    const approvedRequests = await prisma.sellerRequest.findMany({
      where: { status: 'approved' },
      include: { user: true }
    })
    
    console.log('✅ Approved seller requests:')
    approvedRequests.forEach(req => {
      console.log(`   Request ID: ${req.id}`)
      console.log(`   User ID: ${req.userId}`)
      console.log(`   User Email: ${req.user.email}`)
      console.log(`   User Role: ${req.user.role}`)
      console.log(`   Request Status: ${req.status}`)
      console.log('')
    })
    
    console.log('💡 For testing:')
    console.log('1. Login with the approved user email')
    console.log('2. Check browser console for user ID in localStorage')
    console.log('3. Make sure the user ID matches the database user ID')
    console.log('4. If they don\'t match, that\'s the problem!')
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

debugUserId()
