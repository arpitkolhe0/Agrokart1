const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function testSellerApproval() {
  console.log('🧪 Testing Seller Approval Process...\n')
  
  try {
    // Check current seller requests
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
    
    console.log(`📋 Found ${requests.length} seller requests:`)
    requests.forEach(req => {
      console.log(`   Request #${req.id}: ${req.user.email}`)
      console.log(`   Status: ${req.status}`)
      console.log(`   User Role: ${req.user.role}`)
      console.log(`   Business: ${req.businessName}`)
      console.log('')
    })
    
    // Find a pending request to approve
    const pendingRequest = requests.find(req => req.status === 'pending')
    
    if (pendingRequest) {
      console.log(`🔧 Approving request #${pendingRequest.id} for ${pendingRequest.user.email}...`)
      
      // Simulate approval
      await prisma.sellerRequest.update({
        where: { id: pendingRequest.id },
        data: {
          status: 'approved',
          reviewedBy: 'admin@agrokart.com',
          reviewedAt: new Date()
        }
      })
      
      // Update user role
      await prisma.user.update({
        where: { id: pendingRequest.userId },
        data: { role: 'seller' }
      })
      
      console.log('✅ Request approved and user role updated to seller!')
      
      // Verify the changes
      const updatedUser = await prisma.user.findUnique({
        where: { id: pendingRequest.userId },
        select: {
          email: true,
          role: true
        }
      })
      
      console.log(`✅ Verification: ${updatedUser.email} now has role: ${updatedUser.role}`)
      
    } else {
      console.log('📭 No pending requests found to approve')
      console.log('💡 Submit a seller request first, then run this test')
    }
    
    console.log('\n🎯 Next steps for testing:')
    console.log('1. Login as the approved user')
    console.log('2. Go to /sell-product')
    console.log('3. Should NOT see the "Become Seller" modal')
    console.log('4. Should have access to seller features')
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

testSellerApproval()
