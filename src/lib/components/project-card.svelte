<script lang="ts">
    import ArrowUpRight from "lucide-svelte/icons/arrow-up-right";
    import { m } from "$lib/paraglide/messages";
    import { interactiveCard } from "$lib/actions/interactive-card";
    import { revealOnView } from "$lib/actions/reveal";
    import { Badge } from "$lib/components/ui/badge";
    import { buttonVariants } from "$lib/components/ui/button";
    import type { ProjectEntry } from "$lib/data/portfolio";
    import { cn } from "$lib/utils";

    type Props = {
        project: ProjectEntry;
        index?: number;
        reducedMotion?: boolean;
        class?: string;
    };

    let {
        project,
        index = 0,
        reducedMotion = false,
        class: className,
    }: Props = $props();
</script>

<article
    style="--project-background: {project.background}"
    class={cn(
        "group relative overflow-hidden rounded-[2rem] border border-border bg-(--surface-1)/55 p-4 shadow-[0_16px_50px_rgba(27,27,26,0.06)] backdrop-blur-sm sm:p-5",
        className,
    )}
    use:revealOnView={{ delay: index * 0.08, y: 28, reducedMotion }}
    use:interactiveCard={{ reducedMotion }}
>
    {#if project.coverImage}
        <div
            class="relative mb-5 overflow-hidden rounded-[1.5rem] p-4 border border-border bg-(--project-background)"
        >
            <img
                alt={m.app_project_cover_alt({ title: project.title })}
                class={cn(
                    "aspect-119/11 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]",
                    project.featured && "mx-auto max-w-3xl",
                )}
                src={project.coverImage}
            />
            <div
                class="pointer-events-none absolute inset-0 bg-linear-to-t from-(--surface-0)/16 via-transparent to-transparent"
            ></div>
        </div>
    {/if}

    <div class="grid gap-5">
        <div>
            <p
                class="text-[0.68rem] uppercase tracking-[0.24em] text-(--foreground-subtle)"
            >
                {project.meta}
            </p>
            <h3
                class="mt-2 text-[1.15rem] uppercase tracking-[0.08em] text-foreground sm:text-[1.35rem]"
            >
                {project.title}
            </h3>
        </div>

        <p
            class={cn(
                "text-sm leading-7 text-(--foreground-muted) sm:text-[0.96rem]",
                project.featured && "max-w-4xl text-(--foreground-soft)",
            )}
        >
            {project.summary}
        </p>

        {#if project.highlights.length > 0}
            <div class="grid gap-3">
                <p
                    class="text-[0.64rem] uppercase tracking-[0.26em] text-(--foreground-subtle)"
                >
                    {m.app_projects_highlights()}
                </p>
                <ul class="grid gap-x-8 gap-y-2.5 lg:grid-cols-2">
                    {#each project.highlights as highlight (highlight)}
                        <li
                            class="relative pl-4 text-sm leading-6 text-(--foreground-muted) before:absolute before:top-[0.6rem] before:left-0 before:size-1.5 before:rounded-full before:bg-(--foreground-subtle)"
                        >
                            {highlight}
                        </li>
                    {/each}
                </ul>
            </div>
        {/if}

        <div class="flex flex-wrap gap-2">
            {#each project.tags as tag (`${project.slug}-${tag}`)}
                <Badge>{tag}</Badge>
            {/each}
        </div>

        {#if project.links.length > 0}
            <div class="flex flex-wrap items-center gap-3">
                {#each project.links as link (`${project.slug}-${link.label}`)}
                    <a
                        class={buttonVariants({ variant: "ghost", size: "sm" })}
                        data-no-swipe
                        href={link.href}
                        rel="noopener"
                        target="_blank"
                    >
                        {link.label}
                        <ArrowUpRight class="size-3.5" />
                    </a>
                {/each}
            </div>
        {/if}
    </div>
</article>
