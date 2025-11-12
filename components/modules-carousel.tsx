"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const modules = [
  {
    id: 1,
    title: "EDA Module",
    description:
      "Exploratory Data Analysis made simple. Visualize your data distribution, identify patterns, and detect anomalies with interactive charts and statistical summaries. Perfect for understanding your dataset before model training.",
    image: "/exploratory-data-analysis-dashboard-with-charts-an.jpg",
    features: ["Interactive visualizations", "Statistical summaries", "Anomaly detection", "Data quality reports"],
  },
  {
    id: 2,
    title: "Experimentation Configuration",
    description:
      "Set up and manage your ML experiments with an intuitive interface. Configure hyperparameters, select models, and define evaluation metrics without writing a single line of code.",
    image: "/config_param_600h.png",
    features: ["Visual hyperparameter tuning", "Model selection", "Custom metrics", "Experiment tracking"],
  },
  {
    id: 3,
    title: "Results Visualization",
    description:
      "Compare model performance across multiple experiments. Interactive dashboards help you identify the best performing models and understand their behavior through comprehensive metrics and visualizations.",
    image: "/results-1200w.png",
    features: ["Performance comparison", "Interactive dashboards", "Custom visualizations", "Export reports"],
  },
  {
    id: 4,
    title: "Explainability",
    description:
      "Understand how your models make decisions. Generate feature importance plots, SHAP values, and interpretable visualizations that help you trust and debug your AI models.",
    image: "/ai-model-explainability-interface-with-shap-values.jpg",
    features: ["Feature importance", "SHAP values", "Decision trees", "Model insights"],
  },
  {
    id: 5,
    title: "Generative Module",
    description:
      "Experiment with generative AI models seamlessly. Generate text, images, and other content while visualizing the generation process and fine-tuning parameters in real-time.",
    image: "/generative-ai-interface-with-text-and-image-genera.jpg",
    features: ["Multi-modal generation", "Real-time preview", "Parameter control", "Prompt engineering"],
  },
]

export function ModulesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? modules.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === modules.length - 1 ? 0 : prevIndex + 1))
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const currentModule = modules[currentIndex]

  return (
    <section id="showcase" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Explore the <span className="text-cyan-400">Modules</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Discover the powerful modules that make DashAI the ultimate platform for AI experimentation
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Main carousel content */}
          <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-400/20 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image side */}
              <div className="relative h-[400px] md:h-[600px] bg-gradient-to-br from-cyan-500/5 to-orange-500/5 overflow-hidden">
                <img
                  src={currentModule.image || "/placeholder.svg"}
                  alt={currentModule.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Content side */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-block px-4 py-1 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-cyan-400 text-sm font-medium mb-4 w-fit">
                  Module {currentModule.id} of {modules.length}
                </div>

                <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">{currentModule.title}</h3>

                <p className="text-gray-300 text-lg mb-6 leading-relaxed">{currentModule.description}</p>

                <div className="space-y-3 mb-8">
                  {currentModule.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span className="text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Navigation buttons */}
                <div className="flex items-center gap-4">
                  <Button
                    onClick={goToPrevious}
                    variant="outline"
                    size="icon"
                    className="border-cyan-400/30 bg-cyan-400/5 hover:bg-cyan-400/10 text-cyan-400 rounded-full h-12 w-12"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </Button>

                  <Button
                    onClick={goToNext}
                    variant="outline"
                    size="icon"
                    className="border-cyan-400/30 bg-cyan-400/5 hover:bg-cyan-400/10 text-cyan-400 rounded-full h-12 w-12"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </Button>

                  <div className="ml-auto text-sm text-gray-500">Use arrow keys to navigate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {modules.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-8 bg-cyan-400" : "w-2 bg-gray-600 hover:bg-gray-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Keyboard navigation hint */}
          <div className="text-center mt-8 text-sm text-gray-500">
            <span className="inline-flex items-center gap-2">
              <kbd className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-gray-400">←</kbd>
              <kbd className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-gray-400">→</kbd>
              Navigate modules
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
