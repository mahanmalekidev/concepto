import Link from 'next/link'
import Image from "next/image"

export default function Hero() {
    return (
        <div id='hero' className='mt-0 lg:mt-30'>
            <div id='hero-heading'>
                <h1 className='text-center text-xl lg:text-5xl black'>با سرچ کمتر نتیجه بهتر بگیر</h1>
                <p className='text-center text-sm lg:text-lg mt-4 text-gray-400'>کانسپتو اولین مرجع معتبر معرفی استارتاپ ها و شرکت های ایرانی</p>
            </div>
            <div id='hero-buttons' className='flex flex-col px-6 md:flex-row md:px-0 justify-center mt-8'>
                <Link href={"/get-started"} className="bg-blue-600 flex justify-center items-center gap-2 p-1.5 md:px-4 md:py-3 rounded-xl w-full md:w-auto">
                    <Image src="/bolt.svg" width={24} height={24} alt="bolt icon" />
                    <span className="text-white">رایگان شروع کن!</span>
                </Link>
                <Link href={"/about"} className="bg-white flex justify-center items-center gap-2 p-1.5 md:px-4 md:py-3 rounded-xl mt-3 md:mt-0 md:mr-4 border-black border w-full md:w-auto">
                    <span className="text-black">درباره کانسپتو</span>
                    <Image src="/chevron_left.svg" width={24} height={24} alt="chevron left icon" />
                </Link>
            </div>
            <div id='hero-image' className='flex justify-center mt-10'>
                <Image src={"/hero.png"} width={1200} height={675} alt='hero section image' className='hidden lg:block'/>
                <Image src={"/hero-mobile.png"} width={1200} height={675} alt='hero section image' className='block lg:hidden max-w-100' />
            </div>
        </div>
    )
}
