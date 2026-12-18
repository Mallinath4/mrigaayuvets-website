import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';

const SITE = 'https://www.mrigaayuvets.com';
const pages = {
  '/': ['Veterinary Doctor at Home in Mumbai | MrigaAayu Vets', 'Book veterinary home visits in Mumbai for dogs and cats. Explore pet consultations, vaccination, general treatment, grooming, wound care and follow-up support from MrigaAayu Vets.'],
  '/about': ['About MrigaAayu Vets | Veterinary Home Care in Mumbai', 'Learn about MrigaAayu Vets and our approach to accessible, compassionate veterinary home visits and pet healthcare support in Mumbai.'],
  '/services': ['Veterinary Services for Dogs & Cats in Mumbai | MrigaAayu Vets', 'Explore veterinary services in Mumbai including home consultations, vaccination, deworming, grooming, dental care, diagnostics and general treatment.'],
  '/appointment': ['Book a Vet Home Visit in Mumbai | MrigaAayu Vets', 'Request a veterinary home visit in Mumbai for your dog or cat. Share your pet’s needs and preferred appointment details with MrigaAayu Vets.'],
  '/contact': ['Contact MrigaAayu Vets | Home Visit Vet Mumbai', 'Contact MrigaAayu Vets to enquire about veterinary home visits, pet consultations and care services for dogs and cats in Mumbai.'],
  '/gallery': ['Pet Care Gallery | MrigaAayu Vets Mumbai', 'View photos related to veterinary care, pets and the home-visit services offered by MrigaAayu Vets in Mumbai.'],
  '/blogs': ['Pet Care Advice & Veterinary Articles | MrigaAayu Vets', 'Read practical pet care articles about dog health, cat care, nutrition, vaccinations, puppy care and veterinary checkups.'],
  '/privacy': ['Privacy Policy | MrigaAayu Vets', 'Read the MrigaAayu Vets privacy policy and learn how enquiry and appointment information is handled.'],
  '/terms': ['Terms of Service | MrigaAayu Vets', 'Review the terms for using the MrigaAayu Vets website and requesting veterinary services.'],
  '/refund': ['Cancellation & Refund Policy | MrigaAayu Vets', 'Read the MrigaAayu Vets cancellation and refund policy for appointment and service requests.']
};
const serviceNames = {
  vaccination: 'Pet Vaccination in Mumbai', 'general-treatment': 'General Pet Treatment in Mumbai', deworming: 'Pet Deworming in Mumbai', 'pet-grooming': 'Pet Grooming at Home in Mumbai', 'nail-trimming': 'Pet Nail Trimming in Mumbai', 'dental-care': 'Pet Dental Care in Mumbai', 'xray-imaging': 'Pet X-Ray & Imaging in Mumbai', 'emergency-care': 'Emergency Veterinary Assistance in Mumbai', 'nutrition-guidance': 'Pet Nutrition Guidance in Mumbai'
};
const blogNames = {
  'puppy-proofing': 'Puppy Proofing Tips', 'puppy-care': 'Puppy Care Guide', 'vet-checkups': 'Why Regular Veterinary Checkups Matter', 'pet-nutrition': 'Pet Nutrition Guide', 'dog-training': 'Dog Training Tips', 'cat-care': 'Cat Care Guide', 'senior-pet-care': 'Senior Pet Care', 'dog-breeds': 'Choosing a Dog Breed', 'pet-emergencies': 'How to Respond to Pet Emergencies'
};
function titleCase(slug='') { return slug.split('-').map(x => x.charAt(0).toUpperCase()+x.slice(1)).join(' '); }
export default function RouteSEO() {
  const { pathname } = useLocation();
  let [title, description] = pages[pathname] || [];
  if (!title && pathname.startsWith('/services/')) {
    const slug = pathname.split('/')[2];
    const name = serviceNames[slug] || `${titleCase(slug)} for Pets in Mumbai`;
    title = `${name} | MrigaAayu Vets`;
    description = `Learn about ${name.toLowerCase()} from MrigaAayu Vets. Enquire about suitable veterinary care and home-visit availability in Mumbai for dogs and cats.`;
  }
  if (!title && pathname.startsWith('/blogs/')) {
    const slug = pathname.split('/')[2];
    const name = blogNames[slug] || titleCase(slug);
    title = `${name} | MrigaAayu Vets Pet Care Blog`;
    description = `Read about ${name.toLowerCase()}, with helpful information for dog and cat parents from the MrigaAayu Vets pet care blog.`;
  }
  if (!title) { title = 'Veterinary Home Visits in Mumbai | MrigaAayu Vets'; description = 'Veterinary home visit enquiries and pet healthcare information from MrigaAayu Vets in Mumbai.'; }
  const isAdmin = pathname.startsWith('/admin');
  const canonical = `${SITE}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content={isAdmin ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
    {!isAdmin && <link rel="canonical" href={canonical} />}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MrigaAayu Vets" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={`${SITE}/images/generated/mrigaayuvets-home-vet.webp`} />
    <meta property="og:image:alt" content="Veterinarian providing gentle pet care at home" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={`${SITE}/images/generated/mrigaayuvets-home-vet.webp`} />
  </Helmet>;
}
