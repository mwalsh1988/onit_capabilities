# ONIT Pitch Site - GitHub Upload Package

Upload the contents of this folder to the root of your GitHub repository.

Required files/folders:
- index.html
- lovb.html
- non-collegiate.html
- styles.css
- script.js
- CNAME
- assets/

The CNAME file is already set to:
about.onitathlete.com

After uploading:
1. In GitHub, open the repository.
2. Go to Settings > Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select branch: main.
5. Select folder: /root.
6. Set Custom domain to: about.onitathlete.com.
7. Save.
8. Once GitHub allows it, enable Enforce HTTPS.

Ask your website/DNS admin to create this DNS record:
Type: CNAME
Host: about
Target: YOUR-GITHUB-USERNAME.github.io

After publishing, LOVB will be available at:
https://about.onitathlete.com/lovb.html
