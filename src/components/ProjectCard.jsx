import Image from "next/image";

const buttonBase =
    "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-300";

const ProjectCard = ({ project }) => {
    const { title, tagline, image, tags, bullets, live, github } = project;

    return (
        <article
            className="flex flex-col overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700
                       transition-all duration-300 ease-in-out
                       hover:border-blue-700 hover:shadow-[0_0_10px_rgba(29,78,216,0.6)]"
        >
            {/* Preview */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-gray-300 dark:border-gray-700">
                {image ? (
                    <Image
                        src={image}
                        alt={`${title} preview`}
                        fill
                        sizes="(min-width: 768px) 448px, 100vw"
                        className="object-cover"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-100 dark:bg-gray-900">
                        <span className="text-5xl font-bold text-gray-300 dark:text-gray-700" aria-hidden="true">
                            {title.charAt(0)}
                        </span>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{tagline}</p>

                {/* Tech tags */}
                <ul className="mt-4 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <li
                            key={tag}
                            className="rounded-md border border-gray-300 px-2 py-0.5 text-xs text-gray-600 dark:border-gray-700 dark:text-gray-400"
                        >
                            {tag}
                        </li>
                    ))}
                </ul>

                {/* Highlights */}
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                    ))}
                </ul>

                {/* Links, pushed to the bottom so cards of different heights line up */}
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {live && (
                        <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${buttonBase} border-blue-700 bg-blue-700 text-white hover:bg-blue-800`}
                        >
                            Live site <span aria-hidden="true">↗</span>
                        </a>
                    )}
                    <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${buttonBase} border-gray-400 hover:border-blue-700 hover:text-blue-700`}
                    >
                        GitHub <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
