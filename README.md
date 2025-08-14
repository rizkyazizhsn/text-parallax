# Text Parallax Animation

A beautiful text parallax animation built with React, Framer Motion, and Lenis for smooth scrolling effects. This project demonstrates two different approaches to creating engaging horizontal text animations: scroll-based parallax and velocity-based animations.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🎨 Smooth text parallax animations with scroll progress
- ⚡️ Velocity-based text animations that respond to scroll speed
- 📱 Responsive design with TailwindCSS
- 🚀 Optimized performance with Lenis smooth scrolling
- 🎭 Framer Motion for fluid animations
- 🔄 Scroll-triggered animations
- 🖼️ Image integration with text elements
- 🎯 Two distinct animation techniques in one project

## Components

### ParallaxText Component

The `ParallaxText` component creates horizontal scrolling text effects based on scroll progress.

**Props:**
- `text` (string): The text to display
- `left` (string): CSS left position (e.g., "-30%", "-15%")
- `src` (string): Image URL to display alongside the text
- `direction` ("left" | "right"): Animation direction (default: "left")
- `progress` (MotionValue): Scroll progress value from Framer Motion

**Features:**
- Horizontal translation based on scroll progress
- Configurable animation direction
- Repeats text content for seamless looping effect
- Integrates with Phrase component for text and image display
- Uses `useTransform` for smooth scroll-based animations

### VelocityText Component

The `VelocityText` component creates dynamic text animations that respond to scroll velocity.

**Props:**
- `children` (string): The text to display
- `baseVelocity` (number): Base animation speed (can be positive or negative)

**Features:**
- Velocity-based animation using `useVelocity` and `useSpring`
- Automatic direction changes based on scroll velocity
- Continuous animation using `useAnimationFrame`
- Smooth velocity smoothing with spring physics
- Repeats text content for infinite scrolling effect
- Responsive to scroll speed changes

### Phrase Component

The `Phrase` component renders individual text and image pairs within the parallax slides.

**Props:**
- `text` (string): The text to display
- `src` (string): Image URL for the accompanying image

**Features:**
- Large serif typography for impact
- Circular image container with rounded corners
- Responsive image handling with object-fit
- Clean spacing and layout

## How It Works

### 1. Scroll Parallax Animation

**How it works:**
1. **Scroll Detection**: Uses Framer Motion's `useScroll` hook to track scroll progress
2. **Smooth Scrolling**: Lenis provides buttery smooth scrolling performance
3. **Animation Calculation**: Each slide calculates its translation based on scroll progress and direction
4. **Content Repetition**: Text and images are repeated to create seamless infinite scrolling effect
5. **Responsive Positioning**: Each slide can be positioned independently using CSS left values

### 2. Velocity-Based Animation

**How it works:**
1. **Velocity Tracking**: Uses `useVelocity` to track scroll speed
2. **Smooth Velocity**: Applies spring physics with `useSpring` for smooth velocity changes
3. **Direction Logic**: Automatically changes animation direction based on scroll velocity
4. **Frame Updates**: Uses `useAnimationFrame` for continuous animation updates
5. **Dynamic Speed**: Animation speed responds to scroll velocity changes

## Project Structure

The app demonstrates both animation techniques:

- **Scroll Parallax Section**: Three `ParallaxText` components with different positions and directions
- **Velocity Animation Section**: Two `VelocityText` components with different base velocities
- **Smooth Scrolling**: Lenis integration for optimal performance
- **Responsive Layout**: Clean sections with proper spacing and typography

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t text-parallax .

# Run the container
docker run -p 3000:3000 text-parallax
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling with a focus on:
- Clean typography with serif fonts
- Responsive image containers
- Smooth animations and transitions
- Modern layout techniques
- Proper spacing and visual hierarchy

## Technologies Used

- **React**: UI framework
- **Framer Motion**: Animation library with advanced hooks
- **Lenis**: Smooth scrolling
- **TailwindCSS**: Styling framework
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server

---

Built with ❤️ using React Router and Framer Motion.
