import Header from "./component/Header";
import { useState,useEffect } from 'react'
import Transinput from "./component/Transinput";
import Translist from "./component/Translist";
import Monthlyexpense from "./component/Monthlyexpenses";
import Budget from "./component/Budget";
import BudgetProgress from "./component/Budgetprogress";
import Summary from './component/Summary';

function App() {
  const [budgetIncome, setBudgetIncome] = useState("");
  const [transactions, setTransactions] = useState(() => {

    const saved = localStorage.getItem("transactions");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            description: "Gym",
            category: "Health",
            date: "2026-04-15",
            amount: -29,
          },
        ];
  });
  function addDemoData() {
    //SAMPLE DATA
    const demoTransactions = [
      // APRIL
        {
          id: 1,
          description: "Salary",
          category: "Salary",
          date: "2026-04-01",
          amount: 2600,
        },
        {
          id: 2,
          description: "Rent",
          category: "Housing",
          date: "2026-04-02",
          amount: -1200,
        },
        {
          id: 3,
          description: "Groceries",
          category: "Food",
          date: "2026-04-05",
          amount: -95.4,
        },
        {
          id: 4,
          description: "Gas",
          category: "Transportation",
          date: "2026-04-08",
          amount: -60,
        },
        {
          id: 5,
          description: "Netflix",
          category: "Subscription",
          date: "2026-04-10",
          amount: -15.99,
        },

        // MARCH
        {
          id: 6,
          description: "Salary",
          category: "Salary",
          date: "2026-03-01",
          amount: 2500,
        },
        {
          id: 7,
          description: "In-N-Out",
          category: "Food",
          date: "2026-03-04",
          amount: -45.2,
        },
        {
          id: 8,
          description: "Uber",
          category: "Transportation",
          date: "2026-03-07",
          amount: -22.5,
        },
        {
          id: 9,
          description: "Movie Night",
          category: "Entertainment",
          date: "2026-03-12",
          amount: -18,
        },
        {
          id: 10,
          description: "Spotify",
          category: "Subscription",
          date: "2026-03-15",
          amount: -9.99,
        },

        // FEBRUARY
        {
          id: 11,
          description: "Salary",
          category: "Salary",
          date: "2026-02-01",
          amount: 2400,
        },
        {
          id: 12,
          description: "Groceries",
          category: "Food",
          date: "2026-02-06",
          amount: -88.7,
        },
        {
          id: 13,
          description: "Electric Bill",
          category: "Housing",
          date: "2026-02-10",
          amount: -130,
        },
        {
          id: 14,
          description: "Clothes",
          category: "Other",
          date: "2026-02-14",
          amount: -75,
        },
        {
          id: 15,
          description: "Gym",
          category: "Subscription",
          date: "2026-02-18",
          amount: -29,
        },
        // ADDITIONAL TRANSACTIONS

// APRIL
        {
          id: 16,
          description: "Freelance Work",
          category: "Salary",
          date: "2026-04-15",
          amount: 800,
        },
        {
          id: 17,
          description: "Boiling Point",
          category: "Food",
          date: "2026-04-18",
          amount: -52.3,
        },
        {
          id: 18,
          description: "Amazon",
          category: "Other",
          date: "2026-04-20",
          amount: -120.5,
        },

        // MARCH
        {
          id: 19,
          description: "Bonus",
          category: "Salary",
          date: "2026-03-20",
          amount: 500,
        },
        {
          id: 20,
          description: "Phone Bill",
          category: "Subscription",
          date: "2026-03-22",
          amount: -65,
        },
        {
          id: 21,
          description: "Gas",
          category: "Transportation",
          date: "2026-03-25",
          amount: -58.75,
        },
        {
          id: 22,
          description: "Coffee",
          category: "Food",
          date: "2026-03-28",
          amount: -12.4,
        },

        // FEBRUARY
        {
          id: 23,
          description: "Property Rent",
          category: "Salary",
          date: "2026-02-22",
          amount: 300,
        },
        {
          id: 24,
          description: "Chili's",
          category: "Food",
          date: "2026-02-24",
          amount: -67.9,
        },
        {
          id: 25,
          description: "Parking",
          category: "Transportation",
          date: "2026-02-26",
          amount: -20,
        },
      ];

      setTransactions(demoTransactions);
    }

  const income = transactions
  .filter(t => t.amount > 0)
  .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  function resetTransactions() {
    if (window.confirm("Reset all transactions?")) {
      localStorage.removeItem("transactions");
      setTransactions([]);
    }
  }

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(newTransaction) {
    setTransactions([newTransaction, ...transactions]);
  }

  function deleteTransaction(id) {
    setTransactions(transactions.filter((item) => item.id !== id));
  }

  const [budgetCategories, setBudgetCategories] = useState({
    Food: { percent: 15, color: "#f97316" },
    Transportation: { percent: 10, color: "#3b82f6" },
    Housing: { percent: 30, color: "#a855f7" },
    Entertainment: { percent: 10, color: "#ec4899" },
    Subscription: { percent: 5, color: "#f4b400" },
    Other: { percent: 10, color: "#6b7280" },
  });
  return (
    <div className="p-5">
    <Header addDemoData={addDemoData}/> 

      <Summary expense={expense} income={income}/>

    <div className='pt-5 grid sm:grid-cols-3 gap-5'>
      <div className='flex flex-col justify-between gap-5'>
        <Transinput addTransaction={addTransaction} resetTransactions={resetTransactions}/>
        <Monthlyexpense transactions={transactions} />
      </div>

      <div className='sm:col-span-2'>
        <Translist transactions={transactions} deleteTransaction={deleteTransaction}/>
      </div>
          
    </div>
    {/* Budget */}
    <div className="mt-4 grid sm:grid-cols-7 gap-5">
      <div className="sm:col-span-4">
        <BudgetProgress
            income={budgetIncome}
            categories={budgetCategories}
            transactions={transactions}
          />
      </div>
      <div className="sm:col-span-3">
        <Budget
            income={budgetIncome}
            setIncome={setBudgetIncome}
            categories={budgetCategories}
            setCategories={setBudgetCategories}
          />
        </div>
        <div className="sm:col-span-2">
        </div>
    </div>

    <div>

    </div>

  </div>
  )
}

export default App
