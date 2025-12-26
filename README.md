🚀 How to Run the Project
1. Clone the repository: git clone https://github.com/ankita222103/StudentSpeakingAssignment.git

2. Install dependencies: Run npm install in the backend folder to install Express and CORS.

3. Start the Backend: Run node backend/server.js. The server will start on http://localhost:3000.

4. Open the Frontend: Open index.html in your browser. Ensure the API_URL in script.js is set correctly to fetch the data.

💾 Where the Scores are Stored
The student scores (Personality, Fluency, Vocabulary, and Grammar) are stored in a JSON file located at backend/data/data.json.

The backend uses the fs (file system) module to read this data and send it to the frontend via the /api/report endpoint.

🧠 How Feedback Logic Works
Dynamic Feedback: The script.js file contains a feedbackBank object with professional comments for three performance tiers: Excellent (8-9), Good (6-7), and Poor (0-5).

Automatic Selection: Based on the score received from the JSON file, the script automatically selects the matching comment for each skill.

Overall Average: The "Overall Score" shield color and value are calculated by averaging the four main skill scores.