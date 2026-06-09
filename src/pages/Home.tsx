import hero from '../assets/images/hero.png'
const Home = () => {
    return (
        <div className='bg-[#8f00ff]'>
            <div className='grid grid-cols-3 justify-between max-w-6xl m-auto pt-24 gap-5  items-center'>
                <div className='w-full col-span-2'>
                    <h1 className="text-6xl font-extrabold  text-white leading-20">
                        The Smarter Way <br />
                        to Bank is Here
                    </h1>
                    <p className="text-white text-3xl mt-5 mb-10 ">
                        Tools to help you pay, earn, save and <br />
                        grow - all in one app
                    </p>
                    <div className='flex gap-3'>
                        <button className="bg-white text-[#8f00ff] font-bold py-2 px-5 rounded-full">Google Play</button>
                        <button className="bg-white text-[#8f00ff] font-bold py-2 px-5 rounded-full">Apple Store</button>
                    </div>
                </div>

                <div className='w-full col-span-1'>
                    <img src={hero} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Home
