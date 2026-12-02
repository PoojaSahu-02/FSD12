import { Link } from "react-router-dom";
const NavBar = () => {
  return (
    <div className="bg-blue-300">
      <ul className="flex justify-around items-center w-full h-10 ">
        <li className="text-xl cursor">
          <Link className="" to="/">
            Home
          </Link>
        </li>
        <li className="text-xl">
          <Link to="/about">About</Link>
        </li>
        <li className="text-xl">
          <Link to="/contact">Contact</Link>
        </li>
        <li className="text-xl">
          <Link to="/service">Service</Link>
        </li>
        <li className="text-xl">
          <Link to="/login">login</Link>
        </li>
        <li className="text-xl">
          <Link to="/signup">Signup</Link>
        </li>
      </ul>
    </div>
  );
};
export default NavBar;
