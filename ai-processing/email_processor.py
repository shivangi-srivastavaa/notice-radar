from preprocessing import clean_text

def process_email(email_text):
    cleaned_email = clean_text(email_text)
    return cleaned_email