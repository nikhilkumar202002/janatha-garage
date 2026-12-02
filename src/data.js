// All site content lives here. Edit text, prices and services in one place.

export const CONTACT = {
  address: 'Al Jerf Industrial 3, Ajman, UAE',
  plusCode: 'CGJR+5XH',
  mapUrl: 'https://maps.google.com/?q=CGJR%2B5XH+Ajman',
  phones: ['+971 54 408 7874', '+971 52 820 7473', '+971 6 805 8389'],
  breakdown: '+971 6 805 8389',
  email: 'Janathagarageuae@gmail.com',
  hours: 'Sat – Thu, 9:00 AM – 10:00 PM',
  blog: 'https://janathagaragesuae.com/blog/',
}

export const tel = (n) => 'tel:' + n.replace(/\s/g, '')

// Services car diagram.
// x/y: hotspot position on the car image (% of the box).
// tx/ty: where its dashed guide line ends.
export const SERVICES = [
  { k: 'electrical', t: 'Electrical and Mechanical Jobs', icon: 'engine', x: 23, y: 25, tx: 23, ty: 50,
    lines: ['Diagnose wiring and electrical faults.', 'Repair engines, brakes and suspension.', 'Catch wear with preventive checks.'] },
  { k: 'ac', t: 'AC Repair and Maintenance', icon: 'snow', x: 42, y: 14, tx: 37, ty: 40,
    lines: ['Find and fix A/C faults.', 'Service the cooling system.', 'Check A/C performance before summer.'] },
  { k: 'accessories', t: 'Auto Accessories Fixing', icon: 'wrench', x: 66, y: 10, tx: 64, ty: 25,
    lines: ['Fit new accessories securely.', 'Repair existing fittings and upgrades.', 'Upgrade mirrors and roof fittings.'] },
  { k: 'detailing', t: 'Vehicle Detailing', icon: 'sparkle', x: 65, y: 66, tx: 55, ty: 58,
    lines: ['Deep-clean seats and interiors.', 'Polish and protect the paintwork.', 'Wash and wax the exterior.'] },
  { k: 'battery', t: 'Battery Trading and Service', icon: 'batt', x: 89, y: 25, tx: 87, ty: 50,
    lines: ['Find and fit the right battery.', 'Test battery and charging health.', 'Maintain the battery to extend its life.'] },
  { k: 'oil', t: 'Oil Service and Repairs', icon: 'oil', x: 33, y: 81, tx: 30, ty: 64,
    lines: ['Replace engine oil and filters.', 'Service your car on schedule.', 'Use quality oil suited to your engine.'] },
  { k: 'emergency', t: 'Onsite Emergency Services', icon: 'tow', x: 8, y: 64, tx: 9, ty: 56,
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

export const MAKES = ['Ford', 'Chevrolet', 'GMC', 'Jeep', 'Dodge', 'Cadillac', 'Mercedes-Benz', 'BMW', 'Audi', 'Volkswagen', 'Porsche', 'Land Rover']

export const GALLERY = [
  ['mechanic-customer', 'Talking you through the job'],
  ['tyre-inspection', 'Tyre and suspension checks'],
  ['detailing-wrap', 'Detailing and protection'],
  ['showroom-check', 'Final quality check'],
  ['hero-customer', 'Repairs while you carry on with your day'],
]

export const FAQS = [
  ['How often should I change my oil and filter?', "Follow the interval in your owner's manual. Our technicians can also advise based on how and where you drive."],
  ['Do you offer warranties on repairs?', 'Yes. Our services are covered by a 24-month / 24,000 km nationwide warranty.'],
  ['What payment methods do you accept?', 'We accept cash and cards.'],
  ['How do I get a price estimate?', 'Use the estimate form at the top of this page, or call +971 54 408 7874.'],
]
