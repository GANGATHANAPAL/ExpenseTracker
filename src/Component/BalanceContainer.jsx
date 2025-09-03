import React from 'react'
import CurrentItem from './CurrentItem';
 function BalanceContainer(props) {
    let income=0;
    let expenses=0;
       props.expense.forEach((items)=>{
            if(items.amount>0){
                income+= parseInt(items.amount);
            }
            else{
                expenses+=parseInt(items.amount);
            }
       })
       console.log(income)
          console.log(expenses)

  return (
    <div className='balance-container'>
        <CurrentItem title="income" amount={income} type="income"/>
        <CurrentItem title="expense" amount={expenses} type="expense"/>
        <CurrentItem title="Balance" amount={income+expenses} type="balance"/>
    </div>
  )
}
export default BalanceContainer;
