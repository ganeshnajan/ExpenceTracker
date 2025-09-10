import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { useUserAuth } from '../../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPath';
import InfoCard from '../../components/Cards/InfoCard';
import { LuHandCoins, LuWalletMinimal } from 'react-icons/lu';
import { FaCreditCard } from 'react-icons/fa';

import { addThousandsSeparator } from '../../utils/helper';
import RecentTransactions from '../../components/Dashbord/RecentTransactions';
import FinanceOverview from '../../components/Dashbord/FinanceOverview';
import ExpenseTransactions from '../../components/Dashbord/ExpenseTransactions';
// import last30DaysExpenses from "../../components/Dashbord/Last30DaysExpenses.jsx"
import Last30DaysExpenses from '../../components/Dashbord/Last30DaysExpenses.jsx';
import RecentIncomeWithChart from '../../components/Dashbord/RecentIncomeWithChart.jsx';
import RecentIncome from '../../components/Dashbord/RecentIncome.jsx';

export default function Home() {
  useUserAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    if (loading) return;

    setLoading(true);
    try {
      const response = await axiosInstance.get(`${API_PATHS.DASHBOARD.GET_DATA}`);

      if (response.data) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.log("something went wrong. Please try agian", error)
    }
    finally {
      setLoading(false);
    }

  };

  

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className='my-5 max-auto'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

          <InfoCard
            icon={<FaCreditCard />}
            label="Total Balance"
            value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
            color="bg-purple-800"
          />
          <InfoCard
            icon={<LuWalletMinimal />}
            label="Total Income"
            value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
            color="bg-orange-500"
          />

          <InfoCard
            icon={<LuHandCoins />}
            label="Total Expense"
            value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
            color="bg-red-700"
          />




        </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>

      <RecentTransactions
      transactions={dashboardData?.recentTransactions}
      onSeeMore={()=> navigate("/expense")}
      />

      <FinanceOverview 
      totalBalance={dashboardData?.totalBalance || 0}
      totalIncome={dashboardData?.totalIncome || 0}
      totalExpense={dashboardData?.totalExpense || 0}
      />

    <ExpenseTransactions
    transactions ={dashboardData?.last30DaysExpense?.transaction|| []}
    onSeeMore={()=> navigate("/expense")}
    />

    <Last30DaysExpenses
    data={dashboardData?.last30DaysExpense?.transaction|| []}
    />


<RecentIncomeWithChart

data={dashboardData?.last60DaysIncome?.transaction?.slice(0, 5) || []}
totalIncome={dashboardData?.totalIncome || 0}
/>

<RecentIncome
transactions={dashboardData?.last60DaysIncome?.transaction?.slice(0, 5) || []}
onSeeMore={()=> navigate("/income")}
/>

      </div>
      </div>
    </DashboardLayout>
  )
}
