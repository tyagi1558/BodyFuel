# BodyFuel Gym - Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Images
Before running the project, you need to add images to the `public/assets/` directories. See `public/assets/README.md` for the complete list of required images.

**Minimum required images to run:**
- `public/assets/logo/bodyfuel-logo.webp` - Main logo
- `public/assets/hero/hero-main.webp` - Homepage hero image

### 3. Run Development Server
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

The production build will be in the `dist/` folder.

## 📝 Important Notes

1. **Images**: The site references many images. Add placeholder images or actual photos to avoid broken image links.

2. **Contact Information**: Update contact details in `src/utils/constants.js`:
   - Address
   - Phone number
   - Email
   - Social media links
   - Map coordinates

3. **SEO**: SEO data is configured in `src/utils/seo.js`. Update URLs and descriptions as needed.

4. **Deployment**: 
   - Deploy to Vercel: Connect your repo and deploy
   - Deploy to Netlify: Connect your repo and set build command to `npm run build`

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Content**: Update data files in `src/data/` directory
- **Styling**: All styles use TailwindCSS utility classes

## ✅ Checklist Before Launch

- [ ] Add all required images
- [ ] Update contact information
- [ ] Update SEO meta tags
- [ ] Test all pages and links
- [ ] Test responsive design on mobile/tablet
- [ ] Verify form submissions work
- [ ] Update social media links
- [ ] Test on different browsers

## 🐛 Troubleshooting

**Images not showing?**
- Check image paths match the file structure
- Ensure images are in WebP format
- Verify file names match exactly (case-sensitive)

**Build errors?**
- Run `npm install` again
- Clear `node_modules` and reinstall
- Check for any console errors

**Styling issues?**
- Ensure TailwindCSS is properly configured
- Check `tailwind.config.js` and `postcss.config.js`

---

Happy coding! 🎉

