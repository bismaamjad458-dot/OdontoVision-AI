// BUTTON POPUPS

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const text = button.innerText;

        // AI CHATBOT

        if(text === "Open Chat"){

            showPopup(
                "🤖 AI Assistant",
                "How can I help you today?\n\n• Oral pathology\n• Disease diagnosis\n• Quiz preparation"
            );
        }

        // PDF

        else if(text === "Upload PDF"){

            showPopup(
                "📄 PDF Upload",
                "PDF uploaded successfully.\n\nAI generated:\n• MCQs\n• Summary\n• Flashcards"
            );
        }

        // QUIZ

        else if(text === "Generate Quiz"){

            showPopup(
                "🧠 Quiz Generator",
                "10 AI-generated MCQs created successfully."
            );
        }

        // SOLVE QUIZ

        else if(text === "Start Quiz"){

            showPopup(
                "📝 Quiz Started",
                "Topic: Oral Lesions\nQuestions: 10"
            );
        }

        // 3D MODEL

        else if(text === "Open 3D Model"){

            showPopup(
                "🦷 3D Dental Model",
                "Interactive dental anatomy model loaded."
            );
        }

        // AR

        else if(text === "Start AR"){

            showPopup(
                "🥽 AR Learning",
                "AR-based oral pathology learning started."
            );
        }

        // FACULTY

        else if(text === "Open Faculty Panel"){

            showPopup(
                "👨‍🏫 Faculty Dashboard",
                "Viewing reports and student quiz analytics."
            );
        }

    });

});

// DISEASE DETECTION

const prediction = document.querySelector(".prediction");

if(prediction){

    prediction.addEventListener("click", () => {

        showPopup(
            "🔬 AI Disease Detection",
            "Prediction: Leukoplakia\nConfidence: 94%\n\nRecommendation:\nConsult oral pathology specialist."
        );

    });

}

// PDF FILE PICKER

const pdfInput = document.getElementById("pdf-upload");

const selectBtn = document.querySelector(".select-btn");

const fileName = document.getElementById("file-name");

if(selectBtn){

    selectBtn.addEventListener("click", () => {

        pdfInput.click();

    });

}

if(pdfInput){

    pdfInput.addEventListener("change", () => {

        if(pdfInput.files.length > 0){

            fileName.innerText =
                pdfInput.files[0].name;

        }

    });

}

// POPUP FUNCTION

function showPopup(title, message){

    const oldPopup = document.querySelector(".popup");

    if(oldPopup){
        oldPopup.remove();
    }

    const popup = document.createElement("div");

    popup.classList.add("popup");

    popup.innerHTML = `

        <div class="popup-content">

            <h2>${title}</h2>

            <p>${message}</p>

            <button class="close-btn">Close</button>

        </div>

    `;

    document.body.appendChild(popup);

    popup.querySelector(".close-btn").addEventListener("click", () => {

        popup.remove();

    });

}

// ACTIVE SIDEBAR

const navLinks = document.querySelectorAll(".sidebar ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});
// QUIZ OPTIONS

const options = document.querySelectorAll(".option");

options.forEach(option => {

    option.addEventListener("click", () => {

        options.forEach(item => {

            item.style.background = "#f8fafc";
            item.style.color = "#1e293b";
            item.style.borderColor = "transparent";

        });

        option.style.background = "#dbeafe";
        option.style.color = "#1d4ed8";
        option.style.borderColor = "#2563eb";

    });

});