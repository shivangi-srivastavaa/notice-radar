import boto3
import fitz

# Connect to AWS Textract
textract = boto3.client("textract", region_name="ap-south-1")

def extract_scanned_pdf(pdf_path):

    extracted_text = ""

    with fitz.open(pdf_path) as document:

        print("Total pages:", len(document))

        for page in document:

            # Convert PDF page into an image
            image = page.get_pixmap(dpi=200)
            image_bytes = image.tobytes("png")

            # Extract text using AWS Textract
            response = textract.detect_document_text(
                Document={"Bytes": image_bytes}
            )

            # Collect extracted text
            for block in response["Blocks"]:
                if block["BlockType"] == "LINE":
                    extracted_text += block["Text"] + "\n"

    return extracted_text


print("----- SCANNED PDF CONTENT -----")

result = extract_scanned_pdf("scanned.pdf")

print(result)

print("Total words:", len(result.split()))