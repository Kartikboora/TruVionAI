// Truvion AI website interactions
(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Product tabs
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', 'false');
        document.getElementById(t.getAttribute('aria-controls')).classList.remove('active');
      });
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(tab.getAttribute('aria-controls')).classList.add('active');
    });
  });

  // Modules
  var mods = [
    ['core', 'Core', 'ExamGuard', 'Faces, head pose and phones in exams, with evidence for every flag.'],
    ['core', 'Core', 'SafeZone', 'Guns, knives, fights and unattended bags, verified by an operator.'],
    ['core', 'Core', 'FlowSense', 'Congestion, violations with proof, accidents and green corridors.'],
    ['exams', 'Exams and hiring', 'Strongroom Watch', 'Photographing papers or opening sealed boxes in presses and strongrooms.'],
    ['exams', 'Exams and hiring', 'InterviewGuard', 'Proxy candidates, whispered answers and deepfake video in interviews.'],
    ['safety', 'Public safety', 'Women’s safety', 'Distress gestures, a person being followed or surrounded at night.'],
    ['safety', 'Public safety', 'Crowd safety', 'Density building toward a crush; sudden panic movement.'],
    ['safety', 'Public safety', 'Chain-snatch alert', 'A rider grabbing from a pedestrian, then the bike’s route across cameras.'],
    ['safety', 'Public safety', 'Lost child finder', 'Search by clothing and height, not by face.'],
    ['safety', 'Public safety', 'Campus and society', 'Intrusion, night loitering and tailgating at gates.'],
    ['mobility', 'Mobility', 'Driver fatigue', 'Drowsiness, phone use and smoking, from an in-cab camera.'],
    ['mobility', 'Mobility', 'Track and platform safety', 'Track crossing, falls and standing too close to the edge.'],
    ['mobility', 'Mobility', 'School bus check', 'A child left on the bus after the last stop.'],
    ['mobility', 'Mobility', 'Road hazards', 'Potholes, waterlogging, stray cattle and broken-down vehicles.'],
    ['civic', 'Civic and nature', 'Clean city', 'Garbage dumping, open burning, public spitting and urination.'],
    ['civic', 'Civic and nature', 'Encroachment watch', 'Stalls, carts or parking blocking footpaths.'],
    ['civic', 'Civic and nature', 'Wildlife alerts', 'Elephants on tracks, leopards near villages, animals on highways.'],
    ['civic', 'Civic and nature', 'Drowning detection', 'Swimmers in distress at pools, ghats and beaches.'],
    ['civic', 'Civic and nature', 'Fire and smoke', 'Smoke or flame on camera before sensors trip.'],
    ['business', 'Business and care', 'Retail and ATM guard', 'Shoplifting, checkout fraud, skimmers and covered ATM cameras.'],
    ['business', 'Business and care', 'Queues and forklifts', 'Long counter queues; forklifts too close to workers.'],
    ['business', 'Business and care', 'Workplace safety', 'Missing helmets or vests, entry into danger zones.'],
    ['business', 'Business and care', 'Care monitoring', 'Falls and long stillness of patients or the elderly.'],
    ['business', 'Business and care', 'Farm protection', 'Animals entering fields, crop theft at night.']
  ];
  var grid = document.getElementById('mods');
  if (grid) {
    grid.innerHTML = mods.map(function (m) {
      return '<div class="mod' + (m[0] === 'core' ? ' core' : '') + '" data-c="' + m[0] + '"><p class="cat">' + m[1] + '</p><h3>' + m[2] + '</h3><p>' + m[3] + '</p></div>';
    }).join('');
    var filters = document.querySelectorAll('.filter');
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        filters.forEach(function (x) { x.classList.remove('on'); });
        f.classList.add('on');
        var k = f.getAttribute('data-f');
        grid.querySelectorAll('.mod').forEach(function (m) {
          m.classList.toggle('hide', k !== 'all' && m.getAttribute('data-c') !== k);
        });
      });
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form -> email draft
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = new FormData(form);
      if (!d.get('name') || !d.get('msg')) { form.reportValidity && form.reportValidity(); return; }
      var subject = 'Pilot enquiry: ' + d.get('topic') + ' (' + d.get('name') + ')';
      var body = 'Name: ' + d.get('name') + '\nOrganisation: ' + (d.get('org') || '-') + '\nInterested in: ' + d.get('topic') + '\n\n' + d.get('msg');
      window.location.href = 'mailto:kartikboora4@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
