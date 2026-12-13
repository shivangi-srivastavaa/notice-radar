import fitz
import re
import json

from preprocessing import clean_text
from email_processor import process_email
from summarizer import summarize_text


# 1. PDF text extraction

def extract_pdf(pdf_path):

    text = ""

    with fitz.open(pdf_path) as document:
        for page in document:
            text += page.get_text() + "\n"

    return text


# 2. Important information extraction

def extract_information(text):

    date_pattern = (
        r'\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b'
        r'|\b\d{1,2}(?:st|nd|rd|th)?\s+'
        r'(?:January|February|March|April|May|June|'
        r'July|August|September|October|November|December)'
        r'(?:\s+\d{4})?\b'
    )

    dates = re.findall(
        date_pattern, text, re.IGNORECASE
    )

    fees = re.findall(
        r'(?:₹|Rs\.?|INR)\s*\d[\d,]*(?:\.\d{2})?',
        text, re.IGNORECASE
    )

    timings = re.findall(
        r'\b\d{1,2}(?::\d{2})?\s*(?:AM|PM)\b',
        text, re.IGNORECASE
    )

    sentences = re.split(r'(?<=[.!?])\s+', text)

    deadlines = []

    for sentence in sentences:

        if any(word in sentence.lower() for word in [
            "deadline", "last date", "before",
            "submit by", "registration closes",
            "due date", "on or before"
        ]):
            deadlines.append(sentence)

    return {
        "dates": list(dict.fromkeys(dates)),
        "fees": list(dict.fromkeys(fees)),
        "timings": list(dict.fromkeys(timings)),
        "deadlines": deadlines
    }


# 3. Notice classification

def classify_notice(text):

    text = text.lower()

    categories = {
        "Examination": [
            "exam", "examination", "admit card",
            "semester", "results"
        ],

        "Placement": [
            "placement", "recruitment",
            "interview", "hiring", "job"
        ],

        "Workshop": [
            "workshop", "seminar", "webinar",
            "hackathon", "training"
        ],

        "Scholarship": [
            "scholarship", "stipend", "financial aid"
        ],

        "Academic": [
            "class", "assignment", "attendance",
            "lecture", "syllabus"
        ],

        "Event": [
            "festival", "competition", "cultural"
        ]
    }

    scores = {}

    for category, keywords in categories.items():

        scores[category] = sum(
            bool(re.search(
                r'\b' + re.escape(word) + r'\b', text
            ))
            for word in keywords
        )

    best_category = max(scores, key=scores.get)

    if scores[best_category] == 0:
        return "General"

    return best_category


# 4. Priority detection

def detect_priority(text):

    text = text.lower()

    urgent_words = [
        "urgent", "mandatory", "deadline",
        "last date", "immediately", "compulsory"
    ]

    if any(word in text for word in urgent_words):
        return "High"

    return "Normal"


# 5. Complete notice analysis

def analyze_notice(text):

    cleaned_text = clean_text(text)

    information = extract_information(cleaned_text)

    result = {
        "category": classify_notice(cleaned_text),

        "summary": summarize_text(cleaned_text),

        "priority": detect_priority(cleaned_text),

        "dates": information["dates"],

        "fees": information["fees"],

        "timings": information["timings"],

        "deadlines": information["deadlines"]
    }

    return result


# 6. Main program

def main():

    print("===== NOTICE RADAR =====")

    print("1. Upload PDF")
    print("2. Process Email")

    choice = input("Enter your choice: ")

    if choice == "1":

        pdf_path = input("Enter PDF filename: ")

        try:
            text = extract_pdf(pdf_path)

        except Exception as error:
            print("PDF error:", error)
            return

        if not text.strip():

            print("Scanned PDF detected.")
            print("AWS Textract authentication required.")
            return

    elif choice == "2":

        print("Paste your email:")
        print("Type END when finished.")

        lines = []

        while True:

            line = input()

            if line.strip() == "END":
                break

            lines.append(line)

        text = process_email("\n".join(lines))

    else:

        print("Invalid choice.")
        return

    if not text.strip():

        print("No text available.")
        return

    result = analyze_notice(text)

    print("\n===== NOTICE ANALYSIS =====")

    print(json.dumps(
        result,
        indent=4,
        ensure_ascii=False
    ))

    # Save JSON for backend integration

    with open(
        "output.json", "w", encoding="utf-8"
    ) as file:

        json.dump(
            result,
            file,
            indent=4,
            ensure_ascii=False
        )

    print("\nResult saved in output.json")


if __name__ == "__main__":
    main()