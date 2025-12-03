# Bash & SLURM Training - Interactive Learning System

A complete online training system to learn Bash and SLURM commands, specially designed for students who need to use High Performance Computing (HPC) clusters.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)

---

## 🚨 Installation Guides

- **Français:** [README_FR.md](README.md) | **English:** [README.md](README_EN.md)
- **Windows (WSL2):** [INSTALLATION_WINDOWS_EN.md](INSTALLATION_WINDOWS_EN.md) - ⭐ Docker recommended
- **Synology (connection issue):** [GUIDE_SIMPLE_EN.md](GUIDE_SIMPLE_EN.md)
- **Which docker-compose to use?** [WHICH_FILE_TO_USE.md](WHICH_FILE_TO_USE.md)

---

## 📋 Features

### Interactive Terminal

- Complete bash terminal integrated in the browser
- Sandboxed and secure environment for each user
- Support for all standard bash commands

### 8-Week Structured Program

- **Week 1**: Introduction to Bash - Navigation and basic commands
- **Week 2**: File Manipulation - Copy, move, permissions
- **Week 3**: Redirections and Pipes - Command combinations
- **Week 4**: Bash Scripts - Variables, conditions, loops
- **Week 5**: Introduction to SLURM - HPC workload manager
- **Week 6**: SLURM Job Submission - Resources and job arrays
- **Week 7**: Advanced SLURM - Dependencies and optimization
- **Week 8**: Best Practices - Complete final project

### 240 Interactive Exercises

- **30 exercises per week** (6 exercises/day × 5 days)
- Automatic answer validation with strict regex
- Points and progression system
- Hints available for each exercise
- Possibility to retry exercises indefinitely
- Bilingual support (French/English)

### Progress Tracking

- Student dashboard with detailed statistics
- Week-by-week progression visualization
- Preserved attempt history
- Points and completion rate

### Instructor Interface

- Overview of all students
- Detailed individual progress
- Class statistics
- Progress data export

### LDAP Authentication

- Authentication support via LDAP server (Synology NAS)
- Automatic role management based on LDAP groups
- User information synchronization
- Fallback to local authentication if LDAP unavailable

## 🚀 Quick Installation

### Option 1: Local Installation (Development)

**Prerequisites**:

- Node.js 14 or higher
- npm (included with Node.js)
- Bash (Linux/macOS or WSL2 on Windows)

```bash
git clone <repository-url>
cd student-training
chmod +x scripts/setup.sh
./scripts/setup.sh
npm start
```

Access the application: `http://localhost:3000`

### Option 2: Synology NAS Deployment (Production)

**Recommended for MIVEGEC deployment** 🎯

**Prerequisites**:

- Synology NAS with DSM 7.x
- Container Manager installed
- Configured domain name: student-training.net.mivegec.fr

**Quick installation (5 minutes)**:

1. **Transfer files** to NAS: `/volume1/docker/student-training/`
2. **Create `.env`** (copy `.env.example` and generate SESSION_SECRET)
3. **Container Manager** → Create project → Point to `/docker/student-training/`
4. **Reverse Proxy** → Create HTTPS rule (enable WebSocket!)
5. **Test**: <https://student-training.net.mivegec.fr>

**Documentation**:

- 📘 [SYNOLOGY_QUICKSTART.md](SYNOLOGY_QUICKSTART.md) - 5-minute quick guide
- 📚 [SYNOLOGY_DEPLOYMENT.md](SYNOLOGY_DEPLOYMENT.md) - Complete detailed guide

### Option 3: Standard Docker Deployment (Linux Server)

**Prerequisites**:

- Docker and Docker Compose installed
- Linux server (Ubuntu, Debian, CentOS, etc.)

```bash
git clone <repository-url>
cd student-training

# Build (3-5 minutes)
docker build -t bash-training .

# Or with docker-compose
docker-compose up -d
```

**Documentation**: [docs/DOCKER_BUILD_GUIDE.md](docs/DOCKER_BUILD_GUIDE.md)

### Documentation

For more details, see [DOCUMENTATION.md](DOCUMENTATION.md)

## 📖 Usage

### For Students

1. **Registration**
   - Go to `http://localhost:3000`
   - Create an account with username, email and password
   - Log in

2. **Navigation**
   - Browse through 8 weeks of content
   - Read theoretical explanations
   - Work on interactive exercises

3. **Exercises**
   - Read instructions carefully
   - Use interactive terminal to practice
   - Validate your answer
   - Check hints if needed
   - Retry until success

4. **Progress**
   - Track your overall progress in the sidebar
   - View your points and completed exercises
   - Unlock weeks progressively

### For Instructors

1. **Dashboard Access**
   - Create account normally
   - Ask system administrator to change your role to "admin"
   - Access `http://localhost:3000/admin.html`

2. **Features**
   - Overview of all students
   - Class statistics
   - Detailed individual progress per student
   - Identify struggling students

## 🏗️ Architecture

### Backend

- **Node.js/Express** - Web server and REST API
- **SQLite** - Database (easy to deploy)
- **node-pty** - Terminal emulation
- **WebSocket** - Real-time terminal communication
- **bcrypt** - Secure password hashing

### Frontend

- **Vanilla JavaScript** - No heavy framework
- **xterm.js** - Terminal emulator in browser
- **CSS3** - Modern and responsive interface

### Database

Main tables:

- `users` - User accounts
- `weeks` - Educational content for 8 weeks
- `exercises` - 96 exercises with validation
- `user_progress` - Progress tracking
- `attempt_history` - Attempt history

## 🔒 Security

### Sandboxed Environment

- Each user has their own isolated directory
- Terminals are restricted to user directories
- No access to main file system

### Authentication

- Passwords hashed with bcrypt
- Secure sessions with express-session
- Built-in CSRF protection

### Production Recommendations

1. Use HTTPS (TLS/SSL)
2. Configure reverse proxy (nginx)
3. Change session secret
4. Limit resources per user
5. Configure regular backups

## 🧪 Validation System

The system supports several validation types:

1. **Command validation** - Checks exact command typed
2. **Output validation** - Checks result in terminal
3. **File validation** - Checks file existence/content
4. **Regex validation** - Flexible validation via regular expressions

## 📊 Statistics

- **8 weeks** of educational content
- **240 interactive exercises** (30 per week)
  - Weeks 1-3: 90 exercises (30/week)
  - Weeks 4-8: 60 exercises (12/week - under development)
- **3 difficulty levels** (easy, medium, hard)
- **6 exercises/day** × 5 training days
- **Bilingual** support (French/English)
- **Multiple simultaneous students** support
- **Automatic initialization** of required files per exercise

## 🤝 Contribution

Contributions are welcome! To contribute:

1. Fork the project
2. Create a branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Troubleshooting

### Terminal not displaying

- Check that node-pty is properly installed
- On some systems: `npm rebuild node-pty`

### node-pty compilation errors

- Install build tools:
  - Ubuntu/Debian: `sudo apt-get install build-essential python3`
  - macOS: `xcode-select --install`

### Corrupted database

```bash
rm database/training.db
node scripts/seed-exercises.js
node scripts/seed-advanced-exercises.js
```

See [DOCUMENTATION.md](DOCUMENTATION.md) and [docs/](docs/) directory for more details.

## 📝 License

This project is under MIT license. See `LICENSE` file for details.

## 👥 Authors

Developed to facilitate learning of Bash and SLURM commands for High Performance Computing students.

## 🙏 Acknowledgments

- [xterm.js](https://xtermjs.org/) - Terminal emulator
- [node-pty](https://github.com/microsoft/node-pty) - PTY interface for Node.js
- [Express](https://expressjs.com/) - Web framework
- [SQLite](https://www.sqlite.org/) - Database

## 📮 Support

For help:

- See [DOCUMENTATION.md](DOCUMENTATION.md) for complete documentation
- See [docs/](docs/) directory for detailed guides
- Create an issue on GitHub if needed

## 🗺️ Roadmap

Implemented features:

- [x] Multilingual support (FR/EN) ✅
- [x] Docker container for deployment ✅
- [x] Progress export (JSON/CSV/HTML) ✅
- [x] 30 exercises per week (vs 12) ✅
- [x] Automatic file initialization ✅
- [x] Strict validations with regex ✅

Future features considered:

- [ ] Extend to 30 exercises/week for weeks 4-8
- [ ] Badge and reward system
- [ ] Competition/leaderboard mode
- [ ] Exercises with real SLURM (connection to real cluster)
- [ ] Automated tests
- [ ] Custom exercises by instructor
- [ ] LMS integration (Moodle, Canvas)

---

**Note**: This system is designed for learning. To use SLURM in production, connect to a real HPC cluster.
