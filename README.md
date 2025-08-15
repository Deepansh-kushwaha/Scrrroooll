# Scroll Animated Landing Page

A dynamic landing page that animates through a sequence of images based on scroll position, creating a smooth animation effect.

## Preview

<video width="100%" controls>
  <source src="./preview.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

## Features

- Smooth scroll-based animation
- Image sequence playback
- Responsive canvas sizing
- High-quality image rendering

## Prerequisites

- Web browser
- Image sequence frames in JPEG format

## Project Structure

```
scroll-animated-landing-page/
├── index.html
├── script.js
└── extracted/
    └── frame_XXXX.jpeg (numbered from 0001 to 1345)
```

## Dependencies

- TailwindCSS (via CDN)
- GSAP (GreenSock Animation Platform)
- GSAP ScrollTrigger Plugin

## Setup

1. Place your image sequence frames in the `extracted` folder
2. Name your frames as `frame_XXXX.jpeg` (e.g., frame_0001.jpeg)
3. Open `index.html` in a web browser

## How it Works

The project uses GSAP's ScrollTrigger to control the playback of an image sequence based on the user's scroll position. As the user scrolls, the script smoothly transitions between frames, creating an animation effect.

## Configuration

You can modify the following parameters in `script.js`:
- `maxIndex`: Total number of frames (currently 1345)
- `scrub`: Animation smoothness (currently 4)

## Performance Notes

Images are preloaded to ensure smooth playback. Make sure your image sequence is optimized for web delivery.
