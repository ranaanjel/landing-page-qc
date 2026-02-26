export function Header({text, idValue}:{text:String, idValue?:string}) {

    return <div id={idValue} className="md:px-24 px-5 md:py-8 py-5 z-2 md:text-5xl text-2xl text-logo">
        {
            text
        }
    </div>
}