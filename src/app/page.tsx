"use client"

import { Car, CreditCard, MessageSquare, Shield, Truck } from "lucide-react";
import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from "@/components/navbar/NavbarStyleMinimal";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardTwo from "@/components/sections/feature/FeatureCardTwo";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import SocialProofTwo from "@/components/sections/socialProof/SocialProofTwo";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";

const assetMap: { id: string; url: string; alt?: string }[] = [
  {"id":"hero-car-showcase","url":"https://images.pexels.com/photos/32107420/pexels-photo-32107420.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of a vintage Cadillac at an outdoor car exhibition showcasing classic design and chrome details."},
  {"id":"about-dealership","url":"https://images.pexels.com/photos/11054324/pexels-photo-11054324.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Red SUV showcased in a stylish showroom with geometric lighting and marble walls."},
  {"id":"feature-financing","url":"https://images.pexels.com/photos/8441784/pexels-photo-8441784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Two professionals engaging in a business meeting, signing documents for a consulting agreement."},
  {"id":"feature-warranty","url":"https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Mechanic inspecting and adjusting tire pressure in an auto repair shop."},
  {"id":"feature-delivery","url":"https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A delivery driver wearing a face mask unloads packages from a van outside a modern building."},
  {"id":"car-sedan-luxury","url":"https://images.pexels.com/photos/13101559/pexels-photo-13101559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Two Mercedes Benz car keys resting on a luxurious leather seat, showcasing elegance and design."},
  {"id":"car-suv-family","url":"https://images.pexels.com/photos/4259350/pexels-photo-4259350.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A silver Volvo XC90 SUV parked on an urban rooftop, showcasing the vehicle's sleek design."},
  {"id":"car-sports-red","url":"https://images.pexels.com/photos/17623967/pexels-photo-17623967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Red luxury sports car with doors and trunk open, parked outdoors."},
  {"id":"testimonial-customer-1","url":"https://images.pexels.com/photos/6869043/pexels-photo-6869043.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Three delivery team members holding packages with smiles outdoors, showcasing teamwork and service."},
  {"id":"testimonial-customer-2","url":"https://images.pexels.com/photos/5647618/pexels-photo-5647618.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Happy confident mature African American male looking away and expecting important message on mobile phone while sitting in yellow automobile"},
  {"id":"testimonial-customer-3","url":"https://images.pexels.com/photos/7144185/pexels-photo-7144185.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Smiling woman holding car key in dealership showroom next to new vehicle."},
  {"id":"testimonial-customer-4","url":"https://images.pexels.com/photos/5622290/pexels-photo-5622290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Two men reviewing documents in a motorcycle dealership, discussing a purchase agreement."},
  {"id":"social-proof-bmw","url":"https://images.pexels.com/photos/5534978/pexels-photo-5534978.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Detailed shot of BMW car emblem focusing on its iconic grille and logo."},
  {"id":"social-proof-mercedes","url":"https://images.pexels.com/photos/104372/pexels-photo-104372.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Elegant Mercedes Benz logo on a tall sign with a bright blue sky background."},
  {"id":"social-proof-audi","url":"https://images.pexels.com/photos/6894432/pexels-photo-6894432.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Sleek Audi R8 parked in an urban setting with a vivid graffiti background."},
  {"id":"social-proof-lexus","url":"https://images.pexels.com/photos/8305278/pexels-photo-8305278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Person holding a Lexus car key inside a luxury vehicle's interior, showcasing brand elegance."},
  {"id":"social-proof-tesla","url":"https://images.pexels.com/photos/258083/pexels-photo-258083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of a Tesla charging station illuminated at night, showcasing modern automotive technology."},
  {"id":"social-proof-porsche","url":"https://images.pexels.com/photos/6152797/pexels-photo-6152797.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A striking purple Lamborghini Aventador parked on a London street, showcasing luxury and style."},
  {"id":"social-proof-jaguar","url":"https://images.pexels.com/photos/170809/pexels-photo-170809.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of Jaguar car emblem on a metallic chrome grille with a red background."},
  {"id":"contact-showroom","url":"https://images.pexels.com/photos/11054324/pexels-photo-11054324.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Red SUV showcased in a stylish showroom with geometric lighting and marble walls."}
];

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="AutoElite"
          button={{
            text: "Browse Inventory",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero" className="relative overflow-hidden">
        <div className="relative z-10">
          <HeroBillboard
            title="Premium Cars, Exceptional Service"
            description="Discover our curated collection of luxury and premium vehicles. From sports cars to family SUVs, find your perfect match with our expert guidance and unmatched customer service."
            tag="Premium Dealership"
            tagIcon={Car}
            buttons={[
              {
                text: "View Inventory",
                href: "product"
              },
              {
                text: "Schedule Test Drive",
                href: "contact"
              }
            ]}
            imageSrc={(() => {
              const _a = assetMap.find(a => a.id === "hero-car-showcase");
              return _a?.url ?? "/public/images/placeholder.webp";
            })()}
            imageAlt={(() => {
              const _a = assetMap.find(a => a.id === "hero-car-showcase");
              return _a?.alt ?? "Luxury car showroom with premium vehicles";
            })()}
          />
        </div>
      </div>

      <div id="about" data-section="about" className="bg-gradient-to-br from-background to-card">
        <div className="relative">
          <TextSplitAbout
            title="Excellence in Automotive"
            description={[
              "For over 25 years, AutoElite has been the premier destination for luxury and premium vehicles. We pride ourselves on offering an exceptional car buying experience with personalized service and expert guidance.",
              "Our commitment to quality extends beyond the sale. From comprehensive warranties to white-glove delivery service, we ensure every customer drives away completely satisfied with their investment."
            ]}
            buttons={[
              {
                text: "Our Story",
                href: "about"
              }
            ]}
            showBorder={true}
          />
        </div>
      </div>

      <div id="features" data-section="features" className="relative">
        <div className="relative z-10">
          <FeatureCardTwo
            title="Why Choose AutoElite"
            description="We go above and beyond to make your car buying experience seamless and enjoyable"
            tag="Our Services"
            tagIcon={Shield}
            features={[
              {
                title: "Flexible Financing",
                description: "Competitive rates and flexible terms to fit your budget. Our finance experts work with multiple lenders to secure the best deal for you.",
                icon: CreditCard
              },
              {
                title: "Comprehensive Warranty",
                description: "All vehicles come with our premium warranty coverage, including roadside assistance and priority service appointments.",
                icon: Shield
              },
              {
                title: "White Glove Delivery",
                description: "Enjoy the convenience of having your new vehicle delivered directly to your doorstep with our complimentary delivery service.",
                icon: Truck
              }
            ]}
            layout="default"
          />
        </div>
      </div>

      <div id="product" data-section="product">
        <div className="mx-auto px-4 md:px-6">
          <ProductCardThree
            title="Featured Vehicles"
            description="Explore our handpicked selection of premium automobiles"
            tag="Inventory"
            tagIcon={Car}
            products={[
              {
                id: "luxury-sedan",
                name: "Executive Luxury Sedan",
                price: "$65,900",
                imageSrc: (() => {
                  const _a = assetMap.find(a => a.id === "car-sedan-luxury");
                  return _a?.url ?? "/public/images/placeholder.webp";
                })(),
                imageAlt: (() => {
                  const _a = assetMap.find(a => a.id === "car-sedan-luxury");
                  return _a?.alt ?? "Luxury sedan in showroom";
                })(),
                initialQuantity: 1
              },
              {
                id: "family-suv",
                name: "Premium Family SUV",
                price: "$78,500",
                imageSrc: (() => {
                  const _a = assetMap.find(a => a.id === "car-suv-family");
                  return _a?.url ?? "/public/images/placeholder.webp";
                })(),
                imageAlt: (() => {
                  const _a = assetMap.find(a => a.id === "car-suv-family");
                  return _a?.alt ?? "Modern SUV for families";
                })(),
                initialQuantity: 1
              },
              {
                id: "sports-convertible",
                name: "Performance Sports Convertible",
                price: "$125,000",
                imageSrc: (() => {
                  const _a = assetMap.find(a => a.id === "car-sports-red");
                  return _a?.url ?? "/public/images/placeholder.webp";
                })(),
                imageAlt: (() => {
                  const _a = assetMap.find(a => a.id === "car-sports-red");
                  return _a?.alt ?? "Red sports convertible";
                })(),
                initialQuantity: 1
              }
            ]}
            buttons={[
              {
                text: "View All Inventory",
                href: "inventory"
              }
            ]}
          />
        </div>
      </div>

      <div id="testimonials" data-section="testimonials">
        <div className="mx-auto px-4 md:px-6">
          <TestimonialCardOne
            title="What Our Customers Say"
            description="Real experiences from satisfied AutoElite customers"
            tag="Testimonials"
            tagIcon={MessageSquare}
            testimonials={[
              {
                id: "1",
                name: "Michael Johnson",
                role: "CEO",
                company: "Tech Solutions Inc",
                rating: 5,
                imageSrc: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-1");
                  return _a?.url ?? "/public/images/placeholder.webp";
                })(),
                imageAlt: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-1");
                  return _a?.alt ?? "Michael Johnson customer photo";
                })()
              },
              {
                id: "2",
                name: "David Rodriguez",
                role: "Financial Advisor",
                company: "Investment Partners",
                rating: 5,
                imageSrc: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-2");
                  return _a?.url ?? "/public/images/placeholder.webp";
                })(),
                imageAlt: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-2");
                  return _a?.alt ?? "David Rodriguez customer photo";
                })()
              },
              {
                id: "3",
                name: "Sarah Mitchell",
                role: "Marketing Director",
                company: "Creative Agency",
                rating: 5,
                imageSrc: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-3");
                  return _a?.url ?? "/public/images/placeholder.webp";
                })(),
                imageAlt: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-3");
                  return _a?.alt ?? "Sarah Mitchell customer photo";
                })()
              },
              {
                id: "4",
                name: "James Chen",
                role: "Entrepreneur",
                company: "StartupXYZ",
                rating: 5,
                imageSrc: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-4");
                  return _a?.url ?? "/public/images/placeholder.webp";
                })(),
                imageAlt: (() => {
                  const _a = assetMap.find(a => a.id === "testimonial-customer-4");
                  return _a?.alt ?? "James Chen customer photo";
                })()
              }
            ]}
          />
        </div>
      </div>

      <div id="socialProof" data-section="socialProof">
        <div className="mx-auto px-4 md:px-6">
          <SocialProofTwo
            title="Authorized Dealer for Premium Brands"
            description="We represent the world's most prestigious automotive manufacturers"
            logos={[
              (() => {
                const _a = assetMap.find(a => a.id === "social-proof-bmw");
                return _a?.url ?? "/public/images/placeholder.webp";
              })(),
              (() => {
                const _a = assetMap.find(a => a.id === "social-proof-mercedes");
                return _a?.url ?? "/public/images/placeholder.webp";
              })(),
              (() => {
                const _a = assetMap.find(a => a.id === "social-proof-audi");
                return _a?.url ?? "/public/images/placeholder.webp";
              })(),
              (() => {
                const _a = assetMap.find(a => a.id === "social-proof-lexus");
                return _a?.url ?? "/public/images/placeholder.webp";
              })(),
              (() => {
                const _a = assetMap.find(a => a.id === "social-proof-tesla");
                return _a?.url ?? "/public/images/placeholder.webp";
              })()
            ]}
          />
        </div>
      </div>

      <div id="contact" data-section="contact" className="bg-gradient-to-t from-card to-background">
        <div className="relative">
          <ContactSplitForm
            title="Ready to Find Your Perfect Car?"
            description="Contact us today to schedule a test drive or get more information about our inventory. Our sales experts are here to help you find the ideal vehicle."
            inputs={[
              {
                name: "name",
                type: "text",
                placeholder: "Your Name",
                required: true
              },
              {
                name: "email",
                type: "email",
                placeholder: "Email Address",
                required: true
              },
              {
                name: "phone",
                type: "tel",
                placeholder: "Phone Number",
                required: true
              }
            ]}
            textarea={{
              name: "message",
              placeholder: "Tell us about your dream car or any specific questions you have...",
              rows: 5,
              required: true
            }}
            buttonText="Schedule Consultation"
            imageSrc={(() => {
              const _a = assetMap.find(a => a.id === "contact-showroom");
              return _a?.url ?? "/public/images/placeholder.webp";
            })()}
            imageAlt={(() => {
              const _a = assetMap.find(a => a.id === "contact-showroom");
              return _a?.alt ?? "AutoElite showroom interior";
            })()}
            mediaPosition="right"
          />
        </div>
      </div>

      <div id="footer" data-section="footer">
        <div className="mx-auto px-4 md:px-6">
          <FooterBaseReveal
            columns={[
              {
                title: "Inventory",
                items: [
                  {
                    label: "Luxury Sedans",
                    href: "sedans"
                  },
                  {
                    label: "Premium SUVs",
                    href: "suvs"
                  },
                  {
                    label: "Sports Cars",
                    href: "sports"
                  },
                  {
                    label: "Electric Vehicles",
                    href: "electric"
                  }
                ]
              },
              {
                title: "Services",
                items: [
                  {
                    label: "Financing",
                    href: "financing"
                  },
                  {
                    label: "Trade-In",
                    href: "trade-in"
                  },
                  {
                    label: "Service Center",
                    href: "service"
                  },
                  {
                    label: "Parts & Accessories",
                    href: "parts"
                  }
                ]
              },
              {
                title: "Company",
                items: [
                  {
                    label: "About Us",
                    href: "about"
                  },
                  {
                    label: "Careers",
                    href: "careers"
                  },
                  {
                    label: "Contact",
                    href: "contact"
                  },
                  {
                    label: "Reviews",
                    href: "reviews"
                  }
                ]
              },
              {
                title: "Support",
                items: [
                  {
                    label: "Help Center",
                    href: "help"
                  },
                  {
                    label: "Warranty",
                    href: "warranty"
                  },
                  {
                    label: "Roadside Assistance",
                    href: "roadside"
                  },
                  {
                    label: "Owner Resources",
                    href: "resources"
                  }
                ]
              }
            ]}
            copyrightText="© 2025 AutoElite Premium Cars | All rights reserved"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}