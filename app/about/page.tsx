import Link from "next/link"
import { ArrowRight, GlassWater } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function AboutPage() {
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
      <main className="flex-1 py-12 bg-gradient-to-br from-burgundy-50 via-white to-gold-50">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-12">
            <div>
              <h1 className="text-3xl font-bold mb-4">About Wine Quality Detection</h1>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Our wine quality detection system uses advanced algorithms to analyze the chemical properties of wine
                and predict its quality score.
              </p>
              <div className="aspect-video overflow-hidden rounded-xl">
                <img
                  alt="Vineyard landscape"
                  className="aspect-video object-cover w-full"
                  src="/placeholder.svg?height=720&width=1280"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">The Science Behind Wine Quality</h2>
              <p className="text-gray-500 dark:text-gray-400">
                Wine quality is determined by a complex interplay of chemical compounds. Our system analyzes key
                parameters that have been proven to correlate with wine quality through extensive research.
              </p>
              <p className="text-gray-500 dark:text-gray-400">
                The algorithm is based on data from thousands of wine samples that have been rated by wine experts. By
                analyzing the patterns in this data, we can predict how a new wine would be rated based on its chemical
                composition.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Key Parameters</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="font-bold">Fixed Acidity</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Most acids involved with wine are fixed or nonvolatile (do not evaporate readily). Primary fixed
                    acids found in wine are tartaric, malic, citric, and succinic.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Volatile Acidity</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    The amount of acetic acid in wine, which at too high of levels can lead to an unpleasant, vinegar
                    taste. It's produced by bacteria during fermentation.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Citric Acid</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Found in small quantities, citric acid can add 'freshness' and flavor to wines. It's a weak organic
                    acid naturally found in citrus fruits.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Residual Sugar</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    The amount of sugar remaining after fermentation stops. It's rare to find wines with less than 1
                    gram/liter and wines with greater than 45 grams/liter are considered sweet.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Chlorides</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    The amount of salt in the wine. High levels can give a salty taste, while the right amount
                    contributes to the wine's character.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Sulfur Dioxide</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Acts as an antimicrobial and antioxidant. Free SO2 prevents microbial growth and oxidation, while
                    bound SO2 is the portion that has already reacted.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Density</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    The density of wine is close to that of water depending on the alcohol and sugar content. It affects
                    the body and mouthfeel of the wine.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">pH</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Describes how acidic or basic a wine is on a scale from 0 (very acidic) to 14 (very basic). Most
                    wines are between 3-4 on the pH scale.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Sulphates</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    A wine additive which can contribute to sulfur dioxide gas (S02) levels, which acts as an
                    antimicrobial and antioxidant.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold">Alcohol</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    The percent alcohol content of the wine. Higher alcohol content often correlates with higher quality
                    in red wines.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">How to Use the System</h2>
              <p className="text-gray-500 dark:text-gray-400">
                To use our wine quality detection system, simply input the chemical parameters of your wine on the
                Analysis page. If you don't have access to laboratory equipment, you can use our system to experiment
                with different parameters and learn how they affect wine quality.
              </p>
              <div className="flex justify-center">
                <Link href="/analyze">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-burgundy-700 to-burgundy-800 hover:from-burgundy-800 hover:to-burgundy-900 text-white shadow-lg"
                  >
                    Start Analysis
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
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
