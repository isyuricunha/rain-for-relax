/*
 * Rain for Relax service worker.
 * App shell: stale-while-revalidate (network-first for navigations).
 * Media: cache-first, pre-cached during install so playback works offline.
 */

const CACHE_NAME = "rain-for-relax-v2";
const SHELL = [
	"./",
	"index.html",
	"main.css",
	"app.js",
	"manifest.webmanifest",
	"assets/icon-192.png",
	"assets/icon-512.png",
	"assets/icon-maskable-512.png",
	"assets/apple-touch-icon.png",
	"assets/images/cloud.png",
	"assets/images/cloud-white.png",
	"assets/images/discord.png",
	"assets/images/github.png",
	"assets/images/linkedin.png",
	"assets/images/mail.png",
	"assets/images/telegram.png",
	"assets/images/website.png",
];
const MEDIA = ["assets/chill-rain.mp4", "assets/rain-chill.m4a"];

self.addEventListener("install", (event) => {
	event.waitUntil(
		(async () => {
			const cache = await caches.open(CACHE_NAME);
			await cache.addAll(SHELL);
			// Large media is cached individually so one failed download does
			// not block installation; it caches on first play instead.
			await Promise.all(
				MEDIA.map(async (url) => {
					try {
						const response = await fetch(url, { cache: "reload" });
						if (response.ok) {
							await cache.put(url, response);
						}
					} catch (error) {
						// Media caches on first play instead.
					}
				})
			);
			await self.skipWaiting();
		})()
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		(async () => {
			const keys = await caches.keys();
			await Promise.all(
				keys
					.filter((key) => key !== CACHE_NAME)
					.map((key) => caches.delete(key))
			);
			await self.clients.claim();
		})()
	);
});

self.addEventListener("fetch", (event) => {
	const request = event.request;
	if (request.method !== "GET") {
		return;
	}

	const sameOrigin = new URL(request.url).origin === self.location.origin;
	const isMedia =
		request.destination === "audio" || request.destination === "video";

	if (isMedia && sameOrigin) {
		event.respondWith(
			(async () => {
				const cache = await caches.open(CACHE_NAME);
				const cached = await cache.match(request);
				if (cached) {
					return cached;
				}
				const response = await fetch(request);
				if (response.ok) {
					cache.put(request, response.clone());
				}
				return response;
			})()
		);
		return;
	}

	if (request.mode === "navigate") {
		event.respondWith(
			(async () => {
				try {
					const response = await fetch(request);
					const cache = await caches.open(CACHE_NAME);
					cache.put("./", response.clone());
					return response;
				} catch (error) {
					const cache = await caches.open(CACHE_NAME);
					return (
						(await cache.match("./")) ||
						(await cache.match("index.html"))
					);
				}
			})()
		);
		return;
	}

	if (sameOrigin) {
		event.respondWith(
			(async () => {
				const cache = await caches.open(CACHE_NAME);
				const cached = await cache.match(request);
				const network = fetch(request)
					.then((response) => {
						if (response.ok) {
							cache.put(request, response.clone());
						}
						return response;
					})
					.catch(() => cached);
				return cached || network;
			})()
		);
	}
});
