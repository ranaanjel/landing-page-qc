import Image from "next/image"

export function Testimonial({star, name, restaurantName, position, title, feedback, serving, photo}: {star:number,name:string, restaurantName:string, position:string, title:string, feedback:string, serving:string, photo:string}) {

    // no of stars
    
    let isFloat = parseInt(String(star)) != star;

    let stars = new Array(parseInt(String(star))).fill(0) ;

    // console.log(stars, isFloat, star)

    return <div className=" justify-between  flex-col flex bg-[#a8e2ff] w-72 h-auto min-h-96 md:min-w-96 md:w-md py-4 md:px-10 px-5 md:text-left text-center"> 

        <div>
            <div className="flex justify-center my-2"> 
            {
                stars.map((m,index) => {
                    return <div key={index}>
                        <Image src={"/star.png"} alt="star" width={40} height={40}></Image>
                    </div>
                })
            }
            {isFloat ? <div>
 <Image src={"/half-star.png"} alt="star" width={20} height={20}></Image> 
            </div>
                       : null}
        </div>

        <div className="mt-4 text-sm text-gray-600/80 underline decoration-2 underline-offset-2 decoration-white/50">
            Serving since <span>{serving}</span>
        </div>

        <div className="my-4 font-medium underline decoration-4 underline-offset-2 decoration-light">
                {title}
        </div>
        <div className="text-xs">
            {feedback.split("<br>").map(m=>{
                return <div key={m} className=" mt-2 ">
                    {m}
                </div>
            })}
        </div>
        </div>

        <div className="flex justify-start md:gap-5 gap-2 items-end h-28">
            <div className="">
                {
                    photo == "empty" ? <div className="rounded-full bg-gray-400 h-25 w-25 ">
                    </div> : <div>
                        <Image src={photo} alt=""></Image>
                    </div>
                }
            </div >    
              <div className="mb-2 text-left">
                  <div className="text-sm">
                    {name}
                </div>
                <div className="text-xs">
                    Owner, {restaurantName}
                </div>

              </div>
            </div>
        </div>

}
     

       