import Link from "next/link"

export function Button({type,text, action, Icon}:{type:String,text:String, action:"call"|"whatsapp", Icon?:React.ReactElement | undefined
}) {

    //primary
    const PRIMARY = "bg-white text-logo border-logo border-1 "
    //secondary
    const SECONDARY = "bg-logo text-white border-white border-1 "

    const TEL = "tel:+918287470344";
    const WA = "https://wa.me/8287470325?text=I want to order !"




    return <div className={`${type=="primary" ? PRIMARY : SECONDARY}` + " inline-flex flex-between text-center px-4 py-2 rounded-sm text-md gap-2 cursor-pointer md:px-6 md:py-3  md:text-lg " + `${text == "Order us" ? "mt-20":""}`}>
        <Link href={action == "whatsapp"? WA : TEL}>{
            text
        }</Link>
        <span>
            {Icon ? Icon : null}
</span>
    </div>
}