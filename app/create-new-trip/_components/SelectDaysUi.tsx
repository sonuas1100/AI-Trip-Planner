import React from 'react'

export const SelectDaysList = [
  { id: 1, day: '1 Day', value: '1' },
  { id: 2, day: '2 Days', value: '2' },
  { id: 3, day: '3 Days', value: '3' },
  { id: 4, day: '4 Days', value: '4' },
  { id: 5, day: '5 Days', value: '5' },
  { id: 6, day: '6 Days', value: '6' },
  { id: 7, day: '7 Days', value: '7' },
  { id: 8, day: '1 Week+', value: '7+' },
]

function SelectDaysUi({ onSelectedOption }: any) {
  return (
    <div>
      <div className='grid grid-cols-4 md:grid-cols-4 gap-2 items-center mt-1'>
        {SelectDaysList.map((item, index) => (
          <div
            key={index}
            className='p-3 border rounded-2xl bg-white hover:border-primary cursor-pointer flex flex-col items-center text-center'
            onClick={() => onSelectedOption(item.day)}
          >
            <h2 className='text-lg font-semibold'>{item.day}</h2>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SelectDaysUi
