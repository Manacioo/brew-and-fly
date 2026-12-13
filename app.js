const Link = ({ to, children, ...props }) => React.createElement("a", { href: to, ...props }, children);
const Icon = ({ children }) => React.createElement("span", { "aria-hidden": "true" }, children || "✦");
const Plane = Icon, ArrowUpRight = Icon, Globe = Icon, Compass = Icon;
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const services = ['Counseling and Consultation', 'University Selection', 'Application Assistance', 'Visa Assistance', 'Scholarship and Financial Aid', 'Pre-departure Orientation', 'Accommodation Assistance', 'Travel Arrangements', 'Post-arrival Support'];
const countries = ['Australia', 'Canada', 'UK', 'New Zealand', 'USA', 'Schengen Countries', 'Germany'];
const courses = ['Engineering', 'Business and Management', 'Healthcare and Medicine', 'Information Technology', 'Arts and Humanities', 'Science', 'Law', 'Social Sciences'];
const groups = [{ name: 'Services', path: '/services/', items: services.map(n => ({ n, p: `/${slug(n)}/` })) }, { name: 'Destination', path: '/explore-your-study-abroad-destinations-with-brew-fly/', items: countries.map(n => ({ n: `Study in ${n}`, p: `/study-in-${slug(n)}/` })) }, { name: 'Courses', path: '/courses/', items: courses.map(n => ({ n, p: `/${slug(n)}/` })) }];
const photos = ['photo-1523050854058-8df90110c9f1', 'photo-1523240795612-9a054b0db644', 'photo-1523580494863-6f3031224c94', 'photo-1500530855697-b586d89ba3ee'];
const photo = i => "/art.svg";
const descriptions = ['Explore your academic interests, career goals and study options with individual guidance.', 'Compare universities based on your interests, budget and academic profile.', 'Prepare application documents and understand admission requirements.', 'Get guidance on visa documentation and the application process.', 'Explore funding options and scholarship opportunities.', 'Prepare for academic life and practical arrangements before departure.', 'Explore housing options for your study abroad journey.', 'Plan your journey and travel arrangements.', 'Find guidance as you settle into your new environment.'];
const blogs = ['Maximizing Your Study Abroad Experience: Tips for Success', 'Top 10 Reasons to Study Abroad and How Brew & Fly Can Help', 'Navigating the Visa Process: A Comprehensive Guide for International Students'];
function Reveal({ children }) { return React.createElement("div", { className: "reveal" }, children); }
function Header() { return React.createElement("header", null,
    React.createElement(Link, { className: "brand", to: "/" },
        "\u2708 brew",
        React.createElement("span", null, "&"),
        "fly",
        React.createElement("small", null, "STUDY BEYOND BORDERS")),
    React.createElement("button", { className: "menu", "aria-label": "Toggle menu", onClick: () => document.querySelector('nav').classList.toggle('open') }, "\u2630"),
    React.createElement("nav", null,
        React.createElement(Link, { to: "/" }, "Home"),
        groups.map(g => React.createElement("div", { className: "dropdown", key: g.name },
            React.createElement(Link, { to: g.path }, g.name),
            React.createElement("details", null,
                React.createElement("summary", { "aria-label": 'Open ' + g.name + ' menu' }, "\u25BE"),
                React.createElement("div", { className: "drop" }, g.items.map(i => React.createElement(Link, { key: i.p, to: i.p }, i.n)))))),
        React.createElement(Link, { to: "/contact/" }, "Contact")),
    React.createElement(ThemeToggle, null),
    React.createElement("a", { className: "call", href: "tel:+917204720437" }, "\u260E 7204 7204 37")); }
function CTA() { return React.createElement(Link, { className: "button", to: "/contact/" },
    "Book a consultation ",
    React.createElement(ArrowUpRight, { size: 19 })); }
function Hero({ title, subtitle, home = false }) { return React.createElement("section", { className: "hero" },
    React.createElement("div", null,
        React.createElement("span", { className: "eyebrow" }, "YOUR GLOBAL JOURNEY STARTS HERE"),
        React.createElement("h1", null, title),
        React.createElement("p", null, subtitle),
        React.createElement(CTA, null)),
    React.createElement("div", { className: "heroart" },
        React.createElement("img", { src: photo(0), alt: "Illustrated flight path over mountains" }),
        React.createElement("div", { className: "stamp" },
            React.createElement(Globe, null),
            " Explore. Learn. Fly."),
        React.createElement(Plane, { className: "flying", size: 48 }))); }
function Cards({ items }) { return React.createElement("div", { className: "cards" }, items.map((i, k) => React.createElement(Reveal, { key: i.p },
    React.createElement(Link, { className: "tile", to: i.p },
        React.createElement("img", { loading: "lazy", src: photo(k), alt: "" }),
        React.createElement("div", null,
            React.createElement("span", { className: "eyebrow" },
                "EXPLORE / ",
                String(k + 1).padStart(2, '0')),
            React.createElement("h3", null, i.n),
            React.createElement(ArrowUpRight, null)))))); }
function Section({ title, children }) { return React.createElement("section", { className: "section" },
    React.createElement(Reveal, null,
        React.createElement("h2", null, title)),
    children); }
function Contact() { return React.createElement(Section, { title: "Drop a message" },
    React.createElement("form", { onSubmit: e => { e.preventDefault(); document.getElementById('status').textContent = 'Please send your enquiry to info@brewandfly.com. This site does not submit data to a server.'; location.href = 'mailto:info@brewandfly.com?subject=Study%20abroad%20enquiry&body=' + encodeURIComponent(Array.from(new FormData(e.currentTarget)).map(([k, v]) => k + ': ' + v).join('\n')); } },
        ['First Name', 'Last Name', 'Email Address', 'Mobile number'].map((n, i) => React.createElement("label", { key: n },
            n,
            React.createElement("input", { required: true, type: i === 2 ? 'email' : i === 3 ? 'tel' : 'text', name: n }))),
        [['Preferred study destination', ...countries], ['When do you plan to study?', 'Within 6 months', 'Within a year', 'Later'], ['Preferred mode of counselling', 'Online', 'In person'], ['Preferred study level', 'Undergraduate', 'Postgraduate', 'Doctoral'], ['How would you fund your education?', 'Self-funded', 'Education loan', 'Scholarship', 'Other']].map(([n, ...opts]) => React.createElement("label", { key: n },
            n,
            React.createElement("select", { name: n, required: true, defaultValue: "" },
                React.createElement("option", { value: "", disabled: true }, "Select"),
                opts.map(o => React.createElement("option", { key: o }, o))))),
        React.createElement("button", { className: "button" }, "Prepare email enquiry"),
        React.createElement("p", { id: "status", role: "status" }, "This form prepares an email draft; send it in your email application."))); }
function Home() { return React.createElement("div", null,
    React.createElement(Hero, { title: React.createElement("div", null,
            "Your dreams.",
            React.createElement("br", null),
            React.createElement("em", null, "Beyond borders.")), subtitle: "Personalised study abroad guidance, from your first conversation to your arrival overseas.", home: true }),
    React.createElement(Section, { title: "Choose your dream destination" },
        React.createElement(Cards, { items: groups[1].items })),
    React.createElement(Section, { title: "Every step, together" },
        React.createElement(Cards, { items: groups[0].items })),
    React.createElement(Section, { title: "Why Brew & Fly?" },
        React.createElement("div", { className: "features" }, ['Tailored Counseling', 'Student-Centered Approach', 'Café-Styled Comfort', 'Expert Guidance', 'One-Stop Solutions'].map(n => React.createElement(Reveal, { key: n },
            React.createElement("article", null,
                React.createElement(Compass, null),
                React.createElement("h3", null, n)))))),
    React.createElement(Section, { title: "Find your course" },
        React.createElement(Cards, { items: groups[2].items })),
    React.createElement(Section, { title: "Latest from the blog" },
        React.createElement(Cards, { items: blogs.map(n => ({ n, p: `/blog/${slug(n)}/` })) })),
    React.createElement(Section, { title: "Hear from our students" },
        React.createElement(Testimonials, null)),
    React.createElement(Contact, null)); }
function Testimonials() { const names = ['Jahnavi — France', 'Prajwal — France', 'Gopika — UK', 'Maria — Canada']; return React.createElement("div", null,
    React.createElement("button", { className: "pause", onClick: e => { const paused = document.querySelector('.testimonial-track').classList.toggle('paused'); e.currentTarget.textContent = paused ? 'Resume animation' : 'Pause animation'; } }, "Pause animation"),
    React.createElement("div", { className: "testimonial-viewport" },
        React.createElement("div", { className: "testimonial-track" }, [0, 1].map(g => React.createElement("div", { className: "testimonial-group", key: g, "aria-hidden": g === 1 }, names.map(n => React.createElement("article", { className: "testimonial-card", key: n },
            React.createElement("span", { className: "quote" }, "\u201C"),
            React.createElement("p", null, "Read the published student stories on the original Brew & Fly website."),
            React.createElement("h3", null, n),
            React.createElement("a", { href: "https://brewandfly.com/", tabIndex: g === 1 ? -1 : 0 }, "Original website \u2197")))))))); }
function Detail({ name, description }) { return React.createElement("div", null,
    React.createElement(Hero, { title: name, subtitle: description }),
    React.createElement(Section, { title: "Your journey starts with a conversation" },
        React.createElement("div", { className: "features" }, ['Understand your goals', 'Explore your options', 'Plan your next steps'].map((n, i) => React.createElement(Reveal, { key: n },
            React.createElement("article", null,
                React.createElement("span", { className: "eyebrow" },
                    "0",
                    i + 1),
                React.createElement("h3", null, n))))),
        React.createElement(CTA, null)),
    React.createElement(Contact, null)); }
function Footer() { return React.createElement("footer", null,
    React.createElement("div", null,
        React.createElement("h2", null, "Brew & Fly"),
        React.createElement("p", null, "Let's get brewing!"),
        React.createElement("a", { href: "mailto:info@brewandfly.com" }, "info@brewandfly.com"),
        React.createElement("p", null, "7204 7204 37 \u00B7 7204 7204 73")),
    React.createElement("div", null, ['Home', 'About', 'FAQ', 'Policy', 'Services', 'Contact', 'Blog'].map(n => React.createElement(Link, { key: n, to: n === 'Home' ? '/' : `/${slug(n)}/` }, n))),
    React.createElement("div", null,
        React.createElement("h3", null, "Newsletter"),
        React.createElement("p", null, "Contact us to join our mailing list."),
        React.createElement("a", { href: "mailto:info@brewandfly.com?subject=Newsletter%20subscription" }, "Subscribe by email"))); }
function App() { let p = (window.__testPath || location.pathname).replace(/\/+$/, '') + '/'; const aliases = { '/study-in-the-uk/': '/study-in-uk/', '/study-in-the-usa/': '/study-in-usa/', '/study-engineering-abroad-with-brew-fly/': '/engineering/', '/destinations/': groups[1].path }; p = aliases[p] || p; let content; const group = groups.find(g => g.path === p); const item = groups.flatMap(g => g.items.map((i, k) => ({ ...i, description: g.name === 'Services' ? descriptions[k] : g.name === 'Destination' ? `Compare universities, tuition, entry requirements and student life in ${i.n.replace('Study in ', '')}.` : `Explore degree specialisations, entry requirements and career pathways in ${i.n}.` }))).find(i => i.p === p); const blog = blogs.find(n => p === `/blog/${slug(n)}/` || p === `/${slug(n)}/`); const extra = { '/about/': ['About Brew & Fly', 'Personalised study abroad guidance in a café-style setting.'], '/faq/': ['Frequently asked questions', 'Application timing, costs and visa requirements vary by destination. Contact our team to discuss your plans.'], '/policy/': ['Policy', 'This redesign does not store form data. Refer to the original website for official policies.'] }; if (p === '/')
    content = React.createElement(Home, null);
else if (group)
    content = React.createElement("div", null,
        React.createElement(Hero, { title: group.name, subtitle: "Explore your options" }),
        React.createElement(Section, { title: group.name },
            React.createElement(Cards, { items: group.items })));
else if (item)
    content = React.createElement(Detail, { name: item.n, description: item.description });
else if (p === '/color-flow/')
    content = React.createElement(Home, null);
else if (p === '/contact/')
    content = React.createElement("div", null,
        React.createElement(Hero, { title: "Let's get brewing", subtitle: "Connect with our team to plan your study abroad journey." }),
        React.createElement(Contact, null));
else if (p === '/blog/')
    content = React.createElement(Section, { title: "Latest from the blog" },
        React.createElement(Cards, { items: blogs.map(n => ({ n, p: `/blog/${slug(n)}/` })) }));
else if (blog)
    content = React.createElement(Detail, { name: blog, description: "Research your destination, prepare documents early and consult official university and immigration guidance." });
else if (extra[p])
    content = React.createElement(Detail, { name: extra[p][0], description: extra[p][1] });
else
    content = React.createElement(Section, { title: "Page not found" },
        React.createElement(Link, { to: "/" }, "Return home")); return React.createElement("div", null,
    React.createElement("div", { className: "progress", id: "progress" }),
    React.createElement(Header, null),
    React.createElement("main", null, content),
    React.createElement(Footer, null),
    React.createElement("a", { className: "floating", href: "tel:+917204720437", "aria-label": "Call Brew and Fly" }, "\u260E")); }
class ThemeToggle extends React.Component {
    constructor(props) { super(props); this.state = { dark: document.documentElement.dataset.theme === 'dark' }; }
    render() { const dark = this.state.dark; return React.createElement("button", { className: "theme-toggle", "aria-label": dark ? 'Switch to light theme' : 'Switch to dark theme', "aria-pressed": dark, onClick: () => { const next = !dark; document.documentElement.dataset.theme = next ? 'dark' : 'light'; try {
            localStorage.setItem('brew-theme', next ? 'dark' : 'light');
        }
        catch (e) { } this.setState({ dark: next }); } },
        dark ? '☀' : '☾',
        " ",
        React.createElement("span", null, dark ? 'Light' : 'Dark')); }
}
try {
    ReactDOM.render(React.createElement(App, null), document.getElementById('root'));
}
catch (e) {
    document.getElementById('root').textContent = 'Unable to load this page. Please reload.';
    console.error(e);
}
window.addEventListener('scroll', () => { const el = document.getElementById('progress'); if (el)
    el.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) + ')'; }, { passive: true });
