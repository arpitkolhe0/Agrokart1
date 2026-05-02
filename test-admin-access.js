const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function testAdminAccess() {
  console.log('🔐 Testing Admin Access Control...\n')
  
  try {
    // Get all users and their roles
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true
      }
    })
    
    console.log('👥 Current users and their access levels:')
    console.log('=' .repeat(60))
    
    users.forEach(user => {
      const canAccessAdmin = user.role === 'admin' || user.role === 'seller'
      const accessLevel = canAccessAdmin ? '✅ CAN ACCESS' : '❌ BLOCKED'
      
      console.log(`${user.name} (${user.email})`)
      console.log(`   Role: ${user.role.toUpperCase()}`)
      console.log(`   Admin Access: ${accessLevel}`)
      console.log(`   Status: ${user.status}`)
      console.log('')
    })
    
    console.log('🎯 Access Rules:')
    console.log('   ✅ ADMIN role - Full access to admin dashboard')
    console.log('   ✅ SELLER role - Full access to admin dashboard') 
    console.log('   ❌ CUSTOMER role - Blocked, redirected to /sell-product')
    console.log('   ❌ Any other role - Blocked, redirected to /sell-product')
    
    console.log('\n📋 Test Scenarios:')
    
    const customerUsers = users.filter(u => u.role === 'customer')
    const sellerUsers = users.filter(u => u.role === 'seller')
    const adminUsers = users.filter(u => u.role === 'admin')
    
    console.log(`\n1. Customer users (${customerUsers.length}) trying to access /admin/dashboard:`)
    customerUsers.forEach(user => {
      console.log(`   ${user.email} → ❌ BLOCKED → Redirected to /sell-product`)
    })
    
    console.log(`\n2. Seller users (${sellerUsers.length}) trying to access /admin/dashboard:`)
    sellerUsers.forEach(user => {
      console.log(`   ${user.email} → ✅ ALLOWED → Access granted`)
    })
    
    console.log(`\n3. Admin users (${adminUsers.length}) trying to access /admin/dashboard:`)
    adminUsers.forEach(user => {
      console.log(`   ${user.email} → ✅ ALLOWED → Full access granted`)
    })
    
    console.log('\n🧪 To test this:')
    console.log('1. Login as a customer user (e.g., farmer1@example.com)')
    console.log('2. Try to go to /admin/dashboard')
    console.log('3. Should see "Access Denied" message and redirect to /sell-product')
    console.log('4. Apply to become seller and get approved')
    console.log('5. Try /admin/dashboard again - should work!')
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

testAdminAccess()
