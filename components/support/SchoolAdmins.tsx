import React from "react";
import Heading from "@/components/typography/Heading";
import Image from "next/image";

const admins = [
  {
    name: "John Alex",
    school: "American University",
    phone: "+123-456-789",
    email: "alex@example.com",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Anna Hawk",
    school: "Stanford University",
    phone: "+123-456-789",
    email: "anna@example.com",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
  },
  {
    name: "Dwain Johnson",
    school: "University of Texas",
    phone: "+123-456-789",
    email: "dwain@example.com",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Emma Watson",
    school: "Institute of California",
    phone: "+123-456-789",
    email: "emma@example.com",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Lars Johan",
    school: "University of Queensland",
    phone: "+123-456-789",
    email: "lars@example.com",
    image:
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Jonas Adams",
    school: "American University",
    phone: "+123-456-789",
    email: "jonas@example.com",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Anna Johnson",
    school: "American University",
    phone: "+123-456-789",
    email: "anna.j@example.com",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
  },
  {
    name: "John Hawk",
    school: "American University",
    phone: "+123-456-789",
    email: "john.h@example.com",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop",
  },
];

const SchoolAdmins = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-360 mx-auto px-6 text-center mb-12">
        <Heading level={2} className="text-3xl font-bold">
          School Administrators
        </Heading>
      </div>

      <div className="max-w-360 mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {admins.map((admin, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#23ACA5]/50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="h-56 overflow-hidden">
              <Image
                src={admin.image}
                alt={admin.name}
                width={400}
                height={300}
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 text-left">
              <h3 className="font-bold text-lg! text-black">{admin.name}</h3>
              <p className="text-gray-500 mb-2">School : {admin.school}</p>
              <p className="text-gray-500">Phone : {admin.phone}</p>
              <p className="text-gray-500">Email : {admin.email}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SchoolAdmins;
