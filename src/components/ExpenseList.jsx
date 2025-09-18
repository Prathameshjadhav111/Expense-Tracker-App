const ExpenseList = ({ expenses, onDelete }) => {
  // Calculate total amount
  const totalAmount = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div className="bg-white p-4 rounded-xl shadow-md max-w-2xl mx-auto mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
        Expense List
      </h2>
      {expenses.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center bg-gray-100 p-3 rounded-md shadow-sm mb-2"
        >
          <span className="w-16 text-lg text-gray-800 font-semibold ">
            {item.title}
          </span>
          <span className=" text-right text-gray-700">{item.amount}</span>
          <button
            className="text-red-500 hover:text-red-700 cursor-pointer transition duration-150"
            onClick={() => onDelete(item.id)}
          >
            ❌
          </button>
        </div>
      ))}

      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
        Total Expense Amount
      </h2>
      <div className="flex justify-between items-center bg-gray-100 p-3 rounded-md shadow-sm mb-2">
        <span className="text-lg font-semibold text-gray-800">Total:</span>
        <span className="text-lg text-gray-700">{totalAmount}</span>
      </div>
    </div>
  );
};

export default ExpenseList;
