const Header = ({ total }) => {
  return (
    <div className="bg-lime-400 rounded-md shadow-md p-4 text-center mb-6 ">
      <h1 className="text-3xl font-bold text-gray-800">EXPENSE TRACKER</h1>
      <p className="text-lg text-gray-600 mt-2">
        Total Spent:<span className="text-orange-600">{total}</span>
      </p>
    </div>
  );
};

export default Header;
