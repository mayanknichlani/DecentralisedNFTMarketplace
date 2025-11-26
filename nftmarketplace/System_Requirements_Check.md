# System Requirements Check for FreeSurfer

**Date**: November 26, 2025

---

## Your System Specifications

| Component | Your System | FreeSurfer Requirement | Status |
|-----------|-------------|----------------------|--------|
| **Processor** | Apple Silicon (arm64) | Intel or M1/M2/M3/M4 | ✅ **Compatible** |
| **macOS Version** | 15.7.1 (Sequoia) | macOS 12.x or newer | ✅ **Compatible** |
| **RAM** | 16 GB | 32GB+ recommended (16GB minimum) | ⚠️ **Meets minimum** |
| **XQuartz** | Not installed | Required | ❌ **Needs installation** |
| **Storage** | Unknown | 16-19GB for FreeSurfer | ℹ️ **Check available space** |

---

## Summary

### ✅ Good News:
- Your Mac has **Apple Silicon (arm64)** processor - fully supported by FreeSurfer 8.x
- Your macOS version **15.7.1 (Sequoia)** is supported
- You meet the minimum RAM requirement (16GB)

### ⚠️ Important Notes:
- **RAM**: You have 16GB which meets the minimum requirement. However, FreeSurfer 8.x recommends 32GB+ for optimal performance, especially for `recon-all` processing
  - **Workaround**: Consider using **FreeSurfer 7.x** instead of 8.x if you experience memory issues
  - Close unnecessary applications when running FreeSurfer
  
### ❌ Action Required:
1. **Install XQuartz** (mandatory) - See Step 1 in the installation guide
2. **Check available storage**: You need ~20GB free space
   ```bash
   df -h ~
   ```

---

## FreeSurfer Version Recommendation

Given your 16GB RAM:

| Version | RAM Requirement | Recommendation |
|---------|----------------|-----------------|
| **FreeSurfer 8.x** | 32GB+ recommended | ⚠️ May work but could be slow |
| **FreeSurfer 7.x** | 16GB+ recommended | ✅ **Better choice for your system** |

**Suggestion**: Start with **FreeSurfer 7.x** to ensure smooth operation, especially for longitudinal analysis.

---

## Download Links

### For FreeSurfer 7.x (Recommended for your 16GB RAM):
Visit: [https://surfer.nmr.mgh.harvard.edu/fswiki/DownloadAndInstall](https://surfer.nmr.mgh.harvard.edu/fswiki/DownloadAndInstall)

Select: `freesurfer-darwin_arm64-7.4.1.pkg` (or latest 7.x version)

### For FreeSurfer 8.x (If you want latest features):
Select: `freesurfer-darwin_arm64-8.0.0.pkg`

---

## Next Steps

1. ✅ Review the [FreeSurfer Installation Guide](file:///Users/ashwikaiyer/Downloads/nftmarketplace/FreeSurfer_Installation_Guide.md)
2. ⬇️ Download and install **XQuartz** from [https://www.xquartz.org](https://www.xquartz.org)
3. 📝 Register and obtain your **license.txt** file
4. ⬇️ Download **FreeSurfer 7.x** (arm64 version)
5. 📦 Install FreeSurfer following the guide
6. ⚙️ Configure environment variables
7. ✅ Test installation
8. 📧 Notify Dr. Kishor Kumar Tarafdar

---

**Estimated Installation Time**: 30-45 minutes
