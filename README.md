# 📅 Interactive Wall Calendar Component

A polished, responsive **React-based wall calendar UI** inspired by a physical hanging calendar.  

## ✨ Features

### 🧩 Core Features
- 📆 **Wall Calendar Aesthetic**
  - Realistic layout with hero image + diagonal cut design
  - Month & year embedded inside a stylized blue section

- 📅 **Date Range Selection**
  - Select start and end dates
  - Highlights full range with smooth visual feedback

- 📝 **Notes Section**
  - Write and persist notes using `localStorage`
  - Styled like a real notepad

- 📱 **Responsive Design**
  - Desktop: side-by-side layout
  - Mobile: stacked layout with full usability

### 🎨 UI/UX Enhancements
- 🎬 **3D Page Flip Animation**
  - Smooth transition between months using Framer Motion
  - Mimics flipping a real calendar page

- 🎯 **Weekend Highlighting**
  - Saturday & Sunday styled distinctly

- 📍 **Today Indicator**
  - Current date highlighted for quick reference

- 🎭 **Interactive States**
  - Hover effects, tap animations, and smooth transitions

---

## 🛠 Tech Stack

- **React.js**
- **Framer Motion** (animations)
- **CSS3** (custom styling, clip-path)
- **LocalStorage** (data persistence)

---

## 🧠 Key Implementation Details

- Custom date logic using JavaScript `Date`
- Dynamic grid rendering for each month
- `clip-path` used for diagonal calendar design
- Range selection handled with state-based logic
- 3D flip animation using `rotateY` and perspective

