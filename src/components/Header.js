import Image from "next/image"
import Link from "next/link"

export default function Header() {
    return (
        <header className="p-6 grid lg:grid-rows-2 justify-center">
            <div className="grid grid-cols-2 lg:grid-cols-6 items-center justify-center" id="top-header">
                <div className="logo ml-6">
                    <Image src="/logo.svg" width={200} height={24} alt="concepto logo"/>
                </div>
                <div className="search col-span-2 hidden lg:block">
                    <Link href={"/search"}>
                        <div className="search-bar p-2 bg-gray-200 rounded-xl flex cursor-text">
                            <Image src="/search.svg" width={24} height={24} className="ml-2" alt="search icon" />
                            <span className="text-gray-500">جستجو برای کسب و کار</span>
                        </div>
                    </Link>
                </div>
                <div className="header-button lg:col-span-3 flex justify-end">
                    <Link href={"/get-started"} className="bg-blue-600 flex justify-center items-center gap-2 p-1.5 lg:px-4 lg:py-3 rounded-xl">
                        <Image src="/bolt.svg" width={24} height={24} alt="bolt icon"/>
                        <span className="text-white hidden lg:block">رایگان شروع کن!</span>
                    </Link>
                    <Link href={"/auth"} className="bg-white flex justify-center items-center gap-2 p-1.5 lg:px-4 lg:py-3 rounded-xl mr-4 border-black border">
                        <Image src="/login.svg" width={24} height={24} alt="login icon"/>
                        <span className="text-black hidden lg:block">ورود/ثبت نام</span>
                    </Link>
                </div>
                <div className="search row-span-1 col-span-2 mt-4 block lg:hidden">
                    <Link href={"/search"}>
                        <div className="search-bar p-2 bg-gray-200 rounded-xl flex cursor-text">
                            <Image src="/search.svg" width={24} height={24} className="ml-2" alt="search icon" />
                            <span className="text-gray-500">جستجو برای کسب و کار</span>
                        </div>
                    </Link>
                </div>
            </div>
            <div id="down-header" className="mt-4 hidden lg:block">
                <ul className="flex gap-8">
                    <li><Link href={"/companies"}>شرکت ها</Link></li>
                    <li><Link href={"/jobs"}>فرصت های شغلی</Link></li>
                    <li><Link href={"/events"}>اخبار و رویدادها</Link></li>
                    <li><Link href={"/about"}>درباره ما</Link></li>
                    <li><Link href={"/contact"}>تماس با ها</Link></li>
                </ul>
            </div>
            <hr className="border border-gray-200 w-full mt-3 block lg:hidden" />
        </header>
    )
}
