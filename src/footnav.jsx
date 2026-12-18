export default function Footnav() {
return (
    <>
  <ul className="flex border-b justify-center position-sticky">
    <li className="-mb-px mr-1">
      <a className="bg-white inline-block py-2 px-4 text-blue-500 hover:text-blue-800 hover:bg-gray-200 font-semibold" href="#">Home</a>
    </li>
    <li className="mr-1">
      <a className="bg-white inline-block py-2 px-4 text-blue-500 hover:text-blue-800 hover:bg-gray-200 font-semibold" href="#">Quest</a>
    </li>
    <li className="mr-1">
      <a className="bg-blue-300 hover:bg-blue-400 inline-block border-l border-t border-r rounded-t-xl py-2 px-4 text-white font-semibold" href="#">Saving</a>
    </li>
    <li className="mr-1">
      <a className="bg-white inline-block py-2 px-4 text-blue-500 hover:text-blue-800 hover:bg-gray-200 font-semibold" href="#">Rewards</a>
    </li>
    <li className="mr-1">
      <a className="bg-white inline-block py-2 px-4 text-blue-500 hover:text-blue-800 hover:bg-gray-200 font-semibold" href="#">Account</a>
    </li>
  </ul>
    </> 
    )
}