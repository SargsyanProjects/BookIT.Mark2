# BOOKIT Website Screenshots

This folder contains screenshots of the BOOKIT website, including main pages and user flow scenarios.

## Main Pages

1. **01-homepage.png** - Homepage with hero section and featured tours
2. **02-tours-page.png** - Tours listing page
3. **03-transfers-page.png** - Airport transfers booking page
4. **04-about-page.png** - About page
5. **05-contact-page.png** - Contact page
6. **06-login-page.png** - User login page
7. **07-register-page.png** - User registration page

## User Scenario

8. **08-user-register-form-empty.png** - Registration form (empty)
9. **08-user-register-form-filled.png** - Registration form (filled)
10. **09-user-after-register.png** - Page after successful registration
11. **10-user-dashboard.png** - User dashboard showing orders
12. **11-user-browse-tours.png** - User browsing available tours
13. **12-user-tour-detail.png** - Tour detail page
14. **12b-user-tour-booking-form.png** - Tour booking form
15. **13-user-transfers-page.png** - User viewing transfers page

## Admin Scenario

16. **14-admin-login.png** - Admin login page
17. **15-admin-dashboard.png** - Admin dashboard with analytics
18. **16-admin-orders.png** - Admin orders management page
19. **17-admin-tours.png** - Admin tours management page
20. **18-admin-users.png** - Admin users management page
21. **19-admin-drivers.png** - Admin drivers management page
22. **20-admin-assign-driver-dialog.png** - Dialog for assigning driver to order (if available)

## Driver Scenario

23. **21-driver-login.png** - Driver login page
24. **22-driver-dashboard.png** - Driver dashboard
25. **23-driver-orders.png** - Driver orders view
26. **24-driver-start-order.png** - Driver starting an order (if available)

## Notes

- Screenshots were taken using Puppeteer automation
- All screenshots are full-page captures (1920x1080 viewport)
- Some scenario screenshots may not be available if there are no orders in the database
- To regenerate screenshots, run: `node take-screenshots.js`

## User Flow Summary

### User Journey:
1. Visit homepage → Browse tours → View tour details → Book tour → See order success
2. Visit transfers page → Fill transfer form → Book transfer → See order success
3. View dashboard to see all bookings

### Admin Journey:
1. Login as admin → View dashboard → Manage orders → Assign drivers → Manage tours/users/drivers

### Driver Journey:
1. Login as driver → View assigned orders → Start order → Complete order


