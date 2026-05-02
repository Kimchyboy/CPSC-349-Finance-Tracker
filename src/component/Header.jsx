

// function Header() {
//   return (
//     <div>
//         <h1>Finance Tracsfsfker</h1>
//     </div>


//   );
// }

// export default Header;

import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';

function Header({ addDemoData }) {
  
  return (

      <div className='w-full sm:mb-3 mx-auto sm:p-4 pb-5'>
        <div className="flex flex-col sm:flex-row items-center justify-between">

          {/* LEFT SIDE */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
              <AttachMoneyOutlinedIcon className="text-white" />
            </div>

            <p className="text-3xl font-semibold text-gray-800">
              Finance Tracker
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className=''>
          <button className='active:' onClick={addDemoData}>
             <p className='text-sm text-gray-500 font-medium hover:cursor-pointer'>Demo Data</p>
          </button>

            <p className="text-3xl text-gray-500 hover:cursor-pointer">
              Dashboard
            </p>

          </div>
        </div>
    </div>

  );
}

export default Header;
