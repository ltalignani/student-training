# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is an **interactive web-based training system** for teaching Bash commands and SLURM (HPC cluster manager) to students. The system features a full terminal emulator in the browser, 96 structured exercises across 8 weeks, automated validation, and progress tracking.

**Key Feature**: Students can practice Bash and SLURM commands in a sandboxed environment directly from their web browser, with real-time feedback and validation.

## Architecture Overview

### Technology Stack

**Backend:**
- Node.js/Express - Web server and REST API
- SQLite - Database for users, exercises, and progress
- node-pty - Terminal emulation (spawns real bash processes)
- WebSocket - Real-time terminal communication
- bcrypt - Password hashing

**Frontend:**
- Vanilla JavaScript (no framework)
- xterm.js - Browser-based terminal emulator
- CSS3 - Modern responsive UI

### Key Components

1. **server.js** (200+ lines)
   - Express server with WebSocket support
   - Routes for authentication, exercises, progress
   - Terminal emulation with node-pty
   - Each user gets an isolated terminal in `user_terminals/{userId}/`

2. **database/db.js** (400+ lines)
   - Database abstraction layer
   - User authentication with bcrypt
   - Exercise validation logic (command, output, file, regex)
   - Progress tracking and attempt history

3. **public/index.html + js/app.js**
   - Single-page application for students
   - Terminal integration with xterm.js
   - Exercise navigation and validation UI

4. **public/admin.html**
   - Instructor dashboard
   - Student progress overview
   - Individual student detailed view

## Development Commands

```bash
# Install dependencies
npm install

# Initialize database with all 96 exercises
node scripts/seed-exercises.js        # Weeks 1-3 (36 exercises)
node scripts/seed-advanced-exercises.js  # Weeks 4-8 (60 exercises)

# Start server (production)
npm start                             # http://localhost:3000

# Start with auto-reload (development)
npm run dev

# Quick setup (runs all initialization)
chmod +x scripts/setup.sh
./scripts/setup.sh
```

## Database Schema

**Important tables:**
- `users` - User accounts (students/admin)
- `weeks` - 8 weeks of content
- `exercises` - 96 exercises with validation rules
- `user_progress` - Completion tracking per user/exercise
- `attempt_history` - All attempts for analytics

**Exercise validation types:**
- `command` - Validates the exact command entered
- `output` - Validates terminal output content
- `file_exists` - Checks if file was created
- `file_content` - Validates file content
- `regex` - Pattern matching validation

## Course Structure

**Week 1-2**: Bash basics (navigation, file manipulation)
**Week 3**: Redirections and pipes
**Week 4**: Bash scripting (variables, loops, functions)
**Week 5-6**: SLURM introduction and job submission
**Week 7**: Advanced SLURM (dependencies, constraints)
**Week 8**: Best practices and final project

Each week: 12 exercises, mixed difficulty (easy/medium/hard), 10-30 points each.

## Adding New Exercises

To add exercises, edit `scripts/seed-exercises.js` or `scripts/seed-advanced-exercises.js`:

```javascript
{
  week_number: 1,
  exercise_number: 13,
  title: "Exercise Title",
  description: "Short description",
  instructions: "<p>Detailed HTML instructions</p>",
  hints: "Helpful hint text",
  validation_type: "command",  // or "output", "file_exists", etc.
  validation_data: JSON.stringify({
    expected_command: "pwd",
    alternatives: ["pwd ", "pwd;"]
  }),
  points: 15,
  difficulty: "medium"  // "easy", "medium", "hard"
}
```

Then re-run the seeding script:
```bash
node scripts/seed-exercises.js
# or
node scripts/seed-advanced-exercises.js
```

## Security Considerations

**Sandboxing:**
- Each user gets isolated directory in `user_terminals/{userId}/`
- Terminals spawn with `--noprofile --norc` flags
- Working directory restricted to user's sandbox

**Authentication:**
- Passwords hashed with bcrypt (10 rounds)
- Session-based authentication with express-session
- Session secret should be changed in production (server.js line ~29)

**Production checklist:**
1. Change session secret in server.js
2. Use HTTPS/TLS
3. Set up reverse proxy (nginx)
4. Configure rate limiting
5. Regular database backups

## Common Tasks

### Create admin user
```bash
# After creating account normally, in database:
sqlite3 database/training.db
UPDATE users SET role = 'admin' WHERE username = 'instructor';
.quit
```

### Reset database
```bash
rm database/training.db
node scripts/seed-exercises.js
node scripts/seed-advanced-exercises.js
```

### Backup progress
```bash
cp database/training.db database/training.db.backup
```

## Terminal Emulation Details

**How it works:**
1. WebSocket connection established on exercise load
2. Client sends `{type: 'init', userId, cols, rows}`
3. Server spawns bash process with node-pty
4. User input sent via WebSocket → written to PTY
5. PTY output → sent back via WebSocket → xterm.js displays

**Validation:**
- Terminal output captured in `terminalOutput` variable (client-side)
- On validation, sent to server with exercise ID
- Server checks against validation rules in database
- Result (correct/incorrect + feedback) returned to client

## File Organization

```
server.js                    # Main server, WebSocket, routes
database/
  db.js                      # Database abstraction
  training.db                # SQLite database (generated)
scripts/
  setup.sh                   # One-command setup
  seed-exercises.js          # Weeks 1-3 content
  seed-advanced-exercises.js # Weeks 4-8 content
public/
  index.html                 # Student interface
  admin.html                 # Instructor dashboard
  css/style.css              # All styles
  js/app.js                  # Frontend logic
user_terminals/              # Sandboxed user environments (generated)
```

## Important Notes

- **node-pty** requires compilation tools (build-essential on Linux, Xcode on macOS)
- Terminal sessions are ephemeral - reset on disconnect
- SQLite used for simplicity - consider PostgreSQL for large deployments
- No SLURM commands actually work (simulation only) - for real SLURM, connect to actual cluster

## Troubleshooting

**Terminal doesn't work:**
- Check node-pty installed correctly: `npm rebuild node-pty`
- Verify bash available: `which bash`

**Database errors:**
- Ensure scripts/seed-*.js completed successfully
- Check database/training.db exists and is readable

**WebSocket connection fails:**
- Check firewall allows WebSocket connections
- Verify no reverse proxy blocking WebSocket upgrade

## Testing Exercises

To test an exercise validation:
1. Create account and login
2. Navigate to exercise
3. Enter command in terminal
4. Click "Valider l'exercice"
5. Check browser console for validation details
6. Check `attempt_history` table for logged attempts
