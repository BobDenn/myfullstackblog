const Navbar = () =>{
    return(
        <div className="">
            {/* LOGO */}
            <div className="">
                <img src="/public/logo.png" className="w-8 h-8" alt="" />
                <span>Boblog</span>
            </div>
            {/* MOBILE MENU */}
            <div className="md:hidden">
                <div className=""></div>
            </div>
            {/* DESKTOP MENU */}
            <div className="hidden md:flex"></div>
        </div>
    )
}

export default Navbar
