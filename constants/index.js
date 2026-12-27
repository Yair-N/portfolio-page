import ccAutoPlan from '../public/assets/projects/criticalchain/auto-plan.gif'
import ccDrag from '../public/assets/projects/criticalchain/drag.gif'
import ccGantt from '../public/assets/projects/criticalchain/gantt.png'
import ccWorkOrder from '../public/assets/projects/criticalchain/work-order.png'
import ccList from '../public/assets/projects/criticalchain/list.png'
import ccOrders from '../public/assets/projects/criticalchain/order-status.png'
import roshemCapture from '../public/assets/projects/roshem/capture.gif'
import roshemTasks from '../public/assets/projects/roshem/tasks.png'
import roshemCalendar from '../public/assets/projects/roshem/calendar.png'
import roshemTimetable from '../public/assets/projects/roshem/timetable.png'
import hovavTour from '../public/assets/projects/hovav/tour.gif'
import hovavHome from '../public/assets/projects/hovav/home.png'
import hovavNews from '../public/assets/projects/hovav/news.png'
import hovavGames from '../public/assets/projects/hovav/games.png'
import workinprog from '../public/assets/projects/workinprogress.jpg'
import portfolio from '../public/assets/projects/portfolio.png'
import library from '../public/assets/projects/library.png'
import escgif from '../public/assets/projects/escgif.gif'
import spacex from '../public/assets/projects/spacexui.png'


export const about = {
    hero: `I start from a real problem, shape the idea with the people who live with it,
    and build the tool that solves it.`,

    me_1: `I'm an independent developer. I look for problems that people deal with every day
    at work, think them through with them, and carry the solution all the way:
    from the first idea, through the design, to a tool they use.`,

    me_2: `As a former Operations Manager with almost a decade of experience,
    I faced a wide variety of challenges while planning, organizing and 
    overseeing the supply chain of high quality components for the aerospace industry.
    from raw material, engineering, manufacturing, subcontractors and QA,
    to on-time delivery, I was responsible for managing several teams and ensuring 
    that all operations ran smoothly to produce timely delivery of high-quality results.
    I believe this experience has made me a well rounded person with a BIG passion for 
    problem solving.`,
}


export const navLinks = [
    {
        url: '/#hero',
        label: "Home"
    },
    {
        url: '/#about',
        label: "About"
    },
    {
        url: '/#projects',
        label: "Projects"
    },

    {
        url: '/#contact',
        label: "Contact"
    },
]



export const projects = [


    {
        title: 'Critical Chain',
        backgroundImg: ccAutoPlan,
        projectUrl: false,
        description: 'Production scheduling board for job shops: shared machines, people and subcontractors, with automatic planning and drag and drop.',
        gallery: [
            { image: ccAutoPlan, caption: 'Automatic planning of all open work orders' },
            { image: ccDrag, caption: 'Drag a step to another machine and the plan rearranges around it' },
            { image: ccGantt, caption: 'One row per machine, all work orders together' },
            { image: ccWorkOrder, caption: 'Work order details' },
            { image: ccList, caption: 'The same plan as a list' },
            { image: ccOrders, caption: 'Order status' },
        ],

    },
    {
        title: 'Roshem.et',
        backgroundImg: roshemCapture,
        projectUrl: false,
        description: 'Hebrew task planner for teachers: quick capture, weekly timetable and Google Calendar sync.',
        gallery: [
            { image: roshemCapture, caption: 'Write down what is on your mind, tick off what is done' },
            { image: roshemTasks, caption: 'All tasks in one ordered list' },
            { image: roshemCalendar, caption: 'Weekly calendar' },
            { image: roshemTimetable, caption: 'Class timetable, with changes for a single week' },
        ],

    },
    {
        title: 'Hovav Portal',
        backgroundImg: hovavTour,
        projectUrl: false,
        description: 'School news site in Hebrew, the voice of the students, with a content studio for its editors.',
        gallery: [
            { image: hovavTour, caption: 'A tour of the site' },
            { image: hovavHome, caption: 'Home page with a message board' },
            { image: hovavNews, caption: 'News from the field' },
            { image: hovavGames, caption: 'Learning games' },
        ],

    },
    {
        title: 'Esc - How far do you want to go?',
        backgroundImg: escgif,
        projectUrl: false,
        description: 'Inspiration and search for flight tickets',

    },
    {
        title: 'Flask digital library',
        hidden: true,
        backgroundImg: library,
        projectUrl: 'https://yairnotko.pythonanywhere.com/',
        description: 'A Flask application simulating a digital library, fetches the best sellers list from `The New york Times` Api, Styled with Bootstrap',

    },
    {
        title: 'SpaceX Ui',
        hidden: true,
        backgroundImg: spacex,
        projectUrl: 'https://github.com/Yair-N/another-lesson-learned/tree/master/node/SpaceX-Project',
        description: `The app was briefly deployed on a AWS EC2 instance. a web app that displays SpaceX’s 
        historical and future launches providing summarized 
        info on each launch. The data is sourced from r/SpaceX API using restful api
        `,

    },
    {
        title: 'Pulse systems',
        backgroundImg: workinprog,
        projectUrl: false,
        description: "e-commerce app under construction 'Pulse systems'  is a business that provides  smart home, home theater and audiophile solutions including consulting and planning services as well as Top-tier products available for purchase online",

    },
    {
        title: 'Portfolio',
        hidden: true,
        backgroundImg: portfolio,
        projectUrl: false,
        description: 'My portfolio page is a Next.js app styled with tailwind and hosted on vercel',
    },
]