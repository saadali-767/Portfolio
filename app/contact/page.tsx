'use client';
import { Mail, Linkedin, Instagram, Facebook, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const contactMethods = [
    {
      name: "Email",
      icon: Mail,
      label: "saad.ali203228@gmail.com",
      href: "mailto:saad.ali203228@gmail.com",
      color: "bg-red-500 hover:bg-red-600"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      label: "Connect on LinkedIn",
      href: "https://www.linkedin.com/public-profile/settings/?trk=d_flagship3_profile_self_view_public_profile&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BYNJ85m%2FyRiGCMIYRni%2B9jg%3D%3D",
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      name: "Instagram",
      icon: Instagram,
      label: "@saadali.dev_",
      href: "https://www.instagram.com/saadali.dev_/?hl=en",
      color: "bg-pink-600 hover:bg-pink-700"
    },
    {
      name: "Facebook",
      icon: Facebook,
      label: "Message on Facebook",
      href: "https://facebook.com/SaadAli",
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      label: "+92 3481507499",
      href: "https://wa.me/03481507499",
      color: "bg-green-500 hover:bg-green-600"
    }
  ];

  const handleSubmit = () => {
    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:yourname@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let's Connect
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'd love to hear from you! Whether you have a question, want to collaborate, 
            or just want to say hi, feel free to reach out through any of these platforms.
          </p>
        </div>

        {/* Main Content Grid - Side by Side on Large Screens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Cards - Left Side */}
          <div className="space-y-4">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <a
                  key={method.name}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex items-center gap-4 group"
                >
                  <div className={`${method.color} p-4 rounded-lg transition-colors`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg group-hover:text-gray-700 transition-colors">
                      {method.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{method.label}</p>
                  </div>
                  <Send size={20} className="text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                </a>
              );
            })}
          </div>

          {/* Quick Email Form - Right Side */}
          <div className="bg-white rounded-xl shadow-md p-8 h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Quick Message</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={7}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                Send Message
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}