import pdfplumber

def parse_pdf(file_path: str) -> str:
    extracted_text = ""
    try:
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                text = page.extract_text()
                if text:
                    extracted_text += text + "\n"
    except Exception as e:
        print(f"Error parsing PDF: {e}")
        return ""
    
    return extracted_text

def parse_pdf_from_bytes(file_bytes: bytes) -> str:
    import io
    extracted_text = ""
    try:
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            for page in pdf.pages:
                text = page.extract_text()
                if text:
                    extracted_text += text + "\n"
    except Exception as e:
        print(f"Error parsing PDF bytes: {e}")
        return ""
    
    return extracted_text
