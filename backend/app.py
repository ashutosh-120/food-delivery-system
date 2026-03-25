from flask import Flask, jsonify, request
from flask_cors import CORS
import uuid

app = Flask(__name__)
# Enable CORS for the Vite frontend domain
CORS(app)

# --- MOCK DATA ---

restaurants_db = [
    {
        "id": 1,
        "title": "Burger King",
        "category": "American • Burgers",
        "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
        "rating": 4.8,
        "price": 299.00,
        "deliveryTime": "15-25 min",
        "phone": "+91 98765 43210",
        "address": "123 Food Street, Mumbai"
    },
    {
        "id": 2,
        "title": "Pizza Hut",
        "category": "Italian • Pizza",
        "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800",
        "rating": 4.5,
        "price": 499.00,
        "deliveryTime": "25-35 min",
        "phone": "+91 87654 32109",
        "address": "45 Pizza Avenue, Delhi"
    },
    {
        "id": 3,
        "title": "Sushi Time",
        "category": "Japanese • Sushi",
        "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800",
        "rating": 4.9,
        "price": 699.00,
        "deliveryTime": "30-45 min",
        "phone": "+91 76543 21098",
        "address": "78 Sakura Lane, Bangalore"
    },
    {
        "id": 4,
        "title": "Vegan Haven",
        "category": "Healthy • Vegan",
        "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
        "rating": 4.7,
        "price": 349.00,
        "deliveryTime": "20-30 min",
        "phone": "+91 65432 10987",
        "address": "12 Green Road, Pune"
    }
]

menu_db = [
    { "id": 101, "title": "Classic Cheeseburger", "category": "Burger", "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800", "rating": 4.8, "price": 199.00, "deliveryTime": "15-20 min" },
    { "id": 102, "title": "Double Bacon Burger", "category": "Burger", "image": "https://images.unsplash.com/photo-1594212202810-b971a815a519?auto=format&fit=crop&q=80&w=800", "rating": 4.9, "price": 349.00, "deliveryTime": "15-25 min" },
    { "id": 201, "title": "Margherita Pizza", "category": "Pizza", "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800", "rating": 4.7, "price": 399.00, "deliveryTime": "25-35 min" },
    { "id": 202, "title": "Pepperoni Paradise", "category": "Pizza", "image": "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", "rating": 4.8, "price": 449.00, "deliveryTime": "25-30 min" },
    { "id": 301, "title": "Spicy Tuna Roll", "category": "Sushi", "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800", "rating": 4.9, "price": 299.00, "deliveryTime": "30-40 min" },
    { "id": 302, "title": "Dragon Roll Menu", "category": "Sushi", "image": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800", "rating": 4.6, "price": 399.00, "deliveryTime": "25-45 min" },
    { "id": 401, "title": "Chocolate Lava Cake", "category": "Desserts", "image": "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800", "rating": 4.9, "price": 149.00, "deliveryTime": "10-20 min" }
]

orders_db = []
users_db = []

# --- API ROUTES ---

@app.route('/api/restaurants', methods=['GET'])
def get_restaurants():
    return jsonify({"restaurants": restaurants_db})

@app.route('/api/menu', methods=['GET'])
def get_menu():
    category = request.args.get('category', 'All')
    if category == 'All':
        return jsonify({"items": menu_db})
    filtered = [item for item in menu_db if item['category'] == category]
    return jsonify({"items": filtered})

@app.route('/api/checkout', methods=['POST'])
def handle_checkout():
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400
        
    order = {
        "id": len(orders_db) + 1,
        "customer": data.get('customer', {}),
        "items": data.get('items', []),
        "total": data.get('total', 0)
    }
    orders_db.append(order)
    
    customer_name = order['customer'].get('name', 'Guest')
    print(f"\n--- NEW ORDER RECEIVED ---")
    print(f"Order ID: {order['id']}")
    print(f"Customer: {customer_name}")
    print(f"Total Amount: ₹{order['total']}")
    print("--------------------------\n")
    
    return jsonify({"message": "Order placed successfully", "order_id": order['id']}), 201

# --- AUTH ROUTES ---

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    if not name or not email or not password:
        return jsonify({"error": "Missing fields"}), 400

    if any(u['email'] == email for u in users_db):
        return jsonify({"error": "User already exists"}), 409

    new_user = {
        "id": str(uuid.uuid4()),
        "name": name,
        "email": email,
        "password": password
    }
    users_db.append(new_user)
    
    return jsonify({
        "message": "User registered successfully", 
        "user": {"id": new_user["id"], "name": new_user["name"], "email": new_user["email"]},
        "token": f"mock-token-{new_user['id']}"
    }), 201


@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    user = next((u for u in users_db if u['email'] == email and u['password'] == password), None)
    
    if not user:
        return jsonify({"error": "Invalid email or password"}), 401

    return jsonify({
        "message": "Login successful",
        "user": {"id": user["id"], "name": user["name"], "email": user["email"]},
        "token": f"mock-token-{user['id']}"
    }), 200


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
