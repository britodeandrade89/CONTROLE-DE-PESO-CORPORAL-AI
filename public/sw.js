// @ts-nocheck

/* --- 1. CONFIGURAÇÃO OBRIGATÓRIA --- */

// Nome do cache atualizado para forçar a atualização.
const CACHE_NAME = 'controle-peso-v2';

// Lista de assets verificada e corrigida.
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/manifest.json',
    '/index.tsx',
    '/icon-192.png',
    '/icon-512.png',
    // Recursos externos essenciais mantidos para funcionalidade offline.
    'https://cdn.tailwindcss.com',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
];


/* --- 2. LÓGICA GENÉRICA (NÃO PRECISA MUDAR) --- */

// Evento 'install'
self.addEventListener('install', evt => {
    evt.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[Service Worker] Pré-cacheando assets...');
                return cache.addAll(ASSETS_TO_CACHE);
            })
            .then(() => {
                console.log('[Service Worker] Assets cacheados com sucesso.');
                return self.skipWaiting();
            })
            .catch(error => {
                // Se um arquivo da lista falhar (ex: 404), a instalação falha.
                console.error('[Service Worker] Falha ao cachear assets. Verifique a lista ASSETS_TO_CACHE.', error);
            })
    );
});

// Evento 'activate'
self.addEventListener('activate', evt => {
    evt.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                .filter(key => key !== CACHE_NAME)
                .map(key => {
                    console.log(`[Service Worker] Deletando cache antigo: ${key}`);
                    return caches.delete(key);
                })
            );
        }).then(() => self.clients.claim())
    );
});

// Evento 'fetch'
self.addEventListener('fetch', evt => {
    // *** CORREÇÃO APLICADA ***
    // Ignora requisições que não sejam 'http' (ex: 'chrome-extension://')
    if (!evt.request.url.startsWith('http')) {
        return;
    }

    // Ignora requisições que não sejam GET
    if (evt.request.method !== 'GET') {
        return;
    }

    evt.respondWith(
        caches.match(evt.request).then(cachedResponse => {
            if (cachedResponse) {
                return cachedResponse;
            }

            return fetch(evt.request).then(networkResponse => {
                if (networkResponse && networkResponse.status === 200) {
                    const responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(evt.request, responseToCache);
                    });
                }
                return networkResponse;
            })
            .catch(error => {
                console.log('[Service Worker] Falha na rede. Servindo fallback offline.');
                if (evt.request.mode === 'navigate') {
                    return caches.match('/index.html') || caches.match('/');
                }
            });
        })
    );
});