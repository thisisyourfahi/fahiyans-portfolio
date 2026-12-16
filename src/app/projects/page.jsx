import ProjectCard from "@/components/ProjectCard";
import projects from "@/data/projects";

export const metadata = {
    title: "Projects | Fahiyan Shah Chand",
    description: "Selected projects by Fahiyan Shah Chand.",
};

export default function ProjectsPage() {
    return (
        <section
            className="px-6 py-20"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
            <div className="mx-auto max-w-4xl">
                <h1 className="mb-3 text-3xl font-bold">Projects</h1>
                <p className="mb-10 text-gray-600 dark:text-gray-400">
                    A few things I&apos;ve built and practiced on.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                    {projects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}
