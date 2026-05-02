@echo off
echo ========================================
echo Seller Role System Migration
echo ========================================
echo.

echo Step 1: Running Prisma Migration...
npx prisma migrate dev --name add_seller_role_system

echo.
echo Step 2: Generating Prisma Client...
npx prisma generate

echo.
echo ========================================
echo Migration Complete!
echo ========================================
echo.
echo Seller Role System is now active!
echo.
echo What's new:
echo - User role changed to "customer" by default
echo - SellerRequest model created
echo - Seller application system ready
echo - Super admin can approve/reject sellers
echo.
echo Next steps:
echo 1. Start your server: npm run dev
echo 2. Test customer applying to become seller
echo 3. Login to super admin to approve requests
echo 4. Check /superadmin/seller-requests
echo.
pause
