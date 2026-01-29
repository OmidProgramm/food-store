
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
  return (
    <footer>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 max-w-350 px-10 mx-auto py-5 ">
        <div className="text-center lg:text-left sm:col-span-2 lg:col-span-2 ">
          <span className="text-blue-300 text-3xl font-bold cursor-pointer">
            Sho<span className="text-pink-400 uppercase">pp</span>ing
          </span>
          <p className="text-blue-300 mt-6 max-w-xs mx-auto lg:mx-0 text-left whitespace-normal wrap-break-words">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
            fugit adipisci, minima quos maxime sint.
          </p>
          <p className="text-pink-400 mt-6 mb-5">2025 &copy; all rights reserved</p>
        </div>
        {/* Company */}
        <ul className="">
          <li>
            <h5 className="text-pink-400 text-2xl font-bold">Company</h5>
          </li>
          <li className="mt-3">
            <span className="text-blue-300 hover:text-green-300 cursor-pointer">
              About
            </span>
          </li>
          <li className="mt-3">
            <span  className="text-blue-300 hover:text-green-400 cursor-pointer">
              FAQ's
            </span>
          </li>
        </ul>
        {/* support */}
        <ul className="">
          <li>
            <h5 className="text-pink-400 text-2xl font-bold">Support</h5>
          </li>
          <li className="mt-3">
            <span  className="text-blue-300 hover:text-green-300 cursor-pointer">
              Support Center
            </span>
          </li>
          <li className="mt-3">
            <span  className="text-blue-300 hover:text-green-400 cursor-pointer">
              Feedback
            </span>
          </li>
          <li className="mt-3">
            <span  className="text-blue-300 hover:text-green-400 cursor-pointer">
              Contact
            </span>
          </li>
        </ul>
        {/* Stay Connected */}
        <div className="sm:col-span-2 lg:col-span-1 mt-5">
          <h5 className="text-pink-400 text-2xl font-bold">Stay Connected</h5>
          <p className="mt-3 text-blue-300">
            Questions or Feedback?
            <br /> We'd love to hear from you.
          </p>
          <div className="flex bg-blue-300 p-1 rounded-lg mt-5">
            <input
              type="email"
              name="email"
              id="email"
              autoCapitalize="off"
              placeholder="Email Address"
              className="h-[5vh] text-black-400 font-bold pl-4 flex-1 focus:outline-none"
            />
            <button className="bg-linear-to-b from-pink-200 to-pink-600 text-red-700 p-2 rounded-lg text-2xl hover:to-pink-800 cursor-pointer">
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
