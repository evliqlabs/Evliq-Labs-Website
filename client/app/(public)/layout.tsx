import Navbar from "./_components/Navbar";

export default function LayoutPublic({children}: {children: React.ReactNode}) {
    return (
        <div className="bg-evliqBackground">
            <Navbar />
           <main className=" mb-32">
           {children}  
           </main>
        </div>
    )
}