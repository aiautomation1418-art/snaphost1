
# SnapHost - Netlify Edition

Persistent Image Hosting using Netlify Functions + Cloudinary.

## ⚠️ Persistent Storage Warning
Netlify Functions are **stateless**. This means files saved to the server disappear instantly. To solve this, this version uses **Cloudinary** for permanent image hosting.

## 🚀 Deployment Guide

### 1. Get Cloudinary Keys
1. Create a free account at [Cloudinary](https://cloudinary.com/).
2. Go to your Dashboard and copy:
   - `Cloud Name`
   - `API Key`
   - `API Secret`

### 2. Deployment to Netlify
1. Upload your folder to GitHub or Drag-and-Drop to Netlify.
2. In Netlify Dashboard, go to **Site Settings > Environment Variables**.
3. Add these variables:
   - `CLOUDINARY_CLOUD_NAME`: (Your Cloud Name)
   - `CLOUDINARY_API_KEY`: (Your API Key)
   - `CLOUDINARY_API_SECRET`: (Your API Secret)
   - `N8N_WEBHOOK_URL`: (Optional - your n8n URL)

### 3. API Usage
**POST** `/.netlify/functions/upload`
- Form Data Field: `image`
- Response: `{ "success": true, "image_url": "https://res.cloudinary.com/..." }`

## 📡 n8n Integration
The URL to use in your HTTP Request node is now:
`https://your-site-name.netlify.app/.netlify/functions/upload`
