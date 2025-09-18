import './App.css'
import Header from './components/Header'
import ExpenseInput from './components/ExpenseInput'
import ExpenseList from './components/ExpenseList'
import { useState } from 'react'

function App() {
  const  [input,setInput] =useState("");
  const [amount,setAmount] =useState(0);

  const initialExpenses = [
    {
      id: 1,
      title: "Snacks",
      amount: 150
    },
    {
      id: 2,
      title: "Travel",
      amount: 80
    }
  ];
  const handleAddExpense=(title,amount)=>{
    const newExpense ={
      id:Date.now(),
      title:title,
      amount:Number(amount),
    }
    setExpenses([...expenses, newExpense]);
  };
  const handleDeleteExpense = (idToDelete) => {
    const updatedExpenses = expenses.filter((item) => item.id !== idToDelete);
    setExpenses(updatedExpenses);
  };
  const [expenses,setExpenses] = useState(initialExpenses);
  const total = expenses.reduce((accumalator,currentValue)=>accumalator+currentValue.amount,0);
  return (
    <div className="min-h-screen bg-gray-100 p-4">
    <Header total={total}/>
    <ExpenseInput 
    input={input}
    setInput={setInput}
     amount={amount}
     setAmount={setAmount}
     onAddExpense={handleAddExpense} />
    <ExpenseList expenses={expenses} onDelete={handleDeleteExpense}/>
    </div>
  )
}

export default App
