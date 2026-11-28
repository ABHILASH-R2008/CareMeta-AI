const STORAGE_KEY = "caremate-reminders-v1";
const TRIGGERED_STORAGE_KEY = "caremate-triggered-reminders-v1";
const NOTIFICATIONS_ENABLED_KEY = "caremate-notifications-enabled-v1";
const API_BASE_URL = "http://localhost:8000";
const REMINDER_CHECK_INTERVAL_MS = 2000;
const speechRecognitionSupported = "SpeechRecognition" in window || "webkitSpeechRecognition" in window;

const translations = {
    en: {
        pageTitle: "CareMate AI — A little care, every day",
        languageLabel: "Choose language",
        welcomeEyebrow: "YOUR GENTLE DAILY COMPANION",
        welcomeTitleFirst: "A little reminder.",
        welcomeTitleSecond: "A lot of peace of mind.",
        welcomeMessage: "Hello! I’m here to help you keep track of the things that matter.",
        voiceTitle: "Talk to CareMate",
        voiceSubtitle: "Just press and tell me what you need.",
        micStart: "Tap the microphone to speak",
        micStop: "Tap again to stop listening",
        micListening: "I’m listening…",
        micUnsupported: "Voice input is not supported in this browser.",
        listeningLanguage: "Voice input: English",
        transcriptLabel: "I HEARD",
        voiceResultEmpty: "Your words will appear here.",
        voiceHint: "Say the task, day and time together. For example: “Remind me to take medicine tomorrow at 8 PM,” or “naalaiku kaalaila 8 maniku medicine.”",
        composerTitle: "Create a reminder",
        composerSubtitle: "A little note to make your day easier.",
        reminderLabel: "What would you like to remember?",
        reminderPlaceholder: "e.g. Take my morning medicine",
        dateLabel: "Date",
        timeLabel: "Time",
        addButton: "Save reminder",
        updateButton: "Update reminder",
        cancelButton: "Cancel",
        remindersEyebrow: "YOUR DAY, AT A GLANCE",
        reminderTitle: "My reminders",
        localNote: "Only you can see these reminders",
        enableNotifications: "Enable notifications",
        notificationsEnabled: "Notifications enabled",
        notificationsBlocked: "Notifications blocked",
        notificationsUnsupported: "Notifications unavailable",
        notificationsEnableHint: "Choose Enable to allow browser notifications.",
        notificationsGrantedHint: "Browser notifications are enabled for reminders.",
        notificationsDeniedHint: "Permission was denied. Website alerts and speech still work; change this in browser settings.",
        notificationsUnsupportedHint: "Browser notifications are unavailable. Website alerts and speech can still work.",
        notificationsRequestFailed: "Browser notification permission could not be requested. Website alerts and speech can still work.",
        triggeredStorageFailed: "This reminder was triggered, but your browser could not save its alert history.",
        reminderNotificationTitle: "CareMate reminder",
        reminderAlertEyebrow: "A GENTLE REMINDER",
        reminderAlertTitle: "It’s time",
        dismissReminder: "Got it",
        emptyTitle: "Nothing on your list just yet",
        emptyDescription: "Add a reminder above, and we’ll help you keep it in mind.",
        footerText: "CareMate AI",
        footerMotto: "A little care, every day.",
        footerMade: "Made with care for you",
        edit: "Edit reminder",
        delete: "Delete reminder",
        markComplete: "Mark complete: {text}",
        markIncomplete: "Mark as not complete: {text}",
        saved: "Your reminder has been saved.",
        updated: "Your reminder has been updated.",
        deleted: "Your reminder has been deleted.",
        completed: "Marked as complete.",
        reopened: "Reminder marked as not complete.",
        chooseTime: "Please choose a future date and time for your reminder.",
        emptyReminder: "Please enter what you would like to remember.",
        heard: "I heard: “{text}”. Choose a date and time, then save your reminder.",
        voiceNeedTask: "What would you like me to remind you about?",
        voiceNeedDate: "What day should I set it for? You can say today or tomorrow.",
        voiceNeedTime: "What time should I set it for? Please say an hour, such as 8 AM.",
        voiceNeedPeriod: "Did you mean {hour} AM or {hour} PM?",
        voicePastTime: "That time has already passed today. Which day should I set the reminder for?",
        voiceSaved: "Your reminder for {task} is set for {date}.",
        voiceAnswerHint: "Tap the microphone and answer the question.",
        listening: "Listening now. Speak clearly and take your time.",
        speechUnavailable: "Voice input is not available in this browser. You can type your reminder instead.",
        speechPermission: "Microphone access was not allowed. Check your browser permissions and try again.",
        speechNoSpeech: "I didn’t hear anything. Please try again when you’re ready.",
        speechNetwork: "Voice input needs an internet connection in this browser. Please try again or type your reminder.",
        speechFailed: "Voice input stopped unexpectedly. Please try again or type your reminder.",
        storageLoadFailed: "Your saved reminders could not be read. You can still add reminders in this session.",
        storageSaveFailed: "This reminder is visible for now, but your browser could not save it. Check your browser storage settings.",
        storageDataFailed: "Some saved reminders could not be read and were skipped.",
        speechPlaybackFailed: "Voice confirmation could not be played.",
        editingReminder: "You’re editing a reminder. Save your changes or cancel."
    },
    ta: {
        pageTitle: "கேர்மேட் AI — தினமும் கொஞ்சம் அக்கறை",
        languageLabel: "மொழியைத் தேர்ந்தெடுக்கவும்",
        welcomeEyebrow: "உங்கள் அன்பான தினசரி துணை",
        welcomeTitleFirst: "ஒரு சிறிய நினைவூட்டல்.",
        welcomeTitleSecond: "மனதிற்கு நிறைய நிம்மதி.",
        welcomeMessage: "முக்கியமான விஷயங்களை நினைவில் வைத்துக்கொள்ள நான் உங்களுக்கு உதவுகிறேன்.",
        voiceTitle: "கேர்மேட்டிடம் பேசுங்கள்",
        voiceSubtitle: "பொத்தானை அழுத்தி உங்களுக்குத் தேவையானதைச் சொல்லுங்கள்.",
        micStart: "பேச ஒலிவாங்கியைத் தொடவும்",
        micStop: "கேட்பதை நிறுத்த மீண்டும் தொடவும்",
        micListening: "நான் கேட்கிறேன்…",
        micUnsupported: "இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை.",
        listeningLanguage: "குரல் மொழி: தமிழ்",
        transcriptLabel: "நான் கேட்டது",
        voiceResultEmpty: "நீங்கள் பேசுவது இங்கே தோன்றும்.",
        voiceHint: "செயல், நாள், நேரம் ஆகியவற்றைச் சொல்லுங்கள். உதாரணம்: “நாளை இரவு 8 மணிக்கு மருந்தை நினைவூட்டு.” Tanglish-லும் சொல்லலாம்.",
        composerTitle: "நினைவூட்டலை உருவாக்குங்கள்",
        composerSubtitle: "உங்கள் நாளை எளிதாக்க ஒரு சிறிய குறிப்பு.",
        reminderLabel: "எதை நினைவில் வைத்துக்கொள்ள விரும்புகிறீர்கள்?",
        reminderPlaceholder: "எ.கா. காலை மருந்தை எடுத்துக்கொள்ளவும்",
        dateLabel: "தேதி",
        timeLabel: "நேரம்",
        addButton: "நினைவூட்டலைச் சேமிக்கவும்",
        updateButton: "நினைவூட்டலைப் புதுப்பிக்கவும்",
        cancelButton: "ரத்துசெய்",
        remindersEyebrow: "உங்கள் நாளின் சுருக்கம்",
        reminderTitle: "எனது நினைவூட்டல்கள்",
        localNote: "இந்த நினைவூட்டல்களை நீங்கள் மட்டுமே பார்க்க முடியும்",
        enableNotifications: "அறிவிப்புகளை இயக்கவும்",
        notificationsEnabled: "அறிவிப்புகள் இயக்கப்பட்டன",
        notificationsBlocked: "அறிவிப்புகள் தடுக்கப்பட்டன",
        notificationsUnsupported: "அறிவிப்புகள் கிடைக்கவில்லை",
        notificationsEnableHint: "உலாவி அறிவிப்புகளை அனுமதிக்க இயக்கவும் என்பதைத் தேர்ந்தெடுக்கவும்.",
        notificationsGrantedHint: "நினைவூட்டல்களுக்கு உலாவி அறிவிப்புகள் இயக்கப்பட்டுள்ளன.",
        notificationsDeniedHint: "அனுமதி மறுக்கப்பட்டது. இணையதள அறிவிப்பும் குரல் வாசிப்பும் தொடர்ந்து செயல்படும்; உலாவி அமைப்புகளில் மாற்றலாம்.",
        notificationsUnsupportedHint: "உலாவி அறிவிப்புகள் கிடைக்கவில்லை. இணையதள அறிவிப்பும் குரல் வாசிப்பும் தொடர்ந்து செயல்படலாம்.",
        notificationsRequestFailed: "உலாவி அறிவிப்பு அனுமதியைக் கோர முடியவில்லை. இணையதள அறிவிப்பும் குரல் வாசிப்பும் தொடர்ந்து செயல்படலாம்.",
        triggeredStorageFailed: "நினைவூட்டல் அறிவிக்கப்பட்டது; ஆனால் அறிவிப்பு வரலாற்றை உலாவியில் சேமிக்க முடியவில்லை.",
        reminderNotificationTitle: "கேர்மேட் நினைவூட்டல்",
        reminderAlertEyebrow: "அன்பான நினைவூட்டல்",
        reminderAlertTitle: "நேரம் வந்துவிட்டது",
        dismissReminder: "சரி",
        emptyTitle: "உங்கள் பட்டியல் இப்போது காலியாக உள்ளது",
        emptyDescription: "மேலே ஒரு நினைவூட்டலைச் சேருங்கள்; அதை நினைவில் வைத்துக்கொள்ள உதவுகிறோம்.",
        footerText: "கேர்மேட் AI",
        footerMotto: "தினமும் கொஞ்சம் அக்கறை.",
        footerMade: "உங்களுக்காக அன்புடன் உருவாக்கப்பட்டது",
        edit: "நினைவூட்டலைத் திருத்தவும்",
        delete: "நினைவூட்டலை நீக்கவும்",
        markComplete: "முடிந்ததாகக் குறிக்கவும்: {text}",
        markIncomplete: "முடிக்காததாகக் குறிக்கவும்: {text}",
        saved: "உங்கள் நினைவூட்டல் சேமிக்கப்பட்டது.",
        updated: "உங்கள் நினைவூட்டல் புதுப்பிக்கப்பட்டது.",
        deleted: "உங்கள் நினைவூட்டல் நீக்கப்பட்டது.",
        completed: "முடிந்ததாகக் குறிக்கப்பட்டது.",
        reopened: "நினைவூட்டல் முடிக்காததாகக் குறிக்கப்பட்டது.",
        chooseTime: "எதிர்காலத் தேதி மற்றும் நேரத்தைத் தேர்ந்தெடுக்கவும்.",
        emptyReminder: "நீங்கள் நினைவில் வைத்துக்கொள்ள விரும்புவதை உள்ளிடவும்.",
        heard: "நான் கேட்டது: “{text}”. ஒரு தேதி மற்றும் நேரத்தைத் தேர்ந்தெடுத்து சேமிக்கவும்.",
        voiceNeedTask: "எதை நினைவூட்ட வேண்டும்?",
        voiceNeedDate: "எந்த நாளுக்கு அமைக்க வேண்டும்? இன்று அல்லது நாளை என்று சொல்லலாம்.",
        voiceNeedTime: "எந்த நேரத்திற்கு அமைக்க வேண்டும்? காலை 8 மணி போன்ற நேரத்தைச் சொல்லுங்கள்.",
        voiceNeedPeriod: "காலை {hour} மணியா அல்லது இரவு {hour} மணியா?", 
        voicePastTime: "இன்றைய அந்த நேரம் கடந்துவிட்டது. எந்த நாளுக்கு நினைவூட்டலை அமைக்க வேண்டும்?",
        voiceSaved: "{task} நினைவூட்டல் {date} அமைக்கப்பட்டது.",
        voiceAnswerHint: "ஒலிவாங்கியைத் தொட்டு கேள்விக்குப் பதிலளிக்கவும்.",
        listening: "இப்போது கேட்கிறேன். தெளிவாகவும் நிதானமாகவும் பேசுங்கள்.",
        speechUnavailable: "இந்த உலாவியில் குரல் உள்ளீடு கிடைக்கவில்லை. நினைவூட்டலைத் தட்டச்சு செய்யலாம்.",
        speechPermission: "ஒலிவாங்கி அனுமதி வழங்கப்படவில்லை. உலாவி அனுமதிகளைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
        speechNoSpeech: "எதுவும் கேட்கவில்லை. நீங்கள் தயாரானதும் மீண்டும் முயற்சிக்கவும்.",
        speechNetwork: "இந்த உலாவியில் குரல் உள்ளீட்டிற்கு இணைய இணைப்பு தேவை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
        speechFailed: "குரல் உள்ளீடு எதிர்பாராத விதமாக நின்றது. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
        storageLoadFailed: "சேமித்த நினைவூட்டல்களைப் படிக்க முடியவில்லை. இந்த அமர்வில் புதியவற்றைச் சேர்க்கலாம்.",
        storageSaveFailed: "இந்த நினைவூட்டல் இப்போது தெரியும்; ஆனால் உலாவியில் சேமிக்க முடியவில்லை. சேமிப்பக அமைப்புகளைச் சரிபார்க்கவும்.",
        storageDataFailed: "சில சேமித்த நினைவூட்டல்களைப் படிக்க முடியவில்லை; அவை தவிர்க்கப்பட்டன.",
        speechPlaybackFailed: "குரல் உறுதிப்படுத்தலை இயக்க முடியவில்லை.",
        editingReminder: "நீங்கள் ஒரு நினைவூட்டலைத் திருத்துகிறீர்கள். மாற்றங்களைச் சேமிக்கவும் அல்லது ரத்துசெய்யவும்."
    }
};

const elements = {
    languageSelect: document.querySelector("#languageSelect"),
    welcomeEyebrow: document.querySelector("#welcomeEyebrow"),
    welcomeTitle: document.querySelector("#welcomeTitle"),
    welcomeMessage: document.querySelector("#welcomeMessage"),
    voiceTitle: document.querySelector("#voiceTitle"),
    voiceSubtitle: document.querySelector("#voiceSubtitle"),
    micButton: document.querySelector("#micButton"),
    micText: document.querySelector("#micText"),
    voiceLanguage: document.querySelector("#voiceLanguage"),
    transcriptLabel: document.querySelector("#transcriptLabel"),
    voiceResult: document.querySelector("#voiceResult"),
    voiceHint: document.querySelector("#voiceHint"),
    composerTitle: document.querySelector("#composerTitle"),
    composerSubtitle: document.querySelector("#composerSubtitle"),
    reminderForm: document.querySelector("#reminderForm"),
    reminderInput: document.querySelector("#reminderInput"),
    reminderDate: document.querySelector("#reminderDate"),
    reminderTime: document.querySelector("#reminderTime"),
    reminderLabel: document.querySelector("#reminderLabel"),
    dateLabel: document.querySelector("#dateLabel"),
    timeLabel: document.querySelector("#timeLabel"),
    addButtonText: document.querySelector("#addButtonText"),
    cancelEditButton: document.querySelector("#cancelEditButton"),
    formActions: document.querySelector(".form-actions"),
    remindersEyebrow: document.querySelector("#remindersEyebrow"),
    reminderTitle: document.querySelector("#reminderTitle"),
    reminderCount: document.querySelector("#reminderCount"),
    localNote: document.querySelector("#localNote"),
    notificationButton: document.querySelector("#notificationButton"),
    notificationButtonText: document.querySelector("#notificationButtonText"),
    notificationStatus: document.querySelector("#notificationStatus"),
    reminderAlertBackdrop: document.querySelector("#reminderAlertBackdrop"),
    reminderAlert: document.querySelector("#reminderAlert"),
    reminderAlertEyebrow: document.querySelector("#reminderAlertEyebrow"),
    reminderAlertTitle: document.querySelector("#reminderAlertTitle"),
    reminderAlertText: document.querySelector("#reminderAlertText"),
    reminderAlertTime: document.querySelector("#reminderAlertTime"),
    dismissReminderAlert: document.querySelector("#dismissReminderAlert"),
    dismissReminderAlertText: document.querySelector("#dismissReminderAlertText"),
    pageShell: document.querySelector(".page-shell"),
    reminderList: document.querySelector("#reminderList"),
    emptyMessage: document.querySelector("#emptyMessage"),
    emptyTitle: document.querySelector("#emptyTitle"),
    emptyDescription: document.querySelector("#emptyDescription"),
    notice: document.querySelector("#notice"),
    footerText: document.querySelector("#footerText"),
    footerMade: document.querySelector("#footerMade")
};

let language = "en";
let reminders = [];
let editingId = null;
let recognition = null;
let listening = false;
let processedFinalTranscripts = new Set();
let noticeTimeout = null;
let triggeredReminderIds = new Set();
let notificationsEnabled = false;
let pendingReminderAlerts = [];
let activeReminderAlert = null;
let previousAlertFocus = null;
let voiceReminderDraft = null;
let voiceSaveConfirmation = null;

function message(key, values = {}) {
    return Object.entries(values).reduce(
        (text, [name, value]) => text.replaceAll(`{${name}}`, value),
        translations[language][key]
    );
}

function showNotice(text, isError = false) {
    window.clearTimeout(noticeTimeout);
    elements.notice.textContent = text;
    elements.notice.classList.toggle("error", isError);
    elements.notice.hidden = false;
    noticeTimeout = window.setTimeout(() => {
        elements.notice.hidden = true;
    }, 6500);
}

function clearNotice() {
    window.clearTimeout(noticeTimeout);
    elements.notice.hidden = true;
}

function localDateTimeValue(date) {
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return localDate.toISOString().slice(0, 16);
}

function refreshDateMinimum() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const nextMinute = new Date(now);
    nextMinute.setSeconds(0, 0);
    nextMinute.setMinutes(nextMinute.getMinutes() + 1);
    elements.reminderDate.min = localDateTimeValue(today).slice(0, 10);
    elements.reminderTime.min = elements.reminderDate.value === elements.reminderDate.min
        ? `${String(nextMinute.getHours()).padStart(2, "0")}:${String(nextMinute.getMinutes()).padStart(2, "0")}`
        : "";
}

// Keep persistence isolated so this can later be replaced by FastAPI requests.
function getStoredReminders() {
    let storedValue;

    try {
        storedValue = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
        showNotice(message("storageLoadFailed"), true);
        return [];
    }

    if (!storedValue) {
        return [];
    }

    let parsed;
    try {
        parsed = JSON.parse(storedValue);
    } catch (error) {
        showNotice(message("storageLoadFailed"), true);
        return [];
    }

    if (!Array.isArray(parsed)) {
        showNotice(message("storageLoadFailed"), true);
        return [];
    }

    const validReminders = parsed.filter((reminder) =>
        reminder &&
        typeof reminder.id === "string" &&
        typeof reminder.text === "string" &&
        typeof reminder.dueAt === "string" &&
        Number.isFinite(Date.parse(reminder.dueAt)) &&
        typeof reminder.completed === "boolean"
    );

    if (validReminders.length !== parsed.length) {
        showNotice(message("storageDataFailed"), true);
    }

    return validReminders;
}

function persistReminders() {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
        return true;
    } catch (error) {
        showNotice(message("storageSaveFailed"), true);
        return false;
    }
}

function formatApiDateTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
}

function mapApiReminder(reminder) {
    return {
        id: String(reminder.id),
        text: reminder.title,
        dueAt: reminder.due_at,
        completed: reminder.is_completed
    };
}

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `API error: ${response.status}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

async function loadRemindersFromApi() {
    try {
        const data = await apiRequest("/api/reminders");
        reminders = data.map(mapApiReminder);

        renderReminders();
        checkDueReminders();
    } catch (error) {
        console.error("Failed to load reminders:", error);
        showNotice(
            "Could not load reminders from the server. Please check that the backend is running.",
            true
        );
    }
}


function loadTriggeredReminderIds() {
    try {
        const storedIds = window.localStorage.getItem(TRIGGERED_STORAGE_KEY);
        if (!storedIds) {
            return new Set();
        }

        const parsedIds = JSON.parse(storedIds);
        if (Array.isArray(parsedIds) && parsedIds.every((id) => typeof id === "string")) {
            return new Set(parsedIds);
        }
        showNotice(message("triggeredStorageFailed"), true);
    } catch (error) {
        showNotice(message("triggeredStorageFailed"), true);
    }
    return new Set();
}

function persistTriggeredReminderIds() {
    try {
        window.localStorage.setItem(
            TRIGGERED_STORAGE_KEY,
            JSON.stringify([...triggeredReminderIds])
        );
    } catch (error) {
        showNotice(message("triggeredStorageFailed"), true);
    }
}

function loadNotificationPreference() {
    try {
        return window.localStorage.getItem(NOTIFICATIONS_ENABLED_KEY) === "true";
    } catch (error) {
        showNotice(message("storageLoadFailed"), true);
        return false;
    }
}

function persistNotificationPreference() {
    try {
        window.localStorage.setItem(NOTIFICATIONS_ENABLED_KEY, String(notificationsEnabled));
    } catch (error) {
        showNotice(message("storageSaveFailed"), true);
    }
}

function updateNotificationControl() {
    if (!("Notification" in window)) {
        elements.notificationButton.disabled = true;
        elements.notificationButtonText.textContent = message("notificationsUnsupported");
        elements.notificationStatus.textContent = message("notificationsUnsupportedHint");
        return;
    }

    if (Notification.permission === "denied") {
        notificationsEnabled = false;
        elements.notificationButton.disabled = true;
        elements.notificationButtonText.textContent = message("notificationsBlocked");
        elements.notificationStatus.textContent = message("notificationsDeniedHint");
        return;
    }

    if (Notification.permission === "granted" && notificationsEnabled) {
        elements.notificationButton.disabled = true;
        elements.notificationButtonText.textContent = message("notificationsEnabled");
        elements.notificationStatus.textContent = message("notificationsGrantedHint");
        return;
    }

    elements.notificationButton.disabled = false;
    elements.notificationButtonText.textContent = message("enableNotifications");
    elements.notificationStatus.textContent = message("notificationsEnableHint");
}

async function enableNotifications() {
    if (!("Notification" in window)) {
        updateNotificationControl();
        return;
    }

    if (Notification.permission === "denied") {
        updateNotificationControl();
        showNotice(message("notificationsDeniedHint"), true);
        return;
    }

    try {
        const permission = Notification.permission === "granted"
            ? "granted"
            : await Notification.requestPermission();
        notificationsEnabled = permission === "granted";
        persistNotificationPreference();
        updateNotificationControl();

        if (!notificationsEnabled) {
            showNotice(message("notificationsDeniedHint"), true);
        } else {
            clearNotice();
        }
    } catch (error) {
        showNotice(message("notificationsRequestFailed"), true);
    }
}

function speak(text) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "ta" ? "ta-IN" : "en-IN";
    utterance.rate = 1;
    utterance.onerror = () => showNotice(message("speechPlaybackFailed"), true);
    console.log(
    "Available voices:",
    window.speechSynthesis.getVoices().map(voice => ({
        name: voice.name,
        lang: voice.lang
    }))
);
    window.speechSynthesis.speak(utterance);
}

function speakReminder(reminderText) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        return;
    }

    try {
        const utterance = new SpeechSynthesisUtterance(reminderText);
        utterance.lang = language === "ta" ? "ta-IN" : "en-IN";
        utterance.rate = 0.9;
        utterance.onerror = () => showNotice(message("speechPlaybackFailed"), true);
        window.speechSynthesis.speak(utterance);
    } catch (error) {
        showNotice(message("speechPlaybackFailed"), true);
    }
}

function sendBrowserNotification(reminder) {
    if (!notificationsEnabled || !("Notification" in window) || Notification.permission !== "granted") {
        return;
    }

    try {
        const notification = new Notification(message("reminderNotificationTitle"), {
            body: reminder.text,
            tag: `caremate-reminder-${reminder.id}`,
            requireInteraction: true
        });
        notification.onclick = () => {
            window.focus();
            notification.close();
        };
    } catch (error) {
        showNotice(message("notificationsRequestFailed"), true);
    }
}

function showNextReminderAlert() {
    if (activeReminderAlert || pendingReminderAlerts.length === 0) {
        return;
    }

    if (elements.reminderAlertBackdrop.hidden) {
        previousAlertFocus = document.activeElement;
    }
    activeReminderAlert = pendingReminderAlerts.shift();
    elements.reminderAlertEyebrow.textContent = message("reminderAlertEyebrow");
    elements.reminderAlertTitle.textContent = message("reminderAlertTitle");
    elements.reminderAlertText.textContent = activeReminderAlert.text;
    elements.reminderAlertTime.textContent = formatDueDate(activeReminderAlert.dueAt);
    elements.dismissReminderAlertText.textContent = message("dismissReminder");
    elements.reminderAlertBackdrop.hidden = false;
    elements.pageShell.setAttribute("inert", "");
    elements.pageShell.setAttribute("aria-hidden", "true");
    elements.dismissReminderAlert.focus();
}

function dismissReminderAlert() {
    activeReminderAlert = null;

    if (pendingReminderAlerts.length > 0) {
        showNextReminderAlert();
        return;
    }

    elements.reminderAlertBackdrop.hidden = true;
    elements.pageShell.removeAttribute("inert");
    elements.pageShell.removeAttribute("aria-hidden");
    if (previousAlertFocus instanceof HTMLElement && previousAlertFocus.isConnected) {
        previousAlertFocus.focus();
    }
}

function checkDueReminders() {
    const now = Date.now();
    const dueReminders = reminders.filter((reminder) =>
        !reminder.completed &&
        Date.parse(reminder.dueAt) <= now &&
        !triggeredReminderIds.has(reminder.id)
    );

    if (dueReminders.length === 0) {
        return;
    }

    for (const reminder of dueReminders) {
        triggeredReminderIds.add(reminder.id);
    }
    persistTriggeredReminderIds();

    for (const reminder of dueReminders) {
        sendBrowserNotification(reminder);
        pendingReminderAlerts.push(reminder);
        speakReminder(reminder.text);
    }
    showNextReminderAlert();
}

function updateLanguage() {
    const text = translations[language];
    document.documentElement.lang = language === "ta" ? "ta" : "en";
    document.title = text.pageTitle;
    document.querySelector("#languageLabel").textContent = text.languageLabel;
    elements.welcomeEyebrow.textContent = text.welcomeEyebrow;
    elements.welcomeTitle.replaceChildren();
    const firstLine = document.createElement("span");
    firstLine.className = "welcome-title-first";
    firstLine.textContent = text.welcomeTitleFirst;
    const secondLine = document.createElement("span");
    secondLine.textContent = text.welcomeTitleSecond;
    elements.welcomeTitle.append(firstLine, document.createElement("br"), secondLine);
    elements.welcomeMessage.textContent = text.welcomeMessage;
    elements.voiceTitle.textContent = text.voiceTitle;
    elements.voiceSubtitle.textContent = text.voiceSubtitle;
    elements.micButton.setAttribute("aria-label", listening ? text.micStop : text.micStart);
    elements.micText.textContent = listening
        ? text.micListening
        : recognition ? text.micStart : text.micUnsupported;
    elements.voiceLanguage.textContent = text.listeningLanguage;
    elements.transcriptLabel.textContent = text.transcriptLabel;
    if (!elements.voiceResult.dataset.hasTranscript) {
        elements.voiceResult.textContent = text.voiceResultEmpty;
    }
    elements.voiceHint.textContent = voiceReminderDraft
        ? `${message("voiceAnswerHint")} ${message(getVoiceQuestionKey(voiceReminderDraft))}`
        : text.voiceHint;
    elements.composerTitle.textContent = text.composerTitle;
    elements.composerSubtitle.textContent = editingId ? text.editingReminder : text.composerSubtitle;
    elements.reminderLabel.textContent = text.reminderLabel;
    elements.reminderInput.placeholder = text.reminderPlaceholder;
    elements.dateLabel.textContent = text.dateLabel;
    elements.timeLabel.textContent = text.timeLabel;
    elements.addButtonText.textContent = editingId ? text.updateButton : text.addButton;
    elements.cancelEditButton.textContent = text.cancelButton;
    elements.remindersEyebrow.textContent = text.remindersEyebrow;
    elements.reminderTitle.childNodes[0].textContent = `${text.reminderTitle} `;
    elements.localNote.textContent = text.localNote;
    elements.reminderAlertEyebrow.textContent = text.reminderAlertEyebrow;
    elements.reminderAlertTitle.textContent = text.reminderAlertTitle;
    elements.dismissReminderAlertText.textContent = text.dismissReminder;
    elements.emptyTitle.textContent = text.emptyTitle;
    elements.emptyDescription.textContent = text.emptyDescription;
    elements.footerText.replaceChildren(document.createTextNode(text.footerText));
    const footerMotto = document.createElement("span");
    footerMotto.textContent = ` · ${text.footerMotto}`;
    elements.footerText.append(footerMotto);
    elements.footerMade.textContent = text.footerMade;
    updateNotificationControl();
    renderReminders();
}

function formatDueDate(dueAt) {
    const locale = language === "ta" ? "ta-IN" : "en-US";
    return new Date(dueAt).toLocaleString(locale, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });
}

function createIconButton(className, label, iconPath) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `icon-button ${className}`;
    button.setAttribute("aria-label", label);
    button.title = label;

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", iconPath);
    icon.append(path);
    button.append(icon);
    return button;
}

function renderReminders() {
    elements.reminderList.replaceChildren();
    const sortedReminders = [...reminders].sort((first, second) => {
        if (first.completed !== second.completed) {
            return first.completed ? 1 : -1;
        }
        return Date.parse(first.dueAt) - Date.parse(second.dueAt);
    });

    elements.reminderCount.textContent = String(reminders.length);
    elements.emptyMessage.hidden = reminders.length > 0;
    if (reminders.length === 0) {
        elements.reminderList.append(elements.emptyMessage);
        return;
    }

    for (const reminder of sortedReminders) {
        const item = document.createElement("article");
        item.className = `reminder-item${reminder.completed ? " is-complete" : ""}`;

        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.className = "complete-button";
        completeButton.setAttribute("aria-pressed", String(reminder.completed));
        completeButton.setAttribute(
            "aria-label",
            message(reminder.completed ? "markIncomplete" : "markComplete", { text: reminder.text })
        );
        completeButton.title = message(
            reminder.completed ? "markIncomplete" : "markComplete",
            { text: reminder.text }
        );
        const checkIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        checkIcon.setAttribute("viewBox", "0 0 24 24");
        checkIcon.setAttribute("aria-hidden", "true");
        const checkPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        checkPath.setAttribute("d", "m5 12 4 4L19 6");
        checkIcon.append(checkPath);
        checkIcon.hidden = !reminder.completed;
        completeButton.append(checkIcon);
        completeButton.addEventListener("click", () => toggleCompleted(reminder.id));

        const copy = document.createElement("div");
        copy.className = "reminder-copy";
        const title = document.createElement("h3");
        title.textContent = reminder.text;
        const date = document.createElement("time");
        date.dateTime = reminder.dueAt;
        date.textContent = formatDueDate(reminder.dueAt);
        copy.append(title, date);

        const actions = document.createElement("div");
        actions.className = "item-actions";
        const editButton = createIconButton("edit-button", translations[language].edit, "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z");
        editButton.addEventListener("click", () => beginEditing(reminder.id));
        const deleteButton = createIconButton("delete-button", translations[language].delete, "M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6");
        deleteButton.addEventListener("click", () => deleteReminder(reminder.id));
        actions.append(editButton, deleteButton);

        item.append(completeButton, copy, actions);
        elements.reminderList.append(item);
    }
}

function resetForm() {
    editingId = null;
    voiceReminderDraft = null;
    elements.reminderForm.reset();
    elements.cancelEditButton.hidden = true;
    elements.formActions.classList.remove("is-editing");
    refreshDateMinimum();
    updateLanguage();
}

function beginEditing(id) {
    const reminder = reminders.find((item) => item.id === id);
    if (!reminder) {
        return;
    }

    editingId = reminder.id;
    elements.reminderInput.value = reminder.text;
    const dueDate = new Date(reminder.dueAt);
    elements.reminderDate.value = localDateTimeValue(dueDate).slice(0, 10);
    elements.reminderTime.value = `${String(dueDate.getHours()).padStart(2, "0")}:${String(dueDate.getMinutes()).padStart(2, "0")}`;
    elements.reminderDate.min = "";
    elements.reminderTime.min = "";
    elements.cancelEditButton.hidden = false;
    elements.formActions.classList.add("is-editing");
    updateLanguage();
    elements.reminderInput.focus();
    showNotice(message("editingReminder"));
}


async function deleteReminder(id) {
    try {
        await apiRequest(`/api/reminders/${id}`, {
            method: "DELETE"
        });

        reminders = reminders.filter((reminder) => reminder.id !== id);

        if (editingId === id) {
            resetForm();
        } else {
            renderReminders();
        }

        showNotice(message("deleted"));
        speak(message("deleted"));

    } catch (error) {
        console.error("Failed to delete reminder:", error);
        showNotice("Could not delete reminder. Please check your backend connection.", true);
    }
}


async function toggleCompleted(id) {
    const reminder = reminders.find((item) => item.id === id);

    if (!reminder) {
        return;
    }

    const newCompletedStatus = !reminder.completed;

    try {
        let response;

        if (newCompletedStatus) {
            response = await apiRequest(`/api/reminders/${id}/complete`, {
                method: "PATCH"
            });
        } else {
            response = await apiRequest(`/api/reminders/${id}`, {
                method: "PUT",
                body: JSON.stringify({
                    is_completed: false
                })
            });
        }

        const updatedReminder = mapApiReminder(response);

        reminders = reminders.map((item) =>
            item.id === id ? updatedReminder : item
        );

        renderReminders();

        const confirmation = message(
            updatedReminder.completed ? "completed" : "reopened"
        );

        showNotice(confirmation);
        speak(confirmation);

    } catch (error) {
        console.error("Failed to update reminder:", error);
        showNotice("Could not update reminder. Please check your backend connection.", true);
    }
}

function createReminderId() {
    if ("randomUUID" in crypto) {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}


async function saveReminder(event) {
    event.preventDefault();

    const text = elements.reminderInput.value.trim();
    const selectedDate = elements.reminderDate.value;
    const selectedTime = elements.reminderTime.value;
    const voiceConfirmation = voiceSaveConfirmation;

    if (!text) {
        showNotice(message("emptyReminder"), true);
        elements.reminderInput.focus();
        return;
    }

    const dueDate = new Date(`${selectedDate}T${selectedTime}`);
    const existingReminder = reminders.find((item) => item.id === editingId);
    const existingDueDate = existingReminder ? new Date(existingReminder.dueAt) : null;

    const keepingExistingTime = existingDueDate &&
        selectedDate === localDateTimeValue(existingDueDate).slice(0, 10) &&
        selectedTime === `${String(existingDueDate.getHours()).padStart(2, "0")}:${String(existingDueDate.getMinutes()).padStart(2, "0")}`;

    if (
        !selectedDate ||
        !selectedTime ||
        Number.isNaN(dueDate.getTime()) ||
        (dueDate.getTime() <= Date.now() && !keepingExistingTime)
    ) {
        showNotice(message("chooseTime"), true);
        elements.reminderTime.focus();
        return;
    }

    const isEditing = Boolean(editingId);

    try {
        const payload = {
            title: text,
            due_at: formatApiDateTime(dueDate),
            language: language
        };

        let savedReminder;

        if (isEditing) {
            if (!existingReminder) {
                resetForm();
                return;
            }

            const response = await apiRequest(`/api/reminders/${editingId}`, {
                method: "PUT",
                body: JSON.stringify(payload)
            });

            savedReminder = mapApiReminder(response);

            reminders = reminders.map((item) =>
                item.id === savedReminder.id ? savedReminder : item
            );
        } else {
            const response = await apiRequest("/api/reminders", {
                method: "POST",
                body: JSON.stringify(payload)
            });

            savedReminder = mapApiReminder(response);
            reminders.push(savedReminder);
        }

        voiceSaveConfirmation = null;
        voiceReminderDraft = null;
        resetForm();
        renderReminders();

        const confirmation = isEditing
            ? message("updated")
            : voiceConfirmation || message("saved");

        showNotice(confirmation);
        speak(confirmation);

    } catch (error) {
        console.error("Failed to save reminder:", error);
        showNotice("Could not save reminder. Please check your backend connection.", true);
    }
}

function setListeningState(isListening) {
    listening = isListening;
    elements.micButton.classList.toggle("is-listening", isListening);
    elements.micButton.setAttribute("aria-pressed", String(isListening));
    elements.micButton.setAttribute("aria-label", message(isListening ? "micStop" : "micStart"));
    elements.micText.textContent = message(isListening ? "micListening" : "micStart");
}

function speechErrorMessage(errorCode) {
    if (errorCode === "not-allowed" || errorCode === "service-not-allowed") {
        return message("speechPermission");
    }
    if (errorCode === "no-speech") {
        return message("speechNoSpeech");
    }
    if (errorCode === "network") {
        return message("speechNetwork");
    }
    return message("speechFailed");
}

function normalizeVoiceText(text) {
    const tamilDigits = ["௦", "௧", "௨", "௩", "௪", "௫", "௬", "௭", "௮", "௯"];
    const numberWords = {
        "ஒன்று": "1", "ஒரு": "1", "ஒன்னு": "1", "ஒன்": "1",
        "இரண்டு": "2", "ரெண்டு": "2", "ரண்டு": "2",
        "மூன்று": "3", "மூணு": "3",
        "நான்கு": "4", "நாலு": "4",
        "ஐந்து": "5", "அஞ்சு": "5",
        "ஆறு": "6",
        "ஏழு": "7", "எட்டு": "8",
        "ஒன்பது": "9", "ஒன்பது": "9",
        "பத்து": "10", "பதினொன்று": "11", "பன்னிரண்டு": "12",
        "onnu": "1", "rendu": "2", "moonnu": "3", "naalu": "4",
        "anju": "5", "aaru": "6", "ezhu": "7", "ettu": "8",
        "onbadhu": "9", "pathu": "10", "padhinonnu": "11", "pannendu": "12"
    };
    let normalized = text
        .replace(/[௦-௯]/g, (digit) => String(tamilDigits.indexOf(digit)))
        .toLowerCase()
        .replace(/[.,!?;]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    for (const [word, number] of Object.entries(numberWords)) {
        const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const cue = /[a-z]/i.test(word) ? "(?:maniku|mani)" : "(?:மணிக்கு|மணி)";
        normalized = normalized.replace(
            new RegExp(`(^|\\s)${escapedWord}(?=\\s*${cue}(?:\\s|$))`, "gi"),
            (_match, prefix) => `${prefix}${number}`
        );
    }

    return normalized;
}

function findVoiceMatches(text, expressions) {
    const matches = [];
    for (const expression of expressions) {
        expression.regex.lastIndex = 0;
        for (const match of text.matchAll(expression.regex)) {
            matches.push({
                start: match.index,
                end: match.index + match[0].length,
                value: expression.value
            });
        }
    }
    return matches;
}

function parseReminderUtterance(rawText) {
    // Keep date/time parsing explicit: incomplete or conflicting phrases must ask, not guess.
    const text = normalizeVoiceText(rawText);
    const dateMatches = findVoiceMatches(text, [
        { regex: /\b(today|tonight|inniku|innikku|inniki|iniku|indru)\b/gi, value: "today" },
        { regex: /\b(tomorrow|naalaiku|nalaiku|naaliku|naliku|naalai|naale)\b/gi, value: "tomorrow" },
        { regex: /இன்று|இன்னிக்கு|இன்னைக்கு/gi, value: "today" },
        { regex: /நாளைக்கு|நாளை|நாளே/gi, value: "tomorrow" }
    ]);

    const periodMatches = findVoiceMatches(text, [
        { regex: /\b(morning|kaalaila|kalaila|kaalaiyil)\b/gi, value: "morning" },
        { regex: /\b(afternoon|noon|mathiyam|madhiyam)\b/gi, value: "afternoon" },
        { regex: /\b(evening|maalaila|malaila|maalaiyil)\b/gi, value: "evening" },
        { regex: /\b(night|tonight|iravu|raathiri|rathiri)\b/gi, value: "night" },
        { regex: /\b(am|a\.m\.)\b/gi, value: "am" },
        { regex: /\b(pm|p\.m\.)\b/gi, value: "pm" },
        { regex: /காலையில்|காலைல|காலை/gi, value: "morning" },
        { regex: /மதியம்/gi, value: "afternoon" },
        { regex: /மாலையில்|மாலைல|மாலை/gi, value: "evening" },
        { regex: /இரவில்|இரவு|ராத்திரி/gi, value: "night" }
    ]);

    const clockPattern = /(?:(?:\b(at|by|around)\s*))?(\d{1,2})(?:\s*:\s*(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.|o'?clock|maniku|mani|மணிக்கு|மணி)?/gi;
    const clockMatches = [];
    for (const match of text.matchAll(clockPattern)) {
        const hour = Number(match[2]);
        const minute = match[3] === undefined ? 0 : Number(match[3]);
        if (hour > 23 || minute > 59) {
            continue;
        }

        const start = match.index;
        const end = start + match[0].length;
        const marker = (match[4] || "").toLowerCase().replace(/\./g, "");
        const nearbyPeriod = periodMatches.some((period) => {
            const distance = end <= period.start
                ? period.start - end
                : period.end <= start ? start - period.end : 0;
            return distance <= 12;
        });
        const hasClockCue = Boolean(match[1] || match[3] !== undefined || marker || nearbyPeriod);
        if (!hasClockCue) {
            continue;
        }

        clockMatches.push({
            start,
            end,
            hour,
            minute,
            marker: marker === "a.m" ? "am" : marker === "p.m" ? "pm" : marker,
            hasClockCue: true
        });
    }

    if (clockMatches.length === 0 && dateMatches.length > 0) {
        const trailingClock = /(?:^|\s)(\d{1,2})(?::(\d{2}))?$/.exec(text);
        if (trailingClock) {
            const hour = Number(trailingClock[1]);
            const minute = Number(trailingClock[2] || 0);
            const start = trailingClock.index + trailingClock[0].lastIndexOf(trailingClock[1]);
            if (
                hour <= 23 &&
                minute <= 59 &&
                start >= Math.max(...dateMatches.map((dateMatch) => dateMatch.end))
            ) {
                clockMatches.push({
                    start,
                    end: start + trailingClock[1].length + (trailingClock[2] ? trailingClock[2].length + 1 : 0),
                    hour,
                    minute,
                    marker: "",
                    hasClockCue: true
                });
            }
        }
    }

    const dateValues = [...new Set(dateMatches.map((match) => match.value))];
    const periodValues = [...new Set(periodMatches.map((match) => match.value))];
    const selectedClock = clockMatches.length === 1 ? clockMatches[0] : null;
    let hour = selectedClock ? selectedClock.hour : null;
    const minute = selectedClock ? selectedClock.minute : null;
    const explicitPeriods = periodValues.filter((value) => value === "am" || value === "pm");
    let period = selectedClock?.marker === "am" || selectedClock?.marker === "pm"
        ? selectedClock.marker
        : explicitPeriods.length === 1 ? explicitPeriods[0] : null;
    const contextualPeriods = periodValues.filter((value) =>
        value === "morning" || value === "afternoon" || value === "evening" || value === "night"
    );
    const uniqueContext = [...new Set(contextualPeriods)];
    let timeAmbiguous = clockMatches.length > 1 ||
        uniqueContext.length > 1 ||
        explicitPeriods.length > 1;
    let hasPeriod = Boolean(periodMatches.length || period);

    if (selectedClock && !period && uniqueContext.length === 1) {
        const context = uniqueContext[0];
        if (context === "morning" && hour >= 1 && hour <= 11) {
            period = "am";
        } else if (context === "afternoon" && hour >= 1 && hour <= 6) {
            period = "pm";
        } else if (context === "afternoon" && hour === 12) {
            period = "pm";
        } else if (context === "evening" && hour >= 4 && hour <= 11) {
            period = "pm";
        } else if (context === "night" && hour >= 7 && hour <= 11) {
            period = "pm";
        } else if (hour >= 1 && hour <= 12) {
            timeAmbiguous = true;
        }
    }

    if (selectedClock && !period && hour >= 1 && hour <= 12) {
        timeAmbiguous = true;
    }

    if (selectedClock && period && uniqueContext.length === 1) {
        const hour12 = hour % 12 || 12;
        const context = uniqueContext[0];
        const expectedPeriod =
            context === "morning" && hour12 <= 11 ? "am" :
            context === "afternoon" && (hour12 === 12 || hour12 <= 6) ? "pm" :
            context === "evening" && hour12 >= 4 && hour12 <= 11 ? "pm" :
            context === "night" && hour12 >= 7 && hour12 <= 11 ? "pm" :
            null;
        if (!expectedPeriod || period !== expectedPeriod) {
            timeAmbiguous = true;
        }
    }

    if (selectedClock && period) {
        if (hour === 12) {
            hour = period === "am" ? 0 : 12;
        } else if (period === "pm" && hour < 12) {
            hour += 12;
        }
    }

    const removableSpans = [
        ...dateMatches,
        ...periodMatches,
        ...clockMatches
    ].sort((first, second) => second.start - first.start);
    let taskText = text;
    for (const span of removableSpans) {
        taskText = `${taskText.slice(0, span.start)} ${taskText.slice(span.end)}`;
    }

    taskText = taskText
        .replace(/\b(?:please|remind\s+me(?:\s+to)?|remind|set\s+(?:a\s+)?reminder(?:\s+to)?|create\s+(?:a\s+)?reminder(?:\s+to)?|add\s+(?:a\s+)?reminder(?:\s+to)?|ninaivupaduthu|nyabaga\s+paduthu|nyabagapaduthu|remember\s+this|pannu|sollu)\b/gi, " ")
        .replace(/நினைவூட்டுங்கள்|நினைவூட்டு|நினைவுபடுத்துங்கள்|நினைவுபடுத்து|மறக்காமல்|நினைவில்\s*வை|சொல்லு/gi, " ")
        .replace(/\bin\s+the\b/gi, " ")
        .replace(/^(?:me\s+)?to\s+|^(?:எனக்கு|என்னை|என)\s*/i, "")
        .replace(/\b(?:on|at|by|around|for|me|to|please)\b/gi, " ")
        .replace(/[^\p{L}\p{M}\p{N}\s'-]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();

    return {
        task: taskText,
        dateKey: dateValues.length === 1 ? getRelativeDateKey(dateValues[0]) : null,
        hasDate: dateValues.length > 0,
        dateAmbiguous: dateValues.length > 1,
        hour: selectedClock && !timeAmbiguous ? hour : selectedClock ? selectedClock.hour : null,
        minute: selectedClock ? minute : null,
        period,
        hasHour: Boolean(selectedClock),
        hasPeriod,
        timeAmbiguous,
        contextPeriod: uniqueContext.length === 1 ? uniqueContext[0] : null
    };
}

function getRelativeDateKey(relativeDate) {
    const date = new Date();
    if (relativeDate === "tomorrow") {
        date.setDate(date.getDate() + 1);
    }
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getVoiceQuestionKey(draft) {
    if (!draft.task) return "voiceNeedTask";
    if (!draft.dateKey || draft.dateAmbiguous) return "voiceNeedDate";
    if (draft.pastTime) return "voicePastTime";
    if (!Number.isInteger(draft.hour)) return "voiceNeedTime";
    if (draft.timeAmbiguous || draft.waitingForAmPm) return "voiceNeedPeriod";
    return null;
}


function parseAmPmAnswer(text, expectedHour) {
    const normalized = normalizeVoiceText(text);

    const answerClock = /(?:^|\s)(\d{1,2})(?::(\d{2}))?/.exec(normalized);
    const answerHour = answerClock ? Number(answerClock[1]) : null;

    // If the user repeats the hour, make sure it matches.
    if (
        answerHour !== null &&
        (answerHour < 1 || answerHour > 12 ||
         answerHour % 12 !== expectedHour % 12)
    ) {
        return null;
    }

    const saysAm =
        /\b(?:am|a\s*m|morning|kaalai|kaalaila|kalaila|kaalaiyil)\b/i.test(normalized) ||
        /காலை|ஏ\s*எம்/.test(normalized);

    const saysPm =
        /\b(?:pm|p\s*m|afternoon|evening|maalai|malai|maalaila|malaila|night|iravu|rathiri|raathiri)\b/i.test(normalized) ||
        /மதியம்|மாலை|இரவு|ராத்திரி|பி\s*எம்/.test(normalized);

    // Reject unclear or conflicting answers.
    if (saysAm === saysPm) {
        return null;
    }

    return saysPm ? "pm" : "am";
}


function updateDateTimeConstraints() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const nextMinute = new Date(now);
    nextMinute.setSeconds(0, 0);
    nextMinute.setMinutes(nextMinute.getMinutes() + 1);
    const todayKey = localDateTimeValue(today).slice(0, 10);
    elements.reminderDate.min = editingId ? "" : todayKey;
    elements.reminderTime.min = elements.reminderDate.value === todayKey && !editingId
        ? `${String(nextMinute.getHours()).padStart(2, "0")}:${String(nextMinute.getMinutes()).padStart(2, "0")}`
        : "";
}

function fillVoiceReminderFields(draft) {
    elements.reminderInput.value = draft.task || "";
    elements.reminderDate.value = draft.dateKey || "";
    elements.reminderTime.value = Number.isInteger(draft.hour) && !draft.timeAmbiguous
        ? `${String(draft.hour).padStart(2, "0")}:${String(draft.minute || 0).padStart(2, "0")}`
        : "";
    updateDateTimeConstraints();
}

function handleVoiceTranscript(transcript) {
    elements.voiceResult.dataset.hasTranscript = "true";
    elements.voiceResult.textContent = transcript;
    if (editingId) {
        resetForm();
    }

    const parsed = parseReminderUtterance(transcript);
    const draft = voiceReminderDraft || {
        task: "",
        dateKey: null,
        dateAmbiguous: false,
        hour: null,
        minute: null,
        period: null,
        timeAmbiguous: false,
        waitingForAmPm: false,
        pastTime: false
    };

    if (draft.waitingForAmPm) {
        const answerPeriod = parseAmPmAnswer(transcript, draft.ambiguousHour);
        if (!answerPeriod) {
           elements.voiceHint.textContent = `${message("voiceAnswerHint")} ${message("voiceNeedPeriod", { hour: draft.ambiguousHour })}`;
            speak(message("voiceNeedPeriod", { hour: draft.ambiguousHour }));
            return;
        }

        draft.period = answerPeriod;
        draft.hour = draft.ambiguousHour % 12 + (answerPeriod === "pm" ? 12 : 0);
        draft.timeAmbiguous = false;
        draft.waitingForAmPm = false;
        voiceReminderDraft = draft;
        fillVoiceReminderFields(draft);
        saveVoiceReminderDraft(draft);
        return;
    }

    if (voiceReminderDraft && !parsed.hasHour && !parsed.hasPeriod) {
        const bareClock = normalizeVoiceText(transcript).match(/^(\d{1,2})(?::(\d{2}))?$/);
        if (bareClock) {
            const hour = Number(bareClock[1]);
            const minute = Number(bareClock[2] || 0);
            if (hour <= 23 && minute <= 59) {
                parsed.task = "";
                parsed.hasHour = true;
                parsed.hour = hour;
                parsed.minute = minute;
                parsed.timeAmbiguous = hour >= 1 && hour <= 12;
            }
        }
    }

    if (parsed.task) draft.task = parsed.task;
    if (parsed.hasDate) {
        draft.dateKey = parsed.dateKey;
        draft.dateAmbiguous = parsed.dateAmbiguous;
        draft.pastTime = false;
    }
    if (parsed.hasHour) {
        draft.hour = parsed.hour;
        draft.minute = parsed.minute;
        draft.timeAmbiguous = parsed.timeAmbiguous;
        draft.period = parsed.period;
    } else if (parsed.hasPeriod && draft.hour !== null) {
        const replyPeriod = parsed.period || (
            parsed.contextPeriod === "morning" ? "am" :
            parsed.contextPeriod === "afternoon" ||
            parsed.contextPeriod === "evening" ||
            parsed.contextPeriod === "night" ? "pm" : null
        );
        if (replyPeriod) {
            draft.period = replyPeriod;
            draft.hour = draft.hour % 12 + (replyPeriod === "pm" ? 12 : 0);
            draft.timeAmbiguous = false;
        }
    }

    voiceReminderDraft = draft;
    fillVoiceReminderFields(draft);

    const questionKey = getVoiceQuestionKey(draft);
    if (questionKey) {
        if (questionKey === "voiceNeedPeriod") {
            draft.ambiguousHour = draft.hour % 12 || 12;
            draft.waitingForAmPm = true;
        }
        voiceReminderDraft = draft;
        elements.voiceHint.textContent = `${message("voiceAnswerHint")} ${message(questionKey)}`;
        speak(message(questionKey));
        return;
    }

    const [year, month, day] = draft.dateKey.split("-").map(Number);
    const dueDate = new Date(year, month - 1, day, draft.hour, draft.minute, 0, 0);
    if (dueDate.getTime() <= Date.now()) {
        draft.pastTime = true;
        voiceReminderDraft = draft;
        elements.voiceHint.textContent = `${message("voiceAnswerHint")} ${message("voicePastTime")}`;
        speak(message("voicePastTime"));
        return;
    }

    saveVoiceReminderDraft(draft, dueDate);
}

function saveVoiceReminderDraft(draft, knownDueDate = null) {
    const dueDate = knownDueDate || (() => {
        const [year, month, day] = draft.dateKey.split("-").map(Number);
        return new Date(year, month - 1, day, draft.hour, draft.minute, 0, 0);
    })();

    const confirmation = message("voiceSaved", {
        task: draft.task,
        date: dueDate.toLocaleString(language === "ta" ? "ta-IN" : "en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit"
        })
    });
    voiceSaveConfirmation = confirmation;
    elements.voiceHint.textContent = message("voiceHint");
    elements.reminderForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

function setupSpeechRecognition() {
    if (!speechRecognitionSupported) {
        elements.micText.textContent = message("micUnsupported");
        return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    try {
        recognition = new SpeechRecognition();
    } catch (error) {
        elements.micText.textContent = message("micUnsupported");
        showNotice(message("speechUnavailable"), true);
        return;
    }
    recognition.lang = language === "ta" ? "ta-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
        processedFinalTranscripts.clear();
        setListeningState(true);
        elements.voiceResult.dataset.hasTranscript = "";
        elements.voiceResult.textContent = message("listening");
    };

    recognition.onresult = (event) => {
        let transcript = "";
        let finalTranscript = "";
        for (let index = event.resultIndex; index < event.results.length; index += 1) {
            const result = event.results[index];
            const resultTranscript = result[0].transcript;
            transcript += resultTranscript;
            if (result.isFinal) {
                finalTranscript += resultTranscript;
            }
        }

        const cleanedTranscript = transcript.trim();
        if (!cleanedTranscript) {
            return;
        }

        elements.voiceResult.dataset.hasTranscript = "true";
        elements.voiceResult.textContent = cleanedTranscript;
        const cleanedFinalTranscript = finalTranscript.trim();
        if (cleanedFinalTranscript && !processedFinalTranscripts.has(cleanedFinalTranscript)) {
            processedFinalTranscripts.add(cleanedFinalTranscript);
            handleVoiceTranscript(cleanedFinalTranscript);
        }
    };

    recognition.onerror = (event) => {
        if (event.error !== "aborted") {
            showNotice(speechErrorMessage(event.error), true);
        }
    };

    recognition.onend = () => setListeningState(false);
}


function handleMicrophoneClick() {
    if (!recognition) {
        showNotice(message("speechUnavailable"), true);
        return;
    }

    if (listening) {
        recognition.stop();
        return;
    }

    recognition.lang = language === "ta" ? "ta-IN" : "en-IN";

    try {
        // Give immediate visual feedback while Chrome starts listening.
        elements.micButton.classList.add("is-listening");
        elements.micButton.setAttribute("aria-pressed", "true");
        elements.micText.textContent = message("micListening");
        elements.voiceResult.dataset.hasTranscript = "";
        elements.voiceResult.textContent = message("listening");

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

        recognition.start();
    } catch (error) {
        setListeningState(false);
        showNotice(message("speechFailed"), true);
    }
}


elements.languageSelect.addEventListener("change", (event) => {
    language = event.target.value === "ta" ? "ta" : "en";
    clearNotice();
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
    if (recognition && listening) {
        recognition.stop();
    }
    if (recognition) {
        recognition.lang = language === "ta" ? "ta-IN" : "en-IN";
    }
    updateLanguage();
});

elements.reminderForm.addEventListener("submit", saveReminder);
elements.cancelEditButton.addEventListener("click", resetForm);
elements.micButton.addEventListener("click", handleMicrophoneClick);
elements.reminderDate.addEventListener("change", updateDateTimeConstraints);
elements.notificationButton.addEventListener("click", enableNotifications);
elements.dismissReminderAlert.addEventListener("click", dismissReminderAlert);
elements.reminderAlert.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        dismissReminderAlert();
    } else if (event.key === "Tab") {
        event.preventDefault();
        elements.dismissReminderAlert.focus();
    }
});
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        checkDueReminders();
    }
});
window.addEventListener("focus", checkDueReminders);

reminders = [];
triggeredReminderIds = loadTriggeredReminderIds();
notificationsEnabled = loadNotificationPreference();
setupSpeechRecognition();
refreshDateMinimum();
updateLanguage();
loadRemindersFromApi();
checkDueReminders();
window.setInterval(checkDueReminders, REMINDER_CHECK_INTERVAL_MS);