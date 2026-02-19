import React from "react"


export default function Navbar() {
    const [sidebarOpen, setSidebarOpen] = React.useState(false);

    return (
        <header className="flex flex-row justify-between items-center fixed w-full top-0 px-6 sm:px-20 py-2 bg-brown-300">
            <button className="text-orange font-family-title font-bold text-3xl cursor-pointer" 
            onClick={() => {
                document.getElementById('hero')?.scrollIntoView({ behavior: "smooth" })
            }}>Life Coffee</button>

            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="sm:hidden">
                <i className="fa-solid fa-bars text-brown-100"></i>
            </button>
            
            <nav className={`
                absolute top-9 right-0 max-sm:w-full bg-brown-300
                flex flex-col items-center gap-8 py-10 sm:py-2 transform transition-all ease-in-out 
                ${sidebarOpen 
                    ? "translate-x-0 opacity-100" 
                    : "translate-x-full opacity-0 pointer-events-none"
                }
                sm:relative sm:top-0 sm:flex sm:flex-row sm:translate-x-0 sm:opacity-100 sm:pointer-events-auto
                `}>
                <ul className="flex flex-col text-center sm:flex-row gap-5">
                    <li>
                        <button className="text-brown-100 hover:text-orange border-b border-transparent hover:border-orange transition-all duration-300 cursor-pointer" onClick={() => {
                            document.getElementById("sobre")
                            setSidebarOpen(false)
                        }}>Sobre</button>
                    </li>
                    <li>
                        <button className="text-brown-100 hover:text-orange border-b border-transparent hover:border-orange transition-all duration-300 cursor-pointer" onClick={() => {
                            document.getElementById('cardapio')
                        }}>Cardápio</button>
                    </li>
                </ul>
                <a href="#contato" className="text-white text-xl bg-orange px-5 py-1 rounded-2xl text-center hover:bg-orange/80 transition-all duration-300 cursor-pointer">Contato</a>
            </nav>
        </header>
    )
}