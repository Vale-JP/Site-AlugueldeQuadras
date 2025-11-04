class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #000000;
                    color: white;
                    padding: 3rem 2rem;
                }
                
                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                }
                
                .footer-section h3 {
                    color: #FFD700;
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: 1.5rem;
                    margin-bottom: 1rem;
                    letter-spacing: 1px;
                }
                
                .footer-section p {
                    margin-bottom: 0.5rem;
                    line-height: 1.6;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1rem;
                }
                
                .social-links a {
                    color: white;
                    background-color: #333;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                }
                
                .social-links a:hover {
                    background-color: #FFD700;
                    color: black;
                    transform: translateY(-3px);
                }
                
                .copyright {
                    text-align: center;
                    padding-top: 2rem;
                    margin-top: 2rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                @media (max-width: 768px) {
                    .footer-content {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
            
            <footer>
                <div class="footer-content">
                    <div class="footer-section">
                        <h3>VôleiPro</h3>
                        <p>As melhores quadras de vôlei da região, com estrutura profissional e ambiente acolhedor para jogadores de todos os níveis.</p>
                        <div class="social-links">
                            <a href="#"><i data-feather="instagram"></i></a>
                            <a href="#"><i data-feather="facebook"></i></a>
                            <a href="#"><i data-feather="twitter"></i></a>
                            <a href="#"><i data-feather="youtube"></i></a>
                        </div>
                    </div>
                    
                    <div class="footer-section">
                        <h3>Horário de Funcionamento</h3>
                        <p>Segunda a Sexta: 8h às 22h</p>
                        <p>Sábado: 8h às 20h</p>
                        <p>Domingo: 9h às 18h</p>
                    </div>
                    
                    <div class="footer-section">
                        <h3>Contato</h3>
                        <p><i data-feather="map-pin"></i> Av. das Praias, 1234 - Praia Grande/SP</p>
                        <p><i data-feather="phone"></i> (13) 3456-7890</p>
                        <p><i data-feather="mail"></i> contato@voleipro.com.br</p>
                    </div>
                </div>
                
                <div class="copyright">
                    <p>&copy; 2024 VôleiPro. Todos os direitos reservados.</p>
                </div>
            </footer>
            
            <script>
                feather.replace();
            </script>
        `;
    }
}
customElements.define('custom-footer', CustomFooter);