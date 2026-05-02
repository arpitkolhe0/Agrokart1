const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function resetSellerRequests() {
  console.log('🔄 Resetting seller requests to pending...\n')
  
  try {
    // Reset all approved requests back to pending
    const result = await prisma.sellerRequest.updateMany({
      where: {
        status: 'approved'
      },
      data: {
        status: 'pending',
        reviewedBy: null,
        reviewedAt: null
      }
    })
    
    console.log(`✅ Reset ${result.count} seller requests to pending status`)
    
    // Show current status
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
    
    console.log(`\n📋 Current seller requests:`)
    requests.forEach(req => {
      console.log(`   Request #${req.id}: ${req.user.email}`)
      console.log(`   Status: ${req.status}`)
      console.log(`   User Role: ${req.user.role}`)
      console.log(`   Business: ${req.businessName}`)
      console.log('')
    })
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

resetSellerRequests()
