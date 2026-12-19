<footer class="news228-footer">
    <div class="footer-main">
        <div class="container">
            <div class="row g-4">

                <!-- Présentation et réseaux sociaux -->
                <div class="col-lg-3 col-md-6">
                    <div class="footer-brand">
                        <a href="/" class="footer-logo">
                            <img src="/assets/images/logo-news228.png" alt="News228">
                        </a>

                        <p class="footer-description">
                            News228, votre média d'information au Togo et dans le monde.
                            Retrouvez toute l'actualité politique, économique, sociale,
                            culturelle et sportive en temps réel.
                        </p>

                        <h3 class="footer-heading">Suivez-nous</h3>

                        <div class="footer-socials">
                            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="X"><i class="fab fa-x-twitter"></i></a>
                            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                            <a href="#" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                        </div>
                    </div>
                </div>

                <!-- Liens utiles -->
                <div class="col-lg-2 col-md-6">
                    <h3 class="footer-heading">Liens utiles</h3>

                    <ul class="footer-links">
                        <li><a href="/">Accueil</a></li>
                        <li><a href="/a-propos">À propos</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/publicite">Publicité</a></li>
                        <li><a href="/mentions-legales">Mentions légales</a></li>
                        <li><a href="/politique-confidentialite">Confidentialité</a></li>
                    </ul>
                </div>

                <!-- Articles populaires -->
                <div class="col-lg-4 col-md-6">
                    <h3 class="footer-heading">Articles populaires</h3>

                    <articles-populars></articles-populars>
                </div>

                <!-- Catégories, tags et newsletter -->
                <div class="col-lg-3 col-md-6">

                    <div class="footer-section">
                        <h3 class="footer-heading">Catégories populaires</h3>

                        <ul class="footer-category-list">
                           <category-populars></category-populars>
                        </ul>
                    </div>
                </div>

                 <div class="col-lg-3 col-md-12">
                     <div class="footer-newsletter">
                        <h3 class="footer-heading">Newsletter</h3>
                        <p>Recevez les dernières actualités directement dans votre boîte mail.</p>

                        <newsletter></newsletter>
                    </div>
                </div>

                <div class="col-lg-6 col-md-6">
                     <div class="footer-section">
                        <h3 class="footer-heading">Tags populaires</h3>

                        <div class="footer-tags">
                            <tags-populars></tags-populars>
                        </div>
                    </div>

                   
                </div>
               
                <div class="col-lg-3 col-md-6">
                     <div class="footer-partner">
                        <h3 class="footer-heading">Nos partenaires</h3>
                        <div class=row>
                            <div class="col-lg-6 col-md-6">
                                <a href="https://www.togoactualite.com" class="partner-logo">
                                    <img src="/assets/images/logo-togoactualite.png" alt="Site partenaire">
                                </a>
                            </div>
                            <div class="col-lg-6 col-md-6">
                                <a href="https://www.togoactu.com" class="partner-logo">
                                    <img src="/assets/images/logo-togoactu.png" alt="Site partenaire">
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Bas du footer -->
    <div class="footer-bottom">
        <div class="container">
            <div class="footer-bottom-content">
                <p>
                    © 2026 <strong>News228</strong>. Tous droits réservés.
                </p>

                <div class="footer-bottom-links">
                    <a href="/mentions-legales">Mentions légales</a>
                    <a href="/contact">Contact</a>
                    <a href="#top">Retour en haut <i class="fas fa-arrow-up"></i></a>
                </div>
            </div>
        </div>
    </div>
</footer>

@push('styles')
<link  rel="stylesheet" type="text/css" href="/assets/css/includes/footer.css">
@endpush
