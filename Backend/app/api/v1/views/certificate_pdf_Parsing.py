import PyPDF2
from app.api.v1.views import app_views
from flask import jsonify, request, abort


def extract_fields_from_text(text):
    """Extract expected certificate fields from PDF text."""
    lines = text.split('\n')
    data = {}
    for line in lines:
        if line.startswith('Name:'):
            data['name'] = line[6:].strip()
        elif line.startswith('Email:'):
            data['email'] = line[7:].strip()
        elif line.startswith('School id:'):
            data['school_id'] = line[10:].strip()
        elif line.startswith('School :'):
            data['school'] = line[8:].strip()
        elif line.startswith('School major:'):
            data['school_major'] = line[14:].strip()
        elif line.startswith('School department:'):
            data['school_department'] = line[18:].strip()
        elif line.startswith('School location:'):
            data['school_location'] = line[16:].strip()
    return data


def parse_pdf_stream(file_stream):
    """Parse first page text from uploaded PDF stream."""
    # Prefer modern API; fallback for older PyPDF2 versions.
    try:
        reader = PyPDF2.PdfReader(file_stream)
        page = reader.pages[0]
        text = page.extract_text() or ""
    except Exception:
        file_stream.seek(0)
        reader = PyPDF2.PdfFileReader(file_stream)
        page = reader.getPage(0)
        text = page.extractText() or ""
    return extract_fields_from_text(text)


@app_views.route('/pdf-data', methods=['POST'], strict_slashes=False)
def pdf_data():
    """
    Retrieve data from a PDF document.
    Supports:
    1) multipart/form-data with file field "file"
    2) JSON body with remote "pdfURL" (legacy)
    """
    uploaded_file = request.files.get("file")
    if uploaded_file:
        if uploaded_file.filename == "":
            abort(400, description="No file selected")
        try:
            data = parse_pdf_stream(uploaded_file.stream)
            return jsonify(data)
        except Exception as e:
            return jsonify({'error': str(e)}), 400

    # Legacy JSON URL flow (kept for compatibility)
    data = request.get_json(silent=True) or {}
    pdf_url = data.get("pdfURL")
    if not pdf_url:
        abort(400, description="Missing file or pdfURL")

    abort(400, description="Remote pdfURL uploads are disabled. Upload file directly.")
