import React from 'react'
import { LuDownload } from 'react-icons/lu'
import TransactionInfoCard from '../Cards/TransactionInfoCard'
import moment from 'moment'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPath'
import toast from 'react-hot-toast'
const ExpenceList =({transactions,onDelete}) =>{

  const downloadExcelData= async () => {


 try {

    console.log("hii")
    const response = await axiosInstance.get(
      API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
      {
        responseType: "blob", // Important for downloading binary data
      }
    );

    // create a URL for the blob
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", "expense_details.xlsx");
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.log("Error downloading expense details:", error);
    toast.error("Failed to download expense details.");
  }
  }

  return (
    <div className='card'>
    <div className='flex items-center justify-between'>
      <h5 className='text-lg'>All Expenses</h5>
      <button 
      
      className='card-btn'
      onClick={downloadExcelData}
      >
        <LuDownload className='text-base' /> Download
      </button>
    </div>

    <div className='grid grid-cols-1 md:grid-cols-2'>
      { transactions?.length > 0 ? (
        transactions?.map((expence) => (
          <TransactionInfoCard
          key={expence._id}
          title={expence.category}  // ✅ correct title
          icon={expence.icon}     // ✅ give icon separately
          date={moment(expence.date).format("Do MMM YYYY")}
          amount={expence.amount}
          type="expense"
          onDelete={() => onDelete(expence._id)}
        />
        
        ))
      ) : (
        <p className='text-center text-gray-500 py-5'>No income records found.</p>
      )}
    </div>
  </div>
  )
}

export default ExpenceList
