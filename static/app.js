const elements = {
    brand: document.getElementById("brand"),
    languageSelect: document.getElementById("languageSelect"),
    heroEyebrow: document.getElementById("heroEyebrow"),
    heroTitle: document.getElementById("heroTitle"),
    heroDescription: document.getElementById("heroDescription"),
    heroPrice: document.getElementById("heroPrice"),
    memberCount: document.getElementById("memberCount"),
    heroTags: document.getElementById("heroTags"),
    featuredBadge: document.getElementById("featuredBadge"),
    featuredTitle: document.getElementById("featuredTitle"),
    featuredDescription: document.getElementById("featuredDescription"),
    featuredProgress: document.getElementById("featuredProgress"),
    statsGrid: document.getElementById("statsGrid"),
    trendingHeading: document.getElementById("trendingHeading"),
    trendingDescription: document.getElementById("trendingDescription"),
    trendingGrid: document.getElementById("trendingGrid"),
    featuresHeading: document.getElementById("featuresHeading"),
    featuresDescription: document.getElementById("featuresDescription"),
    featuresGrid: document.getElementById("featuresGrid"),
    devicesHeading: document.getElementById("devicesHeading"),
    devicesDescription: document.getElementById("devicesDescription"),
    devicesList: document.getElementById("devicesList"),
    previewTopline: document.getElementById("previewTopline"),
    previewEpisode: document.getElementById("previewEpisode"),
    previewTitle: document.getElementById("previewTitle"),
    previewDescription: document.getElementById("previewDescription"),
    previewGrid: document.getElementById("previewGrid"),
    faqHeading: document.getElementById("faqHeading"),
    faqDescription: document.getElementById("faqDescription"),
    faqList: document.getElementById("faqList"),
    ctaHeading: document.getElementById("ctaHeading"),
    ctaDescription: document.getElementById("ctaDescription"),
    footerPhone: document.getElementById("footerPhone"),
    footerLinks: document.getElementById("footerLinks"),
    signupForm: document.getElementById("signupForm"),
    emailInput: document.getElementById("emailInput"),
    planSelect: document.getElementById("planSelect"),
    signupButton: document.getElementById("signupButton"),
    statusMessage: document.getElementById("statusMessage"),
    browseButton: document.getElementById("browseButton"),
    faqButton: document.getElementById("faqButton"),
    joinNowButton: document.getElementById("joinNowButton"),
    signInButton: document.getElementById("signInButton")
};

document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    loadContent();
});

function bindEvents() {
    elements.signupForm.addEventListener("submit", submitSignup);
    elements.browseButton.addEventListener("click", () => {
        document.getElementById("trendingSection").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    elements.faqButton.addEventListener("click", () => {
        document.getElementById("faqSection").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    elements.joinNowButton.addEventListener("click", () => {
        elements.emailInput.focus();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    elements.signInButton.addEventListener("click", () => {
        setStatus("Demo mode: use the signup form to test the Flask backend.", "info");
        elements.emailInput.focus();
    });
}

async function loadContent() {
    try {
        const response = await fetch("/api/content");

        if (!response.ok) {
            throw new Error("Could not load content");
        }

        const content = await response.json();
        renderContent(content);
        updateMemberCount(content.member_count);
    } catch (error) {
        setStatus("The page loaded, but the content API is not responding yet.", "error");
    }
}

function renderContent(content) {
    document.title = content.meta.title;
    elements.brand.textContent = content.brand;
    renderOptions(elements.languageSelect, content.languages);
    renderPlans(content.plans);
    renderHero(content.hero, content.featured);
    renderStats(content.stats);
    renderTrending(content.trending);
    renderFeatures(content.features_section);
    renderDevices(content.devices_section, content.preview);
    renderFaq(content.faq_section);
    renderFooter(content.footer);
}

function renderOptions(select, options) {
    select.innerHTML = options
        .map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`)
        .join("");
}

function renderPlans(plans) {
    elements.planSelect.innerHTML = plans
        .map((plan) => `<option value="${escapeHtml(plan.name)}">${escapeHtml(plan.name)} - ${escapeHtml(plan.price)}</option>`)
        .join("");
}

function renderHero(hero, featured) {
    elements.heroEyebrow.textContent = hero.eyebrow;
    elements.heroTitle.textContent = hero.title;
    elements.heroDescription.textContent = hero.description;
    elements.heroPrice.textContent = hero.price_note;
    elements.heroTags.innerHTML = hero.tags
        .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
        .join("");

    elements.featuredBadge.textContent = featured.badge;
    elements.featuredTitle.textContent = featured.title;
    elements.featuredDescription.textContent = featured.description;
    elements.featuredProgress.style.width = `${featured.progress}%`;
}

function renderStats(stats) {
    elements.statsGrid.innerHTML = stats
        .map((item) => `
            <article class="stat-box">
                <strong>${escapeHtml(item.value)}</strong>
                <span>${escapeHtml(item.label)}</span>
            </article>
        `)
        .join("");
}

function renderTrending(section) {
    elements.trendingHeading.textContent = section.heading;
    elements.trendingDescription.textContent = section.description;
    elements.trendingGrid.innerHTML = section.items
        .map((item, index) => `
            <article class="poster-card" style="--poster-color: ${escapeHtml(item.background)};">
                <span class="poster-rank">${index + 1}</span>
                <div class="poster-copy">
                    <span class="poster-label">${escapeHtml(item.label)}</span>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.description)}</p>
                </div>
            </article>
        `)
        .join("");
}

function renderFeatures(section) {
    elements.featuresHeading.textContent = section.heading;
    elements.featuresDescription.textContent = section.description;
    elements.featuresGrid.innerHTML = section.items
        .map((item) => `
            <article class="feature-card">
                <div class="feature-icon">${escapeHtml(item.icon)}</div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
            </article>
        `)
        .join("");
}

function renderDevices(section, preview) {
    elements.devicesHeading.textContent = section.heading;
    elements.devicesDescription.textContent = section.description;
    elements.devicesList.innerHTML = section.items
        .map((item) => `
            <article class="device-item">
                <div class="device-icon">${escapeHtml(item.icon)}</div>
                <div class="device-text">
                    <strong>${escapeHtml(item.title)}</strong>
                    <span>${escapeHtml(item.description)}</span>
                </div>
            </article>
        `)
        .join("");

    elements.previewTopline.textContent = preview.topline;
    elements.previewEpisode.textContent = preview.episode;
    elements.previewTitle.textContent = preview.title;
    elements.previewDescription.textContent = preview.description;
    elements.previewGrid.innerHTML = preview.cards
        .map((item) => `<div class="mini-card" style="--mini-color: ${escapeHtml(item.background)};"></div>`)
        .join("");
}

function renderFaq(section) {
    elements.faqHeading.textContent = section.heading;
    elements.faqDescription.textContent = section.description;
    elements.ctaHeading.textContent = section.cta.heading;
    elements.ctaDescription.textContent = section.cta.description;
    elements.faqList.innerHTML = section.items
        .map((item, index) => `
            <details ${index === 0 ? "open" : ""}>
                <summary>${escapeHtml(item.question)}</summary>
                <div class="faq-answer">${escapeHtml(item.answer)}</div>
            </details>
        `)
        .join("");
}

function renderFooter(footer) {
    elements.footerPhone.textContent = footer.phone;
    elements.footerLinks.innerHTML = footer.links
        .map((link) => `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`)
        .join("");
}

async function submitSignup(event) {
    event.preventDefault();

    const email = elements.emailInput.value.trim();
    const plan = elements.planSelect.value;

    if (!email) {
        setStatus("Please enter an email address first.", "error");
        return;
    }

    elements.signupButton.disabled = true;
    setStatus("Creating your membership...", "info");

    try {
        const response = await fetch("/api/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, plan })
        });

        const payload = await response.json();

        if (!response.ok) {
            throw new Error(payload.message || "Signup failed");
        }

        setStatus(payload.message, payload.status === "exists" ? "info" : "success");
        updateMemberCount(payload.total_subscribers);

        if (payload.status === "success") {
            elements.signupForm.reset();
        }
    } catch (error) {
        setStatus(error.message || "Something went wrong while contacting the backend.", "error");
    } finally {
        elements.signupButton.disabled = false;
    }
}

function updateMemberCount(totalSubscribers) {
    if (typeof totalSubscribers !== "number") {
        return;
    }

    const label = totalSubscribers === 1 ? "member joined today" : "members joined today";
    elements.memberCount.textContent = `${totalSubscribers} ${label}`;
}

function setStatus(message, type) {
    elements.statusMessage.textContent = message;
    elements.statusMessage.className = `status-message ${type}`;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}
