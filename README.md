# 💰 Personal Expense Tracker

**A simple, modern expense tracker that syncs your data directly to Google Sheets. Built with vanilla HTML, CSS, and JavaScript - no frameworks required!**

![Expense Tracker Preview](project_preview.png)

## ✨ Features

- **💾 Real-time sync** to Google Sheets - your data stays private
- **🛡️ Input validation** with security sanitization
- **🔄 Retry mechanism** for reliable data submission
- **📝 Update functionality** to edit existing expenses
- **📱 Responsive design** - works perfectly on mobile & desktop
- **🌐 CORS handling** with JSONP fallback for maximum compatibility

## 🚀 Quick Setup (5 minutes)

### Step 1: Set up Google Sheets

1. **Create a new Google Sheet**
   - Go to [sheets.google.com](https://sheets.google.com)
   - Create a new blank spreadsheet
   - Name it "My Expense Tracker" (or whatever you prefer)

2. **Get your Sheet ID**
   - Look at the URL: `https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit`
   - Copy the long string between `/d/` and `/edit` - this is your Sheet ID

### Step 2: Set up Google Apps Script

1. **Open Google Apps Script**
   - Go to [script.google.com](https://script.google.com)
   - Click "New Project"

2. **Replace the default code**
   - Delete all the default code
   - Copy and paste the entire content from `google-apps-script.js`
   - Replace `YOUR_SHEET_ID_HERE` with your actual Sheet ID

3. **Deploy as Web App**
   - Click "Deploy" → "New Deployment"
   - Type: "Web app"
   - Execute as: "Me"
   - Who has access: "Anyone"
   - Click "Deploy"
   - Copy the Web App URL (you'll need this next!)

### Step 3: Connect Your App

1. **Update script.js**
   - Open `script.js` in a text editor
   - Find the line with `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE`
   - Replace it with your Web App URL from Step 2

2. **Initialize your sheet**
   - In Google Apps Script, run the `setupSheet()` function once
   - This creates the headers in your Google Sheet

### Step 4: Deploy Your App

Choose one of these free hosting options:

**Option A: Netlify (Recommended)**
- Go to [netlify.com](https://netlify.com)
- Drag and drop your project folder
- Get instant URL!

**Option B: GitHub Pages**
- Upload files to a GitHub repository
- Enable Pages in Settings

**Option C: Vercel**
- Upload to [vercel.com](https://vercel.com)
- Deploy instantly

## 📊 Your Google Sheet Format

After setup, your sheet will look like this:

| Timestamp | Date | Amount | Category | Remark |
|-----------|------|--------|----------|--------|
| 2025-01-22 10:30:00 | 2025-01-22 | 25.50 | Food | Lunch at cafe |
| 2025-01-22 15:45:00 | 2025-01-22 | 12.00 | Transport | Bus fare |

## 🎨 Customization

**Easy customizations you can make:**

- **💰 Currency**: Change "RM" to your currency in `index.html`
- **📂 Categories**: Edit expense categories in `index.html`
- **🎨 Colors**: Modify the color scheme in `styles.css`
- **✅ Validation**: Adjust amount limits and rules in `script.js`

## 🔧 Troubleshooting

### "Please configure your Google Apps Script URL"
- You forgot to update the URL in `script.js`
- Make sure you replaced `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` with your actual deployment URL

### "Please configure your Google Sheet ID"
- You forgot to update the Sheet ID in `google-apps-script.js`
- Make sure you replaced `YOUR_SHEET_ID_HERE` with your actual Sheet ID

### Expenses not appearing in Google Sheets
- Check if you ran the `setupSheet()` function
- Verify your Sheet ID is correct
- Make sure your Web App is deployed with "Anyone" access

### CORS or network errors
- The app has built-in retry mechanisms
- Try refreshing the page and submitting again
- Check your internet connection

## 🛡️ Security & Privacy

- **🔒 Your data stays private** - only you can access your Google Sheet
- **🛡️ Input sanitization** prevents malicious code injection
- **✅ Client-side validation** with server-side backup
- **🔄 Automatic retry** handles temporary network issues

## 🌟 Why Use This?

**Perfect for:**
- Personal expense tracking
- Small business expenses
- Learning web development
- Understanding Google Apps Script integration

**Benefits:**
- ✅ No monthly subscriptions
- ✅ Your data stays private
- ✅ Works offline (with sync when online)
- ✅ Completely customizable
- ✅ No complex setup required

## 📱 Mobile Support

This app works great on mobile devices:
- Responsive design adapts to any screen size
- Touch-friendly interface
- Prevents zoom on iOS devices
- Works in any mobile browser

## 🤝 Contributing

Found a bug? Want to add a feature?

1. Fork this project
2. Make your improvements
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License. Feel free to use it for personal or commercial projects!

## ❓ Need Help?

If you run into issues:

1. Double-check the setup steps above
2. Check the troubleshooting section
3. Look at the browser console for error messages
4. Open an issue if you're still stuck

---

**Enjoy tracking your expenses!** 🎉

Made with ❤️ using vanilla web technologies