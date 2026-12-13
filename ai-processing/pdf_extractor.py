import fitz

def extract_text_from_pdf(pdf_path):
    document = fitz.open(pdf_path)
    text = ""

    print("Total pages:", len(document))

    for page in document:
        text += page.get_text() + "\n"

    document.close()

    if text.strip():
        print("PDF Type: Text-based PDF")
        print("Total words:", len(text.split()))
        return text

    else:
        print("PDF Type: Scanned PDF")
        return "OCR is required to extract text."


# Extract text-based PDF
print("----- TEXT BASED PDF -----")
result1 = extract_text_from_pdf("text_based.pdf")
print(result1)


# Extract scanned PDF
print("\n----- SCANNED PDF -----")
result2 = extract_text_from_pdf("scanned.pdf")
print(result2)