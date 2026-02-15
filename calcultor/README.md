# 🧮 Free Online Calculators Website

एक Complete Calculator Website जिसमें 30+ Calculators हैं - EMI, GST, Age, BMI, Percentage और बहुत कुछ!

## 🌟 Features

- ✅ 30+ Working Calculators
- 📱 Fully Responsive Design
- 🎨 Modern & Minimalist UI
- ⚡ Fast & Lightweight
- 🔍 Search Functionality
- 🌐 Hindi & English Support
- 🎯 SEO Optimized

## 📋 Available Calculators

### Financial (वित्तीय)
- EMI Calculator
- GST Calculator
- SIP Calculator
- Interest Calculator
- Discount Calculator
- Loan Calculator
- Salary Calculator
- Income Tax Calculator
- TDS Calculator

### Health & Fitness (स्वास्थ्य)
- BMI Calculator
- Calorie Calculator
- BMR Calculator
- Body Fat Calculator

### Math (गणित)
- Percentage Calculator
- Basic Calculator
- Scientific Calculator
- Square Root Calculator
- Average Calculator
- Fraction Calculator

### Date & Time (तारीख और समय)
- Age Calculator
- Date Calculator
- Time Calculator

### Conversions (रूपांतरण)
- Unit Converter
- Temperature Converter
- Currency Converter

### Others (अन्य)
- Fuel Calculator
- Tip Calculator
- Electricity Calculator
- Grade Calculator
- और भी बहुत कुछ...

## 🚀 GitHub Pages पर Deploy कैसे करें?

### Step 1: GitHub Repository बनाएं

1. GitHub पर लॉगिन करें
2. New Repository बनाएं (नाम: `calculator-website` या कोई भी)
3. Public रखें

### Step 2: Files Upload करें

**Option A: GitHub Web Interface से**

1. Repository खोलें
2. "Add file" > "Upload files" पर क्लिक करें
3. सभी files को drag & drop करें:
   - `index.html`
   - `style.css`
   - `script.js`
   - `calculators/` folder (सभी calculator files के साथ)
4. "Commit changes" पर क्लिक करें

**Option B: Git Command Line से**

```bash
# अपने computer पर
cd calculator-website
git init
git add .
git commit -m "Initial commit: Calculator website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/calculator-website.git
git push -u origin main
```

### Step 3: GitHub Pages Enable करें

1. Repository Settings में जाएं
2. बाएं sidebar में "Pages" पर क्लिक करें
3. "Source" में "Deploy from a branch" चुनें
4. "Branch" में "main" चुनें और "/" (root) select करें
5. "Save" पर क्लिक करें

⏳ 2-3 मिनट में आपकी website live हो जाएगी!

🌐 Website URL: `https://YOUR-USERNAME.github.io/calculator-website/`

## 🔗 Blogger से Connect कैसे करें?

### Method 1: iFrame से (सबसे आसान)

1. Blogger Dashboard खोलें
2. New Page/Post बनाएं
3. HTML View में switch करें
4. यह code paste करें:

```html
<iframe src="https://YOUR-USERNAME.github.io/calculator-website/" 
        width="100%" 
        height="800px" 
        frameborder="0">
</iframe>
```

### Method 2: Direct Link से

Blogger post में simply link add करें:
```html
<a href="https://YOUR-USERNAME.github.io/calculator-website/" target="_blank">
    सभी Calculators देखें
</a>
```

### Method 3: Individual Calculator को Embed करें

किसी specific calculator को embed करने के लिए:

```html
<iframe src="https://YOUR-USERNAME.github.io/calculator-website/calculators/emi-calculator.html" 
        width="100%" 
        height="600px" 
        frameborder="0">
</iframe>
```

## 📁 File Structure

```
calculator-website/
│
├── index.html              # Homepage
├── style.css               # All CSS styles
├── script.js               # JavaScript functions
│
└── calculators/            # All calculator files
    ├── emi-calculator.html
    ├── gst-calculator.html
    ├── age-calculator.html
    ├── bmi-calculator.html
    ├── percentage-calculator.html
    └── ... (25+ more)
```

## 🎨 Customization

### Colors बदलें

`style.css` में `:root` section को edit करें:

```css
:root {
    --primary-color: #4F46E5;      /* मुख्य रंग */
    --secondary-color: #10B981;    /* दूसरा रंग */
    --background: #F9FAFB;         /* Background */
}
```

### Logo/Title बदलें

`index.html` में header section को edit करें:

```html
<h1>🧮 Free Online Calculators</h1>
<p class="tagline">आपका custom tagline यहां</p>
```

### Calculator जोड़ें

1. `calculators/` folder में नई HTML file बनाएं
2. Existing calculator को copy करें
3. Logic को अपने हिसाब से modify करें
4. `index.html` में card add करें

## 💡 Tips

1. **Fast Loading**: सभी files छोटी हैं, कोई external dependency नहीं
2. **Mobile Friendly**: सभी devices पर perfectly काम करता है
3. **SEO**: हर calculator के लिए proper meta tags हैं
4. **No Server Needed**: Pure HTML/CSS/JS - कहीं भी host करें

## 🔧 Technical Details

- **Framework**: Vanilla JavaScript (No jQuery/React)
- **CSS**: Pure CSS with CSS Variables
- **Responsive**: Mobile-first approach
- **Browser Support**: All modern browsers
- **File Size**: < 500KB total

## 📞 Support

अगर कोई problem हो तो:
1. GitHub Repository पर issue create करें
2. Code को locally test करें
3. Browser console में errors check करें

## 📝 License

Free to use for personal and commercial projects!

## 🙏 Credits

Made with ❤️ for easy calculations

---

### Quick Start Checklist ✅

- [ ] GitHub account बनाया
- [ ] Repository बनाई
- [ ] Files upload किए
- [ ] GitHub Pages enable किया
- [ ] Website live है
- [ ] Blogger से connect किया

**Happy Calculating! 🎉**
