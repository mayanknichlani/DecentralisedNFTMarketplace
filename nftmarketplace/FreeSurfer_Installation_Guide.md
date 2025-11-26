# FreeSurfer Installation Guide for macOS
**Date**: November 26, 2025  
**Purpose**: Setting up FreeSurfer for longitudinal MRI analysis (brain, CSF, GM, WM, lesion volumes)

---

## 📋 Overview
FreeSurfer is an open-source neuroimaging toolkit for processing, analyzing, and visualizing human brain MRI images. You'll be using it to analyze AIIMS MRI volumes as benchmark validation for the mrilong/app pipeline.

---

## ✅ System Requirements

Before installation, verify your system meets these requirements:

| Component | Requirement |
|-----------|-------------|
| **macOS Version** | macOS 12.x (Monterey) or newer (13.x Ventura, 14.x Sonoma, 15.x Sequoia) |
| **RAM** | 32GB+ (minimum 16GB for FreeSurfer 7.x) |
| **Storage** | 16-19GB for FreeSurfer + ~300MB per processed subject |
| **Processor** | Intel (AVX/SSE support) or Apple Silicon (M1/M2/M3/M4) |
| **Graphics** | 3D graphics card recommended (16GB VRAM ideal) |

---

## 🚀 Installation Steps

### **Step 1: Install XQuartz** (Required)

XQuartz is needed for FreeSurfer's visualization tool (Freeview).

**Status**: ❌ **Not installed on your system**

**Installation:**
1. Visit [https://www.xquartz.org](https://www.xquartz.org)
2. Download the latest version (XQuartz 2.8.x or newer)
3. Open the downloaded `.dmg` file
4. Run the installer and follow the prompts
5. **Restart your Mac** after installation

**Verification:**
After restarting, open Terminal and run:
```bash
xclock
```
If a clock window appears, XQuartz is installed correctly.

---

### **Step 2: Obtain FreeSurfer License** (Free)

A free license key is required for FreeSurfer to function.

1. Visit the FreeSurfer registration page: [https://surfer.nmr.mgh.harvard.edu/registration.html](https://surfer.nmr.mgh.harvard.edu/registration.html)
2. Fill out the registration form
3. You'll receive a `license.txt` file via email
4. **Save this file** - you'll need it in Step 4

> [!IMPORTANT]
> Keep the `license.txt` file in a safe location. You'll copy it into the FreeSurfer installation directory.

---

### **Step 3: Download FreeSurfer**

1. Go to the download page: [https://surfer.nmr.mgh.harvard.edu/fswiki/DownloadAndInstall](https://surfer.nmr.mgh.harvard.edu/fswiki/DownloadAndInstall)

2. **Determine your Mac processor type:**
   ```bash
   uname -m
   ```
   - If output is `arm64` → You have Apple Silicon (M1/M2/M3/M4)
   - If output is `x86_64` → You have Intel processor

3. **Download the appropriate installer:**
   - **Apple Silicon Macs**: Download `freesurfer-darwin_arm64-8.x.x.pkg`
   - **Intel Macs**: Download `freesurfer-darwin_x86_64-8.x.x.pkg`

> [!TIP]
> FreeSurfer 8.0.0 is the latest stable release as of 2025.

---

### **Step 4: Install FreeSurfer**

1. Locate the downloaded `.pkg` file in your Downloads folder
2. Right-click the file and select **"Open With" → "Installer (default)"**
3. If you see a security warning:
   - Go to `Apple Menu → System Settings → Privacy & Security`
   - Scroll down to find the blocked installer
   - Click **"Open Anyway"**
4. Follow the installation wizard prompts
5. Enter your password when prompted
6. FreeSurfer will install to `/Applications/freesurfer`

---

### **Step 5: Copy License File**

Copy your `license.txt` file into the FreeSurfer installation directory:

```bash
# Replace /path/to/your/license.txt with the actual location
sudo cp /path/to/your/license.txt /Applications/freesurfer/license.txt
```

---

### **Step 6: Configure Environment Variables**

You need to set up FreeSurfer environment variables in your shell configuration.

**Check your shell:**
```bash
echo $SHELL
```

**For Zsh (default on modern macOS):**

1. Open your shell configuration file:
   ```bash
   nano ~/.zshrc
   ```

2. Add these lines at the end:
   ```bash
   # FreeSurfer Setup
   export FREESURFER_HOME=/Applications/freesurfer
   source $FREESURFER_HOME/SetUpFreeSurfer.sh
   ```

3. Save and exit (Ctrl+O, Enter, Ctrl+X)

4. Reload your configuration:
   ```bash
   source ~/.zshrc
   ```

**For Bash:**

1. Open your shell configuration file:
   ```bash
   nano ~/.bash_profile
   ```

2. Add the same lines as above

3. Save and reload:
   ```bash
   source ~/.bash_profile
   ```

---

### **Step 7: Verify Installation**

Test that FreeSurfer is properly installed:

```bash
# Check FreeSurfer version
freesurfer --version

# Or check if recon-all command is available
which recon-all
```

Expected output: Should show the FreeSurfer version or path to `recon-all`

---

## 🧪 Quick Test

Run a simple FreeSurfer command to verify everything works:

```bash
# This will show FreeSurfer help
recon-all -help
```

---

## 📊 Your Analysis Tasks

Once installed, you'll be performing longitudinal analysis to compute:
- ✅ Brain volumes
- ✅ CSF (Cerebrospinal Fluid) volumes
- ✅ GM (Gray Matter) volumes
- ✅ WM (White Matter) volumes
- ✅ Lesion volumes

### Key FreeSurfer Commands for Longitudinal Analysis:

```bash
# Basic processing of a single subject
recon-all -subjid <subject_name> -i <input_MRI.nii> -all

# Longitudinal processing (multiple timepoints)
recon-all -long <timepoint_id> <template_id> -all

# Extract volume statistics
asegstats2table --subjects <subject_list> --tablefile output.txt
```

---

## 🎓 Learning Resources

1. **FreeSurfer Wiki**: [https://surfer.nmr.mgh.harvard.edu/fswiki](https://surfer.nmr.mgh.harvard.edu/fswiki)
2. **FreeSurfer Course**: [https://freesurfer.net/fswiki/CourseDescription](https://freesurfer.net/fswiki/CourseDescription)
3. **Longitudinal Tutorial**: [https://surfer.nmr.mgh.harvard.edu/fswiki/LongitudinalProcessing](https://surfer.nmr.mgh.harvard.edu/fswiki/LongitudinalProcessing)

---

## 🆘 Troubleshooting

### Common Issues:

1. **"License file not found" error**
   - Ensure `license.txt` is in `/Applications/freesurfer/`
   - Check file permissions: `ls -la /Applications/freesurfer/license.txt`

2. **"Command not found: recon-all"**
   - Environment variables not loaded
   - Run: `source /Applications/freesurfer/SetUpFreeSurfer.sh`
   - Check your `~/.zshrc` or `~/.bash_profile`

3. **Display issues with Freeview**
   - Restart XQuartz
   - Ensure XQuartz is running before launching Freeview
   - Check Freeview preferences for display settings

4. **Insufficient memory errors**
   - FreeSurfer 8.x requires significant RAM
   - Close other applications
   - Consider using FreeSurfer 7.x if memory is limited

---

## ✉️ Next Steps

1. ✅ Complete the installation following steps 1-7 above
2. ✅ Test the installation with verification commands
3. ✅ Notify your supervisor (Dr. Kishor Kumar Tarafdar) once setup is complete
4. ✅ Schedule a meeting to discuss the longitudinal analysis workflow
5. ✅ Obtain the AIIMS MRI volumes for processing

---

## 📝 Notes

- Installation typically takes 30-45 minutes including downloads
- Processing a single MRI scan can take 8-20 hours depending on your system
- FreeSurfer outputs will serve as benchmarks for the mrilong/app pipeline validation

---

**Good luck with your installation and analysis! 🧠**
