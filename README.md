# 🔐 Password Strength Analyser
A sleek, real-time password strength analyser built with vanilla HTML, CSS, and JavaScript. Analyses passwords entirely in the browser — nothing is ever sent to a server.
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
---
## ✨ Features
|
 Feature 
|
 Description 
|
|
---------
|
-------------
|
|
**
Real-time analysis
**
|
 Strength updates instantly as you type 
|
|
**
Strength meter
**
|
 Animated colour-coded bar from 
*
Very Weak
*
 → 
*
Excellent
*
|
|
**
Score (0–100)
**
|
 Composite score based on length, diversity, entropy & penalties 
|
|
**
Entropy calculation
**
|
 Shannon entropy in bits based on character pool size 
|
|
**
Crack time estimate
**
|
 Brute-force estimate at 10 billion guesses/sec 
|
|
**
Criteria checklist
**
|
 Tracks uppercase, lowercase, digits, special chars, length & repeats 
|
|
**
Smart tips
**
|
 Context-aware suggestions to improve your password 
|
|
**
Common password detection
**
|
 Flags the top 50 most commonly used passwords 
|
|
**
Toggle visibility
**
|
 Eye button to show/hide the password 
|
|
**
100% local
**
|
 Zero network requests — everything runs in your browser 
|
---
## 🚀 Getting Started
### Prerequisites
None — just a modern web browser.
### Run Locally
1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/password-strength-analyser.git
   cd password-strength-analyser
   ```
2. **Open in browser**
   ```bash
   # macOS
   open index.html
   # Windows
   start index.html
   # Linux
   xdg-open index.html
   ```
   Or simply double-click `index.html`.
---
## 📁 Project Structure
```
password-strength-analyser/
├── index.html   # Page structure & layout
├── index.css    # Styles, animations & dark theme
├── app.js       # Analysis logic, scoring & rendering
└── README.md    # You are here
```
---
## 🧮 How Scoring Works
The score (0–100) is calculated from four factors:
|
 Factor 
|
 Max Points 
|
 Details 
|
|
--------
|
-----------
|
---------
|
|
**
Length
**
|
 30 
|
 +2.5 per character (capped at 30) 
|
|
**
Character diversity
**
|
 25 
|
 +6.25 per type (upper, lower, digit, special) 
|
|
**
Entropy bonus
**
|
 25 
|
 Based on 
`length × log₂(pool_size)`
|
|
**
Length bonus
**
|
 15 
|
 +8 for 12+ chars, +7 more for 16+ chars 
|
### Penalties
|
 Penalty 
|
 Points 
|
|
---------
|
--------
|
|
 Common password detected 
|
 −40 
|
|
 3+ repeating characters 
|
 −10 
|
|
 Fewer than 6 characters 
|
 −15 
|
### Strength Levels
|
 Score 
|
 Label 
|
 Colour 
|
|
-------
|
-------
|
--------
|
|
 0–15 
|
 Very Weak 
|
 🔴 Red 
|
|
 16–35 
|
 Weak 
|
 🟠 Orange 
|
|
 36–55 
|
 Fair 
|
 🟡 Amber 
|
|
 56–75 
|
 Good 
|
 🟢 Green 
|
|
 76–90 
|
 Strong 
|
 🔵 Cyan 
|
|
 91–100 
|
 Excellent 
|
 🟣 Purple 
|
---
## 🔒 Privacy
Your password **never leaves your browser**. There are:
- No API calls
- No analytics
- No cookies
- No server-side processing
Everything runs 100% client-side in vanilla JavaScript.
---
## 🛠️ Deployment
Since this is a static site, you can deploy it anywhere:
- **Vercel**: `vercel --yes`
- **Netlify**: Drag & drop the folder at [app.netlify.com/drop](https://app.netlify.com/drop)
- **GitHub Pages**: Push to a repo and enable Pages in Settings
---
## 📄 License
This project is open source and available under the [MIT License](LICENSE)
