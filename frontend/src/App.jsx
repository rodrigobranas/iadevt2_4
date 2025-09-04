import { useEffect, useState } from 'react'
import PlanComparison from './components/plans/PlanComparison'

function App() {
  const [apiStatus, setApiStatus] = useState('checking')
  const [showPlans, setShowPlans] = useState(true)

  useEffect(() => {
    const checkApiStatus = async () => {
      try {
        const response = await fetch('http://localhost:3001/health')
        if (response.ok) {
          setApiStatus('online')
        } else {
          setApiStatus('offline')
        }
      } catch (error) {
        setApiStatus('offline')
      }
    }

    checkApiStatus()
    const interval = setInterval(checkApiStatus, 5000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = () => {
    switch (apiStatus) {
      case 'online':
        return 'bg-green-500'
      case 'offline':
        return 'bg-red-500'
      case 'checking':
        return 'bg-yellow-500'
      default:
        return 'bg-gray-500'
    }
  }

  if (showPlans) {
    return <PlanComparison />
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative">
      <h1 className="text-6xl font-bold text-foreground">
        IA para Devs
      </h1>
      
      <button
        onClick={() => setShowPlans(true)}
        className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
      >
        Compare AI Tool Plans
      </button>
      
      <div className="absolute bottom-8 flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full backdrop-blur-sm">
        <div className={`w-3 h-3 rounded-full ${getStatusColor()} animate-pulse`}></div>
        <span className="text-sm text-muted-foreground font-medium">API Status</span>
      </div>
    </div>
  )
}

export default App