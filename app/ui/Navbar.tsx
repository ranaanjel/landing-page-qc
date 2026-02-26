import Link from "next/link";

export function NavBar() {

    const link = "hover:underline hover:decoration-4 hover:decoration-blue-400 hover:underline-offset-3"

    return <div className="text-white flex justify-between items-center">
    <div className="md:text-4xl text-2xl font-medium tracking-tighter">
            Quikcrats
        </div>
        <div className="flex md:gap-4 gap-2 text-sm mg:text-xl justify-end items-baseline ">
            <Link href={"#benefit"} className={link}>Benefits</Link>
            <Link href={"#price"} className={link}>Price</Link>
            <Link href={"#faq"} className={link}>FAQ</Link>
        </div>
    </div>
}