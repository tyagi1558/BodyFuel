# PowerShell script to download images from Unsplash
# Run with: .\scripts\download-images-powershell.ps1

$baseUrl = "https://images.unsplash.com"
$assetsPath = "public\assets"

# Image URLs mapping
$images = @{
    # Hero images
    "hero\hero-main.webp" = "photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
    "hero\about-hero.webp" = "photo-1540497077202-7c8a3999166f?w=1920&h=1080&fit=crop"
    "hero\programs-hero.webp" = "photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop"
    "hero\trainers-hero.webp" = "photo-1544367567-0f2fcb009e0b?w=1920&h=1080&fit=crop"
    "hero\membership-hero.webp" = "photo-1518611012118-696072aa579a?w=1920&h=1080&fit=crop"
    "hero\gallery-hero.webp" = "photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
    "hero\contact-hero.webp" = "photo-1540497077202-7c8a3999166f?w=1920&h=1080&fit=crop"
    
    # Trainers
    "trainers\trainer-ravi.webp" = "photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
    "trainers\trainer-priya.webp" = "photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop"
    "trainers\trainer-arjun.webp" = "photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
    "trainers\trainer-meera.webp" = "photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop"
    "trainers\trainer-vikram.webp" = "photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop"
    "trainers\trainer-ananya.webp" = "photo-1488426862026-3ee34a7d66df?w=400&h=500&fit=crop"
    
    # Programs
    "programs\strength-training.webp" = "photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop"
    "programs\hiit-cardio.webp" = "photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop"
    "programs\crossfit.webp" = "photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop"
    "programs\weight-loss.webp" = "photo-1518611012118-696072aa579a?w=600&h=400&fit=crop"
    "programs\personal-training.webp" = "photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop"
    "programs\yoga.webp" = "photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop"
    
    # Gallery
    "gallery\gallery-1.webp" = "photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop"
    "gallery\gallery-2.webp" = "photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    "gallery\gallery-3.webp" = "photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop"
    "gallery\gallery-4.webp" = "photo-1518611012118-696072aa579a?w=800&h=600&fit=crop"
    "gallery\gallery-5.webp" = "photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop"
    "gallery\gallery-6.webp" = "photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop"
    "gallery\gallery-7.webp" = "photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop"
    "gallery\gallery-8.webp" = "photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop"
    "gallery\gallery-9.webp" = "photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop"
    "gallery\gallery-10.webp" = "photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    "gallery\gallery-11.webp" = "photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop"
    "gallery\gallery-12.webp" = "photo-1518611012118-696072aa579a?w=800&h=600&fit=crop"
    "gallery\facility-1.webp" = "photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop"
    "gallery\facility-2.webp" = "photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    "gallery\facility-3.webp" = "photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop"
    "gallery\facility-4.webp" = "photo-1518611012118-696072aa579a?w=800&h=600&fit=crop"
    "gallery\facility-5.webp" = "photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop"
    "gallery\facility-6.webp" = "photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop"
    
    # Testimonials
    "testimonials\testimonial-1.webp" = "photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
    "testimonials\testimonial-2.webp" = "photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
    "testimonials\testimonial-3.webp" = "photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
    "testimonials\testimonial-4.webp" = "photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
    "testimonials\testimonial-5.webp" = "photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
    "testimonials\testimonial-6.webp" = "photo-1488426862026-3ee34a7d66df?w=200&h=200&fit=crop"
}

Write-Host "🚀 Starting image downloads from Unsplash..." -ForegroundColor Green
Write-Host ""

foreach ($item in $images.GetEnumerator()) {
    $filePath = Join-Path $assetsPath $item.Key
    $dir = Split-Path $filePath -Parent
    
    # Create directory if it doesn't exist
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    
    $url = "$baseUrl/$($item.Value)"
    
    try {
        Write-Host "Downloading: $($item.Key)" -ForegroundColor Yellow
        Invoke-WebRequest -Uri $url -OutFile $filePath -UseBasicParsing
        Write-Host "✅ Downloaded: $($item.Key)" -ForegroundColor Green
        Start-Sleep -Milliseconds 500  # Delay to avoid rate limiting
    }
    catch {
        Write-Host "❌ Error downloading $($item.Key): $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "✨ All images downloaded!" -ForegroundColor Green

