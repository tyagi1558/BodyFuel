// Script to download free fitness images from Unsplash
// Run with: node scripts/download-images.js

const https = require('https');
const fs = require('fs');
const path = require('path');

// Free image URLs from Unsplash (you can replace these with actual URLs)
const imageUrls = {
  // Hero images
  'hero/hero-main.webp': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop',
  'hero/about-hero.webp': 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&h=1080&fit=crop',
  'hero/programs-hero.webp': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop',
  'hero/trainers-hero.webp': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&h=1080&fit=crop',
  'hero/membership-hero.webp': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1920&h=1080&fit=crop',
  'hero/gallery-hero.webp': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop',
  'hero/contact-hero.webp': 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&h=1080&fit=crop',
  
  // Trainers
  'trainers/trainer-ravi.webp': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop',
  'trainers/trainer-priya.webp': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
  'trainers/trainer-arjun.webp': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
  'trainers/trainer-meera.webp': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop',
  'trainers/trainer-vikram.webp': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
  'trainers/trainer-ananya.webp': 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=500&fit=crop',
  
  // Programs
  'programs/strength-training.webp': 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop',
  'programs/hiit-cardio.webp': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
  'programs/crossfit.webp': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop',
  'programs/weight-loss.webp': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop',
  'programs/personal-training.webp': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop',
  'programs/yoga.webp': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
  
  // Gallery
  'gallery/gallery-1.webp': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
  'gallery/gallery-2.webp': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  'gallery/gallery-3.webp': 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop',
  'gallery/gallery-4.webp': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
  'gallery/gallery-5.webp': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
  'gallery/gallery-6.webp': 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop',
  'gallery/gallery-7.webp': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
  'gallery/gallery-8.webp': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
  'gallery/gallery-9.webp': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
  'gallery/gallery-10.webp': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  'gallery/gallery-11.webp': 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop',
  'gallery/gallery-12.webp': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
  'gallery/facility-1.webp': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
  'gallery/facility-2.webp': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  'gallery/facility-3.webp': 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop',
  'gallery/facility-4.webp': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
  'gallery/facility-5.webp': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
  'gallery/facility-6.webp': 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop',
  
  // Testimonials
  'testimonials/testimonial-1.webp': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  'testimonials/testimonial-2.webp': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  'testimonials/testimonial-3.webp': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
  'testimonials/testimonial-4.webp': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
  'testimonials/testimonial-5.webp': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  'testimonials/testimonial-6.webp': 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200&h=200&fit=crop',
  
  // Logo
  'logo/bodyfuel-logo.webp': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&h=60&fit=crop',
  'logo/bodyfuel-og.webp': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=630&fit=crop'
};

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        // Handle redirect
        return downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`✅ Downloaded: ${filepath}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      console.error(`❌ Error downloading ${filepath}:`, err.message);
      reject(err);
    });
  });
}

async function downloadAllImages() {
  const baseDir = path.join(__dirname, '..', 'public', 'assets');
  
  console.log('🚀 Starting image downloads from Unsplash...\n');
  
  for (const [relativePath, url] of Object.entries(imageUrls)) {
    const filepath = path.join(baseDir, relativePath);
    const dir = path.dirname(filepath);
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    try {
      await downloadImage(url, filepath);
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`Failed to download ${relativePath}`);
    }
  }
  
  console.log('\n✨ All images downloaded!');
}

downloadAllImages().catch(console.error);

