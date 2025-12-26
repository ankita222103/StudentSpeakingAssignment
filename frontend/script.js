// The link to our backend server where the student data lives
const API_URL = "const API_URL = " / api / report ";

// A library of professional feedback sentences based on different score levels
const feedbackBank = {
    overall: {
        8: "The speaker demonstrates an excellent overall speaking performance with strong control over fluency, vocabulary, and grammatical structures. Ideas are expressed clearly and confidently, with well-organized responses that maintain coherence throughout the assessment. Vocabulary is used flexibly and precisely to convey complex meanings, while grammatical accuracy remains consistently high. Any minor errors that occur are rare and do not interfere with communication. Overall, the performance reflects a high level of spoken language proficiency suitable for advanced communication contexts.",

        6: "The speaker shows a good overall level of speaking ability with generally clear and effective communication. Ideas are conveyed logically, although occasional hesitation or minor inaccuracies may be observed while organizing thoughts. Vocabulary range and grammatical control are sufficient for discussing familiar topics, though more variety and precision would improve expressiveness. Fluency is mostly maintained but can be interrupted by pauses or self-corrections. Despite these limitations, the speaker successfully communicates the intended message.",

        0: "The speaker’s overall performance indicates a need for significant improvement in spoken language skills. Communication is frequently affected by limited vocabulary, grammatical inaccuracies, and noticeable pauses. Ideas may lack clarity or logical organization, making responses difficult to follow at times. Fluency is inconsistent, and the speaker often struggles to express thoughts smoothly. Focused practice on vocabulary expansion, grammar fundamentals, and confidence-building is strongly recommended."
    },

    personality: {
        8: "The speaker displays a high level of confidence and engagement throughout the assessment, creating a strong and positive impression on the listener. Vocal tone is expressive, well-modulated, and appropriate for the context, enhancing overall communication effectiveness. The speaker sounds assured and professional, maintaining consistent energy and clarity while responding. This confident delivery supports clear message transmission and audience engagement. Such a speaking style reflects strong interpersonal communication skills.",

        6: "The speaker demonstrates a reasonably confident and approachable speaking style. Vocal tone is generally clear and friendly, though variations in expressiveness may occur at times. Engagement with the listener is evident but could be strengthened through more consistent vocal energy and pacing. Occasional hesitation slightly impacts delivery. Overall, the speaker maintains a comfortable and understandable presence.",

        0: "The speaker appears hesitant and lacks consistent confidence while speaking. Limited variation in vocal tone reduces engagement and overall impact. Nervousness or uncertainty is noticeable, affecting clarity and smooth delivery. Responses may sound cautious or fragmented at times. Improving confidence, vocal modulation, and delivery style would significantly enhance communication effectiveness."
    },

    fluency: {
        8: "The speaker maintains a smooth and natural flow of speech throughout the assessment, demonstrating strong fluency control. Pauses are minimal and primarily used for organizing ideas rather than searching for language. Speech sounds spontaneous, well-paced, and continuous, with rare repetition or self-correction. Transitions between ideas are handled effectively. This high level of fluency greatly supports clear and confident communication.",

        6: "The speaker maintains a generally steady flow of speech, although occasional pauses and self-corrections are noticeable. Fluency is adequate for effective communication, but interruptions sometimes occur while organizing thoughts. Transitions between ideas may lack smoothness. Despite these disruptions, the speaker remains understandable. Improved pacing and confidence would further enhance fluency.",

        0: "The speaker experiences frequent breaks in speech due to hesitation and pauses. Fluency is inconsistent, making it challenging to maintain a smooth and continuous flow. Repetition and reformulation are common, interrupting message delivery. Ideas are often expressed in a fragmented manner. This significantly affects overall comprehension and listener engagement."
    },

    vocabulary: {
        8: "The speaker demonstrates a wide and flexible range of vocabulary appropriate to the context of the discussion. Word choice is precise and varied, allowing complex ideas to be expressed clearly and effectively. Vocabulary is used naturally, with successful paraphrasing when needed. Collocations and expressions are generally accurate. This reflects a strong command of lexical resources.",

        6: "The speaker uses an adequate range of vocabulary to discuss familiar topics with reasonable clarity. Word choice is generally appropriate, though repetition and occasional imprecision are noticeable. Meaning is usually conveyed without difficulty. Limited use of advanced or varied expressions reduces expressiveness. Expanding vocabulary range would improve communication depth.",

        0: "The speaker relies on a limited and repetitive range of basic vocabulary. Difficulty selecting appropriate words affects clarity and precision. Expression of complex ideas is challenging. Incorrect or simplistic word choices are frequent. Vocabulary limitations significantly restrict effective communication."
    },

    grammar: {
        8: "The speaker exhibits strong grammatical control with frequent and accurate use of complex sentence structures. Grammar is applied flexibly, supporting clear and natural communication. Errors are rare and do not interfere with understanding. Sentence patterns are varied and well-constructed. This demonstrates a high level of grammatical proficiency.",

        6: "The speaker uses a mix of simple and some complex grammatical structures. While errors occur, they rarely prevent comprehension. Sentence construction may become repetitive at times. Control over complex grammar is developing but inconsistent. Improved accuracy would enhance overall clarity and sophistication.",

        0: "The speaker relies mainly on simple grammatical structures with limited variety. Frequent grammatical errors are evident and may cause confusion. Sentence formation lacks accuracy and flexibility. Errors disrupt the flow of communication. Greater focus on grammatical fundamentals is required to improve clarity."
    }
};

// Fetching the data from the server and building the report
fetch(API_URL).then(res => res.json()).then(data => {
    // Filling in basic student info in the header
    document.getElementById("studentName").textContent = data.studentName;
    document.getElementById("testDate").textContent = data.testDate;
    document.getElementById("overallScore").textContent = data.overallScore;

    // Setting up the PDF download button to trigger the print dialog
    document.getElementById('downloadLink').addEventListener('click', function(e) {
        e.preventDefault();
        window.print();
    });

    // Coloring the main score 'ball' based on the overall grade
    const mainColor = getStatusColor(data.overallScore);
    document.querySelector(".ball-value").style.backgroundColor = mainColor;

    // Helper functions to determine which text tier and color class to use
    const getTier = (s) => s >= 8 ? 8 : (s >= 6 ? 6 : 0);
    const getTierClass = (s) => s >= 7.5 ? 'tier-excellent' : (s >= 5.5 ? 'tier-good' : 'tier-poor');

    const container = document.getElementById("feedbackOutput");

    // Creating the first animated card for the Overall Performance
    container.innerHTML = `<div class="feedback-card ${getTierClass(data.overallScore)}" style="animation-delay: 0.5s">
        <h3>Overall Performance (${data.overallScore})</h3><p>${feedbackBank.overall[getTier(data.overallScore)]}</p></div>`;

    // Looping through each specific skill to update bars and create feedback cards
    Object.keys(data.skills).forEach((key, index) => {
        const val = data.skills[key];
        const color = getStatusColor(val);
        const tier = getTier(val);
        const tierClass = getTierClass(val);

        // Making the progress bars grow and change color
        const bar = document.getElementById(key + "Bar");
        if (bar) {
            bar.style.width = (val / 9 * 100) + "%";
            bar.style.backgroundColor = color;
            document.getElementById(key + "Val").textContent = val + "/9";
        }

        // Creating skill feedback cards with a staggered delay for a smooth 'slide-in' effect
        container.innerHTML += `<div class="feedback-card ${tierClass}" style="animation-delay: ${(index + 2) * 0.5}s">
            <h3>${key} (${val})</h3><p>${feedbackBank[key][tier]}</p></div>`;
    });

    // Launching the big doughnut graph
    initLargeChart(data.skills, data.studentName);
});

// Logic to pick Green, Yellow, or Red based on the score
function getStatusColor(score) {
    if (score >= 7.5) return "#2ecc71"; // Excellent (Green)
    if (score >= 5.5) return "#f1c40f"; // Good (Yellow)
    return "#e74c3c"; // Needs Improvement (Red)
}

// Configuring the interactive doughnut chart using the Chart.js library
function initLargeChart(skills, sName) {
    const ctx = document.getElementById('doughnutChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            // Capitalizing skill names for the chart labels
            labels: Object.keys(skills).map(k => k.charAt(0).toUpperCase() + k.slice(1)),
            datasets: [{
                data: Object.values(skills),
                backgroundColor: Object.values(skills).map(s => getStatusColor(s)),
                hoverOffset: 20, // Makes segments pop out when you hover
                borderWidth: 3.5,
                borderColor: '#ffffff'
            }]
        },
        options: {
            cutout: '65%', // Creates the hollow center
            maintainAspectRatio: false,
            layout: {
                padding: 20 // Buffer space so the segments don't get cut off when popping out
            },
            plugins: {
                legend: { display: false }, // Hiding the default list of names
                tooltip: {
                    enabled: true,
                    callbacks: {
                        // Customizing what you see when you hover over a slice
                        title: () => `Student: ${sName}`,
                        label: (context) => ` Skill: ${context.label} | Score: ${context.raw}/9`
                    },
                    padding: 12,
                    displayColors: true
                }
            }
        }
    });
}