// A global variable to store the fetched lesson content
let lessonData = {};

// --- 1. Data Structure for Chatbot FAQs (Enhanced) ---
const faqResponses = {
    // Soil Conservation
    "what is mulching": "Mulching is covering the soil with a layer of material (like crop residue, dry leaves, or cut grass) to **conserve water**, reduce weed growth, and enrich the soil over time. It moderates soil temperature and reduces compaction from rainfall.",
    "how to stop erosion": "The best ways to stop erosion include practicing **contour farming**, planting trees or **grass buffer strips** (like Vetiver), and building **terraces** on steep slopes. These methods slow the movement of water, allowing it to soak into the ground.",
    "what is contour farming": "Contour farming involves plowing and planting **across the slope** rather than up and down it. This creates small earthen barriers that trap rainfall and soil runoff, significantly reducing soil loss on hilly terrain.",
    "why is topsoil important": "Topsoil is the most fertile layer of soil (the 'A-horizon'). It contains **humus** (decomposed organic matter), **nutrients** (Nitrogen, Phosphorus, Potassium), and the **microorganisms** necessary for healthy plant growth. Losing topsoil means losing the ability to grow productive crops.",
    "what is soil health": "Soil health refers to the continued capacity of soil to function as a vital living ecosystem that sustains plants, animals, and humans. It is measured by the soil's **physical** (structure), **chemical** (nutrients), and **biological** (microbes) properties.",
    
    // Sustainable Agriculture
    "how to make compost": "Compost is made by layering 'greens' (nitrogen-rich: food scraps, fresh manure) and 'browns' (carbon-rich: dry leaves, straw). Keep the pile moist and turn it regularly to ensure proper **aerobic decomposition** and create rich, pathogen-free fertilizer.",
    "what is crop rotation": "Crop rotation is the practice of planting different crop types in the same area across a sequence of growing seasons. This helps maintain soil fertility and breaks the cycle of pests and diseases. A key rotation involves alternating nutrient-demanding crops (like maize) with **legumes** (like beans) to naturally replenish soil nitrogen.",
    
    // Water and Climate
    "how to harvest water": "Water harvesting involves collecting and storing rainwater, typically from roofs or through check dams built across small streams. This stored water can be used for irrigation during dry periods.",
    "what is climate change": "Climate change refers to long-term shifts in temperatures and weather patterns. For Mt. Elgon, this often translates to **unpredictable rainfall**, leading to either heavier storms (causing erosion) or **longer dry spells** (requiring water conservation)."
};

// --- 2. JSON Content Mock/Fetch Function ---
// The content data is placed here to mock the external content.json file.
async function fetchLessonData() {
    // This structure contains the full lesson content, including the image placeholders.
    lessonData = {
        "modules": {
            "soil": {
                "title": "Soil Conservation",
                "lessons": [
                    {
                        "id": "soil-lesson-1",
                        "title": "Lesson 1: Understanding Soil Erosion",
                        "content": `<p>Soil erosion is the loss of our fertile topsoil, usually due to heavy rain or wind. In Mt. Elgon, this leads to landslides and poor harvests.</p><div class="tip"><h3>Key Technique: Contour Farming</h3><p>Plow and plant across the slope, not up and down. This creates small earthen dams that catch water and soil runoff before it washes away.</p></div>`,
                        "next_button_text": "Next Lesson: Terracing and Barriers",
                        "next_lesson_id": "soil-lesson-2"
                    },
                    {
                        "id": "soil-lesson-2",
                        "title": "Lesson 2: Terracing and Barriers",
                        "content": `<p>Build **bench terraces** on very steep slopes to create flat steps for planting. Use **grass strips** (e.g., Vetiver grass) planted tightly along contours as a natural, strong barrier to slow water.</p>`,
                        "next_button_text": "Go to Next Module: Sustainable Agriculture",
                        "next_lesson_id": "sustainable-lesson-1"
                    }
                ]
            },
            "sustainable": {
                "title": "Sustainable Agriculture",
                "lessons": [
                    {
                        "id": "sustainable-lesson-1",
                        "title": "Lesson 1: Smart Crop Management",
                        "content": `<p>A healthy farm uses different crops to keep the soil strong. This includes **Crop Rotation** and using **Cover Crops**.</p><div class="image-container"><p>Visualize how different crops are planted in sequence:</p>

[Image of a three-year crop rotation infographic]
</div><div class="tip"><h3>Action Plan: 3-Year Crop Rotation</h3><p>Alternate nutrient-demanding crops (like Maize) with legumes (like Beans) that naturally put nitrogen back into the soil.</p><ol><li>Year 1: **Maize** (High demand crop)</li><li>Year 2: **Beans/Peas** (Legumes, nitrogen-fixing)</li><li>Year 3: **Sorghum/Millet** (Different root structure to break up soil)</li></ol></div>`,
                        "next_button_text": "Next Lesson: Natural Pest Control",
                        "next_lesson_id": "sustainable-lesson-2"
                    },
                    {
                        "id": "sustainable-lesson-2",
                        "title": "Lesson 2: Natural Pest and Disease Control",
                        "content": `<p>You don't need expensive chemicals to fight pests! **Integrated Pest Management (IPM)** means using natural methods first. We can use companion planting and simple, homemade sprays.</p><div class="tip"><h3>Companion Planting: Natural Protection</h3><p>Planting specific herbs or flowers near your crops can confuse or repel pests.</p><ul><li>**Marigolds:** Plant these near vegetables to repel nematodes (tiny worms) and other insects.</li><li>**Garlic/Onions:** Plant rows of these between crops to confuse insects with their strong smell.</li></ul></div><h3>Organic Spray Recipes</h3><div class="recipe"><h4>Recipe 1: Hot Pepper (Chili) and Garlic Spray</h4><p>This spray repels many chewing and sucking insects like aphids, caterpillars, and whiteflies.</p><ul><li>**Ingredients:** 5-10 hot chili peppers, 1 head of garlic, 1 tablespoon of bar soap (liquid or grated).</li><li>**Instructions:** Crush chili and garlic. Mix with 1 liter of water. Let it steep for 24 hours. Strain the mixture and add the soap (soap helps the spray stick to the leaves).</li><li>**Use:** Spray the affected plants every 3-5 days, making sure to hit the underside of the leaves.</li></ul><div class="image-container"><p>A farmer preparing the chili and garlic spray:</p></div></div><div class="recipe"><h4>Recipe 2: Wood Ash Dust (For Mites and Beetles)</h4><p>Wood ash is effective against certain mites and small beetles, and can deter slugs.</p><ul><li>**Ingredients:** Fine wood ash (from a clean fire, not coal).</li><li>**Use:** When the morning dew is still on the leaves, lightly dust the plants and the soil around them. **Caution:** Do not use too much, as it can change the soil pH over time.</li></ul></div>`,
                        "next_button_text": "Next Lesson: Agroforestry and Biodiversity",
                        "next_lesson_id": "sustainable-lesson-3"
                    },
                    {
                        "id": "sustainable-lesson-3",
                        "title": "Lesson 3: Agroforestry and Biodiversity",
                        "content": `<p>Agroforestry is the practice of integrating trees and shrubs into crop and livestock farming systems. This practice is essential for stabilizing steep slopes in Mt. Elgon, improving soil quality, and ensuring a diverse source of income.</p><h3>1. Why Plant Trees in Your Farm?</h3><ul><li>**Soil Protection:** Tree roots hold the soil on steep slopes, preventing landslides and erosion.</li><li>**Fertilizer:** Certain trees (like *Calliandra*) are legumes, meaning they fix nitrogen from the air into the soil.</li><li>**Fodder and Fuel:** They provide high-quality feed for livestock and sustainable firewood.</li></ul><h3>2. Recommended Agroforestry Species</h3><p>Choose species that grow well in the Mt. Elgon altitude and climate:</p><div class="tip"><h4>Top Multi-Purpose Trees for Mt. Elgon</h4><ol><li>***Grevillea robusta*** **(Silky Oak):** Excellent for timber and light shade for coffee. <div class="image-container"><p>A mature Grevillea robusta tree:</p></div></li><li>***Calliandra calothyrsus*** **(Calliandra):** Used as high-protein fodder and for fixing nitrogen in the soil.</li></ol></div>`,
                        "next_button_text": "Go to Next Module: Wildlife-Friendly Farming",
                        "next_lesson_id": "wildlife-lesson-1"
                    }
                ]
            },
            "wildlife": {
                "title": "Wildlife-Friendly Farming",
                "lessons": [
                    {
                        "id": "wildlife-lesson-1",
                        "title": "Lesson 1: Minimizing Crop Raiding (Deterrents)",
                        "content": `<p>Minimizing conflict with wildlife protects both your crops and the animals. Focus on non-lethal deterrents.</p><div class="tip"><h3>Key Strategy: Chili-Soaked Fences</h3><p>Elephants, baboons, and monkeys hate the smell and taste of chili. Build a simple fence using old sacks soaked in a mixture of ground chili and engine oil.</p><ul><li>**Procedure:** Mix ground chili with used oil and apply to a rope or twine. String the rope around the field perimeter at 1 meter and 2 meters high.</li><li>**Effectiveness:** Effective against elephants and ground-level pests. Must be reapplied regularly.</li></ul></div>`,
                        "next_button_text": "Next Lesson: Water Source Protection",
                        "next_lesson_id": "wildlife-lesson-2"
                    },
                    {
                        "id": "wildlife-lesson-2",
                        "title": "Lesson 2: Water Source Protection",
                        "content": `<p>Protecting **Riparian Zones** (areas immediately next to rivers and streams) is critical. These zones filter water, stabilize banks, and provide essential habitat.</p><ul><li>**Action:** Avoid cultivation and livestock grazing within 5-10 meters of a water source.</li><li>**Plant:** Plant native grasses and trees (like bamboo) in these zones to reinforce the banks and reduce erosion, which keeps your water supply clean.</li></ul>`,
                        "next_button_text": "Next Lesson: Living in Harmony",
                        "next_lesson_id": "wildlife-lesson-3"
                    },
                    {
                        "id": "wildlife-lesson-3",
                        "title": "Lesson 3: Living in Harmony",
                        "content": `<p>Coordinating with your neighbors and wildlife authorities is the safest way to manage problem animals.</p><h3>Community Hedges and Barriers</h3><p>Instead of barbed wire fences (which can harm small animals), plant dense, thorny **boundary hedges** (e.g., local acacia species). These provide a clear barrier that is strong, safe, and requires little maintenance.</p><div class="tip"><h4>Emergency Contact Information</h4><p>If a large animal (like an elephant) is posing an immediate danger to life or property, contact your local **Kenya Wildlife Service (KWS)** or **Uganda Wildlife Authority (UWA)** office immediately. Do not attempt to drive the animal away alone.</p>[List of local KWS/UWA contact numbers would be added here]</div>`,
                        "next_button_text": "You have completed all modules!",
                        "next_lesson_id": "finish"
                    }
                ]
            }
        }
    };
    
    loadLesson('lesson-module-template'); // Start with the welcome screen
    loadDashboardData(); // Load the dynamic data for the dashboard
}

document.addEventListener('DOMContentLoaded', fetchLessonData);


// --- 3. Lesson Rendering Functions ---

function getLessonById(lessonId) {
    for (const moduleKey in lessonData.modules) {
        const lesson = lessonData.modules[moduleKey].lessons.find(l => l.id === lessonId);
        if (lesson) {
            return lesson;
        }
    }
    return null;
}

function loadLesson(lessonId) {
    const lesson = getLessonById(lessonId);
    const contentArea = document.getElementById('lesson-content');
    
    if (lessonId === 'lesson-module-template') {
        document.getElementById('lesson-module-template').style.display = 'block';
        return;
    }

    if (!lesson) {
        contentArea.innerHTML = `<section class="lesson-module"><h2>Error</h2><p>Lesson content not found.</p></section>`;
        return;
    }

    // Dynamic rendering of the lesson using the JSON data
    const lessonHTML = `
        <section id="${lesson.id}" class="lesson-module" style="display: block;">
            <h2>${lesson.title}</h2>
            ${lesson.content}
            <button onclick="nextLesson('${lesson.id}', '${lesson.next_lesson_id}')">
                ${lesson.next_button_text}
            </button>
        </section>
    `;

    contentArea.innerHTML = lessonHTML;
    highlightModule(lessonId.split('-')[0]); 
}

function nextLesson(currentId, nextId) {
    if (nextId === 'finish') {
        alert("Congratulations! You have completed all the Mt. Elgon E-learning Modules. Please check the Dashboard for the latest data.");
        loadLesson('lesson-module-template');
        return;
    }

    loadLesson(nextId);
}

function loadModule(moduleKey) {
    const module = lessonData.modules[moduleKey];
    if (module && module.lessons.length > 0) {
        loadLesson(module.lessons[0].id);
    } else {
        alert("Module content is not available yet.");
    }
}

function highlightModule(moduleKey) {
    const navItems = document.querySelectorAll('#module-nav li a');
    navItems.forEach(item => {
        item.classList.remove('active-module');
        if (item.getAttribute('onclick').includes(`'${moduleKey}'`)) {
            item.classList.add('active-module');
        }
    });
}


// --- 4. Dashboard Data Fetching (MOCKED) ---

function loadDashboardData() {
    fetchWeather(); 
    fetchPrices();
}

function fetchWeather() {
    // MOCKING REAL API CALL: Timeouts simulate network delay
    setTimeout(() => {
        const temp = Math.floor(20 + Math.random() * 8); // 20-28 degrees C
        const condition = ['Heavy Rain 🌧️', 'Partly Cloudy 🌥️', 'Sunny Day ☀️', 'Light Showers ☔'][Math.floor(Math.random() * 4)];
        
        document.getElementById('weather-temp').innerHTML = `**${temp}°C**`;
        document.getElementById('weather-desc').innerHTML = condition;
        
        determinePestRisk(condition, temp);
    }, 1500);
}

function fetchPrices() {
    // MOCKING REAL API CALL
    setTimeout(() => {
        const maizePrice = (30 + Math.random() * 10).toFixed(2);
        const beanPrice = (80 + Math.random() * 15).toFixed(2);
        const potatoPrice = (55 + Math.random() * 12).toFixed(2);
        
        document.getElementById('price-list').innerHTML = `
            <li>**Maize (Per Kg):** KES ${maizePrice}</li>
            <li>**Beans (Per Kg):** KES ${beanPrice}</li>
            <li>**Potatoes (Per Kg):** KES ${potatoPrice}</li>
        `;
    }, 1000);
}

function determinePestRisk(condition, temp) {
    let statusText = '';
    let detailText = '';
    let statusClass = 'low';

    if (condition && condition.includes('Rain') && temp < 25) {
        statusText = 'HIGH RISK: Potato Blight';
        detailText = 'Cool, wet conditions favor fungal spread. Check potato plants and apply preventive organic spray (See Module 2).';
        statusClass = 'high';
    } else if (condition && temp > 28 && !condition.includes('Rain')) {
        statusText = 'MODERATE RISK: Mites/Aphids';
        detailText = 'Hot, dry conditions can lead to pests. Monitor vegetables closely for infestations.';
        statusClass = 'moderate';
    } else {
        statusText = 'LOW RISK';
        detailText = 'Conditions are generally favorable. Continue regular farm monitoring.';
    }

    const alertCard = document.getElementById('alerts-card');
    document.getElementById('alert-status').innerHTML = `**${statusText}**`;
    document.getElementById('alert-detail').textContent = detailText;
    
    alertCard.className = `data-card ${statusClass}`;
}


// --- 5. Chatbot Core Functions ---

document.getElementById('chatbot-toggle').onclick = function() {
    const chatWindow = document.getElementById('chatbot-window');
    const isVisible = chatWindow.style.display === 'block';

    if (isVisible) {
        chatWindow.style.display = 'none';
    } else {
        chatWindow.style.display = 'block';
        chatWindow.innerHTML = `
            <p class="bot-message">Hello! I can answer common questions about soil and farming.</p>
            <p class="bot-message">Try asking: <strong>What is mulching?</strong></p>
            <div id="chat-history"></div> 
            <input type="text" id="chat-input" placeholder="Your question...">
            <button onclick="handleFAQ()">Send</button>
        `;
        const chatInput = document.getElementById('chat-input');
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleFAQ();
            }
        });
        chatInput.focus();
    }
};

function handleFAQ() {
    const inputField = document.getElementById('chat-input');
    const input = inputField.value.trim().toLowerCase();
    const chatHistory = document.getElementById('chat-history');
    
    if (input === "") return;

    chatHistory.innerHTML += `<p class="user-message"><strong>You:</strong> ${inputField.value}</p>`;

    let botResponse = "I'm sorry, I don't have a direct answer for that. Try asking about **mulching**, **erosion**, or **compost**.";
    
    for (const question in faqResponses) {
        if (input.includes(question) || input.includes(question.split(' ').slice(-1)[0])) {
            botResponse = faqResponses[question];
            break; 
        }
    }

    chatHistory.innerHTML += `<p class="bot-message"><strong>Bot:</strong> ${botResponse}</p>`;
    
    inputField.value = ''; 
    chatHistory.scrollTop = chatHistory.scrollHeight; 
}