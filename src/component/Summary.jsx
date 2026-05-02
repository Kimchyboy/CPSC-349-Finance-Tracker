import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";

function Summary({ expense, income }) {
  const net = expense + income;
  return (
      
      <div className="grid sm:grid-cols-3 sm:justify-between gap-5">
      {/* <Summary */}
      <div className="bg-white w-full h-40 p-5 border border-gray-200 shadow-sm rounded-2xl flex flex-col justify-center items-center hover:shadow-sm hover:-translate-y-1 transition-all duration-200">
          
         <div className="w-13 h-13 bg-[#E8FFF5] flex items-center justify-center rounded-xl">
            <PaymentsOutlinedIcon className='' sx={{ color: "#58AF92", fontSize: 30}}/>
         </div>

          <p className="text-2xl text-gray-600">Income</p>
          <p className="text-2xl font-bold text-green-700 mt-3">
            +${income.toFixed(2)}
          </p>
        </div>

      {/* Expense */}
      <div className="bg-white w-full h-40 p-5 border border-gray-200 shadow-sm rounded-2xl flex flex-col justify-center items-center hover:shadow-md hover:-translate-y-1 transition-all duration-200">

        <div className="w-13 h-13 flex items-center justify-center rounded-xl bg-[#FBF0F3]">
            <ReceiptOutlinedIcon className='' sx={{color: "#E15A60", fontSize: 30}}/>
        </div>

        <p className="text-2xl text-gray-600">Expense</p>
        <p className="text-2xl font-bold text-red-700 mt-3">
          -${Math.abs(expense).toFixed(2)}
        </p>
      </div>


      {/* Net Gain */}
      <div className="bg-white w-full h-40 p-5 border border-gray-200 shadow-sm rounded-2xl flex flex-col justify-center items-center hover:shadow-md hover:-translate-y-1 transition-all duration-200">
        
        <div className="w-13 h-13 flex items-center justify-center rounded-xl bg-[#EDF6FF]">
            <AccountBalanceWalletOutlinedIcon className='' sx={{color:"	#749AD4", fontSize: 30}}/>
        </div>

        <p className="text-2xl text-gray-600">Net Gain</p>
        <p
          className={`text-2xl font-bold mt-3 ${
            net >= 0 ? "text-green-700" : "text-red-700"
          }`}
        >
          {net >= 0 ? "+" : "-"}${Math.abs(net).toFixed(2)}
        </p>
      </div>
    </div>

  );
}

export default Summary;