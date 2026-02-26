import { CircleCheck, CircleX } from "lucide-react"

function Cross() {
    return <CircleX className="size-4 text-red-600"></CircleX>
}
function Tick() {
    return <CircleCheck className="size-4 text-green-600"></CircleCheck>
}

export function DifferenceTable() {

    return <div className="md:px-24 px-5 md:py-6 md:pt-0 py-2 flex md:flex-row flex-col justify-center items-center  md:gap-10 gap-4">

        <div className="bg-gray-700/20 w-68 p-6 md:h-76 h-auto rounded-sm ">
            <div className="text-3xl font-semibold text-gray-800/70 ">
                Local Vendors
            </div>

              <div className="flex justify-between mt-8 text-gray-700/70">
                <div>
                    Fixed Weekly Rates
                </div>
                <div>
                    <Cross/>
                </div>
            </div>

            <div className="flex justify-between  text-gray-700/70">
                <div>
                    Same Day Replacement
                </div>
                <div>
                    <Cross/>
                </div>
            </div>
             <div className="flex justify-between  text-gray-700/70">
                <div>
                    GST Bills
                </div>
                <div>
                    <Cross/>
                </div>
            </div>
             <div className="flex justify-between  text-gray-700/70">
                <div>
                    Credit
                </div>
                <div>
                    <Tick/>
                </div>
            </div>
             <div className="flex justify-between  text-gray-700/70">
                <div>
                    All items with one vendor
                </div>
                <div>
                    <Cross/>
                </div>
            </div>

           
            

        </div>
       
        <div className="bg-[#a8e2ff] w-68 p-6 md:h-76 h-auto rounded-sm ">
            <div className="text-3xl font-semibold text-logo">
                Quikcrats
            </div>

              <div className="flex justify-between mt-8 text-logo/70">
                <div>
                    Fixed Weekly Rates
                </div>
                <div>
                    <Tick/>
                </div>
            </div>

            <div className="flex justify-between  text-logo/70">
                <div>
                    Same Day Replacement
                </div>
                <div>
                    <Tick/>
                </div>
            </div>
             <div className="flex justify-between  text-logo/70">
                <div>
                    GST Bills
                </div>
                <div>
                    <Tick/>
                </div>
            </div>
             <div className="flex justify-between  text-logo/70">
                <div>
                    Credit
                </div>
                <div>
                    <Tick/>
                </div>
            </div>
             <div className="flex justify-between  text-logo/70">
                <div>
                    All items with one vendor
                </div>
                <div>
                    <Tick/>
                </div>
            </div>

           
            

        </div>
    </div>
}