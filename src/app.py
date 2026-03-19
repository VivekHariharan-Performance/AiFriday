import sys
import os

# Set up the path to allow proper imports
src_dir = os.path.dirname(os.path.abspath(__file__))
backend_dir = os.path.dirname(src_dir)
sys.path.insert(0, src_dir)

from flask import Flask, send_file, send_from_directory
from flask_cors import CORS
from routes.api import api

# Get the path to the frontend build directory
project_dir = os.path.dirname(backend_dir)
frontend_build_dir = os.path.join(project_dir, 'frontend', 'build')

app = Flask(__name__, static_folder=frontend_build_dir, static_url_path='')
CORS(app)

app.register_blueprint(api, url_prefix='/api')

@app.route('/')
def serve_index():
    return send_from_directory(frontend_build_dir, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    if os.path.exists(os.path.join(frontend_build_dir, path)):
        return send_from_directory(frontend_build_dir, path)
    else:
        # Serve index.html for React Router (SPA fallback)
        return send_from_directory(frontend_build_dir, 'index.html')

if __name__ == '__main__':
    print(f"Serving frontend from: {frontend_build_dir}")
    print(f"Build directory exists: {os.path.exists(frontend_build_dir)}")
    print(f"Index.html exists: {os.path.exists(os.path.join(frontend_build_dir, 'index.html'))}")
    app.run(debug=True, port=3000, host='127.0.0.1')