// =========================================
// GOOGLE APPS SCRIPT - Event Registration Backend
// =========================================
// This script handles form submissions, stores data in Google Sheets,
// and sends confirmation emails to registrants
// =========================================

// ===================================
// CONFIGURATION
// ===================================

// IMPORTANT: Update these values after creating your Google Sheet
const SPREADSHEET_ID = 'YOUR_GOOGLE_SPREADSHEET_ID_HERE'; // Get this from the spreadsheet URL
const SHEET_NAME = 'Registrations'; // Name of the sheet tab
const EMAIL_SUBJECT = 'Event Registration Confirmation';

// ===================================
// MAIN FUNCTIONS
// ===================================

/**
 * Handle GET requests (for fetching data)
 * This function retrieves all registration data from the sheet
 */
function doGet(e) {
  try {
    const action = e.parameter.action;
    
    if (action === 'getData') {
      // Get all registrations from the sheet
      const data = getAllRegistrations();
      
      // Return data as JSON
      return ContentService
        .createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Default response
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'API is working' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle POST requests (for form submissions)
 * This function receives form data, saves it to the sheet, and sends confirmation email
 */
function doPost(e) {
  try {
    // Parse the incoming JSON data
    const data = JSON.parse(e.postData.contents);
    
    // Add the data to the spreadsheet
    addRegistration(data);
    
    // Send confirmation email to the registrant
    sendConfirmationEmail(data);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'success', 
        message: 'Registration saved successfully' 
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Log error for debugging
    Logger.log('Error in doPost: ' + error.toString());
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'error', 
        message: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ===================================
// SPREADSHEET FUNCTIONS
// ===================================

/**
 * Add a new registration to the Google Sheet
 */
function addRegistration(data) {
  try {
    // Get the spreadsheet and sheet
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      // Add header row
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Event Name']);
      // Format header row
      const headerRange = sheet.getRange(1, 1, 1, 5);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#0a2540');
      headerRange.setFontColor('#ffffff');
    }
    
    // Format timestamp for better readability
    const timestamp = new Date(data.timestamp);
    const formattedTimestamp = Utilities.formatDate(
      timestamp, 
      Session.getScriptTimeZone(), 
      'yyyy-MM-dd HH:mm:ss'
    );
    
    // Append the new registration data
    sheet.appendRow([
      formattedTimestamp,
      data.name,
      data.email,
      data.phone,
      data.eventName
    ]);
    
    // Auto-resize columns for better readability
    sheet.autoResizeColumns(1, 5);
    
    Logger.log('Registration added successfully for: ' + data.name);
    
  } catch (error) {
    Logger.log('Error adding registration: ' + error.toString());
    throw error;
  }
}

/**
 * Get all registrations from the Google Sheet
 */
function getAllRegistrations() {
  try {
    // Get the spreadsheet and sheet
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME);
    
    // If sheet doesn't exist or is empty, return empty array
    if (!sheet || sheet.getLastRow() <= 1) {
      return [];
    }
    
    // Get all data (excluding header row)
    const dataRange = sheet.getRange(2, 1, sheet.getLastRow() - 1, 5);
    const values = dataRange.getValues();
    
    // Convert to array of objects
    const registrations = values.map(row => ({
      timestamp: row[0],
      name: row[1],
      email: row[2],
      phone: row[3],
      eventName: row[4]
    }));
    
    return registrations;
    
  } catch (error) {
    Logger.log('Error getting registrations: ' + error.toString());
    return [];
  }
}

// ===================================
// EMAIL FUNCTIONS
// ===================================

/**
 * Send confirmation email to the registrant
 */
function sendConfirmationEmail(data) {
  try {
    // Format the email body with HTML
    const emailBody = createEmailBody(data);
    
    // Send the email
    MailApp.sendEmail({
      to: data.email,
      subject: EMAIL_SUBJECT,
      htmlBody: emailBody
    });
    
    Logger.log('Confirmation email sent to: ' + data.email);
    
  } catch (error) {
    Logger.log('Error sending email: ' + error.toString());
    // Don't throw error - we don't want email failures to break the registration
  }
}

/**
 * Create HTML email body
 */
function createEmailBody(data) {
  // Format timestamp
  const timestamp = new Date(data.timestamp);
  const formattedDate = Utilities.formatDate(
    timestamp, 
    Session.getScriptTimeZone(), 
    'MMMM dd, yyyy \'at\' hh:mm a'
  );
  
  // Create HTML email template
  const htmlBody = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .header {
          background: linear-gradient(135deg, #0a2540 0%, #1a3a5c 100%);
          color: white;
          padding: 30px;
          text-align: center;
          border-radius: 10px 10px 0 0;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
        }
        .content {
          background: #f8f9fb;
          padding: 30px;
          border-radius: 0 0 10px 10px;
        }
        .details {
          background: white;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
          border-left: 4px solid #d4af37;
        }
        .detail-row {
          margin: 10px 0;
        }
        .label {
          font-weight: bold;
          color: #0a2540;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #ddd;
          color: #666;
          font-size: 14px;
        }
        .checkmark {
          font-size: 48px;
          color: #4ade80;
          text-align: center;
          margin: 20px 0;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🎉 Registration Confirmed!</h1>
      </div>
      <div class="content">
        <div class="checkmark">✓</div>
        <p>Dear <strong>${data.name}</strong>,</p>
        <p>Thank you for registering! We're excited to have you join us.</p>
        
        <div class="details">
          <h2 style="margin-top: 0; color: #0a2540;">Registration Details</h2>
          <div class="detail-row">
            <span class="label">Name:</span> ${data.name}
          </div>
          <div class="detail-row">
            <span class="label">Email:</span> ${data.email}
          </div>
          <div class="detail-row">
            <span class="label">Phone:</span> ${data.phone}
          </div>
          <div class="detail-row">
            <span class="label">Event:</span> ${data.eventName}
          </div>
          <div class="detail-row">
            <span class="label">Registered:</span> ${formattedDate}
          </div>
        </div>
        
        <p>You will receive further details about the event closer to the date.</p>
        <p>If you have any questions, please don't hesitate to contact us.</p>
        
        <div class="footer">
          <p>This is an automated confirmation email.</p>
          <p>Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return htmlBody;
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * Initialize the spreadsheet with proper formatting
 * Run this function once after creating your sheet
 */
function initializeSpreadsheet() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }
    
    // Clear existing content
    sheet.clear();
    
    // Add header row
    const headers = ['Timestamp', 'Name', 'Email', 'Phone', 'Event Name'];
    sheet.appendRow(headers);
    
    // Format header row
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#0a2540');
    headerRange.setFontColor('#ffffff');
    headerRange.setHorizontalAlignment('center');
    
    // Set column widths
    sheet.setColumnWidth(1, 180); // Timestamp
    sheet.setColumnWidth(2, 150); // Name
    sheet.setColumnWidth(3, 200); // Email
    sheet.setColumnWidth(4, 150); // Phone
    sheet.setColumnWidth(5, 180); // Event Name
    
    // Freeze header row
    sheet.setFrozenRows(1);
    
    Logger.log('Spreadsheet initialized successfully!');
    
  } catch (error) {
    Logger.log('Error initializing spreadsheet: ' + error.toString());
  }
}

/**
 * Test function to verify everything is working
 */
function testRegistration() {
  const testData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '(555) 123-4567',
    eventName: 'Tech Conference 2026',
    timestamp: new Date().toISOString()
  };
  
  try {
    addRegistration(testData);
    sendConfirmationEmail(testData);
    Logger.log('Test registration completed successfully!');
  } catch (error) {
    Logger.log('Test failed: ' + error.toString());
  }
}
