import { Link } from "react-router-dom";

const MainCategories = () => {
    return (
        <div className="hidden md:flex bg-white rounded-3xl xl:rounded-full p-4 shadow-lg items-center justify-center gap-8">
            {/* LINKS */}
            <div className="flex-1 flex items-center justify-between flex-wrap">
                <Link to="/posts" className="bg-blue-800 text-white rounded-full px-4 py-2">All Posts</Link>
                <Link to="/posts/cate=web-design" className="hover:bg-blue-300 rounded-full px-4 py-2">Web Design</Link>
                <Link to="/posts/cate=development" className="hover:bg-blue-300 rounded-full px-4 py-2">Development</Link>
                <Link to="/posts/cate=databases" className="hover:bg-blue-300 rounded-full px-4 py-2">Databases</Link>
                <Link to="/posts/cate=search-engines" className="hover:bg-blue-300 rounded-full px-4 py-2">Search Engines</Link>
                <Link to="/posts/cate=marketing" className="hover:bg-blue-300 rounded-full px-4 py-2">Marketing</Link>
            </div>
            <span className="text-xl font-medium">|</span>
            {/* SEARCH */}
            <div className="bg-gray-200 rounded-full flex items-center gap-2 px-3 py-1">
                {/* icon */}
                <svg 
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 25"
                fill="none"
                width="20"
                height="20"
                stroke="gray">
                    <circle cx="10.5" cy="10.5" r="7.5"/>
                    <line x1="16.5" y1="16.5" x2="22" y2="22" />
                </svg>

                <input
                    type="text"
                    placeholder="What do you want..."
                    className="bg-transparent outline-none border-none focus:ring-2 focus:ring-blue-300 rounded-full px-2 py-1 transition-all duration-200"
                />
            </div>
        </div>
    )
}

export default MainCategories