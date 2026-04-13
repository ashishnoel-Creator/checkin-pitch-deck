document.addEventListener('DOMContentLoaded', () => {

    // --- SETUP & DATA ---
    let currentSlideIndex = 0;
    const slideData = [
        { number: '01', title: 'Title Page' },
        { number: '02', title: 'The Problem' },
        { number: '03', title: 'Our Solution' },
        { number: '04', title: 'The Ecosystem' },
        { number: '05', title: 'Market Opportunity' },
        { number: '06', title: 'Business Model' },
        { number: '07', title: 'Competitive Advantage' },
        { number: '08', title: 'Go-To-Market' },
        { number: '09', title: 'Roadmap' },
        { number: '10', title: 'Checkin Stack' },
    ];
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    // --- ELEMENT SELECTION ---
    const slideContainer = document.querySelector('.slide-container');
    const backButton = document.querySelector('.back-button');
    const nextButton = document.querySelector('.next-button');
    const navCenter = document.querySelector('.nav-center');
    const slideMenu = document.querySelector('.slide-menu');
    const slideNumberEl = document.querySelector('.slide-number');
    const slideTitleEl = document.querySelector('.slide-title');
    const dotsContainer = document.querySelector('.dots');
    // --- DYNAMIC SIZING LOGIC ---
// This code makes the layout robust, no matter how many slides we have.
if (totalSlides > 0) {
    slideContainer.style.width = `${totalSlides * 100}%`;
    slides.forEach(slide => {
        slide.style.width = `${100 / totalSlides}%`;
    });
}
    
    // --- NEW: DYNAMIC SIZING LOGIC ---
    // This code makes the layout robust, no matter how many slides we have.
    if (totalSlides > 0) {
        slideContainer.style.width = `${totalSlides * 100}%`;
        slides.forEach(slide => {
            slide.style.width = `${100 / totalSlides}%`;
        });
    }

    // --- FUNCTIONS ---
    function goToSlide(slideIndex) {
        if (slideIndex < 0 || slideIndex >= totalSlides) return;
        currentSlideIndex = slideIndex;
        // The translateX calculation is now also more robust.
        slideContainer.style.transform = `translateX(-${slideIndex * (100 / totalSlides)}%)`;
        updateNavigation();
    }

    function updateNavigation() {
        // Update slide number and title
        if (slideData[currentSlideIndex]) {
            slideNumberEl.textContent = `${slideData[currentSlideIndex].number}:`;
            slideTitleEl.textContent = slideData[currentSlideIndex].title;
        }

        // Update button visibility
        backButton.classList.toggle('hidden', currentSlideIndex === 0);
        nextButton.classList.toggle('hidden', currentSlideIndex === slideData.length - 1);
        
        // --- NEW: Dynamically create the dots ---
        dotsContainer.innerHTML = ''; // Clear existing dots
        for (let i = 0; i < slideData.length; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === currentSlideIndex) {
                dot.classList.add('active');
            }
            dotsContainer.appendChild(dot);
        }
        // --- End of new code ---

        document.querySelectorAll('.slide-menu-item').forEach((item, index) => {
            item.classList.toggle('active-item', index === currentSlideIndex);
        });
    }
    function buildSlideMenu() {
        const menuList = document.createElement('ul');
        menuList.className = 'slide-menu-list';
        slideData.forEach((data, index) => {
            const menuItem = document.createElement('li');
            menuItem.className = 'slide-menu-item';
            const button = document.createElement('button');
            button.innerHTML = `<span class="slide-number">${data.number}:</span> ${data.title}`;
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                goToSlide(index);
                slideMenu.classList.remove('active');
            });
            menuItem.appendChild(button);
            menuList.appendChild(menuItem);
        });
        slideMenu.innerHTML = '';
        slideMenu.appendChild(menuList);
    }
    
    function initializeIconShuffle() {
        const iconContainer = document.querySelector('.shuffling-icons');
        if (!iconContainer) return;
        const icons = iconContainer.querySelectorAll('i');
        feather.replace({ width: '100%', height: '100%' });
        
        const svgs = iconContainer.querySelectorAll('svg');
        if (svgs.length === 0) return;
        svgs.forEach(svg => svg.classList.add('icon'));
        
        let currentIconIndex = 0;
        svgs[currentIconIndex].classList.add('active');

        function shuffle() {
            svgs[currentIconIndex].classList.remove('active');
            currentIconIndex = (currentIconIndex + 1) % svgs.length;
            svgs[currentIconIndex].classList.add('active');
        }
        setInterval(shuffle, 2000);
    }

    function initializeModals() {
        const modalTriggers = document.querySelectorAll('[data-title], [data-matrix], [data-phase]');
        const modalOverlay = document.querySelector('.modal-overlay');
        if(!modalOverlay) return;
        const modalCloseButton = modalOverlay.querySelector('.modal-close-button');
        const modalImageContainer = modalOverlay.querySelector('.modal-image-container');
        const modalTextContent = modalOverlay.querySelector('.modal-text-content');
        const modalImage = modalOverlay.querySelector('.modal-image-container img');

        // Data for Competition Matrices
        const matrixData = {
            'empowerment': {
                title: 'Engagement vs. Empowerment',
                yAxis: 'High Engagement|Low Engagement',
                xAxis: 'Venue Controlled|Venue Empowered',
                quadrants: {
                    'top-right': '<div class="competitor" id="checkin-competitor"><i data-feather="star"></i>Checkin</div>',
                    'top-left': '<div class="competitor">Aggregators</div>',
                    'bottom-right': '<div class="competitor">Indian SaaS</div>',
                    'bottom-left': ''
                }
            },
            'utility': {
                title: 'Gamification vs. Group Utility',
                yAxis: 'High Utility|Low Utility',
                xAxis: 'Low Gamification|Rich Gamification',
                quadrants: {
                    'top-right': '<div class="competitor" id="checkin-competitor"><i data-feather="star"></i>Checkin</div>',
                    'top-left': '<div class="competitor">Global Loyalty</div>',
                    'bottom-right': '',
                    'bottom-left': '<div class="competitor">Deals Platforms</div>'
                }
            },
            'roi': {
                title: 'Venue ROI vs. Retention Focus',
                yAxis: 'High ROI (Low Cost)|Low ROI (High Cost)',
                xAxis: 'Low Retention Focus|High Retention Focus',
                quadrants: {
                    'top-right': '<div class="competitor" id="checkin-competitor"><i data-feather="star"></i>Checkin</div>',
                    'top-left': '<div class="competitor">Indian SaaS</div>',
                    'bottom-right': '<div class="competitor">Global Suites</div>',
                    'bottom-left': '<div class="competitor">Aggregators</div>'
                }
            }
        };
        // Data for Roadmap Phases
        const roadmapData = {
            'phase1': {
                title: 'Phase 1 (0-6M): Ignite Engagement',
                details: [
                    '<b>Users:</b> Seamless QR Check-in, Dynamic Group Quests, Full Credit Pooling & Instant Redemption, Bill Split.',
                    '<b>Venues:</b> Freemium Portal, Easy Quest Creation, Core Analytics, RM Onboarding.',
                    '<b>Outcome:</b> Validate core retention loop & achieve Product-Market Fit in Bengaluru.'
                ]
            },
            'phase2': {
                title: 'Phase 2 (6-12M): Deepen Loyalty & Expand',
                details: [
                    '<b>Users:</b> Dual Wallet System, Wi-Fi Integration Pilot, Basic Event Discovery, Lucky Draws.',
                    '<b>Venues:</b> Enhanced Analytics (ROI), More Quest Options, Basic Event Management.',
                    '<b>Outcome:</b> Boost user retention and test geographic expansion playbook.'
                ]
            },
            'phase3': {
                title: 'Phase 3 (1-2Y): Scale & Monetize',
                details: [
                    '<b>Users:</b> Global Credits (GCs) Wallet, In-App Ordering Pilot, Collectable "Event Passports".',
                    '<b>Venues:</b> Launch Global Credits Ad Platform (Beta), Advanced CRM, introduce internal Plugin Architecture.',
                    '<b>Outcome:</b> Achieve multi-city scale and validate the ad platform as a new revenue stream.'
                ]
            },
            'phase4': {
                title: 'Phase 4 (2-4Y): The Comprehensive Solution',
                details: [
                    '<b>Platform:</b> Mature In-App Ordering, Full Event Management & Ticketing, explore Checkin POS Solutions.',
                    '<b>Ecosystem:</b> Expand Plugin & Theme Marketplace for 3rd-party developers.',
                    '<b>Outcome:</b> Dominate the engagement market and begin disrupting incumbents on multiple fronts.'
                ]
            },
            'phase5': {
                title: 'Phase 5 (4Y+): Ecosystem Leader',
                details: [
                    '<b>Global:</b> International market expansion.',
                    '<b>Services:</b> Integrated Delivery Solutions, Full Proprietary POS Suite, Advanced AI across all services.',
                    '<b>Outcome:</b> Redefine the global F&B lifecycle with a superior community-first model.'
                ]
            }
        };

        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const matrixId = trigger.dataset.matrix;
                const fact = trigger.dataset.fact;
                const phaseId = trigger.dataset.phase;
                const title = trigger.dataset.title;
                const consequence = trigger.dataset.consequence;
                const imgSrc = trigger.dataset.imgSrc;
                const details = trigger.dataset.details;

                let contentHTML = '';

                if (matrixId) {
                    // Matrix modal logic
                    const data = matrixData[matrixId];
                    modalOverlay.classList.add('chart-mode');
                    modalImageContainer.style.display = 'none';
                    contentHTML = `
                        <div class="quadrant-chart-container">
                            <h3 class="matrix-title">${data.title}</h3>
                            <div class="quadrant-chart">
                                <div class="quadrant-axis y-axis"><span>${data.yAxis.split('|')[0]}</span><span>${data.yAxis.split('|')[1]}</span></div>
                                <div class="quadrant-grid">
                                    <div class="quadrant">${data.quadrants['top-left']}</div>
                                    <div class="quadrant">${data.quadrants['top-right']}</div>
                                    <div class="quadrant">${data.quadrants['bottom-left']}</div>
                                    <div class="quadrant">${data.quadrants['bottom-right']}</div>
                                </div>
                                <div class="quadrant-axis x-axis"><span>${data.xAxis.split('|')[0]}</span><span>${data.xAxis.split('|')[1]}</span></div>
                            </div>
                        </div>
                    `;
                } else if (fact && consequence) {
                    // Problem modal logic
                    modalOverlay.classList.remove('chart-mode');
                    modalImageContainer.style.display = 'block';
                    if (imgSrc && modalImage) modalImage.src = imgSrc;
                    contentHTML = `
                        <h3 class="modal-title">${title}</h3>
                        <div class="modal-detail"><h4>Supporting Fact:</h4><p>${fact}</p></div>
                        <div class="modal-detail"><h4>Consequence:</h4><p>${consequence}</p></div>
                    `;
                } else if (details) {
                    // Solution modal logic
                    modalOverlay.classList.remove('chart-mode');
                    modalImageContainer.style.display = 'block';
                    if (imgSrc && modalImage) modalImage.src = imgSrc;
                    const detailItems = details.split('|');
                    contentHTML = `<h3 class="modal-title">${title}</h3><ul class="pillar-keywords" style="text-align: left;">`;
                    detailItems.forEach(item => { contentHTML += `<li>${item}</li>`; });
                    contentHTML += '</ul>';
                } else if (phaseId) {
                    // Roadmap modal logic
                    const data = roadmapData[phaseId];
                    modalOverlay.classList.add('chart-mode');
                    modalImageContainer.style.display = 'none';
                    contentHTML += `<h3 class="modal-title">${data.title}</h3>`;
                    contentHTML += '<ul class="pillar-keywords" style="text-align: left; padding-left: 0;">';
                    data.details.forEach(item => {
                        contentHTML += `<li>${item}</li>`;
                    });
                    contentHTML += '</ul>';
                }

                if (contentHTML) {
                    modalTextContent.innerHTML = contentHTML;
                    modalOverlay.classList.add('active');
                    feather.replace();
                }
            });
        });

        function closeModal() {
            modalOverlay.classList.remove('active');
        }

        modalCloseButton.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }
    function initializeSlide4() {
        const slide4 = document.getElementById('slide-4');
        if(!slide4) return;
        const initialView = slide4.querySelector('#initial-view');
        const allViews = slide4.querySelectorAll('.ecosystem-view');
        const hubCards = slide4.querySelectorAll('.hub-card[data-target]');
        const closeButton = slide4.querySelector('.slide-4-close-button');

        function showLoop(targetId) {
            allViews.forEach(v => v.style.display = 'none');
            const targetView = document.getElementById(targetId);
            if(targetView) targetView.style.display = 'flex';
            closeButton.classList.add('active');
            feather.replace();
        }

        function showInitialView() {
            allViews.forEach(v => v.style.display = 'none');
            closeButton.classList.remove('active');
            initialView.style.display = 'flex';
        }

        hubCards.forEach(card => {
            card.addEventListener('click', () => {
                showLoop(card.dataset.target);
            });
        });
        closeButton.addEventListener('click', showInitialView);
        showInitialView();
    }

    // --- INITIALIZATION ---
    buildSlideMenu();
    updateNavigation();
    initializeIconShuffle();
    initializeModals();
    initializeSlide4();

    // --- EVENT LISTENERS ---
    nextButton.addEventListener('click', () => goToSlide(currentSlideIndex + 1));
    backButton.addEventListener('click', () => goToSlide(currentSlideIndex - 1));
    navCenter.addEventListener('click', (e) => {
        e.stopPropagation();
        slideMenu.classList.toggle('active');
    });
    document.addEventListener('click', () => slideMenu.classList.remove('active'));
// --- SLIDE 10 CHECKIN STACK LOGIC ---
function initializeStack() {
    const stackLayers = document.querySelectorAll('.stack-layer');
    const detailsPanel = document.querySelector('.stack-details-panel .details-content');
    if (!stackLayers.length || !detailsPanel) return;

    const stackData = {
        'foundation': {
            title: 'Layer 1: Foundation',
            features: ['QR Check-in (Web & Native)', 'Core Quest Engine', 'Dual Rewards (Credits & Stars)', 'Basic Community Features', 'Freemium Venue Portal']
        },
        'social': {
            title: 'Layer 2: Social & Utility',
            features: ['"Current Table Pot"', 'Comprehensive Credit Pooling', 'Integrated Bill Splitting', 'Friend Activity Feeds']
        },
        'monetization': {
            title: 'Layer 3: Monetization & Scale',
            features: ['Global Credits Ad Platform', 'Initial Plugin Marketplace', 'Advanced CRM & Analytics', 'In-App Ordering & Event Pilots']
        },
        'ecosystem': {
            title: 'Layer 4: Ecosystem',
            features: ['Full Integrated POS Solutions', 'Integrated Delivery & Logistics', 'AI-Powered Discovery', 'Open Plugin Marketplace']
        }
    };

    stackLayers.forEach(layer => {
        layer.addEventListener('mouseenter', () => {
            const layerId = layer.dataset.layer;
            const data = stackData[layerId];

            let contentHTML = `<h3>${data.title}</h3><ul>`;
            data.features.forEach(feature => {
                contentHTML += `<li>${feature}</li>`;
            });
            contentHTML += `</ul>`;

            detailsPanel.innerHTML = contentHTML;
        });
    });
}

// Add this to the list of initialization functions at the end
initializeStack();
    
});