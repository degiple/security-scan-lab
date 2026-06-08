# Intentionally vulnerable sample (Python) for CodeQL test corpus.
# DO NOT deploy.
import sqlite3
import subprocess
from flask import Flask, request

app = Flask(__name__)


@app.route('/run')
def run():
    cmd = request.args.get('cmd')
    # py/command-line-injection
    return subprocess.check_output(cmd, shell=True)


@app.route('/q')
def query():
    name = request.args.get('name')
    con = sqlite3.connect('app.db')
    # py/sql-injection
    rows = con.execute("SELECT * FROM users WHERE name = '%s'" % name).fetchall()
    return str(rows)


if __name__ == '__main__':
    app.run()
