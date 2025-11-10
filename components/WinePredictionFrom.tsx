import React, { useState, FormEvent } from 'react';

// Define the structure of your input features
// These should match the keys you expect in the Python backend
interface WineFeatures {
    fixed_acidity: string;
    volatile_acidity: string;
    citric_acid: string;
    residual_sugar: string;
    chlorides: string;
    free_sulfur_dioxide: string;
    total_sulfur_dioxide: string;
    density: string;
    pH: string;
    sulphates: string;
    alcohol: string;
    // Add any other features your model needs
}

// Initial state for the form
const initialFeatures: WineFeatures = {
    fixed_acidity: '',
    volatile_acidity: '',
    citric_acid: '',
    residual_sugar: '',
    chlorides: '',
    free_sulfur_dioxide: '',
    total_sulfur_dioxide: '',
    density: '',
    pH: '',
    sulphates: '',
    alcohol: '',
};

// Define the expected feature names and their display labels
// This helps in dynamically creating form fields
const featureFields: Array<{ name: keyof WineFeatures; label: string; placeholder?: string }> = [
    { name: 'fixed_acidity', label: 'Fixed Acidity', placeholder: 'e.g., 7.4' },
    { name: 'volatile_acidity', label: 'Volatile Acidity', placeholder: 'e.g., 0.70' },
    { name: 'citric_acid', label: 'Citric Acid', placeholder: 'e.g., 0.00' },
    { name: 'residual_sugar', label: 'Residual Sugar', placeholder: 'e.g., 1.9' },
    { name: 'chlorides', label: 'Chlorides', placeholder: 'e.g., 0.076' },
    { name: 'free_sulfur_dioxide', label: 'Free Sulfur Dioxide', placeholder: 'e.g., 11' },
    { name: 'total_sulfur_dioxide', label: 'Total Sulfur Dioxide', placeholder: 'e.g., 34' },
    { name: 'density', label: 'Density', placeholder: 'e.g., 0.9978' },
    { name: 'pH', label: 'pH', placeholder: 'e.g., 3.51' },
    { name: 'sulphates', label: 'Sulphates', placeholder: 'e.g., 0.56' },
    { name: 'alcohol', label: 'Alcohol', placeholder: 'e.g., 9.4' },
];


const WinePredictionForm: React.FC = () => {
    const [features, setFeatures] = useState<WineFeatures>(initialFeatures);
    const [prediction, setPrediction] = useState<string | number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFeatures(prevFeatures => ({
            ...prevFeatures,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setPrediction(null);

        // Convert string inputs to numbers where appropriate for the backend
        // The backend also does this, but it's good practice to ensure types
        const featuresAsNumbers: { [key: string]: number } = {};
        let inputError = false;
        for (const key in features) {
            const value = parseFloat((features as any)[key]);
            if (isNaN(value)) {
                setError(`Invalid input for ${key}. Please enter a number.`);
                inputError = true;
                break;
            }
            featuresAsNumbers[key] = value;
        }

        if (inputError) {
            setIsLoading(false);
            return;
        }

        try {
            // Replace with your backend URL if it's different
            const response = await fetch('http://127.0.0.1:5000/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(featuresAsNumbers),
            });

            setIsLoading(false);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setPrediction(result.prediction);

        } catch (err: any) {
            setIsLoading(false);
            setError(err.message || 'Failed to get prediction.');
            console.error("Prediction error:", err);
        }
    };

    return (
        <div>
            <h2>Wine Quality Prediction</h2>
            <form onSubmit={handleSubmit}>
                {featureFields.map(field => (
                    <div key={field.name} style={{ marginBottom: '10px' }}>
                        <label htmlFor={field.name} style={{ marginRight: '10px', display: 'inline-block', width: '180px' }}>
                            {field.label}:
                        </label>
                        <input
                            type="text" // Use text to allow decimal input easily, validation happens on submit
                            id={field.name}
                            name={field.name}
                            value={features[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder || ''}
                            required
                            style={{ padding: '5px' }}
                        />
                    </div>
                ))}
                <button type="submit" disabled={isLoading} style={{ padding: '10px 15px', marginTop: '10px' }}>
                    {isLoading ? 'Predicting...' : 'Predict Quality'}
                </button>
            </form>

            {prediction !== null && (
                <div style={{ marginTop: '20px', padding: '10px', border: '1px solid green' }}>
                    <h3>Prediction Result:</h3>
                    <p>{typeof prediction === 'number' ? prediction.toFixed(2) : prediction}</p>
                    {/* You might want to map numeric predictions to labels, e.g.,
                        if (prediction === 1) return <p>Quality: Good</p>;
                        else return <p>Quality: Bad</p>;
                    */}
                </div>
            )}

            {error && (
                <div style={{ marginTop: '20px', padding: '10px', border: '1px solid red', color: 'red' }}>
                    <h3>Error:</h3>
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};

export default WinePredictionForm;