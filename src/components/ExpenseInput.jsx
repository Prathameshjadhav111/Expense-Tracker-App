const ExpenseInput = ({ input, setInput, amount, setAmount, onAddExpense }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto text-center mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Expense</h2>

      <div className="flex flex-col items-center gap-4">
        {/* Responsive input container */}
        <div className="flex flex-wrap gap-4 w-full justify-center">
          {/* Description */}
          <div className="text-left flex-shrink-0">
            <label className="block mb-1 text-gray-700">Description</label>
            <input
              type="text"
              placeholder="e.g., Snacks"
              className="w-64 p-2 border border-gray-300 rounded"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          {/* Amount */}
          <div className="text-left flex-shrink-0">
            <label className="block mb-1 text-gray-700">Amount (₹)</label>
            <input
              type="number"
              placeholder="e.g., 100"
              className="w-40 p-2 border border-gray-300 rounded"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        {/* Add Button */}
        <button
          className="mt-4 bg-lime-500 text-white font-semibold py-2 px-6 rounded hover:bg-lime-600 transition duration-200"
          onClick={() => {
            onAddExpense(input, amount);
            setInput("");
            setAmount("");
          }}
        >
          Add Expense
        </button>
      </div>
    </div>
  );
};

export default ExpenseInput;
