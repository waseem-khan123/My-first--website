DIGITAL MARKETING — FRONTEND PREVIEW
=====================================

PROJECT FOLDER
D:\DigitalMarketing

HOW TO OPEN
1. Extract this ZIP into D:\
2. Open the DigitalMarketing folder in Visual Studio Code.
3. Install the VS Code extension "Live Server" if it is not installed.
4. Right-click index.html and choose "Open with Live Server".
5. Use the website navigation to explore the pages.

XAMPP URLS
- Copy the DigitalMarketing folder into C:\xampp\htdocs\YourProject.
- Start Apache in the XAMPP Control Panel.
- Main website: http://localhost/YourProject/
- Admin login: http://localhost/YourProject/admin-panel/
- Short alias: http://localhost/YourProject/admin
- Admin sign-in continues to use Supabase Auth; authorized database access is enforced by Supabase row-level security.

IMPORTANT — FRONTEND ONLY
This is the expanded frontend phase with longer page content and subtle animations. It is not yet a live production store.
- The public product catalogue reads active products from Supabase; the initial database contains demo examples that must be replaced with verified store data.
- Products marked as offers appear on the Offers page only when the old price is higher than the current price; the discount and savings are shown on their cards.
- Sample prices are placeholders and must be replaced with verified data.
- Amazon affiliate URLs are not configured yet; add each authorized URL in its product entry in js/app.js before launch.
- The cart and its item quantities are saved in localStorage. Affiliate products continue to their retailer separately from store orders.
- Store checkout submits order requests to Supabase. The database validates active store products and calculates totals from the current catalogue; admins can review requests and update their status.
- Store order forms offer COD and cash at a pickup location confirmed by the team. Easypaisa, JazzCash, NayaPay and SadaPay use the supplied mobile wallet number and account title in js/app.js; transfers and references require manual verification. Bank transfer remains unavailable until complete receiving-account details are added.
- Pakistan province and city/tehsil selectors include common locations and an Other/manual option.
- Footer links are configured for Facebook, YouTube, WhatsApp and email. Instagram and TikTok icons remain hidden until their official profile URLs are supplied.
- The admin page uses Supabase Auth and can add, edit and hide catalogue products after the email account has been confirmed and authorized.
- The contact form stores messages in Supabase; only authorized admins can view them and update their status.
- Supabase is connected for the product catalogue, admin product management, store order requests and contact messages.

NEXT PHASE
Before using the admin page:
1. Run `supabase/admin-products-setup.sql`, `supabase/orders-setup.sql` and `supabase/contact-messages-setup.sql` in the Supabase SQL Editor.
2. Serve the site over localhost (for example, with VS Code Live Server) rather than opening it as a `file://` URL.
3. Open `/admin-panel/`, select "Create admin account", and create an account with the authorized email. Confirm the email from your inbox, then return to the admin page.
4. After confirmation, add the user's confirmed Auth account to `public.admin_users` using the SQL snippet at the bottom of the setup file.
5. Sign in again to manage products. Product images currently use public image URLs; Supabase Storage can be connected later.

Next backend work:
- Supabase Storage for product image uploads
- Secure server-side purchase routing and order processing

Before launch, replace placeholder business details, policies, images, prices and links with verified information.
