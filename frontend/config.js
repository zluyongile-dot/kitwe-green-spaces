// Configuration for different environments
const isLocalHost = window.location.hostname === 'localhost' ||
                    window.location.hostname === '127.0.0.1' ||
                    window.location.hostname === '' ||
                    window.location.port === '8000';

const isGitHubPages = window.location.hostname.endsWith('.github.io');

const CONFIG = {
    local: {
        API_BASE_URL: 'http://127.0.0.1:5000'
    },
    production: {
        API_BASE_URL: isGitHubPages ? 'https://kitwe-green-spaces-fze8.vercel.app' : '',
        USE_FALLBACK: true
    }
};

window.APP_CONFIG = isLocalHost ? CONFIG.local : CONFIG.production;

console.log('🔧 Environment:', isLocalHost ? 'Local' : 'Production');
console.log('🌐 API Base URL:', window.APP_CONFIG.API_BASE_URL || window.location.origin);

// ── Caching constants ─────────────────────────────────────────────────────────
const CACHE_KEY = 'zambia_green_spaces_data';
const CACHE_VERSION_KEY = 'zambia_green_spaces_version';
const CACHE_VERSION = '2.0'; // bump this when data changes
const CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getCachedData() {
    try {
        const version = localStorage.getItem(CACHE_VERSION_KEY);
        if (version !== CACHE_VERSION) {
            localStorage.removeItem(CACHE_KEY);
            return null;
        }
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const { data, timestamp } = JSON.parse(raw);
        if (Date.now() - timestamp > CACHE_MAX_AGE_MS) {
            localStorage.removeItem(CACHE_KEY);
            return null;
        }
        console.log('✅ Loaded from cache:', data.features?.length, 'green spaces');
        return data;
    } catch (e) {
        localStorage.removeItem(CACHE_KEY);
        return null;
    }
}

function setCachedData(data) {
    try {
        localStorage.setItem(CACHE_VERSION_KEY, CACHE_VERSION);
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
        console.log('💾 Cached', data.features?.length, 'green spaces');
    } catch (e) {
        // localStorage full — skip caching silently
        console.warn('Cache write failed (storage full?):', e.message);
    }
}

function clearCache() {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_VERSION_KEY);
    console.log('🗑️ Cache cleared');
}

// ── Main data loader with caching ────────────────────────────────────────────
window.loadGreenSpacesWithFallback = async function(forceRefresh = false) {
    // 1. Return cache if valid and not forcing refresh
    if (!forceRefresh) {
        const cached = getCachedData();
        if (cached) return { ...cached, _source: 'cache' };
    }

    // 2. Try live API
    try {
        const timestamp = Date.now();
        const response = await fetch(
            `${window.APP_CONFIG.API_BASE_URL}/api/green-spaces?t=${timestamp}`,
            { cache: 'no-cache', headers: { 'Cache-Control': 'no-cache' } }
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Loaded from API:', data.features?.length, 'green spaces');
        setCachedData(data);
        return { ...data, _source: 'api' };
    } catch (error) {
        console.warn('⚠️ API unavailable:', error.message);
    }

    // 3. Fall back to bundled data
    if (window.FALLBACK_GREEN_SPACES) {
        console.log('✅ Using bundled fallback data:', window.FALLBACK_GREEN_SPACES.features.length, 'green spaces');
        setCachedData(window.FALLBACK_GREEN_SPACES);
        return { ...window.FALLBACK_GREEN_SPACES, _source: 'fallback' };
    }

    throw new Error('No data source available');
};
