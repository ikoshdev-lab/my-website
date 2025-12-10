from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import os
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here-change-in-production'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///premium_auto.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['UPLOAD_FOLDER'] = 'static/uploads'

db = SQLAlchemy(app)

# Database Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default='user')  # admin, staff, user
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Car(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    brand = db.Column(db.String(50), nullable=False)
    model = db.Column(db.String(100), nullable=False)
    year = db.Column(db.Integer, nullable=False)
    price = db.Column(db.Float, nullable=False)
    type = db.Column(db.String(50))
    color = db.Column(db.String(50))
    engine = db.Column(db.String(50))
    power = db.Column(db.String(50))
    acceleration = db.Column(db.String(50))
    transmission = db.Column(db.String(50))
    fuel = db.Column(db.String(50))
    featured = db.Column(db.Boolean, default=False)
    images = db.Column(db.Text)  # JSON array of image paths
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    car_id = db.Column(db.Integer, db.ForeignKey('car.id'))
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    message = db.Column(db.Text)
    status = db.Column(db.String(20), default='pending')  # pending, confirmed, cancelled
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class TestDrive(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    car_id = db.Column(db.Integer, db.ForeignKey('car.id'))
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    date = db.Column(db.Date, nullable=False)
    time = db.Column(db.Time, nullable=False)
    notes = db.Column(db.Text)
    status = db.Column(db.String(20), default='pending')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Contact(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(20))
    subject = db.Column(db.String(200))
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class BlogPost(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(50))
    image = db.Column(db.String(200))
    featured = db.Column(db.Boolean, default=False)
    author_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# Routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/cars', methods=['GET'])
def get_cars():
    cars = Car.query.all()
    return jsonify([{
        'id': car.id,
        'brand': car.brand,
        'model': car.model,
        'year': car.year,
        'price': car.price,
        'type': car.type,
        'color': car.color,
        'engine': car.engine,
        'power': car.power,
        'acceleration': car.acceleration,
        'transmission': car.transmission,
        'fuel': car.fuel,
        'featured': car.featured,
        'images': car.images
    } for car in cars])

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    data = request.json
    booking = Booking(
        car_id=data.get('car_id'),
        user_id=session.get('user_id'),
        name=data['name'],
        email=data['email'],
        phone=data['phone'],
        message=data.get('message')
    )
    db.session.add(booking)
    db.session.commit()
    return jsonify({'success': True, 'id': booking.id})

@app.route('/api/testdrive', methods=['POST'])
def create_testdrive():
    data = request.json
    testdrive = TestDrive(
        car_id=data.get('car_id'),
        user_id=session.get('user_id'),
        name=data['name'],
        email=data['email'],
        phone=data['phone'],
        date=datetime.strptime(data['date'], '%Y-%m-%d').date(),
        time=datetime.strptime(data['time'], '%H:%M').time(),
        notes=data.get('notes')
    )
    db.session.add(testdrive)
    db.session.commit()
    return jsonify({'success': True, 'id': testdrive.id})

@app.route('/api/contact', methods=['POST'])
def create_contact():
    data = request.json
    contact = Contact(
        name=data['name'],
        email=data['email'],
        phone=data.get('phone'),
        subject=data.get('subject'),
        message=data['message']
    )
    db.session.add(contact)
    db.session.commit()
    return jsonify({'success': True, 'id': contact.id})

# Admin Routes
@app.route('/admin')
def admin_dashboard():
    if not session.get('is_admin'):
        return redirect(url_for('admin_login'))
    
    stats = {
        'total_cars': Car.query.count(),
        'total_bookings': Booking.query.count(),
        'pending_bookings': Booking.query.filter_by(status='pending').count(),
        'total_testdrives': TestDrive.query.count(),
        'pending_testdrives': TestDrive.query.filter_by(status='pending').count()
    }
    return render_template('admin/dashboard.html', stats=stats)

@app.route('/admin/login', methods=['GET', 'POST'])
def admin_login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        user = User.query.filter_by(username=username).first()
        
        if user and check_password_hash(user.password_hash, password) and user.role == 'admin':
            session['user_id'] = user.id
            session['is_admin'] = True
            return redirect(url_for('admin_dashboard'))
        else:
            return render_template('admin/login.html', error='Invalid credentials')
    
    return render_template('admin/login.html')

@app.route('/admin/cars')
def admin_cars():
    if not session.get('is_admin'):
        return redirect(url_for('admin_login'))
    
    cars = Car.query.all()
    return render_template('admin/cars.html', cars=cars)

@app.route('/admin/bookings')
def admin_bookings():
    if not session.get('is_admin'):
        return redirect(url_for('admin_login'))
    
    bookings = Booking.query.order_by(Booking.created_at.desc()).all()
    return render_template('admin/bookings.html', bookings=bookings)

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        
        # Create admin user if not exists
        if not User.query.filter_by(username='admin').first():
            admin = User(
                username='admin',
                email='admin@premiumauto.uz',
                password_hash=generate_password_hash('admin123'),
                role='admin'
            )
            db.session.add(admin)
            db.session.commit()
    
    app.run(debug=True)

