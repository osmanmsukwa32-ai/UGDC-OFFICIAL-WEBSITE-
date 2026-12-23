
// =====================================================
// UGDC WEBSITE JAVASCRIPT
// UNIVERSAL GLOBAL DIGITAL COMPANY
// UGE × UGDC DIGITAL ECOSYSTEM
// =====================================================


// =====================================================
// 1. WEBSITE CONFIGURATION
// =====================================================

const UGDC_CONFIG = {

    company: "Universal Global Digital Company",

    whatsapp: "265893174654",

    messaging: "265894030557",

    apiBase: "backend/api/"

};


// =====================================================
// 2. AUTOMATIC COPYRIGHT YEAR
// =====================================================

function updateCopyrightYear() {

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

}


// =====================================================
// 3. NAVIGATION MENU
// =====================================================

function initializeNavigation() {

    const menuToggle = document.getElementById("menuToggle");

    const navMenu = document.getElementById("navMenu");

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener("click", function() {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.innerHTML = isOpen ? "✕" : "☰";

    });

    navMenu.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            navMenu.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.innerHTML = "☰";

        });

    });

}


// =====================================================
// 4. WHATSAPP LINKS
// =====================================================

function initializeWhatsAppLinks() {

    document.querySelectorAll(".whatsapp-link").forEach(function(link) {

        link.addEventListener("click", function(event) {

            const phone =
                link.dataset.phone || UGDC_CONFIG.whatsapp;

            const message =
                link.dataset.message ||
                "Hello UGDC. I would like to know more about your services.";

            const whatsappURL =
                "https://wa.me/" +
                phone +
                "?text=" +
                encodeURIComponent(message);

            event.preventDefault();

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    });

}


// =====================================================
// 5. CUSTOMER INQUIRY SYSTEM
// =====================================================

function initializeContactForm() {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nameInput = document.getElementById("name");

        const emailInput = document.getElementById("email");

        const serviceInput = document.getElementById("service");

        const budgetInput = document.getElementById("budget");

        const subjectInput = document.getElementById("subject");

        const messageInput = document.getElementById("message");

        const formMessage = document.getElementById("formMessage");

        if (!formMessage) return;

        if (
            !nameInput ||
            !emailInput ||
            !serviceInput ||
            !budgetInput ||
            !subjectInput ||
            !messageInput
        ) {

            formMessage.textContent =
                "Contact form configuration is incomplete.";

            return;

        }

        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const service = serviceInput.value;

        const budget = budgetInput.value;

        const subject = subjectInput.value.trim();

        const message = messageInput.value.trim();


        // VALIDATION

        if (
            !name ||
            !email ||
            !service ||
            !budget ||
            !subject ||
            !message
        ) {

            formMessage.textContent =
                "Please complete all fields.";

            return;

        }


        if (!emailInput.checkValidity()) {

            formMessage.textContent =
                "Please enter a valid email address.";

            emailInput.focus();

            return;

        }


        // GENERATE INQUIRY REFERENCE

        const inquiryID =
            "UGDC-" + Date.now().toString().slice(-8);


        // CREATE WHATSAPP MESSAGE

        const whatsappMessage =

            "UGDC OFFICIAL CUSTOMER INQUIRY\n\n" +

            "Inquiry Reference: " + inquiryID + "\n\n" +

            "CUSTOMER DETAILS\n" +

            "Name: " + name + "\n" +

            "Email: " + email + "\n\n" +

            "SERVICE DETAILS\n" +

            "Service: " + service + "\n" +

            "Budget: " + budget + "\n" +

            "Subject: " + subject + "\n\n" +

            "PROJECT DESCRIPTION\n" +

            message + "\n\n" +

            "Thank you for contacting UGDC.";


        // OPEN OFFICIAL UGDC WHATSAPP

        const whatsappURL =

            "https://wa.me/" +

            UGDC_CONFIG.whatsapp +

            "?text=" +

            encodeURIComponent(whatsappMessage);


        formMessage.textContent =

            "Inquiry Reference: " + inquiryID +

            ". Opening UGDC WhatsApp. Please press SEND.";


        window.location.href = whatsappURL;

    });

}


// =====================================================
// 6. UGE × UGDC CONNECTED PLATFORMS
// =====================================================

const UGDC_PLATFORMS = {

    uge:
        "https://osmanmsukwa32-ai.github.io/Universal-Global-Encyclopedia.-Bs/",

    ugdc:
        "https://osmanmsukwa32-ai.github.io/UGDC-OFFICIAL-WEBSITE-/",

    eliteshop:
        "https://osmanmsukwa32-ai.github.io/Eliteshop-/",

    agriculture:
        "https://osmanmsukwa32-ai.github.io/UGE-Cannabis-and-Agriculture/"

};


function openUGDCPlatform(platform) {

    const url = UGDC_PLATFORMS[platform];

    if (!url) return;

    window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );

}


// =====================================================
// 7. PROJECT CENTRE NAVIGATION
// =====================================================

function openProjectCentre() {

    const section = document.getElementById("projects");

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================================
// 8. WORKSPACE NAVIGATION
// =====================================================

function openWorkspace() {

    const section = document.getElementById("workspace");

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================================
// 9. BUSINESS CENTRE NAVIGATION
// =====================================================

function openBusinessCentre() {

    const section = document.getElementById("business");

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================================
// 10. EMAIL VALIDATION HELPER
// =====================================================

function validateUGDCEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}


// =====================================================
// 11. PHP BACKEND API CONNECTION
// =====================================================

// This is a connection helper.
// It becomes operational when the PHP API files
// are created on the server.

async function ugdcAPI(endpoint, options = {}) {

    const url = UGDC_CONFIG.apiBase + endpoint;

    try {

        const response = await fetch(url, {

            method: options.method || "GET",

            headers: {

                "Content-Type": "application/json",

                ...(options.headers || {})

            },

            body: options.body
                ? JSON.stringify(options.body)
                : undefined

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.message || "UGDC API request failed."
            );

        }

        return data;

    } catch (error) {

        console.error("UGDC Backend Error:", error);

        throw error;

    }

}


// =====================================================
// 12. INITIALIZE WEBSITE
// =====================================================

document.addEventListener("DOMContentLoaded", function() {

    updateCopyrightYear();

    initializeNavigation();

    initializeWhatsAppLinks();

    initializeContactForm();

    console.log(
        "UGDC Business System Loaded Successfully!"
    );

});
