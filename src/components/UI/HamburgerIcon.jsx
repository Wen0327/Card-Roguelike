export const HamburgerIcon = ({ isOpen, className = "" }) => {
  return (
    <svg
      className={`hamburger-icon ${className}`}
      width="24"
      height="24"
      style={{ width: "24px", height: "24px" }}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="line line-top"
        d="M4 6h16"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        className="line line-middle"
        d="M4 12h16"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        className="line line-bottom"
        d="M4 18h16"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
