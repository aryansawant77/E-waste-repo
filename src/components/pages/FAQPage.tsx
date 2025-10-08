import React from 'react';
import { HelpCircle, Shield, Truck, DollarSign, Recycle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { Card, CardContent } from '../ui/card';

export function FAQPage() {
  const faqCategories = [
    {
      title: 'General Questions',
      icon: HelpCircle,
      color: 'bg-blue-100 text-blue-600',
      faqs: [
        {
          question: 'What is EcoRecycle and how does it work?',
          answer: 'EcoRecycle is a platform that helps you sell or donate your electronic devices responsibly. Simply select your device category, answer a few questions about its condition, get an instant quote, and schedule a free pickup. We handle the rest!'
        },
        {
          question: 'What types of electronic devices do you accept?',
          answer: 'We accept a wide range of electronics including smartphones, tablets, laptops, desktops, TVs, air conditioners, refrigerators, washing machines, kitchen appliances, and many other electronic devices - both working and non-working.'
        },
        {
          question: 'Do you accept broken or non-working devices?',
          answer: 'Yes! We accept devices in any condition. Even broken electronics have value through recycling. Our pricing algorithm considers the condition and provides fair quotes for non-working devices too.'
        },
        {
          question: 'Is the service available in my area?',
          answer: 'We currently serve major cities across India. Enter your pincode during checkout to check availability. We are constantly expanding our service areas.'
        }
      ]
    },
    {
      title: 'Data Safety & Security',
      icon: Shield,
      color: 'bg-green-100 text-green-600',
      faqs: [
        {
          question: 'How do you ensure my personal data is completely erased?',
          answer: 'We use certified data wiping protocols that comply with international standards (NIST 800-88, DoD 5220.22-M). All data is overwritten multiple times making it completely unrecoverable. We provide a certificate of data destruction upon request.'
        },
        {
          question: 'What happens to my photos, contacts, and personal files?',
          answer: 'All personal data including photos, contacts, messages, and files are permanently erased using military-grade data wiping software. This process is irreversible and ensures complete privacy protection.'
        },
        {
          question: 'Can I remove my data myself before pickup?',
          answer: 'While you can perform a factory reset, we still recommend our professional data wiping service as factory resets don\'t permanently delete data. Our certified process ensures complete data destruction.'
        },
        {
          question: 'Do you provide data destruction certificates?',
          answer: 'Yes, we provide official certificates of data destruction upon request. This document confirms that all data has been securely wiped according to industry standards.'
        }
      ]
    },
    {
      title: 'Pickup & Logistics',
      icon: Truck,
      color: 'bg-purple-100 text-purple-600',
      faqs: [
        {
          question: 'Is pickup really free?',
          answer: 'Yes, pickup is completely free for all orders. There are no hidden charges or minimum order requirements. We come to your doorstep at your convenience.'
        },
        {
          question: 'How soon can you pick up my items?',
          answer: 'We typically offer pickup slots within 24-48 hours of order confirmation. You can choose from available time slots during the checkout process.'
        },
        {
          question: 'What if I\'m not available during pickup?',
          answer: 'You can reschedule your pickup up to 2 hours before the scheduled time. Simply call our support team or use the rescheduling link in your confirmation message.'
        },
        {
          question: 'Do I need to pack the items myself?',
          answer: 'No packing required! Our pickup team comes with proper packaging materials and handles everything safely. Just keep your items ready for inspection.'
        },
        {
          question: 'What areas do you provide pickup service?',
          answer: 'We provide pickup services in major cities and their surrounding areas. During checkout, enter your pincode to confirm if pickup is available in your location.'
        }
      ]
    },
    {
      title: 'Pricing & Payments',
      icon: DollarSign,
      color: 'bg-yellow-100 text-yellow-600',
      faqs: [
        {
          question: 'How do you determine the price of my device?',
          answer: 'Our intelligent pricing algorithm considers multiple factors including device brand, model, age, condition, market demand, and current resale value to provide fair and competitive quotes.'
        },
        {
          question: 'Can the final price be different from the online quote?',
          answer: 'The final price may vary slightly based on the actual physical condition of your device during inspection. However, we strive to minimize differences and will explain any price adjustments clearly.'
        },
        {
          question: 'What payment methods do you support?',
          answer: 'We support multiple payment methods including cash on pickup, bank transfer (NEFT/RTGS), UPI payments (Google Pay, PhonePe, Paytm), and digital wallets. You can also choose to donate your amount to environmental charities.'
        },
        {
          question: 'When will I receive payment?',
          answer: 'Payment is made immediately after device inspection and acceptance. For cash payments, you receive money on the spot. For digital payments, transfers are processed instantly during pickup.'
        },
        {
          question: 'Is there a minimum value requirement?',
          answer: 'There is no minimum value requirement. We accept devices of any value and provide fair pricing for all electronics, regardless of their worth.'
        }
      ]
    },
    {
      title: 'Recycling & Environment',
      icon: Recycle,
      color: 'bg-teal-100 text-teal-600',
      faqs: [
        {
          question: 'What happens to my device after pickup?',
          answer: 'Working devices are refurbished and resold to extend their lifespan. Non-repairable devices are responsibly recycled, with valuable materials recovered and hazardous substances properly disposed of according to environmental regulations.'
        },
        {
          question: 'How does this help the environment?',
          answer: 'Electronic recycling prevents toxic materials from landfills, reduces the need for mining new materials, saves energy, and reduces carbon emissions. Each device recycled contributes to a cleaner planet.'
        },
        {
          question: 'Are you certified for electronic waste handling?',
          answer: 'Yes, we are certified by the Central Pollution Control Board (CPCB) and follow all e-waste management rules. Our recycling partners are also certified and audit-compliant.'
        },
        {
          question: 'Can I get a certificate for environmental contribution?',
          answer: 'Yes, we provide environmental impact certificates that detail your contribution to e-waste reduction and carbon footprint savings. This can be useful for corporate ESG reporting.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-green-100 max-w-2xl mx-auto">
            Find answers to common questions about our e-waste recycling service, 
            data security, and pickup process.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {faqCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <Card key={categoryIndex}>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${category.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      {category.title}
                    </h2>
                  </div>
                  
                  <Accordion type="single" collapsible className="space-y-2">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem 
                        key={faqIndex} 
                        value={`${categoryIndex}-${faqIndex}`}
                        className="border rounded-lg px-4"
                      >
                        <AccordionTrigger className="text-left hover:no-underline">
                          <span className="font-medium text-gray-900">
                            {faq.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact Section */}
        <Card className="mt-12 bg-blue-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-blue-700 mb-6">
              Our customer support team is here to help you with any questions 
              or concerns you may have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center justify-center space-x-2 text-blue-700">
                <span>📞</span>
                <span>+91 1800-123-4567 (Toll Free)</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-blue-700">
                <span>✉️</span>
                <span>support@ecorecycle.com</span>
              </div>
            </div>
            <p className="text-sm text-blue-600 mt-4">
              Available Monday to Saturday, 9:00 AM - 8:00 PM
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}