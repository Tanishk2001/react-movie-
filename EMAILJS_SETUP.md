# EmailJS Setup Guide

## Steps to enable email functionality:

### 1. Create an EmailJS Account
- Go to https://www.emailjs.com/
- Sign up for a free account
- Verify your email

### 2. Create an Email Service
- In the EmailJS dashboard, go to "Email Services"
- Click "Add Service"
- Choose your email provider (Gmail, Outlook, etc.)
- Or use EmailJS's default SMTP service
- Follow the setup wizard and get your **Service ID**

### 3. Create an Email Template
- Go to "Email Templates"
- Click "Create New Template"
- Use these variables in your template:
  - `{{to_email}}` - recipient email
  - `{{subject}}` - email subject
  - `{{message}}` - email message body
  - `{{user_email}}` - user's email address

Example template content:
```
Subject: {{subject}}

Dear User,

{{message}}

Best regards,
NETFLEX Team
```

Save and get your **Template ID**

### 4. Get Your Public Key
- Go to "Account" settings
- Copy your **Public Key**

### 5. Update the Configuration
Replace the placeholder values in `src/utils/emailjs.js`:

```javascript
const SERVICE_ID = 'service_YOUR_SERVICE_ID';     // From step 2
const TEMPLATE_ID = 'template_YOUR_TEMPLATE_ID';   // From step 3
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';              // From step 4
```

### 6. Test It Out
- Run your app: `npm run dev`
- Click "Get Started" and enter your email
- Or click "Sign In" and sign in with your email
- You should receive an email!

## Free Plan Limits
- EmailJS free plan allows 200 emails per month
- Perfect for testing and small projects

## Troubleshooting
- Check browser console for error messages
- Verify SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY are correct
- Make sure your email service is verified in EmailJS dashboard
- Check spam folder for test emails

