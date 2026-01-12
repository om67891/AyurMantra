import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QuestionStep from '../components/questionnaire/QuestionStep'

const Questionnaire = ({ onComplete, onSkip, prakritiStatus }) => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [answers, setAnswers] = useState({})
  
  // All 15 questions as per NAMAYUSH guidelines
  const questions = [
    // Vata Questions (1-5)
    {
      id: 1,
      question: "My body frame is:",
      dosha: "Vata",
      options: [
        { value: "vata", text: "Thin and light", description: "Slender build, light bones" },
        { value: "balanced", text: "Medium", description: "Average build, neither too light nor too heavy" },
        { value: "kapha", text: "Broad and heavy", description: "Large frame, solid build" }
      ]
    },
    {
      id: 2,
      question: "My appetite is:",
      dosha: "Vata",
      options: [
        { value: "vata", text: "Irregular", description: "Hunger comes and goes, inconsistent" },
        { value: "balanced", text: "Moderate", description: "Regular hunger at meal times" },
        { value: "pitta", text: "Very strong and regular", description: "Strong hunger, can't skip meals" }
      ]
    },
    {
      id: 3,
      question: "My skin is usually:",
      dosha: "Vata",
      options: [
        { value: "vata", text: "Dry and rough", description: "Often feels dry, may crack" },
        { value: "balanced", text: "Normal", description: "Neither too dry nor too oily" },
        { value: "kapha", text: "Oily and smooth", description: "Naturally moist, smooth texture" }
      ]
    },
    {
      id: 4,
      question: "My sleep pattern is:",
      dosha: "Vata",
      options: [
        { value: "vata", text: "Light and disturbed", description: "Wake up easily, light sleeper" },
        { value: "balanced", text: "Moderate", description: "Generally good sleep" },
        { value: "kapha", text: "Deep and prolonged", description: "Heavy sleeper, need more sleep" }
      ]
    },
    {
      id: 5,
      question: "My nature is:",
      dosha: "Vata",
      options: [
        { value: "vata", text: "Very active and restless", description: "Always on the move, energetic" },
        { value: "balanced", text: "Balanced", description: "Moderate activity levels" },
        { value: "kapha", text: "Calm and slow", description: "Relaxed, take things slowly" }
      ]
    },
    // Pitta Questions (6-10)
    {
      id: 6,
      question: "My body temperature is generally:",
      dosha: "Pitta",
      options: [
        { value: "vata", text: "Lower than others", description: "Often feel cold" },
        { value: "balanced", text: "Normal", description: "Comfortable in normal temperatures" },
        { value: "pitta", text: "Higher than others", description: "Often feel warm, sweat easily" }
      ]
    },
    {
      id: 7,
      question: "I feel hungry:",
      dosha: "Pitta",
      options: [
        { value: "vata", text: "At irregular times", description: "Hunger varies throughout the day" },
        { value: "pitta", text: "At fixed times", description: "Regular meal schedule" },
        { value: "pitta_strong", text: "Very frequently", description: "Need to eat often" }
      ]
    },
    {
      id: 8,
      question: "My tolerance to heat is:",
      dosha: "Pitta",
      options: [
        { value: "vata", text: "Poor", description: "Dislike heat, prefer cooler weather" },
        { value: "balanced", text: "Moderate", description: "Can tolerate normal heat" },
        { value: "pitta", text: "Good", description: "Enjoy warm weather, handle heat well" }
      ]
    },
    {
      id: 9,
      question: "My digestion is:",
      dosha: "Pitta",
      options: [
        { value: "vata", text: "Variable", description: "Sometimes strong, sometimes weak" },
        { value: "balanced", text: "Moderate", description: "Generally good digestion" },
        { value: "pitta", text: "Strong and fast", description: "Digest food quickly and efficiently" }
      ]
    },
    {
      id: 10,
      question: "When stressed, I tend to:",
      dosha: "Pitta",
      options: [
        { value: "vata", text: "Feel anxious", description: "Worry, become nervous" },
        { value: "balanced", text: "Stay composed", description: "Handle stress calmly" },
        { value: "pitta", text: "Get irritated or angry", description: "Easily frustrated, short-tempered" }
      ]
    },
    // Kapha Questions (11-15)
    {
      id: 11,
      question: "My body build is:",
      dosha: "Kapha",
      options: [
        { value: "vata", text: "Lean", description: "Naturally thin, find it hard to gain weight" },
        { value: "balanced", text: "Medium", description: "Average build" },
        { value: "kapha", text: "Well-built and sturdy", description: "Solid build, gain muscle easily" }
      ]
    },
    {
      id: 12,
      question: "I gain weight:",
      dosha: "Kapha",
      options: [
        { value: "vata", text: "With difficulty", description: "Hard to put on weight" },
        { value: "balanced", text: "Moderately", description: "Average tendency to gain weight" },
        { value: "kapha", text: "Easily", description: "Gain weight quickly, hard to lose" }
      ]
    },
    {
      id: 13,
      question: "My energy levels are:",
      dosha: "Kapha",
      options: [
        { value: "vata", text: "Variable", description: "Energy comes in bursts" },
        { value: "balanced", text: "Moderate", description: "Steady energy throughout the day" },
        { value: "kapha", text: "Stable and sustained", description: "Consistent energy, slow to tire" }
      ]
    },
    {
      id: 14,
      question: "My sleep duration is:",
      dosha: "Kapha",
      options: [
        { value: "vata", text: "Less than 6 hours", description: "Need less sleep to feel rested" },
        { value: "balanced", text: "6–8 hours", description: "Average sleep needs" },
        { value: "kapha", text: "More than 8 hours", description: "Need more sleep to feel rested" }
      ]
    },
    {
      id: 15,
      question: "My overall pace of life is:",
      dosha: "Kapha",
      options: [
        { value: "vata", text: "Fast", description: "Quick to act, always busy" },
        { value: "balanced", text: "Balanced", description: "Moderate pace" },
        { value: "kapha", text: "Slow and steady", description: "Take time, methodical approach" }
      ]
    }
  ]

  const currentQuestion = questions[currentStep - 1]
  const selectedValue = answers[currentQuestion.id]

  const handleSelect = (value) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }))
  }

  const handleNext = () => {
    if (currentStep < questions.length) {
      setCurrentStep(prev => prev + 1)
    } else {
      // Calculate prakriti based on answers (simplified mock calculation)
      const counts = { vata: 0, pitta: 0, kapha: 0, balanced: 0 }
      
      Object.values(answers).forEach(answer => {
        if (counts[answer] !== undefined) {
          counts[answer]++
        }
      })

      // Determine prakriti (simplified logic for demo)
      let prakritiResult = "Vata-Pitta"
      if (counts.kapha > counts.vata && counts.kapha > counts.pitta) {
        prakritiResult = "Kapha"
      } else if (counts.pitta > counts.vata && counts.pitta > counts.kapha) {
        prakritiResult = "Pitta"
      } else if (counts.vata > counts.pitta && counts.vata > counts.kapha) {
        prakritiResult = "Vata"
      } else if (counts.kapha === counts.pitta && counts.kapha > counts.vata) {
        prakritiResult = "Kapha-Pitta"
      } else if (counts.vata === counts.pitta && counts.vata > counts.kapha) {
        prakritiResult = "Vata-Pitta"
      }

      onComplete(prakritiResult)
      navigate('/dashboard')
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSkipQuestionnaire = () => {
    if (window.confirm("Are you sure you want to skip the Prakriti assessment? You can complete it later from the dashboard.")) {
      onSkip()
      navigate('/dashboard')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 via-amber-500 to-green-500 mx-auto mb-4 flex items-center justify-center">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Prakriti Assessment</h1>
          <p className="text-gray-600 mt-3">Questions adapted from NAMAYUSH / Desh ka Prakriti Parikshan (Ministry of AYUSH)</p>
        </div>

        {/* Skip button for first question only */}
        {currentStep === 1 && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-700">This assessment helps personalize your Ayurvedic experience</span>
              </div>
              <button
                onClick={handleSkipQuestionnaire}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium"
              >
                Skip for now
              </button>
            </div>
          </div>
        )}

        {/* Question step */}
        <QuestionStep
          question={currentQuestion.question}
          options={currentQuestion.options}
          currentStep={currentStep}
          totalSteps={questions.length}
          selectedValue={selectedValue}
          onSelect={handleSelect}
          onNext={handleNext}
          onBack={handleBack}
          doshaType={currentQuestion.dosha}
        />

        {/* Information footer */}
        <div className="mt-10 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-blue-600 font-semibold mb-1">Vata Questions</div>
              <div className="text-sm text-gray-600">Air + Ether principles</div>
            </div>
            <div className="p-4 bg-amber-50 rounded-lg">
              <div className="text-amber-600 font-semibold mb-1">Pitta Questions</div>
              <div className="text-sm text-gray-600">Fire + Water principles</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-green-600 font-semibold mb-1">Kapha Questions</div>
              <div className="text-sm text-gray-600">Earth + Water principles</div>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-6">
            Your responses are used to determine your Ayurvedic constitution (Prakriti). 
            This assessment is based on traditional Ayurvedic principles and NAMAYUSH guidelines.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Questionnaire