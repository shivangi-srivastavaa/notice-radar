import re

def clean_text(text):

    # Remove unnecessary line breaks
    text = text.replace("\n", " ")

    # Remove unnecessary tabs
    text = text.replace("\t", " ")

    # Remove extra spaces
    text = re.sub(r'\s+', ' ', text)

    # Remove leading and trailing spaces
    text = text.strip()

    return text


if __name__ == "__main__":

    print("Enter your notice or email:")
    print("Type END on a new line when finished.")

    lines = []

    while True:
        line = input()

        if line.strip() == "END":
            break

        lines.append(line)

    original_text = "\n".join(lines)

    cleaned_text = clean_text(original_text)

    print("\n----- ORIGINAL TEXT -----")
    print(original_text)

    print("\n----- CLEANED TEXT -----")
    print(cleaned_text)

    print("\nTotal words:", len(cleaned_text.split()))