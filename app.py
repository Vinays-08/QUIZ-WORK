from flask import Flask, render_template, jsonify
import json

app = Flask(__name__)

# Load questions from a JSON file
def load_questions():
    with open('questions.json') as f:
        return json.load(f)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/questions')
def get_questions():
    return jsonify(load_questions())

if __name__ == '__main__':
    app.run(debug=True)