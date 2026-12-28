cd "C:\Users\Abhiram S S\fixmycity"

@"
node_modules/
.env
backend/fixmycity.db
dist/
"@ | Set-Content -Path ".gitignore" -Encoding UTF8

@"
<div align="center">

# 🏙️ FixMyCity
### *Community Civic Issue Reporter & Resolution Tracker*

**Empowering citizens to report, upvote, and track local civic issues with real-time transparency.**

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Fast_Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)](https://cloudinary.com/)

---

</div>

## ✨ Overview

Citizens frequently encounter potholes, broken streetlights, water leaks, and overflowing garbage—but often don't know where to report them or whether anything is being done. **FixMyCity** bridges that gap with a clean, full-stack platform where residents can pin exact locations on an interactive map, attach photos, upvote urgent issues, and track fixes from start to finish.

---

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| 📸 **Photo & GPS Reporting** | Upload issue photos (Cloudinary with safe local fallback) and drop exact GPS pins using **Leaflet**. |
| 🔼 **Community Upvoting** | Issues are automatically sorted by upvotes and recency so high-impact problems rise to the top. |
| 🔄 **Status Workflow** | Transparent lifecycle tracking: **Reported** → **In Progress** → **Resolved**, with before/after photos. |
| 📊 **Admin Analytics Dashboard** | Interactive **Recharts** bar and pie charts highlighting neighborhood hotspots and resolution breakdowns. |

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Axios, Leaflet / React-Leaflet, Recharts, Lucide React
- **Backend:** Node.js, Express, Multer, dotenv, CORS
- **Database:** SQLite3 (\`fixmycity.db\`)
- **Cloud Storage:** Cloudinary *(optional—works locally without API keys)*

---

## 📂 Project Structure

\`\`\`text
fixmycity/
├── backend/
│   ├── server.js          # Express API, Cloudinary upload & analytics routes
│   ├── database.js        # SQLite3 schema & connection
│   ├── package.json
│   └── .env               # Environment variables (git-ignored)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── MapPicker.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
\`\`\`

---

## ⚡ Quick Start

### 1️⃣ Clone the Repository
\`\`\`bash
git clone https://github.com/abhiramss12/fixmycity.git
cd fixmycity
\`\`\`

### 2️⃣ Run the Backend
\`\`\`bash
cd backend
npm install
\`\`\`

Create a \`.env\` file inside \`backend/\`:
\`\`\`env
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
\`\`\`
> 💡 **Note:** Cloudinary keys are optional for local testing. Without them, issues still save seamlessly to SQLite3.

Start the API server:
\`\`\`bash
node server.js
\`\`\`
Server runs at **\`http://localhost:5000\`**

### 3️⃣ Run the Frontend
Open a second terminal:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
App opens at **\`http://localhost:5173\`**

---

## 🔌 API Reference

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| \`GET\` | \`/\` | Health check route |
| \`GET\` | \`/api/issues\` | Fetch all issues (sorted by upvotes, newest) |
| \`POST\` | \`/api/issues\` | Report a new issue (with optional photo upload) |
| \`POST\` | \`/api/issues/:id/upvote\` | Upvote an existing issue |
| \`PATCH\` | \`/api/issues/:id/status\` | Update status & upload optional after-photo |
| \`GET\` | \`/api/analytics\` | Neighborhood hotspot & status count analytics |

---

## 🗺️ Roadmap

- [ ] JWT Authentication for Admin Dashboard
- [ ] Map view showing all active issues with color-coded pins
- [ ] PostgreSQL migration option for production deployment
- [ ] Email/SMS status notifications for reporters

---

## 📄 License

Distributed under the **MIT License**. Built by [**@abhiramss12**](https://github.com/abhiramss12).

<div align="center">
  <sub>⭐ If you find this project helpful, give it a star!</sub>
</div>
"@ | Set-Content -Path "README.md" -Encoding UTF8

git init
git add .
git commit -m "Initial commit: FixMyCity full-stack app with stylish README"
git branch -M main
git remote add origin https://github.com/abhiramss12/fixmycity.git
git push -u origin main
