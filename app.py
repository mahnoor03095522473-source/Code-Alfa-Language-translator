from flask import Flask, render_template, request, jsonify
import pandas as pd
import nltk
import string

from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
nltk.download('punkt')
nltk.download('punkt_tab')
nltk.download('stopwords')

app = Flask(__name__)

faq = pd.read_csv("faq.csv")

stop_words = set(stopwords.words("english"))

def preprocess(text):
    text = text.lower()
    words = word_tokenize(text)

    words = [
        word for word in words
        if word not in stop_words and word not in string.punctuation
    ]

    return " ".join(words)

faq["processed"] = faq["Question"].apply(preprocess)

vectorizer = TfidfVectorizer()
faq_vectors = vectorizer.fit_transform(faq["processed"])

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user = request.json["message"]

    processed = preprocess(user)

    user_vector = vectorizer.transform([processed])

    similarity = cosine_similarity(user_vector, faq_vectors)

    best = similarity.argmax()

    score = similarity[0][best]

    if score < 0.20:
        answer = "Sorry, I don't know the answer."
    else:
        answer = faq.iloc[best]["Answer"]

    return jsonify({"reply": answer})

if __name__ == "__main__":
    app.run(debug=True)