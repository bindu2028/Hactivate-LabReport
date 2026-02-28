document.addEventListener('DOMContentLoaded', () => {

    const translations = {
        "en": {
            "nav_analyze": "Analyze Report", "nav_insights": "Health Insights", "nav_export": "Export PDF summary", "nav_consult": "Find a Doctor",
            "hero_title_1": "Understand your health,", "hero_title_2": "stress-free.",
            "hero_desc": "Upload your lab report PDF to get a clear, human-friendly summary of your diagnostic data based on standard medical benchmarks.",
            "upload_title": "Drag & Drop your Lab Report", "upload_desc_1": "or", "upload_desc_2": "browse your files", "upload_desc_3": "(PDF only)",
            "analyzing": "Analyzing diagnostic data...",
            "insights_title_1": "Your", "insights_title_2": "Health Insights",
            "insights_desc": "Track your wellness journey with detailed analytics and historical data over time.",
            "insights_empty": "No health insights available. Please analyze a lab report first.",
            "consult_title_1": "Find a", "consult_title_2": "Specialist",
            "consult_desc": "Based on your latest lab results, we recommend consulting with these top-rated specialists near you.",
            "dr_smith_desc": "Expert in managing cholesterol and cardiovascular health.",
            "dr_lee_desc": "Specializes in diabetes management and metabolic disorders.",
            "book_apt": "Book Appointment", "dyn_analysis_summary": "Analysis Summary", "dyn_key_findings": "Key Findings",
            "dyn_no_metrics": "No specific metrics extracted.", "dyn_gen_recs": "General Recommendations", "dyn_analyze_another": "Analyze Another Report",
            "dyn_overall_health": "Overall Health Score", "dyn_focus_areas": "Focus Areas"
        },
        "hi": {
            "nav_analyze": "रिपोर्ट विश्लेषण", "nav_insights": "स्वास्थ्य अंतर्दृष्टि", "nav_export": "PDF निर्यात करें", "nav_consult": "डॉक्टर खोजें",
            "hero_title_1": "अपने स्वास्थ्य को समझें,", "hero_title_2": "तनाव मुक्त।",
            "hero_desc": "मानक चिकित्सा बेंचमार्क के आधार पर अपने डायग्नोस्टिक डेटा का स्पष्ट, मानव-अनुकूल सारांश प्राप्त करने के लिए अपनी लैब रिपोर्ट पीडीएफ अपलोड करें।",
            "upload_title": "अपनी लैब रिपोर्ट को ड्रैग और ड्रॉप करें", "upload_desc_1": "या", "upload_desc_2": "अपनी फाइलें ब्राउज़ करें", "upload_desc_3": "(केवल PDF)",
            "analyzing": "नैदानिक डेटा का विश्लेषण किया जा रहा है...",
            "insights_title_1": "आपकी", "insights_title_2": "स्वास्थ्य अंतर्दृष्टि",
            "insights_desc": "समय के साथ विस्तृत विश्लेषिकी और ऐतिहासिक डेटा के साथ अपनी कल्याण यात्रा को ट्रैक करें।",
            "insights_empty": "कोई स्वास्थ्य अंतर्दृष्टि उपलब्ध नहीं है। कृपया पहले एक लैब रिपोर्ट का विश्लेषण करें।",
            "consult_title_1": "एक", "consult_title_2": "विशेषज्ञ खोजें",
            "consult_desc": "आपके नवीनतम लैब परिणामों के आधार पर, हम आपके आस-पास के इन शीर्ष-रेटेड विशेषज्ञों से परामर्श करने की सलाह देते हैं।",
            "dr_smith_desc": "कोलेस्ट्रॉल और हृदय स्वास्थ्य के प्रबंधन में विशेषज्ञ।",
            "dr_lee_desc": "मधुमेह प्रबंधन और चयापचय संबंधी विकारों में माहिर।",
            "book_apt": "अपॉइंटमेंट बुक करें", "dyn_analysis_summary": "विश्लेषण सारांश", "dyn_key_findings": "मुख्य निष्कर्ष",
            "dyn_no_metrics": "कोई विशिष्ट मेट्रिक्स नहीं निकाला गया।", "dyn_gen_recs": "सामान्य सिफारिशें", "dyn_analyze_another": "दूसरी रिपोर्ट का विश्लेषण करें",
            "dyn_overall_health": "समग्र स्वास्थ्य स्कोर", "dyn_focus_areas": "फोकस क्षेत्र"
        },
        "ta": {
            "nav_analyze": "அறிக்கையை பகுப்பாய்வு செய்", "nav_insights": "சுகாதார நுண்ணறிவு", "nav_export": "PDF ஐப் பதிவிறக்கு", "nav_consult": "மருத்துவரைக் கண்டுபிடி",
            "hero_title_1": "உங்கள் ஆரோக்கியத்தைப் புரிந்து கொள்ளுங்கள்,", "hero_title_2": "மன அழுத்தம் இல்லாமல்.",
            "hero_desc": "நிலையான மருத்துவ வரையறைகளின் அடிப்படையில் உங்கள் கண்டறியும் தரவுகளின் தெளிவான சுருக்கத்தைப் பெற உங்கள் ஆய்வக அறிக்கை PDF ஐப் பதிவேற்றவும்.",
            "upload_title": "உங்கள் ஆய்வக அறிக்கையை இழுத்து விடவும்", "upload_desc_1": "அல்லது", "upload_desc_2": "உங்கள் கோப்புகளை உலாவவும்", "upload_desc_3": "(PDF மட்டும்)",
            "analyzing": "கண்டறியும் தரவு பகுப்பாய்வு செய்யப்படுகிறது...",
            "insights_title_1": "உங்கள்", "insights_title_2": "சுகாதார நுண்ணறிவு",
            "insights_desc": "காலப்போக்கில் விரிவான பகுப்பாய்வு மற்றும் வரலாற்றுத் தரவுகளுடன் உங்கள் ஆரோக்கிய பயணத்தைக் கண்காணிக்கவும்.",
            "insights_empty": "சுகாதார நுண்ணறிவு எதுவும் கிடைக்கவில்லை. முதலில் ஆய்வக அறிக்கையை பகுப்பாய்வு செய்யவும்.",
            "consult_title_1": "ஒரு", "consult_title_2": "நிபுணரைக் கண்டுபிடி",
            "consult_desc": "உங்கள் சமீபத்திய ஆய்வக முடிவுகளின் அடிப்படையில், உங்களுக்கு அருகிலுள்ள இந்த சிறந்த நிபுணர்களைக் கலந்தாலோசிக்க பரிந்துரைக்கிறோம்.",
            "dr_smith_desc": "கொலஸ்ட்ரால் மற்றும் இருதய ஆரோக்கியத்தை நிர்வகிப்பதில் நிபுணர்.",
            "dr_lee_desc": "நீரிழிவு மேலாண்மை மற்றும் வளர்சிதை மாற்றக் கோளாறுகளில் நிபுணத்துவம் பெற்றவர்.",
            "book_apt": "சந்திப்பை பதிவு செய்ய", "dyn_analysis_summary": "பகுப்பாய்வு சுருக்கம்", "dyn_key_findings": "முக்கிய கண்டுபிடிப்புகள்",
            "dyn_no_metrics": "குறிப்பிட்ட அளவீடுகள் எதுவும் எடுக்கப்படவில்லை.", "dyn_gen_recs": "பொதுவான பரிந்துரைகள்", "dyn_analyze_another": "மற்றொரு அறிக்கையை பகுப்பாய்வு செய்",
            "dyn_overall_health": "ஒட்டுமொத்த சுகாதார மதிப்பெண்", "dyn_focus_areas": "கவனம் செலுத்தும் பகுதிகள்"
        },
        "te": {
            "nav_analyze": "నివేదికను విశ్లేషించండి", "nav_insights": "ఆరోగ్య అంతర్దృష్టులు", "nav_export": "PDFని ఎగుమతి చేయండి", "nav_consult": "డాక్టర్ని కనుగొనండి",
            "hero_title_1": "మీ ఆరోగ్యాన్ని అర్థం చేసుకోండి,", "hero_title_2": "ఒత్తిడి లేకుండా.",
            "hero_desc": "ప్రామాణిక వైద్య బెంచ్‌మార్క్‌ల ఆధారంగా మీ రోగనిర్ధారణ డేటా యొక్క స్పష్టమైన సారాంశాన్ని పొందడానికి మీ ల్యాబ్ రిపోర్ట్ PDFని అప్‌లోడ్ చేయండి.",
            "upload_title": "మీ ల్యాబ్ నివేదికను లాగండి & వదలండి", "upload_desc_1": "లేదా", "upload_desc_2": "మీ ఫైళ్లను బ్రౌజ్ చేయండి", "upload_desc_3": "(PDF మాత్రమే)",
            "analyzing": "రోగనిర్ధారణ డేటాను విశ్లేషిస్తోంది...",
            "insights_title_1": "మీ", "insights_title_2": "ఆరోగ్య అంతర్దృష్టులు",
            "insights_desc": "కాలక్రమేణా వివరణాత్మక విశ్లేషణలు మరియు చారిత్రక డేటాతో మీ వెల్నెస్ ప్రయాణాన్ని ట్రాక్ చేయండి.",
            "insights_empty": "ఆరోగ్య అంతర్దృష్టులు ఏవీ అందుబాటులో లేవు. దయచేసి ముందుగా ల్యాబ్ నివేదికను విశ్లేషించండి.",
            "consult_title_1": "ఒక", "consult_title_2": "నిపుణుడిని కనుగొనండి",
            "consult_desc": "మీ తాజా ల్యాబ్ ఫలితాల ఆధారంగా, మీకు సమీపంలో ఉన్న ఈ అగ్రశ్రేణి నిపుణులను సంప్రదించమని మేము సిఫార్సు చేస్తున్నాము.",
            "dr_smith_desc": "కొలెస్ట్రాల్ మరియు హృదయ ఆరోగ్యాన్ని నిర్వహించడంలో నిపుణుడు.",
            "dr_lee_desc": "మధుమేహం నిర్వహణ మరియు జీవక్రియ రుగ్మతలలో నైపుణ్యం.",
            "book_apt": "అపాయింట్‌మెంట్ బుక్ చేయండి", "dyn_analysis_summary": "విశ్లేషణ సారాంశం", "dyn_key_findings": "ముఖ్య అన్వేషణలు",
            "dyn_no_metrics": "నిర్దిష్ట కొలమానాలు ఏవీ సంగ్రహించబడలేదు.", "dyn_gen_recs": "సాధారణ సిఫార్సులు", "dyn_analyze_another": "మరొక నివేదికను విశ్లేషించండి",
            "dyn_overall_health": "మొత్తం ఆరోగ్య స్కోరు", "dyn_focus_areas": "దృష్టి ప్రాంతాలు"
        }
    };

    let currentLang = 'en';

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang] && translations[currentLang][key]) {
                el.textContent = translations[currentLang][key];
            }
        });
    }

    let lastUploadedFile = null;

    document.getElementById('language-select').addEventListener('change', function () {
        currentLang = this.value;
        applyTranslations();

        // If an analysis has already been done, re-trigger it to get the translated backend payload
        if (lastUploadedFile && !document.getElementById('results').classList.contains('hidden')) {
            // Briefly show loader so it feels like a real language switch request
            document.getElementById('results').classList.add('hidden');
            document.getElementById('loader').classList.remove('hidden');
            uploadAndAnalyze(lastUploadedFile);
        }
    });

    applyTranslations();

    const uploadContainer = document.getElementById('upload-container');
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const loader = document.getElementById('loader');
    const resultsContainer = document.getElementById('results');

    // View Switching Logic
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.view-section');

    function switchView(viewId) {
        sections.forEach(sec => sec.classList.add('hidden'));
        document.getElementById(viewId).classList.remove('hidden');
        // Re-trigger icon rendering for new views if needed
        if (window.lucide) window.lucide.createIcons();
    }

    document.getElementById('nav-analyze').addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
        switchView('view-analyze');
    });

    document.getElementById('nav-insights').addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
        switchView('view-insights');
        // Show insights only if available
        if (window.healthInsightsData) {
            renderInsights(window.healthInsightsData);
            document.getElementById('insights-content').style.display = '';
            document.getElementById('insights-empty').style.display = 'none';
        } else {
            document.getElementById('insights-content').style.display = 'none';
            document.getElementById('insights-empty').style.display = '';
        }
    });

    document.getElementById('nav-consult').addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
        switchView('view-consult');
    });

    document.getElementById('nav-export').addEventListener('click', (e) => {
        e.preventDefault();
        window.print(); // Triggers the browser's native print to PDF functionality!
    });

    // Drag and drop setup
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadContainer.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        uploadContainer.addEventListener(eventName, () => {
            uploadContainer.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadContainer.addEventListener(eventName, () => {
            uploadContainer.classList.remove('dragover');
        }, false);
    });

    uploadContainer.addEventListener('drop', handleDrop, false);

    // Click to upload
    uploadZone.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
            handleFiles(this.files);
        }
    });

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    function handleFiles(files) {
        const file = files[0];
        if (file.type !== 'application/pdf') {
            alert('Please upload a PDF file.');
            return;
        }

        // Hide upload, show loader
        uploadContainer.classList.add('hidden');
        resultsContainer.classList.add('hidden');
        loader.classList.remove('hidden');

        lastUploadedFile = file;
        uploadAndAnalyze(file);
    }

    async function uploadAndAnalyze(file) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('lang', currentLang);

        try {
            const response = await fetch('http://localhost:8000/api/analyze-report', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error || 'Server error occurred');
            }

            const data = await response.json();
            renderResults(data);
            // Save health insights for insights view
            window.healthInsightsData = data;

        } catch (error) {
            alert('Error analyzing report: ' + error.message);
            // Reset UI
            loader.classList.add('hidden');
            uploadContainer.classList.remove('hidden');
        }
    }

    function renderResults(data) {
        // Hide loader, show results
        loader.classList.add('hidden');
        resultsContainer.classList.remove('hidden');

        let metricsHtml = '';
        if (data.metrics && data.metrics.length > 0) {
            metricsHtml = `<div class="metrics-grid">`;
            data.metrics.forEach(metric => {
                const statusClass = metric.status.toLowerCase() === 'abnormal' ? 'status-abnormal' : 'status-normal';
                metricsHtml += `
                    <div class="metric-item ${statusClass}">
                        <div class="metric-header">
                            <span class="metric-name">${metric.test_name}</span>
                            <span class="status-badge">${metric.status}</span>
                        </div>
                        <div class="metric-value">${metric.value} <span style="font-size:0.8em;opacity:0.7">${metric.unit || ''}</span></div>
                        <div class="metric-explanation">${metric.explanation}</div>
                    </div>
                `;
            });
            metricsHtml += `</div>`;
        }

        resultsContainer.innerHTML = `
            <div class="result-card">
                <h2 data-i18n="dyn_analysis_summary">Analysis Summary</h2>
                <div class="summary-text">${data.summary || 'No summary available.'}</div>
            </div>
            <div class="result-card">
                <h2 data-i18n="dyn_key_findings">Key Findings</h2>
                ${metricsHtml || '<p data-i18n="dyn_no_metrics">No specific metrics extracted.</p>'}
            </div>
            ${data.recommendations ? `
            <div class="recommendations">
                <h3 data-i18n="dyn_gen_recs">General Recommendations</h3>
                <p>${data.recommendations}</p>
            </div>
            ` : ''}
            <div style="margin-top: 2rem; text-align: center;">
                <button onclick="location.reload()" data-i18n="dyn_analyze_another" style="background:var(--primary-color);color:white;border:none;padding:1rem 2rem;border-radius:12px;cursor:pointer;font-weight:600;font-family:inherit;">Analyze Another Report</button>
            </div>
        `;
        applyTranslations();
    }

    // Render Health Insights dynamically
    function renderInsights(data) {
        let html = '';
        html += `<div class="result-card">
            <h2 data-i18n="dyn_overall_health">Overall Health Score</h2>
            <div style="font-size: 3rem; font-weight: bold; color: var(--primary-color); margin: 1rem 0;">
                ${data.health_score ? data.health_score : 'N/A'}/100</div>
            <p style="color:var(--text-muted)">${data.health_comment || ''}</p>
        </div>`;
        if (data.focus_areas && data.focus_areas.length > 0) {
            html += `<div class="result-card">
                <h2 data-i18n="dyn_focus_areas">Focus Areas</h2>
                <ul style="list-style: none; padding: 0; margin-top: 1rem;">`;
            data.focus_areas.forEach(area => {
                const icon = area.status === 'good' ? 'trending-up' : 'trending-down';
                const color = area.status === 'good' ? 'var(--success-text)' : 'var(--danger-text)';
                html += `<li style="padding: 10px 0; border-bottom: 1px solid var(--border-color); display:flex; align-items:center;">
                    <i data-lucide="${icon}" style="color:${color}; width:18px; margin-right:12px;"></i> ${area.name}
                </li>`;
            });
            html += `</ul></div>`;
        }
        document.getElementById('insights-content').innerHTML = html;
        if (window.lucide) window.lucide.createIcons();
        applyTranslations();
    }
});
