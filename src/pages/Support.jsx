import React, { useState } from 'react';
import { FaHeadset, FaPhone, FaEnvelope, FaComment, FaQuestionCircle, FaPaperPlane } from 'react-icons/fa';

const Support = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'general',
    message: ''
  });

  const supportCategories = [
    { id: 'order', label: 'Order Issues', icon: '📦' },
    { id: 'delivery', label: 'Delivery & Shipping', icon: '🚚' },
    { id: 'returns', label: 'Returns & Refunds', icon: '↩️' },
    { id: 'account', label: 'Account Issues', icon: '👤' },
    { id: 'payment', label: 'Payment Problems', icon: '💳' },
    { id: 'technical', label: 'Technical Support', icon: '🔧' },
    { id: 'general', label: 'General Inquiry', icon: '❓' }
  ];

  const faqs = [
    {
      question: 'How can I track my order?',
      answer: 'You can track your order using the tracking number provided in your confirmation email, or by visiting the "Track Order" page on our website.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for most items. Items must be in original condition with all tags attached. Some items may have different return policies.'
    },
    {
      question: 'How do I change my delivery address?',
      answer: 'You can change your delivery address before your order is shipped by visiting your order details page. After shipping, contact our support team for assistance.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit/debit cards, PayPal, Amazon Pay, and cash on delivery for eligible orders.'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Support request:', formData);
    alert('Thank you! Your support request has been submitted. We\'ll get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      category: 'general',
      message: ''
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
          <FaHeadset className="text-4xl text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Customer Support</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          We're here to help! Get assistance with orders, deliveries, returns, and more.
        </p>
      </div>

      {/* Support Tabs */}
      <div className="flex border-b mb-8">
        <button
          onClick={() => setActiveTab('contact')}
          className={`px-6 py-3 font-semibold ${activeTab === 'contact' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
        >
          Contact Support
        </button>
        <button
          onClick={() => setActiveTab('faq')}
          className={`px-6 py-3 font-semibold ${activeTab === 'faq' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
        >
          FAQ
        </button>
        <button
          onClick={() => setActiveTab('live')}
          className={`px-6 py-3 font-semibold ${activeTab === 'live' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
        >
          Live Chat
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div>
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <FaPhone className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Phone Support</h4>
                  <p className="text-gray-600 mt-1">+1 (800) 123-4567</p>
                  <p className="text-sm text-gray-500">Mon-Fri: 9AM-9PM EST</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <FaEnvelope className="text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Email Support</h4>
                  <p className="text-gray-600 mt-1">support@amazonclone.com</p>
                  <p className="text-sm text-gray-500">Response within 24 hours</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-purple-100 p-3 rounded-lg mr-4">
                  <FaComment className="text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold">Live Chat</h4>
                  <p className="text-gray-600 mt-1">Available 24/7</p>
                  <p className="text-sm text-gray-500">Instant response</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <div className="space-y-4">
              <a href="/orders" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                Track Your Order
              </a>
              <a href="/returns" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                Start a Return
              </a>
              <a href="/cancel" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                Cancel an Order
              </a>
              <a href="/help" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                Help Center
              </a>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {activeTab === 'contact' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6">Send us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="you@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="How can we help?"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {supportCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                          {cat.icon} {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Please describe your issue in detail..."
                  />
                </div>
                
                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      required
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">
                      I agree to the terms and conditions
                    </span>
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center"
                >
                  <FaPaperPlane className="mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6">Frequently Asked Questions</h3>
              
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      className="w-full p-4 text-left font-semibold bg-gray-50 hover:bg-gray-100 flex items-center justify-between"
                      onClick={() => {
                        // Toggle answer visibility
                        const answer = document.getElementById(`faq-answer-${index}`);
                        answer.classList.toggle('hidden');
                      }}
                    >
                      <div className="flex items-center">
                        <FaQuestionCircle className="text-blue-500 mr-3" />
                        {faq.question}
                      </div>
                      <span className="text-gray-500">▼</span>
                    </button>
                    <div id={`faq-answer-${index}`} className="hidden p-4 border-t border-gray-200">
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold mb-2">Didn't find your answer?</h4>
                <p className="text-gray-700 mb-4">
                  Check our comprehensive help center or contact our support team.
                </p>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setActiveTab('contact')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Contact Support
                  </button>
                  <a
                    href="/help-center"
                    className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50"
                  >
                    Visit Help Center
                  </a>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'live' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6">Live Chat Support</h3>
              
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                  <FaComment className="text-4xl text-green-600" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Chat with us in real-time</h4>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Our support agents are available 24/7 to help you with any questions or issues.
                </p>
                
                <div className="max-w-md mx-auto space-y-4">
                  <button className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700">
                    Start Live Chat
                  </button>
                  <p className="text-sm text-gray-500">
                    Average wait time: <span className="font-semibold">2 minutes</span>
                  </p>
                </div>
              </div>
              
              {/* Chat Hours */}
              <div className="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h4 className="font-semibold mb-2">Chat Availability</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold">Monday - Friday</p>
                    <p className="text-gray-600">9:00 AM - 9:00 PM EST</p>
                  </div>
                  <div>
                    <p className="font-semibold">Saturday - Sunday</p>
                    <p className="text-gray-600">10:00 AM - 6:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Support Categories */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-8 text-center">How can we help you?</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {supportCategories.map(category => (
            <button
              key={category.id}
              onClick={() => {
                setActiveTab('contact');
                setFormData({...formData, category: category.id});
              }}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 text-center"
            >
              <div className="text-2xl mb-2">{category.icon}</div>
              <div className="text-sm font-medium">{category.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Support;