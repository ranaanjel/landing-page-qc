
export function QA( {Q, A} : {Q:String, A:String}) {
    return <div className="bg-light/20 md:mx-24 mx-5 md:my-4 mb-2 py-2 px-3 rounded-sm ">
            <div>
                Q : {Q}
            </div>
            <div className="text-logo/80">
                A : {A}
            </div>
    </div>
}