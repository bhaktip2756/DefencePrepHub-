#!/usr/bin/env python3
"""
DefencePrepHub - Local Tactical Development Server
Runs an HTTP server and opens DefencePrepHub in your default web browser.
"""
import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        # Clean logging
        sys.stderr.write(f"[Tactical Server] {self.address_string()} - {format%args}\n")

def run():
    os.chdir(DIRECTORY)
    server_address = ("", PORT)
    try:
        with socketserver.TCPServer(server_address, Handler) as httpd:
            url = f"http://localhost:{PORT}"
            print("=" * 60)
            print(f"⚔️  DEFENCE PREP HUB - MISSION CONTROL READY")
            print(f"🌐  Serving at: {url}")
            print(f"📁  Directory: {DIRECTORY}")
            print("=" * 60)
            print("Press Ctrl+C to terminate the local server.\n")
            
            # Open in default browser
            webbrowser.open(url)
            httpd.serve_forever()
    except OSError:
        # If port 8080 is occupied, try 8081
        alt_port = 8081
        with socketserver.TCPServer(("", alt_port), Handler) as httpd:
            url = f"http://localhost:{alt_port}"
            print(f"⚔️ Port {PORT} busy. Serving at {url}")
            webbrowser.open(url)
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n[Tactical Server] Mission ended. Server stopped.")

if __name__ == "__main__":
    run()
