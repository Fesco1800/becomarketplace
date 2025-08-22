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
      }
    });
  });

}

function followBannerField(field) {
  const observedNode = document.getElementsByClassName(field.observeNodeClassName);
  const textField = document.getElementsByClassName(field.fieldClassName);
  const config = { attributes: true, childList: true, subtree: true };

  for (let i=0; i<observedNode.length; i++) {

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
              modal.style.left = (modal.offsetLeft - 15)+'px';
              modal.style.width = (observedNode[i].offsetWidth)+'px';
            }
          }

          window.onscroll = function (e) {  
            var position = textField[i].getBoundingClientRect();

            if( window.screen.width <= 350 ) {
              modal.style.top = ((position.top - modal.offsetHeight))+'px';
            }
            else {
              modal.style.top = (position.top + 50)+'px';
            }
          } 
        } 
      }
    };

    const observer = new MutationObserver(callback);
    observer.observe(observedNode[i], config);
  }
}

function checkboxAll(checkboxList) {
  $(checkboxList.itemHeadingCheckbox).click(function (e) {
    $(this).closest(checkboxList.container).find(checkboxList.children).prop('checked', this.checked);
  });
}

function dragOrderTable(table) {
  var fixHelperModified = function(e, tr) {
    var $originals = tr.children();
    var $helper = tr.clone();
    $helper.children().each(function(index) {
      $(this).width($originals.eq(index).width())
    });
    return $helper;
  },
    updateIndex = function(e, ui) {
      $('th.index', ui.item.parent()).each(function (i) {
        $(this).html('<button class="btn btn-primary btn-collapsible" type="button"><i class="fas fa-bars"></i></button>'+ (i + 1));
      });

      $('tr.item', ui.item.parent()).each(function (i) {
        if( (i+1) % 2 ) {
          $(this).addClass("odd");
        }
        else {
          $(this).removeClass("odd");
        }
      });

      var classes = ui.item.attr("class").split(" ");
      var item = classes.filter(function(elem) {
        return elem != ('item' || 'odd');
      });
      $('tr.'+item[0], ui.item.parent()).each(function (i) {
        var children = '';
        if($(this).hasClass('child')) {
          children = $(this);
          console.log(children)
          $(this).insertAfter("tr."+item[0]+":not(.child)");
        }
      });
    };

  $(table.tables).sortable({
    handle: table.handle,
    helper: fixHelperModified,
    items: table.items,
    stop: updateIndex
  }).disableSelection();
}

function selectSearchDropdown(search) {
  for (let i=0; i<search.length; i++) {
    $(search[i].dropdownMenu+" .dropdown-menu a").click(function(){
      var value = $(this).text().split(" ");
      $(search[i].dropdownMenu+" .btn-dropdown").text(value[0]);
      $(search[i].dropdownMenu+" .btn-dropdown").val(value[0]);
    });
  }
}

function enableTooltip() {
  $('[data-toggle="tooltip"]').tooltip();
}

function client_addImage(elements) {
  for (let h=0; h<elements.length; h++) {
    dropzone = document.getElementById(elements[h].field_Id);
    dropzone.addEventListener("dragover", function(event) {
      event.preventDefault();
    }, true);

    dropzone.addEventListener("drop", function(event) {
      event.preventDefault();
      var allTheFiles = event.dataTransfer.files;

      for (var i = 0; i < allTheFiles.length; i++) {
        if (!allTheFiles[i].type.match(/image.*/)) {
          alert("Image file only is allowed!")
        }
        else {
          var element = document.getElementById(elements[h].imageHolder_Id);
          setTimeout( function(file) {
            var img = document.createElement("img");
            img.classList.add("img-fluid");
            var reader = new FileReader();
            reader.onload = function(e) { img.src = e.target.result };
            reader.readAsDataURL(file);

            element.appendChild(img); 
          }.bind(this, allTheFiles[i]), 500*(i+1));
        }
      };
    }, true);

    dropzone.addEventListener("change", function(event) {
      event.preventDefault();
      var allTheFiles = event.target.files;

      for (var i = 0; i < allTheFiles.length; i++) {
        if (!allTheFiles[i].type.match(/image.*/)) {
          alert("Image file only is allowed!")
        }
        else {
          var element = document.getElementById(elements[h].imageHolder_Id);
          setTimeout( function(file) {
            if(elements[h].type == 'single') {
              $('img', element).remove();
            }

            var img = document.createElement("img");
            img.classList.add("img-fluid");
            var reader = new FileReader();
            reader.onload = function(e) { img.src = e.target.result };
            reader.readAsDataURL(file);

            element.prepend(img);
          }.bind(this, allTheFiles[i]), 500*(i+1));
        }
      };
    }, true);
  }
}

function edit_companyInfo(btnTab) {
  $.each(btnTab, function( k, val ) {
    $(val.btnId).click(function(e){
      e.preventDefault();
      $(val.showTab).tab('show');
    })
  });
}

function autoResize_iframe(id)
{
  $("#"+id).ready(function() { 
    if(document.getElementById(id)) {
      setTimeout(function() {
        var newheight;
        var newwidth;

        newheight=document.getElementById(id).contentWindow.document.body.scrollHeight+5;
        newwidth=document.getElementById(id).contentWindow.document.body.scrollWidth;
        document.getElementById(id).height= (newheight) + "px";
        document.getElementById(id).width= (newwidth) + "px";
      }, 5000);
    }
  });
} 

function add_cssFile_toIframe(id) {
  $("#"+id).on("load", function() {
    let head = $("#myiFrame").contents().find("head");
    let link = document.createElement("link");
    link.href = "assets/css/editor.css";      /**** your CSS file ****/ 
    link.rel = "stylesheet"; 
    link.type = "text/css"; 
    $(head).append(link);
  });
}

/*
function content_tool_events(contentTools) {
  window.addEventListener('load', function() {
    var api, editor, flowMgr, flowsQuery;
    editor = ContentTools.EditorApp.get();
    flowMgr = ContentFlow.FlowMgr.get();
    editor.init(contentTools.dataEditable, contentTools.dataName,fixtureTest=null, true);
    return flowMgr.init(flowsQuery = '[data-cf-flow]', api = new MockAPI());

    ContentTools.StylePalette.add([
      new ContentTools.Style('Item', 'item', ['div']),
      new ContentTools.Style('Item Text', 'f_l_r', ['p']),
      new ContentTools.Style('Item Title', 'f_l_b', ['h4']),
    ]);

    editor.start();

    $(contentTools.ignitionCancel).on( "click", function() {
      editor.revert();
    });

    $(contentTools.ignitionConfirm).on( "click", function() {
      editor.stop(false);
    });
  });
}
 */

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
    followBannerField: {
      observeNodeClassName: 'searchform',
      fieldClassName: 'searchBanner',
      modalId: 'autocomplete-list',
    },
    checkboxAll: {
      itemHeadingCheckbox: '.all input:checkbox',
      container: 'table',
      children: 'tbody th input:checkbox',
    },
    orderTables: {
      tables: ".purchase-listing .larger-view tbody, .purchase-listing .mobile-view tbody, .project-listing .mobile-view tbody",
      handle: "th.index, td.drag",
      items: 'tr.item',
      oddClass: 'odd',
    },
    selectSearchDropdown: [
      {
        dropdownMenu: '.search-block .input-group-prepend',
      },
      {
        dropdownMenu: '.search-div .input-group-prepend',
      }
    ],
    client_addImage: [
      {
        field_Id: 'bannerImgField',
        imageHolder_Id: 'showBannerImages',
        type: 'multiple',
      },
      {
        field_Id: 'logoImgField',
        imageHolder_Id: 'logoImgHolder',
        type: 'single',
      },
      {
        field_Id: 'infoImgField',
        imageHolder_Id: 'infoImgHolder',
        type: 'multiple',
      },
      {
        field_Id: 'psImgField',
        imageHolder_Id: 'psImgHolder',
        type: 'multiple',
      },

    ],
    editCompanyTab: [
      {
        btnId: "#add-prod-serv",
        showTab: "#v-pills-tab a#nf-tab",
      },
      {
        btnId: "#btn-back-table",
        showTab: "#v-pills-tab a#ps-tab",
      }
    ],
    /*
    contentTools: {
      dataEditable: '*[data-editable]',
      dataName: 'main-content',
      ignitionCancel: '.header.newsfeed .left .btn',
      ignitionConfirm: '.header.newsfeed .right .link.save',
    },
    resize_iframe_id: "newsfeed_editor",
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
  followBannerField(settings.followBannerField);
  checkboxAll(settings.checkboxAll);
  dragOrderTable(settings.orderTables);
  selectSearchDropdown(settings.selectSearchDropdown);

  enableTooltip();

  // Use only when on editor
  if ( $( ".editor.company" ).length ) {
    client_addImage(settings.client_addImage);
    edit_companyInfo(settings.editCompanyTab);
  }

  // Use only when on newsfeed editor
  if ( $( ".editor.newsfeed" ).length ) {
    //content_tool_events(settings.contentTools);
    add_cssFile_toIframe(settings.resize_iframe_id);
  }

  //initElementAdder(settings.elementAdder);
  //datepickers(settings.datefields);
  //initIsotope(settings.isotope[0]);
  //resizer(settings.resizeDiv);
  //initProgressBar(settings.bars);
  //headerAffixate(settings.menuDiv);
  //initContactForm(settings.contactForms);
  //scrollAnimation(settings.scroller);
  //autoResize_iframe(settings.resize_iframe_id);

});
