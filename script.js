const languages = {
  "en": "English",
  "ur": "Urdu",
  "hi": "Hindi",
  "ar": "Arabic",
  "fr": "French",
  "es": "Spanish",
  "de": "German",
  "it": "Italian",
  "pt": "Portuguese",
  "ru": "Russian",
  "zh": "Chinese",
  "ja": "Japanese",
  "ko": "Korean",
  "tr": "Turkish",
  "nl": "Dutch",
  "pl": "Polish",
  "sv": "Swedish",
  "fi": "Finnish",
  "da": "Danish",
  "no": "Norwegian",
  "el": "Greek",
  "he": "Hebrew",
  "th": "Thai",
  "vi": "Vietnamese",
  "id": "Indonesian",
  "ms": "Malay",
  "bn": "Bengali",
  "ta": "Tamil",
  "te": "Telugu",
  "mr": "Marathi",
  "gu": "Gujarati",
  "pa": "Punjabi",
  "fa": "Persian",
  "uk": "Ukrainian",
  "cs": "Czech",
  "hu": "Hungarian",
  "ro": "Romanian",
  "sk": "Slovak",
  "bg": "Bulgarian",
  "hr": "Croatian",
  "sr": "Serbian"
};

const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");

for (let code in languages) {
  fromLang.innerHTML += `<option value="${code}">${languages[code]}</option>`;
  toLang.innerHTML += `<option value="${code}">${languages[code]}</option>`;
}

fromLang.value = "en";
toLang.value = "ur";

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const speakBtn = document.getElementById("speakBtn");
translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    outputText.value = "Translating...";

    try {

        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang.value}|${toLang.value}`;

        const response = await fetch(url);
        const data = await response.json();

        outputText.value = data.responseData.translatedText;

    } catch (error) {
        outputText.value = "Translation failed!";
        console.log(error);
    }

});

swapBtn.addEventListener("click", () => {

    let temp = fromLang.value;
    fromLang.value = toLang.value;
    toLang.value = temp;

    let txt = inputText.value;
    inputText.value = outputText.value;
    outputText.value = txt;

});
translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    outputText.value = "Translating...";

    try {

        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang.value}|${toLang.value}`;

        const response = await fetch(url);
        const data = await response.json();

        outputText.value = data.responseData.translatedText;

    } catch (error) {
        outputText.value = "Translation failed!";
        console.log(error);
    }

});

swapBtn.addEventListener("click", () => {

    let temp = fromLang.value;
    fromLang.value = toLang.value;
    toLang.value = temp;

    let txt = inputText.value;
    inputText.value = outputText.value;
    outputText.value = txt;

});
translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    outputText.value = "Translating...";

    try {

        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang.value}|${toLang.value}`;

        const response = await fetch(url);
        const data = await response.json();

        outputText.value = data.responseData.translatedText;

    } catch (error) {
        outputText.value = "Translation failed!";
        console.log(error);
    }

});

