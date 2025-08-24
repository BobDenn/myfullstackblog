import Imagek from "./Image";
import { Link } from "react-router-dom";

const FeaturedPosts = () => {
    return (
        <div className='mt-8 flex flex-col lg:flex-row gap-8'>
            {/* first */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
                {/* image */}
                <Imagek src="featured1.jpeg" alt="Featured Post 1" className="rounded-3xl object-cover" w="895"/>
                {/*details */}
                {/*details */}
                <div className="flex items-center gap-4">
                    <h1 className="font-semibold lg:text-lg">01.</h1>
                    <Link className="text-blue-800 lg:text-lg">Web Design</Link>
                    <span className="text-gray-500">2 days ago</span>
                </div>
                {/* title */}
                <Link to="/test" className="text-xl lg:text-3xl font-semibold lg:font-bold">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </Link>
            </div>

            {/* others */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
                {/* 1 */}
                <div className="lg:h-1/3 flex justify-between gap-4">
                    {/* img */}
                    <div className="w-1/3 aspect-video">
                        <Imagek src="featured2.jpeg" alt="Featured Post 2" className="rounded-3xl object-cover w-full h-full" w="298"/>
                    </div>
                    {/* detail */}
                    <div className="w-2/3">
                        <div className="flex items-center gap-4 text-sm lg:text-base mb-4">
                            <h1 className="font-semibold">02.</h1>
                            <Link className="text-blue-800">Web Design</Link>
                            <span className="text-gray-500 text-sm">1 days ago</span>
                        </div>
                        {/* title */}
                        <Link to="/test" className="text-base sm:text-lg md:text-2xl lg:text-xl xl:text-2xl font-medium">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </Link>
                    </div>
                </div>
                {/* 2 */}
                <div className="lg:h-1/3 flex justify-between gap-4">
                    {/* img */}
                    <div className="w-1/3 aspect-video">
                        <Imagek src="featured3.jpeg" alt="Featured Post 3" className="rounded-3xl object-cover w-full h-full" w="298"/>
                    </div>
                    {/* detail */}
                    <div className="w-2/3">
                        <div className="flex items-center gap-4 text-sm lg:text-base mb-4">
                            <h1 className="font-semibold">03.</h1>
                            <Link className="text-blue-800">Web Design</Link>
                            <span className="text-gray-500 text-sm">3 days ago</span>
                        </div>
                        {/* title */}
                        <Link to="/test" className="text-base sm:text-lg md:text-2xl lg:text-xl xl:text-2xl font-medium">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </Link>
                    </div>
                </div>
                {/* 3 */}
                <div className="lg:h-1/3 flex justify-between gap-4">
                    {/* img */}
                    <div className="w-1/3 aspect-video">
                        <Imagek src="featured4.jpeg" alt="Featured Post 4" className="rounded-3xl object-cover w-full h-full" w="298"/>
                    </div>
                    {/* detail */}
                    <div className="w-2/3">
                        <div className="flex items-center gap-4 text-sm lg:text-base mb-4">
                            <h1 className="font-semibold">04.</h1>
                            <Link className="text-blue-800">Web Design</Link>
                            <span className="text-gray-500 text-sm">1 days ago</span>
                        </div>
                        {/* title */}
                        <Link to="/test" className="text-base sm:text-lg md:text-2xl lg:text-xl xl:text-2xl font-medium">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeaturedPosts;