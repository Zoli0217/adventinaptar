import { useState } from "react"
import type { AdventType } from "../App"

const Cards = (props: AdventType) => {
  const [fliped, setFliped] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const openCard = () => {
    if (today >= props.unlockDate)
    {
      setFliped(true)
    }else {
      alert("Még nem nyithatod ki!")
    }
  }
  return (
      <div className="flipCard" onClick={()=> openCard()}>
        <div className="flipCardInner" style={{transform: `rotateY(${fliped ? 180 : 0}deg)`}}>
          <div className="flipCardFront">
            <h1>{props.day}</h1>
          </div>
          <div className="flipCardBack">
            <h2>{props.content}</h2>
          </div>
        </div>
      </div>
    
      
    
    
  )
}

export default Cards