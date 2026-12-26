"""Faux antivirus pour l'essai local : parle le protocole de clamd (PING, INSTREAM) ; refuse un fichier qui contient « EICAR »."""
import socketserver, struct


class Analyse(socketserver.StreamRequestHandler):
    def handle(self):
        commande = b""
        while not commande.endswith(b"\0"):
            octet = self.rfile.read(1)
            if not octet:
                return
            commande += octet
        if commande == b"zPING\0":
            self.wfile.write(b"PONG\0")
            return
        contenu = b""
        while True:
            taille = struct.unpack(">I", self.rfile.read(4))[0]
            if taille == 0:
                break
            contenu += self.rfile.read(taille)
        self.wfile.write(b"stream: Eicar FOUND\0" if b"EICAR" in contenu else b"stream: OK\0")


class Serveur(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


Serveur(("", 3310), Analyse).serve_forever()
