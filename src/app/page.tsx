import Image from "next/image";

export default function Home() {
    return (
        <div className="max-w-full h-screen flex flex-col justify-center items-center">
            <div className="bg-amber-50 p-8 w-72 shadow-md rounded-xl flex flex-col justify-center items-center">
                <Image className="rounded-xl" src="/image-qr-code.png" width={200} height={200} alt="QR Code" />
                <h2 className="font-bold text-black text-lg text-center mb-2 mt-2">
                    Improve your-front-end skills by building projects
                </h2>
                <h3 className="font-semibold text-gray-400 text-center mb-2 mt-2">
                    Scan the QR code to visit Frontend Mentor and take your coding skills to the next level
                </h3>
            </div>
        </div>
            
    );
}
