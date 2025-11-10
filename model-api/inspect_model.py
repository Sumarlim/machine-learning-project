import pickle

# Path to your current model that expects 4 features
model_path = 'wine-quality-model.pkl'

try:
    with open(model_path, 'rb') as f:
        loaded_model = pickle.load(f)

    print(f"Successfully loaded model from: {model_path}")

    # Check the number of features it was trained on (your error already told you this)
    if hasattr(loaded_model, 'n_features_in_'):
        print(f"This model was trained on {loaded_model.n_features_in_} features.")
    else:
        print("The attribute 'n_features_in_' is not available (perhaps an older scikit-learn version or a different type of model object).")

    # For scikit-learn versions 0.24+, if feature names were available during .fit(), they might be stored.
    if hasattr(loaded_model, 'feature_names_in_'):
        print(f"Feature names the model might have been trained with: {loaded_model.feature_names_in_}")
    else:
        print("The attribute 'feature_names_in_' (which stores feature names) is not available for this model.")
        print("This means the specific names of the 4 features are not stored directly in this model object.")

    print("\nIMPORTANT: The most reliable way to know *which* 4 features this model uses (and in what order) is to find and review the original Python script or Jupyter Notebook that was used to train and save this specific 'wine-quality-model.pkl' file.")

except FileNotFoundError:
    print(f"ERROR: The model file '{model_path}' was not found. Please make sure the path is correct.")
except Exception as e:
    print(f"An error occurred: {e}")