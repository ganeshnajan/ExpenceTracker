import React, { useEffect, useState } from 'react'
import { useUserAuth } from '../../hooks/useUserAuth';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { API_PATHS } from '../../utils/apiPath';
import axiosInstance from '../../utils/axiosInstance';
import ExpenseOverview from '../../components/Expense/ExpenseOverview';
import Modal from '../../components/Modal';
import AddExpenseFrom from '../../components/Expense/AddExpenseFrom';
import toast from 'react-hot-toast'
import ExpenceList from '../../components/Expense/ExpenceList';
import DeleteAlert from '../../components/DeleteAlert';
const Expence =() => {
  useUserAuth();

  const [expenseData , setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({show:false, data:null});
  const [openAddExpenseModal , setOpenAddExpenseModal] =useState(false)


        //Get All Expemse Details
     const fetchExpenseDetails = async () =>{
      if(loading) return;

      setLoading(true);

      try {
          const response = await axiosInstance.get(`${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`);
          if(response.data){
              setExpenseData(response.data);
          }
      }
      catch (error) {
          console.log("someting went wrong. Please try again", error)
      }
      finally{
          setLoading(false);
      }
   };


   // Handle Add Expense
   const handleAddExpense = async (expense) => {
    const { category, amount, date, icon } = expense;
  
    // validation checks
    if (!category.trim()) {
      toast.error("Category is required.");
      return;
    }
  
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Amount should be a valid number and greater than 0");
      return;
    }
  
    if (!date) {
      toast.error("Date is required!");
      return;
    }
  
    try {
      const response = await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        category,
        amount,
        date,
        icon,
      });
  
      // Close modal
      setOpenAddExpenseModal(false);
  
      // Show success toast
      toast.success("Expense added successfully");
  
      // Fetch updated expense list
      fetchExpenseDetails();
    } catch (error) {
      console.error("Error adding expense:", error.response?.data?.message || error.message);
      toast.error("Failed to add expense. Please try again.");
    }
  };

  const deleteExpnse = async (id) => {
    try {
        await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));

        toast.success("Expense details deleted successfully");

        // Close the delete modal
        setOpenDeleteAlert({ show: false, data: null });

        // Refresh the expense list
        fetchExpenseDetails();
    } catch (error) {
        console.error(error.response?.data?.message || error.message)
    }
}






useEffect(() =>{
fetchExpenseDetails();
},[])

  return (
      <DashboardLayout activeMenu="Expense">
      <div className='my-5 max-auto'> 

    <div className='grid grid-cols-1 gap-6'>

      <div className=''>
        <ExpenseOverview
        transactions={expenseData}
        onExpenseIncome={()=> setOpenAddExpenseModal(true)}
        />
      </div>

      <ExpenceList
      transactions={expenseData.expense}
      onDelete={(id) => {
        setOpenDeleteAlert({show:true, data:id})


        
      }}
      />


    </div>



    <Modal
                    isOpen={openAddExpenseModal}
                    onClose={() => setOpenAddExpenseModal(false)}
                    title="Add Expense"
                >
                    <AddExpenseFrom onAddExpense={handleAddExpense} />

                </Modal>

                <Modal
                    isOpen={openDeleteAlert.show}
                    onClose={() => setOpenDeleteAlert({ show: false, date: null })}
                    title="Delete Expense"
                >
                    <DeleteAlert
                        content="Are you sure you want to delete this expense details?"
                        onDelete={() => deleteExpnse(openDeleteAlert.data)}
                    />
                </Modal>


      </div>
      </DashboardLayout>
  )
}


export default Expence