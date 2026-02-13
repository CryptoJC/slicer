# Pixel Slicer App

A mobile-friendly React application that generates random colored pixel images, slices them into pieces, and reassembles them with spacing between each slice.

## Features

- 🎨 Generates 2000x1000px images filled with random colored pixels
- ✂️ Automatically slices the image into 10 vertical pieces (200px each)
- 📏 Reassembles with 10px spacing between each piece
- 📱 Mobile-responsive design with horizontal scrolling
- 🎲 Generate unlimited unique random pixel patterns

## How It Works

1. Creates a 2000x1000px canvas filled with completely random RGB pixel values
2. Slices the image into 10 vertical strips of 200px width
3. Reassembles the strips with 10px white spacing between each piece
4. Final output is 2090x1000px (2000px + 90px spacing)

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/pixel-slicer-app.git

# Navigate to the project directory
cd pixel-slicer-app

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Usage

1. Click the "Generate New Random Image" button
2. Scroll horizontally to view the complete images
3. Compare the original random pixel image with the sliced version
4. Generate as many different patterns as you like!

## Technologies Used

- React 18
- HTML5 Canvas API
- Tailwind CSS (via CDN)
- Create React App

## Build for Production

```bash
npm run build
```

This will create an optimized production build in the `build` folder.

## Deploy

The app can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Author

Created with Claude AI
