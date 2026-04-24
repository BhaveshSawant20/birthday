$(window).on('load', function () {
    $('.loading').fadeOut('fast');
    $('.container').fadeIn('fast');
});

$(document).ready(function () {

    let vw;

    // =========================
    // BALLOON ALIGN FUNCTION
    // =========================
    function alignBalloons() {
        let total = 9;
        vw = $(window).width() / 2;

        let balloonWidth = $('.balloons').outerWidth(true);
        let gap = balloonWidth + 20; // spacing buffer

        let start = vw - ((total - 1) / 2) * gap;

        for (let i = 1; i <= total; i++) {
            $("#b" + i + i).stop().animate({
                top: 240,
                left: start + (i - 1) * gap
            }, 500);
        }
    }

    // Run on resize
    $(window).resize(function () {
        alignBalloons();
    });

    // =========================
    // LIGHT ON
    // =========================
    $('#turn_on').click(function () {
        $('#bulb_yellow').addClass('bulb-glow-yellow');
        $('#bulb_red').addClass('bulb-glow-red');
        $('#bulb_blue').addClass('bulb-glow-blue');
        $('#bulb_green').addClass('bulb-glow-green');
        $('#bulb_pink').addClass('bulb-glow-pink');
        $('#bulb_orange').addClass('bulb-glow-orange');
        $('body').addClass('peach');
		$('.corner-img').addClass('show-photos');
        $(this).fadeOut('slow').delay(5000).promise().done(function () {
            $('#play').fadeIn('slow');
        });
    });

    // =========================
    // PLAY MUSIC
    // =========================
    $('#play').click(function () {
        let audio = $('.song')[0];
        audio.play();

        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
        $('#bulb_red').addClass('bulb-glow-red-after');
        $('#bulb_blue').addClass('bulb-glow-blue-after');
        $('#bulb_green').addClass('bulb-glow-green-after');
        $('#bulb_pink').addClass('bulb-glow-pink-after');
        $('#bulb_orange').addClass('bulb-glow-orange-after');

        $('body').css('background-color', '#FFF').addClass('peach-after');

        $(this).fadeOut('slow').delay(6000).promise().done(function () {
            $('#bannar_coming').fadeIn('slow');
        });
    });

    // =========================
    // BANNER
    // =========================
    $('#bannar_coming').click(function () {
        $('.bannar').addClass('bannar-come');

        $(this).fadeOut('slow').delay(6000).promise().done(function () {
            $('#balloons_flying').fadeIn('slow');
        });
    });

    // =========================
    // RANDOM FLOAT LOOP (CLEAN)
    // =========================
    function floatLoop(id) {
        let randleft = 1000 * Math.random();
        let randtop = 500 * Math.random();

        $(id).animate({
            left: randleft,
            bottom: randtop
        }, 10000, function () {
            floatLoop(id);
        });
    }

    // =========================
    // BALLOONS FLY
    // =========================
    $('#balloons_flying').click(function () {

        $('.balloon-border').animate({ top: -500 }, 8000);

        $('#b1,#b4,#b5,#b7,#b8').addClass('balloons-rotate-behaviour-one');
        $('#b2,#b3,#b6,#b9').addClass('balloons-rotate-behaviour-two');

        for (let i = 1; i <= 9; i++) {
            floatLoop('#b' + i);
        }

        $(this).fadeOut('slow').delay(5000).promise().done(function () {
            $('#cake_fadein').fadeIn('slow');
        });
    });

    // =========================
    // CAKE
    // =========================
    $('#cake_fadein').click(function () {
        $('.cake').fadeIn('slow');

        $(this).fadeOut('slow').delay(3000).promise().done(function () {
            $('#light_candle').fadeIn('slow');
        });
    });

    // =========================
    // CANDLE
    // =========================
    $('#light_candle').click(function () {
        $('.fuego').fadeIn('slow');

        $(this).fadeOut('slow').promise().done(function () {
            $('#wish_message').fadeIn('slow');
        });
    });

    // =========================
    // WISH MESSAGE (ALIGN HERE)
    // =========================
    $('#wish_message').click(function () {

        $('#b1,#b2,#b3,#b4,#b5,#b6,#b7,#b8,#b9').stop();

        for (let i = 1; i <= 9; i++) {
            $('#b' + i).attr('id', 'b' + i + i);
        }

        alignBalloons(); // 🔥 FIXED ALIGNMENT

        $('.balloons').css('opacity', '0.9');
        $('.balloons h2').fadeIn(3000);

        $(this).fadeOut('slow').delay(3000).promise().done(function () {
            $('#story').fadeIn('slow');
        });
    });

    // =========================
    // STORY LOOP
    // =========================
    $('#story').click(function () {
        $(this).fadeOut('slow');

        $('.cake').fadeOut('fast').promise().done(function () {
            $('.message').fadeIn('slow');
        });

        function msgLoop(i) {
            $("p:nth-child(" + i + ")").fadeOut('slow').delay(800).promise().done(function () {
                i++;
                $("p:nth-child(" + i + ")").fadeIn('slow').delay(1000);

                if (i == 50) {
                    $("p:nth-child(49)").fadeOut('slow').promise().done(function () {
                        $('.cake').fadeIn('fast');
                    });
                } else {
                    msgLoop(i);
                }
            });
        }

        msgLoop(0);
    });

});