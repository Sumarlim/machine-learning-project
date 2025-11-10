# Integrating Your Jupyter Notebook Model

## Step-by-Step Integration Guide

### 1. Export Your Model from Jupyter

Add this code to the end of your Jupyter notebook:

\`\`\`python
# Replace 'model' with your actual model variable name
export_model_for_web(model)
\`\`\`

### 2. Download the Exported Files

The export will create these files:
- `wine_quality_model.pkl` - Your trained model
- `wine_quality_model.joblib` - Alternative format
- `model_metadata.json` - Model information
- `test_result.json` - Test prediction result

### 3. Set Up Your Backend

1. Create the backend directory structure:
\`\`\`
backend/
├── app.py
├── requirements.txt
├── models/          # Put your exported model files here
│   ├── wine_quality_model.pkl
│   ├── model_metadata.json
│   └── test_result.json
└── README.md
\`\`\`

2. Copy your exported model files to the `backend/models/` directory

3. Install dependencies:
\`\`\`bash
cd backend
pip install -r requirements.txt
\`\`\`

4. Run the backend:
\`\`\`bash
python app.py
\`\`\`

### 4. Test Your Integration

Test the API with curl:
\`\`\`bash
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "fixedAcidity": 7.4,
    "volatileAcidity": 0.7,
    "citricAcid": 0.0,
    "residualSugar": 1.9,
    "chlorides": 0.076,
    "freeSulfurDioxide": 11,
    "totalSulfurDioxide": 34,
    "density": 0.9978,
    "pH": 3.51,
    "sulphates": 0.56,
    "alcohol": 9.4
  }'
\`\`\`

### 5. Common Issues and Solutions

**Issue: Model not loading**
- Check that model files are in `backend/models/` directory
- Verify file permissions
- Check the logs for specific error messages

**Issue: Feature mismatch**
- Ensure your model expects the same features as the frontend sends
- Check the `model_metadata.json` for correct feature names
- Update feature names in the export code if needed

**Issue: Prediction errors**
- Verify your model works in the Jupyter notebook first
- Check that input data types match what your model expects
- Look at the test prediction results

### 6. Customizing for Your Model

If your model has different requirements:

1. **Different feature names**: Update the `feature_names` in the export code
2. **Different output format**: Modify the prediction processing in `app.py`
3. **Additional preprocessing**: Add preprocessing steps before prediction
4. **Custom confidence calculation**: Implement your own confidence logic

### 7. Model Information Endpoint

Visit `http://localhost:5000/model-info` to see:
- Model type and metadata
- Feature importance (if available)
- Model parameters
- Test prediction results
