// Navigation mobile
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // Smooth scrolling pour les liens d'ancrage
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Gestion du formulaire d'inscription
    const registrationForm = document.getElementById('registrationForm');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validation du formulaire
            if (validateForm()) {
                // Récupération des données du formulaire
                const formData = collectFormData();
                
                // Sauvegarde des données dans le localStorage pour la page de paiement
                localStorage.setItem('registrationData', JSON.stringify(formData));
                
                // Affichage d'un message de confirmation
                showSuccessMessage();
                
                // Redirection vers la page de paiement après 2 secondes
                setTimeout(function() {
                    window.location.href = 'payment.html';
                }, 2000);
            }
        });
    }

    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.feature-card, .course-card, .hero-content, .hero-image');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Gestion du changement de navbar au scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
});

// Fonction de validation du formulaire
function validateForm() {
    const form = document.getElementById('registrationForm');
    const requiredFields = form.querySelectorAll('[required]');
    const termsCheckbox = document.getElementById('terms');
    
    let isValid = true;
    let errorMessages = [];

    // Réinitialiser les styles d'erreur
    clearErrorStyles();

    // Vérifier les champs requis
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#ef4444';
            errorMessages.push(`Le champ ${field.previousElementSibling.textContent.replace('*', '').trim()} est requis.`);
        } else {
            field.style.borderColor = '#10b981';
        }
    });

    // Vérification email
    const emailField = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value && !emailPattern.test(emailField.value)) {
        isValid = false;
        emailField.style.borderColor = '#ef4444';
        errorMessages.push('Veuillez entrer une adresse email valide.');
    }

    // Vérification téléphone
    const phoneField = document.getElementById('phone');
    const phonePattern = /^[\+]?[0-9\s\-\(\)]{8,}$/;
    if (phoneField.value && !phonePattern.test(phoneField.value)) {
        isValid = false;
        phoneField.style.borderColor = '#ef4444';
        errorMessages.push('Veuillez entrer un numéro de téléphone valide.');
    }

    // Vérifier les conditions générales
    if (!termsCheckbox.checked) {
        isValid = false;
        errorMessages.push('Vous devez accepter les conditions générales d\'utilisation.');
    }

    // Afficher les erreurs s'il y en a
    if (!isValid) {
        showErrorMessages(errorMessages);
    }

    return isValid;
}

// Fonction pour collecter les données du formulaire
function collectFormData() {
    const form = document.getElementById('registrationForm');
    const formData = new FormData(form);
    const data = {};

    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }

    // Ajouter la date d'inscription
    data.registrationDate = new Date().toISOString();
    
    // Calculer le prix basé sur le cours sélectionné
    const coursePrices = {
        'base': 450,
        'portrait': 680,
        'commercial': 920
    };
    
    data.price = coursePrices[data.course] || 450;
    
    return data;
}

// Fonction pour effacer les styles d'erreur
function clearErrorStyles() {
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '#e2e8f0';
    });
    
    // Supprimer les messages d'erreur existants
    const existingErrors = document.querySelectorAll('.error-message');
    existingErrors.forEach(error => error.remove());
}

// Fonction pour afficher les messages d'erreur
function showErrorMessages(messages) {
    const form = document.getElementById('registrationForm');
    
    // Créer le conteneur d'erreurs
    const errorContainer = document.createElement('div');
    errorContainer.className = 'error-message';
    errorContainer.style.cssText = `
        background: #fee2e2;
        border: 1px solid #fca5a5;
        border-radius: 0.5rem;
        padding: 1rem;
        margin-bottom: 1rem;
        color: #b91c1c;
    `;
    
    const errorList = document.createElement('ul');
    errorList.style.cssText = 'margin: 0; padding-left: 1.5rem;';
    
    messages.forEach(message => {
        const listItem = document.createElement('li');
        listItem.textContent = message;
        listItem.style.marginBottom = '0.25rem';
        errorList.appendChild(listItem);
    });
    
    errorContainer.appendChild(errorList);
    form.insertBefore(errorContainer, form.firstChild);
    
    // Scroll vers l'erreur
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Fonction pour afficher le message de succès
function showSuccessMessage() {
    const form = document.getElementById('registrationForm');
    
    // Créer le message de succès
    const successContainer = document.createElement('div');
    successContainer.className = 'success-message';
    successContainer.style.cssText = `
        background: #d1fae5;
        border: 1px solid #86efac;
        border-radius: 0.5rem;
        padding: 2rem;
        margin-bottom: 1rem;
        color: #065f46;
        text-align: center;
        animation: slideIn 0.5s ease-out;
    `;
    
    successContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 1rem;">
            <div style="width: 60px; height: 60px; background: #10b981; border-radius: 50%; display: flex; justify-content: center; align-items: center;">
                <i class="fas fa-check" style="color: white; font-size: 1.5rem;"></i>
            </div>
            <h3 style="margin: 0; color: #065f46; font-size: 1.25rem;">Inscription réussie !</h3>
            <p style="margin: 0; line-height: 1.6;">
                Merci pour votre inscription. Vous allez être redirigé vers la page de paiement dans quelques instants...
            </p>
            <div style="display: flex; align-items: center; gap: 0.5rem; color: #059669;">
                <i class="fas fa-spinner fa-spin"></i>
                <span>Redirection en cours...</span>
            </div>
        </div>
    `;
    
    // Ajouter l'animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    form.insertBefore(successContainer, form.firstChild);
    
    // Masquer le formulaire
    const formElements = form.querySelectorAll('.form-group, .btn');
    formElements.forEach(element => {
        if (!element.classList.contains('success-message')) {
            element.style.display = 'none';
        }
    });
    
    // Scroll vers le message de succès
    successContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Fonction de téléchargement de l'emploi du temps
function downloadSchedule() {
    // Créer un contenu d'emploi du temps factice
    const scheduleContent = `ACADÉMIE DE LA PHOTOGRAPHIE - EMPLOI DU TEMPS 2025

COURS DE BASE (8 semaines)
Lundi : 14h00 - 17h00 - Théorie et techniques de base
Mercredi : 14h00 - 17h00 - Pratique en studio
Samedi : 9h00 - 12h00 - Sortie photo extérieure

PORTRAIT PROFESSIONNEL (12 semaines)  
Mardi : 14h00 - 18h00 - Éclairage et mise en scène
Jeudi : 14h00 - 18h00 - Retouche et post-production
Samedi : 14h00 - 17h00 - Workshop pratique

PHOTOGRAPHIE COMMERCIALE (16 semaines)
Mercredi : 9h00 - 13h00 - Techniques avancées
Vendredi : 14h00 - 18h00 - Projet client
Samedi : 9h00 - 13h00 - Business et marketing

Pour plus d'informations : contact@academie-photo.fr
Téléphone : +225 xx xx xx xx xx`;

    // Créer et télécharger le fichier
    const blob = new Blob([scheduleContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'emploi-du-temps-academie-photo.txt';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    // Message de confirmation
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Téléchargé !';
    button.style.background = '#10b981';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
    }, 3000);
}