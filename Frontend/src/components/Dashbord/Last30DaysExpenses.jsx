import React, { useEffect, useState } from 'react'
import { prepareExpenseBarChartData } from '../../utils/helper'
import CustomBarChart from '../Charts/CustomBarChart'

const Last30DaysExpenses = ({ data }) => {
  const [chartData, setChartData] = useState([
    {
      amount: 1205,
      category: 'rent',
    },
  ])

  useEffect(() => {
    const result = prepareExpenseBarChartData(data)
    setChartData(result)

    return () => {}
  }, [data])

  return (
    <div className='card col-span-1 transition-transform duration-200 hover:scale-[1.05] hover:shadow-md hover:bg-gray-50 rounded-lg'>
      <div className='flex items-center justify-between'>
        <h5 className='text-lg'>Last 30 Days Expenses</h5>
      </div>

      <CustomBarChart data={chartData} />
    </div>
  )
}

export default Last30DaysExpenses
