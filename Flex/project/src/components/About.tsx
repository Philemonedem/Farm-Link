import React from 'react';
import { Users, Target, Award, Heart, Sprout, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { number: '500+', label: 'Active Farmers', icon: Users },
    { number: '200+', label: 'Verified Buyers', icon: Target },
    { number: '1000+', label: 'Successful Trades', icon: Award },
    { number: '50+', label: 'Communities Reached', icon: Heart }
  ];

  const team = [
    {
      name: 'Kwame Asante',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Former agricultural extension officer with 15 years of experience in Ghana\'s farming sector.'
    },
    {
      name: 'Akosua Mensah',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Expert in supply chain management with a passion for connecting rural farmers to urban markets.'
    },
    {
      name: 'Emmanuel Osei',
      role: 'Technology Director',
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Software engineer dedicated to building technology solutions for agricultural development.'
    },
    {
      name: 'Grace Adjei',
      role: 'Community Manager',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Agricultural economist focused on farmer education and community building initiatives.'
    }
  ];

  return (
    <section className="py-8 lg:py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            About FarmLink GH
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to revolutionize Ghana's agricultural sector by connecting farmers 
            directly with buyers, providing educational resources, and building a sustainable 
            ecosystem for agricultural growth.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-green-50 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <div className="bg-green-100 p-3 rounded-full mr-4">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To empower Ghanaian farmers with direct market access, fair pricing, and 
              educational resources that increase productivity and profitability while 
              ensuring food security for our communities.
            </p>
          </div>

          <div className="bg-blue-50 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <Sprout className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              A thriving agricultural ecosystem in Ghana where every farmer has access to 
              modern farming techniques, fair markets, and the tools needed to build 
              sustainable and profitable farming businesses.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
            Our Impact So Far
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-md">
                    <IconComponent className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Story */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
            Our Story
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                FarmLink GH was born from a simple observation: many of Ghana's hardworking 
                farmers were struggling to get fair prices for their produce while buyers 
                in urban areas were paying premium prices for fresh, quality agricultural products.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our founder, having worked as an agricultural extension officer for over a decade, 
                witnessed firsthand the challenges faced by smallholder farmers - from limited 
                market access to lack of agricultural knowledge and modern farming techniques.
              </p>
              <p className="text-gray-700 leading-relaxed">
                In 2023, we launched FarmLink GH as an educational platform and marketplace 
                to bridge this gap, connecting farmers directly with buyers while providing 
                valuable resources to improve farming practices and increase yields.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Farmers in Ghana working together"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-green-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-8 md:p-12 text-white">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community First</h3>
              <p className="text-green-100 leading-relaxed">
                We prioritize the needs of farming communities and work to strengthen 
                local agricultural networks across Ghana.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Sustainable Growth</h3>
              <p className="text-green-100 leading-relaxed">
                We promote farming practices that are environmentally sustainable 
                and economically viable for long-term success.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-green-100 leading-relaxed">
                We strive for the highest quality in our platform, services, 
                and the agricultural products traded through our marketplace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;