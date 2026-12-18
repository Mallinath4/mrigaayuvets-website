import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';

const SITE = 'https://www.mrigaayuvets.com';
const IMAGE = `${SITE}/images/generated/mrigaayuvets-home-vet.webp`;

const pages = {
  '/': ['Veterinary Home Visit in Mumbai | MrigaAyu Vets', 'Looking for a vet at home in Mumbai? Enquire with MrigaAyu Vets for dog and cat consultations, vaccination, preventive care and follow-up support. Visit availability depends on your location and your pet’s needs.'],
  '/about': ['About MrigaAyu Vets | Mumbai Veterinary Care', 'Meet MrigaAyu Vets and learn about our approach to thoughtful veterinary care, pet wellness and home-visit enquiries for dogs and cats in Mumbai.'],
  '/services': ['Veterinary Services in Mumbai for Dogs & Cats | MrigaAyu', 'Explore pet vaccination, general treatment, deworming, grooming, dental care, diagnostics and nutrition guidance. Enquire about veterinary home visits in Mumbai.'],
  '/appointment': ['Book a Vet Home Visit in Mumbai | MrigaAyu Vets', 'Request a veterinary home visit in Mumbai for your dog or cat. Share your neighbourhood, pet details and concern so the team can confirm availability.'],
  '/contact': ['Contact a Vet in Mumbai | MrigaAyu Vets', 'Contact MrigaAyu Vets to enquire about veterinary home visits, pet consultations and care services for dogs and cats in Mumbai. Call +91 82086 57969.'],
  '/gallery': ['Pet Care Gallery in Mumbai | MrigaAyu Vets', 'View photos related to pets, veterinary care and the services offered by MrigaAyu Vets in Mumbai.'],
  '/blogs': ['Pet Health & Care Articles | MrigaAyu Vets Mumbai', 'Read practical pet-care articles about dog health, cat care, nutrition, puppy care, vaccinations and veterinary checkups.'],
  '/privacy': ['Privacy Policy | MrigaAyu Vets', 'Read the MrigaAyu Vets privacy policy and learn how enquiry and appointment information is handled.'],
  '/terms': ['Terms of Service | MrigaAyu Vets', 'Review the terms for using the MrigaAyu Vets website and requesting veterinary services.'],
  '/refund': ['Cancellation & Refund Policy | MrigaAyu Vets', 'Read the MrigaAyu Vets cancellation and refund policy for appointment and service requests.']
};

const servicePages = {
  vaccination: ['Pet Vaccination in Mumbai for Dogs & Cats', 'Learn about routine dog and cat vaccination, preventive health and how to enquire about vaccination support in Mumbai. Follow a veterinarian’s advice for your pet’s schedule.'],
  'general-treatment': ['Veterinary Consultation & Pet Treatment in Mumbai', 'Enquire about veterinary assessment and general treatment support for dogs and cats in Mumbai. The right care depends on a veterinarian’s examination and your pet’s condition.'],
  deworming: ['Dog & Cat Deworming in Mumbai | MrigaAyu Vets', 'Learn about parasite prevention and deworming for dogs and cats. Ask MrigaAyu Vets about suitable veterinary guidance in Mumbai.'],
  'pet-grooming': ['Pet Grooming at Home in Mumbai | MrigaAyu Vets', 'Explore grooming enquiries for dogs and cats in Mumbai. Service availability and suitability depend on your pet’s coat, health and location.'],
  'nail-trimming': ['Dog & Cat Nail Trimming in Mumbai', 'Enquire about nail-trimming support for dogs and cats in Mumbai. Safe handling and suitability depend on your pet’s needs.'],
  'dental-care': ['Pet Dental Care in Mumbai | MrigaAyu Vets', 'Learn about dental hygiene and veterinary dental-care enquiries for dogs and cats in Mumbai. Dental disease requires assessment by a qualified veterinarian.'],
  'xray-imaging': ['Pet X-Ray & Diagnostic Imaging in Mumbai', 'Enquire about diagnostic imaging options for pets in Mumbai. X-rays and other investigations should be recommended and interpreted by a veterinarian.'],
  'emergency-care': ['Pet Emergency Care Guidance | MrigaAyu Vets Mumbai', 'Know when a pet needs urgent veterinary attention. For breathing difficulty, collapse, severe bleeding, seizures or major trauma, seek immediate emergency veterinary care.'],
  'nutrition-guidance': ['Dog & Cat Nutrition Guidance in Mumbai', 'Explore nutrition guidance for dogs and cats, including life-stage and wellness considerations. Ask a veterinarian about your pet’s individual dietary needs.']
};

const blogPages = {
  'puppy-proofing': ['Puppy-Proofing Your Home | MrigaAyu Vets', 'Practical puppy-proofing tips to help make your home safer for a curious young dog.'],
  'puppy-care': ['Puppy Care Guide | MrigaAyu Vets', 'Learn about puppy wellness, feeding, preventive care, socialisation and veterinary checkups.'],
  'vet-checkups': ['Why Regular Vet Checkups Matter | MrigaAyu Vets', 'Understand routine veterinary checkups and how preventive care supports dog and cat health.'],
  'pet-nutrition': ['Pet Nutrition Guide for Dogs & Cats | MrigaAyu Vets', 'Explore practical pet nutrition topics and discuss individual diet choices with your veterinarian.'],
  'dog-training': ['Dog Training Tips | MrigaAyu Vets', 'Helpful dog-training basics for building routines, confidence and positive everyday behaviour.'],
  'cat-care': ['Cat Care Guide | MrigaAyu Vets', 'Practical cat-care information covering everyday wellbeing, preventive health and home environments.'],
  'senior-pet-care': ['Senior Dog & Cat Care | MrigaAyu Vets', 'Learn how to support ageing pets with comfort, observation and regular veterinary care.'],
  'dog-breeds': ['Choosing a Dog Breed | MrigaAyu Vets', 'Consider lifestyle, exercise, grooming and health needs when choosing a dog breed.'],
  'pet-emergencies': ['Pet Emergency First-Aid Awareness | MrigaAyu Vets', 'Learn to recognise warning signs in pets and when to seek immediate veterinary emergency care.']
};

function makeSchema(pathname, title, description) {
  const organization = {
    '@type': 'VeterinaryCare',
    '@id': `${SITE}/#veterinary-care`,
    name: 'MrigaAyu Vets',
    url: `${SITE}/`,
    image: IMAGE,
    telephone: '+91-8208657969',
    description: 'Veterinary care and home-visit enquiries for dogs and cats in Mumbai.',
    areaServed: { '@type': 'City', name: 'Mumbai', containedInPlace: { '@type': 'State', name: 'Maharashtra' } },
    sameAs: []
  };
  const graph = [
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'MrigaAyu Vets', inLanguage: 'en-IN', publisher: { '@id': `${SITE}/#veterinary-care` } },
    organization,
    { '@type': 'WebPage', '@id': `${SITE}${pathname}#webpage`, url: `${SITE}${pathname}`, name: title, description, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#veterinary-care` }, inLanguage: 'en-IN' }
  ];
  return { '@context': 'https://schema.org', '@graph': graph };
}

export default function RouteSEO() {
  const { pathname } = useLocation();
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  let [title, description] = pages[normalizedPath] || [];
  const serviceSlug = normalizedPath.startsWith('/services/') ? normalizedPath.split('/')[2] : '';
  const blogSlug = normalizedPath.startsWith('/blogs/') ? normalizedPath.split('/')[2] : '';
  if (!title && serviceSlug) {
    [title, description] = servicePages[serviceSlug] || [`Veterinary ${serviceSlug.replace(/-/g, ' ')} in Mumbai | MrigaAyu Vets`, `Enquire about ${serviceSlug.replace(/-/g, ' ')} for dogs and cats in Mumbai. Contact MrigaAyu Vets to confirm service details and availability.`];
  }
  if (!title && blogSlug) {
    [title, description] = blogPages[blogSlug] || [`${blogSlug.replace(/-/g, ' ')} | MrigaAyu Vets Pet Care`, `Read pet-care information from MrigaAyu Vets for dog and cat parents.`];
  }
  if (!title) {
    title = 'Veterinary Home Visits in Mumbai | MrigaAyu Vets';
    description = 'Veterinary home-visit enquiries and pet healthcare information for dogs and cats in Mumbai.';
  }
  const isAdmin = normalizedPath.startsWith('/admin');
  const canonical = `${SITE}${normalizedPath}`;
  const schema = makeSchema(normalizedPath, title, description);
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content={isAdmin ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
    {!isAdmin && <link rel="canonical" href={canonical} />}
    <meta name="keywords" content="veterinary home visit Mumbai, vet at home Mumbai, dog vet Mumbai, cat vet Mumbai, pet vaccination Mumbai, veterinary services Mumbai" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MrigaAyu Vets" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={IMAGE} />
    <meta property="og:image:alt" content="Veterinarian providing gentle pet care at home" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={IMAGE} />
    {!isAdmin && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
  </Helmet>;
}
