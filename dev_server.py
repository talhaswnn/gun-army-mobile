import http.server
import os
import socket
import socketserver

PORT = 8765
DIRECTORY = os.path.dirname(os.path.abspath(__file__))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        path = (self.path or "").split("?", 1)[0]
        if path.startswith("/assets/"):
            self.send_header("Cache-Control", "public, max-age=600")
        else:
            self.send_header("Cache-Control", "no-cache, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        super().end_headers()

    def do_GET(self):
        if self.path == "/favicon.ico":
            self.send_response(204)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if self.path in ("/ref/arcade", "/ref/arcade.jpg"):
            ref_path = r"C:\Users\ubiar\.gemini\antigravity\brain\8e76e5b8-dfc9-4b46-b71b-66ff25cf8332\.user_uploaded\media_1796214553230_522d7f82.jpg"
            if self.path == "/ref/arcade.jpg" and os.path.isfile(ref_path):
                with open(ref_path, "rb") as f:
                    data = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "image/jpeg")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return
            html = (
                "<!doctype html><html lang='tr'><head><meta charset='utf-8'>"
                "<title>Arcade Vektor Referans</title>"
                "<style>html,body{margin:0;height:100%;background:#111418;display:flex;align-items:center;justify-content:center;}"
                "img{max-height:98vh;max-width:98vw;object-fit:contain;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.6);}</style>"
                "</head><body><img src='/ref/arcade.jpg' alt='Arcade Vektor Referans'></body></html>"
            ).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(html)))
            self.end_headers()
            self.wfile.write(html)
            return
        super().do_GET()

    def log_message(self, format, *args):
        pass


class ReusableTCPServerV6(socketserver.ThreadingTCPServer):
    address_family = socket.AF_INET6
    allow_reuse_address = True
    daemon_threads = True

    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


class ReusableTCPServerV4(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    try:
        httpd = ReusableTCPServerV6(("::", PORT), NoCacheHandler)
    except OSError:
        httpd = ReusableTCPServerV4(("", PORT), NoCacheHandler)
    with httpd:
        print(f"Serving Gun Army Defense (HTTP/1.1) on http://localhost:{PORT}")
        httpd.serve_forever()
