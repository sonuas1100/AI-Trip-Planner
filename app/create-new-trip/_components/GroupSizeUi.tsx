import { title } from 'process'
import React from 'react'
export const SelectTraveleslist = [
    {
        id: 1,
        title:'Just Me',
        desc:'A solo traveles in exploration',
        icon:'👤',
        people:'1'
    }
    {
        id: 2,
        title:'A Couple',
        desc:'Two traveles in tandem',
        icon:'👫',
        people:'2 people'
    }
    {
        id: 3,
        title:'Family',
        desc:'A group of fun loving adventurers',
        icon:'👨‍👩‍👧‍👦',
        people:'3 to 5 people'
    }
    {   
        id: 4,
        title:'Friends',
        desc:'A bunch of thrill-seekes',
        icon:'👬'
        people:'5 to 10 people',

    }
]
function GroupSizeUi() {
  return (
    <div>
        {SelectTraveleslist.map((item,index)=>(
            <div>
                <h2>{item.icon}</h2>
                <h2>{item.title}</h2>
                </div>
              ))}
    </div>
  )
}
export default GroupSizeUi