import Image from "next/image"

export function Callout({ title, content, iconURL}: {title:string, content:string, iconURL:string}) {

    // console.log(stars, isFloat, star)

    return <div className="gap-4 justify-between flex-col flex bg-[#a8e2ff] w-68 h-auto min-h-72 md:min-w-56 py-4 md:px-10 px-5 relative rounded-b-[30%] "> 

        <div>
            <div className="my-4  text-2xl font-medium underline decoration-4 underline-offset-2 decoration-light text-center md:text-left">
                {title}
        </div>
        <div className="text-lg text-logo/80">
            {content}
        </div>
        </div>
        
        <div className="flex justify-center">
            <Image alt="image"src={iconURL} width={80} height={80}></Image>
        </div>
        </div>

}