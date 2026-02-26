

import Image from "next/image";
import {HeadsetIcon} from "lucide-react"

// md:px-24 px-5 md:py-10 py-2
export const Footer = (() => {

    return <div className="min-h-36 w-full bg-logo p-4 pb-6 md:px-24 px-6 text-white mt-8 ">

        <div className="flex justify-between">
            <div>
                <div className="text-xs font-normal my-1">Company</div>
                <div className="text-lg mb-2">Quikcrats Service Private Limited</div>
                <div className="text-[10px]">
                    Ground Floor, RZ E-121, Nihal Vihar, Nangloi <br/>New Delhi - 110041
                </div>
                <div className="text-[10px] flex items-center gap-1">
                    <HeadsetIcon className="size-3 text-white"/> +91 8287470325
                </div>
            </div>
            <div>
                <Image placeholder="blur" blurDataURL="/blur.jpg" src={"/logo.png"} alt="company_logo" className="" height={60} width={60}/>
            </div>
        </div>
        <div className="md:text-end w-full text-xs text-center mt-4 md:mt-0">
            Copyright &copy; Quikcrats All Rights Reserverd T&C*
        </div>
    </div>
})