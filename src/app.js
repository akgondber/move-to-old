import { computePosition, flip, shift, offset, arrow } from "@floating-ui/dom";
import { Calendar } from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import MiniSearch from "minisearch";
import Swal from 'sweetalert2'
import dayGridPlugin from '@fullcalendar/daygrid';
import listPlugin from "@fullcalendar/list";
import timeGridPlugin from '@fullcalendar/timegrid';
import { parse, add, nextDay, addDays, addHours, addMinutes } from 'date-fns';

const button = document.querySelector('#button');
const tooltip = document.querySelector('#tooltip');
const arrowElement = document.querySelector('#arrow');

// computePosition(button, tooltip, {
//   placement: 'top',
//   middleware: [offset(6), flip(), shift({ padding: 5 }), arrow({ element: arrowElement })],
// }).then(({ x, y, placement, middlewareData }) => {
//   Object.assign(tooltip.style, {
//     left: `${x}px`,
//     top: `${y}px`,
//   });
//   // Accessing the data
//   const { x: arrowX, y: arrowY } = middlewareData.arrow;

//   const staticSide = {
//     top: 'bottom',
//     right: 'left',
//     bottom: 'top',
//     left: 'right',
//   }[placement.split('-')[0]];

//   Object.assign(arrowElement.style, {
//     left: arrowX != null ? `${arrowX}px` : '',
//     top: arrowY != null ? `${arrowY}px` : '',
//     right: '',
//     bottom: '',
//     [staticSide]: '-4px',
//   });
// });

// function showTooltip() {
//   tooltip.style.display = 'block';
//   update();
// }

// function hideTooltip() {
//   tooltip.style.display = '';
// }

// [
//   ['mouseenter', showTooltip],
//   ['mouseleave', hideTooltip],
//   ['focus', showTooltip],
//   ['blur', hideTooltip],
// ].forEach(([event, listener]) => {
//   button.addEventListener(event, listener);
// });
const documents = [
  {
    id: 1,
    title: 'Moby Dick',
    text: 'Call me Ishmael. Some years ago...',
    category: 'fiction'
  },
  {
    id: 2,
    title: 'Zen and the Art of Motorcycle Maintenance',
    text: 'I can see by my watch...',
    category: 'fiction'
  },
  {
    id: 3,
    title: 'Neuromancer',
    text: 'The sky above the port was...',
    category: 'fiction'
  },
  {
    id: 4,
    title: 'Zen and the Art of Archery',
    text: 'At first sight it must seem...',
    category: 'non-fiction'
  },
];

let miniSearch = new MiniSearch({
  fields: ['title', 'text'], // fields to index for full-text search
  storeFields: ['title', 'category'] // fields to return with search results
});
// Index all documents
miniSearch.addAll(documents)

const calendarEl = document.getElementById('calendar');
const calendar = new Calendar(calendarEl, {
  plugins: [
    interactionPlugin,
    dayGridPlugin,
    timeGridPlugin,
    listPlugin,
  ],
  initialView: 'timeGridWeek',
  editable: true,
  dateClick: (arg) => {
    Swal.fire({
      title: 'Enter event details',
      input: 'text',
      inputValidator: (value) => {
        if (!value) {
          return "You need to write something";
        }
      },
      inputLabel: 'What is event name',
      showCancelButton: true,
      icon: 'success',
      confirmButtonText: 'Cool'
    }).then((result) => {
      if (result.isConfirmed) {
        let results = miniSearch.search(result.value)

        Swal.fire({
          title: 'Search results',
          text: results.length > 0 ? results[0].title : 'Nothing found',
          imageUrl: 'https://res.cloudinary.com/leaddev/image/upload/f_auto/q_auto/dpr_auto/c_lfill,h_400,w_400/next/2022/03/Addy-Osmani.png',
          confirmButtonText: 'Continue'
        });
      }
    });
    // let timerInterval;
    // Swal.fire({
    //   title: "Auto close alert!",
    //   html: "I will close in <b></b> milliseconds.",
    //   timer: 2000,
    //   timerProgressBar: true,
    //   didOpen: () => {
    //     Swal.showLoading();
    //     const timer = Swal.getPopup().querySelector("b");
    //     timerInterval = setInterval(() => {
    //       timer.textContent = `${Swal.getTimerLeft()}`;
    //     }, 100);
    //   },
    //   willClose: () => {
    //     clearInterval(timerInterval);
    //   }
    // }).then((result) => {
    //   /* Read more about handling dismissals below */
    //   if (result.dismiss === Swal.DismissReason.timer) {
    //     console.log("I was closed by the timer");
    //   }
    // });
    calendar.addEvent({
      title: 'Learned 4 words',
      start: arg.date,
    });
    // calendar.changeView('timeGridFourDay');
    calendar.changeView('listView');
  },
  eventClick: (arg) => {
    console.log(arg.event);
  },
  events: [
    { title: 'Meetj dfding', start: addDays(new Date(), 1) },
    { title: 'Hurten bunter', start: parse('2025/08/18 10:30', 'yyyy/MM/dd HH:mm', new Date()) },
    { title: 'Hurten bunter 2', start: addHours(parse('2025/08/18 10:30', 'yyyy/MM/dd HH:mm', new Date()), 1) },
    { title: 'Hurten min 2', start: addMinutes(parse('2025/08/18 10:30', 'yyyy/MM/dd HH:mm', new Date()), 40) },
    { title: 'Hurten min 3', start: addMinutes(parse('2025/08/18 10:30', 'yyyy/MM/dd HH:mm', new Date()), 190) },
    { title: 'Hurten bunter 3', start: addHours(parse('2025/08/18 10:30', 'yyyy/MM/dd HH:mm', new Date()), 2) },
    { title: 'Suken tuler', start: parse('2025/08/19 13:30', 'yyyy/MM/dd HH:mm', new Date()) }
  ],
  // views: {
  //   timeGridFourDay: {
  //     type: 'timeGrid',
  //     duration: { days: 19 },
  //     buttonText: '4 day'
  //   },
  //   "dayGridMonth": {},
  //   "timeGridWeek": {},
  //   "timeGridDay": {},
  //   "listDay": {},
  //   "listWeek": {}
  // }
});
console.log(parse('2025/08/18 10:30', 'yyyy/MM/dd HH:mm', new Date()));

calendar.render();
