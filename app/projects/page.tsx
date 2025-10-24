// app/projects/page.tsx
"use client";
import Image from "next/image";
const projects = [
    {
        id: 1,
        slug: "SmartJoys",
        title: "Ecommerce Tecnologia",
        description: "Aplicación web con javascript, sql y fastify para compra de productos tecnologicos",
        image: "/smartjoys.png",
        url : "https://smartjoys.co/"
    },
    {
        id: 2,
        slug: "Delivery Happy Wings",
        title: "Delivery Happy Wings",
        description: "Sitio web donde los domiciliarios pueden llevar un control de sus ingresos en la empresa Happy Wings.",
        image: "/happyWings.png",
        url : "https://control-pagos-domiciliario-six.vercel.app/"
    },
    {
        id: 3,
        slug: "Match Business",
        title: "Match Business",
        description: "Join the largest network of developers and innovative companies. Showcase your skills, solve real challenges, and build the future together.",
        image: "/match.png",
        url : "https://matchbusiness-web.vercel.app/"
    },
];


export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-16 px-6 sm:px-12">
            <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Mis Proyectos</h1>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            width={400}
                            height={250}
                            className="w-full h-56 object-cover"
                        />
                        <div className="p-6 flex flex-col justify-between h-[200px]">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">{project.title}</h2>
                                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                            </div>
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-blue-600 text-white text-center py-2 px-4 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200"
                            >
                                Ver detalles
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}