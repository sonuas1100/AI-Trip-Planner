import React from 'react'

export const SelectTraveleslist = [
    {
        id: 1,
        title: 'Just Me',
        desc: 'A solo traveler in exploration',
        icon: '👤',
        people: '1'
    },
    {
        id: 2,
        title: 'A Couple',
        desc: 'Two travelers in tandem',
        icon: '👫',
        people: '2 people'
    },
    {
        id: 3,
        title: 'Family',
        desc: 'A group of fun-loving adventurers',
        icon: '👨‍👩‍👧‍👦',
        people: '3 to 5 people'
    },
    {
        id: 4,
        title: 'Friends',
        desc: 'A bunch of thrill-seekers',
        icon: '👬',
        people: '5 to 10 people'
    }
]
function GroupSizeUi({onSelectedOption}:any) {
  return (
    <div className='grid grid-cols-4 md:grid-cols-4 gap-2 items-center mt-1'>
        {SelectTraveleslist.map((item,index)=>(
            <div key={index} className='p-3 border rounded-2xl
             bg-white hover:border-primary cursor-pointer'
             onClick={()=>onSelectedOption(item.title+":"+item.people)}
            >
                <h2>{item.icon}</h2>
                <h2>{item.title}</h2>
                </div>
              ))}
    </div>
  )
}
export default GroupSizeUi