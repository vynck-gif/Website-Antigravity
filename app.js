// Rabiloo Digital Health CRM Interactive Script

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. Header Scroll Effect
    const header = document.querySelector(".main-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 3. Mobile Menu Toggle
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            const isVisible = navMenu.style.display === "flex";
            navMenu.style.display = isVisible ? "none" : "flex";
            navMenu.style.flexDirection = "column";
            navMenu.style.position = "absolute";
            navMenu.style.top = "80px";
            navMenu.style.left = "0";
            navMenu.style.width = "100%";
            navMenu.style.background = "#090e18";
            navMenu.style.padding = "20px";
            navMenu.style.borderBottom = "1px solid rgba(255,255,255,0.06)";
            navMenu.style.gap = "16px";
        });
    }

    // 4. Hero Dashboard Tab Switching
    const dbTabs = document.querySelectorAll(".dashboard-tab");
    const dbContents = document.querySelectorAll(".dashboard-content");

    dbTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            dbTabs.forEach(t => t.classList.remove("active"));
            dbContents.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");
            const targetId = tab.getAttribute("data-db-tab");
            const targetContent = document.getElementById(`db-${targetId}`);
            if (targetContent) {
                targetContent.classList.add("active");
            }
            
            // Re-create icons inside tabs if needed
            if (typeof lucide !== "undefined") {
                lucide.createIcons();
            }
        });
    });

    // 5. Key Benefits Persona Tab Switching
    const benefitBtns = document.querySelectorAll("[data-benefit-tab]");
    const benefitContents = document.querySelectorAll(".tab-content");

    benefitBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            benefitBtns.forEach(b => b.classList.remove("active"));
            benefitContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            const targetTab = btn.getAttribute("data-benefit-tab");
            const targetEl = document.getElementById(`benefit-${targetTab}`);
            if (targetEl) {
                targetEl.classList.add("active");
            }

            if (typeof lucide !== "undefined") {
                lucide.createIcons();
            }
        });
    });

    // 6. Testimonials Slider Carousel
    const testimonialCards = document.querySelectorAll(".testimonial-card");
    const dotIndicators = document.querySelectorAll(".dot-indicator");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    let currentSlide = 0;
    const totalSlides = testimonialCards.length;

    const showSlide = (index) => {
        if (testimonialCards.length === 0) return;
        testimonialCards.forEach(c => c.classList.remove("active"));
        dotIndicators.forEach(d => d.classList.remove("active"));

        currentSlide = (index + totalSlides) % totalSlides;
        testimonialCards[currentSlide].classList.add("active");
        if (dotIndicators[currentSlide]) {
            dotIndicators[currentSlide].classList.add("active");
        }
    };

    if (prevBtn && nextBtn && totalSlides > 0) {
        prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
        nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));
        
        dotIndicators.forEach(dot => {
            dot.addEventListener("click", () => {
                const index = parseInt(dot.getAttribute("data-index"));
                showSlide(index);
            });
        });
        
        // Auto rotate testimonials every 8 seconds
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 8000);
    }

    // 7. Modal System (Demo Form Requests)
    const demoModal = document.getElementById("demo-modal");
    const successToast = document.getElementById("success-toast");
    const modalCloseBtn = document.getElementById("modal-close-btn");

    const openModal = (modal) => {
        if (!modal) return;
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Block page scroll
    };

    const closeModal = (modal) => {
        if (!modal) return;
        modal.classList.remove("active");
        document.body.style.overflow = ""; // Restore page scroll
    };

    // Trigger demo modal clicks
    document.querySelectorAll(".btn-demo-trigger").forEach(btn => {
        btn.addEventListener("click", () => openModal(demoModal));
    });

    // Trigger discuss focus clicks
    document.querySelectorAll(".btn-discuss-trigger").forEach(btn => {
        btn.addEventListener("click", () => {
            openModal(demoModal);
            setTimeout(() => {
                const nameInput = document.getElementById("demo-name");
                if (nameInput) nameInput.focus();
            }, 100);
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", () => closeModal(demoModal));
    }

    window.addEventListener("click", (e) => {
        if (e.target === demoModal) closeModal(demoModal);
    });

    // 8. Lead Capture Form Submission Handlers
    const demoForm = document.getElementById("demo-form");
    const leadForm = document.getElementById("lead-form");

    const triggerSuccessNotification = (emailValue) => {
        if (!successToast) return;
        successToast.querySelector(".toast-text p").innerText = `We have sent your confirmation details to: ${emailValue}`;
        successToast.classList.add("active");
        
        setTimeout(() => {
            successToast.classList.remove("active");
        }, 4500);
    };

    if (demoForm) {
        demoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("demo-work-email").value;
            closeModal(demoModal);
            triggerSuccessNotification(email);
            demoForm.reset();
        });
    }

    if (leadForm) {
        leadForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("lead-email").value;
            triggerSuccessNotification(email);
            leadForm.reset();
        });
    }

    // 9. Speech-to-Text Consultation Simulation
    const btnSttRecord = document.getElementById("btn-stt-record");
    const sttWaveform = document.getElementById("stt-waveform");
    const sttStatus = document.getElementById("stt-status");
    const soapNotesDisplay = document.getElementById("soap-notes-display");
    
    let sttSimulationRunning = false;
    let recordTimer = null;
    let typingTimer = null;

    // Simulation clinical dialogues and structured note outputs
    const consultDialogue = [
        "Doctor: Hello Eleanor, how can I help you today?",
        "Patient: I am looking into skin rejuvenation treatments. I notice some fine lines around my eyes.",
        "Doctor: Understood. We have anti-aging laser therapies that promote collagen generation. Have you had laser treatments before?",
        "Patient: No, this would be my first time. Is there any recovery downtime?",
        "Doctor: There is minimal redness for 24 hours. I recommend 3 sessions spaced 4 weeks apart.",
        "Patient: That sounds perfect. Let's schedule it."
    ];

    const structuredSOAP = `
<span class="soap-sec">SUBJECTIVE (Patient complaints):</span>
- Patient Eleanor Vance reports visible fine lines in periorbital regions.
- Expresses interest in non-invasive skin rejuvenation procedures.
- No history of prior clinical laser therapy.

<span class="soap-sec">OBJECTIVE (Clinical observation):</span>
- Mild periorbital skin laxity, Fitzpatrick Skin Type II.
- Secondary skin hydration status is normal. No skin lesions or eczema.

<span class="soap-sec">ASSESSMENT (Diagnosis/Analysis):</span>
- Facial rhytides (fine lines). Suitable candidate for Nd:YAG or Erbium laser resurfacing.

<span class="soap-sec">PLAN (Recommended treatment plan):</span>
- Recommended 3 skin rejuvenation sessions, Downtown clinic branch.
- Schedule sessions 4 weeks apart. Recommended post-visit care: SPF 50+ sunscreen, hydrating serum.
`;

    const runSttSimulation = () => {
        sttSimulationRunning = true;
        btnSttRecord.classList.add("recording");
        sttWaveform.classList.add("recording");
        sttStatus.innerText = "Listening to consultation...";
        soapNotesDisplay.innerHTML = "";

        let dialogueIndex = 0;
        
        const typeNextDialogue = () => {
            if (!sttSimulationRunning) return;

            if (dialogueIndex < consultDialogue.length) {
                // Type a line of dialogue
                const logLine = document.createElement("p");
                logLine.style.marginBottom = "8px";
                logLine.style.fontSize = "0.7rem";
                logLine.style.borderLeft = dialogueIndex % 2 === 0 ? "2px solid var(--brand-teal)" : "2px solid var(--brand-cyan)";
                logLine.style.paddingLeft = "6px";
                logLine.innerText = consultDialogue[dialogueIndex];
                soapNotesDisplay.appendChild(logLine);
                soapNotesDisplay.scrollTop = soapNotesDisplay.scrollHeight;
                
                dialogueIndex++;
                typingTimer = setTimeout(typeNextDialogue, 1600); // interval per line
            } else {
                // Done recording dialogue, simulate EMR SOAP mapping
                sttWaveform.classList.remove("recording");
                sttStatus.innerText = "Transcribed! Generating SOAP document...";
                
                setTimeout(() => {
                    if (!sttSimulationRunning) return;
                    btnSttRecord.classList.remove("recording");
                    sttStatus.innerText = "SOAP Notes Synchronized with EMR";
                    
                    // Type out SOAP notes with typing effect
                    let charIndex = 0;
                    const soapDiv = document.createElement("div");
                    soapDiv.style.marginTop = "12px";
                    soapDiv.style.borderTop = "1px dashed var(--border-glass)";
                    soapDiv.style.paddingTop = "10px";
                    soapNotesDisplay.appendChild(soapDiv);
                    
                    // We load innerHTML immediately since it has tags, but we animate its introduction
                    soapDiv.innerHTML = structuredSOAP;
                    soapNotesDisplay.scrollTop = soapNotesDisplay.scrollHeight;
                    
                    sttSimulationRunning = false;
                }, 1000);
            }
        };

        typeNextDialogue();
    };

    const stopSttSimulation = () => {
        sttSimulationRunning = false;
        clearTimeout(typingTimer);
        btnSttRecord.classList.remove("recording");
        sttWaveform.classList.remove("recording");
        sttStatus.innerText = "Recording cancelled";
        soapNotesDisplay.innerHTML = "Recording reset. Click the mic button to start simulated transcription.";
    };

    if (btnSttRecord) {
        btnSttRecord.addEventListener("click", () => {
            if (sttSimulationRunning) {
                stopSttSimulation();
            } else {
                runSttSimulation();
            }
        });
    }

    // 10. Waiting Room Signage Display Control
    const signageBtns = document.querySelectorAll("[data-signage-layout]");
    const tvScreenView = document.getElementById("tv-screen-view");
    const tvClock = document.getElementById("tv-clock");

    // Dynamic contents for the virtual waiting room display
    const signageViews = {
        queue: `
            <div class="queue-screen">
                <div class="queue-column">
                    <h5>Now Serving</h5>
                    <div class="queue-row-item">
                        <span class="queue-num">P042</span>
                        <span class="queue-room">Room 3</span>
                    </div>
                    <div class="queue-row-item">
                        <span class="queue-num">P043</span>
                        <span class="queue-room">Room 1</span>
                    </div>
                </div>
                <div class="queue-column">
                    <h5>Waiting</h5>
                    <div class="queue-row-item">
                        <span class="queue-num">P044</span>
                        <span class="queue-desc">Aesthetic</span>
                    </div>
                    <div class="queue-row-item">
                        <span class="queue-num">P045</span>
                        <span class="queue-desc">Consulting</span>
                    </div>
                </div>
            </div>
        `,
        promo: `
            <div class="promo-screen">
                <h4>Summer Skincare Rejuvenation</h4>
                <p>Buy 2 Sessions, Get 1 Free</p>
                <div class="promo-badge">Limited Time Offer</div>
            </div>
        `,
        feedback: `
            <div class="feedback-screen">
                <div class="feedback-text">
                    <h4>Share Your Experience</h4>
                    <p>Scan this QR code to complete our patient satisfaction survey.</p>
                </div>
                <div class="qr-box-mock">
                    <div class="qr-row">
                        <div class="qr-pixel corner"></div>
                        <div class="qr-pixel"></div>
                        <div class="qr-pixel corner"></div>
                    </div>
                    <div class="qr-row" style="justify-content:center;">
                        <div class="qr-pixel" style="width:14px; height:14px; background:%23000;"></div>
                    </div>
                    <div class="qr-row">
                        <div class="qr-pixel corner"></div>
                        <div class="qr-pixel"></div>
                        <div class="qr-pixel corner"></div>
                    </div>
                </div>
            </div>
        `
    };

    signageBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            signageBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const viewKey = btn.getAttribute("data-signage-layout");
            if (tvScreenView && signageViews[viewKey]) {
                tvScreenView.innerHTML = signageViews[viewKey];
            }
        });
    });

    // Update time clock on the TV Signage Mockup
    const updateTvClock = () => {
        if (!tvClock) return;
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // hour '0' should be '12'
        const minutesStr = minutes < 10 ? '0' + minutes : minutes;
        tvClock.innerText = `${hours}:${minutesStr} ${ampm}`;
    };

    updateTvClock();
    setInterval(updateTvClock, 30000); // update clock every 30s

    // 11. Scroll-triggered Numerical Counters
    const metricsGrid = document.querySelector(".metrics-numbers");
    const nums = document.querySelectorAll(".metric-num-card .num");
    let animationTriggered = false;

    const runCounters = () => {
        nums.forEach(num => {
            const rawVal = num.innerText;
            const targetVal = parseFloat(num.getAttribute("data-val"));
            const suffix = rawVal.replace(/[0-9.+-]/g, ""); // extract %, hrs, etc.
            const isNegative = rawVal.startsWith("-");
            
            let current = 0;
            const step = targetVal / 40;
            const interval = setInterval(() => {
                current += step;
                if (current >= targetVal) {
                    clearInterval(interval);
                    num.innerText = `${isNegative ? '-' : ''}${targetVal}${suffix}`;
                } else {
                    const roundedVal = Number(current.toFixed(1)).toString();
                    num.innerText = `${isNegative ? '-' : ''}${roundedVal}${suffix}`;
                }
            }, 25);
        });
    };

    if (metricsGrid && typeof IntersectionObserver !== "undefined") {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animationTriggered) {
                    animationTriggered = true;
                    runCounters();
                }
            });
        }, { threshold: 0.2 });

        observer.observe(metricsGrid);
    }
});
