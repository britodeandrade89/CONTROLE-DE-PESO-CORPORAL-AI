// @ts-nocheck

// 1. Nome do cache, único para o app e sua versão.
const CACHE_NAME = 'peso-corporal-app-cache-v1';

// 2. Lista de todos os arquivos essenciais para o app funcionar offline.
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/manifest.json',
    '/index.tsx',
    '/icons/icon-192.png',
    '/icons/icon-512.png',
    // Recursos externos essenciais
    'https://cdn.tailwindcss.com',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
];

// Evento 'install': Salva todos os assets essenciais em cache.
self.addEventListener('install', evt => {
    console.log('[Service Worker] Evento: Instalar');
    evt.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[Service Worker] Pré-cacheando assets da aplicação...');
                return cache.addAll(ASSETS_TO_CACHE);
            })
            .then(() => {
                console.log('[Service Worker] Todos os assets foram cacheados com sucesso.');
                // Força o novo Service Worker a ativar imediatamente após a instalação.
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('[Service Worker] Falha ao cachear assets essenciais:', error);
            })
    );
});

// Evento 'activate': Limpa caches antigos para evitar conflitos e liberar espaço.
self.addEventListener('activate', evt => {
    console.log('[Service Worker] Evento: Ativar');
    evt.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                .filter(key => key !== CACHE_NAME) // Filtra todos, exceto o cache atual.
                .map(key => {
                    console.log(`[Service Worker] Deletando cache antigo: ${key}`);
                    return caches.delete(key);
                })
            );
        }).then(() => {
            // Garante que o novo Service Worker controle a página imediatamente.
            return self.clients.claim();
        })
    );
});

// Evento 'fetch': Intercepta requisições de rede.
// Estratégia: Cache-First. Tenta servir do cache, se falhar, busca na rede.
self.addEventListener('fetch', evt => {
    // Ignora requisições que não sejam GET (ex: POST, PUT).
    if (evt.request.method !== 'GET') {
        return;
    }

    evt.respondWith(
        caches.match(evt.request).then(cachedResponse => {
            // 1. Se o recurso estiver no cache, retorna a resposta cacheada.
            if (cachedResponse) {
                return cachedResponse;
            }

            // 2. Se não estiver no cache, busca na rede.
            return fetch(evt.request).then(networkResponse => {
                
                // Se a busca na rede for bem-sucedida, clona e salva no cache para uso futuro.
                if (networkResponse && networkResponse.status === 200) {
                    const responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(evt.request, responseToCache);
                    });
                }
                return networkResponse;
            })
            .catch(error => {
                // 3. Se a rede falhar (offline), serve o index.html principal como fallback para navegação.
                // Isso garante que o "app" sempre abra, mesmo sem conexão.
                console.log('[Service Worker] Falha na rede. Servindo fallback offline para navegação.', error);
                if (evt.request.mode === 'navigate') {
                    return caches.match('/index.html');
                }
            });
        })
    );
});

// Evento 'sync' (Opcional): Para sincronização de dados em segundo plano.
self.addEventListener('sync', evt => {
    if (evt.tag === 'sync-data') {
        console.log('[Service Worker] Sincronização em segundo plano iniciada para "sync-data".');
        // Aqui iria a lógica para enviar dados para um backend quando a conexão for restabelecida.
    }
});
