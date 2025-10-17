import logo from "../assets/unified mentor logo.png";
const NavBar = () => {
  return (
    <div className="m-4">
      <div className="flex flex-col items-centre justify-between gap-4 lg:flex-row">
        {/* logo */}
        <img src={logo} alt="logo" className="w-48 select-none" />
      </div>
    </div>
  );
};

export default NavBar;
