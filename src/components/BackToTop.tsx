import React from "react";
import { MdOutlineKeyboardDoubleArrowUp } from "react-icons/md";
import scrollTo from "../utils/scrollTo";

const BackToTop: React.FC = () => (
  <button
    type="button"
    aria-label="Back to top"
    onClick={scrollTo("home")}
    className="mb-8 hover:text-teal-100 dark:hover:text-purple-100 dark:text-white"
  >
    <MdOutlineKeyboardDoubleArrowUp size={40} />
  </button>
);

export default BackToTop;
