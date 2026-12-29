import os
import connexion
from flask import jsonify
from flask_sqlalchemy import SQLAlchemy
from connexion.exceptions import ProblemException
web_app = connexion.App(__name__, specification_dir='./openapi_specs')
SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(web_app.app.root_path, 'database/database.db')
web_app.app.config['SQLALCHEMY_DATABASE_URI'] = SQLALCHEMY_DATABASE_URI
web_app.app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
web_app.app.config['SECRET_KEY'] = os.environ['SECRET_KEY']
db = SQLAlchemy(web_app.app)

def custom_problem_handler(error):
    response = jsonify({'status': 'fail', 'message': getattr(error, 'detail', 'An error occurred')})
    response.status_code = error.status
    return response
web_app.add_error_handler(ProblemException, custom_problem_handler)
web_app.add_api('openapi3.yml')
