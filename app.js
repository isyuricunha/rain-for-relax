/*
 * Rain for Relax - player behavior.
 * Vanilla JS, no build step. Handles the start gate (browser autoplay
 * policy), smooth volume fades, the sleep timer and service worker setup.
 */

(function () {
	"use strict";

	var FADE_START_SECONDS = 10;

	var audio = new Audio("assets/rain-chill.m4a");
	audio.loop = true;
	audio.preload = "auto";

	var video = document.getElementById("background-video");
	var startPanel = document.getElementById("start-panel");
	var startBtn = document.getElementById("start-btn");
	var controls = document.getElementById("player-controls");
	var volumeSlider = document.getElementById("volume-slider");
	var muteButton = document.getElementById("mute-btn");
	var timerBtn = document.getElementById("timer-btn");
	var timerOptions = document.getElementById("timer-options");
	var timerDisplay = document.getElementById("timer-display");
	var keyboardHelp = document.getElementById("keyboard-help");

	var started = false;
	var isMuted = false;
	var lastVolume = 0.5;
	var fadeId = 0;
	var timerInterval = null;
	var endTime = 0;
	var timerFading = false;

	var targetVolume = 0.5;
	var savedVolume = parseFloat(localStorage.getItem("rainVolume"));
	if (!isNaN(savedVolume)) {
		targetVolume = clamp(savedVolume);
	}
	audio.volume = targetVolume;

	function clamp(value) {
		return Math.min(1, Math.max(0, value));
	}

	/* Volume fades (rAF loop; user input cancels any running fade). */
	function fadeVolume(from, to, duration) {
		var id = ++fadeId;
		var startTime = performance.now();
		function step(now) {
			if (id !== fadeId) {
				return;
			}
			var t = Math.min(1, (now - startTime) / duration);
			audio.volume = from + (to - from) * t;
			if (t < 1) {
				requestAnimationFrame(step);
			}
		}
		requestAnimationFrame(step);
	}

	function cancelFade() {
		fadeId++;
	}

	function updateSliderFill() {
		var pct = targetVolume * 100 + "%";
		volumeSlider.style.background =
			"linear-gradient(to right, var(--accent-teal) 0%, var(--accent-teal) " +
			pct +
			", rgba(232, 228, 216, 0.25) " +
			pct +
			")";
	}

	/* The SVG paths below are code-authored literals, never user input;
	   innerHTML here cannot carry untrusted content. Icons are Feather's
	   volume-2 (unmuted) and volume-x (muted). */
	function updateMuteButton() {
		var icon = muteButton.querySelector("svg");
		if (isMuted || audio.volume === 0) {
			icon.innerHTML =
				'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
				'<line x1="23" y1="9" x2="17" y2="15"></line>' +
				'<line x1="17" y1="9" x2="23" y2="15"></line>';
		} else {
			icon.innerHTML =
				'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
				'<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
				'<path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>';
		}
	}

	/* Start gate: browsers block autoplay with sound until a user gesture. */
	function startPlayback() {
		if (started) {
			return;
		}
		started = true;
		startPanel.style.display = "none";
		controls.hidden = false;
		revealControls();

		audio.volume = 0;
		var playAttempt = audio.play();
		if (playAttempt) {
			playAttempt.then(function () {
				fadeVolume(0, targetVolume, 1500);
			});
		}
	}

	function enterPlayerDirectly() {
		started = true;
		startPanel.style.display = "none";
		controls.hidden = false;
		revealControls();
		fadeVolume(0, targetVolume, 1500);
	}

	function revealControls() {
		var blocks = controls.querySelectorAll(":scope > *");
		for (var i = 0; i < blocks.length; i++) {
			blocks[i].classList.add("enter");
			blocks[i].style.setProperty("--enter-delay", i * 100 + "ms");
		}
	}

	/* Mute and volume controls. lastVolume remembers the pre-mute level. */
	function toggleMute() {
		if (isMuted) {
			isMuted = false;
			targetVolume = lastVolume || 0.5;
			audio.volume = targetVolume;
			volumeSlider.value = targetVolume;
		} else {
			isMuted = true;
			lastVolume = targetVolume || 0.5;
			cancelFade();
			audio.volume = 0;
			volumeSlider.value = 0;
		}
		updateMuteButton();
		updateSliderFill();
	}

	function adjustVolume(delta) {
		cancelFade();
		isMuted = false;
		targetVolume = clamp(targetVolume + delta);
		lastVolume = targetVolume || lastVolume;
		audio.volume = targetVolume;
		volumeSlider.value = targetVolume;
		updateMuteButton();
		updateSliderFill();
	}

	volumeSlider.addEventListener("input", function () {
		cancelFade();
		isMuted = false;
		targetVolume = clamp(parseFloat(this.value));
		lastVolume = targetVolume || lastVolume;
		audio.volume = targetVolume;
		updateMuteButton();
		updateSliderFill();
	});

	muteButton.addEventListener("click", toggleMute);

	/* Keep the saved preference in sync. */
	audio.addEventListener("volumechange", function () {
		if (!isNaN(parseFloat(audio.volume))) {
			localStorage.setItem("rainVolume", audio.volume);
		}
	});

	/* Sleep timer with a soft fade-out before pause. */
	function toggleTimerOptions() {
		timerOptions.classList.toggle("open");
	}

	timerBtn.addEventListener("click", toggleTimerOptions);

	Array.prototype.forEach.call(
		timerOptions.querySelectorAll("button[data-minutes]"),
		function (button) {
			button.addEventListener("click", function () {
				var minutes = parseInt(button.getAttribute("data-minutes"), 10);
				startTimer(minutes * 60);
				timerOptions.classList.remove("open");
			});
		}
	);

	document.getElementById("cancel-timer").addEventListener("click", function () {
		clearInterval(timerInterval);
		timerFading = false;
		cancelFade();
		timerDisplay.textContent = "";
		timerBtn.classList.remove("timer-active");
		timerOptions.classList.remove("open");
		if (started && !audio.paused) {
			fadeVolume(audio.volume, targetVolume, 500);
		}
	});

	function startTimer(durationSeconds) {
		clearInterval(timerInterval);
		timerFading = false;
		cancelFade();
		endTime = Date.now() + durationSeconds * 1000;
		timerBtn.classList.add("timer-active");
		updateTimerDisplay();
		timerInterval = setInterval(updateTimerDisplay, 250);
	}

	function updateTimerDisplay() {
		var remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

		if (remaining <= 0) {
			clearInterval(timerInterval);
			timerFading = false;
			timerBtn.classList.remove("timer-active");
			timerDisplay.textContent = "Timer: Complete";
			audio.pause();
			audio.volume = targetVolume;
			setTimeout(function () {
				timerDisplay.textContent = "";
			}, 3000);
			return;
		}

		if (remaining <= FADE_START_SECONDS && !timerFading) {
			timerFading = true;
			fadeVolume(audio.volume, 0, remaining * 1000);
		}

		var minutes = Math.floor(remaining / 60);
		var seconds = remaining % 60;
		timerDisplay.textContent =
			"Timer: " + minutes + ":" + String(seconds).padStart(2, "0");
	}

	document.addEventListener("click", function (event) {
		if (
			!event.target.closest(".sleep-timer") &&
			!event.target.closest("#timer-options")
		) {
			timerOptions.classList.remove("open");
		}
	});

	/* Keyboard shortcuts. Interactive elements keep their native keys. */
	document.addEventListener("keydown", function (e) {
		var tag = (e.target.tagName || "").toLowerCase();
		var interactive = tag === "button" || tag === "a" || tag === "input";

		if (e.key === " " || e.key === "Enter") {
			if (interactive) {
				return;
			}
			e.preventDefault();
			toggleMute();
		} else if (e.key === "m" || e.key === "M") {
			toggleMute();
		} else if (e.key === "ArrowUp") {
			if (tag === "input") {
				return;
			}
			e.preventDefault();
			adjustVolume(0.1);
		} else if (e.key === "ArrowDown") {
			if (tag === "input") {
				return;
			}
			e.preventDefault();
			adjustVolume(-0.1);
		} else if ((e.key === "t" || e.key === "T") && tag !== "input") {
			e.preventDefault();
			toggleTimerOptions();
		}
	});

	/* Keyboard help: hidden after 8s or first interaction, once per session. */
	function setupKeyboardHelp() {
		if (sessionStorage.getItem("keyboardHelpShown")) {
			keyboardHelp.style.display = "none";
			return;
		}

		var helpTimeout = setTimeout(hideKeyboardHelp, 8000);
		var hideOnInteraction = function () {
			clearTimeout(helpTimeout);
			hideKeyboardHelp();
			document.removeEventListener("click", hideOnInteraction);
			document.removeEventListener("keydown", hideOnInteraction);
			volumeSlider.removeEventListener("input", hideOnInteraction);
			muteButton.removeEventListener("click", hideOnInteraction);
		};

		document.addEventListener("click", hideOnInteraction);
		document.addEventListener("keydown", hideOnInteraction);
		volumeSlider.addEventListener("input", hideOnInteraction);
		muteButton.addEventListener("click", hideOnInteraction);
	}

	function hideKeyboardHelp() {
		keyboardHelp.classList.add("hidden");
		sessionStorage.setItem("keyboardHelpShown", "true");
	}

	/* Boot. */
	startBtn.addEventListener("click", startPlayback);
	updateMuteButton();
	updateSliderFill();
	volumeSlider.value = targetVolume;
	setupKeyboardHelp();

	if (video) {
		video.play().catch(function () {
			/* Autoplay fallbacks are handled by the browser UI. */
		});
	}

	// Some browsers allow autoplay with sound (high media engagement); in
	// those, skip the start gate. Otherwise the gate waits for the click.
	audio.play().then(
		function () {
			enterPlayerDirectly();
		},
		function () {
			/* Blocked: the start button handles it. */
		}
	);

	if ("serviceWorker" in navigator) {
		window.addEventListener("load", function () {
			navigator.serviceWorker.register("./sw.js");
		});
	}
})();
