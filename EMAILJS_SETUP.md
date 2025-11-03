# EmailJS Setup Guide for Contact Form

Your contact form is configured to send emails to: **sumitmewwada736@gmail.com**

## Setup Steps:

### 1. Create EmailJS Account
- Go to [https://www.emailjs.com/](https://www.emailjs.com/)
- Sign up with your email (sumitmewwada736@gmail.com)
- Verify your email

### 2. Add Email Service
- Go to "Email Services" in dashboard
- Click "Add New Service"
- Choose "Gmail" 
- Connect your Gmail account (sumitmewwada736@gmail.com)
- Note down the **Service ID** (e.g., `service_xxxxxxx`)

### 3. Create Email Template
- Go to "Email Templates"
- Click "Create New Template"
- Use this template:

```
Subject: New Contact Form Message: {{subject}}

From: {{from_name}}
Email: {{from_email}}

Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

- Save the template
- Note down the **Template ID** (e.g., `template_xxxxxxx`)

### 4. Get Public Key
- Go to "Account" → "General"
- Copy your **Public Key** (e.g., `xxxxxxxxxxxxxxxxx`)

### 5. Update Contact.jsx
Open `src/components/Contact.jsx` and replace these values (around line 80):

```javascript
service_id: 'service_portfolio', // Replace with your Service ID
template_id: 'template_contact', // Replace with your Template ID  
user_id: 'YOUR_PUBLIC_KEY', // Replace with your Public Key
```

### 6. Test the Form
- Run your website
- Fill out the contact form
- Submit
- Check your email at sumitmewwada736@gmail.com

## Current Email Addresses in Portfolio:
- Contact Form: sumitmewwada736@gmail.com
- Display Email: sumitmewwada736@gmail.com
- Voice Assistant: sumitmewwada736@gmail.com

## Free Tier Limits:
- 200 emails per month (free)
- Upgrade for more if needed

---
**Note:** Without EmailJS setup, the form will show an error. Follow the steps above to enable email functionality.
