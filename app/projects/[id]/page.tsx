// app/projects/[slug]/page.tsx
import { notFound } from "next/navigation";

const projects = [
    { slug: "proyecto-a", title: "Proyecto A", description: "Aplicación web con Next.js" },
    { slug: "proyecto-b", title: "Proyecto B", description: "Sitio corporativo en React" },
    { slug: "proyecto-c", title: "Proyecto C", description: "API con Node y Express" },
];

export default function ProjectDetail({
    params,
}: {
    params: { slug: string };
}) {
    const project = projects.find((p) => p.slug === params.slug);

    if (!project) return notFound();

    return (
        <section>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <p>
                <strong>Slug:</strong> {params.slug}
            </p>
        </section>
    );
}