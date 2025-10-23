from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
app = Flask(__name__)
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///inventory.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
# Models
class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(200))
    # One-to-Many relationship to products
    products = db.relationship('Product', backref='category', lazy=True)
class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    price = db.Column(db.Float, nullable=False)
    stock = db.Column(db.Integer, nullable=False)
    # Foreign key to category
    category_id = db.Column(db.Integer, db.ForeignKey('category.id'), nullable=False)
# Routes for Category Management
@app.route('/categories', methods=['GET'])
def list_categories():
    categories = Category.query.all()
    return jsonify([{"id": cat.id, "name": cat.name, "description": cat.description} for cat in categories])
@app.route('/categories/add', methods=['POST'])
def add_category():
    data = request.json
    new_category = Category(name=data['name'], description=data['description'])
    db.session.add(new_category)
    db.session.commit()
    return jsonify({"message": "Category added"}), 201
@app.route('/categories/update/<int:id>', methods=['PUT'])
def update_category(id):
    data = request.json
    category = Category.query.get(id)
    if category:
        category.name = data.get('name', category.name)
        category.description = data.get('description', category.description)
        db.session.commit()
        return jsonify({"message": "Category updated"})
    return jsonify({"message": "Category not found"}), 404
@app.route('/categories/delete/<int:id>', methods=['DELETE'])
def delete_category(id):
    category = Category.query.get(id)
    if category:
        db.session.delete(category)
        db.session.commit()
        return jsonify({"message": "Category deleted"})
    return jsonify({"message": "Category not found"}), 404
# Routes for Product Management
@app.route('/products', methods=['GET'])
def list_products():
    products = Product.query.all()
    return jsonify([{"id": prod.id, "name": prod.name, "price": prod.price, "stock": prod.stock, "category": prod.category.name} for prod in products])
@app.route('/products/add', methods=['POST'])
def add_product():
    data = request.json
    category = Category.query.get(data['category_id'])
    if category:
        new_product = Product(name=data['name'], price=data['price'], stock=data['stock'], category_id=data['category_id'])
        db.session.add(new_product)
        db.session.commit()
        return jsonify({"message": "Product added"}), 201
    return jsonify({"message": "Category does not exist"}), 400
@app.route('/products/update/<int:id>', methods=['PUT'])
def update_product(id):
    data = request.json
    product = Product.query.get(id)
    if product:
        product.name = data.get('name', product.name)
        product.price = data.get('price', product.price)
        product.stock = data.get('stock', product.stock)
        product.category_id = data.get('category_id', product.category_id)
        db.session.commit()
        return jsonify({"message": "Product updated"})
    return jsonify({"message": "Product not found"}), 404
@app.route('/products/delete/<int:id>', methods=['DELETE'])
def delete_product(id):
    product = Product.query.get(id)
    if product:
        db.session.delete(product)
        db.session.commit()
        return jsonify({"message": "Product deleted"})
    return jsonify({"message": "Product not found"}), 404
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)