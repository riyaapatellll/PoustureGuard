# Project Report: PostureGuard Computer Vision Tool

**Name:** Riya Dipakbhai Patel 23BAI10342
**Course:** Computer vision
 

---

## 1. What is the Problem?
Many people spend hours sitting in front of a computer every day. Over time, we often forget to sit up straight and start leaning forward, which is sometimes called "Tech Neck." This bad posture causes neck and back pain over time. I wanted to solve this problem by reminding people to sit correctly.

## 2. Why it Matters
This problem affects almost everyone who studies or works at a desk. Physical braces and special chairs can be very expensive. I decided to use software instead. By using Computer Vision (AI that can "see" through a camera), we can create a free tool that automatically checks your posture while you work.

## 3. What I Built
I built a project called **PostureGuard**. It is a web application that uses your computer's webcam to watch how you sit in real-time. 

Here is how it works:
1. When you open the webpage, it turns on your webcam (but it keeps your video private and does not save it).
2. It uses an AI tool called **MediaPipe** to track your face and shoulders.
3. You sit up perfectly straight and click "Calibrate." The program remembers how you look when you have good posture.
4. If you slouch or drop your head too far forward, the screen flashes red and plays a beeping sound to remind you to sit back up.

## 4. How I Built It
Instead of making a complicated desktop program, I built this using basic Web languages (HTML, CSS, and JavaScript) so that anyone can run it easily in their internet browser. The Computer Vision AI runs very fast directly inside the browser. It compares the angle and distance between your nose and your shoulders. If the distance gets too small (meaning your head is dropping forward), the alarm goes off.

## 5. Challenges I Faced
The biggest challenge was figuring out how to tell if someone is slouching or just sitting closer to the camera. If you lean in, your face looks bigger, and the AI thinks you moved. 
I solved this by using math. Instead of just tracking the exact position of the nose, the code checks the ratio between your neck length and your shoulder width. This way, the math stays the same whether you are sitting close to the camera or far away.

## 6. What I Learned
Through this project, I learned a lot about Computer Vision. I learned that AI can be used for very practical, daily problems. I also learned how to use a webcam inside a web browser and how to track human body parts using coordinates (x and y points) on a screen.
