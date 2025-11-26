# FreeSurfer Installation Quick-Start Checklist

**Date**: November 26, 2025  
**For**: Ashwika Iyer  
**Project**: AIIMS MRI Longitudinal Analysis

---

## ✅ Your System is Ready!

| Check | Status | Details |
|-------|--------|---------|
| Processor | ✅ | Apple Silicon (arm64) - Compatible |
| macOS Version | ✅ | macOS 15.7.1 (Sequoia) - Supported |
| RAM | ⚠️ | 16 GB - Minimum met (recommend FreeSurfer 7.x) |
| Storage | ✅ | 60 GB Available - More than enough! |
| XQuartz | ❌ | **ACTION NEEDED** |

---

## 📋 Installation Checklist

Follow these steps in order:

### Pre-Installation (15 minutes)
- [ ] **1. Install XQuartz**
  - [ ] Download from [https://www.xquartz.org](https://www.xquartz.org)
  - [ ] Install the `.dmg` file
  - [ ] **Restart your Mac** (important!)
  - [ ] Test: Open Terminal and run `xclock`

- [ ] **2. Register for FreeSurfer License**
  - [ ] Visit [https://surfer.nmr.mgh.harvard.edu/registration.html](https://surfer.nmr.mgh.harvard.edu/registration.html)
  - [ ] Fill out registration form
  - [ ] Check email for `license.txt` file
  - [ ] Save `license.txt` in Downloads folder

### Download FreeSurfer (10 minutes)
- [ ] **3. Download FreeSurfer**
  - [ ] Visit [https://surfer.nmr.mgh.harvard.edu/fswiki/DownloadAndInstall](https://surfer.nmr.mgh.harvard.edu/fswiki/DownloadAndInstall)
  - [ ] **Recommended**: Download `freesurfer-darwin_arm64-7.4.1.pkg` (for your 16GB RAM)
  - [ ] Alternative: Download `freesurfer-darwin_arm64-8.0.0.pkg` (if you want latest)

### Installation (15 minutes)
- [ ] **4. Install FreeSurfer**
  - [ ] Right-click the `.pkg` file → "Open With" → "Installer"
  - [ ] If security warning appears:
    - [ ] Go to System Settings → Privacy & Security
    - [ ] Click "Open Anyway"
  - [ ] Follow installation wizard
  - [ ] Enter your password when prompted
  - [ ] Wait for installation to complete

- [ ] **5. Copy License File**
  ```bash
  sudo cp ~/Downloads/license.txt /Applications/freesurfer/license.txt
  ```

### Configuration (5 minutes)
- [ ] **6. Set Up Environment Variables**
  
  Since you're using Zsh, run these commands:
  
  ```bash
  # Add FreeSurfer setup to your shell config
  echo '# FreeSurfer Setup' >> ~/.zshrc
  echo 'export FREESURFER_HOME=/Applications/freesurfer' >> ~/.zshrc
  echo 'source $FREESURFER_HOME/SetUpFreeSurfer.sh' >> ~/.zshrc
  
  # Reload your shell configuration
  source ~/.zshrc
  ```

### Verification (5 minutes)
- [ ] **7. Test Installation**
  
  Run these commands to verify:
  
  ```bash
  # Check FreeSurfer version
  freesurfer --version
  
  # Check recon-all command
  which recon-all
  
  # View help (should display without errors)
  recon-all -help
  ```

### Completion
- [ ] **8. Notify Your Supervisor**
  - [ ] Send message to Dr. Kishor Kumar Tarafdar
  - [ ] Confirm installation is complete
  - [ ] Request meeting to discuss next steps

---

## 🎯 Quick Commands for macOS Terminal

Copy and paste these commands as you go through the installation:

### Step 6: Environment Setup (All-in-One)
```bash
# This will set up FreeSurfer in your shell configuration
cat >> ~/.zshrc << 'EOF'

# FreeSurfer Setup
export FREESURFER_HOME=/Applications/freesurfer
source $FREESURFER_HOME/SetUpFreeSurfer.sh
EOF

source ~/.zshrc
```

### Step 7: Verification
```bash
# Run all verification commands
echo "=== FreeSurfer Version ===" && freesurfer --version
echo "=== recon-all Location ===" && which recon-all
echo "=== Testing recon-all ===" && recon-all -help | head -20
```

---

## 📚 After Installation

Once installed, familiarize yourself with these key commands:

### Volume Extraction Commands
```bash
# Process a single subject
recon-all -subjid subject001 -i /path/to/mri.nii -all

# Extract volume statistics (what you'll need for your analysis)
asegstats2table --subjects subject001 --tablefile volumes.txt

# View results in Freeview
freeview -v /path/to/subject/mri/brain.mgz
```

### Your Specific Analysis Tasks
You'll be computing these volumes:
- 🧠 **Brain** volumes
- 💧 **CSF** (Cerebrospinal Fluid) volumes  
- 🔘 **GM** (Gray Matter) volumes
- ⚪ **WM** (White Matter) volumes
- 🔴 **Lesion** volumes

---

## 📖 Learning Resources

Before your meeting with Dr. Tarafdar, review:

1. **FreeSurfer Beginner's Guide**: [https://surfer.nmr.mgh.harvard.edu/fswiki/FreeSurferBeginnersGuide](https://surfer.nmr.mgh.harvard.edu/fswiki/FreeSurferBeginnersGuide)

2. **Longitudinal Processing Tutorial**: [https://surfer.nmr.mgh.harvard.edu/fswiki/LongitudinalProcessing](https://surfer.nmr.mgh.harvard.edu/fswiki/LongitudinalProcessing)

3. **Volume Statistics**: [https://surfer.nmr.mgh.harvard.edu/fswiki/Asegstats2table](https://surfer.nmr.mgh.harvard.edu/fswiki/Asegstats2table)

---

## ⏰ Estimated Time

| Phase | Time |
|-------|------|
| Pre-Installation | 15 min |
| Download | 10 min |
| Installation | 15 min |
| Configuration | 5 min |
| Verification | 5 min |
| **Total** | **~50 minutes** |

---

## 🆘 Troubleshooting

### If `recon-all: command not found`
```bash
# Manually source FreeSurfer
source /Applications/freesurfer/SetUpFreeSurfer.sh

# Then verify
which recon-all
```

### If license error appears
```bash
# Check if license file exists and is readable
ls -la /Applications/freesurfer/license.txt

# If not found, copy it again
sudo cp ~/Downloads/license.txt /Applications/freesurfer/license.txt
```

### If XQuartz display issues
```bash
# Restart XQuartz
killall XQuartz
open -a XQuartz

# Then try Freeview again
```

---

## 📞 Next Steps After Installation

1. ✅ Complete this checklist
2. 📧 Email Dr. Kishor Kumar Tarafdar with installation confirmation
3. 📅 Schedule meeting to discuss:
   - AIIMS MRI data access
   - Longitudinal analysis workflow
   - Expected timeline
   - Benchmark comparison methodology

---

**Good luck! You've got this! 🚀**

Need help? Refer to:
- [FreeSurfer_Installation_Guide.md](file:///Users/ashwikaiyer/Downloads/nftmarketplace/FreeSurfer_Installation_Guide.md) - Detailed guide
- [System_Requirements_Check.md](file:///Users/ashwikaiyer/Downloads/nftmarketplace/System_Requirements_Check.md) - Your system specs
