class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background-color: rgba(0, 0, 0, 0.9);
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    position: fixed;
                    width: 100%;
                    top: 0;
                    z-index: 1000;
                    backdrop-filter: blur(5px);
                    border-bottom: 2px solid #FFD700;
                }
                
                .logo {
                    color: #FFD700;
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: 2rem;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                ul {
                    display: flex;
                    gap: 2rem;
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }
                
                a {
                    color: white;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 1.1rem;
                    position: relative;
                    padding: 0.5rem 0;
                }
                
                a::after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 2px;
                    bottom: 0;
                    left: 0;
                    background-color: #FFD700;
                    transition: width 0.3s ease;
                }
                
                a:hover::after {
                    width: 100%;
                }
                
                .active a::after {
                    width: 100%;
                }
                
                .mobile-menu-btn {
                    display: none;
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                }
                
                @media (max-width: 768px) {
                    nav {
                        padding: 1rem;
                    }
                    
                    ul {
                        position: fixed;
                        top: 70px;
                        left: 0;
                        width: 100%;
                        background-color: rgba(0, 0, 0, 0.95);
                        flex-direction: column;
                        gap: 0;
                        padding: 1rem 0;
                        clip-path: circle(0px at 90% -10%);
                        transition: clip-path 0.5s ease-out;
                    }
                    
                    ul.open {
                        clip-path: circle(1000px at 90% -10%);
                    }
                    
                    li {
                        padding: 1rem 2rem;
                        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    }
                    
                    .mobile-menu-btn {
                        display: block;
                    }
                }
            </style>
            
            <nav>
                <a href="/" class="logo">
                    <i data-feather="volleyball"></i>
                    VôleiPro
                </a>
                
                <button class="mobile-menu-btn">
                    <i data-feather="menu"></i>
                </button>
                
                <ul>
                    <li class="active"><a href="/">Home</a></li>
                    <li><a href="/sobre.html">Sobre Nós</a></li>
                    <li><a href="/quadras.html">Nossas Quadras</a></li>
                    <li><a href="/reservas.html">Reservas</a></li>
                    <li><a href="/contato.html">Contato</a></li>
                </ul>
            </nav>
            
            <script>
                feather.replace();
                
                // Mobile menu toggle
                const nav = this.shadowRoot.querySelector('nav');
                const menuBtn = nav.querySelector('.mobile-menu-btn');
                const menu = nav.querySelector('ul');
                
                menuBtn.addEventListener('click', () => {
                    menu.classList.toggle('open');
                });
            </script>
        `;
    }
}
customElements.define('custom-navbar', CustomNavbar);