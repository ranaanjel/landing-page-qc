import Image from "next/image";

interface Itemlist {
    imageURL : string,
    itemName : string,
    mrp : string,
    quantity:string,
    price : string,
    unit : string,
    category:string,
}


export function RateListCard({title, description, imageURL, list, bgBody, bgTitle, }:{title:string, description:string, imageURL:string, list:any[], bgBody:string, bgTitle:string }) {

    let totalItem = list.length;
    let bodyClass = "relative mt-2 min-h-86 md:h-100 min-w-64 rounded-lg ";
    let titleClass = bgTitle;

    return <div className={bodyClass}>
    <CardHeader bgColor={bgBody} titleClass={titleClass} title={title} description={description} imageURL={imageURL}   />

    <div className="min-h-[38%]">
        {
           list.length > 0 ? list.map((item:Itemlist, index) => {

                let imageURL = item.imageURL;
                let itemName = item.itemName;

                let mrp = String(item.mrp);
                let quantity =  item.quantity;

                let discountPrice = item.price;
                let unit = item.unit;

                return <ProductItem key={index} unit={unit} quantity={quantity} discountPrice={discountPrice} mrp={mrp} itemName={itemName} imageURL={imageURL} />
            }) : <ProductItemSkeleton bgBody={bgBody} title={title}/>
        }
    </div>
    </div>
}


function ProductItem({ imageURL,itemName, mrp, discountPrice, quantity, unit}: any) {
  return (
    <section className="flex flex-row gap-2 px-8 py-2.5 leading-none  items-center justify-between bg-white border border-gray-500/40">
      <div className="flex gap-2 ">
        <Image
          width={100}
        height={100}
        src={imageURL}
        alt={"items"}
        className="object-contain shrink-0 aspect-square md:w-10 w-7"
      />
        <div className="flex flex-col gap-1 text-xs text-black">
          <div className="font-semibold whitespace-nowrap overflow-hidden overflow-ellipsis w-25  text-md lowercase">{itemName}</div>
            <span className="text-gray-500">{quantity} {unit}</span>
        </div>
      </div>
        <div className="flex flex-col gap-1 justify-between mt-1 text-xs font-medium text-black self-start">
           <span> {discountPrice}</span>
           <span className="text-gray-400 line-through">{mrp}</span>
        </div>
    </section>
  );
}
function ProductItemSkeleton({title, bgBody}:{title:string, bgBody:string}) {
  bgBody = String(bgBody)
  let createOne = title.toLocaleLowerCase() == "create one"

  return (<div className="bg-white rounded-b-sm flex flex-col gap-2 px-3.5 py-2.5 items-center justify-between animate-pulse    ">
    <section className="flex overflow-hidden gap-2.5 items-start px-3.5 py-2.5 leading-none bg-opacity-10 justify-between w-full">
      <div
        className=" bg-gray-600 aspect-square w-[25px] h-[25px]"
      ></div>
      <div>
        <div className="flex gap-3 text-xs text-black">
          <div className="bg-gray-600/50 w-25 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
        <div className="flex gap-5 justify-between mt-1 text-xs font-medium text-black">
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
      </div>
    </section>
     <section className="flex overflow-hidden gap-2.5 items-start px-3.5 py-2.5 leading-none bg-opacity-10 justify-between w-full">
      <div
        className=" bg-gray-600 aspect-square w-[25px] h-[25px]"
      ></div>
      <div>
        <div className="flex gap-3 text-xs text-black">
          <div className="bg-gray-600/50 w-25 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
        <div className="flex gap-5 justify-between mt-1 text-xs font-medium text-black">
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
      </div>
    </section>
     <section className="flex overflow-hidden gap-2.5 items-start px-3.5 py-2.5 leading-none bg-opacity-10 justify-between w-full">
      <div
        className=" bg-gray-600 aspect-square w-[25px] h-[25px]"
      ></div>
      <div>
        <div className="flex gap-3 text-xs text-black">
          <div className="bg-gray-600/50 w-25 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
        <div className="flex gap-5 justify-between mt-1 text-xs font-medium text-black">
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
      </div>
    </section>
     <section className="flex overflow-hidden gap-2.5 items-start px-3.5 py-2.5 leading-none bg-opacity-10 justify-between w-full">
      <div
        className=" bg-gray-600 aspect-square w-[25px] h-[25px]"
      ></div>
      <div>
        <div className="flex gap-3 text-xs text-black">
          <div className="bg-gray-600/50 w-25 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
        <div className="flex gap-5 justify-between mt-1 text-xs font-medium text-black">
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
      </div>
    </section>
     <section className="flex overflow-hidden gap-2.5 items-start px-3.5 py-2.5 leading-none bg-opacity-10 justify-between w-full">
      <div
        className=" bg-gray-600 aspect-square w-[25px] h-[25px]"
      ></div>
      <div>
        <div className="flex gap-3 text-xs text-black">
          <div className="bg-gray-600/50 w-25 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
        <div className="flex gap-5 justify-between mt-1 text-xs font-medium text-black">
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
          <div className="bg-gray-600/50 w-4 h-[10px]"></div>
        </div>
      </div>
    </section>
    </div>
  );
}

interface CardHeaderProp {
    titleClass:string,
    title:string,
    description:string,
    imageURL:string
    bgColor:string
}

function CardHeader({titleClass, title, description,  imageURL , bgColor}:CardHeaderProp) {
let bodyClass = "flex text-black relative px-6 pt-6 h-[35%] w-full overflow-hidden rounded-t justify-center gap-2  " + titleClass + " "+ bgColor;
     return <div className={bodyClass}>
      <div className="relative justify-start z-5 flex flex-col w-[60%] ">
        <h2 className="self-start text-4xl font-semibold ">
            {title}
        </h2> 
        <p className=" text-xl font-medium ">
            {description}
        </p>
      </div>
      <Image
        width={100}
        height={100}
        placeholder="blur"
        blurDataURL="/blur.jpg"
        src={imageURL}
        alt={title}
        className=" object-contain w-37.5"
      />
    </div>
}

