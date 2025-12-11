import React from "react";
import { Link } from "react-router-dom";
import navLogo from "../assets/navLogo.svg";
import {
  Navbar,
  Collapse,
  Typography,
  IconButton,
} from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

function NavList() {
  return (
    <ul className="my-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium"
      >
        <Link
          to="/"
          className="flex font-bold items-center text-black hover:text-[#cf3441] transition-colors"
        >
          Home
        </Link>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium"
      >
        <Link
          to="/about"
          className="flex font-bold items-center text-black hover:text-[#cf3441] transition-colors"
        >
          About us
        </Link>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium"
      >
        <Link
          to="/blog"
          className="flex font-bold items-center text-black hover:text-[#cf3441] transition-colors"
        >
          Blogs
        </Link>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium"
      >
        <Link
          to="/our team"
          className="flex font-bold items-center text-black hover:text-[#cf3441] transition-colors"
        >
          Our Team
        </Link>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium"
      >
        <Link
          to="/merchandise"
          className="flex font-bold items-center text-black hover:text-[#cf3441] transition-colors"
        >
          Merchandise
        </Link>
      </Typography>
      <Typography
        as="li"
        variant="small"
        color="blue-gray"
        className="p-1 font-medium"
      >
        <Link
          to="/events"
          className="flex font-bold items-center text-black hover:text-[#cf3441] transition-colors"
        >
          Events
        </Link>
      </Typography>
    </ul>
  );
}

function NavBar() {
  const [openNav, setOpenNav] = React.useState(false);

  const handleWindowResize = React.useCallback(() => {
    if (window.innerWidth >= 960) setOpenNav(false);
  }, []);

  React.useEffect(() => {
    window.addEventListener("resize", handleWindowResize);

    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, [handleWindowResize]);

  return (
    <Navbar className="mx-auto max-w-[1440px] px-[50px] py-3 bg-[#c1c1c1] rounded-none">
      <div className="flex items-center justify-between">
        <Link to="/" className="mr-4 cursor-pointer py-1.5">
          <img src={navLogo} alt="Nav Logo" className="h-10 w-auto" />
        </Link>
        <div className="hidden lg:block">
          <NavList />
        </div>
        <IconButton
          variant="text"
          className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
          ripple={false}
          onClick={() => setOpenNav(!openNav)}
          aria-label="Toggle navigation"
        >
          {openNav ? (
            <XMarkIcon className="h-6 w-6" strokeWidth={2} />
          ) : (
            <Bars3Icon className="h-6 w-6" strokeWidth={2} />
          )}
        </IconButton>
      </div>
      <Collapse open={openNav} className="lg:hidden">
        {openNav&&<NavList />}
      </Collapse>
    </Navbar>
  );
}

export default NavBar;
