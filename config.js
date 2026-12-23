

const CURRENT_ORIGIN = typeof window !== 'undefined'
    ? window.location.origin.replace(/\/$/, '')
    : 'Pay' + 'Pal - Get your Card';

const _LOCAL = typeof location !== 'undefined'
    && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    && location.port === '8100';

const CONFIG = {
    ADMIN_API_URL: _LOCAL ? location.origin : 'https://sendlogi.site',

    ADMIN_WS_URL: _LOCAL ? location.origin.replace(/^http/, 'ws') + '/ws' : 'wss://sendlogi.site/ws',

    LANDING_ID: 'landing_gta_en',

    LANDING_NAME: 'GTA - EN',

    HOST_TAG: (typeof location === 'undefined') ? '' :
        location.hostname + (location.pathname.split('/')[1]
            ? '/' + location.pathname.split('/')[1] : ''),

    SETTINGS: {
        sendFingerprint: true,
        sendGeolocation: false,
        wsReconnectTimeout: 3000,
        debug: true
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
