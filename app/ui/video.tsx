export function Video() {
    return <div className="w-screen md:h-11/12 h-10/12 absolute z-0 overflow-hidden">
        <video src="/output-compress.mp4" playsInline poster="./thumbnail.png" autoPlay loop muted preload="metadata" className="w-full h-full object-cover" ></video>
        <div className="w-full h-full absolute z-1 top-0 bg-blue-800/50">
        </div>
    </div>
}