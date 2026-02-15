# ⚡ Quick Setup Guide - 5 मिनट में Live करें!

## 🎯 सबसे आसान तरीका (No Git Required)

### Step 1: Files Download करें ✅
आपके पास पहले से ही सभी files हैं इस folder में।

### Step 2: GitHub Account (2 मिनट)
1. https://github.com खोलें
2. "Sign up" पर क्लिक करें
3. Email, Password डालें
4. Email verify करें

### Step 3: Repository बनाएं (1 मिनट)
1. GitHub में login करें
2. ऊपर दाएं में `+` icon → "New repository"
3. Name: `calculator-website`
4. **Public** select करें
5. "Create repository" बटन पर क्लिक करें

### Step 4: Files Upload करें (2 मिनट)
1. "uploading an existing file" link पर क्लिक करें
2. सभी files को drag करके drop करें:
   - index.html
   - style.css
   - script.js
   - calculators folder (सभी files के साथ)
   - README.md
3. "Commit changes" पर क्लिक करें

### Step 5: GitHub Pages Enable करें (1 मिनट)
1. Repository में "Settings" tab पर जाएं
2. Left sidebar में "Pages" पर क्लिक करें
3. Source: "Deploy from a branch"
4. Branch: "main" select करें
5. "Save" पर क्लिक करें

⏰ **2-3 मिनट wait करें...**

✅ Green box में आपकी website का link मिलेगा:
```
https://YOUR-USERNAME.github.io/calculator-website/
```

---

## 🌐 Blogger में Add करना (Bonus)

### सबसे आसान तरीका:

1. Blogger में New Page/Post बनाएं
2. HTML mode में switch करें
3. यह code paste करें:

```html
<iframe src="https://YOUR-USERNAME.github.io/calculator-website/" 
        width="100%" 
        height="800px" 
        frameborder="0">
</iframe>
```

4. Publish करें!

---

## 🎨 Color बदलना है?

`style.css` file खोलें, सबसे ऊपर:

```css
:root {
    --primary-color: #4F46E5;    /* यह color बदलें */
    --secondary-color: #10B981;  /* यह color बदलें */
}
```

---

## ❓ Problems?

### Website 404 दिखा रहा है?
- 5-10 मिनट wait करें
- Check करें: `index.html` root folder में है या नहीं

### Calculators काम नहीं कर रहे?
- Browser में F12 press करें
- Errors देखें
- Cache clear करें: Ctrl + F5

---

## 📞 Need Help?

विस्तृत जानकारी के लिए देखें:
- `DEPLOYMENT-GUIDE.md` - Complete guide
- `README.md` - Full documentation

---

**🎉 बस! आपकी website तैयार है!**

Website URL: `https://YOUR-USERNAME.github.io/calculator-website/`

Share करें और enjoy करें! 🚀
