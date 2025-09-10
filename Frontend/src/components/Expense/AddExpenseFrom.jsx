import React, { useState } from 'react'
import EmojiPickerPopup from '../EmojiPickerPopup';
import Input from '../Inputs/Input';


function AddExpenseFrom({onAddExpense}) {
    const [expence, setExpense] = useState({
        category:"",
        amount:"",
        date:"",
        icon:""
    });

    const handleChange = (key, value) =>setExpense({...expence, [key]:value});


  return (
    <div>

        <EmojiPickerPopup
         icon={expence.icon}
         onSelect={(selectedIcon) => handleChange("icon",selectedIcon)}
        />


        <Input
        value={expence.category}
        onChange={({target}) => handleChange("category",target.value)}
        label="Category"
        placeholder="Rent, Groceries, etc"
        type="text"
        />

    <Input
        value={expence.amount}
        onChange={({target}) => handleChange("amount",target.value)}
        label="Amount"
        placeholder=""
        type="number"
        />

<Input
        value={expence.date}
        onChange={({target}) => handleChange("date",target.value)}
        label="Date"
        placeholder=""
        type="date"
        />

        <div className='flex justify-end mt-6'>
            <button 
            type='button'
            className='add-btn add-btn-fill'
            onClick={()=> onAddExpense(expence)}
            >
                Add Expense
            </button>
        </div>
      
    </div>
  )
}

export default AddExpenseFrom
