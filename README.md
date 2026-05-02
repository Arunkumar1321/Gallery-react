# Dynamic Image Gallery 🖼️

A responsive image gallery built with React that dynamically renders images using component-based architecture and props.

## 🚀 Features

- Dynamic image rendering using `map()` function
- Reusable components with props
- Responsive layout for Desktop, Tablet, and Mobile
- Hover effects on image cards
- Clean data separation with a dedicated data file

## 🛠️ Tech Stack

- React.js
- CSS3 (Flexbox + Media Queries)
- HTML5

## 📁 Project Structure
src/
├── assets/
│   └── images/         # All image files
├── components/
│   ├── Data.js         # Image data and imports
│   ├── Gallery.js      # Grid layout component
│   ├── Image.js        # Individual card component
│   ├── Navbar.js       # Navigation bar component
│   └── Overlay.js      # Background overlay component
├── App.js
├── index.js
└── style.css
## 📱 Responsive Breakpoints

| Device  | Screen Size   | Cards per Row |
|---------|--------------|---------------|
| Desktop | above 1024px | 5 cards       |
| Tablet  | below 1024px | 3 cards       |
| Mobile  | below 481px  | 2 cards       |

## ⚙️ Installation and Setup

1. Clone the repository
```bash
   git clone https://github.com/yourusername/dynamic-image-gallery.git
```

2. Navigate to the project folder
```bash
   cd dynamic-image-gallery
```

3. Install dependencies
```bash
   npm install
```

4. Start the development server
```bash
   npm start
```

5. Open your browser and visit
