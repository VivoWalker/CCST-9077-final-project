(() => {
    "use strict";

    // The same script runs in a worker for optional image reads. Missing files
    // resolve to null, and the page can render its fallback without waiting.
    if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) {
        self.addEventListener("message", async ({ data: url }) => {
            let image = null;
            try {
                const response = await fetch(url);
                if (response.ok) image = await response.blob();
            } catch {
                // The main thread already has a fallback for this image.
            }
            self.postMessage({ url, image });
        });
        return;
    }

    // Interface labels only. Narrative, records, choices and routes live in story.json.
    const labels = {
        language: ["Language", "语言"],
        loading: ["Loading…", "正在载入…"],
        loadError: ["The case couldn’t load", "无法载入案件"],
        fileHint: ["Run a local server to load story.json.", "请用本地服务器加载 story.json。"],
        serverHint: ["Check that story.json is in the same folder as index.html and is served as valid JSON.", "请确认 story.json 与 index.html 在同一文件夹，且服务器能读取有效的 JSON。"],
        serverAddress: ["Open http://localhost:8000.", "打开 http://localhost:8000。"],
        start: ["Start Case", "开始调查"],
        continueCase: ["Continue", "继续游戏"],
        prologue: ["Prologue", "序章"],
        investigation: ["Investigation", "调查"],
        trial: ["Tribunal", "裁定"],
        epilogue: ["Epilogue", "尾声"],
        backlog: ["Backlog", "对话记录"],
        backlogEmpty: ["No dialogue yet.", "暂无对话。"],
        mute: ["Mute SFX", "关闭音效"],
        unmute: ["Unmute SFX", "开启音效"],
        handbook: ["Handbook", "手册"],
        evidence: ["Case Evidence", "案件证物"],
        quantumFiles: ["Quantum Files", "量子档案"],
        profiles: ["Profiles", "人物档案"],
        personality: ["Personality", "性格"],
        trait: ["Trait", "特征"],
        profileUpdated: ["Updated", "已更新"],
        handbookEmpty: ["No unlocked records.", "暂无已解锁的记录。"],
        updated: ["Handbook updated", "手册已更新"],
        new: ["New", "新增"],
        unread: ["unread", "条未读"],
        disclaimer: ["Disclaimer", "演示声明"],
        restart: ["Restart", "重新开始"],
        restartPrompt: ["This replaces your current progress.", "当前进度将被覆盖。"],
        cancel: ["Cancel", "取消"],
        close: ["Close", "关闭"],
        next: ["Next line", "下一句"],
        reveal: ["Reveal line", "显示完整对话"],
        visited: ["Investigated", "已调查"],
        leads: ["leads investigated", "条线索已调查"],
        proceed: ["Enter Tribunal", "进入裁定"],
        prisonBlueprint: ["Map", "地图"],
        mapFloors: ["Floors", "楼层"],
        roomsRemaining: ["left to investigate", "个待调查房间"],
        roomNew: ["New", "待调查"],
        roomChecked: ["Checked", "已调查"],
        tried: ["Tried", "已尝试"],
        correct: ["Correct", "正确"],
        statement: ["Statement", "证词"],
        previousStatement: ["‹ Prev", "‹ 上一句"],
        nextStatement: ["Next ›", "下一句 ›"],
        press: ["Press", "追问"],
        object: ["Object!", "反对"],
        backToTestimony: ["Back to Testimony", "返回证词"],
        present: ["Present Evidence", "出示证据"],
        objectionSustained: ["OBJECTION!", "我反对！"],
        diagnosticUnlocked: ["Diagnostic Mode Unlocked", "隐藏光子诊断页已开启"],
        photonDiagnosticUnlocked: ["Photon Diagnostic Unlocked", "光子诊断页已开启"],
        ringing: ["Ringing…", "正在呼叫…"],
        checkSamples: ["Compare selected samples", "比对所选样本"],
        sampleRow: ["Sample", "样本"],
        selectedSamples: ["Selected", "已选"],
        siftAgain: ["Keep every row where the two basis symbols match.", "请选中两端偏振基符号相同的所有样本。"],
        excludedSample: ["Different bases", "偏振基不同"],
        chooseCategory: ["Choose a category", "请选择分类"],
        checkCategories: ["Verify Shell & Seal", "核验外壳与印记"],
        classifyAgain: ["Review the marked categories and try again.", "请重新检查标出的分类。"],
        timelineOrder: ["Your order", "当前顺序"],
        checkTimeline: ["Check the order", "核对顺序"],
        reorder: ["Tap a placed event to remove it and try a different order.", "点击已排入的事件可撤回，再调整顺序。"],
        reviewConclusion: ["Compare that conclusion with the timeline and the diagram.", "请对照时间线和示意图，再判断一次。"],
        continueTask: ["Continue", "继续"],
        realScience: ["Real Science", "真实科学"],
        creativeLicense: ["Creative License", "戏剧设定"],
        replay: ["Replay from Start", "从头重玩"],
        photon: ["Photon", "光子"],
        sender: ["Sender", "发送方"],
        eve: ["Eve", "窃听者"],
        filter: ["Filter choice", "选择滤光片"],
        receiver: ["Receiver check", "接收端比对"],
        measured: ["photons measured", "个光子已测量"],
        disturbed: ["Basis mismatch", "基不匹配"],
        match: ["Match", "相符"],
        error: ["Detected error", "检测到误码"],
        noComparison: ["Different bases", "未使用相同的基"],
        errorRate: ["Error rate", "误码率"],
        alarm: ["SEAL ALARM TRIGGERED", "印记警报触发"],
        tryAgain: ["Try Again", "再试一次"],
        continueInvestigation: ["Continue Investigation", "继续调查"],
        unknown: ["This scene could not be loaded.", "无法载入这个场景。"],
        neutral: ["Neutral", "平静"],
        worried: ["Worried", "担忧"],
        determined: ["Determined", "坚定"],
        shocked: ["Shocked", "震惊"],
        sad: ["Sad", "悲伤"],
        smile: ["Smiling", "微笑"],
        quiet: ["Quiet", "沉默"],
        nervous: ["Nervous", "紧张"],
        defensive: ["Defensive", "辩解"],
        panic: ["Panicked", "慌张"],
        crying: ["Crying", "哭泣"],
        cold: ["Cold", "冷淡"],
        serious: ["Serious", "严肃"],
        relieved: ["Relieved", "安心"],
        smug: ["Smug", "得意"],
        amused: ["Amused", "玩味"],
    };

    const handbookSections = {
        evidence: "unlockEvidence",
        quantumFiles: "unlockQuantumFiles",
        profiles: "unlockProfileUpdates",
    };
    const presentSections = ["evidence", "quantumFiles"];
    const settingsKey = "ccst9077.vn.settings";
    const saveSchema = 2;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const byId = (id) => document.getElementById(id);
    const stage = byId("stage");
    const gameScreen = byId("game-screen");
    const playfield = byId("playfield");
    const scenePanel = byId("scene-panel");
    const dialogueCard = byId("dialogue-card");
    const lineText = byId("line-text");
    const lineRecordings = byId("line-recordings");
    const objectionBanner = byId("objection-banner");
    const backdrop = byId("backdrop");
    const portrait = byId("portrait");
    const overlay = byId("overlay");
    const overlayBody = byId("overlay-body");
    const handbookAnnouncement = byId("handbook-announcement");
    const unreadBadge = byId("handbook-unread");
    const assetWorkerScript = document.currentScript.src;
    const knownImages = new Map();
    const pendingImages = new Map();
    const openedHandbookEntries = new Set();

    let story;
    let progress;
    let assetWorker;
    let pendingTransition;
    let overlayMode;
    let handbookTab = "evidence";
    let handbookTimer;
    let typingFrame;
    let activeText = "";
    let recordingPlayer;
    const storedSettings = readStorage(settingsKey);
    let language = storedSettings?.language === "zh" ? "zh" : "en";
    let muted = storedSettings?.muted === true;

    function readStorage(key) {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch {
            return null;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Private browsing or a full quota should not prevent playing.
        }
    }

    function t(key) {
        return labels[key]?.[language === "zh" ? 1 : 0] ?? key;
    }

    function storyText(value) {
        if (typeof value === "string") return value;
        return value?.[language] ?? value?.[story?.meta.defaultLang] ?? value?.en ?? value?.zh ?? "";
    }

    function node(tag, className, text) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;
        return element;
    }

    function button(text, className, onClick, id) {
        const element = node("button", className, text);
        element.type = "button";
        if (id) element.id = id;
        element.addEventListener("click", onClick);
        return element;
    }

    function color(value, fallback) {
        return typeof value === "string" && /^#[\da-f]{6}$/i.test(value) ? value : fallback;
    }

    function currentScene() {
        return story?.scenes[progress?.sceneId];
    }

    function handbookEntries(section) {
        return story.handbook?.[section] ?? {};
    }

    function handbookUnlocks(section) {
        const entries = handbookEntries(section);
        if (section !== "profiles") return entries;
        return Object.assign({}, ...Object.values(entries).map((profile) => profile.updates));
    }

    function saveKey() {
        return "ccst9077.vn." + story.meta.id;
    }

    function saveProgress() {
        writeStorage(saveKey(), { schema: saveSchema, storyVersion: story.meta.version, progress });
    }

    function loadProgress() {
        const key = saveKey();
        const saved = readStorage(key);
        const state = saved?.progress;
        const scene = typeof state?.sceneId === "string" && Object.hasOwn(story.scenes, state.sceneId)
            ? story.scenes[state.sceneId] : null;
        const valid = saved?.schema === saveSchema && saved.storyVersion === story.meta.version && scene &&
            Number.isInteger(state.lineIndex) && state.lineIndex >= 0 &&
            (scene.type !== "dialogue" || state.lineIndex < dialogueLines(scene, state.entryFrom).length) &&
            Array.isArray(state.flags) && Array.isArray(state.history) && Array.isArray(state.tried) &&
            Array.isArray(state.visitedLocations) &&
            state.samples && typeof state.samples === "object" &&
            Object.keys(handbookSections).every((type) =>
                Array.isArray(state.unlocked?.[type]) && Array.isArray(state.unread?.[type]));
        if (!valid) {
            try {
                localStorage.removeItem(key);
            } catch {
                // Storage may be disabled. The title screen still works.
            }
            return null;
        }
        if (scene.type === "cross_examination") {
            const exam = state.examination;
            const resolutionMode = scene.resolutionType === "present_handbook" ? "present" : "rebuttal";
            if (!Number.isInteger(exam?.index) || exam.index < 0 || exam.index >= scene.statements.length ||
                !["testimony", resolutionMode].includes(exam.mode) ||
                !presentSections.includes(exam.section) || !Array.isArray(exam.tried)) {
                state.examination = firstExamination(scene);
                state.feedback = null;
            } else {
                const highlights = scene.statements[exam.index].highlights ?? [];
                if (!highlights.some((highlight) => highlight.id === exam.highlightId)) {
                    exam.highlightId = highlights[0]?.id ?? null;
                }
            }
        }
        if (state.feedback && !feedbackLines(scene, state.feedback)[state.feedback.lineIndex]) {
            state.feedback = null;
        }
        if (isTapAction(scene)) {
            state.actionTaps = Number.isInteger(state.actionTaps)
                ? Math.max(0, Math.min(state.actionTaps, scene.requiredTaps - 1)) : 0;
        }
        if (scene.type === "evidence_task") state.evidenceTask = restoreEvidenceTask(scene, state.evidenceTask);
        return state;
    }

    function firstExamination(scene) {
        return {
            index: 0,
            highlightId: scene.statements[0]?.highlights?.[0]?.id ?? null,
            mode: "testimony",
            section: "evidence",
            tried: [],
        };
    }

    function firstProgress() {
        const sections = Object.keys(handbookSections);
        return {
            sceneId: null,
            lineIndex: 0,
            lastLocationKey: null,
            visitedLocations: [],
            entryFrom: null,
            mapFloor: null,
            flags: [],
            unlocked: Object.fromEntries(sections.map((type) => [type,
                Object.entries(handbookUnlocks(type)).filter(([, entry]) => entry.unlockedByDefault === true)
                    .map(([id]) => id),
            ])),
            unread: Object.fromEntries(sections.map((type) => [type, []])),
            history: [],
            tried: [],
            feedback: null,
            samples: {},
        };
    }

    function applySceneEffects(scene) {
        for (const flag of scene.setFlags ?? []) {
            if (!progress.flags.includes(flag)) progress.flags.push(flag);
        }
        let updated = false;
        for (const [section, field] of Object.entries(handbookSections)) {
            if (!scene[field]?.length) continue;
            const entries = handbookUnlocks(section);
            for (const id of scene[field]) {
                if (!Object.hasOwn(entries, id) || progress.unlocked[section].includes(id)) continue;
                progress.unlocked[section].push(id);
                progress.unread[section].push(id);
                updated = true;
            }
        }
        return updated;
    }

    function recordLine(reference) {
        progress.history.push({ sceneId: progress.sceneId, ...reference });
    }

    function effectsAtEnd(scene) {
        if (scene.unlockTiming) return scene.unlockTiming === "end";
        return scene.act === "investigation" || scene.act === "trial";
    }

    function dialogueLines(scene, entryFrom) {
        const transitions = scene.entryTransitions;
        if (!transitions) return scene.lines;
        const prefix = entryFrom === null ? transitions.first
            : (transitions.from?.[entryFrom] ?? transitions.defaultReturn);
        return [...(prefix ?? []), ...scene.lines];
    }

    function recordDialogueLine() {
        recordLine({ lineIndex: progress.lineIndex, entryFrom: progress.entryFrom });
    }

    function enterScene(id, handbookUpdated = false) {
        const scene = story.scenes[id];
        if (!scene) return;
        progress.sceneId = id;
        progress.lineIndex = 0;
        progress.entryFrom = progress.visitedLocations.length === 0 ? null : progress.lastLocationKey;
        if (scene.locationKey) {
            if (scene.entryTransitions && !progress.visitedLocations.includes(scene.locationKey)) {
                progress.visitedLocations.push(scene.locationKey);
            }
            progress.lastLocationKey = scene.locationKey;
        }
        progress.tried = [];
        progress.feedback = null;
        progress.samples = {};
        progress.actionTaps = 0;
        progress.examination = scene.type === "cross_examination" ? firstExamination(scene) : null;
        progress.evidenceTask = scene.type === "evidence_task" ? restoreEvidenceTask(scene) : null;
        const updatedOnEntry = !effectsAtEnd(scene) && applySceneEffects(scene);
        const firstLine = scene.type === "dialogue" ? dialogueLines(scene, progress.entryFrom)[0] : null;
        if (firstLine) recordDialogueLine();
        if (progress.examination) recordLine({ statementId: scene.statements[0].id });
        saveProgress();
        renderGame({ animate: true, resetScroll: true });
        if (firstLine?.playRecording) playRecording(firstLine.playRecording);
        if (!overlay.open && !gameScreen.inert) playfield.focus({ preventScroll: true });
        if (handbookUpdated || updatedOnEntry) announceHandbookUpdate();
        if (overlay.open) renderOverlay();
    }

    function beginCase() {
        stopTransition();
        recordingPlayer?.pause();
        clearHandbookAnnouncement();
        openedHandbookEntries.clear();
        handbookTab = "evidence";
        progress = firstProgress();
        enterScene(story.meta.startScene);
    }

    function clearHandbookAnnouncement() {
        clearTimeout(handbookTimer);
        handbookAnnouncement.textContent = "";
        unreadBadge.classList.remove("is-updated");
    }

    function announceHandbookUpdate() {
        clearTimeout(handbookTimer);
        handbookAnnouncement.textContent = t("updated");
        unreadBadge.classList.add("is-updated");
        handbookTimer = setTimeout(clearHandbookAnnouncement, 2600);
    }

    function showScreen(name) {
        stage.dataset.screen = name;
        for (const screen of ["loading", "title", "game"]) {
            byId(screen + "-screen").hidden = screen !== name;
        }
    }

    function syncLanguage() {
        document.documentElement.lang = language === "zh" ? "zh-Hans" : "en";
        for (const group of document.querySelectorAll("[data-language-control]")) {
            group.setAttribute("aria-label", t("language"));
        }
        for (const control of document.querySelectorAll("[data-lang]")) {
            control.setAttribute("aria-pressed", String(control.dataset.lang === language));
            control.hidden = !["en", "zh"].includes(control.dataset.lang) ||
                (Array.isArray(story?.meta.supportedLangs) && !story.meta.supportedLangs.includes(control.dataset.lang));
        }
        byId("loading-label").textContent = t("loading");
        byId("close-overlay").setAttribute("aria-label", t("close"));
        if (story) document.title = storyText(story.meta.title);
    }

    function renderTitle() {
        showScreen("title");
        syncLanguage();
        byId("case-title").textContent = storyText(story.meta.title);
        byId("start-case").textContent = t("start");
        byId("continue-case").textContent = t("continueCase");
        byId("continue-case").hidden = !loadProgress();
    }

    function updateHandbookBadge() {
        const count = Object.values(progress.unread).reduce((sum, ids) => sum + ids.length, 0);
        unreadBadge.hidden = count === 0;
        unreadBadge.textContent = count;
        byId("handbook-button").setAttribute("aria-label", t("handbook") +
            (count ? " (" + count + " " + t("unread") + ")" : ""));
    }

    function updateMuteButton() {
        const control = byId("sound-button");
        control.textContent = t(muted ? "unmute" : "mute");
        control.setAttribute("aria-pressed", String(muted));
    }

    function renderHud(scene) {
        const actLabel = byId("act-label");
        actLabel.textContent = typeof scene.act === "string" ? t(scene.act) : storyText(scene.act);
        const location = story.backgrounds?.[scene.bg];
        const locationLabel = byId("location-label");
        locationLabel.textContent = storyText(location?.label);
        locationLabel.hidden = !locationLabel.textContent || locationLabel.textContent === actLabel.textContent;
        byId("backlog-button").textContent = t("backlog");
        byId("handbook-label").textContent = t("handbook");
        byId("restart-case").textContent = t("restart");
        if (handbookAnnouncement.textContent && handbookAnnouncement.textContent !== t("updated")) {
            handbookAnnouncement.textContent = t("updated");
        }
        updateMuteButton();
        updateHandbookBadge();
    }

    function assetUrl(path) {
        if (!path) return "";
        try {
            const url = new URL(path, document.baseURI);
            return url.origin === location.origin && ["http:", "https:"].includes(url.protocol) ? url.href : "";
        } catch {
            return "";
        }
    }

    function decodableImage(url) {
        return new Promise((resolve) => {
            const image = new Image();
            image.onload = () => resolve(url);
            image.onerror = () => resolve(null);
            image.src = url;
        });
    }

    function getAssetWorker() {
        if (assetWorker !== undefined) return assetWorker;
        assetWorker = null;
        try {
            const worker = new Worker(assetWorkerScript);
            worker.addEventListener("message", async ({ data: { url, image } }) => {
                const resolve = pendingImages.get(url);
                if (!resolve) return;
                pendingImages.delete(url);
                const objectUrl = image ? URL.createObjectURL(image) : null;
                const source = objectUrl ? await decodableImage(objectUrl) : null;
                if (objectUrl && !source) URL.revokeObjectURL(objectUrl);
                resolve(source);
            });
            worker.addEventListener("error", (event) => {
                event.preventDefault();
                worker.terminate();
                assetWorker = null;
                for (const [url, resolve] of pendingImages) resolve(decodableImage(url));
                pendingImages.clear();
            });
            assetWorker = worker;
        } catch {
            // A static host can disable workers. The image loader still works there.
        }
        return assetWorker;
    }

    function loadImage(url) {
        if (!knownImages.has(url)) {
            const worker = getAssetWorker();
            const source = worker ? new Promise((resolve) => {
                pendingImages.set(url, resolve);
                worker.postMessage(url);
            }) : decodableImage(url);
            knownImages.set(url, source);
        }
        return knownImages.get(url);
    }

    function setImage(image, path, setVisible) {
        const url = assetUrl(path);
        if (image.dataset.source === url) return;
        image.dataset.source = url;
        image.hidden = true;
        image.removeAttribute("src");
        setVisible(false);
        if (!url) return;
        loadImage(url).then((source) => {
            // A later line may have changed the image while this request was in flight.
            if (image.dataset.source !== url || !source) return;
            image.src = source;
            image.hidden = false;
            setVisible(true);
        });
    }

    function renderBackground(bg) {
        const location = story.backgrounds?.[bg];
        backdrop.style.setProperty("--location-color", color(location?.fallbackColor, "#151628"));
        setImage(byId("background-image"), location?.asset, (visible) => {
            backdrop.dataset.image = String(visible);
        });
    }

    function initials(name) {
        if (/\p{Script=Han}/u.test(name)) return Array.from(name).slice(0, 2).join("");
        return name.split(/\s+/u).slice(0, 2).map((part) => Array.from(part)[0]).join("").toUpperCase();
    }

    function renderPortrait(line) {
        const speaker = story.characters?.[line?.speaker];
        const name = storyText(speaker?.name);
        portrait.hidden = !name;
        playfield.dataset.hasPortrait = String(Boolean(name));
        if (!name) {
            setImage(byId("sprite-image"), null, () => {});
            return;
        }
        const picture = byId("sprite-image");
        const placeholder = byId("portrait-placeholder");
        const expression = line.sprite ?? "neutral";
        const sprite = speaker.sprites?.[expression] ?? speaker.standingSprite ?? speaker.profilePortrait;
        const defaultCrop = speaker.standingSprite && sprite !== speaker.profilePortrait ? 0.54 : 1;
        portrait.style.setProperty("--portrait-crop", String(speaker.portraitCrop ?? defaultCrop));
        picture.alt = name;
        placeholder.setAttribute("aria-label", name + ", " + t(expression));
        portrait.style.setProperty("--speaker-color", color(speaker.color, "#9bdce4"));
        byId("portrait-initials").textContent = initials(name);
        byId("portrait-role").textContent = storyText(speaker.role);
        byId("portrait-expression").textContent = t(expression);
        setImage(picture, sprite, (visible) => { placeholder.hidden = visible; });
        placeholder.hidden = !picture.hidden;
    }

    function stopTyping() {
        if (typingFrame) cancelAnimationFrame(typingFrame);
        typingFrame = null;
    }

    function syncAdvance() {
        const available = !dialogueCard.hidden &&
            (Boolean(typingFrame) || Boolean(progress.feedback) || currentScene()?.type === "dialogue");
        dialogueCard.dataset.advancing = String(available);
        dialogueCard.dataset.typing = String(Boolean(typingFrame));
        const arrow = byId("advance-line");
        arrow.hidden = !available;
        arrow.setAttribute("aria-label", t(typingFrame ? "reveal" : "next"));
    }

    function finishTyping() {
        stopTyping();
        lineText.textContent = activeText;
        syncAdvance();
    }

    function selectHighlight(id) {
        const exam = progress.examination;
        if (pendingTransition || progress.feedback || exam.mode !== "testimony" || exam.highlightId === id) return;
        playSound("click");
        exam.highlightId = id;
        for (const control of lineText.querySelectorAll("[data-highlight]")) {
            control.setAttribute("aria-pressed", String(control.dataset.highlight === id));
        }
        saveProgress();
    }

    function renderHighlightedLine(highlights) {
        const exam = progress.examination;
        const matches = highlights.map((highlight) => {
            const phrase = storyText(highlight.phrase);
            return { id: highlight.id, phrase, start: activeText.indexOf(phrase) };
        }).filter(({ phrase, start }) => phrase && start >= 0).sort((a, b) => a.start - b.start);
        lineText.replaceChildren();
        let cursor = 0;
        for (const { id, phrase, start } of matches) {
            if (start < cursor) continue;
            const control = button(phrase, "testimony-highlight", (event) => {
                event.stopPropagation();
                selectHighlight(id);
            });
            control.dataset.highlight = id;
            control.setAttribute("aria-pressed", String(exam.highlightId === id));
            control.disabled = exam.mode !== "testimony" || Boolean(pendingTransition?.kind);
            lineText.append(activeText.slice(cursor, start), control);
            cursor = start + phrase.length;
        }
        lineText.append(activeText.slice(cursor));
    }

    function displayLine(line, animate) {
        stopTyping();
        renderPortrait(line);
        dialogueCard.hidden = !line;
        const playback = recordingButtons(line?.recordings);
        lineRecordings.replaceChildren(...playback);
        lineRecordings.hidden = playback.length === 0;
        const announcement = byId("line-announcement");
        if (!line) {
            announcement.textContent = "";
            lineText.replaceChildren();
            syncAdvance();
            return;
        }
        const character = story.characters?.[line.speaker];
        const name = storyText(character?.name);
        const speakerPlate = byId("speaker-plate");
        speakerPlate.textContent = name;
        speakerPlate.hidden = !name;
        dialogueCard.style.setProperty("--speaker-color", color(character?.color, "#9bdce4"));
        activeText = storyText(line.text);
        announcement.textContent = name ? name + ". " + activeText : activeText;
        lineText.scrollTop = 0;
        lineText.setAttribute("aria-hidden", String(!line.highlights?.length));
        if (line.highlights?.length) {
            renderHighlightedLine(line.highlights);
            syncAdvance();
            return;
        }
        if (!animate || reducedMotion.matches || !activeText) {
            finishTyping();
            return;
        }

        const segments = typeof Intl.Segmenter === "function"
            ? Array.from(new Intl.Segmenter(language, { granularity: "grapheme" }).segment(activeText), (part) => part.segment)
            : Array.from(activeText);
        const started = performance.now();
        lineText.textContent = segments.slice(0, 3).join("");
        function tick(time) {
            const length = 3 + Math.floor((time - started) / 16);
            if (length >= segments.length) {
                finishTyping();
                return;
            }
            lineText.textContent = segments.slice(0, length).join("");
            typingFrame = requestAnimationFrame(tick);
        }
        typingFrame = requestAnimationFrame(tick);
        syncAdvance();
    }

    function advance() {
        if (!progress || overlay.open || pendingTransition || dialogueCard.hidden) return;
        if (typingFrame) {
            finishTyping();
            return;
        }
        const scene = currentScene();
        if (progress.feedback) {
            playSound("click");
            advanceFeedback(scene);
            return;
        }
        if (scene.type !== "dialogue") return;
        playSound("click");
        const lines = dialogueLines(scene, progress.entryFrom);
        if (progress.lineIndex + 1 < lines.length) {
            progress.lineIndex++;
            recordDialogueLine();
            saveProgress();
            const line = lines[progress.lineIndex];
            displayLine(line, true);
            if (line.playRecording) playRecording(line.playRecording);
        } else {
            transitionAfter(scene.next);
        }
    }

    function sceneCard(title, extraClass = "") {
        const card = node("div", "scene-card " + extraClass);
        card.append(node("h2", "", title));
        return card;
    }

    function visitHotspot(hotspot) {
        if (pendingTransition) return;
        playSound("click");
        transitionAfter(hotspot.targetScene);
    }

    function investigationFooter(scene, blueprint = false) {
        const required = scene.requiredFlags ?? [];
        const found = required.filter((flag) => progress.flags.includes(flag)).length;
        const footer = node("div", "scene-foot");
        const count = found + (blueprint ? " / " : "/") + required.length + " " + t(blueprint ? "visited" : "leads");
        const status = node("p", "investigation-progress", count);
        status.id = "investigation-progress";
        footer.append(status);
        if (found === required.length && scene.autoProceedOnComplete !== true) {
            footer.append(button(t("proceed"), "button primary", () => {
                playSound("click");
                transitionAfter(scene.onAllCompleteScene);
            }, "proceed-trial"));
        }
        return footer;
    }

    function renderMapRoom(room, hotspot) {
        const block = hotspot
            ? button("", "map-room map-lead", () => visitHotspot(hotspot))
            : node("div", "map-room map-decoration");
        block.dataset.room = room.id;
        // Blueprint geometry is stored as percentages in story.json.
        Object.assign(block.style, {
            left: room.x + "%", top: room.y + "%", width: room.w + "%", height: room.h + "%",
        });
        const label = storyText(room.label);
        block.append(node("span", "room-label", label));
        if (hotspot) {
            block.dataset.hotspot = hotspot.id;
            const checked = progress.flags.includes(hotspot.flag);
            const hint = storyText(room.hint);
            block.classList.add(checked ? "is-checked" : "is-new");
            if (hint) block.append(node("span", "room-hint", hint));
            const status = node("span", "room-status", checked ? "✓" : "");
            status.setAttribute("aria-hidden", "true");
            block.append(status);
            block.setAttribute("aria-label", [label, hint, t(checked ? "roomChecked" : "roomNew")].filter(Boolean).join(", "));
        }
        return block;
    }

    function renderPrisonMap(scene, floors) {
        const current = floors.find((floor) => floor.id === progress.mapFloor)
            ?? floors.find((floor) => floor.id === "B1F") ?? floors[0];
        const hotspots = new Map(scene.hotspots.map((hotspot) => [hotspot.id, hotspot]));
        const roomLead = (room) => room.active === true ? hotspots.get(room.hotspotId) : undefined;
        const card = sceneCard(t("prisonBlueprint"), "blueprint-card");
        card.append(node("p", "blueprint-prompt", storyText(scene.prompt)));
        const tabs = node("div", "floor-switcher");
        tabs.setAttribute("role", "group");
        tabs.setAttribute("aria-label", t("mapFloors"));
        for (const floor of floors) {
            const label = storyText(floor.label) || floor.id;
            const remaining = floor.rooms.filter((room) => {
                const hotspot = roomLead(room);
                return hotspot && !progress.flags.includes(hotspot.flag);
            }).length;
            const tab = button("", "button floor-tab", () => {
                if (floor.id === current.id) return;
                playSound("click");
                progress.mapFloor = floor.id;
                saveProgress();
                renderGame();
                scenePanel.querySelector('[data-floor-tab][aria-pressed="true"]')?.focus({ preventScroll: true });
            });
            tab.dataset.floorTab = floor.id;
            tab.setAttribute("aria-pressed", String(current.id === floor.id));
            tab.setAttribute("aria-label", label + ", " + remaining + " " + t("roomsRemaining"));
            const unread = node("span", "floor-unread", String(remaining));
            if (remaining) unread.classList.add("has-leads");
            unread.setAttribute("aria-hidden", "true");
            tab.append(floor.id, unread);
            tabs.append(tab);
        }
        const floorplan = node("div", "floorplan");
        floorplan.id = "prison-floorplan";
        floorplan.setAttribute("role", "region");
        floorplan.setAttribute("aria-label", storyText(current.label) || current.id);
        for (const room of current.rooms) floorplan.append(renderMapRoom(room, roomLead(room)));
        card.append(tabs, floorplan, investigationFooter(scene, true));
        return card;
    }

    function renderHub(scene) {
        const floors = scene.mapLayout?.floors;
        if (floors?.length) return renderPrisonMap(scene, floors);
        const card = sceneCard(storyText(scene.prompt));
        const leads = node("div", "leads");
        for (const hotspot of scene.hotspots) {
            const label = storyText(hotspot.label);
            const lead = button("", "button secondary lead-button", () => visitHotspot(hotspot));
            lead.dataset.hotspot = hotspot.id;
            lead.append(node("span", "", label));
            if (progress.flags.includes(hotspot.flag)) {
                lead.append(node("span", "", "✓"));
                lead.setAttribute("aria-label", label + " (" + t("visited") + ")");
            }
            leads.append(lead);
        }
        card.append(leads, investigationFooter(scene));
        return card;
    }

    function stopTransition() {
        clearTimeout(pendingTransition?.timer);
        pendingTransition = null;
        gameScreen.inert = false;
        stage.classList.remove("is-fading");
    }

    function transitionAfter(next, feedback, time = 0) {
        if (pendingTransition || !Object.hasOwn(story.scenes, next)) return;
        pendingTransition = { ...feedback };
        const fade = () => {
            const destination = story.scenes[next];
            gameScreen.inert = true;
            const scene = currentScene();
            const updated = effectsAtEnd(scene) && applySceneEffects(scene);
            // Resolve a completed investigation before the map has a chance to render.
            const autoProceed = destination.type === "investigation_hub" && destination.autoProceedOnComplete === true &&
                destination.requiredFlags?.every((flag) => progress.flags.includes(flag)) &&
                Object.hasOwn(story.scenes, destination.onAllCompleteScene);
            const target = autoProceed ? destination.onAllCompleteScene : next;
            const image = assetUrl(story.backgrounds?.[story.scenes[target].bg]?.asset);
            if (image) loadImage(image);

            if (!reducedMotion.matches) stage.classList.add("is-fading");
            const swap = () => {
                // Keep input locked through the fade-in while clearing the previous scene's animation.
                pendingTransition = {};
                enterScene(target, updated);
                stage.classList.remove("is-fading");
                const finish = () => {
                    stopTransition();
                    playfield.focus({ preventScroll: true });
                };
                if (reducedMotion.matches) finish();
                else pendingTransition.timer = setTimeout(finish, 260);
            };
            if (reducedMotion.matches) swap();
            else pendingTransition.timer = setTimeout(swap, 220);
        };
        if (time) {
            pendingTransition.timer = setTimeout(fade, time);
            renderGame();
        } else {
            fade();
        }
    }

    function choose(option) {
        if (pendingTransition || progress.feedback) return;
        if (option.isCorrect) {
            playSound("impact");
            transitionAfter(option.nextScene, { kind: "correct", optionId: option.id }, 330);
            return;
        }
        playSound("click");
        if (!progress.tried.includes(option.id)) progress.tried.push(option.id);
        startFeedback({ kind: "choice", choiceId: option.id });
    }

    function renderOptions(options, select, tried) {
        const choices = node("div", "choices");
        for (const option of options) {
            const control = button("", "button secondary choice-option", () => select(option));
            control.dataset.choice = option.id;
            control.disabled = Boolean(pendingTransition?.kind || progress.feedback);
            control.append(node("span", "", storyText(option.label)));
            if (pendingTransition?.optionId === option.id) {
                control.classList.add("is-correct");
                control.append(node("span", "option-status", "✓ " + t("correct")));
            } else if (tried.includes(option.id)) {
                control.classList.add("is-tried");
                control.append(node("span", "option-status", t("tried")));
            }
            choices.append(control);
        }
        return choices;
    }

    function renderChoice(scene) {
        const card = sceneCard(storyText(scene.prompt));
        card.append(renderOptions(scene.choices, choose, progress.tried));
        return card;
    }

    function feedbackLines(scene, reference) {
        if (reference.kind === "choice" || reference.kind === "rebuttal") {
            const options = reference.kind === "choice" ? scene.choices : scene.rebuttalChoices;
            const option = options?.find((item) => item.id === reference.choiceId);
            return option?.feedbackDialogue ?? (option?.feedback ? [option.feedback] : []);
        }
        const statement = scene.statements?.find((item) => item.id === reference.statementId);
        const highlight = statement?.highlights?.find((item) => item.id === reference.highlightId);
        if (reference.kind === "evidence") {
            const wrongDialogue = highlight?.wrongObjectionDialogue;
            if (highlight?.isContradiction === true && Array.isArray(wrongDialogue) && wrongDialogue.length > 0) {
                return wrongDialogue;
            }
            return scene.wrongEvidenceDialogue ?? (scene.wrongEvidenceFeedback ? [scene.wrongEvidenceFeedback] : []);
        }
        if (reference.kind === "press") {
            return highlight?.pressDialogue ?? (statement?.pressFeedback ? [statement.pressFeedback] : []);
        }
        return highlight?.wrongObjectionDialogue ?? (statement?.wrongObjectionFeedback ? [statement.wrongObjectionFeedback] : []);
    }

    function redrawScene(animate = false) {
        saveProgress();
        renderGame({ animate });
        playfield.focus({ preventScroll: true });
    }

    function startFeedback(reference) {
        const feedback = { ...reference, lineIndex: 0 };
        if (!feedbackLines(currentScene(), feedback).length) {
            saveProgress();
            if (!overlay.open) renderGame();
            return;
        }
        progress.feedback = feedback;
        recordLine({ feedback });
        if (overlay.open && overlayMode === "present") overlay.close();
        redrawScene(true);
    }

    function advanceFeedback(scene) {
        const { feedback } = progress;
        const lines = feedbackLines(scene, feedback);
        const nextIndex = feedback.lineIndex + 1;
        if (nextIndex < lines.length) {
            progress.feedback = { ...feedback, lineIndex: nextIndex };
            recordLine({ feedback: progress.feedback });
            saveProgress();
            displayLine(lines[nextIndex], true);
        } else {
            progress.feedback = null;
            redrawScene();
            if (feedback.kind === "evidence") openOverlay("present", false);
        }
    }

    function selectStatement(index) {
        const scene = currentScene();
        const exam = progress.examination;
        if (pendingTransition || exam.mode !== "testimony" || progress.feedback ||
            index === exam.index || index < 0 || index >= scene.statements.length) return;
        playSound("click");
        exam.index = index;
        const statement = scene.statements[index];
        exam.highlightId = statement.highlights?.[0]?.id ?? null;
        recordLine({ statementId: statement.id });
        redrawScene(true);
    }

    function returnToTestimony() {
        const exam = progress.examination;
        exam.mode = "testimony";
        if (overlay.open && overlayMode === "present") overlay.close();
        playSound("click");
        redrawScene();
    }

    function startTestimonyFeedback(scene, kind) {
        const { index, highlightId } = progress.examination;
        startFeedback({ kind, statementId: scene.statements[index].id, highlightId });
    }

    function selectedTestimonyClaim(scene, exam) {
        const statement = scene.statements[exam.index];
        return statement?.highlights?.find((highlight) => highlight.id === exam.highlightId) ?? statement;
    }

    function objectToStatement(scene) {
        const exam = progress.examination;
        if (pendingTransition || exam.mode !== "testimony" || progress.feedback) return;
        if (!selectedTestimonyClaim(scene, exam)?.isContradiction) {
            playSound("error");
            startTestimonyFeedback(scene, "objection");
            if (!reducedMotion.matches) {
                playfield.animate([
                    { transform: "translateX(0)" },
                    { transform: "translateX(-7px)" },
                    { transform: "translateX(7px)" },
                    { transform: "translateX(-4px)" },
                    { transform: "translateX(0)" },
                ], { duration: 260 });
            }
        } else if (scene.resolutionType === "present_handbook") {
            exam.mode = "present";
            redrawScene();
            openOverlay("present");
        } else {
            exam.mode = "rebuttal";
            playSound("click");
            redrawScene();
        }
    }

    function resolveObjection(scene) {
        if (pendingTransition) return;
        const exam = progress.examination;
        exam.mode = "testimony";
        if (overlay.open && overlayMode === "present") overlay.close();
        playSound("impact");
        transitionAfter(scene.nextScene, { kind: "objection" }, 850);
    }

    function answerRebuttal(scene, option) {
        if (pendingTransition || progress.feedback) return;
        if (option.isCorrect) {
            resolveObjection(scene);
            return;
        }
        playSound("error");
        const tried = progress.examination.tried;
        if (!tried.includes(option.id)) tried.push(option.id);
        startFeedback({ kind: "rebuttal", choiceId: option.id });
    }

    function renderTestimonyNavigation(scene, exam, blocked) {
        const controls = node("div", "testimony-navigation");
        const previous = button(t("previousStatement"), "button secondary", () => selectStatement(exam.index - 1), "cross-prev");
        const next = button(t("nextStatement"), "button secondary", () => selectStatement(exam.index + 1), "cross-next");
        previous.disabled = blocked || exam.index === 0;
        next.disabled = blocked || exam.index === scene.statements.length - 1;
        const indicators = node("div", "statement-indicators");
        indicators.setAttribute("role", "group");
        indicators.setAttribute("aria-label", t("statement"));
        scene.statements.forEach((statement, index) => {
            const control = button(String(index + 1), "button statement-pill", () => selectStatement(index));
            control.dataset.statement = statement.id;
            control.setAttribute("aria-label", t("statement") + " " + (index + 1));
            control.setAttribute("aria-pressed", String(index === exam.index));
            control.disabled = blocked;
            indicators.append(control);
        });
        controls.append(previous, indicators, next);
        return controls;
    }

    function renderExamination(scene) {
        const exam = progress.examination;
        const card = sceneCard(storyText(scene.title), "examination-card");
        const instruction = storyText(scene.instruction);
        if (instruction) card.append(node("p", "examination-instruction", instruction));
        const actions = node("div", "button-row testimony-actions");
        if (exam.mode === "rebuttal") {
            card.append(node("h3", "rebuttal-prompt", storyText(scene.rebuttalPrompt)),
                renderOptions(scene.rebuttalChoices, (option) => answerRebuttal(scene, option), exam.tried));
        } else {
            const blocked = exam.mode !== "testimony" || Boolean(progress.feedback || pendingTransition?.kind);
            card.append(renderTestimonyNavigation(scene, exam, blocked));
            if (!progress.feedback) {
                const press = button(t("press"), "button secondary", () => {
                    playSound("click");
                    startTestimonyFeedback(scene, "press");
                }, "cross-press");
                const object = button(t("object"), "button primary", () => objectToStatement(scene), "cross-object");
                press.disabled = object.disabled = blocked;
                actions.append(press, object);
            }
        }
        if (exam.mode === "rebuttal" && !progress.feedback) {
            actions.append(button(t("backToTestimony"), "button secondary", returnToTestimony, "cross-back"));
        }
        card.append(actions);
        return card;
    }

    function isTapAction(scene) {
        return scene.type === "action_button" && Number.isInteger(scene.requiredTaps) && scene.requiredTaps > 1;
    }

    function renderTapAction(scene) {
        const required = scene.requiredTaps;
        const preview = scene.messagePreview;
        const message = preview ?? scene.tapMessage;
        const card = sceneCard(storyText(scene.prompt), "action-card tap-action-card");
        card.firstElementChild.id = "tap-instruction";
        const thread = node("div", "tap-thread");
        const participants = preview ? storyText(preview.sender) : [message?.sender, message?.recipient]
            .map((id) => storyText(story.characters?.[id]?.name)).filter(Boolean).join(" → ");
        if (participants) thread.append(node("p", "tap-participants", participants));

        const counter = node("span", "tap-counter");
        counter.id = "tap-counter";
        counter.setAttribute("role", "status");
        const dots = node("div", "tap-dots");
        dots.setAttribute("aria-hidden", "true");
        for (let i = 0; i < required; i++) dots.append(node("span", "tap-dot"));
        function updateCounter() {
            counter.textContent = progress.actionTaps + " / " + required;
            Array.from(dots.children).forEach((dot, index) => {
                dot.classList.toggle("is-filled", index < progress.actionTaps);
            });
        }

        const control = button("", "tap-message", () => {
            if (pendingTransition || progress.actionTaps >= required) return;
            progress.actionTaps++;
            playSound("click");
            if (progress.actionTaps === required) {
                // Entering the next scene commits completion. An interrupted unlock can be tapped again.
                playSound("diagnostic");
                transitionAfter(scene.nextScene, { kind: "diagnostic" }, 850);
                return;
            }
            saveProgress();
            updateCounter();
            if (!reducedMotion.matches) {
                control.animate([
                    { transform: "scale(.98)", boxShadow: "0 0 0 0 #97d7ef70" },
                    { transform: "scale(1)", boxShadow: "0 0 0 9px #97d7ef00" },
                ], { duration: 235, easing: "ease-out" });
            }
        }, "tap-message");
        control.append(node("span", "", storyText(message?.text) || storyText(scene.buttonLabel)));
        const timestamp = storyText(message?.time ?? message?.timestamp);
        if (timestamp) {
            const clock = node(message?.timestamp ? "time" : "span", "tap-timestamp", timestamp);
            if (message.timestamp) clock.dateTime = message.timestamp;
            control.append(clock);
        }
        control.setAttribute("aria-describedby", "tap-instruction tap-counter");
        control.disabled = Boolean(pendingTransition?.kind);

        const progressRow = node("div", "tap-progress");
        progressRow.append(dots, counter);
        updateCounter();
        thread.append(control, progressRow);
        if (pendingTransition?.kind === "diagnostic") {
            const badge = node("p", "tap-success", t(preview ? "photonDiagnosticUnlocked" : "diagnosticUnlocked"));
            badge.id = "tap-success";
            badge.setAttribute("role", "status");
            control.classList.add("is-unlocked");
            thread.append(badge);
        }
        card.append(thread);
        return card;
    }

    function renderAction(scene) {
        if (isTapAction(scene)) return renderTapAction(scene);
        const card = sceneCard(storyText(scene.prompt), "action-card");
        const cue = scene.actionCue ?? "ring";
        const ringing = cue === "ring";
        const transitionKind = ringing ? "ringing" : cue;
        const control = button(storyText(scene.buttonLabel), "button primary action-button", () => {
            if (pendingTransition) return;
            playSound(ringing ? "ring" : cue === "unlock" ? "diagnostic" : "click");
            transitionAfter(scene.nextScene, { kind: transitionKind }, ringing ? 1150 : 480);
        }, ringing ? "trial-action" : cue + "-action");
        control.dataset.action = cue;
        control.disabled = Boolean(pendingTransition?.kind);
        card.append(control);
        if (pendingTransition?.kind === transitionKind && (ringing || scene.actionStatus)) {
            if (ringing) control.classList.add("is-ringing");
            const status = node("p", "ringing-status", ringing ? t("ringing") : storyText(scene.actionStatus));
            status.setAttribute("role", "status");
            card.append(status);
        }
        return card;
    }

    function renderRecap(scene) {
        const card = sceneCard(storyText(scene.title), "recap-card");
        const intro = storyText(scene.intro);
        if (intro) card.append(node("p", "", intro));
        const comparison = node("div", "recap-grid");
        for (const [key, itemTitle] of [["realScience", "concept"], ["creativeLicense", "item"]]) {
            const section = node("section", "recap-section");
            section.append(node("h3", "", storyText(scene.sectionTitles?.[key]) || t(key)));
            for (const entry of scene[key]) {
                const item = node("article", "recap-entry");
                item.append(node("h4", "", storyText(entry[itemTitle])), node("p", "", storyText(entry.detail)));
                if (entry.lectureSource) item.append(lectureCitation(entry.lectureSource));
                section.append(item);
            }
            comparison.append(section);
        }
        const controls = node("div", "button-row");
        controls.append(
            button(t("replay"), "button primary", () => openOverlay("restart"), "replay-case"),
            button(t("handbook"), "button secondary", () => openOverlay("handbook"), "recap-handbook"),
        );
        card.append(comparison, controls);
        return card;
    }

    function restoreEvidenceTask(scene, saved) {
        const selectable = scene.abnormal?.rows ?? scene.events ?? [];
        const validIds = new Set(selectable.map((item) => item.id));
        const selection = Array.isArray(saved?.selection)
            ? [...new Set(saved.selection)].filter((id) => validIds.has(id)) : [];
        const categories = new Set((scene.categories ?? []).map((category) => category.id));
        const answers = {};
        for (const item of scene.items ?? []) {
            const choice = saved?.answers?.[item.id];
            if (categories.has(choice)) answers[item.id] = choice;
        }
        const conclusion = scene.question?.choices.find((choice) => choice.id === saved?.conclusion);
        return { selection, answers, checked: saved?.checked === true, conclusion: conclusion?.id ?? null };
    }

    function updateTask(focusId, sound = "click") {
        playSound(sound);
        saveProgress();
        renderGame();
        (byId(focusId) ?? scenePanel).focus();
    }

    function taskFeedback(text, correct = false) {
        const feedback = node("p", "task-feedback " + (correct ? "is-success" : "is-retry"), text);
        feedback.setAttribute("role", "status");
        return feedback;
    }

    function sameDiagnosticBasis(row) {
        return basis(row.sendBasis) === basis(row.receiveBasis);
    }

    function diagnosticColumn(session, { interactive = false, revealed = true, change } = {}) {
        const column = node("section", "diagnostic-column");
        const table = node("div", "diagnostic-rows");
        const header = node("div", "diagnostic-row diagnostic-heading");
        header.append(node("span", "", t("sampleRow")), node("span", "", t("sender")), node("span", "", t("receiver")));
        table.append(header);
        const task = progress.evidenceTask;
        const matched = session.rows.filter(sameDiagnosticBasis);
        const errors = matched.filter((row) => row.sendBit !== row.receiveBit).length;
        session.rows.forEach((row, index) => {
            const sample = t("sampleRow") + " " + (index + 1);
            const pickable = interactive && !revealed;
            const rowId = "sample-" + row.id;
            const element = pickable ? button("", "diagnostic-row", () => change(row.id), rowId)
                : node("div", "diagnostic-row");
            const selected = task.selection.includes(row.id);
            const sent = basisGlyph(row.sendBasis) + "  " + row.sendBit;
            const received = basisGlyph(row.receiveBasis) + "  " + row.receiveBit;
            const receiveCell = node("span", "", received);
            element.dataset.sampleRow = row.id;
            element.append(node("span", "sample-index", String(index + 1)), node("span", "", sent), receiveCell);
            if (interactive) {
                element.dataset.sample = row.id;
                element.classList.toggle("is-picked", selected);
            }
            if (pickable) {
                element.setAttribute("aria-label", [sample, t("sender") + " " + sent, t("receiver") + " " + received].join(", "));
                element.setAttribute("aria-pressed", String(selected));
            } else if (!sameDiagnosticBasis(row)) {
                element.classList.add("is-excluded");
                element.title = t("excludedSample");
            } else if (row.sendBit !== row.receiveBit) {
                element.classList.add("is-error");
                element.title = t("error");
                receiveCell.replaceChildren(basisGlyph(row.receiveBasis) + "  ", node("strong", "sample-error-bit", String(row.receiveBit)));
            }
            table.append(element);
        });
        column.append(node("h3", "", storyText(session.title)), table);
        if (revealed) {
            const rate = matched.length
                ? new Intl.NumberFormat(language, { style: "percent", maximumFractionDigits: 1 }).format(errors / matched.length)
                : "—";
            column.append(node("p", "diagnostic-rate", t("errorRate") + " " + rate + " (" + errors + " / " + matched.length + ")"));
            const status = storyText(session.status);
            if (status) column.append(node("p", "diagnostic-status", status));
        } else {
            column.append(node("p", "diagnostic-rate", t("selectedSamples") + " " + task.selection.length));
        }
        return column;
    }

    function renderSifting(scene, card) {
        const task = progress.evidenceTask;
        const matched = scene.abnormal.rows.filter(sameDiagnosticBasis);
        const correct = task.selection.length === matched.length && matched.every((row) => task.selection.includes(row.id));
        const passed = task.checked && correct;
        const columns = node("div", "diagnostic-columns");
        columns.append(diagnosticColumn(scene.normal), diagnosticColumn(scene.abnormal, {
            interactive: true,
            revealed: passed,
            change: (id) => {
                task.selection = task.selection.includes(id) ? task.selection.filter((value) => value !== id) : [...task.selection, id];
                task.checked = false;
                updateTask("sample-" + id);
            },
        }));
        card.append(columns);
        if (passed) return true;
        if (task.checked) card.append(taskFeedback(t("siftAgain")));
        const check = button(t("checkSamples"), "button primary", () => {
            task.checked = true;
            updateTask(correct ? "continue-evidence" : "check-samples", correct ? "diagnostic" : "error");
        }, "check-samples");
        check.disabled = task.selection.length === 0;
        card.append(check);
        return false;
    }

    function renderClassification(scene, card) {
        const task = progress.evidenceTask;
        const correct = scene.items.every((item) => task.answers[item.id] === item.categoryId);
        const passed = task.checked && correct;
        const rows = node("div", "classification-rows");
        for (const item of scene.items) {
            const row = node("label", "classification-row");
            const caption = node("span", "", storyText(item.label));
            const selector = node("select", "classification-select");
            selector.id = "classify-" + item.id;
            selector.dataset.classification = item.id;
            const empty = node("option", "", t("chooseCategory"));
            empty.value = "";
            empty.disabled = true;
            selector.append(empty);
            for (const category of scene.categories) {
                const option = node("option", "", storyText(category.label));
                option.value = category.id;
                selector.append(option);
            }
            selector.value = task.answers[item.id] ?? "";
            selector.disabled = passed;
            if (task.checked && task.answers[item.id] !== item.categoryId) {
                row.classList.add("is-incorrect");
                selector.setAttribute("aria-invalid", "true");
            }
            selector.addEventListener("change", () => {
                task.answers[item.id] = selector.value;
                task.checked = false;
                updateTask(selector.id);
            });
            row.append(caption, selector);
            rows.append(row);
        }
        card.append(rows);
        if (passed) {
            const receipts = node("div", "verification-receipts");
            for (const result of scene.verification) {
                const record = node("section", "verification-receipt");
                record.append(node("h3", "", storyText(result.label)), node("p", "", storyText(result.detail)));
                receipts.append(record);
            }
            card.append(receipts);
            return true;
        }
        if (task.checked) card.append(taskFeedback(t("classifyAgain")));
        const check = button(t("checkCategories"), "button primary", () => {
            task.checked = true;
            updateTask(correct ? "continue-evidence" : "check-classification", correct ? "impact" : "error");
        }, "check-classification");
        check.disabled = scene.items.some((item) => !task.answers[item.id]);
        card.append(check);
        return false;
    }

    function renderCouplingDiagram(diagram) {
        const figure = node("figure", "coupling-diagram");
        const steps = node("ol", "coupling-steps");
        for (const step of diagram.steps) {
            const box = node("li", "");
            box.append(node("strong", "", storyText(step.label)));
            if (step.detail) box.append(node("span", "", storyText(step.detail)));
            steps.append(box);
        }
        figure.append(node("figcaption", "", storyText(diagram.title)), steps,
            node("p", "", storyText(diagram.explanation)));
        return figure;
    }

    function renderTimeline(scene, card) {
        const task = progress.evidenceTask;
        const complete = task.selection.length === scene.order.length;
        const correct = complete && scene.order.every((id, index) => task.selection[index] === id);
        const diagramReady = task.checked && correct;
        const events = new Map(scene.events.map((event) => [event.id, event]));
        const order = node("ol", "timeline-order");
        order.setAttribute("aria-label", t("timelineOrder"));
        for (let index = 0; index < scene.order.length; index++) {
            const id = task.selection[index];
            const slot = node("li", "timeline-slot");
            if (id) {
                const label = storyText(events.get(id).label);
                const remove = button(label, "timeline-event", () => {
                    task.selection = task.selection.filter((selected) => selected !== id);
                    task.checked = false;
                    updateTask("event-" + id);
                }, "placed-" + id);
                remove.dataset.placedEvent = id;
                remove.disabled = diagramReady;
                slot.append(remove);
            }
            order.append(slot);
        }
        card.append(order);
        if (!diagramReady) {
            const pool = node("div", "timeline-pool");
            for (const event of scene.events) {
                if (task.selection.includes(event.id)) continue;
                const control = button(storyText(event.label), "button secondary timeline-event", () => {
                    task.selection.push(event.id);
                    task.checked = false;
                    updateTask("placed-" + event.id);
                }, "event-" + event.id);
                if (event.detail) control.append(node("span", "timeline-detail", storyText(event.detail)));
                control.dataset.timelineEvent = event.id;
                pool.append(control);
            }
            if (pool.children.length) card.append(pool);
            if (task.checked) card.append(taskFeedback(t("reorder")));
            const check = button(t("checkTimeline"), "button primary", () => {
                task.checked = true;
                updateTask(correct ? "timeline-conclusion" : "check-timeline", correct ? "click" : "error");
            }, "check-timeline");
            check.disabled = !complete;
            card.append(check);
            return false;
        }

        const question = scene.question;
        const answer = question.choices.find((choice) => choice.id === task.conclusion);
        const passed = answer?.isCorrect === true;
        const prompt = node("h3", "timeline-question", storyText(question.prompt));
        prompt.id = "timeline-conclusion";
        prompt.tabIndex = -1;
        const choices = node("div", "timeline-choices");
        card.append(renderCouplingDiagram(scene.diagram), prompt);
        for (const choice of question.choices) {
            const control = button(storyText(choice.label), "button secondary task-conclusion", () => {
                task.conclusion = choice.id;
                updateTask(choice.isCorrect ? "continue-evidence" : control.id, choice.isCorrect ? "impact" : "error");
            }, "conclusion-" + choice.id);
            control.dataset.conclusion = choice.id;
            control.disabled = passed;
            control.setAttribute("aria-pressed", String(task.conclusion === choice.id));
            if (task.conclusion === choice.id) control.classList.add(passed ? "is-correct" : "is-incorrect");
            choices.append(control);
        }
        card.append(choices);
        if (answer) card.append(taskFeedback(passed ? storyText(question.explanation)
            : storyText(answer.feedback) || t("reviewConclusion"), passed));
        return passed;
    }

    const evidenceTaskRenderers = { bb84: renderSifting, classification: renderClassification, timeline: renderTimeline };

    function renderEvidenceTask(scene) {
        const card = sceneCard(storyText(scene.title), "evidence-task");
        const render = evidenceTaskRenderers[scene.activity];
        if (!render) {
            card.append(node("p", "", t("unknown")));
            return card;
        }
        card.dataset.activity = scene.activity;
        card.append(node("p", "evidence-task-prompt", storyText(scene.prompt)));
        const playback = recordingButtons(scene.recordings);
        if (playback.length) {
            const controls = node("div", "recording-controls");
            controls.append(...playback);
            card.append(controls);
        }
        if (render(scene, card)) {
            if (scene.resultText) card.append(taskFeedback(storyText(scene.resultText), true));
            card.append(button(storyText(scene.buttonLabel) || t("continueTask"), "button primary", () => {
                playSound("click");
                transitionAfter(scene.nextScene);
            }, "continue-evidence"));
        }
        return card;
    }

    const basis = (value) => value === "×" ? "x" : value;
    const basisGlyph = (value) => basis(value) === "x" ? "×" : value;
    const randomBit = () => Math.random() < 0.5 ? 0 : 1;

    function comparable(photon) {
        return basis(photon.senderBasis) === basis(photon.receiverBasis);
    }

    function detectedError(photon, sample) {
        return comparable(photon) && sample.received !== photon.bit;
    }

    function measurePhoton(game, photon, selectedBasis) {
        if (Object.hasOwn(progress.samples, photon.id)) return;
        const disturbed = selectedBasis !== basis(photon.senderBasis);
        const readout = disturbed ? randomBit() : photon.bit;
        const received = basis(photon.receiverBasis) === selectedBasis ? readout : randomBit();
        progress.samples[photon.id] = { basis: selectedBasis, disturbed, readout, received };

        const complete = game.photons.every((item) => Object.hasOwn(progress.samples, item.id));
        if (complete) {
            // Reveal the receiver results together, so the tutorial safeguard never changes a visible bit.
            const mismatches = game.photons.filter((item) => comparable(item) && progress.samples[item.id].disturbed);
            if (mismatches.length >= 2 && !mismatches.some((item) => detectedError(item, progress.samples[item.id]))) {
                const correctedSample = mismatches[Math.floor(Math.random() * mismatches.length)];
                progress.samples[correctedSample.id].received = 1 - correctedSample.bit;
            }
            const alarm = game.photons.some((item) => progress.samples[item.id].disturbed);
            playSound(alarm ? "alarm" : "click");
        } else {
            playSound("click");
        }

        saveProgress();
        renderGame();
        if (complete) {
            const outcome = byId("simulation-outcome");
            outcome?.scrollIntoView({ block: "nearest" });
            outcome?.focus({ preventScroll: true });
        } else {
            scenePanel.querySelector("[data-photon]")?.focus({ preventScroll: true });
        }
    }

    function photonValue(bit, filter) {
        return node("span", "photon-value", String(bit) + " (" + basisGlyph(filter) + ")");
    }

    function pipelineHeader(name, role, arrow) {
        const cell = node("th");
        cell.scope = "col";
        cell.append(node("span", "pipeline-name", name));
        if (arrow) {
            const flow = node("span", "pipeline-arrow", "→");
            flow.setAttribute("aria-hidden", "true");
            cell.append(flow);
        }
        cell.append(node("small", "", role));
        return cell;
    }

    function renderPhoton(game, photon, complete) {
        const sample = progress.samples[photon.id];
        const row = node("tr", "photon-row");
        row.dataset.row = photon.id;
        row.dataset.measured = String(Boolean(sample));
        row.dataset.disturbed = String(Boolean(sample?.disturbed));
        row.dataset.error = String(Boolean(complete && sample && detectedError(photon, sample)));
        const number = node("th", "", "#" + photon.id);
        number.scope = "row";
        const sender = node("td");
        const eve = node("td");
        const receiver = node("td");
        sender.append(complete ? photonValue(photon.bit, photon.senderBasis) : node("span", "sealed-photon", "◇"));
        if (sample) {
            eve.append(photonValue(sample.readout, sample.basis));
            if (sample.disturbed) eve.append(node("small", "disturbance", t("disturbed")));
        } else {
            const options = node("div", "basis-options");
            for (const filter of ["+", "x"]) {
                const control = button(basisGlyph(filter), "basis-button", () => measurePhoton(game, photon, filter));
                control.dataset.photon = photon.id;
                control.dataset.basis = filter;
                control.setAttribute("aria-label", t("photon") + " " + photon.id + ", " + basisGlyph(filter));
                options.append(control);
            }
            eve.append(options);
        }
        if (complete && sample) {
            const status = !comparable(photon) ? "noComparison" : detectedError(photon, sample) ? "error" : "match";
            receiver.append(photonValue(sample.received, photon.receiverBasis), node("small", status, t(status)));
        } else {
            receiver.textContent = "—";
        }
        row.append(number, sender, eve, receiver);
        return row;
    }

    function renderSimulationOutcome(game) {
        const outcome = node("div", "simulation-outcome");
        outcome.id = "simulation-outcome";
        outcome.tabIndex = -1;
        const disturbed = game.photons.some((photon) => progress.samples[photon.id].disturbed);
        const compared = game.photons.filter(comparable);
        const errors = compared.filter((photon) => detectedError(photon, progress.samples[photon.id])).length;
        const rate = compared.length ? new Intl.NumberFormat(language, {
            style: "percent", maximumFractionDigits: 1,
        }).format(errors / compared.length) : "—";

        if (disturbed) {
            const alarm = node("div", "alarm-banner", t("alarm"));
            alarm.setAttribute("role", "status");
            outcome.append(alarm);
        }
        const score = node("p", "error-rate", t("errorRate") + " " + rate + " (" + errors + "/" + compared.length + ")");
        score.id = "error-rate";
        const resultText = disturbed ? game.onSuccessOrComplete?.alertText : game.onSuccessOrComplete?.luckyNote;
        const controls = node("div", "button-row");
        controls.append(
            button(t("tryAgain"), "button secondary", () => {
                playSound("click");
                progress.samples = {};
                saveProgress();
                renderGame({ resetScroll: true });
                scenePanel.querySelector("[data-photon]")?.focus({ preventScroll: true });
            }, "minigame-retry"),
            button(t("continueInvestigation"), "button primary", () => {
                playSound("click");
                transitionAfter(game.nextScene);
            }, "minigame-continue"),
        );
        outcome.append(score, node("p", "", storyText(resultText)), controls);
        return outcome;
    }

    function renderMinigame(scene) {
        const game = story.minigames?.[scene.minigameId];
        if (game?.type !== "bb84_eavesdrop") return sceneCard(t("unknown"));
        const card = sceneCard(storyText(game.title), "simulation");
        const measured = game.photons.filter((photon) => Object.hasOwn(progress.samples, photon.id)).length;
        const complete = measured === game.photons.length;
        const progressLabel = node("p", "simulation-progress", measured + "/" + game.photons.length + " " + t("measured"));
        progressLabel.setAttribute("role", "status");
        card.append(node("p", "", storyText(game.subtitle)), node("p", "simulation-instructions", storyText(game.instructions)), progressLabel);

        const scroll = node("div", "photon-scroll");
        const table = node("table", "photon-table");
        table.setAttribute("aria-label", storyText(game.title));
        const header = node("thead");
        const titles = node("tr");
        const photonTitle = node("th", "", t("photon"));
        photonTitle.scope = "col";
        // The current scenario supplies the names in its character catalogue.
        const sender = storyText(story.characters?.[game.sender ?? "ema"]?.name) || t("sender");
        const receiver = storyText(story.characters?.[game.receiver ?? "miria"]?.name) || t("receiver");
        titles.append(photonTitle, pipelineHeader(sender, t("sender"), true),
            pipelineHeader(t("eve"), t("filter"), true), pipelineHeader(receiver, t("receiver"), false));
        header.append(titles);
        const body = node("tbody");
        for (const photon of game.photons) body.append(renderPhoton(game, photon, complete));
        table.append(header, body);
        scroll.append(table);
        card.append(scroll);
        if (complete) card.append(renderSimulationOutcome(game));
        return card;
    }

    const sceneRenderers = {
        investigation_hub: renderHub,
        minigame: renderMinigame,
        evidence_task: renderEvidenceTask,
        choice: renderChoice,
        cross_examination: renderExamination,
        action_button: renderAction,
        recap_card: renderRecap,
    };

    function renderGame({ animate = false, resetScroll = false } = {}) {
        showScreen("game");
        syncLanguage();
        const scene = currentScene();
        playfield.dataset.scene = progress.sceneId;
        playfield.dataset.type = scene.type;
        renderHud(scene);
        renderBackground(scene.bg);
        objectionBanner.hidden = pendingTransition?.kind !== "objection";
        if (!objectionBanner.hidden) objectionBanner.firstElementChild.textContent = t("objectionSustained");

        const scroll = resetScroll ? 0 : scenePanel.scrollTop;
        scenePanel.hidden = scene.type === "dialogue";
        let line;
        if (progress.feedback) line = feedbackLines(scene, progress.feedback)[progress.feedback.lineIndex];
        else if (scene.type === "dialogue") line = dialogueLines(scene, progress.entryFrom)[progress.lineIndex];
        else if (scene.type === "cross_examination") line = scene.statements[progress.examination.index];
        displayLine(line, animate);
        if (!scenePanel.hidden) {
            const renderer = sceneRenderers[scene.type];
            scenePanel.replaceChildren(renderer ? renderer(scene) : sceneCard(t("unknown")));
            scenePanel.scrollTop = scroll;
        } else {
            scenePanel.replaceChildren();
        }
    }

    function renderHandbookTabs(active, select, showUnread = false) {
        const tabs = node("div", "handbook-tabs");
        const sections = showUnread && Object.keys(handbookEntries("profiles")).length
            ? Object.keys(handbookSections) : presentSections;
        for (const section of sections) {
            const count = showUnread ? progress.unread[section].length : 0;
            const tab = button(t(section) + (count ? " (" + count + ")" : ""), "button secondary", () => {
                playSound("click");
                select(section);
                renderOverlay();
                overlayBody.querySelector('[data-handbook-tab="' + section + '"]')?.focus();
            });
            tab.dataset.handbookTab = section;
            tab.setAttribute("aria-pressed", String(active === section));
            tabs.append(tab);
        }
        return tabs;
    }

    function lectureCitation(source) {
        return node("span", "lecture-source", storyText(source));
    }

    function renderProfileCard(profile, summary) {
        const character = story.characters?.[profile.characterId];
        const name = storyText(profile.fullName);
        const accent = color(character?.color, "#9bdce4");
        summary.style.setProperty("--profile-color", accent);
        const avatar = node("span", "profile-avatar");
        avatar.setAttribute("aria-hidden", "true");
        const image = node("img");
        image.alt = "";
        image.hidden = true;
        const monogram = node("span", "", initials(name));
        avatar.append(image, monogram);
        summary.prepend(avatar);
        const avatarPath = character?.profilePortrait ?? Object.values(character?.sprites ?? {})[0];
        setImage(image, avatarPath, (visible) => { monogram.hidden = visible; });

        const updates = progress.unlocked.profiles.map((id) => profile.updates?.[id]).filter(Boolean);
        const trait = updates.reduce((current, update) => update.trait ?? current, profile.trait);
        const content = node("div", "profile-copy");
        const fields = node("dl", "profile-fields");
        fields.append(node("dt", "", t("personality")), node("dd", "", storyText(profile.personality)),
            node("dt", "", t("trait")), node("dd", "profile-trait", storyText(trait)));
        content.append(fields);

        const notes = node("ul", "profile-notes");
        for (const note of profile.notes ?? []) notes.append(node("li", "", storyText(note)));
        for (const update of updates) {
            if (!update.note) continue;
            const note = node("li", "");
            note.append(node("span", "profile-update", t("profileUpdated")), storyText(update.note));
            notes.append(note);
        }
        if (notes.children.length) content.append(notes);
        return content;
    }

    function renderHandbook() {
        const body = node("div");
        const tabs = renderHandbookTabs(handbookTab, (section) => { handbookTab = section; }, true);
        const list = node("div", "handbook-items");
        const section = handbookTab;
        const profiles = section === "profiles";
        for (const [id, entry] of Object.entries(handbookEntries(section))) {
            if (!profiles && !progress.unlocked[section].includes(id)) continue;
            const details = node("details", "handbook-item");
            details.dataset.entry = id;
            details.open = openedHandbookEntries.has(id);
            const summary = node("summary", "", storyText(profiles ? entry.fullName : entry.title));
            if (entry.lectureRef) summary.append(node("span", "lecture-badge", storyText(entry.lectureRef)));
            const newLabel = node("span", "new-label", t("new"));
            const entryIds = profiles ? Object.keys(entry.updates ?? {}) : [id];
            if (entryIds.some((key) => progress.unread[section].includes(key))) {
                details.classList.add("is-new");
                summary.append(newLabel);
            }
            if (profiles) {
                details.append(summary, renderProfileCard(entry, summary));
            } else {
                const copy = node("p", "", storyText(entry.summary));
                if (entry.lectureSource) copy.append(node("br"), lectureCitation(entry.lectureSource));
                details.append(summary, copy);
                const playback = recordingButtons(entry.recordings);
                if (playback.length) {
                    const controls = node("div", "recording-controls handbook-recordings");
                    controls.append(...playback);
                    details.append(controls);
                }
            }
            details.addEventListener("toggle", () => {
                if (!details.isConnected) return;
                if (!details.open) {
                    openedHandbookEntries.delete(id);
                    return;
                }
                openedHandbookEntries.add(id);
                const unread = progress.unread[section];
                const remainingIds = unread.filter((key) => !entryIds.includes(key));
                if (remainingIds.length === unread.length) return;
                progress.unread[section] = remainingIds;
                details.classList.remove("is-new");
                newLabel.remove();
                const sectionLabel = tabs.querySelector('[data-handbook-tab="' + section + '"]');
                const remaining = remainingIds.length;
                sectionLabel.textContent = t(section) + (remaining ? " (" + remaining + ")" : "");
                updateHandbookBadge();
                saveProgress();
            });
            list.append(details);
        }
        if (!list.children.length) list.append(node("p", "", t("handbookEmpty")));
        body.append(tabs, list);
        return body;
    }

    function renderPresentation() {
        const scene = currentScene();
        const exam = progress.examination;
        const claim = selectedTestimonyClaim(scene, exam);
        const validItemIds = Array.isArray(claim?.acceptedItemIds) && claim.acceptedItemIds.length > 0
            ? claim.acceptedItemIds
            : (scene.acceptedItemIds || []);
        const promptText = claim?.presentPrompt || scene.presentPrompt;
        const body = node("div", "presentation");
        body.append(node("p", "presentation-prompt", storyText(promptText)));
        body.append(renderHandbookTabs(exam.section, (section) => {
            exam.section = section;
            saveProgress();
        }));
        const records = node("div", "handbook-items");
        for (const [id, entry] of Object.entries(handbookEntries(exam.section))) {
            if (!progress.unlocked[exam.section].includes(id)) continue;
            const control = button(storyText(entry.title), "button secondary present-item", () => {
                const isValidEvidence = Boolean(claim?.isContradiction) && validItemIds.includes(id);
                if (isValidEvidence) resolveObjection(scene);
                else {
                    playSound("error");
                    startTestimonyFeedback(scene, "evidence");
                }
            });
            control.dataset.presentItem = id;
            if (entry.lectureRef) control.append(node("span", "lecture-badge", storyText(entry.lectureRef)));
            records.append(control);
        }
        if (!records.children.length) records.append(node("p", "", t("handbookEmpty")));
        const actions = node("div", "button-row presentation-actions");
        actions.append(button(t("backToTestimony"), "button secondary", returnToTestimony, "present-cancel"));
        body.append(records, actions);
        return body;
    }

    function renderBacklog() {
        const list = node("ol", "backlog-list");
        // Keeping references rather than copies makes the full backlog switch languages too.
        for (const reference of progress.history) {
            const scene = story.scenes[reference.sceneId];
            if (!scene) continue;
            const line = reference.feedback ? feedbackLines(scene, reference.feedback)[reference.feedback.lineIndex]
                : reference.statementId ? scene.statements?.find((statement) => statement.id === reference.statementId)
                    : dialogueLines(scene, reference.entryFrom)?.[reference.lineIndex];
            if (!line) continue;
            const speaker = story.characters?.[line.speaker];
            const item = node("li");
            item.style.setProperty("--speaker-color", color(speaker?.color, "#9bdce4"));
            const name = storyText(speaker?.name) || storyText(speaker?.role);
            if (name) item.append(node("strong", "", name));
            item.append(node("p", "", storyText(line.text)));
            list.append(item);
        }
        return list.children.length ? list : node("p", "", t("backlogEmpty"));
    }

    function startCaseFromOverlay() {
        playSound("click");
        overlay.close();
        beginCase();
    }

    function renderDisclaimer() {
        const copies = byId("disclaimer-copy").content;
        const copy = copies.querySelector('[lang="' + document.documentElement.lang + '"]') ?? copies.firstElementChild;
        const body = document.createDocumentFragment();
        const actions = node("div", "button-row");
        actions.append(
            button(t("cancel"), "button secondary", () => overlay.close(), "cancel-disclaimer"),
            button(t("start"), "button primary", () => {
                if (loadProgress()) {
                    openOverlay("restart");
                    byId("cancel-restart").focus();
                } else {
                    startCaseFromOverlay();
                }
            }, "confirm-disclaimer"),
        );
        body.append(copy.cloneNode(true), actions);
        return body;
    }

    function renderRestart() {
        const body = node("div");
        const actions = node("div", "button-row");
        actions.append(
            button(t("cancel"), "button secondary", () => overlay.close(), "cancel-restart"),
            button(t("restart"), "button primary", startCaseFromOverlay, "confirm-restart"),
        );
        body.append(node("p", "", t("restartPrompt")), actions);
        return body;
    }

    const overlayRenderers = {
        handbook: renderHandbook,
        backlog: renderBacklog,
        disclaimer: renderDisclaimer,
        restart: renderRestart,
        present: renderPresentation,
    };

    function renderOverlay() {
        const title = byId("overlay-title");
        title.textContent = t(overlayMode);
        title.lang = document.documentElement.lang;
        const scroll = overlayBody.scrollTop;
        overlayBody.replaceChildren(overlayRenderers[overlayMode]());
        overlayBody.scrollTop = scroll;
    }

    function openOverlay(mode, sound = true) {
        if (pendingTransition) return;
        if (sound) playSound("click");
        overlayMode = mode;
        renderOverlay();
        if (!overlay.open) overlay.showModal();
        overlayBody.scrollTop = mode === "backlog" ? overlayBody.scrollHeight : 0;
    }

    function recordingButtons(ids = []) {
        return ids.filter((id) => story.recordings?.[id]?.asset).map((id) => {
            const name = storyText(story.recordings[id].label);
            const control = button(name, "button secondary recording-play", (event) => {
                event.stopPropagation();
                playRecording(id, true);
            });
            control.dataset.recording = id;
            return control;
        });
    }

    function playRecording(id, explicitlyRequested = false) {
        if (muted && !explicitlyRequested) return;
        const source = assetUrl(story.recordings?.[id]?.asset);
        if (!source) return;
        recordingPlayer ??= new Audio();
        if (recordingPlayer.src !== source) recordingPlayer.src = source;
        recordingPlayer.currentTime = 0;
        recordingPlayer.play().catch(() => {
            // The same evidence has a text transcript when audio is unavailable.
        });
    }

    let audioContext;
    let audioOutput;
    // Each tone has an offset, duration, starting/ending pitch, wave shape, and gain.
    const sounds = {
        click: [[0, .045, 590, 280, "triangle", .035]],
        diagnostic: [
            [.07, .14, 523.25, 523.25, "sine", .055],
            [.15, .16, 659.25, 659.25, "sine", .052],
            [.24, .22, 783.99, 783.99, "sine", .042],
        ],
        error: [[0, .14, 190, 93, "square", .038], [.065, .13, 123, 64, "triangle", .04]],
        alarm: [
            [0, .19, 235, 180, "sawtooth", .06],
            [.25, .19, 235, 180, "sawtooth", .06],
            [.50, .26, 268, 145, "sawtooth", .065],
        ],
        ring: [0, .19, .59, .78].flatMap((offset) => [
            [offset, .14, 440, 440, "sine", .052],
            [offset, .14, 480, 480, "sine", .04],
        ]),
        impact: [[0, .22, 125, 37, "triangle", .14], [0, .058, 310, 85, "sine", .08]],
    };

    function playSound(name) {
        if (muted) return;
        const AudioEngine = window.AudioContext ?? window.webkitAudioContext;
        if (!AudioEngine) return;
        try {
            if (!audioContext) {
                audioContext = new AudioEngine();
                audioOutput = audioContext.createGain();
                audioOutput.gain.value = .65;
                audioOutput.connect(audioContext.destination);
            }
            if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
            const start = audioContext.currentTime + .012;
            for (const [offset, duration, frequency, endFrequency, wave, volume] of sounds[name]) {
                const time = start + offset;
                const oscillator = audioContext.createOscillator();
                const envelope = audioContext.createGain();
                oscillator.type = wave;
                oscillator.frequency.setValueAtTime(frequency, time);
                oscillator.frequency.exponentialRampToValueAtTime(endFrequency, time + duration);
                envelope.gain.setValueAtTime(.001, time);
                envelope.gain.linearRampToValueAtTime(volume, time + .008);
                envelope.gain.exponentialRampToValueAtTime(.001, time + duration);
                oscillator.connect(envelope);
                envelope.connect(audioOutput);
                oscillator.onended = () => {
                    oscillator.disconnect();
                    envelope.disconnect();
                };
                oscillator.start(time);
                oscillator.stop(time + duration + .003);
            }
        } catch {
            // A disabled or unavailable audio device should leave the game playable.
        }
    }

    function setLanguage(next) {
        if (!["en", "zh"].includes(next) || next === language) return;
        language = next;
        writeStorage(settingsKey, { language, muted });
        playSound("click");
        if (stage.dataset.screen === "game") {
            renderGame();
            if (!overlay.open && !gameScreen.inert) playfield.focus({ preventScroll: true });
        } else {
            renderTitle();
        }
        if (overlay.open) renderOverlay();
    }

    function loadFailed(hint) {
        showScreen("loading");
        byId("loading-label").hidden = true;
        byId("load-error-title").textContent = t("loadError");
        byId("load-error-detail").textContent = t(hint);
        byId("server-address").textContent = t("serverAddress");
        byId("load-error").hidden = false;
    }

    async function boot() {
        syncLanguage();
        // A classic script can show this hint even when file URLs cannot fetch JSON.
        if (location.protocol === "file:") {
            loadFailed("fileHint");
            return;
        }
        try {
            const response = await fetch("./story.json", { cache: "no-cache" });
            if (!response.ok) throw new Error("Could not fetch story.json");
            const loaded = await response.json();
            if (!loaded.meta?.id || !loaded.scenes?.[loaded.meta.startScene]) {
                throw new Error("story.json has no start scene");
            }
            story = loaded;
            if (!storedSettings || !story.meta.supportedLangs?.includes(language)) {
                language = story.meta.defaultLang === "zh" ? "zh" : "en";
            }
            renderTitle();
        } catch {
            loadFailed("serverHint");
        }
    }

    document.querySelectorAll("[data-lang]").forEach((control) => {
        control.addEventListener("click", () => setLanguage(control.dataset.lang));
    });
    byId("start-case").addEventListener("click", () => openOverlay("disclaimer"));
    byId("continue-case").addEventListener("click", () => {
        progress = loadProgress();
        if (!progress) {
            renderTitle();
            return;
        }
        renderGame({ resetScroll: true });
        if (progress.examination?.mode === "present" && !progress.feedback) {
            openOverlay("present");
        } else {
            playSound("click");
            playfield.focus({ preventScroll: true });
        }
    });
    byId("backlog-button").addEventListener("click", () => openOverlay("backlog"));
    byId("handbook-button").addEventListener("click", () => openOverlay("handbook"));
    byId("restart-case").addEventListener("click", () => openOverlay("restart"));
    byId("sound-button").addEventListener("click", () => {
        muted = !muted;
        if (muted) recordingPlayer?.pause();
        if (audioOutput) audioOutput.gain.setTargetAtTime(muted ? 0 : .65, audioContext.currentTime, .012);
        writeStorage(settingsKey, { language, muted });
        updateMuteButton();
        if (!muted) playSound("click");
    });
    byId("close-overlay").addEventListener("click", () => overlay.close());
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) overlay.close();
    });
    overlay.addEventListener("close", () => {
        if (overlay.open) return;
        const closed = overlayMode;
        overlayMode = null;
        if (closed === "present" && progress.examination?.mode === "present" && !progress.feedback) returnToTestimony();
    });
    dialogueCard.addEventListener("click", advance);
    document.addEventListener("keydown", (event) => {
        if (event.defaultPrevented || overlay.open || pendingTransition || event.altKey || event.ctrlKey || event.metaKey) return;
        const scene = currentScene();
        if (scene?.type === "cross_examination" && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
            const exam = progress.examination;
            if (exam.mode === "testimony" && !progress.feedback) {
                event.preventDefault();
                if (!event.repeat) selectStatement(exam.index + (event.key === "ArrowLeft" ? -1 : 1));
            }
            return;
        }
        if (dialogueCard.hidden) return;
        if (![" ", "Enter"].includes(event.key) || event.target.closest?.("button, summary, input, textarea, select, a")) return;
        if (dialogueCard.dataset.advancing !== "true") return;
        event.preventDefault();
        if (!event.repeat) advance();
    });

    boot();
})();
