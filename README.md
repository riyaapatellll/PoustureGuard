# PostureGuard: Real-Time Computer Vision Posture Monitor

PostureGuard is a Real-Time Computer Vision web application built to analyze human ergonomics and prevent issues like Forward Head Posture ("Tech Neck") that arise from long hours at a computer. 

Using MediaPipe Pose (via TensorFlow Lite & WebAssembly), this application tracks biometric landmarks securely in your browser and alerts you through a visual red-overlay and an audio beep if your posture deviates from a healthy calibrated state. 

## 🚀 Features
- **Real-Time CV Tracking**: Runs MediaPipe Pose at 30+ frames per second entirely in your browser using computer vision—no backend server needed and no images are uploaded.
- **Dynamic Posture Analytics**: Tracks the difference in angle between your nose and your shoulders dynamically. It calculates scale-invariant neck/shoulder ratios to accurately detect if you lean forward.
- **Calibration Engine**: Easily configure what "Good Posture" means for your specific desk and camera setup.
- **Audio/Visual Alerts**: The system pulses red and emits an audible beep if you sit in a slouching position for too long to instinctively remind you to correct your geometry.

## 🛠️ Tech Stack
- **HTML5 & Vanilla CSS**: Utilizing glassmorphism and modern UI conventions for an attractive and premium presentation.
- **Vanilla JavaScript**: Pure JS implementation, manipulating the DOM based on Computer Vision outputs.
- **MediaPipe Pose API**: For lightning-fast skeletal tracking across 33 key 3D topology points.
- **Web Audio API**: For dynamic low-latency audio feedback.

## 💻 Setup Instructions

Because this project is built entirely as a standalone client-side web application using CDN-hosted libraries, setup is incredibly straightforward:

1. **Clone the Repository**
   ```bash
   git clone <your-repository-url>
   cd <project-folder>
   ```

2. **Run a Local Server**
   Due to browser security restrictions around accessing the Webcam, you must serve the files through a local HTTP server rather than double-clicking the generic `index.html` file. 
   
   If you have Python installed, you can simply run:
   ```bash
   python -m http.server 8080
   ```
   Or if using Node.js, you can run:
   ```bash
   npx http-server ./ -p 8080
   ```

3. **Open the App**
   Navigate to `http://localhost:8080` in your web browser (Chrome or Edge recommended).

## 🎮 How to Use
1. **Grant Camera Permissions**: When the browser asks, allow access to your webcam. Wait a couple of seconds for the MediaPipe Computer Vision models to download and initialize.
2. **Sit Up Straight**: Adjust your chair, sit exactly how you want your "perfect" posture to be, and ensure your webcam has a clear view of your face and shoulders.
3. **Calibrate**: Click the **"Calibrate Upright State"** button. The system will take a snapshot of your biomechanical layout.
4. **Work!**: Go about your business. If you drift into a slouch (head dropping relative to your shoulders, or leaning heavily), PostureGuard will highlight the screen red and emit an audio beep reminding you to correct your posture!
