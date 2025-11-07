import sys
try:
    import PyPDF2
    with open("uploads/Présentation de l' entreprise_.pdf", 'rb') as f:
        reader = PyPDF2.PdfReader(f)
        text = ''
        for page in reader.pages:
            text += page.extract_text() + '\n'
        print(text)
except ImportError:
    print('PyPDF2 not installed - installing...')
    import subprocess
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'PyPDF2'])
    print('Please run the script again')
except Exception as e:
    print(f'Error: {e}')
    sys.exit(1)
