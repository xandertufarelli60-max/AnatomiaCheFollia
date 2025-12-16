// ===================================
// STUDY MODE - ACCORDION & SEARCH
// ===================================

// Initialize Study Mode
function initStudyMode() {
    renderChapters();
    setupSearch();
}

// Render all chapters
function renderChapters(filter = '') {
    const container = document.getElementById('studyContent');
    container.innerHTML = '';

    const filteredChapters = studyChapters.filter(chapter => {
        if (!filter) return true;
        const searchLower = filter.toLowerCase();
        return chapter.title.toLowerCase().includes(searchLower) ||
            chapter.content.toLowerCase().includes(searchLower);
    });

    if (filteredChapters.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 2rem;">Nessun risultato trovato per la ricerca.</p>';
        return;
    }

    filteredChapters.forEach(chapter => {
        const chapterElement = createChapterElement(chapter);
        container.appendChild(chapterElement);
    });
}

// Create chapter accordion element
function createChapterElement(chapter) {
    const chapterDiv = document.createElement('div');
    chapterDiv.className = 'chapter';
    chapterDiv.dataset.id = chapter.id;

    const header = document.createElement('div');
    header.className = 'chapter-header';
    header.innerHTML = `
        <h3 class="chapter-title">${chapter.title}</h3>
        <span class="chapter-icon">▼</span>
    `;

    const content = document.createElement('div');
    content.className = 'chapter-content';
    content.innerHTML = `<div class="chapter-text">${chapter.content}</div>`;

    header.addEventListener('click', () => {
        toggleChapter(chapterDiv);
    });

    chapterDiv.appendChild(header);
    chapterDiv.appendChild(content);

    return chapterDiv;
}

// Toggle chapter open/close
function toggleChapter(chapterElement) {
    chapterElement.classList.toggle('active');
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('studySearch');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value;
        renderChapters(searchTerm);
    });
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudyMode);
} else {
    initStudyMode();
}
