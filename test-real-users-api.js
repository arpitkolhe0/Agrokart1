// Test script to verify the real users API
const fetch = require('node-fetch')

async function testRealUsersAPI() {
  console.log('🧪 Testing Real Users API...\n')
  
  try {
    // Test the new real-users API endpoint
    console.log('1️⃣ Testing /api/superadmin/real-users...')
    const response = await fetch('http://localhost:3000/api/superadmin/real-users', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    })
    
    if (response.ok) {
      const data = await response.json()
      console.log(`✅ API Response: ${data.length} users found`)
      
      if (data.length > 0) {
        console.log('\n📋 Users from FastAPI backend:')
        data.forEach((user, index) => {
          console.log(`   ${index + 1}. ${user.name} (${user.email}) - Role: ${user.role}`)
        })
      } else {
        console.log('📭 No users found - this means FastAPI backend has no users')
        console.log('💡 Register some users in your app first, then test again')
      }
    } else {
      console.log(`❌ API failed with status: ${response.status}`)
      const errorText = await response.text()
      console.log(`Error: ${errorText}`)
    }
    
    console.log('\n2️⃣ Testing FastAPI backend directly...')
    
    // Test FastAPI backend directly
    try {
      const fastApiResponse = await fetch('http://127.0.0.1:8000/users', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      })
      
      if (fastApiResponse.ok) {
        const fastApiUsers = await fastApiResponse.json()
        console.log(`✅ FastAPI backend: ${fastApiUsers.length} users found`)
        
        if (fastApiUsers.length > 0) {
          console.log('\n📋 Raw users from FastAPI:')
          fastApiUsers.forEach((user, index) => {
            console.log(`   ${index + 1}. ${JSON.stringify(user, null, 2)}`)
          })
        }
      } else {
        console.log(`❌ FastAPI backend not available (status: ${fastApiResponse.status})`)
        console.log('💡 Make sure your FastAPI server is running on http://127.0.0.1:8000')
      }
    } catch (fastApiError) {
      console.log('❌ FastAPI backend not reachable')
      console.log('💡 Make sure your FastAPI server is running on http://127.0.0.1:8000')
    }
    
    console.log('\n✅ Test completed!')
    console.log('\n📝 Next steps:')
    console.log('   1. Make sure FastAPI server is running')
    console.log('   2. Register some users in your app')
    console.log('   3. Check super admin users page')
    console.log('   4. Real users should appear instead of demo users')
    
  } catch (error) {
    console.error('❌ Test failed:', error.message)
  }
}

testRealUsersAPI()
