const { PrismaClient } = require('@prisma/client')
const fetch = require('node-fetch')

const prisma = new PrismaClient()

async function syncFastAPIUsers() {
  console.log('🔄 Syncing users from FastAPI to Prisma database...\n')
  
  try {
    // First, let's see what's in Prisma database
    const prismaUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true
      }
    })
    
    console.log(`📊 Current Prisma database: ${prismaUsers.length} users`)
    prismaUsers.forEach(user => {
      console.log(`   - ${user.name} (${user.email}) - Role: ${user.role}`)
    })
    
    console.log('\n🔍 Trying to fetch users from FastAPI backend...')
    
    // Try to fetch users from FastAPI backend
    try {
      const response = await fetch('http://127.0.0.1:8000/users', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      })
      
      if (response.ok) {
        const fastApiUsers = await response.json()
        console.log(`✅ FastAPI backend: ${fastApiUsers.length} users found`)
        
        if (fastApiUsers.length > 0) {
          console.log('\n📋 FastAPI users:')
          fastApiUsers.forEach((user, index) => {
            console.log(`   ${index + 1}. ${user.email || user.username || 'No email'} - ID: ${user.id || 'No ID'}`)
          })
          
          console.log('\n🔧 Syncing users to Prisma database...')
          
          // Sync each FastAPI user to Prisma
          for (const fastApiUser of fastApiUsers) {
            try {
              const email = fastApiUser.email || fastApiUser.username
              if (!email) {
                console.log('   ⏭️  Skipping user with no email')
                continue
              }
              
              // Check if user already exists in Prisma
              const existingUser = await prisma.user.findUnique({
                where: { email }
              })
              
              if (existingUser) {
                console.log(`   ⏭️  User ${email} already exists in Prisma`)
                continue
              }
              
              // Create user in Prisma database
              const newUser = await prisma.user.create({
                data: {
                  id: fastApiUser.id || Math.floor(Math.random() * 1000) + 100,
                  email: email,
                  password: 'synced_from_fastapi', // Placeholder password
                  name: fastApiUser.name || fastApiUser.full_name || email.split('@')[0],
                  phone: fastApiUser.phone || fastApiUser.phone_number || null,
                  role: fastApiUser.role || 'customer',
                  status: fastApiUser.is_active === false ? 'inactive' : 'active'
                }
              })
              
              console.log(`   ✅ Created user: ${newUser.email}`)
              
            } catch (userError) {
              console.log(`   ❌ Failed to sync user ${fastApiUser.email}: ${userError.message}`)
            }
          }
          
        } else {
          console.log('📭 No users found in FastAPI backend')
        }
        
      } else {
        console.log(`❌ FastAPI backend responded with status: ${response.status}`)
        console.log('💡 Make sure your FastAPI server is running on http://127.0.0.1:8000')
        console.log('💡 And that it has a /users endpoint that returns user data')
      }
      
    } catch (fetchError) {
      console.log('❌ Could not connect to FastAPI backend')
      console.log('💡 Make sure your FastAPI server is running on http://127.0.0.1:8000')
      console.log('💡 Error:', fetchError.message)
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
    
    console.log(`\n📊 Final Prisma database: ${finalUsers.length} users`)
    finalUsers.forEach(user => {
      console.log(`   - ${user.name} (${user.email}) - Role: ${user.role} - Status: ${user.status}`)
    })
    
    console.log('\n✅ Sync completed!')
    console.log('\n🎯 Next steps:')
    console.log('1. Refresh the super admin users page')
    console.log('2. You should now see all your registered users')
    console.log('3. If FastAPI connection failed, check your FastAPI server')
    
  } catch (error) {
    console.error('❌ Error during sync:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

syncFastAPIUsers()
