import re
from collections import Counter
from preprocessing import clean_text


def summarize_text(text, num_sentences=3):

    text = clean_text(text)

    if not text:
        return ""

    # Sentence tokenization
    sentences = re.split(r'(?<=[.!?])\s+', text)

    # Word tokenization
    words = re.findall(r'\b\w+\b', text.lower())

    # Remove stop words
    stop_words = {
        "the", "is", "a", "an", "of", "to",
        "in", "and", "for", "on", "are",
        "be", "with", "that", "this", "will",
        "it", "as", "by", "we", "you"
    }

    words = [
        word for word in words
        if word not in stop_words
    ]

    # Calculate word frequency
    frequency = Counter(words)

    scores = []

    important_words = [
        "deadline", "registration", "mandatory",
        "submit", "examination", "last date",
        "before", "fee", "must", "required"
    ]

    # Calculate sentence scores
    for index, sentence in enumerate(sentences):

        sentence_words = re.findall(
            r'\b\w+\b', sentence.lower()
        )

        score = sum(
            frequency[word] for word in sentence_words
        )

        score = score / max(len(sentence_words), 1)

        for word in important_words:
            if word in sentence.lower():
                score += 2

        scores.append((score, index))

    # Select important sentences
    ranked = sorted(scores, reverse=True)

    selected = sorted(
        index for score, index in ranked[:num_sentences]
    )

    summary = " ".join(
        sentences[index] for index in selected
    )

    return summary


# Testing the summarizer
if __name__ == "__main__":

    print("Paste your lengthy email or notice:")
    print("Type END when finished.")

    lines = []

    while True:
        line = input()

        if line.strip() == "END":
            break

        lines.append(line)

    original_text = "\n".join(lines)

    summary = summarize_text(original_text)

    print("\n----- SHORT SUMMARY -----")
    print(summary)

    print("\nOriginal word count:",
          len(original_text.split()))

    print("Summary word count:",
          len(summary.split()))