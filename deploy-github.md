# 🚀 GitHub Pages Deployment

## Adımlar:

1. **GitHub Repository Oluşturun**
   ```bash
   git init
   git add .
   git commit -m "LocalExp v2.0 - Production Ready"
   git branch -M main
   git remote add origin https://github.com/USERNAME/localexp.git
   git push -u origin main
   ```

2. **GitHub Pages Aktif Edin**
   - Repository → Settings → Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Save

3. **Custom Domain (Opsiyonel)**
   - Domain provider'da CNAME record ekleyin
   - GitHub Pages'de custom domain ayarlayın

## URL: https://USERNAME.github.io/localexp/

## Not: Backend için ayrı hosting gerekli (Heroku, Railway, vb.)