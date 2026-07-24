from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

DATA_FILE = "data/trips.json"


def load_trips():
    if not os.path.exists(DATA_FILE):
        return []

    with open(DATA_FILE, "r") as file:
        return json.load(file)


def save_trips(trips):
    with open(DATA_FILE, "w") as file:
        json.dump(trips, file, indent=4)


@app.route("/")
def home():
    return render_template("index.html")


# Get All Trips
@app.route("/trips", methods=["GET"])
def get_trips():
    return jsonify(load_trips())


# Add Trip
@app.route("/trips", methods=["POST"])
def add_trip():

    trips = load_trips()

    data = request.json

    new_trip = {
        "id": len(trips) + 1,
        "destination": data["destination"],
        "start_date": data["start_date"],
        "end_date": data["end_date"],
        "budget": data["budget"],
        "transport": data["transport"],
        "status": data["status"],
        "notes": data["notes"]
    }

    trips.append(new_trip)

    save_trips(trips)

    return jsonify({
        "message": "Trip Added Successfully"
    }), 201
@app.route("/trips/<int:id>", methods=["DELETE"])
def delete_trip(id):

    trips = load_trips()

    trips = [trip for trip in trips if trip["id"] != id]

    save_trips(trips)

    return jsonify({
        "message": "Trip Deleted Successfully"
    })
@app.route("/trips/<int:id>", methods=["PUT"])
def update_trip(id):

    trips = load_trips()
    data = request.json

    for trip in trips:
        if trip["id"] == id:
            trip["destination"] = data["destination"]
            trip["start_date"] = data["start_date"]
            trip["end_date"] = data["end_date"]
            trip["budget"] = data["budget"]
            trip["transport"] = data["transport"]
            trip["status"] = data["status"]
            trip["notes"] = data["notes"]

            save_trips(trips)

            return jsonify({
                "message":"Trip Updated Successfully"
            })

    return jsonify({
        "message":"Trip Not Found"
    }),404
if __name__ == "__main__":
    app.run(debug=True)