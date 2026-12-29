from flask import Response

def basic():
    return Response('{"message": "Books API"}', 200, mimetype='application/json')
