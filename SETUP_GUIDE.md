# Google Sheets Integration Setup Guide

This application integrates with Google Sheets to manage attendee check-ins. Follow these steps to configure it:

## Prerequisites

1. A Google account with access to Google Sheets
2. A Google Cloud Platform project with the Google Sheets API enabled

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Set up your sheet with the following columns in **Sheet1**:
   - Column A: **Name**
   - Column B: **Company** 
   - Column C: **Email**
   - Column D: **Checked In** (values should be `true` or `false`)

4. Add your attendee data (the first row should contain headers)
5. Copy the Sheet ID from the URL (the long string between `/d/` and `/edit`)
   - Example: `https://docs.google.com/spreadsheets/d/1ABC123xyz.../edit`
   - The Sheet ID is: `1ABC123xyz...`

## Step 2: Set Up Google Cloud Project & Service Account

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to **APIs & Services** > **Library**
   - Search for "Google Sheets API"
   - Click **Enable**

4. Create a Service Account:
   - Go to **APIs & Services** > **Credentials**
   - Click **Create Credentials** > **Service Account**
   - Fill in the details and click **Create**
   - Skip the optional steps and click **Done**

5. Create a Service Account Key:
   - Click on your newly created service account
   - Go to the **Keys** tab
   - Click **Add Key** > **Create New Key**
   - Choose **JSON** format and download the file

## Step 3: Share Your Google Sheet

1. Open your Google Sheet
2. Click the **Share** button
3. Add your service account email (found in the JSON file as `client_email`)
4. Give it **Viewer** permissions
5. Click **Send**

## Step 4: Configure Environment Variables

Create a `.env.local` file in your project root with the following:

```env
# Required: Your Google Sheet ID
GOOGLE_SHEET_ID=your_actual_sheet_id_here

# Method 1: Direct credentials (recommended for deployment)
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour_Private_Key_Content\n-----END PRIVATE KEY-----"

# Method 2: Key file path (good for local development)
# GOOGLE_APPLICATION_CREDENTIALS=./path/to/your/service-account-key.json
```

### Getting the values:

- **GOOGLE_SHEET_ID**: From your Google Sheet URL
- **GOOGLE_CLIENT_EMAIL**: The `client_email` field from your JSON key file
- **GOOGLE_PRIVATE_KEY**: The `private_key` field from your JSON key file (keep the quotes and newlines)

## Step 5: Test the Integration

1. Start your development server: `npm run dev`
2. Visit your application
3. Check if attendees are loading from your Google Sheet
4. No more warning messages should appear in the console

## Troubleshooting

- **Empty attendee list**: Check that your sheet is shared with the service account
- **403 Forbidden errors**: Ensure the Google Sheets API is enabled in your Google Cloud project
- **Authentication errors**: Verify your service account credentials are correct
- **Sheet not found**: Double-check your Sheet ID and that the sheet is named "Sheet1"

## Security Notes

- Never commit your `.env.local` file to version control
- The `.env.local` file is already included in `.gitignore`
- For production deployments, set these environment variables in your hosting platform (Vercel, Netlify, etc.)
