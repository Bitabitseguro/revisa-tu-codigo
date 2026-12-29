from config import web_app
import os
alive = int(os.getenv('tokentimetolive', 3600))
port = int(os.getenv('port', 5050))
if __name__ == '__main__':
    web_app.run(host='127.0.0.1', port=port, debug=True)
