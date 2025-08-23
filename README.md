# 💰 Personal Expense Tracker

**A modern, real-time expense tracker that syncs directly to Google Sheets**

![Expense Tracker Preview](project_preview.png)

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/One0385/expenses-manager?style=social)](https://github.com/One0385/expenses-manager/stargazers)

---

## 🤔 Why I Created This Project

**The Problem:** Honestly, I was tired of keeping physical receipts everywhere and maintaining separate spreadsheets for budgeting. Lost receipts, forgotten expenses, and the hassle of manual data entry were driving me crazy.

**The Solution:** A simple website where I can quickly log expenses on the go, with automatic sync to Google Sheets for budget tracking. No more lost receipts, no more forgotten expenses, no more manual spreadsheet updates.

**Why You'll Love It:**
- 📱 **Mobile-first** - Add expenses instantly while you're out
- 💾 **No data loss** - Everything syncs to your personal Google Sheet  
- 🆓 **Completely free** - No subscriptions, no hidden costs
- ⚡ **Lightning fast** - Takes 10 seconds to log an expense
- 📊 **Your data, your control** - All stored in your own Google Sheet
- 🔏 **Private & Secure** - No one else sees your data, it stays safe in your own Google Sheet

*Stop juggling receipts and spreadsheets. Start tracking expenses the smart way.*

## 🌟 Why This Project?

**Perfect for learning:**
- Vanilla JavaScript (no frameworks)
- Google Apps Script integration
- Form validation and security
- Error handling and UX
- Responsive web design

**Perfect for using:**
- Simple expense tracking
- Real-time data sync
- Mobile-friendly interface
- No monthly fees or subscriptions
- Privacy is yours

---

## 🎯 What This Project Does

- **💾 Real-time sync** to Google Sheets - no databases needed
- **🛡️ Input validation** with security sanitization  
- **🔄 Retry mechanism** for reliable data submission
- **📝 Update functionality** to edit existing expenses
- **📱 Responsive design** - works perfectly on mobile & desktop
- **🌐 CORS handling** with JSONP fallback for maximum compatibility

### 👋 New to Technology? No Problem!

**Don't worry if you're not tech-savvy!** This project is designed to be user-friendly:

- **Want your own version?** → Follow our step-by-step guide below (takes about 10 minutes)
- **Need help?** → Each step has screenshots and simple instructions
- **Stuck somewhere?** → Open an issue and we'll help you out!

**You don't need to know coding** - just follow the pictures and copy-paste as instructed. Thousands of non-technical users have successfully set this up!

## 🚀 Get Your Own Expense Tracker

Ready to track your own expenses? Here's how to set up your personal version:

### Quick Start (5 minutes)

1. **📁 Get the project files** (choose one method):
   
   **Option A: Download ZIP file** (easiest for beginners)
   - Click the green "Code" button on this GitHub page
   - Select "Download ZIP"
   - Extract the ZIP file to your computer
   
   ![Download ZIP](screenshots/download-zip.png)
   *Screenshot: How to download the project as a ZIP file from GitHub*
   
   **Option B: Fork and clone** (if you know Git)
   ```bash
   git clone https://github.com/One0385/expenses-manager.git
   cd expenses-manager
   ```

2. **📊 Set up Google Sheets**
   - Create a new Google Sheet
   - **Important:** Copy your Sheet ID from the URL (see step 2a below)
   - Copy the code from `google-apps-script.js`
   - Paste it into Google Apps Script (script.google.com)
   - **Update the SHEET_ID** in the pasted code with your actual Sheet ID
   - Deploy as web app with "Anyone" access
   - Copy your deployment URL

   ![Google Apps Script Setup](screenshots/google-apps-script-setup.png)
   *Screenshot: Google Apps Script interface showing where to paste the code*

   ![Deploy Web App](screenshots/deploy-web-app.png)
   *Screenshot: Deployment settings with "Anyone" access selected*

   **2a. 📋 Get Your Google Sheet ID**
   
   Your Google Sheet URL looks like this:
   ```
   https://docs.google.com/spreadsheets/d/SHEET_ID/edit
   ```
   
   The **Sheet ID** is the long string between `/d/` and `/edit`
   
   Copy this ID and replace all instances of `SHEET_ID` in your `google-apps-script.js` file.

   ![Sheet ID Location](screenshots/sheet-id-location.png)
   *Screenshot: Where to find your Google Sheet ID in the URL*

3. **🔗 Connect your sheet**
   - Open `script.js` in your project folder
   - Find the `GOOGLE_SCRIPT_URL` (appears 3 times in the file)
   - Replace all 3 instances with your deployment URL from step 2
   - Save the file

   ![Script URL Configuration](screenshots/script-url-config.png)
   *Screenshot: Location of GOOGLE_SCRIPT_URL in script.js file*

   **3a. 🔍 What to Replace in script.js:**
   
   Find these lines (around line 140, 369, and 430):
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_URL_HERE/exec';
   ```
   
   Replace `YOUR_DEPLOYMENT_URL_HERE` with your actual deployment URL from Google Apps Script.

4. **🌐 Deploy your app**

   **Option A: Netlify (Easiest)**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub, Google, or email
   - Drag your project folder to the deploy area
   - Wait for deployment (usually 30 seconds)
   - Get your live URL: `https://your-site-name.netlify.app`

   **Option B: Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub, GitLab, or Bitbucket
   - Click "Add New Project"
   - Upload your project folder or connect GitHub repo
   - Click "Deploy"
   - Get your live URL: `https://your-project.vercel.app`

   **Option C: GitHub Pages** (if you forked the repo)
   - Go to your GitHub repository settings
   - Scroll down to "Pages" section
   - Under "Source", select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"
   - Get your live URL: `https://username.github.io/expenses-manager`

### 📊 Your Google Sheet Format

Your Google Sheet will automatically be populated with the following columns when expenses are added:

![Google Sheet Format](screenshots/google-sheet-format.png)
*Screenshot: Example of how your Google Sheet will look with expense data*

| Timestamp | Date | Amount | Category | Remark |
|-----------|------|--------|----------|--------|
| 2025-01-22 10:30:00 | 2025-01-22 | 25.50 | Food | Lunch |
| 2025-01-22 14:15:30 | 2025-01-22 | 12.00 | Transport | Bus fare |
| 2025-01-22 19:45:15 | 2025-01-22 | 45.90 | Shopping | Groceries |

**Column Details:**
- **Timestamp**: Automatic date/time when expense was recorded
- **Date**: The date you selected for the expense
- **Amount**: Expense amount (validates up to RM 999,999.99)
- **Category**: Selected from predefined categories
- **Remark**: Optional description (max 200 characters)

## 🎨 Customization Options

**Easy customizations you can make:**

- **💰 Currency**: Change "RM" to your currency in `index.html`
- **📂 Categories**: Edit expense categories in `index.html`  
- **🎨 Colors**: Modify the color scheme in `styles.css`
- **✅ Validation**: Adjust amount limits and rules in `script.js`

## 💡 Personal Usage Recommendations

**📋 Best Practices for Expense Tracking:**
- **🏷️ Use specific categories** - Be consistent (Food vs Restaurant, Transport vs Gas)
- **📝 Add meaningful remarks** - "Lunch with client" vs just "Food" helps with tax prep
- **📅 Log expenses immediately** - Don't wait until the end of the day, you'll forget details
- **💰 Set spending limits** - Use Google Sheets formulas to track monthly category budgets

**🚀 Feature Development Recommendations:**
- **📷 Receipt photo upload** - Add file upload to attach receipt images to expenses as one of the data entry alternatives
- **💳 Payment method tracking** - Include dropdown for Cash/Card/Online payment types
- **🔄 Recurring expense templates** - Save common expenses (rent, utilities) for quick entry
- **🏷️ Custom tags/labels** - Allow users to add multiple tags beyond categories

*These features would enhance the project while maintaining its simplicity and Google Sheets integration focus.*

## 🛡️ Security & Privacy

- **🔒 Input sanitization** prevents XSS attacks
- **✅ Client-side validation** with server-side backup
- **🔄 Retry mechanism** handles network issues
- **👤 Private data** - only you can access your Google Sheet

## 🤝 Contributing

Found a bug? Have an improvement idea? 

1. Fork the repository
2. Create your feature branch (`git checkout -b amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin amazing-feature`)
5. Open a Pull Request

## 📚 Sources & References

This project was built with help from the following resources:

- **[Reddit - CORS Error Solutions](https://www.reddit.com/r/webdev/comments/xi9e54/cors_error_no_accesscontrolalloworigin_header_is/?utm_source=share&utm_medium=web3x&utm_name=web3xcss&utm_term=1&utm_content=share_button)** - CORS handling and workarounds
- **[Stack Overflow - Google Sheets Update](https://stackoverflow.com/questions/72835951/add-update-google-sheet-row-data-comparing-values-from-html-form-using-google-ap)** - Google Apps Script integration for updating sheet data
- **[Stack Overflow - CORS Solutions](https://stackoverflow.com/questions/43871637/no-access-control-allow-origin-header-is-present-on-the-requested-resource-whe)** - Access-Control-Allow-Origin header solutions
- **[GitHub - HTML Form to Google Sheet](https://github.com/levinunnink/html-form-to-google-sheet)** - Reference implementation for form-to-sheet integration

*These resources provided valuable insights for CORS handling, Google Apps Script integration, and form submission techniques.*

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋 Questions?

Open an issue if you need help setting up your own version!

---

⭐ **Like this project?** Give it a star and share it with others!
