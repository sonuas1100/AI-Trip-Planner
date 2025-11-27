import { title } from 'process'
import React from 'react'
export const SelectTraveleslist = [
    {
        id: 1,
        title:'Just Me',
        desc:'A solo traveles in exploration',
        icon:'👤',
        people:'1'
    },
    {
        id: 2,
        title:'A Couple',
        desc:'Two traveles in tandem',
        icon:'👫',
        people:'2 people'
    },
    {
        id: 3,
        title:'Family',
        desc:'A group of fun loving adventurers',
        icon:'👨‍👩‍👧‍👦',
        people:'3 to 5 people'
    },
    {   
        id: 4,
        title:'Friends',
        desc:'A bunch of thrill-seekes',
        icon:'👬',
        people:'5 to 10 people',

    }
]
function GroupSizeUi({ onSelectOption }: { onSelectOption: (option: string) => void }) {
  return (
    <div className='mt-4'>
        <h2 className='font-bold text-lg mb-2'>Who is going?</h2>
        {SelectTraveleslist.map((item,index)=>(
            <div key={index} onClick={() => onSelectOption(item.title)} className='flex items-center gap-4 p-3 border rounded-lg mb-2 cursor-pointer hover:border-primary hover:shadow-md'>
                <h2 className='text-2xl'>{item.icon}</h2>
                <div>
                    <h2 className='font-bold'>{item.title}</h2>
                    <p className='text-sm text-gray-500'>{item.desc}</p>
                </div>
            </div>
              ))}
    </div>
  )
}

export default GroupSizeUi