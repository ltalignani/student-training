# Which docker-compose file to use?

## 📋 Quick summary

| Situation | File to use | Command |
|-----------|-------------|---------|
| **Normal installation** (Windows/Mac/Linux) | `docker-compose.yml` | `docker-compose up -d` |
| **Synology testing** (with connection problem) | `docker-compose.test.yml` | `docker-compose -f docker-compose.test.yml up -d` |

---

## 🎯 Detailed use cases

### ✅ Use `docker-compose.yml` if:

- You're installing for the **first time**
- You're on **Windows**, **Mac** or **Linux**
- You **don't have** connection problems
- You want **standard** installation

**Port:** 3000
**Command:** `docker-compose up -d`

---

### 🔧 Use `docker-compose.test.yml` if:

- You're on **Synology NAS**
- You have **login/register problems**
- You want to test **in parallel** with another container
- You're following `GUIDE_SIMPLE.md` guide

**Port:** 3001
**Command:** `docker-compose -f docker-compose.test.yml up -d`

---

## 🔍 Technical differences

### `docker-compose.yml` (Standard)

```yaml
ports:
  - "3000:3000"
environment:
  - NODE_ENV=production
  - BASE_URL=https://...
  - TRUST_PROXY=true
```

**Features:**
- Production mode
- Secure cookies (HTTPS)
- Standard port 3000
- Designed for reverse proxy

---

### `docker-compose.test.yml` (Test/Debug)

```yaml
ports:
  - "3001:3000"
environment:
  - NODE_ENV=development
  - BASE_URL=http://localhost:3001
  - TRUST_PROXY=false
```

**Features:**
- Development mode
- Non-secure cookies (HTTP OK)
- Alternative port 3001
- No reverse proxy

---

## 💡 Recommendation

**For 95% of cases, use `docker-compose.yml`**

The `.test.yml` file was created only to solve a specific problem on Synology NAS.
