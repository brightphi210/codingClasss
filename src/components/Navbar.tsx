
import logo from '../assets/images/logo.png'
const Navbar = () => {
    return (
        <div className="fixed w-full p-3 bg-white shadow-sm z-10">
            <div className='flex items-center justify-between max-w-6xl m-auto'>
                <div className='w-32'>
                    <img src={logo} alt="" />
                </div>
                <ul className='flex gap-10 font-semibold'>
                    <li>Company</li>
                    <li>Personal</li>
                    <li>Business</li>
                    <li>Impact</li>
                    <li>Newsroom</li>
                </ul>
                <div className='font-semibold text-xs flex items-center gap-3'>
                    <button className='bg-[#8f00ff] text-white py-2 px-5 rounded-full'>Login</button>
                    <div className="dropdown dropdown-start rounded-full">
                        <div tabIndex={0} role="button" className="btn m-1 rounded-full py-2 px-5">Nigeria</div>
                        <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-5 shadow-sm">
                            <li className='bg-gray-100 mt-3 rounded-full p-1'><a>Togo</a></li>
                            <li className='bg-gray-100 mt-3 rounded-full p-1'><a>Algeria</a></li>
                            <li className='bg-gray-100 mt-3 rounded-full p-1'><a>Algeria</a></li>
                            <li className='bg-gray-100 mt-3 rounded-full p-1'><a>Algeria</a></li>
                            <li className='bg-gray-100 mt-3 rounded-full p-1'><a>Algeria</a></li>
                            <li className='bg-gray-100 mt-3 rounded-full p-1'><a>Algeria</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
