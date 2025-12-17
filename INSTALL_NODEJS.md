# Install Node.js First

To run BOOKIT, you need Node.js installed on your system.

## Quick Install (Recommended)

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the LTS (Long Term Support) version
   - Choose the Windows Installer (.msi)

2. **Install:**
   - Run the installer
   - Accept the license agreement
   - Use default installation settings
   - **Important:** Check the box "Add to PATH" if it's available

3. **Verify Installation:**
   - Close and reopen your terminal/PowerShell
   - Run: `node --version`
   - Run: `npm --version`
   - Both should show version numbers

4. **After Installation:**
   - Come back here and we'll continue with the setup
   - Or run the setup script: `.\setup.ps1`

## Alternative: Using Chocolatey (if installed)

If you have Chocolatey package manager:
```powershell
choco install nodejs-lts
```

## Alternative: Using Winget (Windows 10/11)

```powershell
winget install OpenJS.NodeJS.LTS
```

---

**Once Node.js is installed, return and we can proceed with:**
- Installing project dependencies
- Setting up the database
- Running the application



