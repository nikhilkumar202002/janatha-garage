// All site content lives here. Edit text, prices and services in one place.

export const CONTACT = {
  address: 'Al Jerf Industrial 3, Ajman, United Arab Emirates',
  plusCode: 'CGJR+5XH',
  mapUrl: 'https://maps.google.com/?q=CGJR%2B5XH+Ajman',
  phones: ['+971 54 408 7874', '+971 52 820 7473', '+971 6 805 8389'],
  breakdown: '+971 6 805 8389',
  main: '+971 52 820 7473', // Header, floating Call and WhatsApp buttons
  email: 'Janathagarageuae@gmail.com',
  hours: 'Sat – Thu, 9:00 AM – 10:00 PM',
  social: [
    ['Facebook', 'f', 'https://www.facebook.com/Janathagarageuae/'],
    ['Instagram', 'ig', 'https://www.instagram.com/janathagarageuae/'],
    ['LinkedIn', 'in', 'https://www.linkedin.com/company/janathagarageuae/about/'],
  ],
}

// The folder the site is deployed in ("/" live, "/janathagarrage/" on staging). Set by BASE_PATH at build time.
// Wrap every internal link and public file path in withBase() so it works from any folder.
export const withBase = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')

// Site pages. Paths match the current live site so existing links keep working.
export const PATHS = {
  home: withBase('/'),
  about: withBase('/about-us/'),
  services: withBase('/services/'),
  gallery: withBase('/gallery/'),
  blog: withBase('/blog/'),
  contacts: withBase('/contacts/'),
}
export const servicePath = (s) => withBase(`/car-services/${s.slug}/`)

export const tel = (n) => 'tel:' + n.replace(/\s/g, '')

// Services car diagram.
// x/y: hotspot position on the car image (% of the box).
// tx/ty: where its dashed guide line ends.
export const SERVICES = [
  { k: 'electrical', slug: 'electrical-and-mechanical-jobs',
    intro: "A full-service offering that keeps your vehicle running at its best, backed by our commitment to quality, reliability and sustainability.",
    includes: [["Electrical services", "Diagnosis and repair of wiring faults and malfunctioning electrical components."], ["Mechanical repairs", "Engine, suspension and brake problems fixed with current tools and methods."], ["Preventive maintenance", "Regular check-ups that prevent costly breakdowns and extend your car's life."]],
    t: 'Electrical and Mechanical Jobs', icon: 'engine', x: 23, y: 25, tx: 23, ty: 50,
    lines: ['Diagnose wiring and electrical faults.', 'Repair engines, brakes and suspension.', 'Catch wear with preventive checks.'] },
  { k: 'ac', slug: 'ac-repair-and-maintenance',
    intro: "Keep your car's air conditioning working at its best, especially through the hot UAE summer.",
    includes: [["A/C repair", "Air conditioning faults diagnosed and repaired."], ["Cooling system", "Engine cooling system maintenance, flush and repair."], ["Preventive checks", "Regular servicing so the A/C is ready before summer."]],
    t: 'AC Repair and Maintenance', icon: 'snow', x: 42, y: 14, tx: 37, ty: 40,
    lines: ['Find and fix A/C faults.', 'Service the cooling system.', 'Check A/C performance before summer.'] },
  { k: 'accessories', slug: 'auto-accessories-fixing',
    intro: "Repair, maintenance and fitting of auto accessories that improve both your vehicle's function and its appearance.",
    includes: [["Fitting", "Accessories installed properly and safely."], ["Repair", "Faulty accessories diagnosed and fixed."], ["Upgrades", "Enhancements to function and look."]],
    t: 'Auto Accessories Fixing', icon: 'wrench', x: 66, y: 10, tx: 64, ty: 25,
    lines: ['Fit new accessories securely.', 'Repair existing fittings and upgrades.', 'Upgrade mirrors and roof fittings.'] },
  { k: 'detailing', slug: 'vehicle-detailing',
    intro: "Your car's appearance matters as much as its performance. Our detailing keeps it looking and feeling its best, with less impact on the environment.",
    includes: [["Exterior detailing", "Washing, waxing and polishing to lift grime and flaws, plus paint protection against the weather."], ["Interior detailing", "Deep cleaning, vacuuming and conditioning for a comfortable, hygienic cabin."], ["Detailing packages", "From quick touch-ups to full restorations."]],
    t: 'Vehicle Detailing', icon: 'sparkle', x: 65, y: 66, tx: 55, ty: 58,
    lines: ['Deep-clean seats and interiors.', 'Polish and protect the paintwork.', 'Wash and wax the exterior.'] },
  { k: 'battery', slug: 'battery-trading-and-service',
    intro: "Your one-stop shop for vehicle batteries, keeping your power source reliable so you can drive with confidence.",
    includes: [["Battery sales", "High-quality batteries matched to your vehicle, with help choosing the right one."], ["Installation", "Professional fitting by skilled technicians."], ["Testing and maintenance", "Diagnosis and upkeep that extend battery life and prevent breakdowns."]],
    t: 'Battery Trading and Service', icon: 'batt', x: 89, y: 25, tx: 87, ty: 50,
    lines: ['Find and fit the right battery.', 'Test battery and charging health.', 'Maintain the battery to extend its life.'] },
  { k: 'oil', slug: 'oil-service-and-repairs',
    intro: "Proper oil maintenance is key to your vehicle's longevity and performance. We use quality oil at affordable prices.",
    includes: [["Oil change", "Engine oil and filter replacement."], ["Oil, lube and filters", "Routine maintenance for long-term vehicle health."], ["Manufacturer service", "Service schedules as your manufacturer recommends."]],
    t: 'Oil Service and Repairs', icon: 'oil', x: 33, y: 81, tx: 30, ty: 64,
    lines: ['Replace engine oil and filters.', 'Service your car on schedule.', 'Use quality oil suited to your engine.'] },
  { k: 'emergency', slug: 'onsite-emergency-services',
    intro: "Car trouble can happen anytime, anywhere. We respond fast so you're back on the road with minimal disruption.",
    includes: [["Roadside assistance", "Flat tyre, dead battery or empty tank: our team responds immediately."], ["Mobile repairs", "Technicians come to you with tools and parts to fix faults on site."], ["Towing", "Careful, professional transport to our garage for full repairs."]],
    t: 'Onsite Emergency Services', icon: 'tow', x: 8, y: 64, tx: 9, ty: 56,
    lines: ['Get roadside help or mobile repairs.', 'Arrange towing for workshop repairs.', 'Help with flat tyres and dead batteries.'] },
]

export const serviceName = (k) =>
  SERVICES.find((s) => s.k === k)?.t || (k === 'other' ? 'Other / not sure' : 'General enquiry')

export const HERO_TITLES = [
  ["Your Car's VIP Treatment in ", 'Ajman'],
  ["Ajman's Auto Elegance ", 'Hub'],
  ["Ajman's Finest Car ", 'Workshop'],
]

export const STATS = [
  { n: 20, suffix: '+', label: 'Years of experience' },
  { n: 2.9, dec: 1, suffix: 'k', label: 'Vehicles repaired' },
  { n: 32, label: 'Technicians and workers' },
  { n: 100, suffix: '%', label: 'Satisfied customers' },
]

export const FEATURED = [
  ['scan', 'Diagnostics', "Certified technicians find and fix your vehicle's faults."],
  ['engine', 'Engine repair', 'Restoring engine performance and efficiency.'],
  ['oil', 'Oil, lube and filters', 'Routine maintenance that keeps your vehicle healthy.'],
  ['tire', 'Tires', 'Selection, installation and upkeep.'],
  ['gear', 'Transmission', 'From fluid changes to complex repairs.'],
  ['batt', 'Batteries', 'Testing, replacement and maintenance.'],
]

export const ADVANTAGES = [
  ['user', 'Customer-oriented service', 'Personalised service tailored to every customer and every car.'],
  ['tag', 'Affordable prices', 'Quality automotive care at a reasonable cost, with upfront, transparent pricing.'],
  ['shield', 'High-quality car parts', 'Only top-tier OEM parts, with the same care applied to every component we fit.'],
  ['cal', 'Book any time', 'Online quotes and booking around the clock, and mobile mechanics who come to your home or office.'],
]

export const FEATURES = [
  ['shield', '24-month / 24,000 km nationwide warranty'],
  ['tow', 'Courtesy local shuttle'],
  ['tag', 'Customer rewards program'],
  ['check', 'ASE-certified technicians'],
  ['clock', '24-hour roadside assistance'],
  ['key', 'Courtesy loaner vehicle'],
]

export const STEPS = [
  ['cal', 'Book', 'Request a quote or appointment online, or call us.'],
  ['scan', 'Diagnose', 'Certified technicians inspect the car and explain the price upfront.'],
  ['wrench', 'Repair', 'We fix it with quality OEM parts and oil.'],
  ['key', 'Drive away', 'Collect your car, covered by our service warranty.'],
]

export const PRICES = [
  ['Engine complete, 4-cylinder', '199.99'],
  ['Engine complete, 6-cylinder', '229.99'],
  ['Engine complete, 8-cylinder', '249.99'],
  ['Engine cradle', '100.99'],
  ['Engine short block', '119.99'],
  ['Engine wire harness', '33.99'],
]

export const REPAIRS = ['FREE loaner cars', 'FREE shuttle service', 'General auto repair and maintenance', 'Transmission repair and replacement', 'Fuel system repair', 'Exhaust system repair', 'Engine cooling system maintenance', 'Electrical diagnostics', 'Starting and charging repair', 'Wheel alignment', 'CV axles', 'Computer diagnostic testing', 'Manufacturer recommended service', 'Brake repair and replacement', 'Air conditioning A/C repair', 'Tire repair and replacement', 'Vehicle preventative maintenance', 'Emissions inspection', 'Emission repair facility', 'Tune up', 'Oil change', 'Brake job and brake service', 'Engine cooling system flush and repair', 'Steering and suspension work']

// Car make logos shown in the "All makes welcome" grid: [file in public/car-logo, brand name].
export const MAKES = [
  ['1.png', 'Alfa Romeo'], ['2.png', 'Aston Martin'], ['3.png', 'Bugatti'], ['4.png', 'Buick'],
  ['5.png', 'Land Rover'], ['6.png', 'Chevrolet'], ['7.png', 'Chrysler'], ['8.png', 'Daewoo'],
  ['9.png', 'Fiat'], ['10.png', 'MG'], ['11.png', 'Lancia'], ['12.png', 'Lamborghini'], ['13.png', 'Dodge'],
  ['14.png', 'Hyundai'], ['15.png', 'Mercedes-Benz'], ['16.png', 'Volkswagen'], ['17.png', 'Mazda'],
  ['18.png', 'Lotus'], ['19.png', 'Volvo'], ['20.png', 'Mitsubishi'], ['21.png', 'Ford'],
  ['22.png', 'MINI'], ['23.png', 'Nissan'], ['24.png', 'BMW'], ['25.png', 'Toyota'],
  ['26.png', 'Skoda'], ['27.png', 'Kia'], ['28.png', 'Maserati'], ['29.png', 'Saab'],
  ['30.png', 'Renault'], ['31.png', 'Subaru'], ['32.png', 'Peugeot'], ['33.png', 'Porsche'],
  ['46.png', 'Suzuki'],
]

export const GALLERY = [
  ['best-american-cars-repairs-1', 'Our workshop in Al Jerf Industrial 3'],
  ['janatha-garage-best-workshopinajman-1', 'Underbody work on the lift'],
  ['mechanic-customer', 'Talking you through the job'],
  ['tyre-inspection', 'Tyre and suspension checks'],
  ['carrepair-dubai-ajman', 'Modern lifts and service bays'],
  ['detailing-wrap', 'Detailing and protection'],
  ['showroom-check', 'Final quality check'],
  ['hero-customer', 'Repairs while you carry on with your day'],
  ['ajman-best-car-workshop', 'Opening day at the new workshop'],
  ['carworkshop-ajman-dubai', 'Janatha Garage, Ajman'],
]

export const FAQS = [
  ['How often should I change my oil and filter?', "Follow the interval in your owner's manual. Our technicians can also advise based on how and where you drive."],
  ['Do you offer warranties on repairs?', 'Yes. Our services are covered by a 24-month / 24,000 km nationwide warranty.'],
  ['What payment methods do you accept?', 'We accept cash and cards.'],
  ['How do I get a price estimate?', 'Use the estimate form at the top of this page, or call +971 54 408 7874.'],
]

// Blog posts. Add one object per article; the Blog page lists them, newest first.
// { slug: 'summer-ac-check', title: '...', date: '2026-12-01', excerpt: '...', image: withBase('/img/....jpg'), url: 'https://...' }
export const POSTS = []
