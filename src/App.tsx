import React, { useEffect, useState } from 'react'
import Card from './components/Card'

export type AdventType = {
  day: number,
  unlockDate: string,
  content: string
}

const App = () => {

  const [days, setDays] = useState<AdventType[]>([])

  useEffect(() => {
    fetch("advent.json")
    .then(res => res.json())
    .then(data => setDays(data.days))
  }, [])
  return (
    <div className='wrapper'>
      {days.map(day => <Card {...day}/>)}
    </div>
  )
}

export default App