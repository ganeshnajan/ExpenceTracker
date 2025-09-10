import React from 'react'
import { LuDownload } from 'react-icons/lu'
import TransactionInfoCard from '../Cards/TransactionInfoCard'
import moment from 'moment'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPath'
import toast from 'react-hot-toast'

const IncomeList = ({ transactions, onDelete }) => {

    //handle download income details 
    const handleDownloadIncomeDetails = async () => { 
      console.log("hii")
      try {
        const response = await axiosInstance.get(
          API_PATHS.INCOME.DOWNLOAD_INCOME,
          {
            responseType: "blob", // Important for downloading binary data
          }
        );
  
        // Create a URL for the blob (Excel file)
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
  
        // Set the download link and trigger the download
        link.href = url;
        link.setAttribute("download", "income_details.xlsx");
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.log("Error downloading income details:", error);
        toast.error("Failed to download income details.");
      }
    }

  return (
    <div className='card'>
      <div className='flex items-center justify-between'>
        <h5 className='text-lg'>Income Sources</h5>
        <button className='card-btn' onClick={handleDownloadIncomeDetails}>
          <LuDownload className='text-base' /> Download
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2'>
        { transactions?.length > 0 ? (
          transactions?.map((income) => (
            <TransactionInfoCard
            key={income._id}
            title={income.source}  // ✅ correct title
            icon={income.icon}     // ✅ give icon separately
            date={moment(income.date).format("Do MMM YYYY")}
            amount={income.amount}
            type="income"
            onDelete={() => onDelete(income._id)}
          />
          
          ))
        ) : (
          <p className='text-center text-gray-500 py-5'>No income records found.</p>
        )}
      </div>
    </div>
  )
}

export default IncomeList
