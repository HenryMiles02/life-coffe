

export default function Footer() {

    return (
        <footer id="contato" className="bg-brown-300 flex flex-col items-center text-center text-brown-100 py-10 px-6 sm:px-20 gap-3">
            <h2 className="text-2xl text-orange text-family-title">Contato</h2>
            <div className="flex flex-row gap-5 text-2xl">
                <a href="#"><i className="fab fa-instagram transition-all hover:text-orange"></i></a>
                <a href="#"><i className="fab fa-facebook transition-all hover:text-orange"></i></a>
                <a href="https://wa.me/554888049678" target="_blank"><i className="fab fa-whatsapp transition-all hover:text-orange"></i></a>
            </div>

            <div className="info">
                <a href="#">Email: lifecoffee@gmail.com</a>
                <p>Endereço: Rua dos Sonhos, 123 - Vila da Inspiração</p>
            </div>
            <p>&copy; 2025 Life Coffee - Todos os direitos reservados.</p>
        </footer>
    )
}