
function main() {

(function () {
   'use strict';

   /* ==============================================
  	Testimonial Slider
  	=============================================== */ 

  	$('a.page-scroll').click(function() {
        if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {
          var target = $(this.hash);
          target = target.length ? target : $('[name="' + this.hash.slice(1) + '"]');
          if (target.length) {
            var foco = this.getAttribute('data-foco');
            $('html,body').animate({
              scrollTop: target.offset().top - 40
            }, 900).promise().done(function() {
              // Atalho "News": o foco vai para o título do bloco só ao fim da rolagem, sem um segundo salto
              var campo = foco && document.getElementById(foco);
              if (campo) campo.focus({ preventScroll: true });
            });
            return false;
          }
        }
      });
	  
	/*====================================
    Preloader
    ======================================*/
	
  	$(window).load(function() {

   	// will first fade out the loading animation 
    	$("#status").fadeOut("slow"); 

    	// will fade out the whole DIV that covers the website. 
    	$("#preloader").delay(500).fadeOut("slow").remove();      

  	}); 
	
    /*====================================
    Show Menu
    ======================================*/
    $(window).bind('scroll', function() {
        var navHeight = $(window).height() - 500;
        if ($(window).scrollTop() > navHeight) {
            $('.navbar-default').addClass('on');
        } else {
            $('.navbar-default').removeClass('on');
        }
    });

    $('body').scrollspy({ 
        target: '.navbar-default',
        offset: 80

  	});

    /*====================================
    Menu: recolhido e "Mais" (spec site-navigation)
    ======================================*/
    var $menuCollapse = $('#bs-example-navbar-collapse-1');
    var $mais = $('#nav-mais');
    var $maisToggle = $mais.children('.dropdown-toggle');

    function fecharMais() {
        if ($mais.hasClass('open')) $maisToggle.dropdown('toggle');
    }

    // No menu recolhido, tocar numa seção fecha o menu
    $('#menu a.page-scroll').on('click', function() {
        if ($menuCollapse.hasClass('in')) $menuCollapse.collapse('hide');
    });

    // Fechar o menu recolhido fecha também o "Mais"
    $menuCollapse.on('hidden.bs.collapse', fecharMais);

    // Teclado dentro do "Mais": Esc fecha e devolve o foco; Tab depois do último item fecha
    $mais.find('.dropdown-menu').on('keydown', 'a', function(e) {
        if (e.which === 27) {
            e.preventDefault();
            fecharMais();
            $maisToggle.trigger('focus');
        } else if (e.which === 9 && !e.shiftKey && $(this).closest('li').is(':last-child')) {
            fecharMais();
        }
    });

  	/*====================================
    Portfolio Isotope Filter
    ======================================*/
    $(window).load(function() {
        var $container = $('.portfolio-items');
        $container.isotope({
            filter: '*',
            animationOptions: {
                duration: 750,
                easing: 'linear',
                queue: false
            }
        });
        $('.cat a').click(function() {
            $('.cat .active').removeClass('active');
            $(this).addClass('active');
            var selector = $(this).attr('data-filter');
            $container.isotope({
                filter: selector,
                animationOptions: {
                    duration: 750,
                    easing: 'linear',
                    queue: false
                }
            });
            return false;
        });

    });

  	/*====================================
    CounterUp
    ======================================*/	

	$(document).ready(function( $ ) {
		if($("span.count").length > 0){	
			$('span.count').counterUp({
					delay: 10, // the delay time in ms
			time: 1500 // the speed time in ms
			});
		}
	});
	
	/*====================================
    WOW JS
    ======================================*/	

	$(window).load(function() {
	new WOW().init();
	//smoothScroll
	if (typeof smoothScroll !== 'undefined') {
		smoothScroll.init();
	}
			});

}());


}
main();