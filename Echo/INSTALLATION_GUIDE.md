# 🚀 INSTALLATION & SETUP GUIDE

## ⚡ Super Quick Start (30 seconds)

```bash
# Step 1: Go to project folder
cd d:\Techno\Echo

# Step 2: Install packages
npm install

# Step 3: Run the app
npm run dev

# Done! 🎉 Opens automatically at http://localhost:3000
```

---

## 📋 Step-by-Step Installation

### Prerequisites Check
- ✅ Node.js v16+ installed
  - Check: `node --version`
  - Download: https://nodejs.org/

### Step 1️⃣: Navigate to Project
```bash
cd d:\Techno\Echo
```
**What it does**: Changes directory to the Echo project folder

### Step 2️⃣: Install Dependencies
```bash
npm install
```
**What it does**:
- Downloads ~200 npm packages
- Creates `node_modules/` folder
- Takes 1-2 minutes
- Creates `package-lock.json`

**Expected output**:
```
added XXX packages in X.XXs
```

### Step 3️⃣: Start Development Server
```bash
npm run dev
```
**What it does**:
- Starts Vite development server
- Enables hot reload (auto-refresh)
- Opens browser automatically

**Expected output**:
```
VITE v5.0.0  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Press h + enter to show help
```

### Step 4️⃣: Browser Opens Automatically
- **URL**: `http://localhost:3000`
- **Page**: Login page
- **Ready**: Fully functional app

---

## 🎯 Login to the App

### First Time Login
1. **Choose Role**: 
   - "Healthcare Professional" (Client)
   - "Admin"

2. **Enter Email**:
   - Any email works: `test@example.com`
   - Try: `john@hospital.com`

3. **Enter Password**:
   - Any password works: `password`
   - Try: `demo123`

4. **Click Sign In**:
   - Takes you to dashboard
   - All features unlocked

### Example Logins
```
Client Login:
  Email: john.martinez@email.com
  Password: demo

Admin Login:
  Email: sarah.johnson@hospital.com
  Password: demo
```

---

## 🎨 Explore the App

### Client Dashboard
- **Sidebar**: 4 navigation items
- **Tickets**: Kanban board with 5 sample tickets
- **Apply**: 6 hospital cards
- **Account**: Profile page
- **Chat**: Messaging interface

### Admin Dashboard
- **Review**: Data table with verification queue
- **Tickets**: Create requests form
- **Reports**: Analytics dashboard
- **Chat**: Multi-client messaging

---

## 🛑 Stop the Development Server

**In the terminal:**
```bash
Press Ctrl + C
```

**Output**:
```
^C
```

The server stops, but the code remains saved.

---

## 🔄 Restart the Server

```bash
npm run dev
```

Returns to the same URL.

---

## 📁 What Gets Created

After `npm install`:

```
Echo/
├── node_modules/          ← Downloaded packages (250MB)
├── package-lock.json      ← Dependency lock file
├── src/
├── [other files]
└── dist/                  ← Created after npm run build
```

---

## ⚙️ Available Commands

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if configured)
npm run lint
```

---

## 🔧 Troubleshooting Installation

### Issue: Port 3000 Already in Use
```bash
# Use different port
npm run dev -- --port 3001
```
Opens at `http://localhost:3001`

### Issue: npm command not found
```bash
# Check if Node.js is installed
node --version

# If not, install from https://nodejs.org/
```

### Issue: Dependencies fail to install
```bash
# Delete and reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

### Issue: Styles not loading
```bash
# Clear cache
npm run dev

# If still broken:
rm -rf node_modules
npm install
npm run dev
```

### Issue: Changes not showing in browser
```bash
# Hard refresh
Ctrl + Shift + R (Windows)
Cmd + Shift + R (Mac)

# Or restart server
Ctrl + C
npm run dev
```

---

## 📊 Installation Checklist

- [ ] Node.js v16+ installed
- [ ] Terminal open in `d:\Techno\Echo`
- [ ] Ran `npm install` (completed)
- [ ] Ran `npm run dev` (server running)
- [ ] Browser opened automatically
- [ ] Login page visible
- [ ] Logged in successfully
- [ ] Dashboard loaded
- [ ] Navigation works
- [ ] Chat interface works

---

## 💾 Project Files

### Important Files to Know
```
Echo/
├── src/App.jsx               ← Main routing
├── src/pages/                ← All page components
├── src/data/mockData.js      ← Mock data (edit here to change data)
├── src/utils/slaUtils.js     ← SLA calculation logic
├── tailwind.config.js        ← Color & theme config
├── package.json              ← Dependencies list
└── README.md                 ← Documentation
```

---

## 🎓 Development Workflow

### Make a Change
1. Edit a file in `src/`
2. Save it (Ctrl+S)
3. Browser auto-refreshes
4. See your changes immediately

### Example: Change App Title
1. Open `src/pages/LoginPage.jsx`
2. Find: `<h1 className="text-3xl font-bold">HealthCred</h1>`
3. Change to: `<h1 className="text-3xl font-bold">My App</h1>`
4. Save (Ctrl+S)
5. Browser updates automatically ✅

### Example: Change Colors
1. Open `tailwind.config.js`
2. Modify colors
3. Save
4. Browser updates automatically ✅

---

## 📦 Updating Dependencies

### Check for Updates
```bash
npm outdated
```

### Update All Packages
```bash
npm update
```

### Update Specific Package
```bash
npm install react@latest
```

---

## 🚀 Building for Production

### Create Optimized Build
```bash
npm run build
```

**Output**: `dist/` folder with optimized files

### Preview Production Build
```bash
npm run preview
```

Opens production version locally.

### Deploy to Web Server
1. Run `npm run build`
2. Upload `dist/` folder to server
3. Configure server for single-page app

---

## 📈 Project Size

| Stage | Size |
|-------|------|
| Repository (before install) | ~2 MB |
| node_modules (after install) | ~250 MB |
| Optimized build (after build) | ~150 KB |

---

## 🎯 Next Steps After Installation

1. ✅ **Explore All Pages**
   - Click through every link
   - Try all features
   - Test both roles

2. ✅ **Check Mock Data**
   - Open `src/data/mockData.js`
   - See sample data
   - Understand structure

3. ✅ **Customize Styling**
   - Open any component
   - Modify Tailwind classes
   - See changes instantly

4. ✅ **Add Custom Data**
   - Edit mock data
   - Add new tickets, hospitals
   - Changes show immediately

5. ✅ **Read Documentation**
   - README.md
   - QUICK_START.md
   - UI_COMPONENT_GUIDE.md

---

## 🎓 Learning Path

### Beginner
1. Run the app
2. Explore all pages
3. Read documentation
4. Modify mock data

### Intermediate
1. Change colors in `tailwind.config.js`
2. Add new navigation item
3. Modify SLA logic in `slaUtils.js`
4. Create new mock data

### Advanced
1. Connect to API
2. Add real authentication
3. Integrate database
4. Add new features

---

## 💡 Pro Tips

### Hot Reload
- Changes save automatically
- No need to restart server
- Only refresh browser if needed

### Keyboard Shortcuts
- `Ctrl+S` - Save file
- `Ctrl+Shift+R` - Hard refresh browser
- `Ctrl+C` - Stop server
- `Ctrl+L` - Clear terminal

### Debugging
- Check browser console (F12)
- Check terminal for errors
- Look for red text in terminal

### Performance
- npm is slow? Try `npm install --prefer-offline`
- Slow server? Close other apps
- Browser slow? Clear cache

---

## 📞 Support

### Common Issues

**Q: Browser doesn't open automatically**
- A: Manually navigate to `http://localhost:3000`

**Q: Getting "port 3000 in use" error**
- A: Run `npm run dev -- --port 3001` instead

**Q: npm install hangs**
- A: Press Ctrl+C, try `npm install --prefer-offline`

**Q: Styles look wrong**
- A: Hard refresh: Ctrl+Shift+R

**Q: Components not showing**
- A: Check browser console for errors

### Documentation
- **README.md** - Full guide
- **QUICK_START.md** - Quick reference
- **PROJECT_STRUCTURE.md** - File organization
- **UI_COMPONENT_GUIDE.md** - Component reference

---

## ✅ You're Ready!

Once you see the login page, you're ready to:
- ✅ Explore the application
- ✅ Test all features
- ✅ Customize the code
- ✅ Deploy to production

---

## 🎉 Installation Complete!

**Congratulations!** Your Healthcare Credentialing Platform is up and running.

```
Next command:
npm run dev

Open:
http://localhost:3000

Enjoy! 🚀
```

---

**Questions?** Check the documentation or explore the clean, organized code! 💻
