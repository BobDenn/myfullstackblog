import { useState } from "react";
import Imagek from "./Image";
import { Link } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

const Navbar = () =>{
    const [open, setOpen] = useState(false);
    return(
        <div className="w-full h-16 md:h-20 flex items-center justify-between">
            {/* LOGO */}
            <Link to="/" className="flex items-center gap-4 text-2xl font-bold">
                <Imagek src="logo.png" alt="Bob Logo" w={32} h={32}/>
                <span>Boblog</span>
            </Link>
            {/* MOBILE MENU */}
            <div className="md:hidden">
                {/* MOBILE BUTTON */}
                <div className="cursor-pointer text-4xl"
                onClick={()=> setOpen((prev => !prev))}                
                >
                    {open ? "X" : "≡"}
                </div>
                {/* MOBILE LINK */}
                <div className={`w-full h-screen flex flex-col items-center justify-center gap-8 font-medium text-lg absolute top-16 bg-[#e6e6ff] transition-all ease-in-out ${open ? "-right-0":"-right-[100%]"}`}>
                    <Link to="/">Home</Link>
                    <Link to="/">Trending</Link>
                    <Link to="/">Most Popular</Link>
                    <Link to="/">About</Link>
                    <Link to="">
                        <button className="px-4 py-2 rounded-3xl bg-blue-800 text-white">Login👋</button>
                    </Link>
                </div>
            </div>
            {/* DESKTOP MENU */}
            <div className="hidden md:flex items-center gap-8 xl:gap-12 font-medium">
                <Link to="/">Home</Link>
                <Link to="/">Trending</Link>
                <Link to="/">Most Popular</Link>
                <Link to="/">About</Link>
                

                <SignedIn>
                    <UserButton/>
                </SignedIn>

                <SignedOut>
                    <Link to="/login">
                        <button className="px-4 py-2 rounded-3xl bg-blue-800 text-white">Login👋</button>
                    </Link>
                </SignedOut>
                

            </div>
        </div>
    );
};

export default Navbar;
