# 🔧 Simple Guide - Connection Problem Fix (Synology)

> **Note:** This guide is only for **Synology NAS** with connection problems. For standard installation (Windows/Mac/Linux), simply use `docker-compose.yml`.

## The problem

Login/register buttons don't work on your Synology NAS.

**Cause:** Container is in `production` mode with secure cookies (HTTPS), but you're accessing via HTTP.

## The solution in 3 files

You need to change 3 files on your NAS:

### 1. `.env.test` (NEW file to create)

This file configures the container in development mode for testing.

```bash
# Configuration for test environment
NODE_ENV=development
SESSION_SECRET=test-secret-change-me
BASE_URL=http://localhost:3001
TRUST_PROXY=false
LDAP_ENABLED=false
```

### 2. `docker-compose.test.yml` (file to modify)

Change line 19:

**BEFORE:**
```yaml
- NODE_ENV=production
```

**AFTER:**
```yaml
- NODE_ENV=${NODE_ENV:-development}
```

### 3. `Dockerfile` (file to modify)

Add this line after line 39 (after `COPY . .`):

```dockerfile
# Rebuild native modules to ensure architecture compatibility
RUN npm rebuild better-sqlite3 --build-from-source
```

---

## How to apply the fix on Synology

### Step 1: Transfer modified files

1. **On your Mac**, copy the 3 modified files:
   - `.env.test` (new)
   - `docker-compose.test.yml` (modified)
   - `Dockerfile` (modified)

2. **Open File Station** on your NAS (DSM)
   - Go to `Control Panel` → `File Station`
   - Navigate to application folder (e.g.: `/docker/student-training/`)

3. **Upload files**:
   - Settings (⚙️) → Enable "Show hidden files"
   - Drag and drop the 3 files into File Station

### Step 2: Rebuild container

1. **Container Manager** → **Container** tab

2. **Stop** container `bash-slurm-training-test`:
   - Select it
   - Action → Stop
   - Action → Remove (data persists)

3. **Rebuild image**:
   - **Image** tab
   - Delete old image if exists
   - Create → Build from Dockerfile
   - Select your modified `Dockerfile`
   - Build (takes 10-15 minutes)

4. **Create new container**:
   - **Project** tab (recommended) or **Container**
   - Use `docker-compose.test.yml`
   - **IMPORTANT:** Verify that `NODE_ENV=development`

### Step 3: Test

1. Open `http://your-nas:3001`
2. Click "Register"
3. Create test account
4. Log in
5. ✅ It should work!

---

## Quick check

If it still doesn't work:

1. **Container Manager** → Container → `bash-slurm-training-test`
2. Action → **Edit** → Environment variables
3. Check: `NODE_ENV` must be `development`
4. If it's `production`, change it to `development`
5. Restart container

---

## Modified files are already in your project

The 3 files have been fixed in:
```
/Users/loictalignani/student-training/
  ├── .env.test           ← NEW
  ├── docker-compose.test.yml  ← MODIFIED
  └── Dockerfile          ← MODIFIED
```

Just transfer them to NAS via File Station and rebuild the container.

---

**That's it!** No need for complicated scripts, just these 3 files.
