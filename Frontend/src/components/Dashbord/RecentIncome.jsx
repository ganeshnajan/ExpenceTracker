import moment from 'moment'
import React from 'react'
import { LuArrowRight } from 'react-icons/lu'
import TransactionInfoCard from '../Cards/TransactionInfoCard'

const RecentIncome = ({ transactions, onSeeMore }) => {
  return (
    <div className='card transition-transform duration-200 hover:scale-[1.05] hover:shadow-md hover:bg-gray-50 rounded-lg'>
      <div className='flex items-center justify-between'>
        <h5 className='text-lg'>Income</h5>
        <button className='card-btn' onClick={onSeeMore}>
          See All <LuArrowRight className='text-base' />
        </button>
      </div>

      <div className='mt-6'>
        {transactions?.slice(0, 5)?.map((item) => (
          <TransactionInfoCard
            key={item?._id}
            title={item?.source}
            icon={item?.icon}
            date={moment(item?.date).format("Do MMM YYYY")}
            amount={item?.amount}
            type="income"
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  )
}

export default RecentIncome
