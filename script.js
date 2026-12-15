// =====================================
// FACTCHECK AI - BILINGUAL JAVASCRIPT
// English + Hindi | Voice | FAST STREAMING
// =====================================


// DOM ELEMENTS
const claimInput = document.getElementById("claim");
const checkButton = document.getElementById("checkBtn");
const voiceButton = document.getElementById("voiceBtn");
const voiceStatus = document.getElementById("voiceStatus");

const results = document.getElementById("results");
const historyList = document.getElementById("historyList");

const listenButton = document.getElementById("listenBtn");
const stopListenButton = document.getElementById("stopListenBtn");
const languageSelect = document.getElementById("languageSelect");


// APP STATE
let currentLanguage = localStorage.getItem("factcheck-language") || "en";

if (!["en", "hi"].includes(currentLanguage)) {
    currentLanguage = "en";
}

let recentChecks = [];
let currentAnalysis = "";
let currentClaim = "";
let recognition = null;
let isListening = false;


// =====================================
// TRANSLATIONS
// =====================================

const translations = {
    en: {
        navHome: "⌂ Home",
        navAbout: "ⓘ About",
        navHow: "⚙ How It Works",
        navHistory: "◷ History",
        stayInformed: "Stay Informed",
        sidebarQuote: "Verify. Don't Believe Blindly.",
        sidebarBottom: "Think Smart.\nStay Informed.",
        welcomeSmall: "Good Evening!",
        welcomeTitle: "Welcome to",
        search: "Search...",
        heroSmall: "Don't Believe Everything...",
        heroTitle: "Let <span>AI</span> Check It!",
        heroDescription: "Our AI analyzes claims, checks evidence, and helps you discover what's true.",
        heroButton: "Start Checking →",
        claimHeading: "Enter Your Claim",
        claimPlaceholder: "Type your claim or use the microphone...",
        speakButton: "🎙️ Speak",
        checkButton: "✦ Check Now →",
        voiceHint: "🎙️ Click Speak to enter your claim using voice.",
        examplesTitle: "⭐ Try these examples:",
        analysisHeading: "▥ Analysis Results",
        readyStatus: "● AI Ready",
        emptyTitle: "Your Truth Detector Awaits",
        emptyDescription: "Enter a claim above and let AI investigate it.",
        listenButton: "🔊 Listen to Verdict",
        stopButton: "⏹ Stop Speaking",
        historyHeading: "◷ Recent Checks",
        viewAll: "View All →",
        historyEmpty: "No recent checks yet.",
        featureOneTitle: "AI Powered",
        featureOneText: "Advanced AI Analysis",
        featureTwoTitle: "Smart Verification",
        featureTwoText: "Trustworthy Results",
        featureThreeTitle: "Stay Informed",
        featureThreeText: "Fight Misinformation",
        footerQuote: "Think Smart. Stay Informed.",
        claimLabel: "CLAIM",
        verdictLabel: "AI VERDICT",
        detailLabel: "DETAILED ANALYSIS",
        pleaseEnter: "Please enter a claim first!",
        tooLong: "Your claim is too long. Maximum 5000 characters.",
        analyzing: "AI is analyzing...",
        wait: "AI is checking your claim...",
        voiceListening: "🔴 Listening...",
        listeningStatus: "Listening... Speak your claim.",
        voiceCaptured: "Voice input captured successfully.",
        voiceEnded: "Voice input ended.",
        voiceUnsupported: "Voice recognition is not supported in this browser. Try Chrome.",
        voiceError: "Voice recognition error: ",
        noSpeech: "No speech was detected. Please try again.",
        speakError: "Text-to-speech is not supported in this browser.",
        error: "Something went wrong. Please try again."
    },

    hi: {
        navHome: "⌂ होम",
        navAbout: "ⓘ परिचय",
        navHow: "⚙ यह कैसे काम करता है",
        navHistory: "◷ इतिहास",
        stayInformed: "जागरूक रहें",
        sidebarQuote: "जाँचें, बिना सोचे-समझे विश्वास न करें।",
        sidebarBottom: "समझदारी से सोचें।\nजागरूक रहें।",
        welcomeSmall: "नमस्कार!",
        welcomeTitle: "आपका स्वागत है",
        search: "खोजें...",
        heroSmall: "हर बात पर विश्वास न करें...",
        heroTitle: "AI से जाँच करवाएँ!",
        heroDescription: "हमारा AI दावों का विश्लेषण करता है, सबूतों की जाँच करता है और सच जानने में आपकी मदद करता है।",
        heroButton: "जाँच शुरू करें →",
        claimHeading: "अपना दावा लिखें",
        claimPlaceholder: "अपना दावा लिखें या माइक्रोफ़ोन का उपयोग करें...",
        speakButton: "🎙️ बोलें",
        checkButton: "✦ अभी जाँचें →",
        voiceHint: "🎙️ बोलकर दावा दर्ज करने के लिए बोलें बटन दबाएँ।",
        examplesTitle: "⭐ इन उदाहरणों को आज़माएँ:",
        analysisHeading: "▥ विश्लेषण के परिणाम",
        readyStatus: "● AI तैयार है",
        emptyTitle: "आपका ट्रुथ डिटेक्टर तैयार है",
        emptyDescription: "ऊपर कोई दावा लिखें और AI से उसकी जाँच करवाएँ।",
        listenButton: "🔊 निर्णय सुनें",
        stopButton: "⏹ बोलना बंद करें",
        historyHeading: "◷ हाल की जाँच",
        viewAll: "सभी देखें →",
        historyEmpty: "अभी तक कोई जाँच नहीं हुई है।",
        featureOneTitle: "AI आधारित",
        featureOneText: "उन्नत AI विश्लेषण",
        featureTwoTitle: "स्मार्ट सत्यापन",
        featureTwoText: "विश्वसनीय परिणाम",
        featureThreeTitle: "जागरूक रहें",
        featureThreeText: "गलत जानकारी से बचें",
        footerQuote: "समझदारी से सोचें। जागरूक रहें।",
        claimLabel: "दावा",
        verdictLabel: "AI का निर्णय",
        detailLabel: "विस्तृत विश्लेषण",
        pleaseEnter: "कृपया पहले कोई दावा लिखें!",
        tooLong: "आपका दावा बहुत लंबा है। अधिकतम 5000 अक्षर लिखें।",
        analyzing: "AI विश्लेषण कर रहा है...",
        wait: "AI आपके दावे की जाँच कर रहा है...",
        voiceListening: "🔴 सुन रहा है...",
        listeningStatus: "सुन रहा है... अपना दावा बोलें।",
        voiceCaptured: "आपकी आवाज़ सफलतापूर्वक दर्ज हो गई है।",
        voiceEnded: "वॉइस इनपुट बंद हो गया।",
        voiceUnsupported: "इस ब्राउज़र में वॉइस सुविधा उपलब्ध नहीं है। Chrome इस्तेमाल करें।",
        voiceError: "वॉइस पहचानने में समस्या: ",
        noSpeech: "कोई आवाज़ नहीं मिली। कृपया दोबारा कोशिश करें।",
        speakError: "इस ब्राउज़र में टेक्स्ट पढ़ने की सुविधा उपलब्ध नहीं है।",
        error: "कुछ गड़बड़ हुई। कृपया दोबारा कोशिश करें।"
    }
};


function t(key) {
    return translations[currentLanguage][key] ||
        translations.en[key] ||
        key;
}


// =====================================
// LANGUAGE SWITCH
// =====================================

function applyLanguage() {
    document.documentElement.lang =
        currentLanguage === "hi" ? "hi" : "en";

    languageSelect.value = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[currentLanguage][key]) {
            if (key === "heroTitle") {
                element.innerHTML = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = t(key);
    });

    document.querySelectorAll(".example-btn").forEach(button => {
        button.textContent = currentLanguage === "hi"
            ? button.dataset.hi
            : button.dataset.en;
    });

    if (recognition) {
        recognition.lang =
            currentLanguage === "hi" ? "hi-IN" : "en-IN";
    }

    if (voiceStatus && !isListening) {
        voiceStatus.textContent = t("voiceHint");
        voiceStatus.className = "voice-status";
    }

    renderHistory();
}


languageSelect.addEventListener("change", () => {
    stopSpeaking();

    currentLanguage = languageSelect.value;

    localStorage.setItem("factcheck-language", currentLanguage);

    applyLanguage();

    if (currentAnalysis) {
        displayAnalysis(currentClaim, currentAnalysis);
        listenButton.hidden = false;
    } else {
        showEmptyState();
    }
});


// =====================================
// EMPTY STATE
// =====================================

function showEmptyState() {
    results.innerHTML = `
        <div class="empty-state">
            <div class="empty-shield">✓</div>
            <div>
                <h3>${t("emptyTitle")}</h3>
                <p>${t("emptyDescription")}</p>
            </div>
        </div>
    `;
}


// =====================================
// CLAIM VERIFICATION - STREAMING
// =====================================

checkButton.addEventListener("click", verifyClaim);


async function verifyClaim() {
    const claim = claimInput.value.trim();

    if (!claim) {
        results.textContent = t("pleaseEnter");
        claimInput.focus();
        return;
    }

    if (claim.length > 5000) {
        results.textContent = t("tooLong");
        return;
    }

    checkButton.disabled = true;
    checkButton.textContent = t("analyzing");

    listenButton.hidden = true;
    stopListenButton.hidden = true;

    stopSpeaking();

    currentClaim = claim;
    currentAnalysis = "";

    // Show streaming result area immediately
    results.replaceChildren();

    const container = document.createElement("div");
    container.className = "analysis-output";

    const claimLabel = document.createElement("p");
    claimLabel.className = "result-label";
    claimLabel.textContent = t("claimLabel");

    const claimText = document.createElement("p");
    claimText.className = "claim-heading";
    claimText.textContent = claim;

    const explanationLabel = document.createElement("p");
    explanationLabel.className = "result-label";
    explanationLabel.textContent = t("detailLabel");

    const liveText = document.createElement("p");
    liveText.className = "analysis-text";
    liveText.textContent = t("wait");

    container.append(
        claimLabel,
        claimText,
        explanationLabel,
        liveText
    );

    results.appendChild(container);

    try {
        const response = await fetch("/api/verify", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                claim: claim,
                language: currentLanguage
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));

            throw new Error(errorData.error || t("error"));
        }

        if (!response.body) {
            throw new Error("Streaming is not supported by this browser.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        let buffer = "";
        let completed = false;

        while (true) {
            const { value, done } = await reader.read();

            if (done) {
                break;
            }

            buffer += decoder.decode(value, { stream: true });

            const lines = buffer.split("\n");

            buffer = lines.pop() || "";

            for (const line of lines) {
                if (!line.trim()) continue;

                const packet = JSON.parse(line);

                if (packet.error) {
                    throw new Error(packet.error);
                }

                if (packet.response) {
                    currentAnalysis += packet.response;

                    // Update the screen as soon as text arrives
                    liveText.textContent = currentAnalysis;
                }

                if (packet.done) {
                    completed = true;
                }
            }
        }

        // Process any remaining data
        buffer += decoder.decode();

        if (buffer.trim()) {
            const packet = JSON.parse(buffer);

            if (packet.error) {
                throw new Error(packet.error);
            }

            if (packet.response) {
                currentAnalysis += packet.response;
            }

            if (packet.done) {
                completed = true;
            }
        }

        if (!currentAnalysis.trim()) {
            throw new Error(t("error"));
        }

        // Show final formatted result
        displayAnalysis(claim, currentAnalysis);

        // Save in recent checks
        addToHistory(claim, currentAnalysis);

        listenButton.hidden = false;

    } catch (error) {
        console.error("Verification error:", error);

        results.textContent = error.message || t("error");

        currentAnalysis = "";

    } finally {
        checkButton.disabled = false;
        checkButton.textContent = t("checkButton");
    }
}


// =====================================
// DISPLAY ANALYSIS
// =====================================

function displayAnalysis(claim, analysis) {
    results.replaceChildren();

    const container = document.createElement("div");
    container.className = "analysis-output";

    const verdictMatch = analysis.match(
        /Verdict:\s*(True|False|Partly True|Misleading|Unverified)/i
    );

    const verdict = verdictMatch
        ? verdictMatch[1]
        : "Unverified";

    const claimLabel = document.createElement("p");
    claimLabel.className = "result-label";
    claimLabel.textContent = t("claimLabel");

    const claimText = document.createElement("p");
    claimText.className = "claim-heading";
    claimText.textContent = claim;

    const verdictLabel = document.createElement("p");
    verdictLabel.className = "result-label";
    verdictLabel.textContent = t("verdictLabel");

    const verdictText = document.createElement("p");
    verdictText.className = "analysis-text";
    verdictText.textContent = verdict.toUpperCase();

    const explanationLabel = document.createElement("p");
    explanationLabel.className = "result-label";
    explanationLabel.textContent = t("detailLabel");

    const explanation = document.createElement("p");
    explanation.className = "analysis-text";
    explanation.textContent = analysis;

    container.append(
        claimLabel,
        claimText,
        verdictLabel,
        verdictText,
        explanationLabel,
        explanation
    );

    results.appendChild(container);
}


// =====================================
// HISTORY
// =====================================

function addToHistory(claim, analysis) {
    recentChecks.unshift({ claim, analysis });

    recentChecks = recentChecks.slice(0, 8);

    renderHistory();
}


function renderHistory() {
    historyList.replaceChildren();

    if (recentChecks.length === 0) {
        const empty = document.createElement("p");

        empty.className = "history-empty";
        empty.textContent = t("historyEmpty");

        historyList.appendChild(empty);

        return;
    }

    recentChecks.forEach(item => {
        const historyItem = document.createElement("button");

        historyItem.type = "button";
        historyItem.className = "history-item";
        historyItem.textContent = item.claim;

        historyItem.addEventListener("click", () => {
            claimInput.value = item.claim;

            currentClaim = item.claim;
            currentAnalysis = item.analysis;

            displayAnalysis(item.claim, item.analysis);

            listenButton.hidden = false;

            document.getElementById("check").scrollIntoView({
                behavior: "smooth"
            });
        });

        historyList.appendChild(historyItem);
    });
}


// =====================================
// EXAMPLE CLAIM BUTTONS
// =====================================

document.querySelectorAll(".example-btn").forEach(button => {
    button.addEventListener("click", () => {
        claimInput.value = currentLanguage === "hi"
            ? button.dataset.hi
            : button.dataset.en;

        claimInput.focus();

        document.getElementById("check").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// =====================================
// VOICE SEARCH
// =====================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.lang =
        currentLanguage === "hi" ? "hi-IN" : "en-IN";

    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
        isListening = true;

        voiceButton.classList.add("listening");
        voiceButton.textContent = t("voiceListening");

        voiceStatus.textContent = t("listeningStatus");
        voiceStatus.className = "voice-status";
    };

    recognition.onresult = event => {
        let transcript = "";

        for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }

        claimInput.value = transcript;
    };

    recognition.onerror = event => {
        console.error("Voice recognition error:", event.error);

        voiceStatus.textContent =
            event.error === "no-speech"
                ? t("noSpeech")
                : t("voiceError") + event.error;

        voiceStatus.className = "voice-status error";
    };

    recognition.onend = () => {
        isListening = false;

        voiceButton.classList.remove("listening");
        voiceButton.textContent = t("speakButton");

        if (claimInput.value.trim()) {
            voiceStatus.textContent = t("voiceCaptured");
            voiceStatus.className = "voice-status success";
        } else {
            voiceStatus.textContent = t("voiceEnded");
            voiceStatus.className = "voice-status";
        }
    };

} else {
    voiceStatus.textContent = t("voiceUnsupported");
    voiceStatus.className = "voice-status error";
}


voiceButton.addEventListener("click", () => {
    if (!recognition) return;

    try {
        if (isListening) {
            recognition.stop();
        } else {
            recognition.lang =
                currentLanguage === "hi" ? "hi-IN" : "en-IN";

            recognition.start();
        }

    } catch (error) {
        console.error("Voice start error:", error);
    }
});


// =====================================
// VERDICT SPEECH
// =====================================

function stopSpeaking() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    stopListenButton.hidden = true;
}


function getSpeechText() {
    let text = results.innerText || "";

    if (currentLanguage === "hi") {
        text = text
            .replace(/\bPartly True\b/gi, "आंशिक रूप से सही")
            .replace(/\bMisleading\b/gi, "भ्रामक")
            .replace(/\bUnverified\b/gi, "असत्यापित")
            .replace(/\bTrue\b/gi, "सही")
            .replace(/\bFalse\b/gi, "गलत");
    }

    return text;
}


listenButton.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
        alert(t("speakError"));
        return;
    }

    const textToRead = getSpeechText();

    if (!textToRead.trim()) return;

    stopSpeaking();

    const speech = new SpeechSynthesisUtterance(textToRead);

    speech.lang =
        currentLanguage === "hi" ? "hi-IN" : "en-IN";

    speech.rate = currentLanguage === "hi" ? 0.9 : 0.95;
    speech.pitch = 1;

    function chooseVoice() {
        const voices = window.speechSynthesis.getVoices();

        const preferred = voices.find(voice =>
            currentLanguage === "hi"
                ? voice.lang.toLowerCase().startsWith("hi")
                : voice.lang.toLowerCase() === "en-in"
        );

        if (preferred) {
            speech.voice = preferred;
        }
    }

    chooseVoice();

    speech.onstart = () => {
        stopListenButton.hidden = false;
    };

    speech.onend = () => {
        stopListenButton.hidden = true;
    };

    speech.onerror = event => {
        console.error("Speech error:", event.error);
        stopListenButton.hidden = true;
    };

    window.speechSynthesis.speak(speech);
});


stopListenButton.addEventListener("click", stopSpeaking);


// =====================================
// INITIAL SETUP
// =====================================

applyLanguage();
renderHistory();

console.log("FactCheck AI bilingual streaming system loaded.");