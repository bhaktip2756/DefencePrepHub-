



from flask import Flask, render_template, request, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///lakshya.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    fullname = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)

    def __repr__(self):
        return f"<User {self.fullname}>"
    

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/register')
def register():
    return render_template('register.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/quiz')
def quiz():
    return render_template('quiz.html')

@app.route("/study_material")
def study_material():
    return render_template("studymaterial.html")

@app.route("/mathematics")
def mathematics():
    return render_template("mathematics.html")

@app.route("/english")
def english():
    return render_template("english.html")

@app.route("/gk")
def gk():
    return render_template("gk.html")

@app.route("/current_affairs")
def current_affairs():
    return render_template("current_affairs.html")

@app.route("/reasoning")
def reasoning():
    return render_template("reasoning.html") 

@app.route('/profile')
def profile():
    return render_template('profile.html')

@app.route('/leaderboard')
def leaderboard():
    return render_template('leaderboard.html')

@app.route('/fitness')
def fitness():
    return render_template('fitness.html')
 
if __name__ == '__main__':
    app.run(debug=True)