import React from 'react'
import { MapPin, Calendar, Lightbulb, DollarSign } from 'lucide-react'

const suggestions = [
  {
    title: 'Beach Destination',
    icon: <MapPin className='w-5 h-5' />
  },
  {
    title: 'Mountain Adventure',
    icon: <Calendar className='w-5 h-5' />
  },
  {
    title: 'City Exploration',
    icon: <Lightbulb className='w-5 h-5' />
  },
  {
    title: 'Budget Travel',
    icon: <DollarSign className='w-5 h-5' />
  }
]

function EmptyBoxState({ onSelectOption }: any) {
  return (
    <div className='mt-7'>
        <h2 className='font-bold text-3xl text-center'>Start Planning new <strong className='text-primary'>Trip</strong> using AI</h2>
        <p className='text-center text-gray-400 mt-2'> Discover personalized travel itineraries,find the best destinations, and plan  your dream vacation effortlessly with the power of AI. let our smart assistant do the hard work while you enjoy the journey.</p>
   
         <div className='flex gap-5 mt-7'>
          {suggestions.map((suggestions,index) =>(
          <div key={index} 
          onClick={()=>onSelectOption(suggestions.title)}
          className='flex items-center gap-2 border 
          rounded-xl p-3 cursor-pointer hover:border-primary hover:text-primary'>
             {suggestions.icon}
            <h2 className='text-lg'>{suggestions.title}</h2>
        </div>
           ))}
      </div>
    
    </div>
  )
}

export default EmptyBoxState
