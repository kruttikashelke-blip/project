# Event Registration Web Application - Setup & Deployment Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Google Sheets Setup](#google-sheets-setup)
3. [Google Apps Script Setup](#google-apps-script-setup)
4. [Frontend Configuration](#frontend-configuration)
5. [Deployment Options](#deployment-options)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)

---

## 🔧 Prerequisites

Before you begin, make sure you have:
- A Google Account (for Google Sheets and Apps Script)
- Basic understanding of HTML/CSS/JavaScript
- A text editor (VS Code, Sublime Text, etc.)
- A modern web browser (Chrome, Firefox, Safari, Edge)

---

## 📊 Google Sheets Setup

### Step 1: Create a New Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click **"Blank"** to create a new spreadsheet
3. Rename the spreadsheet to **"Event Registrations"** (or any name you prefer)
4. Note the **Spreadsheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit
   ```
   Copy the `SPREADSHEET_ID_HERE` part

### Step 2: Get Your Spreadsheet ID

- The Spreadsheet ID is the long string of characters in your Google Sheets URL
- Example: `1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms`
- Save this ID - you'll need it in the next step

---

## ⚙️ Google Apps Script Setup

### Step 1: Open Apps Script Editor

1. In your Google Sheet, click **Extensions** > **Apps Script**
2. This opens the Google Apps Script editor in a new tab
3. Delete any default code in the editor

### Step 2: Add the Backend Code

1. Copy the entire contents of `google-apps-script.js`
2. Paste it into the Apps Script editor
3. Update the configuration at the top:
   ```javascript
   const SPREADSHEET_ID = 'YOUR_GOOGLE_SPREADSHEET_ID_HERE'; // Paste your ID here
   const SHEET_NAME = 'Registrations'; // Keep this as is
   ```

### Step 3: Initialize the Spreadsheet

1. In the Apps Script editor, select the function **`initializeSpreadsheet`** from the dropdown
2. Click the **Run** button (▶️)
3. You'll be asked to authorize the script:
   - Click **Review Permissions**
   - Choose your Google account
   - Click **Advanced** > **Go to [Your Project Name] (unsafe)**
   - Click **Allow**
4. Check your Google Sheet - it should now have headers set up

### Step 4: Deploy as Web App

1. In Apps Script editor, click **Deploy** > **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Select **Web app**
4. Configure the deployment:
   - **Description**: Event Registration API (or any description)
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. Copy the **Web app URL** - it looks like:
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```
7. **IMPORTANT**: Save this URL - you'll need it for the frontend!

### Step 5: Test the Backend (Optional)

1. In Apps Script editor, select the function **`testRegistration`** from the dropdown
2. Click **Run** (▶️)
3. Check your Google Sheet - a test registration should appear
4. Check your email - you should receive a confirmation email

---

## 🎨 Frontend Configuration

### Step 1: Update the Script URL

1. Open `script.js` in your text editor
2. Find this line at the top:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
3. Replace it with your actual Web App URL from Step 4 above:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```
4. Save the file

### Step 2: Verify Files

Make sure you have all these files in the same folder:
- `index.html`
- `style.css`
- `script.js`

---

## 🚀 Deployment Options

### Option 1: Local Testing (Quickest)

1. Simply open `index.html` in your web browser
2. You can test the form locally
3. **Note**: Admin dashboard won't work due to CORS restrictions in local files

### Option 2: GitHub Pages (Recommended)

1. Create a GitHub account if you don't have one
2. Create a new repository (e.g., "event-registration")
3. Upload your files:
   - `index.html`
   - `style.css`
   - `script.js`
4. Go to repository **Settings** > **Pages**
5. Under "Source", select **main** branch
6. Click **Save**
7. Your site will be live at: `https://yourusername.github.io/event-registration`

### Option 3: Firebase Hosting (Advanced)

#### Prerequisites
- Install Node.js from [nodejs.org](https://nodejs.org)
- Install Firebase CLI: `npm install -g firebase-tools`

#### Steps
1. Initialize Firebase in your project folder:
   ```bash
   firebase login
   firebase init hosting
   ```
2. Select options:
   - Use an existing project or create new one
   - Public directory: `.` (current directory)
   - Single-page app: No
   - GitHub integration: Optional
3. Deploy:
   ```bash
   firebase deploy
   ```
4. Your site will be live at the provided Firebase URL

### Option 4: Google Apps Script Web App (Alternative)

1. In your Apps Script project, create an HTML file:
   - Click **+** > **HTML file**
   - Name it `index`
2. Copy the contents of `index.html` (without the `<script>` tag linking to external JS)
3. Inline the CSS and JavaScript directly in the HTML file
4. Update the `doGet()` function:
   ```javascript
   function doGet() {
     return HtmlService.createHtmlOutputFromFile('index')
       .setTitle('Event Registration')
       .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
   }
   ```
5. Deploy as Web App (same as backend deployment)

---

## 🧪 Testing

### Test Form Submission

1. Open your deployed website
2. Fill out the registration form with test data:
   - Name: John Doe
   - Email: your-email@example.com (use your real email to test)
   - Phone: (555) 123-4567
   - Event: Any event from the dropdown
3. Click **"Register Now"**
4. You should see a success message
5. Check your Google Sheet - the registration should appear
6. Check your email - you should receive a confirmation

### Test Admin Dashboard

1. Click **"Show Admin Dashboard"**
2. You should see your test registration in the table
3. Statistics should show "1" total registration
4. Click **Refresh** to reload data

### Common Test Scenarios

✅ **Test 1: Valid Submission**
- Fill all fields correctly
- Should submit successfully

❌ **Test 2: Invalid Email**
- Enter "invalid-email" in email field
- Should show error message

❌ **Test 3: Short Name**
- Enter single letter "J" in name field
- Should show error message

❌ **Test 4: Invalid Phone**
- Enter "123" in phone field
- Should show error message

❌ **Test 5: Missing Event**
- Don't select an event
- Should show error message

---

## 🔍 Troubleshooting

### Issue: Form submits but data doesn't appear in Google Sheet

**Solutions:**
1. Check that `SPREADSHEET_ID` in Apps Script is correct
2. Verify that the script has proper permissions
3. Check Apps Script execution logs: **Executions** tab in Apps Script editor
4. Make sure you deployed the script as a web app

### Issue: Confirmation email not sent

**Solutions:**
1. Check spam/junk folder
2. Verify email address is correct
3. Check Apps Script logs for errors
4. Ensure MailApp is authorized in script permissions

### Issue: "Script URL not configured" or form doesn't submit

**Solutions:**
1. Verify `GOOGLE_SCRIPT_URL` in `script.js` is set correctly
2. Make sure the URL ends with `/exec`
3. Ensure the script is deployed and URL is copied correctly

### Issue: Admin dashboard shows "Error loading data"

**Solutions:**
1. Check browser console for errors (F12 > Console tab)
2. Verify your Apps Script web app is set to "Anyone" access
3. Try deploying a new version of the Apps Script

### Issue: CORS errors in browser console

**Solutions:**
1. This is expected with `no-cors` mode for form submission
2. For admin dashboard, ensure Apps Script is properly deployed
3. If hosting locally, use a local server (e.g., Python's `http.server`)

### Issue: Styling looks broken

**Solutions:**
1. Ensure `style.css` is in the same folder as `index.html`
2. Check that the `<link>` tag in HTML points to correct CSS file
3. Clear browser cache (Ctrl/Cmd + Shift + R)

---

## 🎯 Next Steps & Customization

### Customize Events List

Edit the event options in `index.html`:
```html
<select id="eventName" ...>
    <option value="">Choose an event...</option>
    <option value="Your Event 1">Your Event 1</option>
    <option value="Your Event 2">Your Event 2</option>
    <!-- Add more events here -->
</select>
```

### Customize Email Template

Edit the `createEmailBody()` function in `google-apps-script.js` to customize the confirmation email design and content.

### Add More Form Fields

1. Add input fields in `index.html`
2. Add validation in `script.js`
3. Update the spreadsheet columns in `google-apps-script.js`

### Enable Notifications for New Registrations

Add this function to `google-apps-script.js`:
```javascript
function sendAdminNotification(data) {
  const adminEmail = 'admin@example.com'; // Your admin email
  MailApp.sendEmail({
    to: adminEmail,
    subject: 'New Event Registration',
    body: `New registration from ${data.name} for ${data.eventName}`
  });
}
```

Call it from `doPost()` after `addRegistration()`.

---

## 📚 Additional Resources

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Firebase Hosting Guide](https://firebase.google.com/docs/hosting)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

## 📝 File Structure

```
event-registration/
├── index.html              # Main HTML file (frontend)
├── style.css               # Styles and design
├── script.js               # Frontend JavaScript logic
├── google-apps-script.js   # Backend (deploy to Google Apps Script)
└── SETUP.md                # This setup guide
```

---

## ✨ Features Summary

✅ **User Features:**
- Clean, responsive registration form
- Real-time form validation
- Success confirmation with animation
- Auto-formatted phone numbers
- Email confirmation upon registration

✅ **Admin Features:**
- View all registrations in dashboard
- Real-time statistics (total & today's registrations)
- Sortable data table
- Refresh button to reload data
- Data stored securely in Google Sheets

✅ **Backend Features:**
- Automatic data storage in Google Sheets
- Email confirmation automation
- Timestamp logging
- Error handling and logging
- No server setup required

---

## 🤝 Support

If you encounter any issues not covered in this guide:
1. Check the browser console for errors (F12 > Console)
2. Check Google Apps Script logs (Apps Script editor > Executions)
3. Verify all configuration values are correct
4. Ensure all permissions are granted

---

**Happy Event Planning! 🎉**
