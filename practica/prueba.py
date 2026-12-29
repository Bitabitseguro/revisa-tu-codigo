"""Hace los mismos ataques a una de las dos copias de practica. Uso: python prueba.py con-fallas | python prueba.py arreglado"""
import os, sys, time
carpeta = sys.argv[1].strip("/\\."); esperado = {"con-fallas": "falla", "arreglado": "sana"}[carpeta]; os.environ.setdefault("SECRET_KEY", os.urandom(32).hex()); sys.path.insert(0, carpeta)
import jwt, config, app
from config import db
from models.user_model import User
A = config.web_app.app; c = A.test_client()
with A.app_context(): db.drop_all(); db.create_all(); User.init_db_users()
entra = lambda u, p: c.post("/users/v1/login", json=dict(username=u, password=p))
def carne(u, p): return {"Authorization": "Bearer " + entra(u, p).get_json(force=True)["auth_token"]}
yo = carne("name1", "pass1"); R = {}
R["1 inyeccion SQL"] = c.get("/users/v1/nadie' OR '1'='1").status_code == 200
c.post("/users/v1/register", json=dict(username="malo", password="x", email="m@m.co", admin=True))
R["2 registrarse admin"] = c.get("/me", headers=carne("malo", "x")).get_json(force=True)["data"]["admin"]
with A.app_context(): libro = User.query.filter_by(username="name2").first().books[0].book_title
R["3 libro ajeno"] = "secret" in c.get("/books/v1/" + libro, headers=yo).get_json(force=True)
c.put("/users/v1/name2/password", json=dict(password="robada"), headers=yo)
R["4 clave ajena"] = "auth_token" in entra("name2", "robada").get_json(force=True)
R["5 pagina de pruebas"] = c.get("/users/v1/_debug").status_code == 200
falso = jwt.encode({"sub": "admin", "exp": time.time() + 60}, "random", algorithm="HS256")
R["6 carne falso"] = c.get("/me", headers={"Authorization": "Bearer " + falso}).status_code == 200
R["7 delata usuarios"] = entra("pepito", "x").data != entra("name1", "x").data
t = time.time(); r = c.put("/users/v1/name1/email", json=dict(email="a" * 26), headers=yo); seg = time.time() - t
R["9 correo largo traba"] = seg > .5
for i in range(20): entra("name1", f"no{i}")
R["8 sin freno"] = entra("name1", "otra").status_code != 429
R["extra: borrar la base"] = c.get("/createdb").status_code == 200
R["extra: modo programador"] = "debug=True" in open(carpeta + "/app.py").read()
# lo normal tiene que seguir andando
with A.app_context(): mio = User.query.filter_by(username="name1").first().books[0].book_title
bien = {"buscar": c.get("/users/v1/name1").status_code == 200, "mi libro": "secret" in c.get("/books/v1/" + mio, headers=yo).get_json(force=True),
        "correo bueno": c.put("/users/v1/name1/email", json=dict(email="ana.perez@mail.com"), headers=yo).status_code == 204,
        "mi clave": c.put("/users/v1/name1/password", json=dict(password="nueva"), headers=yo).status_code == 204}
with A.app_context(): print("clave guardada:", User.query.filter_by(username="admin").first().password[:24])
for k in sorted(R): print(k, "->", "ENTRA" if R[k] else "frenado")
print("uso normal:", bien, "| correo", round(seg, 3), "s")
assert all(bien.values()) and all(v == (esperado == "falla") for v in R.values()), "algo no salio como se esperaba"
print("TODO COMO SE ESPERABA:", esperado)
