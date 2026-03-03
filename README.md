# BZ Instal - Onepage Web

Moderní, minimalistický a přehledný onepage web pro instalatérskou firmu BZ Instal.

## Funkce

- ✨ **Moderní design** - Čistý, profesionální a responzivní
- 📱 **Mobilní responsive** - Funguje na všech zařízeních (mobile-first)
- ⚡ **Rychlý** - Bez zbytečných knihoven, čisté HTML+CSS
- 🎯 **Přehledný** - Jednoduchá navigace, logické sekce
- 🔄 **Sticky navigace** - Menu zůstane viditelné při scrollování
- ✉️ **Kontaktní formulář** - Funkční formulář s Formspree

## Sekce

1. **Hero** - Úvodní sekce s CTA tlačítky
2. **O nás** - Informace o firmě a její silné stránky
3. **Služby** - 6 karet s popisem služeb
4. **Proč si vybrat nás** - 4 hlavní výhody
5. **Kontakt** - Kontaktní informace a formulář
6. **Footer** - Copyright a informace

## Návod na nasazení

### GitHub Pages

```bash
# 1. Stáhněte soubory
git clone <адрес-репозиториума>

# 2. Nahrajte na GitHub
git push

# 3. V GitHub Projects jděte na:
# Settings > Pages > Source: main branch

# Stránka bude dostupná na:
# https://username.github.io/BZinstal/
```

### Vlastní server

```bash
# Spusťte Python server
python -m http.server 8000

# Navštivte
# http://localhost:8000
```

## Konfigurace formuláře

Formulář je v soudubě nakonfigurován na **Formspree** (ID: `xdkgpvlz`).

### Změna formuláře na váš email:

1. Jděte na [https://formspree.io](https://formspree.io)
2. Zaregistrujte se a vytvořte nový formulář
3. Zkopírujte ID z adresy (formspree.io/f/YOUR_ID)
4. V souboru `index.html` vyhledejte řádek:
   ```javascript
   fetch('https://formspree.io/f/xdkgpvlz', {
   ```
5. Nahraďte `xdkgpvlz` vaším ID

## Barvy a design

- **Primární barva**: `#0066cc` (modrá)
- **Pozadí**: Bílé a světle šedé (`#f8f9fa`)
- **Text**: Tmavě šedý (`#333, #555`)
- **Font**: Inter (Google Fonts)

## Ikony

Web používá **Font Awesome 6.4.0** pro ikony.

Všechny ikony jsou dostupné na: [https://fontawesome.com/icons](https://fontawesome.com/icons)

## Struktura souborů

```
BZinstal/
├── index.html          # Hlavní stránka (vše je vloženo zde)
├── 404.html            # Chybová stránka (pro GitHub Pages)
├── img/                # Obrázky
│   └── favicon.ico
├── css/                # CSS (pro případné oddělení)
├── js/                 # JavaScript (pro případné oddělení)
└── lib/                # Další knihovny
```

## Jak upravit obsah

Otevřete soubor `index.html` v textovém editoru a upravte:

- **Telefon**: Vyhledejte `+421 903 258 469`
- **Email**: Vyhledejte `info@bzinstal.sk`
- **Adresa**: Vyhledejte `Záhradná 2002/10`
- **Texty**: Vyhledejte příslušné sekce (O nás, Služby, atd.)

## Browser kompatibilita

- ✅ Chrome (poslední verze)
- ✅ Firefox (poslední verze)
- ✅ Safari (poslední verze)
- ✅ Edge (poslední verze)
- ✅ Staré verze browserů (bez CSS grid - ale stránka je stále čitelná)

## Optimalizace

- Minimální JavaScript (pouze pro mobilní menu a formulář)
- CSS je vložen přímo v HTML (lepší performance)
- Žádné blikající animace, pouze jemné přechody
- Responsive design od 320px (mobil) až do 1920px+ (desktop)

## Autor

Vytvořeno pro firmu BZ Instal - profesionální instalatérské práce.

---

**Ver. 1.0** | 2026
