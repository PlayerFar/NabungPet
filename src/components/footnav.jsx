/*Components for fixed position footer, for navigation to other pages*/
import { Link } from 'react-router-dom';

export default function Footnav() {
return (
    <>
  <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100">
  <ul className="flex w-full max-w-2xl mx-auto items-end justify-between sm:justify-center px-2">
    <li className="-mb-px mr-1">
      <Link to="/" className="bg-white inline-block py-2 px-1 pl-3 sm:px-4 text-blue-500 hover:sm:px-4 text-blue-800 hover:bg-gray-200 text-xs font-semibold font-display">Home</Link>
    </li>
    <li className="mr-1">
      <Link to="/mission" className="bg-white inline-block py-2 px-1 sm:px-4 text-blue-500 hover:sm:px-4 text-blue-800 hover:bg-gray-200 text-xs font-semibold font-display">Quest</Link>
    </li>
    <li className="mr-1">
      <Link to="/savings" className="bg-blue-300 hover:bg-blue-400 inline-block border-l border-t border-r rounded-t-xl py-2 px-3 sm:px-4 text-white text-xs font-semibold font-display">Saving</Link>
    </li>
    <li className="mr-1">
      <Link to="/rewards" className="bg-white inline-block py-2 px-1 sm:px-4 text-blue-500 hover:sm:px-4 text-blue-800 hover:bg-gray-200 text-xs font-semibold font-display">Rewards</Link>
    </li>
    <li className="mr-1">
      <Link to="/account" className="bg-white inline-block py-2 px-1 sm:px-4 text-blue-500 hover:sm:px-4 text-blue-800 hover:bg-gray-200 text-xs font-semibold font-display">Account</Link>
    </li>
  </ul>
  </nav>
    </> 
    )
}