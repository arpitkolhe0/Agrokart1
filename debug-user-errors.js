const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function debugUserErrors() {
  console.log('🔍 Debugging "User Not Found" Errors...\n')
  
  try {
    // Get all users in database
    const allUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true
      }
    })
    
    console.log('📊 All users in Prisma database:')
    console.log('=' .repeat(60))
    allUsers.forEach(user => {
      console.log(`ID: ${user.id} | Email: ${user.email} | Role: ${user.role}`)
    })
    
    console.log(`\n📈 Total users: ${allUsers.length}`)
    
    // Check for common issues
    console.log('\n🔍 Common Issues Check:')
    
    // Check for duplicate emails
    const emails = allUsers.map(u => u.email)
    const duplicateEmails = emails.filter((email, index) => emails.indexOf(email) !== index)
    if (duplicateEmails.length > 0) {
      console.log('⚠️  Duplicate emails found:', duplicateEmails)
    } else {
      console.log('✅ No duplicate emails')
    }
    
    // Check for missing data
    const usersWithoutEmail = allUsers.filter(u => !u.email)
    const usersWithoutRole = allUsers.filter(u => !u.role)
    
    if (usersWithoutEmail.length > 0) {
      console.log('⚠️  Users without email:', usersWithoutEmail.length)
    } else {
      console.log('✅ All users have emails')
    }
    
    if (usersWithoutRole.length > 0) {
      console.log('⚠️  Users without role:', usersWithoutRole.length)
    } else {
      console.log('✅ All users have roles')
    }
    
    console.log('\n🎯 Admin Access Summary:')
    const adminUsers = allUsers.filter(u => u.role === 'admin')
    const sellerUsers = allUsers.filter(u => u.role === 'seller')
    const customerUsers = allUsers.filter(u => u.role === 'customer')
    
    console.log(`   Admins: ${adminUsers.length}`)
    adminUsers.forEach(u => console.log(`     - ${u.email}`))
    
    console.log(`   Sellers: ${sellerUsers.length}`)
    sellerUsers.forEach(u => console.log(`     - ${u.email}`))
    
    console.log(`   Customers: ${customerUsers.length}`)
    customerUsers.forEach(u => console.log(`     - ${u.email}`))
    
    console.log('\n💡 Troubleshooting Tips:')
    console.log('1. Make sure you login with an existing user email')
    console.log('2. Check that localStorage has correct user data')
    console.log('3. Use the debug-localStorage.html file to check browser data')
    console.log('4. Admin access requires "admin" or "seller" role')
    console.log('5. If user not found, they may need to submit a seller request first')
    
    console.log('\n🧪 Test Users for Admin Access:')
    const testableUsers = allUsers.filter(u => u.role === 'admin' || u.role === 'seller')
    if (testableUsers.length > 0) {
      console.log('Use these users to test admin access:')
      testableUsers.forEach(u => {
        console.log(`   Email: ${u.email} | Role: ${u.role} | Should work: ✅`)
      })
    } else {
      console.log('❌ No admin/seller users found!')
      console.log('Create a seller by:')
      console.log('1. Register as customer')
      console.log('2. Submit seller request')
      console.log('3. Approve in super admin panel')
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

debugUserErrors()
