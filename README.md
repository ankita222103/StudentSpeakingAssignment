📊 Assessment Report Project
Hey! This is a professional student report dashboard. It’s designed to look like high-end assessment tools (like Speechace) to give students a clear, visual look at how they’re doing with their speaking skills.

🌟 What makes this special?
Smart Colors: The app automatically knows if a score is great (Green), okay (Yellow), or needs work (Red).

Automatic Math: You don't have to manually figure out the "Overall Score." The backend calculates the average for you as soon as you update the skills.

Smooth Animations: When the report opens, the feedback cards slide in one by one for a polished, professional feel.

Interactive Chart: You can hover over the doughnut chart to see exactly which skill is which. I even added a "safe zone" so the hover effect doesn't get cut off!

PDF Ready: If you click "Download," it creates a clean PDF that keeps all the colors and charts intact.

🚀 How to get it running
1. Get the Backend started
Open your terminal and go into the backend folder.

Type npm install express cors to get the necessary tools.

Start it up by typing node server.js.

Your backend is now live at http://localhost:3000. If you visit it, you'll see a friendly "I'm alive!" message.

2. Open the Report
Go to your frontend folder and open index.html in your browser.

You’ll see the data load up, the chart draw itself, and the cards slide in!

📂 What’s inside?
server.js: The "brain" of the project. It handles the data and does the math for the scores.

data.json: This is where the student info (like scores and names) lives.

index.html: The skeleton of your report.

style.css: The "clothes" of the report—makes it look like a clean, professional card.

script.js: The "muscle"—it fetches the data, builds the chart, and handles the animations.

💡 Quick Tip for Testing
Want to see the colors change? Just go into backend/data/data.json, change a skill score to something like 2.0 or 9.0, save it, and refresh your browser. The Overall Shield, the Bars, and the Feedback Cards will all update their colors and text automatically!