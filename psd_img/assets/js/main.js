/* -------------------- END User functions --------------------  */
function headerAffixate(mainMenu) {
  $(mainMenu).affix({
    offset: {
      top: function(){return $(mainMenu).outerHeight();}
    }
  });
}

function scrollAnimation(scroller) {
  $(scroller).on('click',function (e) {
    e.preventDefault();

    if(typeof $(this.hash).offset() !== "undefined") {
      $("html, body").animate({ 
        scrollTop: $(this.hash).offset().top 
      }, 300);
    }
  });
}

function datepickers(fields) {
  $(fields.field).datepicker(fields.setting);
}

function initIsotope(isotope) {
  var filters = [];

  // filter functions
  var filterFns = {
    // show if number is greater than 50
    numberGreaterThan50: function() {
      var number = $(this).find('.number').text();
      return parseInt( number, 10 ) > 50;
    },
    // show if name ends with -ium
    ium: function() {
      var name = $(this).find('.name').text();
      return name.match( /ium$/ );
    }
  };

  var $grid = $(isotope.grid).isotope({
    itemSelector: isotope.item,
    layoutMode: isotope.layout,
    cellsByRow: {
      rowHeight: isotope.cellsbyrow_height
    }
  });

  if(isotope.selectType === 'button') {
    $(isotope.tabButtons).on('click', function() {
      //$('.options li a.active').removeClass('active');

      $(this).toggleClass('active');
      var filter = $(this).attr('data-filter');

      $grid.isotope({ filter: '.'+filter });
    });
  }
  else if(isotope.selectType === 'select') {
    $(isotope.selector).on( 'change', function() {
      // get filter value from option value
      var filterValue = this.value;
      // use filterFn if matches value
      filterValue = filterFns[ filterValue ] || filterValue;
      $grid.isotope({ filter: '.'+filterValue });
    });
  }

}

function initContactForm(contactForms) {
  $(contactForms).removeAttr("novalidate");
  $(contactForms).submit(function (e) {
    e.preventDefault();

    $.post( baseURL+"cf/submit/", $(this).serializeArray(), function( data ) {
      if (data.status == "error" ) {
        $.toast({
          heading: 'Warning',
          text: data.message,
          showHideTransition: 'plain',
          icon: 'warning'
        });
      }
      else {
        $.toast({
          heading: 'Success',
          text: 'Your message has been sent!',
          showHideTransition: 'plain',
          icon: 'success'
        });

        $(contactForms)[0].reset();
      }
    });
  });
}

function initProgressBar(bar) {
  bar.forEach(function(element) {
    $(element.hook).progressbar({
      value: element.rate
    });
  });
}

function scrollSpyInit(scrollSpy) {
  ScrollPosStyler.init({
    scrollOffsetY: scrollSpy.scrollOffsetY
  });
}

function resizer(resizeDiv) {
  var referElem = document.getElementsByClassName(resizeDiv.referenceDiv);
  var element = document.getElementsByClassName(resizeDiv.changedDiv);

  new ResizeSensor(referElem, function(){
    element[0].style.height = referElem[0].clientHeight;
  });
}

function initElementAdder(item) {
  if(document.getElementById(item.target.parentId) != null) {
    var element = document.getElementById(item.target.parentId).getElementsByClassName(item.target.child);
    var children = element[0].children;
    var i = 0;


    do {
      var text = document.createTextNode( ("0" + (i+1)).slice(-2) );

      var node = document.createElement(item.element);
      node.className = item.classes;
      node.appendChild(text);

      var place = children[i].getElementsByClassName(item.target.place);

      place[0].appendChild(node);

      i++;
    } while(i < children.length);
  }
}

function checkboxIntermediate(checkboxIntermediate) {
  for (let i=0; i<checkboxIntermediate.length; i++) {
    $(checkboxIntermediate[i]).prop('indeterminate', true);
  }
}

function scroller(scrollers) {
  scrollers.forEach(function(scroller) {
    $(scroller.elementId).on('slide.bs.carousel', function (e) {

      var $e = $(e.relatedTarget);
      var idx = $e.index();
      var itemsPerSlide = scroller.itemsPerSlide;
      var totalItems = $('.carousel-item').length;

      if (idx >= totalItems-(itemsPerSlide-1)) {
        var it = itemsPerSlide - (totalItems - idx);
        /*
        for (var i=0; i<it; i++) {
          if (e.direction=="left") {
            $(scroller.item).eq(i).appendTo('.carousel-inner');
          }
          else {
            $(scroller.item).eq(0).appendTo('.carousel-inner');
          }
        }
         */
      }
    });
  });

}

function followField(field) {
  const observedNode = document.getElementsByClassName(field.observeNodeClassName)[0];
  const textField = document.getElementsByClassName(field.fieldClassName)[0];
  const config = { attributes: true, childList: true, subtree: true };

  const callback = function(mutationsList, observer) {
    // Use traditional 'for loops' for IE 11
    for(let mutation of mutationsList) {
      const modal = document.getElementById(field.modalId);

      if( modal !== null ) {
        if (mutation.type === 'childList') {
          if( window.screen.width <= 350 ) {
            modal.style.top = (modal.offsetTop - (modal.offsetHeight+50))+'px';
          }
          else if( window.screen.width >= 576 ) {
            modal.style.left = (modal.offsetLeft - 20)+'px';
            modal.style.width = (observedNode.offsetWidth)+'px';
          }
        }

        window.onscroll = function (e) {  
          var position = textField.getBoundingClientRect();
          modal.style.top = (position.top + 50)+'px';
        } 
      } 
    }
  };

  const observer = new MutationObserver(callback);
  observer.observe(observedNode, config);
}

/* -------------------- END User functions --------------------  */
$(document).ready(function () {
  const settings = {
    scrollSpy: {
      scrollOffsetY: $('.header').height()
    },
    scroller: [
      {
        elementId: '#headingScroller',
        item: '#headingScroller .carousel-item',
        itemsPerSlide: 6
      },
      {
        elementId: '#floatingScroller',
        item: '#floatingScroller .carousel-item',
        itemsPerSlide: 9
      }
    ],
    followField: {
      observeNodeClassName: 'searchform',
      fieldClassName: 'searchBanner',
      modalId: 'autocomplete-list',
    },
    /*
    elementAdder: {
      target: {
        parentId: "rev_slider_1",
        child: "tp-bullets",
        place: "tp-bullet-title"
      },
      element: 'h6',
      classes: 'count f_m_b t18 c_ffffff',
      text: '[counter]'
    },
    datefields: {
      field: '#pdate',
      settings: {
        'format': 'MM d, yyyy'
      }
    },
     */
    //     isotope: [
    //       {
    //         selectType: 'button',
    //         tabButtons: '.btn.all, .btn.meal, .btn.pizza, .btn.dessert, .btn.fish, .btn.meat, .btn.burger, .btn.wine',
    //         itemSelector: '.products .item',
    //         layout: 'fitRows',
    //         cellsbyrow_height: 344,
    //         grid: '.grid',
    //         selector: '.products .choices',
    //         item: '.products .item',
    //       },
    //       {
    //         selectType: 'select',
    //         selector: '#select-accomodation',
    //         item: '.accomodations .item',
    //         layout: 'fitRows',
    //         grid: '.grid'
    //       }
    //     ],
    /*
    datefields: {
      field: '#calendar-field',
      setting: {
        showOtherMonths: true,
        selectOtherMonths: true,
        dayNamesMin: [ "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat" ]
      }
    },
    isotope: {
      tabButtons: '.btn.all, .btn.install, .btn.repair',
      item: '.grid-item',
      layout: 'fitRows',
      cellsbyrow_height: 215,
      grid: '.grid'
    },
    resizeDiv: {
      referenceDiv: 'navbar-collapse',
      changedDiv: 'header'
    },
    bars: [
      {
        hook: '.bar1',
        rate: 90
      },
      {
        hook: '.bar2',
        rate: 85
      },
      {
        hook: '.bar3',
        rate: 95
      },
      {
        hook: '.bar4',
        rate: 92
      }
    ]
     */
  };

  scrollSpyInit(settings.scrollSpy);
  scroller(settings.scroller);
  followField(settings.followField);


  //initElementAdder(settings.elementAdder);
  //datepickers(settings.datefields);
  //initIsotope(settings.isotope[0]);
  //resizer(settings.resizeDiv);
  //initProgressBar(settings.bars);
  //headerAffixate(settings.menuDiv);
  //initContactForm(settings.contactForms);
  //scrollAnimation(settings.scroller);


});
