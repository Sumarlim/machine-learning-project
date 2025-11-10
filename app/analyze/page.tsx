"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, GlassWater } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/hooks/use-toast"

export default function AnalyzePage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [wineParams, setWineParams] = useState({
    fixedAcidity: 7.4,
    volatileAcidity: 0.7,
    citricAcid: 0.0,
    residualSugar: 1.9,
    chlorides: 0.076,
    freeSulfurDioxide: 11,
    totalSulfurDioxide: 34,
    density: 0.9978,
    pH: 3.51,
    sulphates: 0.56,
    alcohol: 9.4,
  })
  const [result, setResult] = useState<null | { quality: number; confidence: number }>(null)

  const handleChange = (name: string, value: number) => {
    setWineParams((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setWineParams((prev) => ({
      ...prev,
      [name]: Number.parseFloat(value) || 0,
    }))
  } 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Call our API route that connects to the ML model
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(wineParams),
      })

      if (!response.ok) {
        throw new Error("Failed to get prediction")
      }

      const data = await response.json()
      setResult(data)

      toast({
        title: "Analysis Complete",
        description: `Your wine quality score is ${data.quality}/10`,
      })
    } catch (error) {
      console.error("Error predicting wine quality:", error)
      toast({
        title: "Error",
        description: "Failed to analyze wine quality. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  // Rest of the component remains the same
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-gradient-to-r from-burgundy-900 to-burgundy-800 text-white">
        <Link className="flex items-center gap-2 font-semibold" href="/">
          <GlassWater className="h-6 w-6 text-gold-400" />
          <span>Wine Quality Detection</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-gold-300 transition-colors" href="/">
            Home
          </Link>
          <Link className="text-sm font-medium hover:text-gold-300 transition-colors" href="/analyze">
            Analyze
          </Link>
          <Link className="text-sm font-medium hover:text-gold-300 transition-colors" href="/about">
            About
          </Link>
        </nav>
      </header>
      <main className="flex-1 py-12 bg-gradient-to-br from-burgundy-50 via-white to-gold-50 min-h-screen">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex-1">
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Wine Analysis</h1>
                <p className="text-gray-500 dark:text-gray-400">
                  Enter your wine's chemical properties to predict its quality score.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fixedAcidity">Fixed Acidity (g/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="fixedAcidity"
                        min={4}
                        max={15}
                        step={0.1}
                        value={[wineParams.fixedAcidity]}
                        onValueChange={(value) => handleChange("fixedAcidity", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="fixedAcidity"
                        value={wineParams.fixedAcidity}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.1}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="volatileAcidity">Volatile Acidity (g/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="volatileAcidity"
                        min={0.1}
                        max={1.2}
                        step={0.01}
                        value={[wineParams.volatileAcidity]}
                        onValueChange={(value) => handleChange("volatileAcidity", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="volatileAcidity"
                        value={wineParams.volatileAcidity}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.01}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="citricAcid">Citric Acid (g/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="citricAcid"
                        min={0}
                        max={1}
                        step={0.01}
                        value={[wineParams.citricAcid]}
                        onValueChange={(value) => handleChange("citricAcid", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="citricAcid"
                        value={wineParams.citricAcid}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.01}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="residualSugar">Residual Sugar (g/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="residualSugar"
                        min={0.9}
                        max={15}
                        step={0.1}
                        value={[wineParams.residualSugar]}
                        onValueChange={(value) => handleChange("residualSugar", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="residualSugar"
                        value={wineParams.residualSugar}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.1}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="chlorides">Chlorides (g/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="chlorides"
                        min={0.01}
                        max={0.2}
                        step={0.001}
                        value={[wineParams.chlorides]}
                        onValueChange={(value) => handleChange("chlorides", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="chlorides"
                        value={wineParams.chlorides}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.001}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="freeSulfurDioxide">Free Sulfur Dioxide (mg/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="freeSulfurDioxide"
                        min={1}
                        max={100}
                        step={1}
                        value={[wineParams.freeSulfurDioxide]}
                        onValueChange={(value) => handleChange("freeSulfurDioxide", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="freeSulfurDioxide"
                        value={wineParams.freeSulfurDioxide}
                        onChange={handleInputChange}
                        className="w-20"
                        step={1}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="totalSulfurDioxide">Total Sulfur Dioxide (mg/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="totalSulfurDioxide"
                        min={6}
                        max={200}
                        step={1}
                        value={[wineParams.totalSulfurDioxide]}
                        onValueChange={(value) => handleChange("totalSulfurDioxide", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="totalSulfurDioxide"
                        value={wineParams.totalSulfurDioxide}
                        onChange={handleInputChange}
                        className="w-20"
                        step={1}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="density">Density (g/cm³)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="density"
                        min={0.99}
                        max={1.01}
                        step={0.0001}
                        value={[wineParams.density]}
                        onValueChange={(value) => handleChange("density", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="density"
                        value={wineParams.density}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.0001}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pH">pH</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="pH"
                        min={2.8}
                        max={4}
                        step={0.01}
                        value={[wineParams.pH]}
                        onValueChange={(value) => handleChange("pH", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="pH"
                        value={wineParams.pH}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.01}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sulphates">Sulphates (g/L)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="sulphates"
                        min={0.3}
                        max={2}
                        step={0.01}
                        value={[wineParams.sulphates]}
                        onValueChange={(value) => handleChange("sulphates", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="sulphates"
                        value={wineParams.sulphates}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.01}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="alcohol">Alcohol (% vol.)</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        id="alcohol"
                        min={8}
                        max={15}
                        step={0.1}
                        value={[wineParams.alcohol]}
                        onValueChange={(value) => handleChange("alcohol", value[0])}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        name="alcohol"
                        value={wineParams.alcohol}
                        onChange={handleInputChange}
                        className="w-20"
                        step={0.1}
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-burgundy-700 to-burgundy-800 hover:from-burgundy-800 hover:to-burgundy-900 text-white shadow-lg"
                  disabled={loading}
                >
                  {loading ? "Analyzing..." : "Analyze Wine Quality"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>

            <div className="md:w-1/3">
              {result ? (
                <Card>
                  <CardHeader>
                    <CardTitle>Analysis Results</CardTitle>
                    <CardDescription>Based on the provided parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center rounded-full p-4 bg-gradient-to-br from-burgundy-100 to-gold-100 shadow-lg">
                        <span className="text-4xl font-bold bg-gradient-to-r from-burgundy-700 to-burgundy-800 bg-clip-text text-transparent">
                          {result.quality}
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold">Quality Score</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">out of 10</p>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Confidence</span>
                        <span className="text-sm font-medium">{result.confidence.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-gradient-to-r from-burgundy-600 to-gold-500 h-2.5 rounded-full transition-all duration-500"
                          style={{ width: `${result.confidence}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium">Quality Assessment</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {result.quality >= 7
                          ? "This wine shows excellent quality characteristics. The balance of acidity, alcohol, and other compounds suggests a superior product."
                          : result.quality >= 5
                            ? "This wine shows average quality characteristics. Some parameters could be improved to enhance the overall quality."
                            : "This wine shows below average quality characteristics. Several parameters need adjustment to improve the quality."}
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full" onClick={() => setResult(null)}>
                      Analyze Another Wine
                    </Button>
                  </CardFooter>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Wine Parameters Guide</CardTitle>
                    <CardDescription>Understanding the key factors</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div>
                      <h3 className="font-medium">Fixed Acidity</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        Most acids involved with wine or fixed or nonvolatile (do not evaporate readily).
                      </p>
                    </div>
                    <div>
                      <h3 className="font-medium">Volatile Acidity</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        The amount of acetic acid in wine, which at too high of levels can lead to an unpleasant,
                        vinegar taste.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-medium">Citric Acid</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        Found in small quantities, citric acid can add 'freshness' and flavor to wines.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-medium">Alcohol</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        The percent alcohol content of the wine. Higher alcohol content often correlates with higher
                        quality.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full border-t bg-burgundy-900 text-gold-100 px-4 md:px-6">
        <p className="text-xs">© 2024 Wine Quality Detection. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:text-gold-300 transition-colors" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:text-gold-300 transition-colors" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  )
}
