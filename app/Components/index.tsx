import Link from "next/link"
import Image from "next/image"
export function Header() {
    return (
        <header className="flex px-2 py-4 bg-zinc-900 text white">
            <div className="flex items-center justify-between w-full mx-auto maxx-w 7X1">
                <div className="text-white">
                    <Image
                        src="/logo.png"
                        width={120}
                        height={120}
                        alt="coral"
                        className="m-2"
                    />
                </div>
                    <div className="text-4xl font-extrabold text-left text-white gap-90">
                    <h1> JV IMPORTS</h1>
                    </div>
                <nav>

                    <ul className="flex text-white items-center justify-center gap-2">
                        <li>
                            <Link rel="stylesheet" href="/">HOME</Link>
                        </li>
                        <li>
                            <Link rel="stylesheet" href="/Contatos">CONTATO</Link>
                        </li>

                        <li>
                            <Link rel="stylesheet" href="/Produtos">PRODUTO</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        
        </header>
)
}

export function Footer() {
    return (
    <footer>
   <div className="flex items-center justify-between w-full mx-auto maxx-w 7X1 bg-black text-white">     
        <p>CONTATO: (15)99988-0909</p>
    </div>
    </footer>
    )
}