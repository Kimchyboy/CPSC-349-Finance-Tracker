
import DeleteIcon from '@mui/icons-material/Delete';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HomeIcon from '@mui/icons-material/Home';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import MovieIcon from '@mui/icons-material/Movie';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import CategoryIcon from '@mui/icons-material/Category';

function Translist({ transactions, deleteTransaction }) {
  const categoryStyles = {
    Salary: "bg-green-100 text-green-700",
    Food: "bg-orange-100 text-orange-700",
    Transportation: "bg-blue-100 text-blue-700",
    Housing: "bg-purple-100 text-purple-700",
    Entertainment: "bg-pink-100 text-pink-700",
    Subscription: "bg-yellow-100 text-yellow-700",
    Other: "bg-gray-100 text-gray-700",
  };


  const categoryIcons = {
    Salary: <AttachMoneyIcon fontSize="small" />,
    Food: <RestaurantIcon fontSize="small" />,
    Transportation: <DirectionsCarIcon fontSize="small" />,
    Housing: <HomeIcon fontSize="small" />,
    Entertainment: <MovieIcon fontSize="small" />,
    Subscription: <SubscriptionsIcon fontSize="small" />,
    Other: <CategoryIcon fontSize="small" />,
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl pt-5 px-5 w-full h-full shadow-sm">

        <h2 className="font-semibold text-gray-700 pb-2">
          Recent transactions
        </h2>

      <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_60px] text-sm text-gray-500 bg-[#F6F6F6] rounded-md mb-3 px-4 py-2">
        <p>Description</p>
        <p>Category</p>
        <p>Date</p>
        <p className="text-right">Amount</p>
        <p></p>
      </div>

      <div className="h-150 overflow-y-auto space-y-3 pr-2">
        {transactions.length === 0 ? (
          <div className='flex items-center justify-center h-full text-gray-400 text-lg'>
                    <p>No transactions yet. Start by adding your first transaction!</p>
            </div>
        ) : (
        transactions.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[1.2fr_1fr_1fr_1fr_60px] items-center border-b border-gray-200 rounded-lg px-4 py-2"
          >
            <p className="font-medium">{item.description}</p>

            <p>
              <span
                className={`inline-flex items-center gap-1 text-sm px-3 py-1 rounded-full font-medium ${
                  categoryStyles[item.category] || "bg-gray-100 text-gray-700"
                }`}
              >
                {categoryIcons[item.category]}
                {item.category}
              </span>
            </p>

            <p className="font-medium">
              {(() => {
                const d = new Date(item.date);
                const day = d.getDate().toString().padStart(2, "0");
                const month = d.toLocaleString("en-US", { month: "short" });
                const year = d.getFullYear();

                return `${day} ${month}, ${year}`;
              })()}
            </p>
            <p
              className={`font-medium text-right ${
                item.amount > 0 ? "text-green-700" : "text-red-700"
              }`}
            >
              {item.amount > 0 ? "+" : "-"}$
              {Math.abs(item.amount).toFixed(2)}
            </p>

            <div className="flex justify-end">
              <DeleteIcon color="disabled" className="transition-all duration-300 hover:scale-115 hover:cursor-pointer" onClick={() => deleteTransaction(item.id)}></DeleteIcon>
              {/* <button
                onClick={() => deleteTransaction(item.id)}
                className="border border-gray-300 rounded-lg w-8 h-8 hover:bg-gray-100 active:scale-95 transition"
              >
                ×
              </button> */}
            </div>
          </div>
        )))}
      </div>
    </div>
  );
}

export default Translist;