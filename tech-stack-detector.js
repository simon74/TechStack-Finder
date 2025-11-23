/**
 * TechStack Detector
 * Identificerer CMS, frameworks og tredjepartsservices på den aktuelle hjemmeside
 *
 * Brug: Paste hele scriptet i browserens developer console og tryk Enter
 */

(function() {
    'use strict';

    console.log('%c🔍 TechStack Detector starter...', 'font-size: 16px; font-weight: bold; color: #4CAF50;');

    const findings = {
        cms: [],
        frameworks: [],
        analytics: [],
        marketing: [],
        libraries: [],
        other: [],
        meta: [],
        headers: {}
    };

    // ===================================
    // 1. CHECK CMS INDICATORS
    // ===================================

    function detectCMS() {
        console.log('📦 Checker CMS-indikatorer...');

        const html = document.documentElement.outerHTML;
        const head = document.head.innerHTML;

        // WordPress
        if (html.includes('wp-content') ||
            html.includes('wp-includes') ||
            document.querySelector('meta[name="generator"][content*="WordPress"]') ||
            html.includes('/wp-json/')) {
            findings.cms.push({
                name: 'WordPress',
                confidence: 'Høj',
                indicators: ['wp-content', 'wp-includes', eller 'meta generator tag']
            });
        }

        // Drupal
        if (html.includes('drupal.js') ||
            html.includes('/sites/default/') ||
            document.querySelector('meta[name="Generator"][content*="Drupal"]') ||
            html.includes('Drupal.settings')) {
            findings.cms.push({
                name: 'Drupal',
                confidence: 'Høj',
                indicators: ['drupal.js', '/sites/default/', eller 'Drupal.settings']
            });
        }

        // Joomla
        if (html.includes('/components/com_') ||
            html.includes('Joomla!') ||
            document.querySelector('meta[name="generator"][content*="Joomla"]')) {
            findings.cms.push({
                name: 'Joomla',
                confidence: 'Høj',
                indicators: ['/components/com_', eller 'Joomla meta tag']
            });
        }

        // Statamic
        if (html.includes('statamic') ||
            html.includes('/statamic/') ||
            document.querySelector('meta[name="generator"][content*="Statamic"]') ||
            html.includes('window.Statamic')) {
            findings.cms.push({
                name: 'Statamic',
                confidence: 'Høj',
                indicators: ['statamic string', '/statamic/', eller 'window.Statamic']
            });
        }

        // Umbraco
        if (html.includes('umbraco') ||
            html.includes('/umbraco/') ||
            document.querySelector('meta[name="generator"][content*="Umbraco"]') ||
            html.includes('Umbraco.Sys')) {
            findings.cms.push({
                name: 'Umbraco',
                confidence: 'Høj',
                indicators: ['umbraco string', '/umbraco/', eller 'Umbraco.Sys']
            });
        }

        // Shopify
        if (html.includes('cdn.shopify.com') ||
            html.includes('Shopify.theme') ||
            html.includes('shopify-section')) {
            findings.cms.push({
                name: 'Shopify',
                confidence: 'Høj',
                indicators: ['cdn.shopify.com', 'Shopify.theme', eller 'shopify-section']
            });
        }

        // Wix
        if (html.includes('_wix') ||
            html.includes('wix.com') ||
            html.includes('X-Wix-')) {
            findings.cms.push({
                name: 'Wix',
                confidence: 'Høj',
                indicators: ['_wix', 'wix.com', eller 'X-Wix- prefix']
            });
        }

        // Squarespace
        if (html.includes('squarespace') ||
            html.includes('static1.squarespace.com')) {
            findings.cms.push({
                name: 'Squarespace',
                confidence: 'Høj',
                indicators: ['squarespace string eller CDN']
            });
        }

        // Webflow
        if (html.includes('webflow') ||
            html.includes('assets.website-files.com')) {
            findings.cms.push({
                name: 'Webflow',
                confidence: 'Høj',
                indicators: ['webflow string eller assets.website-files.com']
            });
        }

        // Magento
        if (html.includes('Mage.') ||
            html.includes('/mage/') ||
            html.includes('var/Magento')) {
            findings.cms.push({
                name: 'Magento',
                confidence: 'Høj',
                indicators: ['Mage.', '/mage/', eller 'var/Magento']
            });
        }

        // Ghost
        if (html.includes('ghost.io') ||
            document.querySelector('meta[name="generator"][content*="Ghost"]')) {
            findings.cms.push({
                name: 'Ghost',
                confidence: 'Høj',
                indicators: ['ghost.io eller Ghost meta tag']
            });
        }

        // Contentful
        if (html.includes('contentful.com') ||
            html.includes('ctfassets.net')) {
            findings.cms.push({
                name: 'Contentful (Headless CMS)',
                confidence: 'Medium',
                indicators: ['contentful.com eller ctfassets.net']
            });
        }
    }

    // ===================================
    // 2. CHECK FRONTEND FRAMEWORKS
    // ===================================

    function detectFrameworks() {
        console.log('⚛️  Checker frontend frameworks...');

        const html = document.documentElement.outerHTML;

        // React
        if (window.React ||
            document.querySelector('[data-reactroot], [data-reactid]') ||
            html.includes('_react') ||
            document.querySelector('div[id*="react"]')) {
            findings.frameworks.push({
                name: 'React',
                confidence: 'Høj',
                indicators: ['window.React, data-react attributes, eller react div']
            });
        }

        // Vue.js
        if (window.Vue ||
            document.querySelector('[data-v-]') ||
            html.includes('data-v-')) {
            findings.frameworks.push({
                name: 'Vue.js',
                confidence: 'Høj',
                indicators: ['window.Vue eller data-v- attributes']
            });
        }

        // Angular
        if (window.angular ||
            window.ng ||
            document.querySelector('[ng-app], [ng-controller]') ||
            html.includes('ng-version')) {
            findings.frameworks.push({
                name: 'Angular / AngularJS',
                confidence: 'Høj',
                indicators: ['window.angular, ng attributes, eller ng-version']
            });
        }

        // jQuery
        if (window.jQuery || window.$) {
            const version = window.jQuery ? window.jQuery.fn.jquery : 'Ukendt';
            findings.frameworks.push({
                name: 'jQuery',
                version: version,
                confidence: 'Høj',
                indicators: ['window.jQuery eller window.$']
            });
        }

        // Next.js
        if (window.__NEXT_DATA__ ||
            document.querySelector('#__next') ||
            html.includes('_next/static')) {
            findings.frameworks.push({
                name: 'Next.js',
                confidence: 'Høj',
                indicators: ['__NEXT_DATA__, #__next, eller _next/static']
            });
        }

        // Nuxt.js
        if (window.$nuxt ||
            document.querySelector('#__nuxt') ||
            html.includes('_nuxt/')) {
            findings.frameworks.push({
                name: 'Nuxt.js',
                confidence: 'Høj',
                indicators: ['window.$nuxt, #__nuxt, eller _nuxt/']
            });
        }

        // Svelte
        if (html.includes('svelte-') ||
            document.querySelector('[class*="svelte-"]')) {
            findings.frameworks.push({
                name: 'Svelte',
                confidence: 'Medium',
                indicators: ['svelte- klasser']
            });
        }

        // Bootstrap
        if (typeof window.bootstrap !== 'undefined' ||
            document.querySelector('[class*="bootstrap"]') ||
            document.querySelector('link[href*="bootstrap"]')) {
            findings.libraries.push({
                name: 'Bootstrap',
                confidence: 'Høj',
                indicators: ['window.bootstrap, bootstrap klasser, eller bootstrap CSS']
            });
        }

        // Tailwind CSS
        if (html.includes('tailwind') ||
            document.querySelector('[class*="flex "], [class*="grid "], [class*="p-"], [class*="m-"]')) {
            // Note: Dette er usikkert, da mange frameworks bruger lignende class-navne
            findings.libraries.push({
                name: 'Tailwind CSS',
                confidence: 'Lav-Medium (utility classes detekteret)',
                indicators: ['Utility-klasser som flex, grid, p-, m-']
            });
        }
    }

    // ===================================
    // 3. CHECK ANALYTICS & TRACKING
    // ===================================

    function detectAnalytics() {
        console.log('📊 Checker analytics og tracking...');

        const html = document.documentElement.outerHTML;

        // Google Analytics (Universal Analytics)
        if (window.ga ||
            window._gaq ||
            html.includes('google-analytics.com/analytics.js') ||
            html.includes('google-analytics.com/ga.js')) {
            findings.analytics.push({
                name: 'Google Analytics (Universal)',
                confidence: 'Høj',
                indicators: ['window.ga, _gaq, eller analytics.js']
            });
        }

        // Google Analytics 4 (gtag.js)
        if (window.gtag ||
            html.includes('googletagmanager.com/gtag/js') ||
            html.includes('gtag(')) {
            findings.analytics.push({
                name: 'Google Analytics 4 (gtag.js)',
                confidence: 'Høj',
                indicators: ['window.gtag eller gtag.js script']
            });
        }

        // Google Tag Manager
        if (window.google_tag_manager ||
            window.dataLayer ||
            html.includes('googletagmanager.com/gtm.js')) {
            findings.analytics.push({
                name: 'Google Tag Manager',
                confidence: 'Høj',
                indicators: ['window.google_tag_manager, dataLayer, eller gtm.js']
            });
        }

        // Hotjar
        if (window.hj ||
            html.includes('hotjar.com') ||
            html.includes('_hjSettings')) {
            findings.analytics.push({
                name: 'Hotjar',
                confidence: 'Høj',
                indicators: ['window.hj, hotjar.com, eller _hjSettings']
            });
        }

        // Mixpanel
        if (window.mixpanel ||
            html.includes('mixpanel.com')) {
            findings.analytics.push({
                name: 'Mixpanel',
                confidence: 'Høj',
                indicators: ['window.mixpanel eller mixpanel.com']
            });
        }

        // Segment
        if (window.analytics && window.analytics.load ||
            html.includes('segment.com') ||
            html.includes('cdn.segment.io')) {
            findings.analytics.push({
                name: 'Segment',
                confidence: 'Høj',
                indicators: ['window.analytics.load, segment.com, eller cdn.segment.io']
            });
        }

        // Matomo (tidligere Piwik)
        if (window._paq ||
            html.includes('matomo.js') ||
            html.includes('piwik.js')) {
            findings.analytics.push({
                name: 'Matomo / Piwik',
                confidence: 'Høj',
                indicators: ['window._paq, matomo.js, eller piwik.js']
            });
        }
    }

    // ===================================
    // 4. CHECK MARKETING PIXELS & TOOLS
    // ===================================

    function detectMarketing() {
        console.log('🎯 Checker marketing pixels og tools...');

        const html = document.documentElement.outerHTML;

        // Facebook Pixel
        if (window.fbq ||
            html.includes('connect.facebook.net/en_US/fbevents.js') ||
            html.includes('facebook.com/tr')) {
            findings.marketing.push({
                name: 'Facebook Pixel',
                confidence: 'Høj',
                indicators: ['window.fbq, fbevents.js, eller facebook.com/tr']
            });
        }

        // LinkedIn Insight Tag
        if (window._linkedin_data_partner_ids ||
            html.includes('snap.licdn.com')) {
            findings.marketing.push({
                name: 'LinkedIn Insight Tag',
                confidence: 'Høj',
                indicators: ['_linkedin_data_partner_ids eller snap.licdn.com']
            });
        }

        // Twitter Pixel
        if (window.twq ||
            html.includes('static.ads-twitter.com')) {
            findings.marketing.push({
                name: 'Twitter Pixel',
                confidence: 'Høj',
                indicators: ['window.twq eller static.ads-twitter.com']
            });
        }

        // TikTok Pixel
        if (window.ttq ||
            html.includes('analytics.tiktok.com')) {
            findings.marketing.push({
                name: 'TikTok Pixel',
                confidence: 'Høj',
                indicators: ['window.ttq eller analytics.tiktok.com']
            });
        }

        // Google Ads
        if (html.includes('googleadservices.com') ||
            html.includes('google-ads')) {
            findings.marketing.push({
                name: 'Google Ads',
                confidence: 'Høj',
                indicators: ['googleadservices.com eller google-ads']
            });
        }

        // Cookiebot
        if (window.Cookiebot ||
            html.includes('cookiebot.com')) {
            findings.marketing.push({
                name: 'Cookiebot (Cookie Consent)',
                confidence: 'Høj',
                indicators: ['window.Cookiebot eller cookiebot.com']
            });
        }

        // OneTrust
        if (window.OneTrust ||
            html.includes('onetrust.com')) {
            findings.marketing.push({
                name: 'OneTrust (Cookie Consent)',
                confidence: 'Høj',
                indicators: ['window.OneTrust eller onetrust.com']
            });
        }

        // CookieYes
        if (window.CookieYes ||
            html.includes('cookieyes.com')) {
            findings.marketing.push({
                name: 'CookieYes (Cookie Consent)',
                confidence: 'Høj',
                indicators: ['window.CookieYes eller cookieyes.com']
            });
        }

        // Intercom
        if (window.Intercom ||
            html.includes('intercom.io')) {
            findings.marketing.push({
                name: 'Intercom (Chat/Support)',
                confidence: 'Høj',
                indicators: ['window.Intercom eller intercom.io']
            });
        }

        // Drift
        if (window.drift ||
            html.includes('drift.com')) {
            findings.marketing.push({
                name: 'Drift (Chat)',
                confidence: 'Høj',
                indicators: ['window.drift eller drift.com']
            });
        }

        // Zendesk
        if (window.zE ||
            html.includes('zendesk.com')) {
            findings.marketing.push({
                name: 'Zendesk (Support)',
                confidence: 'Høj',
                indicators: ['window.zE eller zendesk.com']
            });
        }

        // HubSpot
        if (window._hsq ||
            window.HubSpotConversations ||
            html.includes('hs-scripts.com')) {
            findings.marketing.push({
                name: 'HubSpot',
                confidence: 'Høj',
                indicators: ['window._hsq, HubSpotConversations, eller hs-scripts.com']
            });
        }
    }

    // ===================================
    // 5. CHECK META TAGS
    // ===================================

    function checkMetaTags() {
        console.log('🏷️  Checker meta tags...');

        const metaTags = document.querySelectorAll('meta');

        metaTags.forEach(meta => {
            const name = meta.getAttribute('name');
            const property = meta.getAttribute('property');
            const content = meta.getAttribute('content');

            // Generator tag (viser ofte CMS)
            if (name === 'generator' || name === 'Generator') {
                findings.meta.push({
                    type: 'Generator',
                    value: content,
                    description: 'Afslører ofte hvilket CMS/framework der er brugt'
                });
            }

            // Open Graph tags (social media)
            if (property && property.startsWith('og:')) {
                findings.meta.push({
                    type: 'Open Graph',
                    property: property,
                    value: content
                });
            }

            // Twitter Card
            if (name && name.startsWith('twitter:')) {
                findings.meta.push({
                    type: 'Twitter Card',
                    property: name,
                    value: content
                });
            }
        });
    }

    // ===================================
    // 6. CHECK HTML COMMENTS
    // ===================================

    function checkComments() {
        console.log('💬 Checker HTML kommentarer...');

        const html = document.documentElement.outerHTML;
        const commentRegex = /<!--([\s\S]*?)-->/g;
        const comments = [];
        let match;

        while ((match = commentRegex.exec(html)) !== null) {
            const comment = match[1].trim();
            if (comment.length > 0 && comment.length < 200) {
                // Kun interessante kommentarer (ikke for lange)
                if (comment.toLowerCase().includes('wordpress') ||
                    comment.toLowerCase().includes('drupal') ||
                    comment.toLowerCase().includes('joomla') ||
                    comment.toLowerCase().includes('statamic') ||
                    comment.toLowerCase().includes('umbraco') ||
                    comment.toLowerCase().includes('theme') ||
                    comment.toLowerCase().includes('plugin') ||
                    comment.toLowerCase().includes('version')) {
                    comments.push(comment);
                }
            }
        }

        if (comments.length > 0) {
            findings.other.push({
                name: 'Interessante HTML kommentarer',
                items: comments.slice(0, 10) // Max 10 kommentarer
            });
        }
    }

    // ===================================
    // 7. CHECK SCRIPTS & RESOURCES
    // ===================================

    function checkScripts() {
        console.log('📜 Checker loaded scripts...');

        const scripts = document.querySelectorAll('script[src]');
        const interestingScripts = [];

        scripts.forEach(script => {
            const src = script.src;

            // Check for CDNs og kendte libraries
            if (src.includes('googleapis.com') ||
                src.includes('cloudflare.com') ||
                src.includes('jsdelivr.net') ||
                src.includes('unpkg.com') ||
                src.includes('cdnjs.com')) {

                // Extract library name fra URL
                const urlParts = src.split('/');
                interestingScripts.push({
                    cdn: urlParts[2], // domain
                    path: src
                });
            }
        });

        if (interestingScripts.length > 0) {
            findings.other.push({
                name: 'CDN Scripts',
                description: 'Scripts loaded fra CDNs',
                count: interestingScripts.length,
                examples: interestingScripts.slice(0, 5)
            });
        }
    }

    // ===================================
    // 8. CHECK HTTP HEADERS (via fetch)
    // ===================================

    async function checkHeaders() {
        console.log('🌐 Checker HTTP headers...');

        try {
            const response = await fetch(window.location.href, {
                method: 'HEAD',
                cache: 'no-cache'
            });

            // Note: CORS kan blokere adgang til mange headers
            const headers = {};

            // Disse headers kan ofte læses
            const interestingHeaders = [
                'server',
                'x-powered-by',
                'x-aspnet-version',
                'x-drupal-cache',
                'x-generator',
                'x-shopify-stage'
            ];

            interestingHeaders.forEach(header => {
                const value = response.headers.get(header);
                if (value) {
                    headers[header] = value;
                }
            });

            findings.headers = headers;

            if (Object.keys(headers).length > 0) {
                console.log('✅ HTTP headers fundet (nogle kan være blokeret af CORS)');
            } else {
                console.log('⚠️  Ingen HTTP headers tilgængelige (sandsynligvis blokeret af CORS)');
            }

        } catch (error) {
            console.log('⚠️  Kunne ikke hente HTTP headers:', error.message);
            findings.headers = { error: 'CORS eller netværksfejl forhindrede header-læsning' };
        }
    }

    // ===================================
    // 9. CHECK OTHER TECHNOLOGIES
    // ===================================

    function detectOther() {
        console.log('🔧 Checker andre teknologier...');

        const html = document.documentElement.outerHTML;

        // Font Awesome
        if (html.includes('font-awesome') ||
            html.includes('fa fa-')) {
            findings.libraries.push({
                name: 'Font Awesome',
                confidence: 'Høj',
                indicators: ['font-awesome eller fa fa- klasser']
            });
        }

        // Google Fonts
        if (html.includes('fonts.googleapis.com')) {
            findings.libraries.push({
                name: 'Google Fonts',
                confidence: 'Høj',
                indicators: ['fonts.googleapis.com']
            });
        }

        // Cloudflare
        if (html.includes('cloudflare') ||
            document.cookie.includes('__cflb') ||
            document.cookie.includes('__cf')) {
            findings.other.push({
                name: 'Cloudflare',
                type: 'CDN/Security',
                confidence: 'Høj',
                indicators: ['cloudflare scripts eller cookies']
            });
        }

        // Stripe
        if (window.Stripe ||
            html.includes('js.stripe.com')) {
            findings.other.push({
                name: 'Stripe',
                type: 'Payment Processor',
                confidence: 'Høj',
                indicators: ['window.Stripe eller js.stripe.com']
            });
        }

        // PayPal
        if (window.paypal ||
            html.includes('paypal.com/sdk')) {
            findings.other.push({
                name: 'PayPal',
                type: 'Payment Processor',
                confidence: 'Høj',
                indicators: ['window.paypal eller paypal.com/sdk']
            });
        }

        // Vimeo Player
        if (window.Vimeo ||
            html.includes('player.vimeo.com')) {
            findings.other.push({
                name: 'Vimeo Player',
                type: 'Video',
                confidence: 'Høj',
                indicators: ['window.Vimeo eller player.vimeo.com']
            });
        }

        // YouTube
        if (html.includes('youtube.com/embed') ||
            html.includes('youtube.com/iframe_api')) {
            findings.other.push({
                name: 'YouTube',
                type: 'Video',
                confidence: 'Høj',
                indicators: ['youtube.com/embed eller iframe_api']
            });
        }

        // Mapbox
        if (window.mapboxgl ||
            html.includes('mapbox')) {
            findings.other.push({
                name: 'Mapbox',
                type: 'Maps',
                confidence: 'Høj',
                indicators: ['window.mapboxgl eller mapbox']
            });
        }

        // Google Maps
        if (window.google && window.google.maps ||
            html.includes('maps.googleapis.com')) {
            findings.other.push({
                name: 'Google Maps',
                type: 'Maps',
                confidence: 'Høj',
                indicators: ['window.google.maps eller maps.googleapis.com']
            });
        }

        // Recaptcha
        if (window.grecaptcha ||
            html.includes('recaptcha')) {
            findings.other.push({
                name: 'Google reCAPTCHA',
                type: 'Security',
                confidence: 'Høj',
                indicators: ['window.grecaptcha eller recaptcha']
            });
        }
    }

    // ===================================
    // 10. DISPLAY RESULTS
    // ===================================

    function displayResults() {
        console.log('\n');
        console.log('%c═══════════════════════════════════════════════════════', 'color: #2196F3; font-weight: bold;');
        console.log('%c📋 TECHSTACK DETECTOR - RAPPORT', 'font-size: 18px; font-weight: bold; color: #2196F3;');
        console.log('%c═══════════════════════════════════════════════════════', 'color: #2196F3; font-weight: bold;');
        console.log(`🌐 URL: ${window.location.href}`);
        console.log(`⏰ Tidspunkt: ${new Date().toLocaleString('da-DK')}`);
        console.log('%c═══════════════════════════════════════════════════════', 'color: #2196F3; font-weight: bold;');

        // CMS
        console.log('\n%c🏗️  CONTENT MANAGEMENT SYSTEM (CMS)', 'font-size: 14px; font-weight: bold; color: #FF9800;');
        console.log('─'.repeat(55));
        if (findings.cms.length > 0) {
            findings.cms.forEach(cms => {
                console.log(`✓ ${cms.name}`);
                console.log(`  Confidence: ${cms.confidence}`);
                console.log(`  Indikatorer: ${cms.indicators.join(', ')}`);
                console.log('');
            });
        } else {
            console.log('❌ Intet CMS detekteret');
        }

        // Frameworks
        console.log('\n%c⚛️  FRONTEND FRAMEWORKS', 'font-size: 14px; font-weight: bold; color: #4CAF50;');
        console.log('─'.repeat(55));
        if (findings.frameworks.length > 0) {
            findings.frameworks.forEach(fw => {
                console.log(`✓ ${fw.name}${fw.version ? ' v' + fw.version : ''}`);
                console.log(`  Confidence: ${fw.confidence}`);
                console.log(`  Indikatorer: ${fw.indicators.join(', ')}`);
                console.log('');
            });
        } else {
            console.log('❌ Ingen frameworks detekteret');
        }

        // Libraries
        console.log('\n%c📚 LIBRARIES & UI FRAMEWORKS', 'font-size: 14px; font-weight: bold; color: #9C27B0;');
        console.log('─'.repeat(55));
        if (findings.libraries.length > 0) {
            findings.libraries.forEach(lib => {
                console.log(`✓ ${lib.name}`);
                console.log(`  Confidence: ${lib.confidence}`);
                console.log(`  Indikatorer: ${lib.indicators.join(', ')}`);
                console.log('');
            });
        } else {
            console.log('❌ Ingen libraries detekteret');
        }

        // Analytics
        console.log('\n%c📊 ANALYTICS & TRACKING', 'font-size: 14px; font-weight: bold; color: #00BCD4;');
        console.log('─'.repeat(55));
        if (findings.analytics.length > 0) {
            findings.analytics.forEach(tool => {
                console.log(`✓ ${tool.name}`);
                console.log(`  Confidence: ${tool.confidence}`);
                console.log(`  Indikatorer: ${tool.indicators.join(', ')}`);
                console.log('');
            });
        } else {
            console.log('❌ Ingen analytics tools detekteret');
        }

        // Marketing
        console.log('\n%c🎯 MARKETING & CONVERSION TOOLS', 'font-size: 14px; font-weight: bold; color: #E91E63;');
        console.log('─'.repeat(55));
        if (findings.marketing.length > 0) {
            findings.marketing.forEach(tool => {
                console.log(`✓ ${tool.name}`);
                console.log(`  Confidence: ${tool.confidence}`);
                console.log(`  Indikatorer: ${tool.indicators.join(', ')}`);
                console.log('');
            });
        } else {
            console.log('❌ Ingen marketing tools detekteret');
        }

        // Meta tags
        console.log('\n%c🏷️  META TAGS (Top 10)', 'font-size: 14px; font-weight: bold; color: #607D8B;');
        console.log('─'.repeat(55));
        if (findings.meta.length > 0) {
            findings.meta.slice(0, 10).forEach(meta => {
                console.log(`• ${meta.type}: ${meta.value || meta.property}`);
                if (meta.description) {
                    console.log(`  ${meta.description}`);
                }
            });
        } else {
            console.log('❌ Ingen interessante meta tags fundet');
        }

        // HTTP Headers
        console.log('\n%c🌐 HTTP HEADERS', 'font-size: 14px; font-weight: bold; color: #795548;');
        console.log('─'.repeat(55));
        if (Object.keys(findings.headers).length > 0) {
            Object.entries(findings.headers).forEach(([key, value]) => {
                console.log(`• ${key}: ${value}`);
            });
        } else {
            console.log('❌ Ingen headers tilgængelige (CORS restriction)');
        }

        // Other
        console.log('\n%c🔧 ANDRE TEKNOLOGIER', 'font-size: 14px; font-weight: bold; color: #009688;');
        console.log('─'.repeat(55));
        if (findings.other.length > 0) {
            findings.other.forEach(item => {
                if (item.items) {
                    console.log(`• ${item.name}:`);
                    item.items.forEach(subitem => {
                        console.log(`  - ${subitem}`);
                    });
                } else if (item.examples) {
                    console.log(`• ${item.name} (${item.count} fundet)`);
                    console.log(`  Beskrivelse: ${item.description}`);
                } else {
                    console.log(`• ${item.name} ${item.type ? '(' + item.type + ')' : ''}`);
                    console.log(`  Confidence: ${item.confidence}`);
                    console.log(`  Indikatorer: ${item.indicators.join(', ')}`);
                }
                console.log('');
            });
        } else {
            console.log('❌ Ingen andre teknologier detekteret');
        }

        console.log('\n%c═══════════════════════════════════════════════════════', 'color: #2196F3; font-weight: bold;');
        console.log('%c✅ SCANNING KOMPLET!', 'font-size: 14px; font-weight: bold; color: #4CAF50;');
        console.log('%c═══════════════════════════════════════════════════════', 'color: #2196F3; font-weight: bold;');

        // Returner også data som objekt (så man kan arbejde videre med det)
        console.log('\n💡 TIP: Resultatet er også gemt i variablen "techStackFindings"');
        window.techStackFindings = findings;

        return findings;
    }

    // ===================================
    // RUN ALL CHECKS
    // ===================================

    async function runAllChecks() {
        detectCMS();
        detectFrameworks();
        detectAnalytics();
        detectMarketing();
        checkMetaTags();
        checkComments();
        checkScripts();
        detectOther();

        // Headers køres asynkront
        await checkHeaders();

        // Display results
        displayResults();
    }

    // Start scanning
    runAllChecks();

})();
