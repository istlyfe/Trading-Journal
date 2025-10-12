# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### ❌ Backend: "email-validator is not installed"

**Error:**
```
ImportError: email-validator is not installed, run `pip install pydantic[email]`
```

**Solution:**
```bash
cd backend
source venv/bin/activate
pip install email-validator==2.1.1
```

**Prevention:** The package is now in `requirements.txt`

---

### ❌ Frontend: "Expected '>' but found 'value'"

**Error:**
```
ERROR: Expected ">" but found "value"
```

**Cause:** File with JSX has `.ts` extension instead of `.tsx`

**Solution:**
All files with JSX/React components must use `.tsx` extension:
- ✅ `useAuth.tsx` (contains JSX)
- ✅ `App.tsx` (contains JSX)
- ❌ `useAuth.ts` (would cause error if it contains JSX)

**Fixed:** `useAuth.ts` → `useAuth.tsx`

---

### ⚠️ "Module type not specified" warning

**Warning:**
```
[MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type is not specified
```

**Solution:**
Add `"type": "module"` to `frontend/package.json`:
```json
{
  "name": "trading-journal-frontend",
  "version": "1.0.0",
  "type": "module",
  "private": true,
  ...
}
```

**Fixed:** Already added

---

### ❌ Backend won't start

**Error:** Various import or module errors

**Solution:**
```bash
cd backend
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

### ❌ Frontend won't start

**Error:** Dependencies issues or build errors

**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

### ❌ CORS Errors

**Error:** "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution:**
Check `backend/app/core/config.py`:
```python
ALLOWED_ORIGINS: List[str] = [
    "http://localhost:3000",
    "http://localhost:5173",  # Vite alternative port
]
```

---

### ❌ Database Errors

**Error:** "No such table" or "Database is locked"

**Solution:**
```bash
# For development, reset the database:
cd backend
rm trading_journal.db

# Restart backend - tables will be created automatically
```

---

### ❌ Port Already in Use

**Error:** "Address already in use" or "EADDRINUSE"

**Solution:**

For backend (port 8000):
```bash
# Find process using port 8000
lsof -ti:8000

# Kill it
kill -9 $(lsof -ti:8000)
```

For frontend (port 3000):
```bash
# Find process using port 3000
lsof -ti:3000

# Kill it
kill -9 $(lsof -ti:3000)
```

Or use different ports:
```bash
# Backend on port 8001
uvicorn app.main:app --reload --port 8001

# Frontend on port 3001
vite --port 3001
```

---

### ❌ "ModuleNotFoundError" in Python

**Error:** `ModuleNotFoundError: No module named 'xxx'`

**Solution:**
Make sure virtual environment is activated:
```bash
cd backend
source venv/bin/activate  # You should see (venv) in prompt
pip install -r requirements.txt
```

---

### ❌ TypeScript Errors in Frontend

**Error:** Various TS errors about types

**Solution:**
```bash
cd frontend
npm install --save-dev @types/node @types/react @types/react-dom
```

---

### ❌ "Cannot find module" in Frontend

**Error:** `Cannot find module './xxx'`

**Solution:**
1. Check file extensions (.tsx vs .ts)
2. Check import paths are correct
3. Restart dev server
4. Clear Vite cache:
```bash
rm -rf frontend/.vite
```

---

### 🔄 Complete Reset (Nuclear Option)

If nothing else works:

```bash
# Stop all servers
# Press Ctrl+C in all terminals

# Backend reset
cd backend
rm -rf venv
rm trading_journal.db
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Frontend reset
cd ../frontend
rm -rf node_modules package-lock.json .vite
npm install

# Start fresh
cd ..
./start-dev.sh
```

---

## ✅ Quick Checks

Before asking for help, verify:

- [ ] Virtual environment activated (backend)
- [ ] All dependencies installed
- [ ] Correct file extensions (.tsx for JSX)
- [ ] No other process using ports 3000/8000
- [ ] Database file exists or will be created
- [ ] Environment files present (.env if needed)
- [ ] You're in the correct directory

---

## 📝 Getting Help

If issues persist:

1. **Check the error message carefully**
2. **Look in this file for similar errors**
3. **Check the logs**:
   - Backend: Terminal running uvicorn
   - Frontend: Terminal running vite
   - Browser console: F12 in browser
4. **Search the error online**
5. **Check GitHub issues**

---

## 🐛 Known Issues

### Vite CJS Warning
**Issue:** "CJS build of Vite's Node API is deprecated"
**Impact:** Cosmetic only, doesn't affect functionality
**Status:** Can be ignored

### npm audit vulnerabilities
**Issue:** "2 moderate severity vulnerabilities"
**Impact:** Development dependencies only
**Fix:** Optional - `npm audit fix`

---

## 💡 Pro Tips

1. **Keep terminals open** - Don't close the terminal running servers
2. **Check both servers** - Backend AND frontend must be running
3. **Clear browser cache** - Sometimes needed after updates
4. **Use API docs** - http://localhost:8000/docs to test backend
5. **Check browser console** - F12 in browser for frontend errors

---

**Last Updated:** After fixing useAuth.tsx and email-validator issues

