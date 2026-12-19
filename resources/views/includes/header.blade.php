<div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasMenu">
	<div class="offcanvas-header justify-content-end">
		<button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
	</div>
	<div class="offcanvas-body d-flex flex-column pt-0">
		<div>
			<a class="navbar-brand" href="/">
				<img class="navbar-brand-item light-mode-item" src="/assets/images/logo-news228.png" style="height: 85px; width: 170px; object-fit: cover;" alt="logo togoactualite">
			</a> <br>
			<!-- Nav START -->
			<ul class="nav d-block flex-column my-4">
				<li class="nav-item h5">
					<a class="nav-link" href="/">Accueil</a>
				</li>
				<li class="nav-item h5">
					<a class="nav-link" href="/about">A propos</a>
				</li>
                <li class="nav-item h5">
					<a class="nav-link" href="/privacy">Confidentialité</a>
				</li>
                <li class="nav-item h5">
					<a class="nav-link" href="/terms">Conditions d'utilisations</a>
				</li>
				<li class="nav-item h5">
					<a class="nav-link" href="/contact">Contactez Nous</a>
				</li>
				<li class="nav-item h5">
                    {{-- <off-canvas></off-canvas> --}}
                </li>
                
			</ul>
			<!-- Nav END -->
		</div>
		<div class="mt-auto pb-3">
			<!-- Address -->
			<p class="text-body mb-2 fw-bold">Nous sommes News 228, l’info du togo en ligne.</p>
			<p>Email: <a href="mailto:contact@togoactualite.com" class="text-reset"><u>contact@togoactualite.com</u></a></p>
			<p>Heures de services:
				Lundi à Vendredi de  9:30am à 6:30 pm
				<br>
			</p>
		</div>
	</div>
</div>
<!-- Offcanvas END -->
<div class="navbar-top d-none d-lg-block bg-news-228">
	<div class="container-fluid">
		<div class="d-md-flex justify-content-between align-items-center">
			
			<!-- Top bar right -->
			<div class="d-flex align-items-center">
				<ul class="nav">
					<li class="nav-item">
						<a class="nav-link text-white px-2 fs-5" href="https://www.facebook.com/Togoactualite-148480121847124" target="_blank"><i class="fab fa-facebook-square"></i></a>
					</li>
					<li class="nav-item">
						<a class="nav-link text-white px-2 fs-5" href="https://twitter.com/Togoactualite" target="_blank"><i class="fab fa-twitter-square"></i></a>
					</li>
					<li class="nav-item">
						<a class="nav-link text-white px-2 fs-5" href="https://fr.linkedin.com/in/togoactualite-togo-actualit%C3%A9-3a076648" target="_blank"><i class="fab fa-linkedin"></i></a>
					</li>
					<li class="nav-item">
						<a class="nav-link text-white px-2 fs-5" href="https://youtube.com" target="_blank"><i class="fab fa-youtube-square"></i></a>
					</li>
					<li class="nav-item">
						<a class="nav-link text-white ps-2 pe-0 fs-5" href="https://wa.link/qf0v9s" target="_blank"><i class="fab fa-whatsapp fa-fw me-2"></i></a>
					</li>
				</ul>
			</div>
			<!-- Top bar left -->
			<ul class="nav">
				<li class="nav-item">
					<a class="nav-link text-white ps-0" href="/about">A propos</a>
				</li>
				<li class="nav-item">
					<a class="nav-link text-white" href="/privacy">Confidentialité</a>
				</li>
				<li class="nav-item">
					<a class="nav-link text-white" href="/terms">Conditions d'utilisations</a>
				</li>
				<li class="nav-item">
					<a class="nav-link text-white" href="/contact">Contactez Nous</a>
				</li>
				<li class="nav-item">
					{{-- <in-first-menu></in-first-menu> --}}
				</li>
			</ul>
			<div>
				<p class="mb-0 text-white">{{ \Carbon\Carbon::now()->isoFormat('LL') }}</p>
			</div>
			
		</div>
		<!-- Divider -->
		<div class="border-bottom border-secondary opacity-2"></div>
	</div>
</div>  
<div class="container">
	<div class="d-sm-flex justify-content-sm-between align-items-sm-center my-2">
		<!-- Logo START -->
		<div class="row g-4"> 
			<a class="navbar-brand d-block" href="/">
				<img class="navbar-brand-item light-mode-item" src="/assets/images/logo-news228.png" alt="logo news228" style="height: 95px; width: 190px; object-fit: cover;">
			</a>
		</div>
	</div>
</div>

<!-- Navbar START -->
<div class="container navbar-sticky header-static">
	<nav class="navbar navbar-light bg-light navbar-expand-lg">
		<div class="container">
			<div class="w-100 d-flex">

				<!-- Responsive navbar toggler -->
				<button class="navbar-toggler me-auto" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
					<span class="text-muted h6 ps-3">MENU</span>
					<span class="navbar-toggler-icon"></span>
				</button>

				<!-- Main navbar START -->
				<div class="collapse navbar-collapse" id="navbarCollapse">
					<ul class="navbar-nav navbar-nav-scroll navbar-lh-sm" >

						<li class="nav-item">
							<a style="font-size: 13px;" class="nav-link  " href="/"  id="homeMenu">Accueil</a>
						</li>

						<li class="nav-item dropdown dropdown-fullwidth">
							<a style="font-size: 13px" class="nav-link  dropdown-toggle" href="#"  id="megaMenu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Politique</a>
							<div class="dropdown-menu" aria-labelledby="megaMenu" >
								<div>
									<politique-header></politique-header>
								</div>
							</div>
						</li>

						<!-- Nav item 3 Post -->
						<li class="nav-item dropdown dropdown-fullwidth">
							<a style="font-size: 13px" class="nav-link  dropdown-toggle" href="#"  id="megaMenu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Afrique</a>
							<div class="dropdown-menu" aria-labelledby="megaMenu">
								<div>
									<afrique-header></afrique-header>
								</div>
							</div>
						</li>

						<li class="nav-item dropdown dropdown-fullwidth">
							<a style="font-size: 13px" class="nav-link  dropdown-toggle" href="#"  id="megaMenuH" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Société</a>
							<div class="dropdown-menu" aria-labelledby="megaMenuH">
								<div>
									<societe-header></societe-header> 
								</div>
							</div>
						</li>
						<li class="nav-item dropdown dropdown-fullwidth">
							<a style="font-size: 13px" class="nav-link  dropdown-toggle" href="#"  id="megaMenu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Sports</a>
							<div class="dropdown-menu" aria-labelledby="megaMenu">
								<div>
									<sports-header></sports-header> 
								</div>
							</div>
						</li>

						<li class="nav-item dropdown dropdown-fullwidth">
							<a style="font-size: 13px" class="nav-link  dropdown-toggle" href="#"  id="megaMenu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Chroniques</a>
							<div class="dropdown-menu" aria-labelledby="megaMenu">
								<div>
									<chroniques-header></chroniques-header>
								</div>
							</div>
						</li>
 
						<li class="nav-item dropdown">
                            <a style="font-size: 13px" class="nav-link  dropdown-toggle" href="#"  id="megaMenu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Rubriques+</a>
							<ul class="dropdown-menu" aria-labelledby="homeMenu">
								<rubriques-header></rubriques-header>
							</ul> 
                        </li>
						 
					</ul>
				</div>
				<!-- Main navbar END -->

				<!-- Nav right START -->
				<div class="nav flex-nowrap align-items-center me-2">

					

					<div class="nav-item dropdown nav-search dropdown-toggle-icon-none">
						<a class="nav-link pe-0 dropdown-toggle" role="button" href="#" id="navSearch" data-bs-toggle="dropdown" aria-expanded="false">
							<i class="bi bi-search fs-4"> </i>
						</a>
						<div class="dropdown-menu dropdown-menu-end shadow rounded p-2" aria-labelledby="navSearch">
						<form class="input-group" action="/search-posts" method="GET">
							<input class="form-control border-success" name="query" type="search" placeholder="Recherche..." aria-label="Search">
							<button class="btn btn-success m-0" type="submit"><i class="bi bi-search"> </i></button>
						</form>
						</div>
					</div>

					{{-- <in-second-menu></in-second-menu> --}}

					<!-- Offcanvas menu toggler -->
					<div class="nav-item">
						<a style="font-size: 13px" class="nav-link  pe-0" data-bs-toggle="offcanvas" href="#offcanvasMenu" role="button" aria-controls="offcanvasMenu">
							<i class="bi bi-text-right rtl-flip fs-2" data-bs-target="#offcanvasMenu"> </i>
						</a>
					</div>
				</div>
				<!-- Nav right END -->
			</div>
		</div>
	</nav>
</div>