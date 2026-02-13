from flask import Flask, request, jsonify
from flask_cors import CORS
port= "5000"
url="localhost"

app = Flask(__name__)
CORS(app)



@app.route("/")
def hello_world():
    return "<p>Hello world!<p>"

@app.route("/refresh")
def hello_users():
    return "<p>data obtained<p>"

@app.route("/process", methods= ["POST"])
def process_data():
    data = request.get_json
    if not data: 
        return jsonify({"error": "No body in message"}), 404
    data.get('name','Starnger')

    response = {
        "status": "ok",
        "message": "Todo bien"
    }
    return jsonify(response),200


"Algo que recibe informacion l aprocesa y o la regresa o l aguarda"

