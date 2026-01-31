# 🎯 Event Registration Web Application

A modern, cloud-based event registration system built with HTML, CSS, JavaScript, and Google Workspace tools. No server setup required!

![Event Registration Portal](https://img.shields.io/badge/Status-Ready%20to%20Deploy-success)
![Google Apps Script](https://img.shields.io/badge/Google-Apps%20Script-blue)
![HTML5](https://img.shields.io/badge/HTML-5-orange)
![CSS3](https://img.shields.io/badge/CSS-3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

## ✨ Features

### 🎨 Frontend (User Interface)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Validation**: Instant feedback on form inputs
- **Auto-formatting**: Phone numbers automatically formatted as you type
- **Beautiful Animations**: Smooth transitions and loading states
- **Success Confirmation**: Animated success message after registration
- **Professional Design**: Sophisticated navy and gold color scheme with elegant typography

### ⚙️ Backend (Google Apps Script)
- **Automatic Data Storage**: All registrations saved to Google Sheets
- **Email Automation**: Confirmation emails sent instantly to registrants
- **Timestamp Logging**: Precise recording of registration time
- **Error Handling**: Robust error catching and logging
- **RESTful API**: Clean GET/POST endpoints for data operations

### 👨‍💼 Admin Dashboard
- **Real-time Statistics**: View total registrations and today's count
- **Data Table**: Sortable table showing all registrants
- **Refresh Capability**: Manual data reload option
- **Export Ready**: Data in Google Sheets can be easily exported

## 🚀 Quick Start

### 1️⃣ Download Files
Download all files from this package:
- `index.html` - Main web page
- `style.css` - Styling
- `script.js` - Frontend logic
- `google-apps-script.js` - Backend code
- `SETUP.md` - Detailed setup instructions

### 2️⃣ Google Sheets Setup
1. Create a new Google Sheet
2. Copy the Spreadsheet ID from the URL

### 3️⃣ Google Apps Script Setup
1. Open Apps Script from Extensions menu
2. Paste the backend code
3. Update the `SPREADSHEET_ID`
4. Run `initializeSpreadsheet` function
5. Deploy as Web App
6. Copy the Web App URL

### 4️⃣ Configure Frontend
1. Open `script.js`
2. Update `GOOGLE_SCRIPT_URL` with your Web App URL
3. Save the file

### 5️⃣ Deploy
Choose your deployment method:
- **Local**: Open `index.html` in browser
- **GitHub Pages**: Push to GitHub and enable Pages
- **Firebase Hosting**: Deploy with Firebase CLI
- **Google Apps Script**: Host directly in Apps Script

📖 **See [SETUP.md](SETUP.md) for detailed step-by-step instructions**

## 📋 Form Fields

- **Full Name**: Text input with validation (min 2 characters)
- **Email Address**: Email validation
- **Phone Number**: Auto-formatted phone number
- **Event Selection**: Dropdown menu with customizable events

## 🎨 Design Highlights

- **Typography**: Playfair Display (headings) + DM Sans (body)
- **Color Palette**: Navy blue primary with gold accents
- **Animations**: Smooth fade-ins, hover effects, and loading states
- **Layout**: Centered, card-based design with backdrop blur effects
- **Backgrounds**: Animated gradient orbs for visual interest

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure and markup |
| CSS3 | Styling and animations |
| JavaScript (ES6) | Frontend logic and validation |
| Google Apps Script | Backend API and automation |
| Google Sheets | Data storage |
| Gmail API | Email notifications |

## 📊 Data Structure

### Google Sheets Columns
| Column | Description |
|--------|-------------|
| Timestamp | Date and time of registration |
| Name | Registrant's full name |
| Email | Email address |
| Phone | Phone number |
| Event Name | Selected event |

## 🔒 Security Features

- Input validation and sanitization
- HTML escaping to prevent XSS
- Secure Google OAuth authentication
- HTTPS by default (when deployed)
- No exposed API keys in frontend

## 📱 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🎯 Use Cases

Perfect for:
- Conference registrations
- Workshop sign-ups
- Event RSVPs
- Webinar registrations
- Community meetups
- Product launches
- Networking events
- Training sessions

## 📈 Scalability

- **Google Sheets**: Up to 10 million cells
- **Apps Script**: 20,000 email recipients per day
- **Performance**: Handles hundreds of registrations easily

## 🔧 Customization Options

### Easy Customizations
- ✏️ Event list (edit dropdown options)
- 🎨 Colors (modify CSS variables)
- ✉️ Email template (edit Apps Script)
- 📝 Form fields (add/remove fields)

### Advanced Customizations
- 🔗 Integration with other Google Workspace tools
- 📊 Custom analytics and reporting
- 🔔 Slack/Discord notifications
- 💳 Payment integration
- 📅 Calendar event creation

## 🐛 Troubleshooting

Common issues and solutions:

**Form doesn't submit**
- Check `GOOGLE_SCRIPT_URL` is correct
- Verify Apps Script is deployed
- Check browser console for errors

**Email not received**
- Check spam folder
- Verify email in Apps Script code
- Check Apps Script execution logs

**Data not in Google Sheet**
- Verify `SPREADSHEET_ID` is correct
- Check Apps Script permissions
- Run `initializeSpreadsheet` again

📖 **See [SETUP.md](SETUP.md) for complete troubleshooting guide**

## 📚 Project Structure

```
event-registration/
│
├── index.html                 # Frontend HTML structure
├── style.css                  # CSS styling and animations  
├── script.js                  # Frontend JavaScript logic
├── google-apps-script.js      # Backend automation code
├── SETUP.md                   # Detailed setup guide
└── README.md                  # This file
```

## 🎓 Learning Outcomes

By studying this project, you'll learn:
- Modern HTML5 form design
- Advanced CSS animations and layouts
- JavaScript form validation
- Google Apps Script fundamentals
- RESTful API design
- Email automation
- Cloud-based data storage
- Full-stack web development concepts

## 🔄 Version History

**v1.0.0** - Initial Release
- Complete registration system
- Email automation
- Admin dashboard
- Responsive design

## 🤝 Contributing

This is a beginner-friendly project. Feel free to:
- Report bugs
- Suggest features
- Improve documentation
- Share your customizations

## 📄 License

This project is provided as-is for educational and commercial use.

## 💡 Tips for Success

1. **Test Thoroughly**: Use the test functions in Apps Script
2. **Start Simple**: Deploy locally first, then move to production
3. **Monitor Logs**: Check Apps Script execution logs regularly
4. **Backup Data**: Export Google Sheets data periodically
5. **User Feedback**: Add a feedback mechanism for users

## 🎉 Demo

Want to see it in action? Check out these features:

✅ Instant form validation  
✅ Smooth animations  
✅ Professional design  
✅ Mobile responsive  
✅ Email confirmations  
✅ Admin dashboard  
✅ Cloud storage  

## 📞 Support

For detailed setup instructions, see [SETUP.md](SETUP.md)

## 🌟 Acknowledgments

- Google Fonts for beautiful typography
- Google Workspace for powerful automation tools
- The web development community for inspiration

---

**Built with ❤️ for easy event management**

Ready to get started? Open [SETUP.md](SETUP.md) and follow the step-by-step guide!
