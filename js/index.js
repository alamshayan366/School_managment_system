  const testimonials = [
    {
      name: "OUR COURSES",
      text1: "8th GRADE SUBJECTS",
      text2: "MATHEMATICS, SCIENCE, ENGLISH, URDU, COMPUTER, ISLAMIAT"
    },
    {
      name: "OUR COURSES",
      text1: "9th GRADE SUBJECTS",
      text2: "CHEMISTRY, PHYSICS, ENGLISH, URDU, COMPUTER, ISLAMIAT,"
    },
    {
      name: "OUR COURSES",
      text1: "10th GRADE SUBJECTS",
      text2: "PHYSICS, GEOGRAPHY, ENGLISH, URDU, COMPUTER, ISLAMIAT"
    },
    {
      name: "OUR COURSES",
      text1: "INTERMEDIATE GRADE SUBJECTS",
      text2: "CHEMISTRY, SCIENCE, STATS, GEOGRPHY, ENGLISH, URDU, COMPUTER, ISLAMIAT"
    }
  ];

  let currentIndex = 0;

  const Courses = document.getElementById('Courses');
  const textl = document.getElementById('Subjects');
  const text2 = document.getElementById('Subjects-name');
  const dotsContainer = document.getElementById('dots-container');

  
  testimonials.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if(idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentIndex = idx;
      updateTestimonial();
      resetInterval();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.dot');

  function updateTestimonial() {
    
    Courses.style.opacity = 0;
    textl.style.opacity = 0;
    text2.style.opacity = 0;

    setTimeout(() => {
      Courses.textContent = testimonials[currentIndex].name;
      textl.textContent = testimonials[currentIndex].text1;
      text2.textContent = testimonials[currentIndex].text2;

      
      dots.forEach(dot => dot.classList.remove('active'));
      dots[currentIndex].classList.add('active');

      
      Courses.style.opacity = 1;
      textl.style.opacity = 1;
      text2.style.opacity = 1;
    }, 500);
  }

  
  [Courses, textl, text2].forEach(el => {
    el.style.transition = "opacity 0.5s ease";
  });

  
  let interval = setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateTestimonial();
  }, 6000);

  function resetInterval() {
    clearInterval(interval);
    interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      updateTestimonial();
    }, 3000);
  }






const elements = document.querySelectorAll("[data-animate]");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
});

elements.forEach(el => observer.observe(el));






// slider //

let currentNews = 0;
const newsItems = document.querySelectorAll('.news-item');

const totalNews = newsItems.length;

function showNextNews(){
  newsItems[currentNews].classList.remove('active');
  currentNews = (currentNews + 1) % totalNews;

  newsItems[currentNews].classList.add('active');
}

setInterval(showNextNews,3000);


// form validate //

