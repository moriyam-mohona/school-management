'use client';

import React, { useState } from 'react';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import SchoolCard from './SchoolCard';

const initialSchools = Array(12).fill(null).map((_, i) => ({
    id: i,
    name: i % 2 === 0 ? 'American University' : 'Canadian University',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop'
}));

const SchoolList = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSchools = initialSchools.filter(school => 
        school.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <section className="py-16 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-8">Find Your School</h2>
                    <div className="max-w-xl mx-auto">
                        <Input 
                            size="large" 
                            placeholder="Search" 
                            prefix={<SearchOutlined className="text-gray-400" />} 
                            suffix={
                                <div className="bg-[#14b8a6] p-2 rounded text-white flex items-center justify-center -mr-2 cursor-pointer hover:bg-[#0d9488]">
                                    <SearchOutlined />
                                </div>
                            }
                            className="rounded-md border-gray-200"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredSchools.map((school) => (
                        <SchoolCard key={school.id} name={school.name} image={school.image} />
                    ))}
                </div>
                
                {filteredSchools.length === 0 && (
                     <div className="text-center text-gray-500 mt-8">
                        No schools found matching "{searchTerm}"
                    </div>
                )}
            </div>
        </section>
    );
};

export default SchoolList;
