from flask import Flask, render_template, request, jsonify
import pickle
import os
import numpy as np
import pandas as pd

app = Flask(__name__)

# Load the pre-trained model
model_path = os.path.join('model', 'predictor.pickle')
with open(model_path, 'rb') as f:
    model = pickle.load(f)

# Define the expected feature names based on the model
FEATURE_NAMES = [
    'Ram', 'Weight', 'Touchscreen', 'IPS', 
    'Company_Acer', 'Company_Apple', 'Company_Asus', 'Company_Dell', 'Company_HP', 
    'Company_Lenovo', 'Company_MSI', 'Company_Other', 'Company_Toshiba',
    'TypeName_2 in 1 Convertible', 'TypeName_Gaming', 'TypeName_Netbook', 
    'TypeName_Notebook', 'TypeName_Ultrabook', 'TypeName_Workstation',
    'OpSys_Linux', 'OpSys_Mac', 'OpSys_Other', 'OpSys_Windows',
    'cpu_name_AMD', 'cpu_name_Intel Core i3', 'cpu_name_Intel Core i5', 
    'cpu_name_Intel Core i7', 'cpu_name_Other',
    'gpu_name_AMD', 'gpu_name_Intel', 'gpu_name_Nvidia'
]

def create_feature_vector(data):
    """
    Create a feature vector that matches the model's expected input format.
    The model expects one-hot encoded categorical variables.
    """
    # Initialize feature vector with zeros
    features = np.zeros(len(FEATURE_NAMES))
    
    # Set numerical features
    features[0] = float(data['Ram'])  # Ram
    features[1] = float(data['Weight'])  # Weight
    features[2] = 1 if data['Touchscreen'] else 0  # Touchscreen
    features[3] = 1 if data['IPS'] else 0  # IPS
    
    # Set Company one-hot encoding
    company = data['Company']
    if company == 'Acer':
        features[4] = 1
    elif company == 'Apple':
        features[5] = 1
    elif company == 'Asus':
        features[6] = 1
    elif company == 'Dell':
        features[7] = 1
    elif company == 'HP':
        features[8] = 1
    elif company == 'Lenovo':
        features[9] = 1
    elif company == 'MSI':
        features[10] = 1
    elif company == 'Toshiba':
        features[12] = 1
    else:  # Other companies
        features[11] = 1
    
    # Set TypeName one-hot encoding
    type_name = data['TypeName']
    if type_name == '2 in 1 Convertible':
        features[13] = 1
    elif type_name == 'Gaming':
        features[14] = 1
    elif type_name == 'Netbook':
        features[15] = 1
    elif type_name == 'Notebook':
        features[16] = 1
    elif type_name == 'Ultrabook':
        features[17] = 1
    elif type_name == 'Workstation':
        features[18] = 1
    
    # Set OpSys one-hot encoding
    op_sys = data['OpSys']
    if op_sys == 'Linux':
        features[19] = 1
    elif op_sys == 'Mac':
        features[20] = 1
    elif op_sys == 'Windows':
        features[22] = 1
    else:  # Other OS
        features[21] = 1
    
    # Set CPU one-hot encoding
    cpu = data['Cpu']
    if 'AMD' in cpu:
        features[23] = 1
    elif 'Intel Core i3' in cpu:
        features[24] = 1
    elif 'Intel Core i5' in cpu:
        features[25] = 1
    elif 'Intel Core i7' in cpu:
        features[26] = 1
    else:  # Other CPU
        features[27] = 1
    
    # Set GPU one-hot encoding
    gpu = data['Gpu']
    if 'AMD' in gpu:
        features[28] = 1
    elif 'Intel' in gpu:
        features[29] = 1
    elif 'Nvidia' in gpu or 'NVIDIA' in gpu:
        features[30] = 1
    
    return features

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get form data
        data = request.get_json()
        
        # Create feature vector
        features = create_feature_vector(data)
        
        # Make prediction
        prediction = model.predict([features])[0]
        
        # Format the prediction as currency
        formatted_price = f"${prediction:,.2f}"
        
        return jsonify({
            'success': True,
            'prediction': formatted_price,
            'raw_prediction': float(prediction)
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
