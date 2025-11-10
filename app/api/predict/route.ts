import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const wineParams = await request.json()

    // Use the BACKEND_URL environment variable
    const flaskPredictUrl = process.env.PYTHON_API_URL || 'http://localhost:5000/predict'; 

    const response = await fetch(flaskPredictUrl, { // Use flaskPredictUrl directly
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(wineParams),
    });

  if (!response.ok) {
      // Try to get more details from the Flask API's response if it's an error
      let errorDetails = `Failed to get prediction from model API: ${response.status} ${response.statusText}`;
      try {
        const errorData = await response.json();
        errorDetails += ` - ${JSON.stringify(errorData)}`;
      } catch (e) {
        // Could not parse error response as JSON
      }
      throw new Error(errorDetails);
    }

    const prediction = await response.json();
    return NextResponse.json(prediction);

  } catch (error) {
    console.error("Error in Next.js API route /api/predict:", error); // Log the full error in Next.js console
    return NextResponse.json(
      {
        error: "Failed to process prediction via Next.js API route",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
