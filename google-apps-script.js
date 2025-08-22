/**
 * Google Apps Script for Personal Expense Tracker
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet for your expenses
 * 2. Copy your sheet ID from the URL (the long string between /d/ and /edit)
 * 3. Replace YOUR_SHEET_ID_HERE below with your actual sheet ID
 * 4. Deploy this script as a web app with "Anyone" access
 * 5. Copy the deployment URL to your script.js file
 */

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    return handleExpenseData(data);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Handle JSONP callback
  const callback = e.parameter.callback;
  
  if (e.parameter.action === 'test') {
    const response = {
      success: true,
      message: 'Expense Tracker API is running',
      timestamp: new Date().toISOString()
    };
    
    if (callback) {
      return ContentService
        .createTextOutput(callback + '(' + JSON.stringify(response) + ')')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    } else {
      return ContentService
        .createTextOutput(JSON.stringify(response))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  
  // Handle POST data via GET with JSONP
  if (e.parameter.amount && e.parameter.category) {
    try {
      // Extract data from URL parameters
      const data = {
        action: e.parameter.action || 'insert',
        amount: parseFloat(e.parameter.amount),
        category: e.parameter.category,
        remark: e.parameter.remark || '',
        date: e.parameter.date,
        timestamp: e.parameter.timestamp || new Date().toISOString(),
        updateRowId: e.parameter.updateRowId
      };
      
      const result = handleExpenseData(data);
      const response = JSON.parse(result.getContent());
      
      if (callback) {
        return ContentService
          .createTextOutput(callback + '(' + JSON.stringify(response) + ')')
          .setMimeType(ContentService.MimeType.JAVASCRIPT);
      } else {
        return ContentService
          .createTextOutput(JSON.stringify(response))
          .setMimeType(ContentService.MimeType.JSON);
      }
      
    } catch (error) {
      const response = {
        success: false,
        error: error.toString()
      };
      
      if (callback) {
        return ContentService
          .createTextOutput(callback + '(' + JSON.stringify(response) + ')')
          .setMimeType(ContentService.MimeType.JAVASCRIPT);
      } else {
        return ContentService
          .createTextOutput(JSON.stringify(response))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
  }
  
  return ContentService
    .createTextOutput('Expense Tracker API is running')
    .setMimeType(ContentService.MimeType.TEXT);
}

function doOptions() {
  return ContentService
    .createTextOutput('');
}

/**
 * Main function to handle expense data (insert or update)
 */
function handleExpenseData(data) {
  try {
    // Input validation
    if (!data.amount || !data.category || !data.date) {
      throw new Error('Missing required fields: amount, category, or date');
    }

    // TODO: Replace with your actual Google Sheet ID
    const SHEET_ID = 'YOUR_SHEET_ID_HERE';
    
    if (SHEET_ID === 'YOUR_SHEET_ID_HERE') {
      throw new Error('Please configure your Google Sheet ID in the script');
    }
    
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    
    // Prepare row data
    const rowData = [
      new Date(data.timestamp || new Date().toISOString()),  // Timestamp
      data.date,                 // Date
      parseFloat(data.amount),   // Amount
      data.category,             // Category
      data.remark || ''          // Remark
    ];
    
    let message;
    
    if (data.action === 'update' && data.updateRowId) {
      // Update existing row
      const rowId = parseInt(data.updateRowId);
      if (rowId < 2) {
        throw new Error('Invalid row ID for update');
      }
      
      // Update the specific row
      const range = sheet.getRange(rowId, 1, 1, rowData.length);
      range.setValues([rowData]);
      message = 'Expense updated successfully';
      
    } else {
      // Insert new row
      sheet.appendRow(rowData);
      message = 'Expense added successfully';
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: message,
        action: data.action || 'insert'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString(),
        action: data.action || 'insert'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Function to find row by matching criteria (for future use)
 */
function findRowByData(sheet, searchData) {
  const data = sheet.getDataRange().getValues();
  
  // Skip header row (index 0)
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    
    // Match by date and amount (most likely to be unique)
    if (row[1] === searchData.date && row[2] === searchData.amount) {
      return i + 1; // Return 1-based row number
    }
  }
  
  return null; // Not found
}

/**
 * Run this function once to set up the sheet headers
 * IMPORTANT: Update the SHEET_ID first!
 */
function setupSheet() {
  // TODO: Replace with your actual Google Sheet ID
  const SHEET_ID = 'YOUR_SHEET_ID_HERE';
  
  if (SHEET_ID === 'YOUR_SHEET_ID_HERE') {
    throw new Error('Please set your Google Sheet ID first!');
  }
  
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
  
  // Clear existing content and add headers
  sheet.clear();
  const headers = ['Timestamp', 'Date', 'Amount', 'Category', 'Remark'];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format the header row
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#4CAF50');
  headerRange.setFontColor('white');
  
  // Auto-resize columns
  sheet.autoResizeColumns(1, headers.length);
  
  console.log('Sheet setup complete!');
}

/**
 * Run this function to add sample data to the sheet
 */
function addSampleData() {
  // TODO: Replace with your actual Google Sheet ID
  const SHEET_ID = 'YOUR_SHEET_ID_HERE';
  
  if (SHEET_ID === 'YOUR_SHEET_ID_HERE') {
    throw new Error('Please set your Google Sheet ID first!');
  }
  
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
  
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const sampleData = [
    [new Date(), today.toISOString().split('T')[0], 12.50, 'Food', 'Lunch at cafe'],
    [new Date(), today.toISOString().split('T')[0], 45.00, 'Transport', 'Taxi to office'],
    [new Date(), yesterday.toISOString().split('T')[0], 8.90, 'Food', 'Coffee and pastry'],
    [new Date(), yesterday.toISOString().split('T')[0], 120.00, 'Shopping', 'Groceries for week'],
    [new Date(), yesterday.toISOString().split('T')[0], 25.00, 'Entertainment', 'Movie ticket']
  ];
  
  // Add sample data starting from row 2 (after headers)
  const range = sheet.getRange(sheet.getLastRow() + 1, 1, sampleData.length, sampleData[0].length);
  range.setValues(sampleData);
  
  console.log('Sample data added successfully!');
}

/**
 * Test function to simulate sending data from the web app
 */
function testDoPost() {
  // Create mock request data
  const mockData = {
    action: 'insert',
    timestamp: new Date().toISOString(),
    date: new Date().toISOString().split('T')[0],
    amount: 29.90,
    category: 'Food',
    remark: 'Test expense from script'
  };
  
  // Create mock event object
  const mockEvent = {
    postData: {
      contents: JSON.stringify(mockData)
    }
  };
  
  // Call doPost function
  const result = doPost(mockEvent);
  
  console.log('Test doPost result:', result.getContent());
  return result;
}

/**
 * Test function for update functionality
 */
function testUpdate() {
  // Test data for update (modify an existing row)
  const updateData = {
    action: 'update',
    updateRowId: 2, // Update row 2 (first data row after header)
    timestamp: new Date().toISOString(),
    date: new Date().toISOString().split('T')[0],
    amount: 35.50,
    category: 'Transport',
    remark: 'Updated expense - taxi fare'
  };
  
  const result = handleExpenseData(updateData);
  console.log('Test update result:', result.getContent());
  return result;
}