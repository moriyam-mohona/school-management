import Image from 'next/image';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Card } from 'antd';

interface SchoolCardProps {
    name: string;
    image: string;
}

const SchoolCard = ({ name, image }: SchoolCardProps) => {
    return (
        <div className="group cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white border border-gray-100">
            <div className="relative h-48 overflow-hidden">
                <Image 
                    src={image} 
                    alt={name} 
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-4 flex items-center justify-between bg-gray-50 border-t border-gray-100">
                <h3 className="font-bold text-gray-800 text-sm">{name}</h3>
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:bg-[#14b8a6] group-hover:text-white transition-colors">
                    <ArrowRightOutlined className="text-xs" />
                </div>
            </div>
        </div>
    );
};

export default SchoolCard;
