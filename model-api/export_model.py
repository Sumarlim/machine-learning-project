# Run this in Google Colab to export your trained model
import pickle
from google.colab import files

# Assuming 'model' is your trained model variable
# Replace this with your actual model
# model = ...

# Save the model to a file
with open('wine_model.pkl', 'wb') as f:
    pickle.dump(model, f)

# Download the file to your computer
files.download('wine_model.pkl')
