@echo off
echo ========================================
echo Database Migration for Super Admin
echo ========================================
echo.

echo Step 1: Running Prisma Migration...
npx prisma migrate dev --name add_user_fields_and_activity_logs

echo.
echo Step 2: Generating Prisma Client...
npx prisma generate

echo.
echo ========================================
echo Migration Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Check your database with: npx prisma studio
echo 2. Start your dev server: npm run dev
echo 3. Login to super admin at: http://localhost:3000/superadmin/login
echo.
pause
