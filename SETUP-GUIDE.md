# Setup guide: replace your placeholder with the real portfolio (about 25 minutes)

You already have GitHub and Vercel, and a placeholder page at **https://yusufatolagbe.vercel.app**. You only need to add one free account (Supabase), paste a few settings, and swap the placeholder files for the real site. No coding.

**What you will end up with:** your real website at the same address, and a private admin page at **https://yusufatolagbe.vercel.app/admin** where you change everything yourself, including from your phone.

**What each service does:**
- **GitHub** stores your website's files. Vercel republishes the site every time they change.
- **Supabase** is your database and file storage. It remembers everything you edit and every image you upload.
- **Vercel** puts your website on the internet.

**Order matters.** We prepare Supabase and Vercel first and replace the placeholder last. If anything fails, your current placeholder simply stays online.

---

## Step 1. Create your Supabase account

1. Open **https://supabase.com** and press **Start your project**.
2. Choose **Continue with GitHub**. (One less password to remember.)

## Step 2. Create the database and storage (Supabase)

1. Go to **https://supabase.com/dashboard** and press **New project**.
2. Fill in:
   - **Name:** `portfolio`
   - **Database password:** press **Generate a password**, then **copy it somewhere safe**. You will rarely need it.
   - **Region:** the one closest to Nigeria, for example a Europe region.
   - **Plan:** Free.
3. Press **Create new project** and wait about two minutes.
4. **Set up the tables and security rules.**
   1. Left menu: **SQL Editor**, then **New query**.
   2. On your computer open `supabase/schema.sql` from the unzipped folder (Notepad is fine). Select all and copy.
   3. Paste it into the Supabase query box and press **Run**.
   4. You should see "Success. No rows returned". (This creates two tables, the file storage folder, and the rules that let the public read but only you write.)
5. **Turn off public sign up** so nobody else can create an account.
   1. Left menu: **Authentication**, then **Sign In / Providers** (it may be called **Providers** or **Settings** in some versions).
   2. Switch **Allow new users to sign up** **off** and press **Save**.
6. **Create your admin login.**
   1. **Authentication**, then **Users**, then **Add user**, then **Create new user**.
   2. Type your email and a strong password. **Tick "Auto Confirm User".** Press **Create user**.
   3. Remember them. They are your login for `/admin`.
7. **Copy your two keys.**
   1. **Project Settings** (gear icon), then **API Keys** (or **API**).
   2. Copy the **Project URL** (like `https://abcd1234.supabase.co`) into your notes.
   3. Copy the **anon public** key (newer dashboards call it the **publishable** key) into your notes.
   4. **Never use or share the "service_role" or "secret" key.** Your site does not need it.

## Step 3. Change your Vercel project settings

Your Vercel project was made for one plain HTML page. These settings tell it to build the new site instead.

1. Open **https://vercel.com/dashboard** and open the project that serves `yusufatolagbe.vercel.app`.
2. Press **Settings**, then **Build and Deployment** (or **General**).
3. Change **Framework Preset** from **Other** to **Next.js**. (This tells Vercel how to build the site.)
4. Make sure **Build Command**, **Output Directory** and **Install Command** have no "Override" switch turned on. (Next.js picks the right ones itself.) Press **Save**.
5. Press **Environment Variables** in the left menu. (A settings list the site reads when it starts.) Add these three. For each, type the name, paste the value, leave all environments ticked, and press **Save**:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | The Project URL from step 2.7 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The anon (publishable) key from step 2.7 |
   | `NEXT_PUBLIC_SITE_URL` | `https://yusufatolagbe.vercel.app` (no slash at the end). Used for link previews and the sitemap. |

## Step 4. Replace the placeholder with the real site (GitHub)

1. Unzip `portfolio-website.zip` (right click, then Extract all). You get a folder named `portfolio`.
2. Open your GitHub repository (the one linked to your Vercel project).
3. **Remove the old placeholder.** Click the file `index.html`, press the **trash can** icon, then **Commit changes**. (The real site replaces this page.)
4. Press **Add file**, then **Upload files**.
5. Open the unzipped `portfolio` folder, select **everything inside it** (not the folder itself) and drag it onto the GitHub page. Wait until uploads finish. If GitHub complains about too many files, upload `public` and `src` as separate batches. If your repo already has a `README.md`, let the new one replace it.
6. Scroll down and press **Commit changes**. Vercel notices and starts building by itself.
7. In Vercel open **Deployments**. Wait for the top one to say **Ready** (one to three minutes), then open **https://yusufatolagbe.vercel.app**.

If it says **Failed**, nothing breaks: the old placeholder stays online. Open the failed deployment, copy the last red lines, and send them to Claude.

## Step 5. Log in and load your starter content

1. Open **https://yusufatolagbe.vercel.app/admin** and log in with the email and password from step 2.6.
2. On the dashboard press **Load my starter content**. (This copies your name, projects, experience and the rest of your brief into the database so you can edit it.)
3. Wait for the green message, then press **View site**. Your site is complete.

## Step 6. Add your own things

Open `/admin`, tap a section, edit, and press **Save**. Your site updates within seconds.

- **CV file:** **CV file**, then **Upload PDF**, then **Save**. The "See my CV" buttons stay hidden until you do this, so visitors never meet a dead button.
- **Portrait:** **Portrait and hero**, then **Replace image**. Photos are shrunk automatically before upload.
- **Project images:** **Projects**, **Edit**, then **Add images**. Fill in each image description (it helps blind visitors and search engines). The first image is the card picture. Use the arrows to reorder.
- **SolarIQ demo video:** edit SolarIQ, then upload a video under 50 MB or paste a YouTube or Google Drive link. For anything over about 20 MB, a YouTube link is faster and safer.
- **Certificates:** **Certifications and achievements**, **Edit**, then add the image and year.
- **Proforce photos:** **Leadership and initiatives**, edit the Proforce card.
- **Hide, reorder, delete:** every list has up and down arrows and a **Hide** button. **Show or hide sections** switches whole sections off. Delete asks "Are you sure?" first.

## Step 7. Check the "stay awake" job

Supabase's free plan pauses a project after about a week without activity. A small daily job prevents that.

1. Open **https://yusufatolagbe.vercel.app/api/keep-alive**. You should see `{"ok":true,...}`.
2. In Vercel: your project, **Settings**, **Cron Jobs**. One job for `/api/keep-alive` should be listed (the free plan allows one run a day).

Even if the database is asleep, visitors still see the last saved copy of your site.

## Step 8. Later: your own domain

In Vercel open **Settings**, then **Domains**, and follow the instructions. Afterwards change `NEXT_PUBLIC_SITE_URL` to the new address and redeploy.

---

## If something goes wrong

| What you see | What to do |
|---|---|
| Deploy fails with a red error | Copy the last red lines and send them to Claude. |
| Site shows "404" or looks empty after deploying | Framework Preset is still **Other**. Do step 3.3, then **Deployments**, **...**, **Redeploy**. |
| Admin says "The database could not be reached" | Check both Supabase values in Vercel (step 3.5) for stray spaces, then redeploy. Make sure you ran `schema.sql` (step 2.4). |
| "That email or password is not right" | Use the user from step 2.6. You can reset it under Supabase, Authentication, Users. |
| Upload says "not allowed" or "row-level security" | You are probably logged out. Log in again. If it persists, run `schema.sql` again (safe to run twice). |
| Changes do not show | Wait 10 seconds and refresh. If still old, **Redeploy** in Vercel. |
| Supabase shows "Project paused" | Press **Restore project**. Keep-alive prevents it in future. |
