import { Link } from "react-router-dom";
import MainCategories from "../Components/MainCategories";
import FeaturedPosts from "../Components/FeaturedPosts";
import PostList from "../Components/PostList";


const Homepage = () => {
    return (
        <div className="mt-4 flex flex-col gap-4">
            {/* BREADCRUMB */}
            <div className="flex gap-4">
                <Link to="/">Home</Link>
                <span className="font-bold">·</span>
                <span className="text-blue-800">Blogs and Articles</span>
            </div>
            {/* INTRODUCTION */}
            <div className="flex items-center justify-between">
                {/* titles */}
                <div className="">
                    <h1 className="text-gray-800 text-xl md:text-4xl lg:text-5xl font-bold">Lorem ipsum dolor sit amet consectetur adipisicing elit</h1>
                    <p className="mt-8 text-md md:text-xl lg:text-2xl">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ab, provident. </p>
                </div>
                {/* animated button */}
                <Link to="write" className="hidden md:block relative">
                    <svg 
                        viewBox="0 0 200 200"
                        width="200"
                        height="200"
                        //className="text-lg tracking-widest animate-spin animatedButton"
                        className="text-lg tracking-widest"
                    >
                        <path 
                            id="circlePath" 
                            d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1, 1 -150,0"
                            fill="none"
                        />
                        <text>
                            <textPath href="#circlePath" startOffset={"0%"}>Share your idea·</textPath>
                            <textPath href="#circlePath" startOffset="50%">Write your story·</textPath>
                        </text>
                    </svg>
                    <button className="bg-blue-800 absolute top-0 left-0 right-0 bottom-0 m-auto w-20 h-20 rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                        <path fill="#ffffff" d="M539.3 64.1C549.2 63.3 558.9 67.1 565.9 74.1C572.9 81.1 576.7 90.8 575.9 100.7C571.9 150 558.5 226.9 529.6 300.4C527.8 304.9 524.1 308.3 519.4 309.7L438.5 334C434.6 335.2 432 338.7 432 342.8C432 347.9 436.1 352 441.2 352L479.8 352C491.8 352 499.5 364.8 493.3 375.1C489.3 381.8 485 388.3 480.6 394.7C478.6 397.6 475.6 399.7 472.2 400.8L374.5 430C370.6 431.2 368 434.7 368 438.8C368 443.9 372.1 448 377.2 448L393.2 448C407.8 448 414.2 465.4 402 473.4C334 518.4 264.3 516.7 219.6 504.7C206.9 501.3 195.6 494.8 185.2 486.8L112 560C103.2 568.8 88.8 568.8 80 560C71.2 551.2 71.2 536.8 80 528L160 448L160.5 448.5C161.2 447.2 162.1 446 163.2 444.9L320 288C328.8 279.2 328.8 264.8 320 256C311.2 247.2 296.8 247.2 288 256L153.7 390.2C144.8 399.1 129.7 394.6 128.7 382C124.4 328.8 138 258.9 201.3 195.6C292.4 104.5 455.5 70.9 539.2 64.1z"/>
                            <line x1="6" y1="18" x2="18" y2="6"></line>
                            <polyline points="9 6 18 6 18 15"/>
                        </svg>
                    </button>
                </Link>
            </div>
            {/* MAIN CATEGORIES */}
            <MainCategories />
            {/* FEATURED POSTS */}
            <FeaturedPosts />
            {/* POST LIST */}
            <div className="">
                <h1 className="my-8 text-2xl text-gray-600">
                    Recent Posts
                </h1>
                <PostList />
            </div>
        </div>
    )
}

export default Homepage
