(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        loop: true,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });

    
})(jQuery);


function playVideo() {
    var video = document.getElementById("myVideo");
    video.play();
}

// Call the playVideo function when the page loads
window.onload = function() {
    playVideo();
};

// Optional: Toggle play/pause functionality
function playPause() {
    var video = document.getElementById("myVideo");
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}


document.addEventListener("DOMContentLoaded", function() {
    var games = [
        { name: "Level 10", amount: 10, image: "img/g1.jpg" },
        { name: "BATTLEGROUNDS", amount: 15, image: "img/g2.png" },
        { name: "POKO", amount: 20, image: "img/g4.jpg" },
        { name: "Cards", amount: 90, image: "img/g5.jpg" },
        { name: "Pool Game", amount: 10, image: "img/g6.jpg" },
        { name: "Ludo", amount: 15, image: "img/g7.jpg" },
       
    ];

    var cart = [];

    // Populate game list
    var gameList = document.getElementById("game-list");
    games.forEach(function(game) {
        var card = document.createElement("div");
        card.classList.add("game-card");

        var img = document.createElement("img");
        img.classList.add("game-image");
        img.src = game.image;
        card.appendChild(img);

        var title = document.createElement("div");
        title.classList.add("game-title");
        title.textContent = game.name + " - $" + game.amount.toFixed(2);
        card.appendChild(title);

        card.addEventListener("click", function() {
            cart.push(game);
            updateCart();
        });

        gameList.appendChild(card);
    });

    document.getElementById("checkout").addEventListener("click", function() {
        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        var totalAmount = cart.reduce((total, item) => total + item.amount, 0);
        swal("Success!", "You have successfully paid $" + totalAmount.toFixed(2) + " for the game(s).", "success");
        cart = [];
        updateCart();
    });

    function updateCart() {
        var cartDetails = document.getElementById("game-details");
        cartDetails.innerHTML = "";

        if (cart.length === 0) {
            cartDetails.innerHTML = "<p>Your cart is empty.</p>";
            return;
        }

        var table = document.createElement("table");
        var headerRow = table.insertRow();
        headerRow.innerHTML = "<th>Game Name</th><th>Amount</th>";

        cart.forEach(function(item) {
            var row = table.insertRow();
            row.innerHTML = "<td>" + item.name + "</td><td>$" + item.amount.toFixed(2) + "</td>";
        });

        cartDetails.appendChild(table);
    }
});



