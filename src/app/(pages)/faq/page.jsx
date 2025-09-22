'use client'
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, Book, Heart, Globe, DollarSign, Phone, Users } from 'lucide-react';
import Navbar from '@/components/common/Navbar';
import Footer from '../home/components/Footer';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openItems, setOpenItems] = useState([]);

  const categories = [
    { id: 'all', name: 'All Questions', icon: Book, count: 24 },
    { id: 'ministry', name: 'About Ministry', icon: Heart, count: 6 },
    { id: 'donations', name: 'Donations', icon: DollarSign, count: 5 },
    { id: 'prayer', name: 'Prayer Requests', icon: Users, count: 4 },
    { id: 'broadcasting', name: 'TV & Radio', icon: Globe, count: 5 },
    { id: 'contact', name: 'Contact & Support', icon: Phone, count: 4 }
  ];

  const faqItems = [
    {
      id: 1,
      category: 'ministry',
      question: 'What is Jimmy Swaggart Ministries?',
      answer: 'Jimmy Swaggart Ministries (JSM) is a Christian ministry founded in 1969, dedicated to spreading the Gospel of Jesus Christ worldwide through television, radio, internet, and print media. Our mission is to reach souls for Christ and provide biblical teaching to believers around the globe.'
    },
    {
      id: 2,
      category: 'ministry',
      question: 'What does JSM believe?',
      answer: 'JSM holds to fundamental Christian beliefs including salvation by grace through faith in Jesus Christ, the authority of Scripture, the Trinity, and the importance of living a holy life. We believe in the power of the Cross and the finished work of Christ for salvation and sanctification.'
    },
    {
      id: 3,
      category: 'broadcasting',
      question: 'How can I watch JSM programming?',
      answer: 'JSM programming is available 24/7 through multiple channels: SonLife Broadcasting Network on television, online streaming at sonlifetv.com, mobile apps, and various satellite and cable providers worldwide. Check our website for local listings in your area.'
    },
    {
      id: 4,
      category: 'broadcasting',
      question: 'What programs does JSM offer?',
      answer: 'Our programming includes "The Message of the Cross" with Jimmy Swaggart, "Generation of the Cross" with Donnie Swaggart, "Crossfire" with various ministers, worship services, and special events. We also feature music programming and children\'s content.'
    },
    {
      id: 5,
      category: 'donations',
      question: 'How can I support JSM financially?',
      answer: 'You can support JSM through one-time gifts or monthly partnerships via our website, phone (225-768-7000), or mail. We accept credit cards, checks, and electronic transfers. All donations are tax-deductible and go directly toward ministry operations and outreach.'
    },
    {
      id: 6,
      category: 'donations',
      question: 'Are my donations tax-deductible?',
      answer: 'Yes, all donations to Jimmy Swaggart Ministries are tax-deductible to the full extent allowed by law. You will receive a receipt for your records, and annual giving statements are provided for tax purposes. Our tax ID number is 72-0652888.'
    },
    {
      id: 7,
      category: 'donations',
      question: 'How are donations used?',
      answer: 'Donations support television and radio broadcasting, international missions, Bible distribution, ministry operations, and outreach programs. We maintain transparency in our financial stewardship and provide annual reports showing how funds are utilized for ministry purposes.'
    },
    {
      id: 8,
      category: 'prayer',
      question: 'How can I submit a prayer request?',
      answer: 'Prayer requests can be submitted through our website prayer form, by calling our 24/7 prayer line at (225) 768-7777, or by mailing your request to our ministry address. Our dedicated prayer team prays for every request received.'
    },
    {
      id: 9,
      category: 'prayer',
      question: 'Is there a cost for prayer requests?',
      answer: 'No, prayer requests are completely free. Our prayer ministry is supported by the generous donations of our partners. We believe prayer is a fundamental ministry service that should be available to everyone in need.'
    },
    {
      id: 10,
      category: 'prayer',
      question: 'How quickly will my prayer request be addressed?',
      answer: 'All prayer requests are prayed for within 24 hours of receipt. Urgent requests submitted through our 24/7 prayer line receive immediate attention. Our prayer team is committed to interceding faithfully for every need presented.'
    },
    {
      id: 11,
      category: 'contact',
      question: 'How can I contact JSM?',
      answer: 'You can reach us by phone at (225) 768-7000 during business hours (Mon-Fri 8am-5pm CST), email at info@jsm.org, or mail at 8919 World Ministry Ave, Baton Rouge, LA 70810. For urgent prayer needs, call (225) 768-7777 anytime.'
    },
    {
      id: 12,
      category: 'contact',
      question: 'Can I visit the JSM campus?',
      answer: 'Yes, visitors are welcome at our Baton Rouge campus. We offer guided tours and you can attend our church services on Sundays at 10am and 6pm, and Wednesdays at 7pm (all times CST). Please call ahead to arrange tours.'
    },
    {
      id: 13,
      category: 'ministry',
      question: 'Does JSM have international outreach?',
      answer: 'Yes, JSM reaches over 190 countries through television broadcasting, radio, internet streaming, and literature distribution. We support missionaries and local ministries worldwide, and our programming is translated into multiple languages.'
    },
    {
      id: 14,
      category: 'broadcasting',
      question: 'Can I request specific programming or topics?',
      answer: 'While we cannot guarantee specific requests will be addressed, we welcome feedback and suggestions for programming content. You can submit suggestions through our contact form or by calling our main office during business hours.'
    },
    {
      id: 15,
      category: 'ministry',
      question: 'What is the Message of the Cross?',
      answer: 'The Message of the Cross is the central teaching of JSM, emphasizing that Jesus Christ and His finished work on the Cross is the only solution for sin and the source of victory in the Christian life. This message forms the foundation of all our ministry and teaching.'
    },
    {
      id: 16,
      category: 'donations',
      question: 'Can I designate my donation for specific purposes?',
      answer: 'Yes, you can designate donations for specific ministry areas such as world missions, television ministry, Bible education, or general ministry operations. Simply specify your preference when making your donation.'
    },
    {
      id: 17,
      category: 'broadcasting',
      question: 'Is JSM programming available in other languages?',
      answer: 'Yes, select JSM programming is available in Spanish, Portuguese, and other languages. We continue to expand our multilingual offerings to reach more people worldwide with the Gospel message.'
    },
    {
      id: 18,
      category: 'ministry',
      question: 'What Bible does JSM recommend?',
      answer: 'JSM publishes The Expositor\'s Study Bible, which features extensive commentary by Jimmy Swaggart. While we recommend this resource for in-depth study, we encourage the use of any reliable Bible translation for personal reading and study.'
    },
    {
      id: 19,
      category: 'contact',
      question: 'How can I report technical issues with streaming?',
      answer: 'For technical support with online streaming, mobile apps, or website issues, please email support@jsm.org or call our main number. Our technical team works to resolve issues promptly to ensure uninterrupted access to ministry content.'
    },
    {
      id: 20,
      category: 'prayer',
      question: 'Do you pray for non-Christians?',
      answer: 'Absolutely! We pray for people of all backgrounds and beliefs. Our prayer ministry extends to anyone in need, regardless of their current relationship with Christ. We believe prayer can touch hearts and draw people to salvation.'
    },
    {
      id: 21,
      category: 'ministry',
      question: 'Does JSM have a Bible college?',
      answer: 'Yes, JSM operates World Evangelism Bible College, which offers biblical education and ministry training. The college provides both residential and online programs for those called to ministry and those seeking deeper biblical knowledge.'
    },
    {
      id: 22,
      category: 'donations',
      question: 'Can I set up automatic monthly giving?',
      answer: 'Yes, we offer convenient monthly giving options through automatic bank transfers or credit card charges. This can be set up through our website or by calling our donor services team at (225) 768-7000.'
    },
    {
      id: 23,
      category: 'broadcasting',
      question: 'How can I get JSM programming in my area?',
      answer: 'Contact your local cable or satellite provider to request SonLife Broadcasting Network. You can also access all programming online at sonlifetv.com or through our mobile apps, available for iOS and Android devices.'
    },
    {
      id: 24,
      category: 'contact',
      question: 'How can I request ministry materials or resources?',
      answer: 'Ministry resources including books, CDs, DVDs, and study materials can be ordered through our online store, by calling (225) 768-7000, or by visiting our campus bookstore. Many resources are also available for free download on our website.'
    }
  ];

  const toggleItem = (id) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQs = faqItems.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar/>
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600">Find answers to common questions about our ministry and services</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8 sticky top-24">
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search FAQs</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search questions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                          selectedCategory === category.id
                            ? 'bg-blue-100 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon className="w-4 h-4" />
                          <span>{category.name}</span>
                        </div>
                        <span className="text-sm bg-gray-200 text-gray-600 px-2 py-1 rounded">
                          {category.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="flex-1">
            <div className="mb-6">
              <p className="text-gray-600">{filteredFAQs.length} questions found</p>
            </div>

            <div className="space-y-4">
              {filteredFAQs.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">{item.question}</h3>
                    {openItems.includes(item.id) ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>
                  {openItems.includes(item.id) && (
                    <div className="px-6 pb-4">
                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No questions found matching your search criteria.</p>
                <p className="text-gray-400 mt-2">Try adjusting your search terms or selecting a different category.</p>
              </div>
            )}

            {/* Contact Section */}
            <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
                <p className="text-blue-100 mb-6">
                  Can't find what you're looking for? Our ministry team is here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/contact"
                    className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                  >
                    Contact Us
                  </a>
                  <a
                    href="tel:2257687000"
                    className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors border border-blue-500"
                  >
                    Call (225) 768-7000
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default FAQ;
