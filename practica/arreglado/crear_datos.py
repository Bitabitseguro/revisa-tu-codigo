"""Borra la base de practica y la llena con tres usuarios: name1, name2 y admin."""
import config
import app  # noqa: F401  (carga las direcciones y los modelos)
from models.user_model import User

with config.web_app.app.app_context():
    config.db.drop_all()
    config.db.create_all()
    User.init_db_users()
print("Listo: name1 (clave pass1), name2 (clave pass2) y admin (clave pass1)")
