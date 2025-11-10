import Link from "next/link"
import { ArrowRight, GlassWater, Info } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Home() {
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
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-burgundy-50 via-white to-gold-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Wine Quality Detection
                  </h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                    Analyze your wine's chemical properties to predict its quality. Our advanced algorithm helps you
                    understand what makes a great wine.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/analyze">
                    <Button size="lg" className="bg-burgundy-700 hover:bg-burgundy-800 text-white shadow-lg">
                      Start Analysis
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-burgundy-700 text-burgundy-700 hover:bg-burgundy-50"
                    >
                      Learn More
                      <Info className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last">
                <img
                  alt="Wine bottles and glasses"
                  className="aspect-video object-cover w-full"
                  src="/AdobeStock_791180394_e089621f-6b1a-41ed-abd3-c1477ba88e2a.jpg"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">How It Works</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Our wine quality detection system uses chemical analysis to predict wine quality scores.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-burgundy-100 to-gold-100">
                  <span className="font-bold text-burgundy-700">1</span>
                </div>
                <h3 className="text-xl font-bold">Input Parameters</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Enter your wine's chemical properties like acidity, pH, alcohol content, and more.
                </p>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-burgundy-100 to-gold-100">
                  <span className="font-bold text-burgundy-700">2</span>
                </div>
                <h3 className="text-xl font-bold">Analysis</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Our algorithm processes the data and compares it with thousands of wine samples.
                </p>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-burgundy-100 to-gold-100">
                  <span className="font-bold text-burgundy-700">3</span>
                </div>
                <h3 className="text-xl font-bold">Quality Score</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Receive a detailed quality score and recommendations for improvement.
                </p>
              </div>
            </div>
          </div>
        </section>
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
