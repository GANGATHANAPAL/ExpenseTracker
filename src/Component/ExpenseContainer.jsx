import React, { useEffect, useState } from 'react';
import Form from './Form';
import{v4 as uid} from 'uuid'
import History from './History';
import BalanceContainer from './BalanceContainer';

  function ExpenseContainer() {
    const EXPENSE=[{
      id:uid(),
        title:"Food",
        amount:50
      },{
         id:uid(),
         title:"tea",
        amount:20
      }
    ]
    const[expense,setExpense]=useState(EXPENSE)
        async function addExpense( title,amount){
        //       const NewExpense = new Expense({
        //     title,
        //     amount,
        // });
        try{
           const NewExpense=await fetch('https://expensefront-1ypj.onrender.com/post',{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({title,amount})
           }
                
        )}
      
         catch (error) {
          res.json({message:error})
        }
      }
       async function getExpense(){
        const response=await fetch("https://expensefront-1ypj.onrender.com/get")
        const data=await response.json();
        setExpense(data);

       }
       useEffect(()=>{
          getExpense();
       },[])
        async function deleteExpense(id){
          await fetch (`https://expensefront-1ypj.onrender.com/get/${id}`,{
            method:"DELETE"
          });
          getExpense();

          // setExpense(expense.filter((item)=>item.id!=id))
        }
       
         
       
  return (
    <div className ='expense-container'>
       <BalanceContainer expense={expense}/>
        <Form addExpense ={addExpense}/>
        <History expense={expense} deleteExpense={deleteExpense}/>
    </div>
  )
  }
export default ExpenseContainer;                            