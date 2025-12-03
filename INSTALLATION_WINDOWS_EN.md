# Installation on Windows (WSL2)

## ⚠️ Important

This project uses **native Node.js modules** that require compilation. On Windows, there are **2 options**:

---

## ✅ Option 1: Docker (RECOMMENDED - Easiest)

> **Note:** This method uses `docker-compose.yml` (the standard file). The `docker-compose.test.yml` file is reserved for Synology testing.

### Prerequisites

1. **Install Docker Desktop for Windows**
   - Download: https://www.docker.com/products/docker-desktop/
   - Install and restart
   - In Docker Desktop → Settings → General tab → Use WSL 2 based engine
   - Select Apply
   - Now docker commands work from Windows using the new WSL 2 engine.

### Installation

1. **Open PowerShell or Windows Terminal**

2. **Navigate to project folder**

   ```powershell
   cd path\to\student-training
   ```

3. **Start with Docker**

   ```powershell
   docker-compose up -d
   ```

4. **Wait for startup** (first time: 2-3 minutes)

   ```powershell
   docker-compose logs -f
   ```

   Wait to see: `Server running on http://localhost:3000`

5. **Access the application**
   - Open a browser
   - Go to: `http://localhost:3000`

6. **Create an account and start!**

### Useful commands

```powershell
# Stop the application
docker-compose down

# View logs
docker-compose logs -f

# Restart
docker-compose restart
```

---

## Option 2: WSL2 + Native Installation (Advanced)

### Prerequisites

1. **WSL2 installed with Ubuntu**

   ```powershell
   # In PowerShell (admin)
   wsl --install
   # Restart Windows
   ```

2. **Node.js installed in WSL2**

   ```bash
   # In WSL2 (Ubuntu)
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Build tools**

   ```bash
   sudo apt-get update
   sudo apt-get install -y build-essential python3 make g++
   ```

### Installation

1. **Open WSL2**
   - Search "Ubuntu" in Windows menu
   - Or in PowerShell: `wsl`

2. **⚠️ IMPORTANT: Copy project to WSL2 (NOT on /mnt/c/)**

   ```bash
   # In WSL2
   cd ~
   # Copy student-training folder here
   # PROJECT MUST BE IN /home/username/, NOT /mnt/c/...
   ```

3. **Navigate to project**

   ```bash
   cd ~/student-training
   ```

4. **Clean old modules (if present)**

   ```bash
   rm -rf node_modules package-lock.json
   ```

5. **Install dependencies**

   ```bash
   npm install
   ```

   **Note:** This step may take 5-10 minutes as native modules are compiled.

6. **Initialize database**

   ```bash
   npm run init-db
   ```

7. **Start application**

   ```bash
   npm start
   ```

8. **Access from Windows**
   - Open Windows browser
   - Go to: `http://localhost:3000`

### WSL2 Troubleshooting

**Problem: node-pty/bcrypt/sqlite3 compilation error**

```bash
# Install missing dependencies
sudo apt-get install -y libsqlite3-dev python3-dev

# Reinstall
npm install
```

**Problem: "Cannot find module"**

```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Problem: Permission denied**

```bash
# Check you're in your WSL2 home
pwd
# Should display: /home/your_name/student-training
# If you're in /mnt/c/..., move project to ~
```

---

## 🎯 Which option to choose?

| Criteria | Docker | WSL2 Native |
|---------|--------|-------------|
| **Ease** | ⭐⭐⭐⭐⭐ Very easy | ⭐⭐⭐ Medium |
| **Speed** | ⭐⭐⭐⭐ Fast | ⭐⭐⭐ Medium (compilation) |
| **Reliability** | ⭐⭐⭐⭐⭐ Very reliable | ⭐⭐⭐⭐ Reliable if well configured |
| **Maintenance** | ⭐⭐⭐⭐⭐ Easy | ⭐⭐⭐ Requires updates |

**Recommendation: Use Docker if possible!**

---

## 📝 Create an account

1. Go to `http://localhost:3000`
2. Click **"Register"**
3. Fill in:
   - Username
   - Email
   - Password
4. Click **"Sign up"**
5. Log in with your credentials

---

## 🆘 Problems?

### Application won't start

1. **Check that port 3000 is free**

   ```powershell
   netstat -ano | findstr :3000
   ```

2. **If Docker: Check Docker Desktop is running**
   - Open Docker Desktop
   - Check it's started (green icon)

3. **If WSL2: Check logs**

   ```bash
   npm start
   # Copy errors if they appear
   ```

### Buttons don't work (login/register)

- Check browser console (F12)
- Reload page (Ctrl+F5)
- Check you're using `http://localhost:3000` (not another URL)

### Other problems

Create an issue on the repository with:
- Operating system (Windows 10/11)
- Method used (Docker or WSL2)
- Complete error message
- Screenshot if possible

---

## 📚 Resources

- **Docker Documentation:** https://docs.docker.com/desktop/windows/wsl/
- **WSL2 Documentation:** https://learn.microsoft.com/en-us/windows/wsl/
- **Node.js on WSL2:** https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl

---

**Happy learning! 🚀**
