# shabeer.online Design Tokens
# Extracted from https://www.shabeer.online/styles.css on 2026-04-20
# These values are the single source of truth for the app's visual identity.
# The app at app.shabeer.online must be visually indistinguishable from shabeer.online.

## Typography

Font Display: Fraunces (serif) — used for h1, h2, h3, wordmark
Font Body: Plus Jakarta Sans (sans-serif) — used for body, nav, paragraphs
Font Display Weights: 500, 600, 700
Font Body Weights: 400, 500, 600
Google Fonts URL: https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap

## Colors

Color Background: #0a1628 (CSS var: --color-navy)
Color Surface/Card: rgba(255, 255, 255, 0.04) (CSS var: --card)
Color Accent (Gold): #c9a84c (CSS var: --color-gold)
Color Text Primary: #ffffff (CSS var: --color-white)
Color Text Muted: #8a9bbe (CSS var: --color-muted)
Color Border: rgba(201, 168, 76, 0.18) (CSS var: --border)
Color Light: #f4f4f4 (CSS var: --color-light)

## Body Background
Gradient: radial-gradient(900px 520px at 15% 10%, rgba(201,168,76,0.12), transparent 60%),
          radial-gradient(900px 520px at 85% 20%, rgba(255,255,255,0.06), transparent 60%),
          #0a1628

## Spacing & Shape

Border Radius Cards: 1.15rem (CSS var: --radius)
Border Radius Buttons: 999px (pill shape)
Box Shadow: 0 22px 55px rgba(0,0,0,0.35) (CSS var: --shadow)
Box Shadow Soft: 0 14px 35px rgba(0,0,0,0.28) (CSS var: --shadow-soft)
Container Max Width: min(1160px, 92vw)

## Navbar

Navbar Height: ~64px (padding: 1.1rem 4vw top/bottom)
Navbar Sticky: yes, top:0, z-index:20
Navbar Background (scrolled): rgba(10,22,40,0.92) + backdrop-filter: blur(12px)
Navbar Border Bottom (scrolled): 1px solid rgba(201,168,76,0.12)
Wordmark Font: Fraunces, weight 700, size 1.2rem, color #c9a84c
Nav Link Color: rgba(255,255,255,0.86)
Nav Link Size: 0.95rem
Nav Link Hover: gold underline (2px solid #c9a84c)
CTA Button ("Launch App"): gold background (#c9a84c), navy text (#0a1628), pill border-radius

## Buttons

Button Base: border-radius 999px, padding 0.9rem 1.25rem, font-weight 600
Button Gold: background #c9a84c, color rgba(10,22,40,0.98), box-shadow 0 14px 30px rgba(201,168,76,0.22)
Button Ghost: background transparent, color rgba(255,255,255,0.92), border rgba(201,168,76,0.5)
Button Hover: translateY(-2px)

## Eyebrow / Label Text

Eyebrow: text-transform uppercase, letter-spacing 0.18em, font-size 0.72rem, color rgba(201,168,76,0.95)
